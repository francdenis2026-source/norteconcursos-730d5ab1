-- Arquivologia: corrige a alternativa E da questão 100 (PC-BA 2022, IDECAN) e libera 12 questões oficiais revisadas.
-- Seguem em revisão as 4 de regra própria de outro estado (PE 52 e 58, SE 93, AM 36). Pode rodar de novo sem efeito.
update public.board_exam_questions
set options = jsonb_set(options::jsonb, '{E}', to_jsonb('se não houver item correto.'::text)),
    review_note = coalesce(review_note, '') || E'\nCorreção 28/12/2026: retirado da alternativa E o texto da prova discursiva colado na importação.'
where id = '7277b300-ae79-45fe-a39c-01e2d1b74f9a' and options->>'E' like '%PROVA DISCURSIVA%';

update public.board_exam_questions q
set content_status = 'active',
    stem = ltrim(regexp_replace(q.stem, '^Comando:.*?Item:', ''), E' \n\r\t'),
    tested_topic = v.topic,
    explanation = v.explanation,
    needs_visual = false,
    legal_review_required = false,
    verified_at = now(),
    review_note = coalesce(q.review_note, '') || E'\nRevisão individual 28/12/2026: enunciado, alternativas e gabarito conferidos; liberada para o edital de Investigador.'
from (values
  ('01269336-2d26-4c7e-b008-beacd8fac4a8'::uuid, 'Características do documento arquivístico no e-ARQ Brasil', 'Gabarito D. Documento acessível é o que pode ser localizado, recuperado, apresentado e interpretado. Por isso o e-ARQ Brasil exige transmitir o documento para outros sistemas sem perda de informação e de funcionalidade. As outras alternativas trocam os nomes: A descreve confiabilidade; B, unicidade; C, relação orgânica; E, autenticidade.'),
  ('7ea0811d-1b2b-4d29-b52e-f8793980686f'::uuid, 'Arquivologia: métodos de arquivamento por assunto', 'Gabarito A. Duplex e decimal organizam os assuntos em classes numeradas, e o enciclopédico os reúne sob títulos gerais. As outras alternativas misturam métodos que não partem do assunto: alfabético, geográfico, numérico simples, numérico cronológico e dígito-terminal.'),
  ('57ba264c-9868-43e4-9962-ebe2495f2edf'::uuid, 'Conservação de documentos: deterioração por temperatura e umidade (CONARQ)', 'Gabarito A. O CONARQ recomenda, para filmes e registros magnéticos, 18 ºC ± 1 ºC e umidade relativa de 40% ± 5%. As alternativas B e C trazem as outras duas faixas da mesma lista, de 12 ºC e de 5 ºC, ambas com umidade de 35% ± 5%. Fonte: Recomendações para a Produção e o Armazenamento de Documentos de Arquivo.'),
  ('5ff24ea3-9cf1-435c-b8c6-3ca55ece1abd'::uuid, 'Valores primário e secundário dos documentos', 'Certo. O valor primário serve a quem produziu o documento, para fins administrativos, legais e fiscais. O valor secundário serve também a outros usuários, para fins diferentes dos originais, como a pesquisa.'),
  ('8543fd07-5dd2-4bef-b2eb-15c6b9913326'::uuid, 'NOBRADE: área de conteúdo e estrutura', 'Certo. Na NOBRADE, a área de conteúdo e estrutura registra o assunto da unidade de descrição e a sua organização. Associe o nome da área ao que ela informa: conteúdo é o assunto; estrutura é a organização.'),
  ('af2724bb-5a3a-4fde-a4b4-d2ad8265f06d'::uuid, 'Classificação de documentos e vínculo arquivístico', 'Certo. Vínculo arquivístico é a ligação entre os documentos da mesma atividade. Classificar pelo plano reúne esses documentos e deixa a ligação visível. Por isso o vínculo está entre os objetivos da classificação.'),
  ('0f4b64d0-38a0-447e-80d4-df748d9dad1d'::uuid, 'Plano de destinação e tabela de temporalidade', 'Errado. O item troca os instrumentos. O plano de destinação é o esquema que fixa a destinação dos documentos. O instrumento que determina prazos de guarda, transferência, recolhimento e eliminação é a tabela de temporalidade. Fonte: Dicionário Brasileiro de Terminologia Arquivística.'),
  ('f8726c5f-ce1e-45d9-bd32-2292145c3611'::uuid, 'Metadados e registro no protocolo', 'Certo. Metadados são dados que descrevem o documento, como número, data, origem e assunto. São essas informações que o protocolo usa para registrar e localizar o documento.'),
  ('1e93afd1-6a91-4a4e-978b-488bb4e511fd'::uuid, 'Preservação digital: emulação', 'Errado. Emulação é técnica de preservação digital: um programa imita outro programa ou equipamento para abrir documentos antigos. Aquisição é a entrada de documentos no arquivo, por exemplo, por recolhimento ou doação.'),
  ('e0dc3834-d538-49cb-98aa-0fc964025445'::uuid, 'Espécie e tipo documental', 'Errado. Relatório, sozinho, é espécie documental. O tipo aparece quando se junta a atividade: relatório de fiscalização, por exemplo. Macete: espécie mais função é igual a tipo.'),
  ('e94db15a-f7b0-4522-9a4f-a42f1c93426e'::uuid, 'Digitalização e legislação de microfilmagem', 'Errado. A Lei 5.433/1968, que regula a microfilmagem, continua em vigor. A Lei 12.682/2012, sobre digitalização, não a extinguiu: cita a lei da microfilmagem ao tratar do efeito jurídico dos documentos digitalizados.'),
  ('b676dedf-f9eb-4ad0-9cbb-25443fb543c3'::uuid, 'SIGAD: plano de classificação como requisito obrigatório', 'Certo. É o requisito 1.1.1 do e-ARQ Brasil: um SIGAD tem que incluir e ser compatível com o plano de classificação do órgão ou entidade. A expressão “tem que” indica requisito obrigatório.')
) as v(id, topic, explanation)
where q.id = v.id and q.content_status = 'under_review';
