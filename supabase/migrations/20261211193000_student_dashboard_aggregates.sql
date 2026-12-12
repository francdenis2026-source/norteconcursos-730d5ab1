-- Passo 4 da remodelação do dashboard do aluno: agregados no servidor.
--
-- Problema: useStudentDashboard baixava TODO o histórico de
-- question_training_responses, question_reinforcement_attempts e study_sessions
-- (fetchAllRows, páginas de 500) para agregar no cliente a cada refetch.
--
-- Esta RPC devolve, num único jsonb, exatamente o que o cliente precisa para
-- produzir os mesmos números de summarizeTraining()/summarizeStudyTime()
-- (src/lib/studentDashboard.ts), sem baixar repetições:
--   * first_answers          -> 1ª resposta por (question_source, question_id),
--                               mesma regra do cliente (ordem created_at, id;
--                               ignora question_id nulo e is_correct nulo;
--                               NÃO filtra selected_answer, igual ao cliente).
--   * latest_reinforcement   -> última tentativa de reforço por questão
--                               (ordem created_at desc, id desc), que é a única
--                               que o cliente usa para decidir "pending".
--   * activity_by_day        -> study_sessions somadas por study_date
--                               (greatest(active_seconds, 0), igual ao cliente).
--   * summary                -> agregados prontos (total/correct/wrong/today/
--                               pending, subjects_raw por matéria bruta e
--                               total de segundos), para conferência e para a
--                               próxima etapa poder dispensar as linhas.
--                               subjects_raw vai com a matéria BRUTA de propósito:
--                               a canonicalização (canonicalSubject, aliases em
--                               src/lib/subjects.ts) continua no cliente, que
--                               funde os grupos; replicar os aliases em SQL
--                               criaria duas fontes da verdade.
--
-- Segurança (padrão do projeto: study_time_today, get_ranking_last_activity):
-- security definer + search_path fixo, SEM parâmetro de usuário — só lê
-- auth.uid(), logo é impossível pedir dados de outro aluno. Não altera nem
-- enfraquece nenhuma policy de RLS. anon não executa.
--
-- _today: dia civil do Acre calculado no cliente (acreDateKey), para o
-- contador "hoje" bater exatamente com o que a tela já mostrava. Se vier nulo,
-- usa o dia atual do Acre no servidor.
--
-- Dependência: question_reinforcement_attempts precisa existir
-- (20261014010000_question_reinforcement.sql). Se não existir, esta migration
-- falha na criação da função e nada muda — o cliente cai para o caminho antigo.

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

  with first_answers as (
    select distinct on (t.question_source, t.question_id)
      t.id, t.question_id, t.question_source, t.subject, t.is_correct, t.created_at
    from public.question_training_responses t
    where t.user_id = _uid
      and t.question_id is not null
      and t.is_correct is not null
    order by t.question_source, t.question_id, t.created_at, t.id
  ),
  latest_reinforcement as (
    select distinct on (r.question_source, r.question_id)
      r.id, r.question_id, r.question_source, r.is_correct, r.created_at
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

-- Índices de apoio aos distinct on / group by acima. "if not exists": se já
-- houver índice equivalente com outro nome, estes serão apenas redundantes
-- (custo de escrita pequeno); conferir antes de aplicar e remover os que
-- duplicarem. Criação comum (não concorrente) trava escrita na tabela por
-- instantes — aplicar em horário de pouco uso.
create index if not exists idx_training_user_question_first
  on public.question_training_responses (user_id, question_source, question_id, created_at, id);
create index if not exists idx_reinforcement_user_question_latest
  on public.question_reinforcement_attempts (user_id, question_source, question_id, created_at desc, id desc);
create index if not exists idx_study_sessions_user_date
  on public.study_sessions (user_id, study_date);

notify pgrst, 'reload schema';
