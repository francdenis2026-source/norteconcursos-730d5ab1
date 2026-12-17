SET LOCAL lock_timeout='3s'; SET LOCAL statement_timeout='60s';
CREATE TABLE nc_catalog_internal.ranking_v3_baseline AS SELECT p.id user_id,coalesce(e.qp+e.sp+e.fp+e.ep,0) previous_points,l.total_points legacy_points,clock_timestamp() captured_at FROM public.profiles p LEFT JOIN public.score_events() e ON e.user_id=p.id LEFT JOIN public.user_rank_profiles l ON l.user_id=p.id;
ALTER TABLE nc_catalog_internal.ranking_v3_baseline ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON nc_catalog_internal.ranking_v3_baseline FROM PUBLIC,anon,authenticated;
CREATE OR REPLACE VIEW nc_catalog_internal.ranking_question_events_v2 WITH (security_invoker=true) AS WITH keys AS MATERIALIZED (
         SELECT official_exam_questions.id,
            'official_exam_questions'::text AS tbl,
            official_exam_questions.official_answer AS ans
           FROM official_exam_questions
          WHERE official_exam_questions.content_status = 'active'::text AND (official_exam_questions.official_answer = ANY (ARRAY['A'::text, 'B'::text, 'C'::text, 'D'::text, 'E'::text]))
        UNION ALL
         SELECT curated_question_catalog.id,
            'curated_question_catalog'::text,
            curated_question_catalog.official_answer
           FROM curated_question_catalog
          WHERE curated_question_catalog.content_status = 'active'::text AND (curated_question_catalog.official_answer = ANY (ARRAY['A'::text, 'B'::text, 'C'::text, 'D'::text, 'E'::text]))
        UNION ALL
         SELECT board_exam_questions.id,
            'board_exam_questions'::text,
            board_exam_questions.official_answer
           FROM board_exam_questions
          WHERE board_exam_questions.content_status = 'active'::text AND (board_exam_questions.official_answer = ANY (ARRAY['A'::text, 'B'::text, 'C'::text, 'D'::text, 'E'::text]))
        ), candidates AS (
         SELECT t.id,
            t.user_id,
            t.created_at AS at,
            t.selected_answer,
            t.asked_for_help AS help,
            t.response_seconds,
            NULL::uuid AS attempt_id,
            'q'::text AS kind,
            k.tbl,
            k.id AS question_id,
            k.ans
           FROM question_training_responses t
             JOIN keys k ON k.id = t.question_id AND (t.question_table = k.tbl OR t.question_table IS NULL AND (( SELECT count(*) AS count
                   FROM keys z
                  WHERE z.id = t.question_id)) = 1)
          WHERE t.question_source <> 'personal'::text AND (t.selected_answer = ANY (ARRAY['A'::text, 'B'::text, 'C'::text, 'D'::text, 'E'::text])) AND t.ranking_first IS DISTINCT FROM false
        UNION ALL
         SELECT r.id,
            r.user_id,
            r.created_at,
            r.selected_answer,
            false,
            a.duration_seconds,
            r.attempt_id,
            's'::text,
            k.tbl,
            k.id,
            k.ans
           FROM simulator_responses r
             JOIN simulator_attempts a ON a.id = r.attempt_id AND a.user_id = r.user_id
             JOIN keys k ON k.id = r.question_id AND (r.question_table = k.tbl OR r.question_table IS NULL AND (( SELECT count(*) AS count
                   FROM keys z
                  WHERE z.id = r.question_id)) = 1)
          WHERE r.question_source <> 'personal'::text AND (r.selected_answer = ANY (ARRAY['A'::text, 'B'::text, 'C'::text, 'D'::text, 'E'::text])) AND r.ranking_first IS DISTINCT FROM false AND a.finished_at IS NOT NULL
        ), firsts AS (
         SELECT DISTINCT ON (c.user_id, (COALESCE(m.canonical_id, c.question_id))) c.id,
            c.user_id,
            c.at,
            c.selected_answer,
            c.help,
            c.response_seconds,
            c.attempt_id,
            c.kind,
            c.tbl,
            c.question_id,
            c.ans,
            COALESCE(m.canonical_id, c.question_id) AS canonical_id,
            c.selected_answer = c.ans AS ok
           FROM candidates c
             LEFT JOIN nc_catalog_internal.question_identity_snapshot m ON m.source_table = c.tbl AND m.source_id = c.question_id
          ORDER BY c.user_id, (COALESCE(m.canonical_id, c.question_id)), c.at, c.kind, c.id
        ), spaced AS (
         SELECT f.id,
            f.user_id,
            f.at,
            f.selected_answer,
            f.help,
            f.response_seconds,
            f.attempt_id,
            f.kind,
            f.tbl,
            f.question_id,
            f.ans,
            f.canonical_id,
            f.ok,
            lag(f.at) OVER (PARTITION BY f.user_id, f.kind ORDER BY f.at, f.id) AS prev_at
           FROM firsts f
        ), valid AS (
         SELECT s.id,
            s.user_id,
            s.at,
            s.selected_answer,
            s.help,
            s.response_seconds,
            s.attempt_id,
            s.kind,
            s.tbl,
            s.question_id,
            s.ans,
            s.canonical_id,
            s.ok,
            s.prev_at,
            (s.at AT TIME ZONE 'America/Rio_Branco'::text)::date AS d
           FROM spaced s
          WHERE s.kind = 'q'::text AND s.response_seconds >= 4 AND (s.prev_at IS NULL OR (s.at - s.prev_at) >= '00:00:04'::interval) OR s.kind = 's'::text AND s.response_seconds >= (10 * (( SELECT count(*) AS count
                   FROM simulator_responses r
                  WHERE r.attempt_id = s.attempt_id AND r.selected_answer IS NOT NULL)))
        ), numbered AS (
         SELECT v.id,
            v.user_id,
            v.at,
            v.selected_answer,
            v.help,
            v.response_seconds,
            v.attempt_id,
            v.kind,
            v.tbl,
            v.question_id,
            v.ans,
            v.canonical_id,
            v.ok,
            v.prev_at,
            v.d,
            row_number() OVER (PARTITION BY v.user_id, v.d ORDER BY v.at, v.kind, v.id) AS rn
           FROM valid v
        )
 SELECT id,
    user_id,
    at,
    d,
    canonical_id,
    attempt_id,
    kind,
    ok,
    COALESCE(help, false) AS help,
        CASE WHEN ok AND NOT coalesce(help,false) THEN 1 ELSE 0 END AS points
   FROM numbered
  WHERE rn <= 200;
