-- Amostra de cadernos mapeados. Não estima probabilidade da próxima prova.
with eligible as (
 select m.topic_key,b.id,b.board,b.contest_name,b.career_name,b.exam_year
 from public.pcac_investigator_items m join public.board_exam_questions b on b.id=m.question_id
 where m.representative_id=b.id and m.topic_key not like '!%' and m.topic_key not like '+%'
 and b.content_status='active' and not coalesce(b.legal_review_required,false) and not coalesce(b.needs_visual,false)
 and b.official_answer in ('A','B','C','D','E') and b.exam_year between 2022 and 2026
 and (b.contest_name ~* 'pol[ií]cia civil|\mPC[- /]?[A-Z]{2}\M' or b.career_name ~* 'investigador|escriv[aã]o|delegado')
), papers as (select board,count(distinct (contest_name,career_name,exam_year)) n from eligible group by board)
select e.topic_key,e.board,count(*)::int items,count(distinct (e.contest_name,e.career_name,e.exam_year))::int papers,p.n::int board_papers
from eligible e join papers p on p.board=e.board group by e.topic_key,e.board,p.n order by e.topic_key,e.board;
