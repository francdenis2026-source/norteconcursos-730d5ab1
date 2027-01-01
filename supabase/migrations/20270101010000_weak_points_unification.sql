-- Une o diagnóstico de pontos fracos do aluno às respostas do simulado (já existiam em detalhe
-- por questão em simulator_responses, mas nenhum dos dois cálculos mais usados — o "Onde focar"
-- do /dashboard/performance e os agregados do /dashboard — lia essa tabela) e guarda na conta
-- o "já estudei a teoria" que até aqui só existia no navegador (src/lib/studyProgress.ts).
--
-- Não mexe em ranking/pontos (continuam só por simulator_attempts agregado e pela 1ª resposta
-- oficial de question_training_responses) nem na regra de uma tentativa por questão.

-- 1) "Já estudei a teoria deste assunto": conta, não só o navegador.
--    O cliente continua local-first (não trava sem rede); isto é só o espelho na conta.
create table if not exists public.study_topic_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  item_id text not null check (char_length(item_id) between 1 and 200),
  done boolean not null default true,
  src text not null default '',
  updated_at timestamptz not null default now(),
  primary key (user_id, item_id)
);

alter table public.study_topic_progress enable row level security;

drop policy if exists "Students manage own study progress" on public.study_topic_progress;
create policy "Students manage own study progress"
  on public.study_topic_progress for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Cliente só entra por RPC (nunca .from() direto): a tabela é nova e ainda não está nos
-- tipos gerados do Supabase (mesmo padrão de video_watch_heartbeat/record_material_practice_answer).
revoke all on public.study_topic_progress from public, anon, authenticated;

create index if not exists idx_study_topic_progress_user
  on public.study_topic_progress (user_id);

create or replace function public.record_study_topic_progress(_item_id text, _done boolean, _src text default '')
returns void
language sql
security definer
set search_path = public
as $$
  insert into public.study_topic_progress (user_id, item_id, done, src, updated_at)
  values (auth.uid(), _item_id, _done, coalesce(_src, ''), now())
  on conflict (user_id, item_id)
  do update set done = excluded.done, src = excluded.src, updated_at = excluded.updated_at;
$$;

revoke all on function public.record_study_topic_progress(text, boolean, text) from public, anon;
grant execute on function public.record_study_topic_progress(text, boolean, text) to authenticated;

create or replace function public.my_study_topic_progress()
returns table (item_id text, done boolean, src text, updated_at timestamptz)
language sql stable security definer set search_path = public
as $$
  select item_id, done, src, updated_at
  from public.study_topic_progress
  where user_id = auth.uid()
$$;

revoke all on function public.my_study_topic_progress() from public, anon;
grant execute on function public.my_study_topic_progress() to authenticated;

-- 2) Diagnóstico por disciplina/assunto ("Onde focar"): agora soma treino + exercícios da
--    Biblioteca + respostas do simulado (cada uma só entra 1x, pela trava de uma tentativa por
--    questão entre os modos). material_practice_responses não guarda disciplina/assunto: vem de
--    study_materials (discipline/topic_label) via material_id; material removido cai no rótulo
--    de reserva "Biblioteca". Resposta do simulado usa o próprio response_seconds quando houver
--    (coluna aceita NULL pra histórico sem tempo medido; NULL é ignorado por avg/percentile_cont).
create or replace function public.my_difficulty_analysis()
returns table (
  subject text, topic text, answered integer, correct integer, accuracy integer,
  avg_seconds integer, median_seconds integer, difficulty_score integer
)
language sql stable security definer set search_path = public
as $$
  with combined as (
    select r.question_id::text as qid, r.subject,
      coalesce(nullif(r.topic, ''), r.subject) as recorded_topic,
      r.is_correct, greatest(r.response_seconds, 0) as seconds, r.created_at
    from public.question_training_responses r
    where r.user_id = auth.uid() and r.question_id is not null and r.is_correct is not null
    union all
    select (m.material_id::text || ':' || m.item_index::text) as qid,
      coalesce(sm.discipline, 'Biblioteca') as subject,
      coalesce(nullif(sm.topic_label, ''), sm.discipline, 'Biblioteca') as recorded_topic,
      m.is_correct, greatest(m.response_seconds, 0) as seconds, m.created_at
    from public.material_practice_responses m
    left join public.study_materials sm on sm.id = m.material_id
    where m.user_id = auth.uid()
    union all
    select s.question_id::text as qid, s.subject, s.subject as recorded_topic,
      s.is_correct, s.response_seconds as seconds, s.created_at
    from public.simulator_responses s
    where s.user_id = auth.uid() and s.is_correct is not null
  ),
  first_response as (
    select distinct on (qid) qid, subject, recorded_topic, is_correct, seconds
    from combined
    order by qid, created_at
  ),
  taxonomy as (
    select id::text as id, subject, coalesce(nullif(subtopic, ''), subject) as topic
      from public.curated_question_catalog
    union all
    select q.id::text, q.subject, coalesce(nullif(st.topic_text, ''), q.subject)
      from public.official_exam_questions q
      left join public.syllabus_topics st on st.id = q.syllabus_topic_id
    union all
    select id::text, subject, subject from public.board_exam_questions
  ),
  enriched as (
    select f.subject, coalesce(nullif(f.recorded_topic, f.subject), t.topic, f.subject) as topic,
      f.is_correct, f.seconds
    from first_response f left join taxonomy t on t.id = f.qid
  ),
  grouped as (
    select subject, topic, count(*)::int as answered,
      count(*) filter (where is_correct)::int as correct,
      round(avg(seconds))::int as avg_seconds,
      (percentile_cont(0.5) within group (order by seconds))::int as median_seconds
    from enriched group by subject, topic
  )
  select subject, topic, answered, correct,
    case when answered > 0 then round(100.0 * correct / answered)::int else 0 end as accuracy,
    coalesce(avg_seconds, 0) as avg_seconds, coalesce(median_seconds, 0) as median_seconds,
    greatest(0, least(100, round(
      (100 - case when answered > 0 then 100.0 * correct / answered else 0 end) * 0.7
      + least(coalesce(median_seconds, 0), 180) / 180.0 * 30
    )::int)) as difficulty_score
  from grouped order by difficulty_score desc, answered desc, subject, topic
