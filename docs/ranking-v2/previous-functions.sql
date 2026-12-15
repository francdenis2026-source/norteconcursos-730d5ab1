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
      from public.user_rank_profiles where user_id = _user_id),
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
end $function$
;
CREATE OR REPLACE FUNCTION public.get_public_leaderboard(limit_count integer DEFAULT 20)
 RETURNS TABLE(rank_position bigint, user_id uuid, display_name text, total_points integer, stars integer, level_name text, completed_simulators integer, best_accuracy numeric)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select row_number() over (order by r.total_points desc,r.best_accuracy desc,r.updated_at asc), r.user_id,
    case when coalesce(trim(p.full_name),'')='' then 'Candidato Norte'
         when array_length(regexp_split_to_array(trim(p.full_name),'\s+'),1)=1 then trim(p.full_name)
         else split_part(trim(p.full_name),' ',1)||' '||left((regexp_split_to_array(trim(p.full_name),'\s+'))[array_length(regexp_split_to_array(trim(p.full_name),'\s+'),1)],1)||'.' end,
    r.total_points,r.stars,r.level_name,r.completed_simulators,r.best_accuracy
  from public.user_rank_profiles r left join public.profiles p on p.id=r.user_id
  order by r.total_points desc,r.best_accuracy desc,r.updated_at asc limit least(greatest(limit_count,1),100)
