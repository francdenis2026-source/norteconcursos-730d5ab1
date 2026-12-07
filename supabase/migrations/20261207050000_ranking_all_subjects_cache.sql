-- Ranking: todas as matérias do aluno (não só os 3 pontos fortes) e cache para a homepage não estourar o tempo.

-- 1) Estatística por matéria (primeira resposta de cada questão), base única para pontos fortes e lista completa.
create or replace function public._ranking_subject_stats(_uid uuid)
returns table(s text, n integer, c integer)
language sql stable security definer set search_path = public as $$
  with raw as (
    select t.question_id::text as qid, t.created_at as at, t.is_correct as ok,
           coalesce(nullif(trim(q.subject), ''), nullif(trim(t.subject), '')) as subj
    from public.question_training_responses t
    left join lateral (
      select z.subject from (
        select b.subject from public.board_exam_questions b where b.id = t.question_id
        union all select o.subject from public.official_exam_questions o where o.id = t.question_id
        union all select c.subject from public.curated_question_catalog c where c.id = t.question_id
      ) z limit 1
    ) q on true
    where t.user_id = _uid and t.question_source <> 'personal' and t.selected_answer is not null
    union all
    select r.question_id::text, a.finished_at, r.is_correct,
           coalesce(nullif(trim(q.subject), ''), nullif(trim(r.subject), ''))
    from public.simulator_responses r
    join public.simulator_attempts a on a.id = r.attempt_id
    left join lateral (
      select z.subject from (
        select b.subject from public.board_exam_questions b where b.id = r.question_id
        union all select o.subject from public.official_exam_questions o where o.id = r.question_id
        union all select c.subject from public.curated_question_catalog c where c.id = r.question_id
      ) z limit 1
    ) q on true
    where a.user_id = _uid and r.selected_answer is not null and r.is_correct is not null
    union all
    select 'k:' || p.question_key, p.answered_at, p.is_correct, nullif(trim(p.subject_name), '')
    from public.pcac_study_responses p
    where p.user_id = _uid
  ), first_ans as (
    select distinct on (qid) qid, ok, subj from raw order by qid, at
  ), norm as (
    select ok,
      case
        when lower(subj) ~ '^(noções|nocoes)?\s*(de|do|da)?\s*contabilidade' then 'Contabilidade'
        when lower(subj) ~ 'inform[aá]tica' then 'Informática'
        when lower(subj) ~ '^(noções|nocoes)?\s*(de|do|da)?\s*direito administrativo' then 'Direito Administrativo'
        when lower(subj) ~ '^(noções|nocoes)?\s*(de|do|da)?\s*direito constitucional' then 'Direito Constitucional'
        when lower(subj) ~ '^(noções|nocoes)?\s*(de|do|da)?\s*direito penal' then 'Direito Penal'
        else regexp_replace(subj, '^(noções|nocoes)\s+(de|do|da)\s+', '', 'i')
      end as subj
    from first_ans
    where subj is not null and lower(subj) <> 'estudo pc-ac'
  )
  select mode() within group (order by subj) as s, count(*)::int as n, (count(*) filter (where ok))::int as c
  from norm group by lower(subj);
$$;
revoke all on function public._ranking_subject_stats(uuid) from public, anon, authenticated;

-- 2) Pontos fortes: mesma regra de antes (mínimo de 10 respostas, ordem pelo limite inferior de Wilson).
create or replace function public._ranking_strengths_of(_uid uuid, _limit integer default 3)
returns jsonb language sql stable security definer set search_path = public as $$
  with agg as (select * from public._ranking_subject_stats(_uid) where n >= 10),
  scored as (
    select s, n, c, round(100.0 * c / n)::int as pct,
           ((c::float8 / n) + 0.8192 / n - 1.28 * sqrt(((c::float8 / n) * (1 - c::float8 / n) + 0.4096 / n) / n)) / (1 + 1.6384 / n) as score
    from agg
  )
  select coalesce(jsonb_agg(jsonb_build_object('s', s, 'pct', pct, 'n', n, 'c', c) order by score desc, n desc), '[]'::jsonb)
  from (select * from scored order by score desc, n desc limit greatest(1, least(coalesce(_limit, 3), 6))) t;
