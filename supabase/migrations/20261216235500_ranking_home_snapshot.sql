-- Ranking da página inicial: resumo pronto, com cada dado preso ao próprio aluno.
-- Só acrescenta objetos. A única função existente alterada é admin_students_access (último acesso real).
-- Nenhuma resposta, ponto ou cadastro é modificado.

create index if not exists question_identity_snapshot_source_idx
  on nc_catalog_internal.question_identity_snapshot (source_id, source_table);

-- Último acesso comprovado: entrada, visita, tempo ativo ou resposta. Nada é estimado.
create or replace function public._ranking_last_access_at(_uid uuid)
returns timestamptz language sql stable security definer set search_path = public, pg_temp as $$
  select max(at) from (
    select u.last_sign_in_at as at from auth.users u where u.id = _uid
    union all select max(s.created_at) from auth.sessions s where s.user_id = _uid
    union all select max(v.updated_at) from public.user_streaks v where v.user_id = _uid
    union all select max(x.last_seen_at) from public.study_sessions x where x.user_id = _uid
    union all select max(t.created_at) from public.question_training_responses t where t.user_id = _uid
    union all select max(r.created_at) from public.question_reinforcement_attempts r where r.user_id = _uid
    union all select max(a.created_at) from public.simulator_attempts a where a.user_id = _uid
    union all select max(p.created_at) from public.pcac_study_responses p where p.user_id = _uid
  ) x;
$$;
create or replace function public._ranking_last_access(_uid uuid)
returns date language sql stable security definer set search_path = public, pg_temp as $$
  select (public._ranking_last_access_at(_uid) at time zone 'America/Rio_Branco')::date;
$$;
revoke all on function public._ranking_last_access_at(uuid) from public, anon, authenticated;
revoke all on function public._ranking_last_access(uuid) from public, anon, authenticated;