CREATE FUNCTION nc_catalog_internal.ranking_active_days_v3(_uid uuid,_since timestamptz) RETURNS bigint LANGUAGE sql STABLE SET search_path TO '' AS $$ SELECT count(distinct d) FROM nc_catalog_internal.ranking_question_events_v2 WHERE user_id=_uid AND at>=_since $$;
REVOKE ALL ON FUNCTION nc_catalog_internal.ranking_active_days_v3(uuid,timestamptz) FROM PUBLIC,anon,authenticated;
CREATE OR REPLACE FUNCTION public.score_events(_since timestamp with time zone DEFAULT '-infinity'::timestamp with time zone)
 RETURNS TABLE(user_id uuid, qp integer, sp integer, fp integer, ep integer, dp integer, hp integer, hrs numeric, qn integer, qc integer, sn integer)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
with ev as materialized (select * from nc_catalog_internal.ranking_question_events_v2 where at>=_since),
q as (select user_id,sum(points) filter(where kind='q')::int qp,sum(points) filter(where kind='s')::int sp,count(*)::int n,count(*) filter(where ok)::int c,count(distinct attempt_id)::int sn from ev group by 1),
s as (select user_id,study_date d,sum(greatest(active_seconds,0))::bigint secs from public.study_sessions where started_at>=_since group by 1,2),
sd as (select user_id,sum(secs) secs,(sum(least(secs,10800))/720)::int hp from s group by 1),
days as (select user_id,d from s where secs>=1200 union select user_id,d from ev group by 1,2 having count(*)>=10),
dc as (select user_id,(count(*)*5)::int dp from days group by 1),
users as (select user_id from q union select user_id from sd)
select u.user_id,coalesce(q.qp,0),coalesce(q.sp,0),0,0,coalesce(dc.dp,0),coalesce(sd.hp,0),round(coalesce(sd.secs,0)/3600.0,1),coalesce(q.n,0),coalesce(q.c,0),coalesce(q.sn,0)
from users u left join q using(user_id) left join sd using(user_id) left join dc using(user_id)
where not exists(select 1 from public.user_roles ur where ur.user_id=u.user_id and ur.role='admin')
$function$;

