-- DIAGNÓSTICO: por que respostas da Área de estudo não aparecem no desempenho do aluno.
-- Cole no SQL Editor do Supabase e rode (só lê, não altera nada). Cada bloco devolve uma tabela.

-- 1) Questões da área cadastradas no catálogo. ESPERADO: total = 2466 e sem_topico = 0.
--    Se total for MENOR, faltam arquivos de importação: rode ENTREGA-TUDO-consolidado.sql e depois os ENTREGA-7 a ENTREGA-19 que ainda não rodou (todos são idempotentes).
select count(*) as total, count(*) filter (where syllabus_topic_id is null) as sem_topico
from public.board_exam_questions
where contest_name = $q$PC-AC 2026 — questão autoral$q$ and content_status = 'active';

-- 2) Respostas já gravadas, por tabela. A área grava no treinador (question_training_responses) quando a questão está
--    no catálogo e em pcac_study_responses quando não está.
select 'treinador (área)' as origem, count(*) as respostas, count(distinct user_id) as alunos
from public.question_training_responses where contest_name = $q$PC-AC 2026 — questão autoral$q$
union all
select 'tabela da área', count(*), count(distinct user_id) from public.pcac_study_responses;

-- 3) Quem bateu o limite diário do plano hoje (horário do Acre). Acima do limite o banco recusa a resposta.
select r.user_id, count(*) as respostas_hoje, public.effective_plan_tier(r.user_id) as plano,
       public.daily_question_limit(public.effective_plan_tier(r.user_id)) as limite
from public.question_training_responses r
where r.created_at >= date_trunc('day', now() at time zone 'America/Rio_Branco') at time zone 'America/Rio_Branco'
group by r.user_id
having count(*) >= coalesce(public.daily_question_limit(public.effective_plan_tier(r.user_id)), 1000000)
order by respostas_hoje desc;
