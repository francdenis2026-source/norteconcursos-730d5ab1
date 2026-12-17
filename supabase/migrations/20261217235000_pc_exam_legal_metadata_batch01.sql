-- PC-CADERNOS-20261217-LOTE01: revisão pontual e remediação de metadados dos cadernos importados.
-- Não altera enunciados, alternativas, gabaritos nem status original. Reexecutável.
insert into public.content_sources (source_type,title,issuer,url,checked_at,status,is_official,notes)
select v.source_type,v.title,v.issuer,v.url,now(),'vigente',true,'Fonte primária consultada na revisão de 17/12/2026.'
from (values
('jurisprudencia','STF — Tema 82 (RE 573232)','STF','https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=2581151&numeroProcesso=573232&numeroTema=82'),
('lei','Lei Complementar nº 101/2000 — Lei de Responsabilidade Fiscal','Presidência da República','https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm'),
('lei','Lei nº 14.802/2024 — Plano Plurianual 2024–2027','Presidência da República','https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14802.htm')
) v(source_type,title,issuer,url)
where not exists (select 1 from public.content_sources s where s.url=v.url)
on conflict do nothing;

-- Revisão jurídica individual: resposta original confirmada frente à fonte primária.
update public.board_exam_questions q
set legal_basis=v.basis, law_version_checked_at=now(), legal_review_required=false,
review_note=concat_ws(' | ',nullif(q.review_note,''),'PC-CADERNOS-20261217-LOTE01: revisão jurídica individual; '||v.note||' Gabarito de origem e sua fase preservados; não equivale a revisão editorial integral.')
from (values
('85c2c54d-4586-4469-8876-0b347dbb820d'::uuid,'D','f03fb59a-4ba9-483b-9d33-673fed427a26'::uuid,'[{"lei":"Constituição Federal de 1988","artigo":"Art. 38, I e IV","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm"}]'::jsonb,'Mandato estadual exige afastamento, computando-se o serviço exceto para promoção por merecimento.'),
('7249d991-f992-41d7-b4d6-87901794871d'::uuid,'C','f03fb59a-4ba9-483b-9d33-673fed427a26'::uuid,'[{"lei":"Constituição Federal de 1988","artigo":"Art. 5º, XXI","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm"},{"title":"STF — Tema 82, RE 573232","url":"https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=2581151&numeroProcesso=573232&numeroTema=82"}]'::jsonb,'Representação processual de associação exige autorização expressa; previsão estatutária genérica é insuficiente.'),
('c40ea9d2-7360-4e99-a9f0-a48afa430287'::uuid,'C','f03fb59a-4ba9-483b-9d33-673fed427a26'::uuid,'[{"lei":"Constituição Federal de 1988","artigo":"Art. 5º, XLII, XLIII e XLIV","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm"}]'::jsonb,'A Constituição prevê as consequências jurídicas indicadas na alternativa C, inclusive responsabilidade por omissão quando possível impedir tortura.'),
('08dbcc25-3c52-4f23-bc1c-4b7864fa5432'::uuid,'E','f03fb59a-4ba9-483b-9d33-673fed427a26'::uuid,'[{"lei":"Constituição Federal de 1988","artigo":"Art. 6º","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm"}]'::jsonb,'A proteção à infância está incluída entre os direitos sociais.'),
('47607e56-c3f9-45fd-918c-87d01a36b96e'::uuid,'E','f03fb59a-4ba9-483b-9d33-673fed427a26'::uuid,'[{"lei":"Constituição Federal de 1988","artigo":"Art. 5º, XLIX","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm"},{"title":"STF — Súmula Vinculante 11","url":"https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=26&sumula=1220"}]'::jsonb,'O uso de algemas é excepcional, condicionado à situação concreta e à justificativa escrita.'),
('3dcfbffc-20bf-4efa-afe9-82ddf32e3d0b'::uuid,'C','e5ccace6-4479-4921-adf0-4ed63aa607a8'::uuid,'[{"lei":"Código Penal","artigo":"Art. 70","url":"https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]'::jsonb,'Uma conduta culposa com dois resultados típicos caracteriza concurso formal perfeito, sob o regime legal de exasperação, observado o limite do concurso material.'),
('9bf8a4d6-c959-4f41-b805-a4e69c36a058'::uuid,'E','e5ccace6-4479-4921-adf0-4ed63aa607a8'::uuid,'[{"lei":"Código Penal","artigo":"Art. 168","url":"https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]'::jsonb,'A posse inicialmente legítima seguida de apropriação caracteriza apropriação indébita no caso proposto.'),
('bce43418-787a-40ec-a131-e90b6c4db666'::uuid,'A','e5ccace6-4479-4921-adf0-4ed63aa607a8'::uuid,'[{"lei":"Código Penal","artigo":"Art. 139","url":"https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]'::jsonb,'Imputação de fato ofensivo à reputação perante terceiros coincide com a tipificação da difamação.'),
('a829207f-ccd6-439a-ad27-0f41df1df94f'::uuid,'B','e5ccace6-4479-4921-adf0-4ed63aa607a8'::uuid,'[{"lei":"Código Penal","artigo":"Art. 138, § 3º, I e III","url":"https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]'::jsonb,'A regra da exceção da verdade na calúnia tem as duas exceções indicadas na alternativa B, além da hipótese do inciso II.'),
('40069bc2-6f66-4d1d-9b8c-88574f3ddcb5'::uuid,'B','e5ccace6-4479-4921-adf0-4ed63aa607a8'::uuid,'[{"lei":"Código Penal","artigo":"Art. 216-A","url":"https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]'::jsonb,'A tipificação exige superioridade hierárquica ou ascendência funcional e finalidade sexual.')
) v(id,answer,topic,basis,note)
where q.id=v.id and q.official_answer=v.answer and q.syllabus_topic_id=v.topic
and q.source_url like 'urn:sha256:%' and q.content_status='active'
and q.legal_review_required and not coalesce(q.needs_visual,false)
and exists (select 1 from public.syllabus_topics t where t.id=v.topic and t.content_status='current');