CREATE OR REPLACE FUNCTION public.level_of(_points integer)
 RETURNS TABLE(stars integer, level_name text, level_min integer, next_min integer)
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO 'public', 'pg_temp'
AS $function$
  select case when _points >= 1500 then 5 when _points >= 750 then 4 when _points >= 300 then 3 when _points >= 100 then 2 else 1 end,
         case when _points >= 1500 then 'Elite' when _points >= 750 then 'Especialista' when _points >= 300 then 'Avançado' when _points >= 100 then 'Competidor' else 'Aspirante' end,
         case when _points >= 1500 then 1500 when _points >= 750 then 750 when _points >= 300 then 300 when _points >= 100 then 100 else 0 end,
         case when _points >= 1500 then null when _points >= 750 then 1500 when _points >= 300 then 750 when _points >= 100 then 300 else 100 end
$function$;

CREATE OR REPLACE FUNCTION public.get_simulator_ranking_result(_attempt uuid)
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
with own as (select id,user_id from public.simulator_attempts where id=_attempt and user_id=auth.uid()),
ev as (select count(*)::int n,coalesce(sum(e.points),0)::int pts from nc_catalog_internal.ranking_question_events_v2 e join own o on o.id=e.attempt_id and o.user_id=e.user_id),
raw as (select count(*)::int n,count(*) filter(where r.ranking_first=false)::int repeated from public.simulator_responses r join own o on o.id=r.attempt_id and o.user_id=r.user_id where r.selected_answer is not null)
select jsonb_build_object('eligible',ev.n,'repeated',raw.repeated,'points',ev.pts,'excluded',greatest(0,raw.n-ev.n-raw.repeated)) from own cross join ev cross join raw
$function$;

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
    from scored s where s.points > 0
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

CREATE OR REPLACE FUNCTION public.get_ranking_profile(_user uuid)
 RETURNS TABLE(display_name text, stars integer, level_name text, general_points integer, next_level_at integer, general_position bigint, participants bigint, question_points integer, simulator_points integer, study_points integer, flashcard_points integer, essay_points integer, consistency_points integer, study_hours numeric, questions integer, accuracy integer, simulators integer, best_accuracy numeric, streak integer, medals text[])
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
  ranked as (
    select x.*, x.qp + x.sp + x.fp + x.ep as general,
      rank() over (order by x.qp + x.sp + x.fp + x.ep desc, coalesce(x.qc::numeric/nullif(x.qn,0),-1) desc, nc_catalog_internal.ranking_active_days_v3(x.user_id,'-infinity'::timestamptz) desc) as pos,
      count(*) filter(where x.qp+x.sp+x.fp+x.ep>0) over () as n
    from participants x
  )
  select case when coalesce(trim(p.full_name), '') = '' then 'Candidato Norte'
    when array_length(regexp_split_to_array(trim(p.full_name), '\s+'), 1) = 1 then trim(p.full_name)
    else split_part(trim(p.full_name), ' ', 1) || ' ' || left((regexp_split_to_array(trim(p.full_name), '\s+'))[array_length(regexp_split_to_array(trim(p.full_name), '\s+'), 1)], 1) || '.' end,
    lv.stars, lv.level_name, r.general, lv.next_min, case when r.general>0 then r.pos else null end, r.n, r.qp, r.sp, 0, r.fp, r.ep, 0, r.hrs, r.qn,
    case when r.qn > 0 then round(100.0 * r.qc / r.qn)::int else 0 end, r.sn,
    (select coalesce(max(a.accuracy), 0) from public.simulator_attempts a where a.user_id = r.user_id),
    coalesce((select us.longest_streak from public.user_streaks us where us.user_id = r.user_id), 0),
    coalesce((select array_agg(ac.name order by ac.name) from public.user_achievements ua
      join public.achievements ac on ac.id = ua.achievement_id where ua.user_id = r.user_id), '{}')
  from ranked r left join public.profiles p on p.id = r.user_id
  cross join lateral public.level_of(r.general) lv
  where r.user_id = _user and auth.uid() is not null
