-- Limpeza manual (colar no SQL Editor do Supabase). NÃO é migração.
-- Mantém só a primeira resposta de cada aluno, questão e modo em pcac_study_responses.
-- Passo 1: veja quantas linhas sobram para apagar.
with ranked as (
  select id, user_id, question_key, mode,
         row_number() over (partition by user_id, question_key, mode order by answered_at, created_at, id) as rn
  from public.pcac_study_responses
)
select count(*) as duplicadas_para_apagar,
       count(distinct user_id) as alunos_afetados
from ranked where rn > 1;

-- Passo 2: só depois de conferir o número acima, rode o bloco abaixo.
begin;
with ranked as (
  select id,
         row_number() over (partition by user_id, question_key, mode order by answered_at, created_at, id) as rn
  from public.pcac_study_responses
)
delete from public.pcac_study_responses p
using ranked r
where p.id = r.id and r.rn > 1;
-- Confira o resultado e finalize:
commit;