-- Classificação item a item: dez enunciados históricos/geográficos, sem questão jurídica.
update public.board_exam_questions q
set subject='História e Geografia do Amapá',
review_note=concat_ws(' | ',nullif(q.review_note,''),'PC-CADERNOS-20261217-LOTE01: disciplina temática corrigida após leitura do enunciado e alternativas; seção original: História, Geografia e Legislação Institucional. Nenhuma alteração de gabarito ou revisão jurídica.')
from (values
('9478b333-6991-40a9-abb5-f491b63825ac'::uuid,'C'),
('4acce474-3d1c-4c99-b691-72c12db797e5'::uuid,'E'),
('e9d1cc79-6591-4d5b-bb0e-531ac34854aa'::uuid,'D'),
('80c291e2-8d74-4f0c-83c6-2b476588e34d'::uuid,'A'),
('df2c3706-1e47-417b-bd48-8766e7c90a8b'::uuid,'A'),
('e51b128a-41b5-4545-8366-8e8a14d502ad'::uuid,'B'),
('6784213b-abd6-47fd-a60e-d71773329197'::uuid,'E'),
('611d7e52-fe04-4327-b6ca-0f4774be99b5'::uuid,'C'),
('bdcb1d0c-dc38-4eb5-b4f6-99f221d4cb2b'::uuid,'B'),
('67230312-1f39-4eb7-b5d4-b8a22408c855'::uuid,'A')
) v(id,answer)
where q.id=v.id and q.official_answer=v.answer and q.content_status='active'
and q.source_url like 'urn:sha256:%' and q.subject='História, Geografia e Legislação Institucional'
and not q.legal_review_required and not coalesce(q.needs_visual,false);

