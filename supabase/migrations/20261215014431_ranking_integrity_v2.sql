SET LOCAL lock_timeout='3s'; SET LOCAL statement_timeout='45s';
-- Ranking v2: deterministic, canonical first answers, positive scoring.
-- Existing answers and earned medals are never deleted.
-- Preserve the pre-change score totals and the original legacy balance, privately.
CREATE TABLE nc_catalog_internal.ranking_v2_baseline AS
select p.id user_id,coalesce(e.qp+e.sp+e.fp+e.ep,0) previous_points,l.total_points legacy_points,clock_timestamp() captured_at
from public.profiles p left join public.score_events() e on e.user_id=p.id left join public.user_rank_profiles l on l.user_id=p.id;
ALTER TABLE nc_catalog_internal.ranking_v2_baseline ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON nc_catalog_internal.ranking_v2_baseline FROM PUBLIC, anon, authenticated;
CREATE VIEW nc_catalog_internal.ranking_question_events_v2 WITH (security_invoker=true) AS
with keys as materialized (
 select id, 'official_exam_questions'::text tbl, official_answer ans from public.official_exam_questions where content_status='active' and official_answer in ('A','B','C','D','E')
 union all select id,'curated_question_catalog',official_answer from public.curated_question_catalog where content_status='active' and official_answer in ('A','B','C','D','E')
 union all select id,'board_exam_questions',official_answer from public.board_exam_questions where content_status='active' and official_answer in ('A','B','C','D','E')
), candidates as (
 select t.id,t.user_id,t.created_at at,t.selected_answer,t.asked_for_help help,t.response_seconds,null::uuid attempt_id,'q'::text kind,k.tbl,k.id question_id,k.ans
 from public.question_training_responses t join keys k on k.id=t.question_id and (t.question_table=k.tbl or (t.question_table is null and (select count(*) from keys z where z.id=t.question_id)=1))
 where t.question_source<>'personal' and t.selected_answer in ('A','B','C','D','E') and t.ranking_first is distinct from false
 union all
 select r.id,r.user_id,r.created_at,r.selected_answer,false,a.duration_seconds,r.attempt_id,'s',k.tbl,k.id,k.ans
 from public.simulator_responses r join public.simulator_attempts a on a.id=r.attempt_id and a.user_id=r.user_id
 join keys k on k.id=r.question_id and (r.question_table=k.tbl or (r.question_table is null and (select count(*) from keys z where z.id=r.question_id)=1))
 where r.question_source<>'personal' and r.selected_answer in ('A','B','C','D','E') and r.ranking_first is distinct from false and a.finished_at is not null
), firsts as (
 select distinct on (c.user_id,coalesce(m.canonical_id,c.question_id)) c.*,coalesce(m.canonical_id,c.question_id) canonical_id,(c.selected_answer=c.ans) ok
 from candidates c left join nc_catalog_internal.question_identity_snapshot m on m.source_table=c.tbl and m.source_id=c.question_id
 order by c.user_id,coalesce(m.canonical_id,c.question_id),c.at,c.kind,c.id
), spaced as (
 select f.*,lag(at) over(partition by user_id,kind order by at,id) prev_at from firsts f
), valid as (
 select s.*, (s.at at time zone 'America/Rio_Branco')::date d
 from spaced s where (kind='q' and response_seconds>=4 and (prev_at is null or at-prev_at>=interval '4 seconds')) or
 (kind='s' and response_seconds>=10*(select count(*) from public.simulator_responses r where r.attempt_id=s.attempt_id and r.selected_answer is not null))
), numbered as (
 select v.*,row_number() over(partition by user_id,d order by at,kind,id) rn from valid v
)
select id,user_id,at,d,canonical_id,attempt_id,kind,ok,coalesce(help,false) help,case when ok then case when help then 1 else 3 end else 0 end points from numbered where rn<=200;
REVOKE ALL ON nc_catalog_internal.ranking_question_events_v2 FROM PUBLIC, anon, authenticated;
CREATE VIEW nc_catalog_internal.ranking_sim_bonus_v2 WITH (security_invoker=true) AS
with per_attempt as (
 select user_id,d,attempt_id,case when count(*)>=20 and count(*) filter(where ok)*10>=count(*)*9 then 30 when count(*)>=20 and count(*) filter(where ok)*5>=count(*)*4 then 15 else 0 end bonus
 from nc_catalog_internal.ranking_question_events_v2 where kind='s' group by 1,2,3
), ranked as (select *,row_number() over(partition by user_id,d order by bonus desc,attempt_id) rn from per_attempt)
select user_id,d,attempt_id,bonus from ranked where rn=1 and bonus>0;
REVOKE ALL ON nc_catalog_internal.ranking_sim_bonus_v2 FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.score_events(_since timestamptz DEFAULT '-infinity'::timestamptz)
RETURNS TABLE(user_id uuid, qp integer, sp integer, fp integer, ep integer, dp integer, hp integer, hrs numeric, qn integer, qc integer, sn integer)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public','pg_temp' AS $$
with ev as materialized (select * from nc_catalog_internal.ranking_question_events_v2 where at>=_since),
q as (select user_id,sum(points) filter(where kind='q')::int qp,sum(points) filter(where kind='s')::int sp,count(*)::int n,count(*) filter(where ok)::int c,count(distinct attempt_id)::int sn from ev group by 1),
b as (select user_id,sum(bonus)::int bonus from nc_catalog_internal.ranking_sim_bonus_v2 where d>=(_since at time zone 'America/Rio_Branco')::date group by 1),
s as (select user_id,study_date d,sum(greatest(active_seconds,0))::bigint secs from public.study_sessions where started_at>=_since group by 1,2),
sd as (select user_id,sum(secs) secs,(sum(least(secs,10800))/720)::int hp from s group by 1),
days as (select user_id,d from s where secs>=1200 union select user_id,d from ev group by 1,2 having count(*)>=10),
dc as (select user_id,(count(*)*5)::int dp from days group by 1),
users as (select user_id from q union select user_id from sd)
select u.user_id,coalesce(q.qp,0),coalesce(q.sp,0)+coalesce(b.bonus,0),0,0,coalesce(dc.dp,0),coalesce(sd.hp,0),round(coalesce(sd.secs,0)/3600.0,1),coalesce(q.n,0),coalesce(q.c,0),coalesce(q.sn,0)
from users u left join q using(user_id) left join b using(user_id) left join sd using(user_id) left join dc using(user_id)
where not exists(select 1 from public.user_roles ur where ur.user_id=u.user_id and ur.role='admin')
$$;