$$;

revoke all on function public.my_difficulty_analysis() from public, anon;
grant execute on function public.my_difficulty_analysis() to authenticated;

-- 3) Agregados do /dashboard ("Prioridades de revisão"): mesma união em first_answers, para o
--    card de sinais fracos do painel enxergar o mesmo conjunto de respostas que "Onde focar".
--    subjects_raw/summary continuam com a matéria BRUTA (canonicalização fica no cliente, como já era).
create or replace function public.get_student_dashboard_aggregates(_today date default null)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  _uid uuid := auth.uid();
  _day date := coalesce(_today, (now() at time zone 'America/Rio_Branco')::date);
  _result jsonb;
begin
  if _uid is null then
    raise insufficient_privilege using message = 'Authentication required';
  end if;

  with combined as (
    select t.id::text as id, t.question_id::text as qid, t.question_source as source,
      t.subject, t.is_correct, t.created_at
    from public.question_training_responses t
    where t.user_id = _uid and t.question_id is not null and t.is_correct is not null
    union all
    select m.id::text, (m.material_id::text || ':' || m.item_index::text), 'material'::text,
      coalesce(sm.discipline, 'Biblioteca'), m.is_correct, m.created_at
    from public.material_practice_responses m
    left join public.study_materials sm on sm.id = m.material_id
    where m.user_id = _uid
    union all
    select s.id::text, s.question_id::text, ('simulado:' || s.question_source),
      s.subject, s.is_correct, s.created_at
    from public.simulator_responses s
    where s.user_id = _uid and s.is_correct is not null
  ),
  first_answers as (
    select distinct on (source, qid)
      id, qid as question_id, source as question_source, subject, is_correct, created_at
    from combined
    order by source, qid, created_at, id
  ),
  latest_reinforcement as (
    -- question_reinforcement_attempts.question_id is uuid; first_answers.question_id is text
    -- (material/simulado rows use a synthetic text key), so cast here to keep the join below valid.
    select distinct on (r.question_source, r.question_id)
      r.id, r.question_id::text as question_id, r.question_source, r.is_correct, r.created_at
    from public.question_reinforcement_attempts r
    where r.user_id = _uid
    order by r.question_source, r.question_id, r.created_at desc, r.id desc
  ),
  activity_by_day as (
    select s.study_date,
           sum(greatest(s.active_seconds, 0))::bigint as active_seconds
    from public.study_sessions s
    where s.user_id = _uid
    group by s.study_date
  ),
  subjects_raw as (
    select f.subject,
           count(*)::int as total,
           (count(*) filter (where f.is_correct))::int as correct
    from first_answers f
    group by f.subject
  )
  select jsonb_build_object(
    'version', 1,
    'today', _day,
    'summary', jsonb_build_object(
      'total', (select count(*)::int from first_answers),
      'correct', (select (count(*) filter (where is_correct))::int from first_answers),
      'wrong', (select (count(*) filter (where not is_correct))::int from first_answers),
      'today', (select count(*)::int from first_answers
                where (created_at at time zone 'America/Rio_Branco')::date = _day),
      -- pending: errou na 1ª resposta e a última tentativa de reforço
      -- (se houver) também não foi acerto. Igual ao cliente.
      'pending', (select count(*)::int
                  from first_answers f
                  left join latest_reinforcement l
                    on l.question_source is not distinct from f.question_source
                   and l.question_id = f.question_id
                  where not f.is_correct
                    and coalesce(l.is_correct, false) = false),
      'subjects_raw', coalesce(
        (select jsonb_agg(jsonb_build_object(
                  'subject', subject, 'total', total, 'correct', correct)
                order by total desc, subject)
         from subjects_raw), '[]'::jsonb),
      'study_seconds_total', coalesce(
        (select sum(active_seconds)::bigint from activity_by_day), 0)
    ),
    'first_answers', coalesce(
      (select jsonb_agg(jsonb_build_object(
                'id', id,
                'question_id', question_id,
                'question_source', question_source,
                'subject', subject,
                'is_correct', is_correct,
                'created_at', created_at)
              order by created_at, id)
       from first_answers), '[]'::jsonb),
    'latest_reinforcement', coalesce(
      (select jsonb_agg(jsonb_build_object(
                'id', id,
                'question_id', question_id,
                'question_source', question_source,
                'is_correct', is_correct,
                'created_at', created_at)
              order by created_at, id)
       from latest_reinforcement), '[]'::jsonb),
    'activity_by_day', coalesce(
      (select jsonb_agg(jsonb_build_object(
                'study_date', study_date,
                'active_seconds', active_seconds)
              order by study_date)
       from activity_by_day), '[]'::jsonb)
  ) into _result;

  return _result;
end $$;

revoke all on function public.get_student_dashboard_aggregates(date) from public, anon;
grant execute on function public.get_student_dashboard_aggregates(date) to authenticated;

notify pgrst, 'reload schema';