-- Corrige o contrato de dados das referências previamente conferidas.
-- Preserva os campos históricos (law, checked_on, source_url, additional_source_url).
update public.board_exam_questions q
set legal_basis=v.basis,
review_note=concat_ws(' | ',nullif(q.review_note,''),'PC-CADERNOS-20261217-LOTE01: referência oficial já conferida normalizada para url/title; data e revisão anteriores preservadas. Não representa nova revisão de mérito.')
from (values
('330d685e-a820-49f8-9f0e-c6c01fb07087'::uuid,'B','[{"law":"Lei 6.404/1976, art. 187, II","checked_on":"2026-12-15","source_url":"https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm"}]'::jsonb,'[{"law":"Lei 6.404/1976, art. 187, II","checked_on":"2026-12-15","source_url":"https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm","url":"https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm","title":"Lei 6.404/1976, art. 187, II"}]'::jsonb),
('17efc5b7-3256-4fa3-aadc-dbab9001e769'::uuid,'C','[{"law":"Lei 13.709/2018, art. 5º, VI e VII","checked_on":"2026-12-15","source_url":"https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm"}]'::jsonb,'[{"law":"Lei 13.709/2018, art. 5º, VI e VII","checked_on":"2026-12-15","source_url":"https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm","url":"https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm","title":"Lei 13.709/2018, art. 5º, VI e VII"}]'::jsonb),
('f8c40ff0-896b-4b65-80d9-7389aeaaeab1'::uuid,'D','[{"law":"LC 101/2000 arts. 52–55","checked_on":"2026-12-15","source_url":"https://planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm"}]'::jsonb,'[{"law":"LC 101/2000 arts. 52–55","checked_on":"2026-12-15","source_url":"https://planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm","url":"https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm","title":"LC 101/2000 arts. 52–55"}]'::jsonb),
('03a4c7c6-340f-43df-972c-c89494e7d27d'::uuid,'C','[{"law":"CF art. 165 §1º; Lei 14.802/2024 arts. 1º e 5º","checked_on":"2026-12-15","source_url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm","additional_source_url":"https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14802.htm"}]'::jsonb,'[{"law":"CF art. 165 §1º; Lei 14.802/2024 arts. 1º e 5º","checked_on":"2026-12-15","source_url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm","additional_source_url":"https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14802.htm","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm","title":"CF art. 165 §1º; Lei 14.802/2024 arts. 1º e 5º"},{"title":"Fonte oficial complementar já registrada","url":"https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14802.htm"}]'::jsonb),
('69007cbf-9294-4b37-9694-62e848604ab8'::uuid,'E','[{"law":"CF art. 165","checked_on":"2026-12-15","source_url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm"}]'::jsonb,'[{"law":"CF art. 165","checked_on":"2026-12-15","source_url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm","title":"CF art. 165"}]'::jsonb),
('09b50630-af68-4d77-8daf-1ec92ece2d5c'::uuid,'A','[{"law":"Lei 6.404/1976, art. 187, I a IV","checked_on":"2026-12-15","source_url":"https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm"}]'::jsonb,'[{"law":"Lei 6.404/1976, art. 187, I a IV","checked_on":"2026-12-15","source_url":"https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm","url":"https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm","title":"Lei 6.404/1976, art. 187, I a IV"}]'::jsonb),
('d9b9f076-d978-449a-985b-7d5d9a8935d8'::uuid,'B','[{"law":"LC 101/2000 arts. 52–55","checked_on":"2026-12-15","source_url":"https://planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm"}]'::jsonb,'[{"law":"LC 101/2000 arts. 52–55","checked_on":"2026-12-15","source_url":"https://planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm","url":"https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm","title":"LC 101/2000 arts. 52–55"}]'::jsonb)
) v(id,answer,expected,basis)
where q.id=v.id and q.official_answer=v.answer and q.content_status='active'
and q.source_url like 'urn:sha256:%' and not q.legal_review_required
and q.law_version_checked_at is not null and q.legal_basis=v.expected;