$$;
revoke all on function public._ranking_strengths_of(uuid, integer) from public, anon, authenticated;

-- 3) Todas as matérias respondidas (qualquer quantidade), da que tem mais questões para a que tem menos.
create or replace function public._ranking_subjects_of(_uid uuid)
returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('s', s, 'pct', round(100.0 * c / n)::int, 'n', n, 'c', c) order by n desc, s), '[]'::jsonb)
  from (select * from public._ranking_subject_stats(_uid) where n > 0 order by n desc, s limit 40) t;
$$;
revoke all on function public._ranking_subjects_of(uuid) from public, anon, authenticated;

-- 4) Perfil no ranking (usuário logado): lista completa.
create or replace function public.get_ranking_subjects(_user uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is null then raise insufficient_privilege using message = 'Authentication required'; end if;
  if exists (select 1 from public.user_roles where user_id = _user and role = 'admin') then return '[]'::jsonb; end if;
  return public._ranking_subjects_of(_user);
end $$;
revoke all on function public.get_ranking_subjects(uuid) from public, anon;
grant execute on function public.get_ranking_subjects(uuid) to authenticated;

-- 5) Cache dos 4 primeiros da homepage (renovado no máximo a cada 10 minutos).
create table if not exists public.ranking_strengths_cache (
  rank_position bigint not null,
  user_id uuid not null,
  strengths jsonb not null default '[]'::jsonb,
  subjects jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.ranking_strengths_cache enable row level security;
revoke all on public.ranking_strengths_cache from anon, authenticated;

create or replace function public.refresh_ranking_strengths_cache()
returns void language plpgsql volatile security definer set search_path = public as $$
begin
  -- Só um processo renova por vez; os demais seguem com o cache atual.
  if not pg_try_advisory_xact_lock(hashtext('ranking_strengths_cache')) then return; end if;
  delete from public.ranking_strengths_cache;
  insert into public.ranking_strengths_cache (rank_position, user_id, strengths, subjects)
  with scores as (
    select p.id as user_id, coalesce(e.qp,0) qp, coalesce(e.sp,0) sp, coalesce(e.fp,0) fp, coalesce(e.ep,0) ep,
           coalesce(e.qn,0) qn, coalesce(e.qc,0) qc
    from public.profiles p left join public.score_events() e on e.user_id = p.id
    where not exists (select 1 from public.user_roles ur where ur.user_id = p.id and ur.role = 'admin')
  ), ranked as (
    select s.user_id, rank() over (order by (s.qp+s.sp+s.fp+s.ep) desc, coalesce(s.qc::numeric/nullif(s.qn,0),-1) desc,
                                    s.qc desc, s.qn desc, s.sp desc) as pos
    from scores s where s.qp+s.sp+s.fp+s.ep > 0
  ), top4 as materialized (
    -- Limita antes de calcular as matérias: só 4 alunos passam pela conta pesada.
    select user_id, pos from ranked order by pos, user_id limit 4
  )
  select t.pos, t.user_id, public._ranking_strengths_of(t.user_id, 3), public._ranking_subjects_of(t.user_id) from top4 t;
end $$;
revoke all on function public.refresh_ranking_strengths_cache() from public, anon, authenticated;

drop function if exists public.get_public_ranking_strengths();
create function public.get_public_ranking_strengths()
returns table(rank_position bigint, strengths jsonb, subjects jsonb)
language plpgsql volatile security definer set search_path = public as $$
declare _age interval;
begin
  select now() - max(updated_at) into _age from public.ranking_strengths_cache;
  if _age is null or _age > interval '10 minutes' then
    begin
      perform public.refresh_ranking_strengths_cache();
    exception when others then
      null; -- se a renovação falhar, devolve o cache anterior
    end;
  end if;
  return query select c.rank_position, c.strengths, c.subjects from public.ranking_strengths_cache c order by c.rank_position, c.user_id;
end $$;
revoke all on function public.get_public_ranking_strengths() from public, anon, authenticated;
grant execute on function public.get_public_ranking_strengths() to anon, authenticated;

select public.refresh_ranking_strengths_cache();
notify pgrst, 'reload schema';