CREATE OR REPLACE FUNCTION public.get_simulator_ranking_result(_attempt uuid)
RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public','pg_temp' AS $$
with own as (select id,user_id from public.simulator_attempts where id=_attempt and user_id=auth.uid()),
ev as (select count(*)::int n,coalesce(sum(e.points),0)::int pts from nc_catalog_internal.ranking_question_events_v2 e join own o on o.id=e.attempt_id and o.user_id=e.user_id),
raw as (select count(*)::int n,count(*) filter(where r.ranking_first=false)::int repeated from public.simulator_responses r join own o on o.id=r.attempt_id and o.user_id=r.user_id where r.selected_answer is not null),
bonus as (select coalesce(sum(b.bonus),0)::int pts from nc_catalog_internal.ranking_sim_bonus_v2 b join own o on o.id=b.attempt_id and o.user_id=b.user_id)
select jsonb_build_object('eligible',ev.n,'repeated',raw.repeated,'points',ev.pts+bonus.pts,'excluded',greatest(0,raw.n-ev.n-raw.repeated)) from own cross join ev cross join raw cross join bonus
$$;

CREATE OR REPLACE FUNCTION public.medal_metrics(_uid uuid)
RETURNS TABLE(metric text,value integer) LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public','pg_temp' AS $$
with ev as materialized (select * from nc_catalog_internal.ranking_question_events_v2 where user_id=_uid and (auth.uid()=_uid or public.has_role(auth.uid(),'admin'))),
q as (select count(*)::int n,count(*) filter(where ok)::int c from ev),
s as (select attempt_id,count(*)::int n,count(*) filter(where ok)::int c from ev where kind='s' group by 1),
days as (select d from ev group by d having count(*)>=10),
groups as (select d-(row_number() over(order by d))::int grp from days),
st as (select coalesce(max(n),0)::int n from (select count(*) n from groups group by grp) x)
select 'answered',q.n from q union all select 'correct',q.c from q
union all select 'streak',st.n from st
union all select 'mocks',count(*)::int from s where n>=10
union all select 'perfect',count(*)::int from s where n>=10 and n=c
union all select 'essays',count(distinct regexp_replace(trim(body),'\s+',' ','g'))::int from public.user_essays where user_id=_uid and (auth.uid()=_uid or public.has_role(auth.uid(),'admin')) and coalesce(array_length(regexp_split_to_array(trim(body),'\s+'),1),0)>=150
union all select 'precision_80',case when q.n>=50 and q.c*5>=q.n*4 then 1 else 0 end from q
union all select 'active_days',count(*)::int from days
$$;
INSERT INTO public.achievements(code,name,description,metric,target,sort_order) VALUES
('PRECISION_80_V2','Precisão de Elite','80% ou mais de acertos em pelo menos 50 questões inéditas válidas.','precision_80',1,100),
('ACTIVE_10_V2','Constância Norte','10 dias com pelo menos 10 questões inéditas válidas.','active_days',10,101),
('ACTIVE_30_V2','Missão Cumprida','30 dias com pelo menos 10 questões inéditas válidas.','active_days',30,102)
ON CONFLICT (code) DO NOTHING;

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
      case when _kind <> 'simulators' then coalesce(s.qc::numeric / nullif(s.qn, 0), -1) end desc nulls last,
      case when _kind <> 'simulators' then s.qc end desc nulls last,
      case when _kind <> 'simulators' then s.qn end desc nulls last,
      case when _kind = 'simulators' then s.sn end desc nulls last,
      case when _kind = 'general' then s.sp end desc nulls last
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
      rank() over (order by x.qp + x.sp + x.fp + x.ep desc, coalesce(x.qc::numeric / nullif(x.qn,0), -1) desc, x.qc desc, x.qn desc, x.sp desc) as pos,
      count(*) over () as n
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
  select rank() over (order by s.ranking_total desc, case when _kind <> 'simulators' then coalesce(s.qc::numeric/nullif(s.qn,0),-1) end desc nulls last, case when _kind <> 'simulators' then s.qc end desc nulls last, case when _kind <> 'simulators' then s.qn end desc nulls last, case when _kind='simulators' then s.sn end desc nulls last, case when _kind='general' then s.sp end desc nulls last), s.user_id,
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
select e.*,rank() over(order by qp+sp+fp+ep desc,coalesce(qc::numeric/nullif(qn,0),-1) desc,qc desc,qn desc,sp desc) pos from e)
select r.pos,r.user_id,case when coalesce(trim(p.full_name),'')='' then 'Candidato Norte' when array_length(regexp_split_to_array(trim(p.full_name),'\s+'),1)=1 then trim(p.full_name) else split_part(trim(p.full_name),' ',1)||' '||left((regexp_split_to_array(trim(p.full_name),'\s+'))[array_length(regexp_split_to_array(trim(p.full_name),'\s+'),1)],1)||'.' end,
r.qp+r.sp+r.fp+r.ep,lv.stars,lv.level_name,r.sn,coalesce((select max(a.accuracy) from public.simulator_attempts a where a.user_id=r.user_id),0)
from ranked r join public.profiles p on p.id=r.user_id cross join lateral public.level_of(r.qp+r.sp+r.fp+r.ep) lv
order by r.pos,r.user_id limit least(greatest(limit_count,1),100)
$function$;

