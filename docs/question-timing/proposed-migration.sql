-- Nullable because historical individual timing was not measured. Never fabricate it.
SET LOCAL lock_timeout='3s';
ALTER TABLE public.simulator_responses ADD COLUMN response_seconds integer CHECK (response_seconds BETWEEN 4 AND 86399);
ALTER TABLE public.pcac_study_responses ADD COLUMN response_seconds integer CHECK (response_seconds BETWEEN 4 AND 86399);
CREATE TABLE public.question_reinforcement_attempts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 question_id uuid NOT NULL, question_source text NOT NULL, contest_name text, board text, subject text,
 selected_answer text NOT NULL CHECK(selected_answer IN ('A','B','C','D','E')),
 official_answer text NOT NULL CHECK(official_answer IN ('A','B','C','D','E')),
 is_correct boolean NOT NULL CHECK(is_correct=(selected_answer=official_answer)),
 response_seconds integer NOT NULL CHECK(response_seconds BETWEEN 4 AND 86399),
 created_at timestamptz NOT NULL DEFAULT clock_timestamp()
);
ALTER TABLE public.question_reinforcement_attempts ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.question_reinforcement_attempts FROM PUBLIC,anon,authenticated;
GRANT SELECT,INSERT ON public.question_reinforcement_attempts TO authenticated;
GRANT ALL ON public.question_reinforcement_attempts TO service_role;
CREATE POLICY "Read own reinforcement" ON public.question_reinforcement_attempts FOR SELECT TO authenticated USING ((select auth.uid())=user_id);
CREATE POLICY "Insert own reinforcement" ON public.question_reinforcement_attempts FOR INSERT TO authenticated WITH CHECK ((select auth.uid())=user_id);
CREATE INDEX idx_reinforcement_user_date ON public.question_reinforcement_attempts(user_id,created_at DESC);
CREATE TRIGGER norte_require_current_session AFTER INSERT ON public.question_reinforcement_attempts FOR EACH ROW EXECUTE FUNCTION public.require_current_device_session();

-- A unified history of attempts, not competitive points. Existing tables remain authoritative.
CREATE VIEW nc_catalog_internal.student_answer_journey_v1 WITH (security_invoker=true) AS
SELECT t.id::text event_id,t.user_id,'trainer'::text source,
 coalesce(t.question_table,t.question_source)||':'||t.question_id::text question_key,
 t.subject,t.topic,t.selected_answer,t.is_correct,t.response_seconds seconds,t.created_at answered_at,
 'client_reported'::text timing_quality
FROM public.question_training_responses t
UNION ALL
SELECT r.id::text,r.user_id,'simulator',coalesce(r.question_table,r.question_source)||':'||r.question_id::text,r.subject,null,r.selected_answer,r.is_correct,r.response_seconds,r.created_at,
 CASE WHEN r.response_seconds IS NULL THEN 'unmeasured' ELSE 'client_reported' END
FROM public.simulator_responses r WHERE r.selected_answer IS NOT NULL
UNION ALL
SELECT r.id::text,r.user_id,'material',r.material_id::text||':'||r.item_index::text,m.discipline,m.topic_label,r.selected_answer,r.is_correct,r.response_seconds,r.created_at,'client_reported'
FROM public.material_practice_responses r LEFT JOIN public.study_materials m ON m.id=r.material_id
UNION ALL
SELECT r.id::text,r.user_id,'pcac_study',r.question_key,r.subject_name,r.topic_name,r.selected,r.is_correct,r.response_seconds,r.answered_at,CASE WHEN r.response_seconds IS NULL THEN 'unmeasured' ELSE 'client_reported' END
FROM public.pcac_study_responses r
UNION ALL
SELECT r.id::text,r.user_id,'reinforcement',r.question_source||':'||r.question_id::text,r.subject,null,r.selected_answer,r.is_correct,r.response_seconds,r.created_at,'client_reported'
FROM public.question_reinforcement_attempts r
UNION ALL
SELECT r.id::text,r.user_id,'legacy',r.question_id::text,null,null,r.selected_option_id,r.is_correct,null::integer,r.created_at,'unmeasured'
FROM public.user_responses r;
REVOKE ALL ON nc_catalog_internal.student_answer_journey_v1 FROM PUBLIC,anon,authenticated;

CREATE FUNCTION public.my_answer_journey_summary()
RETURNS TABLE(source text,attempts bigint,correct bigint,timed bigint,average_seconds numeric,fast_attempts bigint)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO '' AS $$
 SELECT j.source,count(*),count(*) filter(where j.is_correct),count(*) filter(where j.seconds>=4),round(avg(j.seconds) filter(where j.seconds>=4),1),count(*) filter(where j.seconds<4)
 FROM nc_catalog_internal.student_answer_journey_v1 j
 WHERE j.user_id=(select auth.uid()) AND (select auth.uid()) IS NOT NULL
 GROUP BY j.source ORDER BY j.source
$$;
REVOKE ALL ON FUNCTION public.my_answer_journey_summary() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.my_answer_journey_summary() TO authenticated,service_role;