$function$;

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
  where s.ranking_total > 0
  order by 1
  limit least(greatest(_limit, 1), 100)
$function$;

CREATE OR REPLACE FUNCTION public.get_public_leaderboard(limit_count integer DEFAULT 20)
 RETURNS TABLE(rank_position bigint, user_id uuid, display_name text, total_points integer, stars integer, level_name text, completed_simulators integer, best_accuracy numeric)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
with e as (select * from public.score_events() where qp+sp+fp+ep>0), ranked as (
select e.*,rank() over(order by qp+sp+fp+ep desc,coalesce(e.qc::numeric/nullif(e.qn,0),-1) desc, nc_catalog_internal.ranking_active_days_v3(e.user_id,'-infinity'::timestamptz) desc) pos from e)
select r.pos,r.user_id,case when coalesce(trim(p.full_name),'')='' then 'Candidato Norte' when array_length(regexp_split_to_array(trim(p.full_name),'\s+'),1)=1 then trim(p.full_name) else split_part(trim(p.full_name),' ',1)||' '||left((regexp_split_to_array(trim(p.full_name),'\s+'))[array_length(regexp_split_to_array(trim(p.full_name),'\s+'),1)],1)||'.' end,
r.qp+r.sp+r.fp+r.ep,lv.stars,lv.level_name,r.sn,coalesce((select max(a.accuracy) from public.simulator_attempts a where a.user_id=r.user_id),0)
from ranked r join public.profiles p on p.id=r.user_id cross join lateral public.level_of(r.qp+r.sp+r.fp+r.ep) lv
order by r.pos,r.user_id limit least(greatest(limit_count,1),100)
$function$;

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
    where s.qp+s.sp+s.fp+s.ep > 0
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
    from scores s where s.qp+s.sp+s.fp+s.ep > 0
  ), top4 as materialized (
    select user_id, pos from ranked order by pos, user_id limit 4
  )
  select t.pos, t.user_id, public._ranking_strengths_of(t.user_id, 3), public._ranking_subjects_of(t.user_id),
         public._ranking_last_activity(t.user_id)
  from top4 t;
end
$function$;

CREATE OR REPLACE FUNCTION public.get_ranking(_period text DEFAULT 'all'::text, _metric text DEFAULT 'points'::text, _limit integer DEFAULT 20)
 RETURNS TABLE(rank_position bigint, user_id uuid, display_name text, points integer, questions integer, accuracy integer, stars integer, level_name text, is_me boolean)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select rank() over (order by t.points desc, coalesce(t.correct::numeric/nullif(t.questions,0),-1) desc, nc_catalog_internal.ranking_active_days_v3(t.user_id,case _period when 'month' then date_trunc('month',now() at time zone 'America/Rio_Branco') at time zone 'America/Rio_Branco' when 'week' then date_trunc('week',now() at time zone 'America/Rio_Branco') at time zone 'America/Rio_Branco' else '-infinity'::timestamptz end) desc),
    t.user_id,
    case when coalesce(trim(p.full_name), '') = '' then 'Candidato Norte'
         when array_length(regexp_split_to_array(trim(p.full_name), '\s+'), 1) = 1 then trim(p.full_name)
         else split_part(trim(p.full_name), ' ', 1) || ' '
              || left((regexp_split_to_array(trim(p.full_name), '\s+'))[array_length(regexp_split_to_array(trim(p.full_name), '\s+'), 1)], 1) || '.' end,
    t.points, t.questions,
    case when t.questions > 0 then round(100.0 * t.correct / t.questions)::int else 0 end,
    t.stars, t.level_name, t.user_id = auth.uid()
  from public.rank_table(_period, _metric) t
  left join public.profiles p on p.id = t.user_id
  order by 1
  limit least(greatest(_limit, 1), 100)
$function$;

