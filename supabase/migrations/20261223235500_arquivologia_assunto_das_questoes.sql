-- Arquivologia: 12 questões tinham um rótulo que junta três assuntos ("Descrição, classificação e avaliação")
-- e 2 estavam ligadas à aula de Descrição, mas cobram espécie e tipo documental.
-- Só muda o assunto. Enunciado, alternativas, gabarito, explicação e respostas dos alunos ficam iguais.
-- Pode rodar mais de uma vez. Para desfazer: voltar tested_topic (e subtopic, em curated_question_catalog)
-- destas questões para o rótulo antigo e topic_key das duas últimas para 'arq_desc'.
begin;

update public.board_exam_questions q set tested_topic = v.assunto
from (values
  ('7516cf14-668b-42d6-bd1f-77cf26460915'::uuid, 'Gestão documental'),
  ('9287e31c-72d9-be89-bebf-e9b651b7a19a', 'Gestão documental'),
  ('a9bb8484-0638-358b-8304-5a46e0ac9fa4', 'Gestão documental'),
  ('afdeb160-6038-0991-87a8-66bc1bd045ca', 'Gestão documental'),
  ('b72d5812-7f5d-9076-2c86-efe7ac037191', 'Gestão documental'),
  ('cfa34e18-ec5a-441e-d6b5-7fddff836f35', 'Gestão documental'),
  ('f190756b-6518-65fb-7b90-821ef6b27d5d', 'Gestão documental'),
  ('19b77b47-7d62-7ea5-e73e-191396e65b45', 'Documentos digitais'),
  ('1fcf6740-be01-f8d2-2e7d-0c743ec4fc2b', 'Documentos digitais'),
  ('1d06bbcc-62eb-8a37-880c-99d2bf394f58', 'Preservação e conservação')
) as v(id, assunto)
where q.id = v.id and q.subject = 'Arquivologia'
  and q.tested_topic = 'Descrição, classificação e avaliação (NOBRADE, SIGAD)';

update public.curated_question_catalog q set tested_topic = v.assunto, subtopic = v.assunto
from (values
  ('1fae03d7-dde8-4b9c-9a6d-da166db32678'::uuid, 'Gestão documental'),
  ('56fd4eaa-092d-4033-b46b-6b84bfe1672d', 'Documentos digitais')
) as v(id, assunto)
where q.id = v.id and q.subject = 'Arquivologia'
  and q.tested_topic = 'Descrição, classificação e avaliação (NOBRADE, SIGAD)';

update public.pcac_investigator_items set topic_key = 'arq_conc'
where topic_key = 'arq_desc'
  and question_id in ('1dd9097c-1cdb-4c4a-9966-25df1a8b7177', 'e6cb3270-7a8c-4ff8-b422-e511c651f05f');

commit;
