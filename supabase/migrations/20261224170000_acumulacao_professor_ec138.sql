-- Acumulação de cargos: a EC 138/2025 trocou "outro técnico ou científico" por "outro de qualquer natureza"
-- no art. 37, XVI, "b", da Constituição. Corrige 2 questões autorais e 2 materiais que ainda ensinavam a regra antiga.
-- Gabaritos, alternativas, respostas dos alunos e questões reais de prova não mudam. Pode rodar mais de uma vez.
begin;

update public.curated_question_catalog set
  question_text = replace(question_text, 'um cargo de professor com outro técnico ou científico', 'um cargo de professor com outro de qualquer natureza'),
  explanation = 'São as hipóteses excepcionais do art. 37, XVI, da Constituição. Desde a EC 138/2025, o segundo cargo do professor pode ser de qualquer natureza; antes, precisava ser técnico ou científico. A compatibilidade de horários é requisito indispensável; a acumulação fora das exceções é vedada.',
  law_version_checked_at = now()
where id = '9ad365e2-e7bd-4fd0-9683-7f9891ec8c7a' and is_original
  and position('com outro técnico ou científico' in question_text) > 0;

update public.curated_question_catalog set
  question_text = replace(question_text, 'um cargo de professor com outro técnico ou científico', 'um cargo de professor com outro de qualquer natureza'),
  explanation = replace(explanation, 'um cargo de professor com outro técnico ou científico (alínea "b")', 'um cargo de professor com outro de qualquer natureza (alínea "b", na redação da EC nº 138/2025)'),
  law_version_checked_at = now()
where id = '9d66618d-3a09-4161-be09-895cb5a97960' and is_original
  and position('com outro técnico ou científico' in question_text) > 0;

update public.study_materials set
  body_md = replace(body_md, 'de professor com outro técnico ou científico', 'de professor com outro de qualquer natureza (EC 138/2025)'),
  flashcards = replace(flashcards::text, 'professor com cargo técnico ou científico', 'professor com outro cargo de qualquer natureza (EC 138/2025)')::jsonb
where id in ('33216b3c-a78e-4d3d-affe-868acba91db2', 'cece28a7-4afd-4e27-bfb3-1999e5350c8e')
  and position('de professor com outro técnico ou científico' in body_md) > 0;

commit;

-- Conferência: as quatro linhas devem mostrar "ok".
select id, case when question_text || explanation like '%com outro técnico ou científico%' then 'falta' else 'ok' end as situacao
from public.curated_question_catalog where id in ('9ad365e2-e7bd-4fd0-9683-7f9891ec8c7a', '9d66618d-3a09-4161-be09-895cb5a97960')
union all
select id, case when body_md || flashcards::text like '%professor com outro técnico ou científico%' or flashcards::text like '%professor com cargo técnico ou científico%' then 'falta' else 'ok' end
from public.study_materials where id in ('33216b3c-a78e-4d3d-affe-868acba91db2', 'cece28a7-4afd-4e27-bfb3-1999e5350c8e');