$function$
;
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
    from scored s where _kind = 'general' or s.points > 0
  ), public_entries as (
    select e.position as rank_position, s.user_id, s.display_name, s.points,
      s.qp as question_points, s.sp as simulator_points, 0 as study_points, s.fp + s.ep as extra_points,
      s.hrs as study_hours, s.qn as questions,
      case when s.qn > 0 then round(100.0 * s.qc / s.qn)::integer else 0 end as accuracy,
      s.sn as simulators, s.user_id = auth.uid() as is_me, lv.stars, lv.level_name
    from scored s left join eligible e using (user_id)
    cross join lateral public.level_of(s.total) lv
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
end $function$
;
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
    lv.stars, lv.level_name, r.general, lv.next_min, r.pos, r.n, r.qp, r.sp, 0, r.fp, r.ep, 0, r.hrs, r.qn,
    case when r.qn > 0 then round(100.0 * r.qc / r.qn)::int else 0 end, r.sn,
    (select coalesce(max(a.accuracy), 0) from public.simulator_attempts a where a.user_id = r.user_id),
    coalesce((select us.longest_streak from public.user_streaks us where us.user_id = r.user_id), 0),
    coalesce((select array_agg(ac.name order by ac.name) from public.user_achievements ua
      join public.achievements ac on ac.id = ua.achievement_id where ua.user_id = r.user_id), '{}')
  from ranked r left join public.profiles p on p.id = r.user_id
  cross join lateral public.level_of(r.general) lv
  where r.user_id = _user and auth.uid() is not null
$function$
;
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
  select row_number() over (order by s.ranking_total desc, s.user_id), s.user_id,
    case when coalesce(trim(p.full_name), '') = '' then 'Candidato Norte'
      when array_length(regexp_split_to_array(trim(p.full_name), '\s+'), 1) = 1 then trim(p.full_name)
      else split_part(trim(p.full_name), ' ', 1) || ' ' || left((regexp_split_to_array(trim(p.full_name), '\s+'))[array_length(regexp_split_to_array(trim(p.full_name), '\s+'), 1)], 1) || '.' end,
    s.ranking_total, s.qp, s.sp, 0, s.fp + s.ep, s.hrs, s.qn,
    case when s.qn > 0 then round(100.0 * s.qc / s.qn)::int else 0 end, s.sn,
    s.user_id = auth.uid(), lv.stars, lv.level_name
  from scored s left join public.profiles p on p.id = s.user_id
  cross join lateral public.level_of(s.total) lv
  where _kind = 'general' or s.ranking_total > 0
  order by 1
  limit least(greatest(_limit, 1), 100)
$function$
;
CREATE OR REPLACE FUNCTION public.get_simulator_ranking_result(_attempt uuid)
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with attempt as (
    select * from public.simulator_attempts where id = _attempt and user_id = auth.uid()
  ), eligible as (
    select r.*, (r.selected_answer = (select c.official_answer from public.question_origin_candidates(r.question_source, r.question_id) c where c.question_table = r.question_table)) as ranking_correct from public.simulator_responses r join attempt a on a.id = r.attempt_id
    where r.selected_answer is not null and r.ranking_first
      and exists (
        select 1 from (
          select 'official_exam_questions'::text as tbl, id from public.official_exam_questions where content_status = 'active' and official_answer <> 'X'
          union all select 'board_exam_questions', id from public.board_exam_questions where content_status = 'active' and official_answer <> 'X'
          union all select 'curated_question_catalog', id from public.curated_question_catalog where content_status = 'active' and official_answer <> 'X'
        ) k where k.tbl = r.question_table and k.id = r.question_id
      )
  ), counts as (
    select count(*)::int as n, (count(*) filter (where ranking_correct))::int as c from eligible
  ), all_responses as (
    select count(*)::int as answered, (count(*) filter(where not ranking_first))::int as repeated,
      bool_and(ranking_first is not null) as complete
    from public.simulator_responses r join attempt a on a.id = r.attempt_id
    where r.selected_answer is not null
  )
  select case when not coalesce(r.complete, true) then null else jsonb_build_object(
    'eligible', c.n, 'repeated', r.repeated,
    'points', case when c.n = 0 or a.duration_seconds < 10 * r.answered then 0 else
      round(greatest(0, 3 * c.c - 2 * (c.n - c.c)) * least(1, greatest(0, (c.c::numeric / c.n - 0.5) / 0.2)))::int
      + case when c.n >= 20 and c.c::numeric / c.n >= 0.9 then 100
             when c.n >= 20 and c.c::numeric / c.n >= 0.8 then 50
             when c.n >= 20 and c.c::numeric / c.n >= 0.7 then 25 else 0 end end
  ) end from attempt a cross join counts c cross join all_responses r
$function$
;
CREATE OR REPLACE FUNCTION public.medal_metrics(_uid uuid)
 RETURNS TABLE(metric text, value integer)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with qa as (
    select distinct on (question_id) is_correct as ok from public.question_training_responses where user_id = _uid
    order by question_id, created_at
  ),
  sa as (
    select is_correct as ok from public.simulator_responses where user_id = _uid and selected_answer is not null
  ),
  allq as (select ok from qa union all select ok from sa)
  select 'answered', (select count(*)::int from allq)
  union all select 'correct', (select count(*)::int from allq where ok)
  union all select 'streak', coalesce((select longest_streak from public.user_streaks where user_id = _uid), 0)
  union all select 'mocks', (select count(*)::int from public.simulator_attempts where user_id = _uid)
  union all select 'perfect', (select count(*)::int from public.simulator_attempts
                               where user_id = _uid and total_questions >= 10 and correct_answers = total_questions)
  union all select 'essays', (select count(*)::int from public.user_essays where user_id = _uid)
$function$
;
CREATE OR REPLACE FUNCTION public.score_events(_since timestamp with time zone DEFAULT '-infinity'::timestamp with time zone)
 RETURNS TABLE(user_id uuid, qp integer, sp integer, fp integer, ep integer, dp integer, hp integer, hrs numeric, qn integer, qc integer, sn integer)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with keys as (
    select id, 'official_exam_questions'::text as tbl, official_answer as ans from public.official_exam_questions where content_status = 'active' and official_answer <> 'X'
    union all select id, 'curated_question_catalog', official_answer from public.curated_question_catalog where content_status = 'active' and official_answer <> 'X'
    union all select id, 'board_exam_questions', official_answer from public.board_exam_questions where content_status = 'active' and official_answer <> 'X'
  ),
  tr as (
    select t.user_id, case when t.question_table is null then t.question_id::text else t.question_table || ':' || t.question_id::text end as question_id, t.created_at as at, (t.selected_answer = k.ans) as ok,
           t.asked_for_help as help, null::uuid as attempt_id, 'q'::text as kind
    from public.question_training_responses t
    join keys k on k.id = t.question_id and (t.question_table is null or t.question_table = k.tbl)
    where t.question_source <> 'personal' and t.response_seconds >= 4 and (t.ranking_first is null or t.ranking_first)
  ),
  answered_by_attempt as (
    select attempt_id, count(*)::int as answered
    from public.simulator_responses
    where selected_answer is not null
    group by attempt_id
  ),
  sr as (
    select r.user_id, case when r.question_table is null then r.question_id::text else r.question_table || ':' || r.question_id::text end as question_id, a.finished_at as at, (r.selected_answer = k.ans) as ok,
           false as help, r.attempt_id, 's'::text as kind,
           a.duration_seconds, coalesce(ab.answered, 0) as answered
    from public.simulator_responses r
    join public.simulator_attempts a on a.id = r.attempt_id
    left join answered_by_attempt ab on ab.attempt_id = r.attempt_id
    join keys k on k.id = r.question_id and (r.question_table is null or r.question_table = k.tbl)
    where r.selected_answer is not null and (r.ranking_first is null or r.ranking_first)
  ),
  sa as (
    select user_id, question_id, at, ok, help, attempt_id, kind from sr where duration_seconds >= 10 * answered
  ),
  first_answer as (
    select distinct on (e.user_id, e.question_id) e.*
    from (select * from tr union all select * from sa) e
    order by e.user_id, e.question_id, e.at
  ),
  q_spaced as (
    select f.*, lag(f.at) over (partition by f.user_id order by f.at) as prev_at
    from first_answer f where f.kind = 'q'
  ),
  q_valid as (
    select x.*, row_number() over (partition by x.user_id, ((x.at at time zone 'America/Rio_Branco')::date) order by x.at) as rn
    from q_spaced x
    where x.prev_at is null or x.at - x.prev_at >= interval '4 seconds'
  ),
  qday as (
    select v.user_id, ((v.at at time zone 'America/Rio_Branco')::date) as d,
           round(greatest(0, sum(case when v.ok then (case when v.help then 1 else 3 end) else -2 end))
                 * least(1, greatest(0, ((count(*) filter (where v.ok))::numeric / count(*) - 0.5) / 0.2)))::int as pts,
           count(*)::int as n, (count(*) filter (where v.ok))::int as c
    from q_valid v
    where v.rn <= 200 and v.at >= _since
    group by 1, 2
  ),
  satt as (
    select f.user_id, f.attempt_id, count(*)::int as n, (count(*) filter (where f.ok))::int as c,
           round(greatest(0, 3 * count(*) filter (where f.ok) - 2 * count(*) filter (where not f.ok))
                 * least(1, greatest(0, ((count(*) filter (where f.ok))::numeric / count(*) - 0.5) / 0.2)))::int as base
    from first_answer f
    where f.kind = 's' and f.at >= _since
    group by 1, 2
  ),
  sim as (
    select s.user_id, s.n, s.c,
           s.base + case when s.n >= 20 and s.c::numeric / s.n >= 0.9 then 100
                         when s.n >= 20 and s.c::numeric / s.n >= 0.8 then 50
                         when s.n >= 20 and s.c::numeric / s.n >= 0.7 then 25 else 0 end as pts
    from satt s
  ),
  std as (
    select ss.user_id, ss.study_date as d, sum(ss.active_seconds)::bigint as secs
    from public.study_sessions ss
    where _since = '-infinity' or ss.started_at >= _since
    group by 1, 2
  ),
  fl as (
    select fr.user_id, least(count(distinct fr.card_id), 50)::int as n
    from public.flashcard_reviews fr
    where fr.rating <> 'again' and fr.reviewed_at >= _since
    group by fr.user_id, ((fr.reviewed_at at time zone 'America/Rio_Branco')::date)
  ),
  es as (
    select x.user_id, count(*)::int as n
    from (
      select e.user_id, row_number() over (partition by e.user_id, ((e.created_at at time zone 'America/Rio_Branco')::date) order by e.created_at) as rn
      from public.user_essays e
      where e.created_at >= _since
        and coalesce(array_length(regexp_split_to_array(trim(e.body), '\s+'), 1), 0) >= 150
    ) x
    where x.rn = 1
    group by x.user_id
  ),
  active_days as (
    select user_id, d from std where secs >= 1200
    union select user_id, d from qday where n >= 10
  ),
  users as (
    select user_id from qday union select user_id from sim union select user_id from std
    union select user_id from fl union select user_id from es
  ),
  qa as (select user_id, sum(pts)::int as pts, sum(n)::int as n, sum(c)::int as c from qday group by user_id),
  sm as (select user_id, sum(pts)::int as pts, sum(n)::int as n, sum(c)::int as c, count(*)::int as atts from sim group by user_id),
  sd as (select user_id, (sum(least(secs, 10800)) / 720)::int as pts, sum(secs) as secs from std group by user_id),
  fa as (select user_id, sum(n)::int as pts from fl group by user_id),
  ea as (select user_id, (n * 20)::int as pts from es),
  da as (select user_id, (count(*) * 5)::int as pts from active_days group by user_id)
  select u.user_id,
         coalesce(qa.pts, 0), coalesce(sm.pts, 0), coalesce(fa.pts, 0), coalesce(ea.pts, 0), coalesce(da.pts, 0), coalesce(sd.pts, 0),
         round(coalesce(sd.secs, 0) / 3600.0, 1),
         coalesce(qa.n, 0) + coalesce(sm.n, 0), coalesce(qa.c, 0) + coalesce(sm.c, 0), coalesce(sm.atts, 0)
  from users u
  left join qa using (user_id) left join sm using (user_id) left join sd using (user_id)
  left join fa using (user_id) left join ea using (user_id) left join da using (user_id)
  where not exists (select 1 from public.user_roles ur where ur.user_id = u.user_id and ur.role = 'admin')
$function$