create table if not exists public.ranking_home_snapshot (
  id smallint primary key default 1 check (id = 1),
  rows jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.ranking_home_snapshot enable row level security;
revoke all on public.ranking_home_snapshot from public, anon, authenticated;

create or replace function public.refresh_public_ranking_home()
returns boolean language plpgsql volatile security definer set search_path = public, pg_temp as $$
declare snapshot jsonb;
begin
  if exists (select 1 from public.ranking_home_snapshot where updated_at > now() - interval '2 minutes') then return false; end if;
  if not pg_try_advisory_xact_lock(hashtext('ranking_home_snapshot')) then return false; end if;
  select coalesce(jsonb_agg(to_jsonb(r) order by r.rank_position), '[]'::jsonb) into snapshot from (
  with ev as materialized (
    select e.* from nc_catalog_internal.ranking_question_events_v2 e
    where not exists (select 1 from public.user_roles r where r.user_id = e.user_id and r.role = 'admin')
  ), totals as (
    select user_id, sum(points)::int pts, count(*)::int qn, (count(*) filter (where ok))::int qc,
           count(distinct attempt_id)::int sn, count(distinct d) days
    from ev group by 1
  ), top4 as materialized (
    select t.*, rank() over (order by pts desc, t.qc::numeric / t.qn desc, days desc) pos
    from totals t join public.profiles p on p.id = t.user_id
    where pts > 0 order by pos, t.user_id limit 4
  ), answered as (
    select e.user_id, e.ok, coalesce(
      (select nullif(trim(b.subject), '') from public.board_exam_questions b where b.id = q.question_id),
      (select nullif(trim(o.subject), '') from public.official_exam_questions o where o.id = q.question_id),
      (select nullif(trim(c.subject), '') from public.curated_question_catalog c where c.id = q.question_id),
      nullif(trim(q.subject), ''), 'Outras') subj
    from ev e join top4 using (user_id)
    join lateral (
      select t.question_id, t.subject from public.question_training_responses t where e.kind = 'q' and t.id = e.id
      union all
      select r.question_id, r.subject from public.simulator_responses r where e.kind = 's' and r.id = e.id
    ) q on true
  ), named as (
    select user_id, ok, case
      when lower(subj) ~ '^(noções|nocoes)?\s*(de|do|da)?\s*contabilidade' then 'Contabilidade'
      when lower(subj) ~ 'inform[aá]tica' then 'Informática'
      when lower(subj) ~ '^(noções|nocoes)?\s*(de|do|da)?\s*direito administrativo' then 'Direito Administrativo'
      when lower(subj) ~ '^(noções|nocoes)?\s*(de|do|da)?\s*direito constitucional' then 'Direito Constitucional'
      when lower(subj) ~ '^(noções|nocoes)?\s*(de|do|da)?\s*direito penal' then 'Direito Penal'
      else regexp_replace(subj, '^(noções|nocoes)\s+(de|do|da)\s+', '', 'i') end subj
    from answered
  ), stats as (
    select user_id, mode() within group (order by subj) s, count(*)::int n, (count(*) filter (where ok))::int c
    from named group by user_id, lower(subj)
  ), scored as (
    select *, round(100.0 * c / n)::int pct,
      ((c::float8/n) + 0.8192/n - 1.28*sqrt(((c::float8/n)*(1-c::float8/n) + 0.4096/n)/n)) / (1 + 1.6384/n) wilson
    from stats
  )
  select t.pos as rank_position,
    case when coalesce(trim(p.full_name), '') = '' then 'Candidato Norte'
      when trim(p.full_name) !~ '\s' then trim(p.full_name)
      else split_part(trim(p.full_name), ' ', 1) || ' ' || left(regexp_replace(trim(p.full_name), '^.*\s', ''), 1) || '.' end as display_name,
    t.pts as points, round(100.0 * t.qc / t.qn)::int as accuracy, t.qn as questions, t.sn as simulators, lv.stars,
    coalesce((select sum(greatest(s.active_seconds, 0)) from public.study_sessions s where s.user_id = t.user_id), 0)::bigint as study_seconds,
    coalesce((select jsonb_agg(jsonb_build_object('s', x.s, 'pct', x.pct, 'n', x.n, 'c', x.c) order by x.wilson desc, x.n desc)
      from (select * from scored z where z.user_id = t.user_id and z.n >= 5 and z.pct >= 50 order by z.wilson desc, z.n desc limit 3) x), '[]'::jsonb) as strengths,
    coalesce((select jsonb_agg(jsonb_build_object('s', x.s, 'pct', x.pct, 'n', x.n, 'c', x.c) order by x.n desc, x.s)
      from scored x where x.user_id = t.user_id), '[]'::jsonb) as subjects,
    public._ranking_last_access(t.user_id) as last_access,
    (select (max(e.at) at time zone 'America/Rio_Branco')::date from ev e where e.user_id = t.user_id) as last_answer
  from top4 t join public.profiles p on p.id = t.user_id
  cross join lateral public.level_of(t.pts) lv
  ) r;
  insert into public.ranking_home_snapshot (id, rows, updated_at) values (1, snapshot, now())
  on conflict (id) do update set rows = excluded.rows, updated_at = excluded.updated_at;
  return true;
end $$;
revoke all on function public.refresh_public_ranking_home() from public;
grant execute on function public.refresh_public_ranking_home() to anon, authenticated;

create or replace function public.get_public_ranking_home()
returns table(rank_position bigint, display_name text, points integer, accuracy integer, questions integer, simulators integer,
  stars integer, study_seconds bigint, strengths jsonb, subjects jsonb, last_access date, last_answer date, updated_at timestamptz)
language sql stable security definer set search_path = public, pg_temp as $$
  select r.*, s.updated_at from public.ranking_home_snapshot s
  cross join lateral jsonb_to_recordset(s.rows) as r(rank_position bigint, display_name text, points integer, accuracy integer,
    questions integer, simulators integer, stars integer, study_seconds bigint, strengths jsonb, subjects jsonb,
    last_access date, last_answer date)
  order by r.rank_position;
$$;
revoke all on function public.get_public_ranking_home() from public;
grant execute on function public.get_public_ranking_home() to anon, authenticated;

create or replace function public.admin_students_access()
returns table(id uuid, created_at timestamptz, last_sign_in_at timestamptz, email_confirmed boolean)
language sql stable security definer set search_path = public, auth as $$
  select u.id, u.created_at, public._ranking_last_access_at(u.id), u.email_confirmed_at is not null
  from auth.users u where public.has_role(auth.uid(), 'admin')
$$;

select public.refresh_public_ranking_home();
notify pgrst, 'reload schema';