CREATE OR REPLACE FUNCTION public.admin_student_progress(_user_id uuid, _days integer DEFAULT 30)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  r jsonb;
  days_window integer := least(greatest(coalesce(_days, 30), 1), 90);
  start_d date;
  end_d date;
begin
  if not public.has_role(auth.uid(), 'admin') then
    raise exception 'Acesso restrito ao administrador' using errcode = '42501';
  end if;

  end_d := public.get_current_acre_date();
  start_d := end_d - (days_window - 1);

  with tr as (
    select distinct on (question_id) subject, is_correct, created_at
    from public.question_training_responses where user_id = _user_id
    order by question_id, created_at
  ),
  sr as (
    select subject, is_correct, created_at
    from public.simulator_responses where user_id = _user_id and selected_answer is not null
  ),
  allr as (
    select subject, is_correct, created_at, 'treino'::text as kind from tr
    union all
    select subject, is_correct, created_at, 'simulado'::text as kind from sr
  ),
  daily as (
    select (created_at at time zone 'America/Rio_Branco')::date as d,
           count(*) as questions,
           count(*) filter (where is_correct) as correct
    from allr
    where (created_at at time zone 'America/Rio_Branco')::date >= start_d
    group by 1
  ),
  study as (
    select study_date as d, sum(active_seconds) as seconds
    from public.study_sessions
    where user_id = _user_id and study_date >= start_d
    group by 1
  ),
  days as (
    select generate_series(start_d, end_d, interval '1 day')::date as d
  ),
  best_scores as (
    select contest_name, contest_year, max(coalesce(score_net, score_raw)) as best
    from public.student_exam_documents
    where user_id = _user_id and contest_name is not null and contest_year is not null
      and coalesce(score_net, score_raw) is not null
    group by 1, 2
  )
  select jsonb_build_object(
    'simulators', coalesce((select jsonb_agg(t order by t.finished_at) from (
        select id, title, total_questions, correct_answers, wrong_answers, blank_answers, accuracy, duration_seconds, finished_at
        from public.simulator_attempts where user_id = _user_id order by finished_at desc limit 20) t), '[]'::jsonb),
    'subjects', coalesce((select jsonb_agg(t order by t.answered desc) from (
        select subject, count(*) as answered, count(*) filter (where is_correct) as correct
        from allr group by subject) t), '[]'::jsonb),
    'days', coalesce((select jsonb_agg(jsonb_build_object(
        'day', days.d,
        'questions', coalesce(daily.questions, 0),
        'correct', coalesce(daily.correct, 0),
        'seconds', coalesce(study.seconds, 0)
      ) order by days.d) from days
      left join daily on daily.d = days.d
      left join study on study.d = days.d), '[]'::jsonb),
    'days_window', days_window,
    'total_answered', (select count(*) from allr),
    'total_correct', (select count(*) from allr where is_correct),
    'practice_split', jsonb_build_object(
      'treino', jsonb_build_object(
        'answered', (select count(*) from allr where kind = 'treino'),
        'correct', (select count(*) from allr where kind = 'treino' and is_correct)
      ),
      'simulado', jsonb_build_object(
        'answered', (select count(*) from allr where kind = 'simulado'),
        'correct', (select count(*) from allr where kind = 'simulado' and is_correct)
      )
    ),
    'streak', (select jsonb_build_object('current', current_streak, 'longest', longest_streak)
      from public.user_streaks where user_id = _user_id),
    'rank', (select jsonb_build_object('total_points', total_points, 'stars', stars, 'level_name', level_name)
      from (select e.qp+e.sp+e.fp+e.ep total_points, lv.stars, lv.level_name from public.score_events() e cross join lateral public.level_of(e.qp+e.sp+e.fp+e.ep) lv where e.user_id=_user_id) canonical),
    'cutoff_gaps', coalesce((select jsonb_agg(jsonb_build_object(
        'contest_name', bs.contest_name,
        'contest_year', bs.contest_year,
        'cutoff_score', cri.cutoff_score,
        'best_score', bs.best,
        'gap', bs.best - cri.cutoff_score
      )) from best_scores bs
      join public.contest_reference_info cri
        on cri.contest_name = bs.contest_name and cri.contest_year = bs.contest_year
       and cri.cutoff_score is not null), '[]'::jsonb)
  ) into r;
  return r;
