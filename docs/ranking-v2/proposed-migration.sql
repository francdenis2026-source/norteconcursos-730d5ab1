-- Ranking v2: deterministic, canonical first answers, positive scoring.
-- Existing answers and earned medals are never deleted.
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
with ev as materialized (select * from nc_catalog_internal.ranking_question_events_v2 where user_id=_uid),
q as (select count(*)::int n,count(*) filter(where ok)::int c from ev),
s as (select attempt_id,count(*)::int n,count(*) filter(where ok)::int c from ev where kind='s' group by 1),
days as (select d from ev group by d having count(*)>=10),
groups as (select d-(row_number() over(order by d))::int grp from days),
st as (select coalesce(max(n),0)::int n from (select count(*) n from groups group by grp) x)
select 'answered',q.n from q union all select 'correct',q.c from q
union all select 'streak',st.n from st
union all select 'mocks',count(*)::int from s where n>=10
union all select 'perfect',count(*)::int from s where n>=10 and n=c
union all select 'essays',count(distinct regexp_replace(trim(body),'\s+',' ','g'))::int from public.user_essays where user_id=_uid and coalesce(array_length(regexp_split_to_array(trim(body),'\s+'),1),0)>=150
union all select 'precision_80',case when q.n>=50 and q.c*5>=q.n*4 then 1 else 0 end from q
union all select 'active_days',count(*)::int from days
$$;
INSERT INTO public.achievements(code,name,description,metric,target,sort_order) VALUES
('PRECISION_80_V2','Precisão de Elite','80% ou mais de acertos em pelo menos 50 questões inéditas válidas.','precision_80',1,100),
('ACTIVE_10_V2','Constância Norte','10 dias com pelo menos 10 questões inéditas válidas.','active_days',10,101),
('ACTIVE_30_V2','Missão Cumprida','30 dias com pelo menos 10 questões inéditas válidas.','active_days',30,102)
ON CONFLICT (code) DO NOTHING;
