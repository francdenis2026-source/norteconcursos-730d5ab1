CREATE OR REPLACE FUNCTION public.get_idecan_topic_groups()
RETURNS jsonb LANGUAGE sql STABLE SECURITY INVOKER SET search_path TO ''
AS $function$
WITH eligible AS (
 SELECT id,contest_name,career_name,exam_year,subject,tested_topic,syllabus_topic_id,
 CASE WHEN length(trim(stem))>50 AND options IS NOT NULL
 THEN md5(jsonb_build_array(regexp_replace(lower(trim(stem)), '\s+', ' ', 'g'),coalesce(support_text,''),options,coalesce(figure_urls,array[]::text[]),official_answer)::text)
 ELSE id::text END AS fingerprint
 FROM public.board_exam_questions
 WHERE board ILIKE '%IDECAN%' AND content_status='active' AND official_answer <> 'X'
 AND contest_name !~* 'autoral|norte concursos|exercícios interativos'
), unique_questions AS (
 SELECT DISTINCT ON (fingerprint) * FROM eligible
 ORDER BY fingerprint,(tested_topic IS NOT NULL) DESC,(syllabus_topic_id IS NOT NULL) DESC,exam_year DESC NULLS LAST,id
), grouped AS (
 SELECT contest_name,career_name,exam_year,subject,tested_topic,count(*) AS n
 FROM unique_questions GROUP BY contest_name,career_name,exam_year,subject,tested_topic
)
SELECT coalesce(jsonb_agg(jsonb_build_object('contest_name',contest_name,'career_name',career_name,'exam_year',exam_year,'subject',subject,'tested_topic',tested_topic,'n',n)), '[]'::jsonb) FROM grouped
$function$;
