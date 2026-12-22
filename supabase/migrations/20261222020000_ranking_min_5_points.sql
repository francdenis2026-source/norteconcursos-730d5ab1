-- Ranking: só aparece na classificação quem tem pontuação mínima de 5 pontos.
-- Vale para o ranking geral, de questões e de simulados, para o pódio e as listas da página inicial e para o resumo do aluno.
-- Quem tem menos de 5 pontos continua com a conta, os pontos e o histórico; só não entra na lista até chegar a 5.
-- Nenhum ponto, resposta ou cadastro é alterado: só os critérios de quem é listado (mudança de "maior que 0" para "5 ou mais").

-- get_ranking_page
CREATE OR REPLACE FUNCTION public.get_ranking_page(_kind text DEFAULT 'general'::text, _page integer DEFAULT 1, _page_size integer DEFAULT 20, _search text DEFAULT ''::text, _period text DEFAULT 'all'::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  result jsonb;
  size integer := least(greatest(coalesce(_page_size, 20), 1), 100);
  requested integer := greatest(coalesce(_page, 1), 1);
  needle text := public._ranking_search_key(left(trim(coalesce(_search, '')), 100));
  since timestamptz;
begin
  if auth.uid() is null then raise insufficient_privilege using message = 'Authentication required'; end if;
  if _kind not in ('general', 'questions', 'simulators') or _kind is null then
    raise invalid_parameter_value using message = 'Invalid ranking section';
  end if;
  if _period not in ('all', 'month') or _period is null then
    raise invalid_parameter_value using message = 'Invalid ranking period';
  end if;
  since := case _period
    when 'month' then date_trunc('month', now() at time zone 'America/Rio_Branco') at time zone 'America/Rio_Branco'
    else '-infinity'::timestamptz end;
  with events as materialized (select * from public.score_events(since)),
  lifetime as materialized (select user_id,qp+sp+fp+ep total from public.score_events()),
  participants as (
    select p.id as user_id,
      case when coalesce(trim(p.full_name), '') = '' then 'Candidato Norte'
        when array_length(regexp_split_to_array(trim(p.full_name), '\s+'), 1) = 1 then trim(p.full_name)
        else split_part(trim(p.full_name), ' ', 1) || ' ' || left((regexp_split_to_array(trim(p.full_name), '\s+'))[array_length(regexp_split_to_array(trim(p.full_name), '\s+'), 1)], 1) || '.' end as display_name,
      coalesce(e.qp, 0) as qp, coalesce(e.sp, 0) as sp, coalesce(e.fp, 0) as fp, coalesce(e.ep, 0) as ep,
      coalesce(e.hrs, 0) as hrs, coalesce(e.qn, 0) as qn, coalesce(e.qc, 0) as qc, coalesce(e.sn, 0) as sn
    from public.profiles p left join events e on e.user_id = p.id
    where not exists (select 1 from public.user_roles ur where ur.user_id = p.id and ur.role = 'admin')
  ), scored as (
    select p.*, p.qp + p.sp + p.fp + p.ep as total,
      case _kind when 'questions' then p.qp when 'simulators' then p.sp else p.qp + p.sp + p.fp + p.ep end as points
    from participants p
  ), eligible as (
    select s.*, rank() over (order by s.points desc,
      coalesce(s.qc::numeric/nullif(s.qn,0),-1) desc, nc_catalog_internal.ranking_active_days_v3(s.user_id,since) desc
    ) as position
    from scored s where s.points >= 5
  ), public_entries as (
    select e.position as rank_position, s.user_id, s.display_name, s.points,
      s.qp as question_points, s.sp as simulator_points, 0 as study_points, s.fp + s.ep as extra_points,
      s.hrs as study_hours, s.qn as questions,
      case when s.qn > 0 then round(100.0 * s.qc / s.qn)::integer else 0 end as accuracy,
      s.sn as simulators, s.user_id = auth.uid() as is_me, lv.stars, lv.level_name
    from scored s left join eligible e using (user_id)
    left join lifetime l on l.user_id=s.user_id
    cross join lateral public.level_of(coalesce(l.total,0)) lv
  ), matches as (
    select * from public_entries e where e.rank_position is not null
      and (needle = '' or strpos(public._ranking_search_key(e.display_name), needle) > 0)
  ), counts as (
    select count(*) as total, (select count(*) from eligible) as participants from matches
  ), paging as (
    select c.*, greatest(1, ceil(c.total::numeric / size)::integer) as page_count,
      least(requested, greatest(1, ceil(c.total::numeric / size)::integer)) as page
    from counts c
  ), page_entries as (
    select e.* from matches e order by e.rank_position, e.user_id
    limit size offset (select (p.page::bigint - 1) * size from paging p)
  )
  select jsonb_build_object(
    'entries', coalesce((select jsonb_agg(to_jsonb(e) order by e.rank_position, e.user_id) from page_entries e), '[]'::jsonb),
    'my_entry', (select to_jsonb(e) from public_entries e where e.is_me),
    'total', p.total, 'participants', p.participants, 'page', p.page, 'page_size', size, 'page_count', p.page_count
  ) into result from paging p;
  return result;
end $function$;

-- get_ranking_section
CREATE OR REPLACE FUNCTION public.get_ranking_section(_kind text, _limit integer DEFAULT 20)
 RETURNS TABLE(rank_position bigint, user_id uuid, display_name text, points integer, question_points integer, simulator_points integer, study_points integer, extra_points integer, study_hours numeric, questions integer, accuracy integer, simulators integer, is_me boolean, stars integer, level_name text)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with events as (select * from public.score_events()),
  participants as (
    select p.id as user_id, coalesce(e.qp, 0) as qp, coalesce(e.sp, 0) as sp,
      coalesce(e.fp, 0) as fp, coalesce(e.ep, 0) as ep, coalesce(e.hrs, 0) as hrs,
      coalesce(e.qn, 0) as qn, coalesce(e.qc, 0) as qc, coalesce(e.sn, 0) as sn
    from public.profiles p left join events e on e.user_id = p.id
    where not exists (select 1 from public.user_roles ur where ur.user_id = p.id and ur.role = 'admin')
  ),
  scored as (
    select x.*, x.qp + x.sp + x.fp + x.ep as total,
      case _kind when 'questions' then x.qp when 'simulators' then x.sp else x.qp + x.sp + x.fp + x.ep end as ranking_total
    from participants x
  )
  select rank() over (order by s.ranking_total desc, coalesce(s.qc::numeric/nullif(s.qn,0),-1) desc, nc_catalog_internal.ranking_active_days_v3(s.user_id,'-infinity'::timestamptz) desc), s.user_id,
    case when coalesce(trim(p.full_name), '') = '' then 'Candidato Norte'
      when array_length(regexp_split_to_array(trim(p.full_name), '\s+'), 1) = 1 then trim(p.full_name)
      else split_part(trim(p.full_name), ' ', 1) || ' ' || left((regexp_split_to_array(trim(p.full_name), '\s+'))[array_length(regexp_split_to_array(trim(p.full_name), '\s+'), 1)], 1) || '.' end,
    s.ranking_total, s.qp, s.sp, 0, s.fp + s.ep, s.hrs, s.qn,
    case when s.qn > 0 then round(100.0 * s.qc / s.qn)::int else 0 end, s.sn,
    s.user_id = auth.uid(), lv.stars, lv.level_name
  from scored s left join public.profiles p on p.id = s.user_id
  cross join lateral public.level_of(s.total) lv
  where s.ranking_total >= 5
  order by 1
  limit least(greatest(_limit, 1), 100)
$function$;

-- get_public_ranking_showcase
CREATE OR REPLACE FUNCTION public.get_public_ranking_showcase()
 RETURNS TABLE(rank_position bigint, display_name text, points integer, accuracy integer, questions integer, simulators integer, stars integer)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with scores as (
    select p.id as user_id, p.full_name,
           coalesce(e.qp,0) qp, coalesce(e.sp,0) sp, coalesce(e.fp,0) fp, coalesce(e.ep,0) ep,
           coalesce(e.qn,0) qn, coalesce(e.qc,0) qc, coalesce(e.sn,0) sn
    from public.profiles p
    left join public.score_events() e on e.user_id=p.id
    where not exists (select 1 from public.user_roles ur where ur.user_id=p.id and ur.role='admin')
  ), ranked as (
    select s.*, (s.qp+s.sp+s.fp+s.ep)::integer total,
           rank() over (order by (s.qp+s.sp+s.fp+s.ep) desc,
                        coalesce(s.qc::numeric/nullif(s.qn,0),-1) desc, nc_catalog_internal.ranking_active_days_v3(s.user_id,'-infinity'::timestamptz) desc) as pos
    from scores s
    where s.qp+s.sp+s.fp+s.ep >= 5
  )
  select r.pos,
    case when coalesce(trim(r.full_name),'')='' then 'Candidato Norte'
         when array_length(regexp_split_to_array(trim(r.full_name),'\s+'),1)=1 then trim(r.full_name)
         else split_part(trim(r.full_name),' ',1)||' '||
              left((regexp_split_to_array(trim(r.full_name),'\s+'))[array_length(regexp_split_to_array(trim(r.full_name),'\s+'),1)],1)||'.'
    end,
    r.total,
    case when r.qn>0 then round(100.0*r.qc/r.qn)::integer else 0 end,
    r.qn, r.sn, lv.stars
  from ranked r
  cross join lateral public.level_of(r.total) lv
  order by r.pos, r.user_id
  limit 4;
$function$;

-- refresh_ranking_strengths_cache
CREATE OR REPLACE FUNCTION public.refresh_ranking_strengths_cache()
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if not pg_try_advisory_xact_lock(hashtext('ranking_strengths_cache')) then return; end if;
  delete from public.ranking_strengths_cache;
  insert into public.ranking_strengths_cache (rank_position, user_id, strengths, subjects, last_activity)
  with scores as (
    select p.id as user_id, coalesce(e.qp,0) qp, coalesce(e.sp,0) sp, coalesce(e.fp,0) fp, coalesce(e.ep,0) ep,
           coalesce(e.qn,0) qn, coalesce(e.qc,0) qc
    from public.profiles p left join public.score_events() e on e.user_id = p.id
    where not exists (select 1 from public.user_roles ur where ur.user_id = p.id and ur.role = 'admin')
  ), ranked as (
    select s.user_id, rank() over (order by (s.qp+s.sp+s.fp+s.ep) desc, coalesce(s.qc::numeric/nullif(s.qn,0),-1) desc, nc_catalog_internal.ranking_active_days_v3(s.user_id,'-infinity'::timestamptz) desc) as pos
    from scores s where s.qp+s.sp+s.fp+s.ep >= 5
  ), top4 as materialized (
    select user_id, pos from ranked order by pos, user_id limit 4
  )
  select t.pos, t.user_id, public._ranking_strengths_of(t.user_id, 3), public._ranking_subjects_of(t.user_id),
         public._ranking_last_activity(t.user_id)
  from top4 t;
end
$function$;

-- refresh_public_ranking_home
create or replace function public.refresh_public_ranking_home()
returns boolean language plpgsql volatile security definer set search_path = public, pg_temp as $$
declare snapshot jsonb;
begin
  -- O refresh pode ser pesado: usa timeout proprio, maior que o do projeto.
  perform set_config('statement_timeout', '45000', true);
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
    where pts >= 5 order by pos, t.user_id limit 4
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
    (select (max(e.at) at time zone 'America/Rio_Branco')::date from ev e where e.user_id = t.user_id) as last_answer,
    public._ranking_last_access_at(t.user_id) as last_access_at,
    (select max(e.at) from ev e where e.user_id = t.user_id) as last_answer_at
  from top4 t join public.profiles p on p.id = t.user_id
  cross join lateral public.level_of(t.pts) lv
  ) r;
  insert into public.ranking_home_snapshot (id, rows, updated_at) values (1, snapshot, now())
  on conflict (id) do update set rows = excluded.rows, updated_at = excluded.updated_at;
  return true;
end $$;

-- Atualiza os resumos prontos da página inicial com a nova regra.
select public.refresh_ranking_strengths_cache();
select public.refresh_public_ranking_home();
