-- Quantas questões ativas de cada tabela global estão SEM código curto (NC-...)? Esperado: 0 em todas.
select 'board_exam_questions' as tabela, count(*) as sem_codigo
from public.board_exam_questions q
where not exists (select 1 from public.question_short_codes c where c.question_table = 'board_exam_questions' and c.question_id = q.id)
union all
select 'official_exam_questions', count(*)
from public.official_exam_questions q
where not exists (select 1 from public.question_short_codes c where c.question_table = 'official_exam_questions' and c.question_id = q.id)
union all
select 'curated_question_catalog', count(*)
from public.curated_question_catalog q
where not exists (select 1 from public.question_short_codes c where c.question_table = 'curated_question_catalog' and c.question_id = q.id);