end $function$;
DO $check$ BEGIN
IF EXISTS(select 1 from nc_catalog_internal.ranking_question_events_v2 group by user_id,canonical_id having count(*)>1) THEN RAISE EXCEPTION 'duplicate canonical question'; END IF;
IF EXISTS(select 1 from nc_catalog_internal.ranking_question_events_v2 group by user_id,d having count(*)>200) THEN RAISE EXCEPTION 'daily cap failed'; END IF;
IF EXISTS(select 1 from nc_catalog_internal.ranking_sim_bonus_v2 group by user_id,d having sum(bonus)>30) THEN RAISE EXCEPTION 'bonus cap failed'; END IF;
IF EXISTS(select 1 from public.score_events() where qc>qn or qp<0 or sp<0) THEN RAISE EXCEPTION 'invalid scoring'; END IF;
IF has_table_privilege('authenticated','nc_catalog_internal.ranking_question_events_v2','select') OR has_table_privilege('anon','nc_catalog_internal.ranking_question_events_v2','select') OR has_table_privilege('authenticated','nc_catalog_internal.ranking_v2_baseline','select') THEN RAISE EXCEPTION 'private data exposed'; END IF;
IF (select count(*) from public.achievements where code in ('PRECISION_80_V2','ACTIVE_10_V2','ACTIVE_30_V2'))<>3 THEN RAISE EXCEPTION 'missing rewards'; END IF;
IF EXISTS(select 1 from nc_catalog_internal.ranking_v2_baseline b left join public.score_events() e using(user_id) where b.previous_points>coalesce(e.qp+e.sp+e.fp+e.ep,0)) THEN RAISE EXCEPTION 'historical point loss requires review'; END IF;
END $check$;