CREATE OR REPLACE FUNCTION public.my_rank_summary(_period text DEFAULT 'all'::text, _metric text DEFAULT 'points'::text)
 RETURNS TABLE(user_id uuid, rank_position bigint, total_points integer, stars integer, level_name text, completed_simulators integer, best_accuracy numeric)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with ranked as (
    select r.*, rank() over (
      order by r.points desc, coalesce(r.correct::numeric/nullif(r.questions,0),-1) desc, nc_catalog_internal.ranking_active_days_v3(r.user_id,case _period when 'month' then date_trunc('month',now() at time zone 'America/Rio_Branco') at time zone 'America/Rio_Branco' when 'week' then date_trunc('week',now() at time zone 'America/Rio_Branco') at time zone 'America/Rio_Branco' else '-infinity'::timestamptz end) desc
    ) as pos
    from public.rank_table(_period, _metric) r
  ), sim as (
    select count(*)::int as n, coalesce(max(accuracy), 0) as best
    from public.simulator_attempts where user_id = auth.uid()
  )
  select auth.uid(), me.pos, coalesce(me.all_points, 0), coalesce(me.stars, 1), coalesce(me.level_name, 'Aspirante'),
    sim.n, sim.best
  from sim left join ranked me on me.user_id = auth.uid()
$function$;

CREATE OR REPLACE FUNCTION public.update_rank_after_simulator()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare earned_points integer; new_total integer;
begin
  earned_points := 0; -- legacy statistics only; competitive totals are derived from canonical answers
  insert into public.user_rank_profiles (user_id,total_points,completed_simulators,total_questions,total_correct,best_accuracy,last_activity_at,updated_at)
  values (new.user_id,earned_points,1,new.total_questions,new.correct_answers,new.accuracy,new.finished_at,now())
  on conflict (user_id) do update set total_points=public.user_rank_profiles.total_points+earned_points, completed_simulators=public.user_rank_profiles.completed_simulators+1, total_questions=public.user_rank_profiles.total_questions+new.total_questions, total_correct=public.user_rank_profiles.total_correct+new.correct_answers, best_accuracy=greatest(public.user_rank_profiles.best_accuracy,new.accuracy), last_activity_at=new.finished_at, updated_at=now()
  returning total_points into new_total;
  update public.user_rank_profiles set
    stars=lv.stars, level_name=lv.level_name from public.level_of(new_total) lv where user_id=new.user_id;
  return new;
end;
$function$;
CREATE FUNCTION public.get_precision_ranking_v3(_limit integer DEFAULT 20) RETURNS TABLE(rank_position bigint,display_name text,questions integer,correct integer,accuracy numeric) LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO '' AS $$
WITH qualified AS (SELECT e.*,rank() over(order by e.qc::numeric/nullif(e.qn,0) desc,e.qn desc) pos FROM public.score_events() e WHERE e.qn>=50 AND auth.uid() IS NOT NULL)
SELECT q.pos,case when coalesce(trim(p.full_name),'')='' then 'Candidato Norte' else split_part(trim(p.full_name),' ',1)||' '||left(regexp_replace(trim(p.full_name),'.* ','','g'),1)||'.' end,q.qn,q.qc,round(100.0*q.qc/q.qn,1) FROM qualified q JOIN public.profiles p ON p.id=q.user_id ORDER BY q.pos,q.user_id LIMIT least(greatest(coalesce(_limit,20),1),100)
$$;
REVOKE ALL ON FUNCTION public.get_precision_ranking_v3(integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.get_precision_ranking_v3(integer) TO authenticated;
DO $check$ BEGIN
IF EXISTS(SELECT 1 FROM nc_catalog_internal.ranking_question_events_v2 WHERE points IS DISTINCT FROM CASE WHEN ok AND NOT help THEN 1 ELSE 0 END) THEN RAISE EXCEPTION 'invalid points'; END IF;
IF EXISTS(SELECT 1 FROM public.score_events() WHERE qp+sp>qc OR fp<>0 OR ep<>0) THEN RAISE EXCEPTION 'invalid total'; END IF;
IF (SELECT count(*) FROM nc_catalog_internal.ranking_v3_baseline)<>(SELECT count(*) FROM public.profiles) THEN RAISE EXCEPTION 'baseline mismatch'; END IF;
IF EXISTS(SELECT 1 FROM public.get_public_leaderboard(100) l JOIN public.get_ranking_section('general',100) s USING(user_id) WHERE l.total_points<>s.points OR l.rank_position<>s.rank_position) THEN RAISE EXCEPTION 'ranking mismatch'; END IF;
END $check$;
