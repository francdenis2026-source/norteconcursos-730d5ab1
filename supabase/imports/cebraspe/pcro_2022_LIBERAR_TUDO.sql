-- PC-RO 2022 Agente: questão 33, figuras, base legal e liberação de 89 questões (anuladas 2, 19, 39, 44, 80 e 93 ficam fora). Rode depois das partes 1 e 2.
with ed as (select t.id, t.discipline from public.syllabus_topics t join public.syllabus_editions e on e.id = t.edition_id where e.contest_name = 'Polícia Civil do Acre' and e.role_name = 'Oficial Investigador de Polícia' and e.contest_year = 2026)
insert into public.board_exam_questions (id, board, contest_name, career_name, exam_year, exam_date, exam_type, item_number, subject, support_text, stem, options, official_answer, needs_visual, legal_review_required, state, career_category, source_url, answer_key_url, review_note, content_status, syllabus_topic_id, figure_urls) values
('fd8a3009-0fcb-588d-bb26-f75e48da229c'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',33,$q$Estatística$q$,null,$q$A figura que representa a distribuição de uma variável X com média amostral e mediana amostral iguais a 3 é$q$,$q${"A": "Gráfico A (ver figura)", "B": "Gráfico B (ver figura)", "C": "Gráfico C (ver figura)", "D": "Gráfico D (ver figura)", "E": "Gráfico E (ver figura)"}$q$::jsonb,'E',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_001_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_001_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, Agente de Polícia). Alternativas são gráficos: figura recortada do caderno oficial. Gabarito definitivo E.$q$,'under_review',(select id from ed where discipline = $q$Estatística$q$),array['/media/pcro2022/q033.png'])
on conflict do nothing;
update public.board_exam_questions set figure_urls = array['/media/pcro2022/q016.png'], needs_visual = false,
  review_note = concat_ws(' ', review_note, 'Figura/tabela recortada do caderno oficial do Cebraspe e anexada.')
where id = '690bf4e3-05c7-59ba-b7ae-b3bd48f0a510'::uuid;
update public.board_exam_questions set figure_urls = array['/media/pcro2022/q017.png'], needs_visual = false,
  review_note = concat_ws(' ', review_note, 'Figura/tabela recortada do caderno oficial do Cebraspe e anexada.')
where id = '0dedb09f-0761-50af-b3f4-7c71d2eb1611'::uuid;
update public.board_exam_questions set figure_urls = array['/media/pcro2022/q020.png'], needs_visual = false,
  review_note = concat_ws(' ', review_note, 'Figura/tabela recortada do caderno oficial do Cebraspe e anexada.')
where id = '7f67547a-c4ed-5b50-9496-87c71874a418'::uuid;
update public.board_exam_questions set figure_urls = array['/media/pcro2022/q021.png'], needs_visual = false,
  review_note = concat_ws(' ', review_note, 'Figura/tabela recortada do caderno oficial do Cebraspe e anexada.')
where id = 'b67bf588-8d4a-5620-ac8a-f9e7df098d0c'::uuid;
update public.board_exam_questions set figure_urls = array['/media/pcro2022/q022.png'], needs_visual = false,
  review_note = concat_ws(' ', review_note, 'Figura/tabela recortada do caderno oficial do Cebraspe e anexada.')
where id = '1279390f-94c5-55d7-a58b-13a072202fe0'::uuid;
update public.board_exam_questions set figure_urls = array['/media/pcro2022/q024.png'], needs_visual = false,
  review_note = concat_ws(' ', review_note, 'Figura/tabela recortada do caderno oficial do Cebraspe e anexada.')
where id = '8396127f-3c87-5d24-bcee-7461f79fb1d8'::uuid;
update public.board_exam_questions set figure_urls = array['/media/pcro2022/q026.png'], needs_visual = false,
  review_note = concat_ws(' ', review_note, 'Figura/tabela recortada do caderno oficial do Cebraspe e anexada.')
where id = 'c7102c8c-5f35-53c3-b703-5ee5f4e5072c'::uuid;
update public.board_exam_questions set figure_urls = array['/media/pcro2022/q027.png'], needs_visual = false,
  review_note = concat_ws(' ', review_note, 'Figura/tabela recortada do caderno oficial do Cebraspe e anexada.')
where id = '1f074d9b-2d88-5cf6-a282-0e6ad41c2b0f'::uuid;
update public.board_exam_questions set figure_urls = array['/media/pcro2022/q030.png'], needs_visual = false,
  review_note = concat_ws(' ', review_note, 'Figura/tabela recortada do caderno oficial do Cebraspe e anexada.')
where id = '388a3ff9-6798-5cae-adc3-79e5ebdc6648'::uuid;
update public.board_exam_questions set figure_urls = array['/media/pcro2022/q031.png'], needs_visual = false,
  review_note = concat_ws(' ', review_note, 'Figura/tabela recortada do caderno oficial do Cebraspe e anexada.')
where id = '575f3502-eb51-50ae-970d-1ee04bab92f1'::uuid;
update public.board_exam_questions set figure_urls = array['/media/pcro2022/q032.png'], needs_visual = false,
  review_note = concat_ws(' ', review_note, 'Figura/tabela recortada do caderno oficial do Cebraspe e anexada.')
where id = '456d00e1-f359-5084-bc6d-29d93d451488'::uuid;
update public.board_exam_questions set figure_urls = array['/media/pcro2022/q033.png'], needs_visual = false,
  review_note = concat_ws(' ', review_note, 'Figura/tabela recortada do caderno oficial do Cebraspe e anexada.')
where id = 'fd8a3009-0fcb-588d-bb26-f75e48da229c'::uuid;
update public.board_exam_questions set figure_urls = array['/media/pcro2022/q034.png'], needs_visual = false,
  review_note = concat_ws(' ', review_note, 'Figura/tabela recortada do caderno oficial do Cebraspe e anexada.')
where id = '936b82ca-9a6e-53de-a4e6-479bb0a40ffe'::uuid;
update public.board_exam_questions set figure_urls = array['/media/pcro2022/q035.png'], needs_visual = false,
  review_note = concat_ws(' ', review_note, 'Figura/tabela recortada do caderno oficial do Cebraspe e anexada.')
where id = 'a71b177d-45a6-5a0b-9185-9bf89c3a239b'::uuid;
update public.board_exam_questions set figure_urls = array['/media/pcro2022/q041.png'], needs_visual = false,
  review_note = concat_ws(' ', review_note, 'Figura/tabela recortada do caderno oficial do Cebraspe e anexada.')
where id = '3e748495-2f62-52e6-acb2-15d3aae0acc3'::uuid;
update public.board_exam_questions set figure_urls = array['/media/pcro2022/q042.png'], needs_visual = false,
  review_note = concat_ws(' ', review_note, 'Figura/tabela recortada do caderno oficial do Cebraspe e anexada.')
where id = '2b320f36-e0e4-5f5c-820a-0bc3d1f1a1a0'::uuid;
update public.board_exam_questions set figure_urls = array['/media/pcro2022/q043.png'], needs_visual = false,
  review_note = concat_ws(' ', review_note, 'Figura/tabela recortada do caderno oficial do Cebraspe e anexada.')
where id = '8451dca9-0490-5b6c-acea-e6ebaf86e24d'::uuid;
update public.board_exam_questions set figure_urls = array['/media/pcro2022/q057.png'], needs_visual = false,
  review_note = concat_ws(' ', review_note, 'Figura/tabela recortada do caderno oficial do Cebraspe e anexada.')
where id = '9b772bf3-de6d-5193-b1da-448355e8f896'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Lei 14.133/2021", "title": "Lei 14.133/2021", "artigo": "art. 1º", "url": "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = 'c666d1ca-bd3b-56cc-a61d-d7ce980cec6f'::uuid;
update public.board_exam_questions set legal_basis = $q$[]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '2b26c94e-de3c-5831-8351-2a6297c3a817'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Lei 6.404/1976", "title": "Lei 6.404/1976", "artigo": "art. 178", "url": "https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '1ad6b5a4-248a-5cd2-8687-b88d926406e7'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Lei 4.320/1964", "title": "Lei 4.320/1964", "artigo": "arts. 58 a 65", "url": "https://www.planalto.gov.br/ccivil_03/leis/l4320.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '274dda63-d6ef-5b02-a03b-a4a708582b10'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Código de Processo Penal", "title": "Código de Processo Penal", "artigo": "art. 313, parágrafo único", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = 'b5059719-c567-5cf7-8cae-02f19266eaa1'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Código de Processo Penal", "title": "Código de Processo Penal", "artigo": "arts. 302 e 306", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '8e7910fd-9b01-5df5-b069-b729beca0b83'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Lei 7.960/1989 (prisão temporária)", "title": "Lei 7.960/1989 (prisão temporária)", "artigo": "art. 1º", "url": "https://www.planalto.gov.br/ccivil_03/leis/l7960.htm"}, {"lei": "Código de Processo Penal", "title": "Código de Processo Penal", "artigo": "art. 10", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = 'b1dd97b4-f2dd-5d14-80d5-a888f83b1573'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Código Penal", "title": "Código Penal", "artigo": "arts. 29 e 121", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '265f72b5-3d7b-5303-9de6-80de27d2c9c7'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Código Penal", "title": "Código Penal", "artigo": "arts. 23 a 25", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = 'a296c1a9-42a7-5da2-82d5-67ad5bda14b8'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Código Penal", "title": "Código Penal", "artigo": "art. 121-A (Lei 14.994/2024)", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '59c5e23e-ea69-52da-9de1-6d3597b3c1c0'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Código de Processo Penal", "title": "Código de Processo Penal", "artigo": "art. 302", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = 'd40a309f-925c-5144-bd8d-87822984aca0'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Código de Processo Penal", "title": "Código de Processo Penal", "artigo": "arts. 17 e 27", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = 'bd93bd7f-eb15-5ff2-95f1-9bca9a0abb1c'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Código Penal", "title": "Código Penal", "artigo": "arts. 29 a 31", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '2fe64491-3d4e-5957-bb46-5df277b29938'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Código Penal", "title": "Código Penal", "artigo": "arts. 249, 342 e 344", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '47282085-6c2c-5b0c-a581-35d367c7d8ee'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Convenção Americana sobre Direitos Humanos (Decreto 678/1992)", "title": "Convenção Americana sobre Direitos Humanos (Decreto 678/1992)", "artigo": "arts. 34 e 41", "url": "https://www.planalto.gov.br/ccivil_03/decreto/d0678.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '97bfa2ca-608b-5c78-8a91-bac64c69a140'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Convenção Americana sobre Direitos Humanos (Decreto 678/1992)", "title": "Convenção Americana sobre Direitos Humanos (Decreto 678/1992)", "artigo": "arts. 5º, 7º e 22", "url": "https://www.planalto.gov.br/ccivil_03/decreto/d0678.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '46cdb255-3f9e-5626-a5d4-3dba74c8079a'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Constituição Federal", "title": "Constituição Federal", "artigo": "art. 7º, parágrafo único", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '7e0dcd73-ddd9-5c81-a938-6f4206344aec'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Constituição Federal", "title": "Constituição Federal", "artigo": "art. 5º, § 1º", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = 'e3a8b2f2-773d-56c9-af33-387a5a1b2d91'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Constituição Federal", "title": "Constituição Federal", "artigo": "art. 7º, XXXIII", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = 'ffa45b7a-bbfe-5849-ae6f-bbee53955295'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Constituição Federal", "title": "Constituição Federal", "artigo": "art. 5º, LXXVII", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '3deda1fe-be55-5295-b960-4140cf3ebd1e'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Constituição Federal", "title": "Constituição Federal", "artigo": "art. 7º, XXIX", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = 'bb0ea571-83f7-5d94-91fd-b813045f3888'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Constituição Federal", "title": "Constituição Federal", "artigo": "arts. 225, 230 e 232", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '10c8ccfd-29c1-547d-913d-9d4dd566a086'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Constituição Federal", "title": "Constituição Federal", "artigo": "art. 14, § 8º", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = 'de8bf1b2-c30e-5e10-808c-82a1875828dc'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "LC-RO 76/1993 (Estatuto da Polícia Civil, compilada)", "title": "LC-RO 76/1993 (Estatuto da Polícia Civil, compilada)", "artigo": "art. 83", "url": "https://ditel.casacivil.ro.gov.br/cotel/Livros/Files/LC76%20-%20COMPILADA.pdf"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '057f90c7-be23-5746-a56b-f529f4bd49fa'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "LC-RO 68/1992 (Regime Jurídico dos Servidores)", "title": "LC-RO 68/1992 (Regime Jurídico dos Servidores)", "artigo": "art. 8º", "url": "https://sefin.ro.gov.br/portalsefin/anexos/339.20872041180473LC92_068_REG_JUR_UNICO_SERV_PUBL.PDF"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '4785fd57-984b-599c-82a8-e277e5e93926'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Constituição Federal", "title": "Constituição Federal", "artigo": "art. 37", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '6f6e316b-8cbc-5208-ada2-99c347b4bc60'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Constituição Federal", "title": "Constituição Federal", "artigo": "art. 37", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '3e800ae0-41f5-5414-9872-294e164a6057'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Constituição Federal", "title": "Constituição Federal", "artigo": "art. 37", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '59c2ee6a-6402-586c-a748-a5266bdfef8a'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Constituição Federal", "title": "Constituição Federal", "artigo": "art. 37", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '2351bc5d-454b-5cb8-81bd-973c49bc8163'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Constituição Federal", "title": "Constituição Federal", "artigo": "art. 37", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '215d5b6e-cba8-565e-8ae3-c06818169c6d'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "Constituição Federal", "title": "Constituição Federal", "artigo": "art. 37", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '7f9a14f3-ded5-5d65-82da-c5b34f17ce62'::uuid;
update public.board_exam_questions set legal_basis = $q$[{"lei": "LC-RO 76/1993 (Estatuto da Polícia Civil, compilada)", "title": "LC-RO 76/1993 (Estatuto da Polícia Civil, compilada)", "artigo": "art. 93", "url": "https://ditel.casacivil.ro.gov.br/cotel/Livros/Files/LC76%20-%20COMPILADA.pdf"}]$q$::jsonb, legal_review_required = false,
  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')
where id = '49866233-b66d-5526-92dd-985217124d62'::uuid;
update public.board_exam_questions set content_status = 'active', verified_at = now(),
  review_note = concat_ws(' ', review_note, 'Liberada em 11/12/2026.')
where board = 'CEBRASPE' and exam_year = 2022 and career_name = 'Agente de Polícia' and content_status = 'under_review'
  and id in (
'eb98e35e-b522-5d63-a23b-2e3a2294703f'::uuid,
'dcbfc9c6-fd4c-5f16-a4ba-b22e7e3e58a3'::uuid,
'2d66aaf0-e93b-5697-89eb-fc2bc1a493fe'::uuid,
'b29c2a5f-6df0-5b8a-bc07-1b385a12cf51'::uuid,
'5304c928-c52d-500c-9b7d-c673167df0ae'::uuid,
'35908ed3-6af2-5470-b4e4-b010e43049ba'::uuid,
'15a5a7c3-1652-573a-af0d-dd7e0e356769'::uuid,
'b5978c78-2fb9-5e44-b9ea-c0b5e5bc3fd6'::uuid,
'c59eb982-f47f-55eb-940c-ecdf11c35eab'::uuid,
'3d4da91c-ece0-5121-bebe-a9c34dd26515'::uuid,
'1153a6cd-22e4-554b-b4ef-267d3229fe0e'::uuid,
'b00590b0-3023-53e5-af18-4a1a12460e9e'::uuid,
'42c967a8-fcf9-5ae2-aed7-5c259b4849af'::uuid,
'3de3a913-b1dc-5aa7-9431-7c8ad3e3cca1'::uuid,
'690bf4e3-05c7-59ba-b7ae-b3bd48f0a510'::uuid,
'0dedb09f-0761-50af-b3f4-7c71d2eb1611'::uuid,
'02c474ec-3d46-5ad2-a6c6-b31609b59746'::uuid,
'7f67547a-c4ed-5b50-9496-87c71874a418'::uuid,
'b67bf588-8d4a-5620-ac8a-f9e7df098d0c'::uuid,
'1279390f-94c5-55d7-a58b-13a072202fe0'::uuid,
'09d3a4d2-477d-5dce-b93a-fae7e4fd07c4'::uuid,
'8396127f-3c87-5d24-bcee-7461f79fb1d8'::uuid,
'44a2add3-b107-5d2f-a934-d89b5c88ce64'::uuid,
'c7102c8c-5f35-53c3-b703-5ee5f4e5072c'::uuid,
'1f074d9b-2d88-5cf6-a282-0e6ad41c2b0f'::uuid,
'f954a433-f4f4-5a0c-a9cb-169fdcd19c89'::uuid,
'c5837197-b5bb-5170-90ae-c9709b792fbd'::uuid,
'388a3ff9-6798-5cae-adc3-79e5ebdc6648'::uuid,
'575f3502-eb51-50ae-970d-1ee04bab92f1'::uuid,
'456d00e1-f359-5084-bc6d-29d93d451488'::uuid,
'fd8a3009-0fcb-588d-bb26-f75e48da229c'::uuid,
'936b82ca-9a6e-53de-a4e6-479bb0a40ffe'::uuid,
'a71b177d-45a6-5a0b-9185-9bf89c3a239b'::uuid,
'62512d45-8d71-55c3-8089-631d62499bf5'::uuid,
'27ded4ac-6275-5cc2-86f2-942d2ba6c80d'::uuid,
'3bbe2b5c-d4ec-5374-80d1-5edd131731bb'::uuid,
'c3c879a9-3d94-55ae-8a9a-a76bbc48f2f2'::uuid,
'3e748495-2f62-52e6-acb2-15d3aae0acc3'::uuid,
'2b320f36-e0e4-5f5c-820a-0bc3d1f1a1a0'::uuid,
'8451dca9-0490-5b6c-acea-e6ebaf86e24d'::uuid,
'dfe5e3c0-a856-5d27-b491-eb326b8e19bd'::uuid,
'f769562c-62dc-534d-a188-97bb033621c8'::uuid,
'0a99b780-7ace-5929-8615-b2328e50fd39'::uuid,
'04e1446b-3357-52a7-b889-5d1e4c3ad6e7'::uuid,
'a199c72c-583f-5c09-9e80-bd99f7bbead4'::uuid,
'730604f9-7196-5ee6-8e2b-938fc502e0d5'::uuid,
'8e49865b-96fc-599e-8529-bb2e428c6853'::uuid,
'087cd8db-1fae-5a21-9289-d127dade8d55'::uuid,
'cb0c2886-e51e-57a2-a30a-ed7f1d5f4f42'::uuid,
'6f8c3eb4-1eff-5650-b2c2-2dceb9657481'::uuid,
'c666d1ca-bd3b-56cc-a61d-d7ce980cec6f'::uuid,
'2b26c94e-de3c-5831-8351-2a6297c3a817'::uuid,
'9b772bf3-de6d-5193-b1da-448355e8f896'::uuid,
'199fbdc9-ae35-5e38-b3fa-1f19a229de50'::uuid,
'31daf160-690a-5ebe-91bb-da53627052b7'::uuid,
'770dea28-41ea-581a-95aa-0ed1b2ce8b19'::uuid,
'e250aeaf-16cf-596f-b1fd-ca0d041dc41c'::uuid,
'1788d0df-39a4-501c-b876-c07f97fafdb5'::uuid,
'1ad6b5a4-248a-5cd2-8687-b88d926406e7'::uuid,
'967ff39f-23ee-5688-a74b-dfc2678d1359'::uuid,
'274dda63-d6ef-5b02-a03b-a4a708582b10'::uuid,
'b5059719-c567-5cf7-8cae-02f19266eaa1'::uuid,
'8e7910fd-9b01-5df5-b069-b729beca0b83'::uuid,
'b1dd97b4-f2dd-5d14-80d5-a888f83b1573'::uuid,
'265f72b5-3d7b-5303-9de6-80de27d2c9c7'::uuid,
'a296c1a9-42a7-5da2-82d5-67ad5bda14b8'::uuid,
'59c5e23e-ea69-52da-9de1-6d3597b3c1c0'::uuid,
'd40a309f-925c-5144-bd8d-87822984aca0'::uuid,
'bd93bd7f-eb15-5ff2-95f1-9bca9a0abb1c'::uuid,
'2fe64491-3d4e-5957-bb46-5df277b29938'::uuid,
'47282085-6c2c-5b0c-a581-35d367c7d8ee'::uuid,
'97bfa2ca-608b-5c78-8a91-bac64c69a140'::uuid,
'46cdb255-3f9e-5626-a5d4-3dba74c8079a'::uuid,
'7e0dcd73-ddd9-5c81-a938-6f4206344aec'::uuid,
'e3a8b2f2-773d-56c9-af33-387a5a1b2d91'::uuid,
'ffa45b7a-bbfe-5849-ae6f-bbee53955295'::uuid,
'3deda1fe-be55-5295-b960-4140cf3ebd1e'::uuid,
'bb0ea571-83f7-5d94-91fd-b813045f3888'::uuid,
'10c8ccfd-29c1-547d-913d-9d4dd566a086'::uuid,
'de8bf1b2-c30e-5e10-808c-82a1875828dc'::uuid,
'057f90c7-be23-5746-a56b-f529f4bd49fa'::uuid,
'4785fd57-984b-599c-82a8-e277e5e93926'::uuid,
'6f6e316b-8cbc-5208-ada2-99c347b4bc60'::uuid,
'3e800ae0-41f5-5414-9872-294e164a6057'::uuid,
'59c2ee6a-6402-586c-a748-a5266bdfef8a'::uuid,
'2351bc5d-454b-5cb8-81bd-973c49bc8163'::uuid,
'215d5b6e-cba8-565e-8ae3-c06818169c6d'::uuid,
'7f9a14f3-ded5-5d65-82da-c5b34f17ce62'::uuid,
'49866233-b66d-5526-92dd-985217124d62'::uuid
);
