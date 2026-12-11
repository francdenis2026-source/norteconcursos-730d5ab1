-- PC-RO 2022 (Cebraspe), Agente de Polícia, parte 1 de 2 (44 questões; sem Medicina Legal). Entram como under_review. Idempotente.
with ed as (select t.id, t.discipline from public.syllabus_topics t join public.syllabus_editions e on e.id = t.edition_id where e.contest_name = 'Polícia Civil do Acre' and e.role_name = 'Oficial Investigador de Polícia' and e.contest_year = 2026)
insert into public.board_exam_questions (id, board, contest_name, career_name, exam_year, exam_date, exam_type, item_number, subject, support_text, stem, options, official_answer, needs_visual, legal_review_required, state, career_category, source_url, answer_key_url, review_note, content_status, syllabus_topic_id) values
('eb98e35e-b522-5d63-a23b-2e3a2294703f'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',1,$q$Língua Portuguesa$q$,$q$Texto CG1A1-I
No meio científico, a imaginação é conhecida como
especulação e tratada com certa desconfiança –— nas
publicações, costuma ser acompanhada de uma advertência
obrigatória. Parte da redação de uma pesquisa consiste em limpá-
la de voos fantasiosos, de conversa fiada e dos milhares de
tentativas e erros que dão origem até mesmo às menores
descobertas. Nem todo mundo que lê um estudo quer atravessar
muito espalhafato. Ainda, os cientistas precisam parecer
confiáveis. Entre sorrateiramente nos bastidores da ciência e
talvez você não encontre as pessoas em sua melhor aparência.
Mesmo nos bastidores, nas reflexões noturnas que compartilhei
com colegas, era incomum entrar em detalhes de como havíamos
imaginado –— de modo acidental ou deliberado –— os
organismos que estudamos, fossem eles peixes, bromélias, cipós,
fungos ou bactérias. Havia algo embaraçoso em admitir que o
emaranhado de nossas conjecturas, fantasias e metáforas sem
fundamento pudesse ter ajudado a moldar a nossa pesquisa.
Apesar disso, a imaginação faz parte da atividade cotidiana da
pesquisa. A ciência não é um exercício de racionalidade a
sangue-frio. Os cientistas são – e sempre foram – emocionais,
criativos, intuitivos, seres humanos inteiros, lançando perguntas
sobre um mundo que não foi feito para ser catalogado e
sistematizado. Sempre que eu perguntava o que esses fungos
faziam e elaborava estudos para tentar entender seu
comportamento, precisava imaginá-los.
Merlin Sheldrake. A trama da vida. Como os fungos constroem o mundo.
São Paulo: Fósforo/Ubu Editora, 2021, p. 29 (com adaptações).$q$,$q$Assinale a opção em que é corretamente resumida a posição assumida pelo autor na discussão desenvolvida no texto CG1A1-I.$q$,$q${"A": "transgressão às normas de objetividade das publicações científicas especializadas", "B": "oposição às normas de objetividade nas publicações científicas", "C": "crítica à falta de espaço para a imaginação nas comunicações entre cientistas", "D": "reprovação da racionalidade das práticas científicas", "E": "defesa do lugar da imaginação nas práticas científicas"}$q$::jsonb,'E',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo.$q$,'under_review',(select id from ed where discipline = $q$Língua Portuguesa$q$)),
('ef06065a-67dc-53d4-8bb4-1c974de9885f'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',2,$q$Língua Portuguesa$q$,$q$Texto CG1A1-I
No meio científico, a imaginação é conhecida como
especulação e tratada com certa desconfiança –— nas
publicações, costuma ser acompanhada de uma advertência
obrigatória. Parte da redação de uma pesquisa consiste em limpá-
la de voos fantasiosos, de conversa fiada e dos milhares de
tentativas e erros que dão origem até mesmo às menores
descobertas. Nem todo mundo que lê um estudo quer atravessar
muito espalhafato. Ainda, os cientistas precisam parecer
confiáveis. Entre sorrateiramente nos bastidores da ciência e
talvez você não encontre as pessoas em sua melhor aparência.
Mesmo nos bastidores, nas reflexões noturnas que compartilhei
com colegas, era incomum entrar em detalhes de como havíamos
imaginado –— de modo acidental ou deliberado –— os
organismos que estudamos, fossem eles peixes, bromélias, cipós,
fungos ou bactérias. Havia algo embaraçoso em admitir que o
emaranhado de nossas conjecturas, fantasias e metáforas sem
fundamento pudesse ter ajudado a moldar a nossa pesquisa.
Apesar disso, a imaginação faz parte da atividade cotidiana da
pesquisa. A ciência não é um exercício de racionalidade a
sangue-frio. Os cientistas são – e sempre foram – emocionais,
criativos, intuitivos, seres humanos inteiros, lançando perguntas
sobre um mundo que não foi feito para ser catalogado e
sistematizado. Sempre que eu perguntava o que esses fungos
faziam e elaborava estudos para tentar entender seu
comportamento, precisava imaginá-los.
Merlin Sheldrake. A trama da vida. Como os fungos constroem o mundo.
São Paulo: Fósforo/Ubu Editora, 2021, p. 29 (com adaptações).$q$,$q$Por meio do emprego do termo “Ainda”, no início do quarto período do texto CG1A1-I, o autor$q$,$q${"A": "assinala a persistência de um aspecto mencionado nos períodos anteriores.", "B": "expressa uma ressalva em relação à ideia veiculada no período anterior.", "C": "acrescenta outro motivo para a ideia apresentada nos período anteriores.", "D": "introduz uma conclusão sobre a ideia apresentada no período anterior.", "E": "pontua o tempo do raciocínio do autor nas etapas de exposição das ideias."}$q$::jsonb,'X',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Anulada pela banca: não usar para estudo.$q$,'under_review',(select id from ed where discipline = $q$Língua Portuguesa$q$)),
('dcbfc9c6-fd4c-5f16-a4ba-b22e7e3e58a3'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',3,$q$Língua Portuguesa$q$,$q$Texto CG1A1-I
No meio científico, a imaginação é conhecida como
especulação e tratada com certa desconfiança –— nas
publicações, costuma ser acompanhada de uma advertência
obrigatória. Parte da redação de uma pesquisa consiste em limpá-
la de voos fantasiosos, de conversa fiada e dos milhares de
tentativas e erros que dão origem até mesmo às menores
descobertas. Nem todo mundo que lê um estudo quer atravessar
muito espalhafato. Ainda, os cientistas precisam parecer
confiáveis. Entre sorrateiramente nos bastidores da ciência e
talvez você não encontre as pessoas em sua melhor aparência.
Mesmo nos bastidores, nas reflexões noturnas que compartilhei
com colegas, era incomum entrar em detalhes de como havíamos
imaginado –— de modo acidental ou deliberado –— os
organismos que estudamos, fossem eles peixes, bromélias, cipós,
fungos ou bactérias. Havia algo embaraçoso em admitir que o
emaranhado de nossas conjecturas, fantasias e metáforas sem
fundamento pudesse ter ajudado a moldar a nossa pesquisa.
Apesar disso, a imaginação faz parte da atividade cotidiana da
pesquisa. A ciência não é um exercício de racionalidade a
sangue-frio. Os cientistas são – e sempre foram – emocionais,
criativos, intuitivos, seres humanos inteiros, lançando perguntas
sobre um mundo que não foi feito para ser catalogado e
sistematizado. Sempre que eu perguntava o que esses fungos
faziam e elaborava estudos para tentar entender seu
comportamento, precisava imaginá-los.
Merlin Sheldrake. A trama da vida. Como os fungos constroem o mundo.
São Paulo: Fósforo/Ubu Editora, 2021, p. 29 (com adaptações).$q$,$q$No texto CG1A1-I, ao qualificar o mundo estudado pelos cientistas como “um mundo que não foi feito para ser catalogado e sistematizado” (penúltimo período), o autor indica$q$,$q${"A": "certa distância entre os propósitos da ciência e os propósitos dos cientistas.", "B": "uma consequência da emotividade, criatividade e intuição dos cientistas.", "C": "uma concessão à emotividade dos cientistas.", "D": "uma justificativa para a emotividade, criatividade e intuição dos cientistas.", "E": "a contradição entre a sistematicidade da ciência e a emotividade dos cientistas."}$q$::jsonb,'D',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo.$q$,'under_review',(select id from ed where discipline = $q$Língua Portuguesa$q$)),
('2d66aaf0-e93b-5697-89eb-fc2bc1a493fe'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',4,$q$Língua Portuguesa$q$,$q$Texto CG1A1-I
No meio científico, a imaginação é conhecida como
especulação e tratada com certa desconfiança –— nas
publicações, costuma ser acompanhada de uma advertência
obrigatória. Parte da redação de uma pesquisa consiste em limpá-
la de voos fantasiosos, de conversa fiada e dos milhares de
tentativas e erros que dão origem até mesmo às menores
descobertas. Nem todo mundo que lê um estudo quer atravessar
muito espalhafato. Ainda, os cientistas precisam parecer
confiáveis. Entre sorrateiramente nos bastidores da ciência e
talvez você não encontre as pessoas em sua melhor aparência.
Mesmo nos bastidores, nas reflexões noturnas que compartilhei
com colegas, era incomum entrar em detalhes de como havíamos
imaginado –— de modo acidental ou deliberado –— os
organismos que estudamos, fossem eles peixes, bromélias, cipós,
fungos ou bactérias. Havia algo embaraçoso em admitir que o
emaranhado de nossas conjecturas, fantasias e metáforas sem
fundamento pudesse ter ajudado a moldar a nossa pesquisa.
Apesar disso, a imaginação faz parte da atividade cotidiana da
pesquisa. A ciência não é um exercício de racionalidade a
sangue-frio. Os cientistas são – e sempre foram – emocionais,
criativos, intuitivos, seres humanos inteiros, lançando perguntas
sobre um mundo que não foi feito para ser catalogado e
sistematizado. Sempre que eu perguntava o que esses fungos
faziam e elaborava estudos para tentar entender seu
comportamento, precisava imaginá-los.
Merlin Sheldrake. A trama da vida. Como os fungos constroem o mundo.
São Paulo: Fósforo/Ubu Editora, 2021, p. 29 (com adaptações).$q$,$q$Assinale a opção em que as duas formas verbais destacadas do texto CG1A1-I estão conjugadas no mesmo tempo e modo.$q$,$q${"A": "“quer” (terceiro período) e “parecer” (quarto período)", "B": "“Entre” (quinto período) e “encontre” (quinto período)", "C": "“precisam” (quarto período) e “foram” (penúltimo período)", "D": "“compartilhei” (sexto período) e “foi” (penúltimo período)", "E": "“havíamos imaginado” (sexto período) e “ter ajudado” (sétimo período)"}$q$::jsonb,'D',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo.$q$,'under_review',(select id from ed where discipline = $q$Língua Portuguesa$q$)),
('b29c2a5f-6df0-5b8a-bc07-1b385a12cf51'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',5,$q$Língua Portuguesa$q$,$q$Texto CG1A1-I
No meio científico, a imaginação é conhecida como
especulação e tratada com certa desconfiança –— nas
publicações, costuma ser acompanhada de uma advertência
obrigatória. Parte da redação de uma pesquisa consiste em limpá-
la de voos fantasiosos, de conversa fiada e dos milhares de
tentativas e erros que dão origem até mesmo às menores
descobertas. Nem todo mundo que lê um estudo quer atravessar
muito espalhafato. Ainda, os cientistas precisam parecer
confiáveis. Entre sorrateiramente nos bastidores da ciência e
talvez você não encontre as pessoas em sua melhor aparência.
Mesmo nos bastidores, nas reflexões noturnas que compartilhei
com colegas, era incomum entrar em detalhes de como havíamos
imaginado –— de modo acidental ou deliberado –— os
organismos que estudamos, fossem eles peixes, bromélias, cipós,
fungos ou bactérias. Havia algo embaraçoso em admitir que o
emaranhado de nossas conjecturas, fantasias e metáforas sem
fundamento pudesse ter ajudado a moldar a nossa pesquisa.
Apesar disso, a imaginação faz parte da atividade cotidiana da
pesquisa. A ciência não é um exercício de racionalidade a
sangue-frio. Os cientistas são – e sempre foram – emocionais,
criativos, intuitivos, seres humanos inteiros, lançando perguntas
sobre um mundo que não foi feito para ser catalogado e
sistematizado. Sempre que eu perguntava o que esses fungos
faziam e elaborava estudos para tentar entender seu
comportamento, precisava imaginá-los.
Merlin Sheldrake. A trama da vida. Como os fungos constroem o mundo.
São Paulo: Fósforo/Ubu Editora, 2021, p. 29 (com adaptações).$q$,$q$Considerando as relações coesivas do texto CG1A1-I, assinale a opção correta.$q$,$q${"A": "No último período, “los”, em “imaginá-los” remete a “estudos”.", "B": "No segundo período, “la”, em “limpá-la”, retoma “imaginação” (primeiro período).", "C": "No sétimo período, o pronome “nossa” indica a relação de posse do autor do texto e de seus colegas com a pesquisa que cada um desenvolve.", "D": "A expressão “Apesar disso” (oitavo período) está empregada em relação a “algo embaraçoso” (sétimo período).", "E": "O segmento “esses fungos” (último período) retoma figuradamente “mundo” (penúltimo período)."}$q$::jsonb,'C',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo.$q$,'under_review',(select id from ed where discipline = $q$Língua Portuguesa$q$)),
('5304c928-c52d-500c-9b7d-c673167df0ae'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',6,$q$Língua Portuguesa$q$,$q$Texto CG1A1-I
No meio científico, a imaginação é conhecida como
especulação e tratada com certa desconfiança –— nas
publicações, costuma ser acompanhada de uma advertência
obrigatória. Parte da redação de uma pesquisa consiste em limpá-
la de voos fantasiosos, de conversa fiada e dos milhares de
tentativas e erros que dão origem até mesmo às menores
descobertas. Nem todo mundo que lê um estudo quer atravessar
muito espalhafato. Ainda, os cientistas precisam parecer
confiáveis. Entre sorrateiramente nos bastidores da ciência e
talvez você não encontre as pessoas em sua melhor aparência.
Mesmo nos bastidores, nas reflexões noturnas que compartilhei
com colegas, era incomum entrar em detalhes de como havíamos
imaginado –— de modo acidental ou deliberado –— os
organismos que estudamos, fossem eles peixes, bromélias, cipós,
fungos ou bactérias. Havia algo embaraçoso em admitir que o
emaranhado de nossas conjecturas, fantasias e metáforas sem
fundamento pudesse ter ajudado a moldar a nossa pesquisa.
Apesar disso, a imaginação faz parte da atividade cotidiana da
pesquisa. A ciência não é um exercício de racionalidade a
sangue-frio. Os cientistas são – e sempre foram – emocionais,
criativos, intuitivos, seres humanos inteiros, lançando perguntas
sobre um mundo que não foi feito para ser catalogado e
sistematizado. Sempre que eu perguntava o que esses fungos
faziam e elaborava estudos para tentar entender seu
comportamento, precisava imaginá-los.
Merlin Sheldrake. A trama da vida. Como os fungos constroem o mundo.
São Paulo: Fósforo/Ubu Editora, 2021, p. 29 (com adaptações).$q$,$q$Pela linguagem empregada no texto CG1A1-I, conclui-se, em relação ao gênero textual, que o fragmento apresentado faz parte de$q$,$q${"A": "um livro de divulgação científica.", "B": "um livro didático de ciências.", "C": "um artigo científico.", "D": "uma reportagem científica de jornal.", "E": "um relato de memórias de um cientista."}$q$::jsonb,'A',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo.$q$,'under_review',(select id from ed where discipline = $q$Língua Portuguesa$q$)),
('35908ed3-6af2-5470-b4e4-b010e43049ba'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',7,$q$Língua Portuguesa$q$,$q$Texto CG1A1-I
No meio científico, a imaginação é conhecida como
especulação e tratada com certa desconfiança –— nas
publicações, costuma ser acompanhada de uma advertência
obrigatória. Parte da redação de uma pesquisa consiste em limpá-
la de voos fantasiosos, de conversa fiada e dos milhares de
tentativas e erros que dão origem até mesmo às menores
descobertas. Nem todo mundo que lê um estudo quer atravessar
muito espalhafato. Ainda, os cientistas precisam parecer
confiáveis. Entre sorrateiramente nos bastidores da ciência e
talvez você não encontre as pessoas em sua melhor aparência.
Mesmo nos bastidores, nas reflexões noturnas que compartilhei
com colegas, era incomum entrar em detalhes de como havíamos
imaginado –— de modo acidental ou deliberado –— os
organismos que estudamos, fossem eles peixes, bromélias, cipós,
fungos ou bactérias. Havia algo embaraçoso em admitir que o
emaranhado de nossas conjecturas, fantasias e metáforas sem
fundamento pudesse ter ajudado a moldar a nossa pesquisa.
Apesar disso, a imaginação faz parte da atividade cotidiana da
pesquisa. A ciência não é um exercício de racionalidade a
sangue-frio. Os cientistas são – e sempre foram – emocionais,
criativos, intuitivos, seres humanos inteiros, lançando perguntas
sobre um mundo que não foi feito para ser catalogado e
sistematizado. Sempre que eu perguntava o que esses fungos
faziam e elaborava estudos para tentar entender seu
comportamento, precisava imaginá-los.
Merlin Sheldrake. A trama da vida. Como os fungos constroem o mundo.
São Paulo: Fósforo/Ubu Editora, 2021, p. 29 (com adaptações).$q$,$q$A palavra “espalhafato”, empregada no terceiro período do texto CG1A1-I, é sinônima de$q$,$q${"A": "minúcia.", "B": "titubeio.", "C": "devaneio.", "D": "casualidade.", "E": "alarde."}$q$::jsonb,'E',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo.$q$,'under_review',(select id from ed where discipline = $q$Língua Portuguesa$q$)),
('15a5a7c3-1652-573a-af0d-dd7e0e356769'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',8,$q$Língua Portuguesa$q$,$q$Texto CG1A1-I
No meio científico, a imaginação é conhecida como
especulação e tratada com certa desconfiança –— nas
publicações, costuma ser acompanhada de uma advertência
obrigatória. Parte da redação de uma pesquisa consiste em limpá-
la de voos fantasiosos, de conversa fiada e dos milhares de
tentativas e erros que dão origem até mesmo às menores
descobertas. Nem todo mundo que lê um estudo quer atravessar
muito espalhafato. Ainda, os cientistas precisam parecer
confiáveis. Entre sorrateiramente nos bastidores da ciência e
talvez você não encontre as pessoas em sua melhor aparência.
Mesmo nos bastidores, nas reflexões noturnas que compartilhei
com colegas, era incomum entrar em detalhes de como havíamos
imaginado –— de modo acidental ou deliberado –— os
organismos que estudamos, fossem eles peixes, bromélias, cipós,
fungos ou bactérias. Havia algo embaraçoso em admitir que o
emaranhado de nossas conjecturas, fantasias e metáforas sem
fundamento pudesse ter ajudado a moldar a nossa pesquisa.
Apesar disso, a imaginação faz parte da atividade cotidiana da
pesquisa. A ciência não é um exercício de racionalidade a
sangue-frio. Os cientistas são – e sempre foram – emocionais,
criativos, intuitivos, seres humanos inteiros, lançando perguntas
sobre um mundo que não foi feito para ser catalogado e
sistematizado. Sempre que eu perguntava o que esses fungos
faziam e elaborava estudos para tentar entender seu
comportamento, precisava imaginá-los.
Merlin Sheldrake. A trama da vida. Como os fungos constroem o mundo.
São Paulo: Fósforo/Ubu Editora, 2021, p. 29 (com adaptações).$q$,$q$Considerando a correção gramatical das substituições propostas para vocábulos e trechos do texto CG1A1-I, julgue os itens seguintes.
I “dos milhares” (segundo período) por das milhares
II “parecer” (quarto período) por parecerem
III “entrar” (sexto período) por entrarem
Assinale a opção correta.$q$,$q${"A": "Nenhum item está certo.", "B": "Apenas o item I está certo.", "C": "Apenas o item II está certo.", "D": "Apenas os itens I e III estão certos.", "E": "Todos os itens estão certos."}$q$::jsonb,'A',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo.$q$,'under_review',(select id from ed where discipline = $q$Língua Portuguesa$q$)),
('b5978c78-2fb9-5e44-b9ea-c0b5e5bc3fd6'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',9,$q$Língua Portuguesa$q$,$q$Texto CG1A1-II
A contínua ampliação das sociedades humanas no interior
do universo “físico”, alheio ao homem, contribuiu para estimular
um modo de falar que sugere que “sociedade” e “natureza”
ocupariam compartimentos separados, impressão esta que foi
reforçada pelo desenvolvimento divergente das ciências naturais
e das ciências sociais. Todavia, o problema do tempo coloca-se
em termos tais que não podemos esperar resolvê-lo, se
explorarmos suas dimensões física e social independentemente
uma da outra. Se transformarmos em verbo o substantivo
“tempo”, constataremos de imediato que não se pode separar
inteiramente a determinação temporal dos acontecimentos sociais
e a dos acontecimentos físicos. Com o desenvolvimento dos
instrumentos de medição do tempo fabricados pelo homem, a
determinação do tempo social ganhou autonomia, certamente, em
relação à do tempo físico. A relação entre as duas foi se tornando
indireta, mas nunca foi totalmente rompida, porquanto não pode
sê-lo. Durante muito tempo, foram as necessidades sociais que
motivaram a mensuração do tempo dos “corpos celestes”. É fácil
mostrar como o desenvolvimento desse segundo tipo de medida
foi e continua a ser dependente do desenvolvimento do primeiro
tipo, a despeito das influências recíprocas.
Norbert Elias. Sobre o tempo. Rio de Janeiro:
Zahar, 1998, p. 38-9 (com adaptações).$q$,$q$De acordo com o texto CG1A1-II, a interdependência entre as determinações social e física do tempo caracteriza-se como uma hierarquia em posições que se$q$,$q${"A": "mantêm antes e depois da invenção dos instrumentos de medição, já que são fatores sociais que impulsionam a determinação do tempo físico, e a determinação do tempo social depende ainda menos da do tempo físico ao ser mediada por esses instrumentos.", "B": "invertem conforme duas etapas distintas, já que, antes da invenção dos instrumentos de medição, a determinação do tempo social se subordinava à do tempo físico, mas, após a invenção desses instrumentos, é a determinação do tempo físico que passa a se subordinar à do tempo social.", "C": "invertem conforme duas etapas distintas, já que, antes da invenção dos instrumentos de medição, a determinação do tempo físico se subordinava à do tempo social, mas, após a invenção desses instrumentos, é a determinação do tempo social que passa a se subordinar à do tempo físico.", "D": "mantêm antes e depois da invenção dos instrumentos de medição, já que são os fatores físicos que impulsionam a determinação do tempo social, mas a determinação do tempo social depende menos da do tempo físico ao passar a ser mediada por esses instrumentos.", "E": "mantêm antes e depois da invenção dos instrumentos de medição, já que são fatores sociais que impulsionam a determinação do tempo físico, mas a determinação do tempo físico depende menos da do tempo social ao passar a ser mediada por esses instrumentos."}$q$::jsonb,'A',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo.$q$,'under_review',(select id from ed where discipline = $q$Língua Portuguesa$q$)),
('c59eb982-f47f-55eb-940c-ecdf11c35eab'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',10,$q$Língua Portuguesa$q$,$q$Texto CG1A1-II
A contínua ampliação das sociedades humanas no interior
do universo “físico”, alheio ao homem, contribuiu para estimular
um modo de falar que sugere que “sociedade” e “natureza”
ocupariam compartimentos separados, impressão esta que foi
reforçada pelo desenvolvimento divergente das ciências naturais
e das ciências sociais. Todavia, o problema do tempo coloca-se
em termos tais que não podemos esperar resolvê-lo, se
explorarmos suas dimensões física e social independentemente
uma da outra. Se transformarmos em verbo o substantivo
“tempo”, constataremos de imediato que não se pode separar
inteiramente a determinação temporal dos acontecimentos sociais
e a dos acontecimentos físicos. Com o desenvolvimento dos
instrumentos de medição do tempo fabricados pelo homem, a
determinação do tempo social ganhou autonomia, certamente, em
relação à do tempo físico. A relação entre as duas foi se tornando
indireta, mas nunca foi totalmente rompida, porquanto não pode
sê-lo. Durante muito tempo, foram as necessidades sociais que
motivaram a mensuração do tempo dos “corpos celestes”. É fácil
mostrar como o desenvolvimento desse segundo tipo de medida
foi e continua a ser dependente do desenvolvimento do primeiro
tipo, a despeito das influências recíprocas.
Norbert Elias. Sobre o tempo. Rio de Janeiro:
Zahar, 1998, p. 38-9 (com adaptações).$q$,$q$Considerando os sentidos do texto CG1A1-II, julgue os itens a seguir.
I De acordo com o texto, a impressão de que “sociedade” e “natureza” são compartimentos distintos decorre de divergências entre os postulados das ciências sociais e os das ciências naturais.
II No terceiro período, o autor emprega a primeira pessoa do plural para incluir o leitor em uma proposta de pensar o “tempo” como um processo em curso, em vez de um objeto imóvel.
III Entende-se da leitura do último período que “o primeiro tipo” de medida corresponde à mensuração do tempo físico e “o segundo tipo”, à mensuração do tempo social.
Assinale a opção correta.$q$,$q${"A": "Nenhum item está certo.", "B": "Apenas o item II está certo.", "C": "Apenas o item III está certo.", "D": "Apenas os itens I e II estão certos.", "E": "Todos os itens estão certos."}$q$::jsonb,'B',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo.$q$,'under_review',(select id from ed where discipline = $q$Língua Portuguesa$q$)),
('3d4da91c-ece0-5121-bebe-a9c34dd26515'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',11,$q$Língua Portuguesa$q$,$q$Texto CG1A1-II
A contínua ampliação das sociedades humanas no interior
do universo “físico”, alheio ao homem, contribuiu para estimular
um modo de falar que sugere que “sociedade” e “natureza”
ocupariam compartimentos separados, impressão esta que foi
reforçada pelo desenvolvimento divergente das ciências naturais
e das ciências sociais. Todavia, o problema do tempo coloca-se
em termos tais que não podemos esperar resolvê-lo, se
explorarmos suas dimensões física e social independentemente
uma da outra. Se transformarmos em verbo o substantivo
“tempo”, constataremos de imediato que não se pode separar
inteiramente a determinação temporal dos acontecimentos sociais
e a dos acontecimentos físicos. Com o desenvolvimento dos
instrumentos de medição do tempo fabricados pelo homem, a
determinação do tempo social ganhou autonomia, certamente, em
relação à do tempo físico. A relação entre as duas foi se tornando
indireta, mas nunca foi totalmente rompida, porquanto não pode
sê-lo. Durante muito tempo, foram as necessidades sociais que
motivaram a mensuração do tempo dos “corpos celestes”. É fácil
mostrar como o desenvolvimento desse segundo tipo de medida
foi e continua a ser dependente do desenvolvimento do primeiro
tipo, a despeito das influências recíprocas.
Norbert Elias. Sobre o tempo. Rio de Janeiro:
Zahar, 1998, p. 38-9 (com adaptações).$q$,$q$Assinale a opção em que é gramaticalmente correta a substituição de termo destacado do texto CG1A1-II.$q$,$q${"A": "“alheio” (primeiro período) por distante", "B": "“contribuiu” (primeiro período) por ajudou", "C": "“constataremos” (terceiro período) por perceberemos", "D": "“dependente” (último período) por subordinado", "E": "“transformarmos” (terceiro período) por transformássemos"}$q$::jsonb,'C',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo.$q$,'under_review',(select id from ed where discipline = $q$Língua Portuguesa$q$)),
('1153a6cd-22e4-554b-b4ef-267d3229fe0e'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',12,$q$Língua Portuguesa$q$,$q$Texto CG1A1-II
A contínua ampliação das sociedades humanas no interior
do universo “físico”, alheio ao homem, contribuiu para estimular
um modo de falar que sugere que “sociedade” e “natureza”
ocupariam compartimentos separados, impressão esta que foi
reforçada pelo desenvolvimento divergente das ciências naturais
e das ciências sociais. Todavia, o problema do tempo coloca-se
em termos tais que não podemos esperar resolvê-lo, se
explorarmos suas dimensões física e social independentemente
uma da outra. Se transformarmos em verbo o substantivo
“tempo”, constataremos de imediato que não se pode separar
inteiramente a determinação temporal dos acontecimentos sociais
e a dos acontecimentos físicos. Com o desenvolvimento dos
instrumentos de medição do tempo fabricados pelo homem, a
determinação do tempo social ganhou autonomia, certamente, em
relação à do tempo físico. A relação entre as duas foi se tornando
indireta, mas nunca foi totalmente rompida, porquanto não pode
sê-lo. Durante muito tempo, foram as necessidades sociais que
motivaram a mensuração do tempo dos “corpos celestes”. É fácil
mostrar como o desenvolvimento desse segundo tipo de medida
foi e continua a ser dependente do desenvolvimento do primeiro
tipo, a despeito das influências recíprocas.
Norbert Elias. Sobre o tempo. Rio de Janeiro:
Zahar, 1998, p. 38-9 (com adaptações).$q$,$q$Assinale a opção em que a proposta de reescrita apresentada para trecho destacado do texto CG1A1-II mantém a correção gramatical e as ideias nele veiculadas.$q$,$q${"A": "“ que não podemos esperar resolvê-lo” (segundo período): que não podemos o esperar resolver", "B": "“foi se tornando indireta” (quinto período): foi tornando-se indireta", "C": "“ foram as necessidades sociais que motivaram a mensuração” (sexto período): as necessidades sociais é que motivou a mensuração", "D": "“impressão esta que foi reforçada” (primeiro período): impressão na qual esta foi reforçada", "E": "“se explorarmos suas dimensões física e social (segundo período): se caso exploramos sua dimensão física e a social"}$q$::jsonb,'B',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo.$q$,'under_review',(select id from ed where discipline = $q$Língua Portuguesa$q$)),
('b00590b0-3023-53e5-af18-4a1a12460e9e'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',13,$q$Língua Portuguesa$q$,$q$Texto CG1A1-II
A contínua ampliação das sociedades humanas no interior
do universo “físico”, alheio ao homem, contribuiu para estimular
um modo de falar que sugere que “sociedade” e “natureza”
ocupariam compartimentos separados, impressão esta que foi
reforçada pelo desenvolvimento divergente das ciências naturais
e das ciências sociais. Todavia, o problema do tempo coloca-se
em termos tais que não podemos esperar resolvê-lo, se
explorarmos suas dimensões física e social independentemente
uma da outra. Se transformarmos em verbo o substantivo
“tempo”, constataremos de imediato que não se pode separar
inteiramente a determinação temporal dos acontecimentos sociais
e a dos acontecimentos físicos. Com o desenvolvimento dos
instrumentos de medição do tempo fabricados pelo homem, a
determinação do tempo social ganhou autonomia, certamente, em
relação à do tempo físico. A relação entre as duas foi se tornando
indireta, mas nunca foi totalmente rompida, porquanto não pode
sê-lo. Durante muito tempo, foram as necessidades sociais que
motivaram a mensuração do tempo dos “corpos celestes”. É fácil
mostrar como o desenvolvimento desse segundo tipo de medida
foi e continua a ser dependente do desenvolvimento do primeiro
tipo, a despeito das influências recíprocas.
Norbert Elias. Sobre o tempo. Rio de Janeiro:
Zahar, 1998, p. 38-9 (com adaptações).$q$,$q$No quinto período do texto CG1A1-II, o conector “porquanto” introduz segmento de sentido$q$,$q${"A": "concessivo.", "B": "conclusivo.", "C": "opositivo.", "D": "condicional.", "E": "explicativo."}$q$::jsonb,'E',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo.$q$,'under_review',(select id from ed where discipline = $q$Língua Portuguesa$q$)),
('42c967a8-fcf9-5ae2-aed7-5c259b4849af'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',14,$q$Língua Portuguesa$q$,$q$Texto CG1A1-II
A contínua ampliação das sociedades humanas no interior
do universo “físico”, alheio ao homem, contribuiu para estimular
um modo de falar que sugere que “sociedade” e “natureza”
ocupariam compartimentos separados, impressão esta que foi
reforçada pelo desenvolvimento divergente das ciências naturais
e das ciências sociais. Todavia, o problema do tempo coloca-se
em termos tais que não podemos esperar resolvê-lo, se
explorarmos suas dimensões física e social independentemente
uma da outra. Se transformarmos em verbo o substantivo
“tempo”, constataremos de imediato que não se pode separar
inteiramente a determinação temporal dos acontecimentos sociais
e a dos acontecimentos físicos. Com o desenvolvimento dos
instrumentos de medição do tempo fabricados pelo homem, a
determinação do tempo social ganhou autonomia, certamente, em
relação à do tempo físico. A relação entre as duas foi se tornando
indireta, mas nunca foi totalmente rompida, porquanto não pode
sê-lo. Durante muito tempo, foram as necessidades sociais que
motivaram a mensuração do tempo dos “corpos celestes”. É fácil
mostrar como o desenvolvimento desse segundo tipo de medida
foi e continua a ser dependente do desenvolvimento do primeiro
tipo, a despeito das influências recíprocas.
Norbert Elias. Sobre o tempo. Rio de Janeiro:
Zahar, 1998, p. 38-9 (com adaptações).$q$,$q$Acerca do emprego dos sinais de pontuação no texto CG1A1-II, julgue os itens a seguir.
I No primeiro período, as aspas são usadas para assinalar que o autor se refere a um conceito particular, pessoal, de universo, sociedade e natureza.
II O acréscimo de uma vírgula logo após “esta” (primeiro período) comprometeria a correção gramatical do texto.
III Estaria mantida a correção gramatical do último período caso fosse inserido um travessão imediatamente depois da forma verbal “foi” e outro imediatamente depois de “ser”.
Assinale a opção correta.$q$,$q${"A": "Nenhum item está certo.", "B": "Apenas os itens I e II estão certos.", "C": "Apenas os itens I e III estão certos.", "D": "Apenas os itens II e III estão certos.", "E": "Todos os itens estão certos."}$q$::jsonb,'D',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo.$q$,'under_review',(select id from ed where discipline = $q$Língua Portuguesa$q$)),
('3de3a913-b1dc-5aa7-9431-7c8ad3e3cca1'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',15,$q$Língua Portuguesa$q$,$q$Texto CG1A1-II
A contínua ampliação das sociedades humanas no interior
do universo “físico”, alheio ao homem, contribuiu para estimular
um modo de falar que sugere que “sociedade” e “natureza”
ocupariam compartimentos separados, impressão esta que foi
reforçada pelo desenvolvimento divergente das ciências naturais
e das ciências sociais. Todavia, o problema do tempo coloca-se
em termos tais que não podemos esperar resolvê-lo, se
explorarmos suas dimensões física e social independentemente
uma da outra. Se transformarmos em verbo o substantivo
“tempo”, constataremos de imediato que não se pode separar
inteiramente a determinação temporal dos acontecimentos sociais
e a dos acontecimentos físicos. Com o desenvolvimento dos
instrumentos de medição do tempo fabricados pelo homem, a
determinação do tempo social ganhou autonomia, certamente, em
relação à do tempo físico. A relação entre as duas foi se tornando
indireta, mas nunca foi totalmente rompida, porquanto não pode
sê-lo. Durante muito tempo, foram as necessidades sociais que
motivaram a mensuração do tempo dos “corpos celestes”. É fácil
mostrar como o desenvolvimento desse segundo tipo de medida
foi e continua a ser dependente do desenvolvimento do primeiro
tipo, a despeito das influências recíprocas.
Norbert Elias. Sobre o tempo. Rio de Janeiro:
Zahar, 1998, p. 38-9 (com adaptações).$q$,$q$Assinale a opção em que é apresentada proposta de reescrita gramaticalmente correta e coerente para o trecho “a despeito das influências recíprocas”, no último período do texto CG1A1-II.$q$,$q${"A": "não obstante as influências recíprocas", "B": "malgrado às influências recíprocas", "C": "independentes da reciprocidade das influências", "D": "ressalvado a reciprocidade das influências", "E": "embora hajam influências recíprocas"}$q$::jsonb,'A',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo.$q$,'under_review',(select id from ed where discipline = $q$Língua Portuguesa$q$)),
('690bf4e3-05c7-59ba-b7ae-b3bd48f0a510'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',16,$q$Raciocínio Lógico$q$,$q$Texto CG1A2-I: “Deus ajuda quem cedo madruga.”
Indicam-se, respectivamente, por, e os conjuntos
das pessoas para as quais são verdadeiras as afirmações “Deus
ajuda essa pessoa”, “essa pessoa cedo madruga” e a afirmação
presente em, sendo os referidos conjuntos supostamente não
vazios, e indica-se por o complementar de em.
$q$,$q$Assinale a opção em que é corretamente apresentada a relação determinada, no texto CG1A2-I, pela proposição sobre os conjuntos e.$q$,$q${"A": " ∩ ", "B": "⊂", "C": " ⊂", "D": "∪ ", "E": " ⊂ "}$q$::jsonb,'C',true,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Depende de figura, tabela, fórmula ou símbolo que a extração de texto pode ter perdido: conferir no caderno antes de liberar.$q$,'under_review',(select id from ed where discipline = $q$Raciocínio Lógico$q$)),
('0dedb09f-0761-50af-b3f4-7c71d2eb1611'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',17,$q$Raciocínio Lógico$q$,$q$Texto CG1A2-I: “Deus ajuda quem cedo madruga.”
Indicam-se, respectivamente, por, e os conjuntos
das pessoas para as quais são verdadeiras as afirmações “Deus
ajuda essa pessoa”, “essa pessoa cedo madruga” e a afirmação
presente em, sendo os referidos conjuntos supostamente não
vazios, e indica-se por o complementar de em.
$q$,$q$Considerando que, no texto CG1A2-I, João seja uma das pessoas que compõem o conjunto, assinale a opção em que a proposição apresentada pode ser falsa.$q$,$q${"A": "Se Deus não o ajuda, João não madruga cedo.", "B": "Se João cedo madruga, Deus o ajuda.", "C": "João cedo madruga, ou Deus não o ajuda.", "D": "Ou João cedo madruga, ou João não madruga cedo.", "E": "João não madruga cedo, ou Deus o ajuda."}$q$::jsonb,'C',true,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Depende de figura, tabela, fórmula ou símbolo que a extração de texto pode ter perdido: conferir no caderno antes de liberar.$q$,'under_review',(select id from ed where discipline = $q$Raciocínio Lógico$q$)),
('02c474ec-3d46-5ad2-a6c6-b31609b59746'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',18,$q$Raciocínio Lógico$q$,null,$q$Assinale a opção em que é expressa corretamente a negação da proposição “Ser uma pessoa boa já é o suficiente.”.$q$,$q${"A": "Não ser uma pessoa boa já não é o suficiente.", "B": "Não ser uma pessoa boa já é o suficiente.", "C": "Ser uma pessoa boa já não é o suficiente.", "D": "Não ser uma pessoa ruim já é o suficiente.", "E": "Ser uma pessoa ruim já é o suficiente."}$q$::jsonb,'C',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo.$q$,'under_review',(select id from ed where discipline = $q$Raciocínio Lógico$q$)),
('991a4b53-feaf-5276-a553-9c9dc0991e79'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',19,$q$Raciocínio Lógico$q$,null,$q$Considere que, na elaboração de uma prova de concurso, as opções correspondentes aos gabaritos oficiais das questões tenham sido escolhidas de modo independente umas das outras. Nessa hipótese, se, ao responder a questão X, o candidato escolher aleatoriamente a opção que será marcada no caderno de respostas, desconsiderada aquela que escolheu na questão anterior à questão X, e supondo-se que o candidato acerte a questão anterior à questão X, a probabilidade de que ele erre a questão X é$q$,$q${"A": "inferior a 50%.", "B": "superior ou igual a 50% e inferior a 65%.", "C": "superior ou igual a 65% e inferior a 70%.", "D": "superior ou igual a 70 % e inferior a 85%.", "E": "superior ou igual a 85%."}$q$::jsonb,'X',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Anulada pela banca: não usar para estudo.$q$,'under_review',(select id from ed where discipline = $q$Raciocínio Lógico$q$)),
('7f67547a-c4ed-5b50-9496-87c71874a418'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',20,$q$Raciocínio Lógico$q$,$q$Texto CG1A2-I: “Deus ajuda quem cedo madruga.”
Indicam-se, respectivamente, por, e os conjuntos
das pessoas para as quais são verdadeiras as afirmações “Deus
ajuda essa pessoa”, “essa pessoa cedo madruga” e a afirmação
presente em, sendo os referidos conjuntos supostamente não
vazios, e indica-se por o complementar de em.
$q$,$q$Ao investigar um possível crime de parcelamento irregular de terras, um agente de polícia identificou o seguinte padrão no comportamento do suspeito: este vendeu um lote por dia na primeira semana, três lotes por dia na segunda, cinco lotes por dia na terceira, seguindo esse mesmo padrão até o fim da quinta semana, quando então foi preso em flagrante. Nessa situação hipotética, supondo-se que tenham sido vendidos lotes todos os dias durante esse período, o total de lotes vendidos foi de$q$,$q${"A": "175.", "B": "25.", "C": "125.", "D": "63.", "E": "35."}$q$::jsonb,'A',true,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Depende de figura, tabela, fórmula ou símbolo que a extração de texto pode ter perdido: conferir no caderno antes de liberar.$q$,'under_review',(select id from ed where discipline = $q$Raciocínio Lógico$q$)),
('b67bf588-8d4a-5620-ac8a-f9e7df098d0c'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',21,$q$História e Geografia de Rondônia (complementar)$q$,null,$q$Internet: <pesquisanacionaldefensoria.com.br> (com adaptações). Tendo como referência o cartograma apresentado, que representa a distribuição da população por km nas comarcas do estado de Rondônia com estimativa para o ano de 2021, assinale a opção correta.$q$,$q${"A": "A predominância do setor agropecuário, principal atividade econômica do estado, tem atraído pouca mão de obra e impactado o crescimento populacional dos municípios rondonienses, que apresentam taxas próximas de zero crescimento.", "B": "Em geral, os municípios rondonienses se caracterizam por baixas densidades demográficas, não havendo no estado de Rondônia nenhum município com densidade acima de 2.000 habitantes por km.", "C": "A distribuição da população pelos municípios rondonienses é relativamente equilibrada, havendo uma metrópole, a capital estadual, que concentra cerca de 50% da população do estado de Rondônia.", "D": "O município mais populoso do estado de Rondônia é a capital, Porto Velho, seguida pelas cidades médias Guajará Mirim, Primavera de Rondônia, Cacoal e Parecis.", "E": "Grande parte da população de Rondônia é originária do estado e seus grupos mais expressivos, na população local, são os indígenas."}$q$::jsonb,'B',true,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Depende de figura, tabela, fórmula ou símbolo que a extração de texto pode ter perdido: conferir no caderno antes de liberar. Fora do Anexo III da PC-AC (conteúdo específico de Rondônia): Complementar, sem vínculo ao edital.$q$,'under_review',null),
('1279390f-94c5-55d7-a58b-13a072202fe0'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',22,$q$História e Geografia de Rondônia (complementar)$q$,null,$q$“O ato que viria a instituir a liberdade de navegação no Amazonas partiria do Poder Executivo, através de um Decreto de 7 de dezembro de 1866, que abria, aos navios mercantes, o Amazonas até a fronteira, mas também o Tocantins até Cametá, o Tapajós até Santarém, o Madeira até Borba, o Negro até Manaus e o São Francisco até Penedo.” Internet: <funag.gov.br> (com adaptações). A abertura da bacia Amazônica à navegação internacional data do século XIX e, até a atualidade, tem representado um modal de transporte essencial ao desenvolvimento regional. Considerando o fragmento de texto e as informações apresentadas anteriormente, assinale a opção correta em relação à abertura do rio Amazonas à navegação internacional.$q$,$q${"A": "Os Estados Unidos da América tinham interesse no controle da navegação na bacia amazônica, para defender os seus territórios na Guiana e no Panamá.", "B": "A abertura do rio Amazonas à navegação, em território brasileiro, de navios estrangeiros gerou um forte sentimento contrário ao Brasil nos países vizinhos, Bolívia, Equador, Colômbia e Venezuela, que proibiam esse tipo de navegação em seus territórios.", "C": "A enorme extensão territorial, o escasso povoamento e as dificuldades de controle do território eram vistos como ameaças de perda de domínio dos recursos da Amazônia diante de interesses estrangeiros.", "D": "Durante o século XIX a expansão das ferrovias e o interesse de investimento das empresas estrangeiras fizeram das ferrovias da Amazônia uma forte concorrente ao transporte fluvial.", "E": "Em relação à navegação na bacia amazônica, não havia um consenso entre os países da região, voltados mais ao oceano Pacífico do que ao Atlântico."}$q$::jsonb,'C',true,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Depende de figura, tabela, fórmula ou símbolo que a extração de texto pode ter perdido: conferir no caderno antes de liberar. Fora do Anexo III da PC-AC (conteúdo específico de Rondônia): Complementar, sem vínculo ao edital.$q$,'under_review',null),
('09d3a4d2-477d-5dce-b93a-fae7e4fd07c4'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',23,$q$História e Geografia de Rondônia (complementar)$q$,null,$q$Considerando que o estado de Rondônia apresenta em sua formação socioespacial diversos grupos étnicos e comunidades tradicionais, assinale a opção correta a respeito da submissão e resistência desses grupos.$q$,$q${"A": "A expansão da agropecuária em território rondoniense afastou os grupos indígenas isolados para outros estados da Amazônia, resultando em migração forçada e ausência, na atualidade, de grupos indígenas no estado de Rondônia.", "B": "A colonização de Rondônia ocorreu no século XX, o que indica a inexistência de populações tradicionais no estado.", "C": "O Vale do Guaporé é a região de Rondônia com maior presença de terras remanescentes de quilombos, como a Comunidade de Jesus, primeiro território reconhecido como quilombola no estado.", "D": "Os grupos indígenas rondonienses passaram por processos de aculturação e de miscigenação com os colonizadores, perdendo assim sua identidade cultural e étnica.", "E": "Os indígenas em Rondônia não impuseram resistência ao contato com o colonizador, o que facilitou a demarcação de terras indígenas."}$q$::jsonb,'C',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Fora do Anexo III da PC-AC (conteúdo específico de Rondônia): Complementar, sem vínculo ao edital.$q$,'under_review',null),
('8396127f-3c87-5d24-bcee-7461f79fb1d8'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',24,$q$História e Geografia de Rondônia (complementar)$q$,null,$q$Internet: <www.brasil-turismo.com> (com adaptações). A figura anterior retrata o traçado da ferrovia Madeira Mamoré, conforme o mapa da estrada de ferro Madeira-Mamoré, em 1937, parte do Mappa da Viação Ferrea dos E.U. do Brasil, Guia Levi. Considerando a figura e as informações apresentadas, assinale a opção correta.$q$,$q${"A": "A rota fluvial dos rios Madeira e Mamoré está mais próxima do oceano Atlântico, o que diminuiria os custos e facilitaria os processos de escoamento da produção boliviana e de importação de produtos para esse país sul-americano.", "B": "A grande produção mineral boliviana de prata, cobre e lítio necessitava ser exportada para os mercados europeu e norte- americano, o que, por se tratar de produtos com elevado peso de carga, seria mais adequado ao transporte ferroviário e fluvial.", "C": "A construção de outras duas ferrovias no território boliviano e as saídas para o Pacífico, através do Chile, tornaram a ferrovia Madeira Mamoré obsoleta e de alto custo, condenando-a ao abandono.", "D": "A ferrovia Madeira Mamoré, inaugurada em 1910, foi a primeira linha férrea construída no Brasil.", "E": "O Tratado de Ayacucho (1867) reconhecia a saída da Bolívia para o oceano Atlântico, através da ferrovia Madeira Mamoré, e a utilização de Porto Velho como aduana e porto binacional."}$q$::jsonb,'C',true,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Depende de figura, tabela, fórmula ou símbolo que a extração de texto pode ter perdido: conferir no caderno antes de liberar. Fora do Anexo III da PC-AC (conteúdo específico de Rondônia): Complementar, sem vínculo ao edital.$q$,'under_review',null),
('44a2add3-b107-5d2f-a934-d89b5c88ce64'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',25,$q$História e Geografia de Rondônia (complementar)$q$,null,$q$O rio Madeira constitui a principal bacia hidrográfica do estado de Rondônia e o rio Guaporé, com seus sete afluentes principais, foi, desde o período colonial, um eixo de ocupação do atual território rondoniense. Considerando as informações apresentadas, assinale a opção correta a respeito do mercantilismo e das políticas de colonização dos vales dos rios Madeira e Guaporé.$q$,$q${"A": "A ferrovia Madeira Mamoré foi projetada e construída para ser uma saída da Bolívia para o oceano Atlântico, após disputas da Bolívia com seus vizinhos, Peru e Chile, e após o litígio com o Brasil pelo território do Acre.", "B": "Durante o período conhecido como primeiro ciclo da borracha, houve a criação das duas primeiras cidades do atual estado de Rondônia, as cidades de Porto Velho e Ji-Paraná.", "C": "A definição das fronteiras entre Brasil e Bolívia ocorreu ainda no período imperial brasileiro (1888), com a incorporação dos territórios do Acre e do Guaporé (atual Rondônia) ao Brasil.", "D": "O ciclo da borracha, entre o século XIX e o início do século XX, ocasionou o surgimento de cidades e polos industriais no vale dos rios Madeira e Guaporé, bem como fluxos migratórios que intensificaram o povoamento do estado de Rondônia.", "E": "Após a independência do Brasil (1822) e da Bolívia (1825), os rios Madeira e Guaporé foram uma alternativa de baixo custo para o transporte hidroviário entre a Amazônia brasileira e a região do Beni, no país vizinho, rica em recursos minerais."}$q$::jsonb,'A',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Fora do Anexo III da PC-AC (conteúdo específico de Rondônia): Complementar, sem vínculo ao edital.$q$,'under_review',null),
('c7102c8c-5f35-53c3-b703-5ee5f4e5072c'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',26,$q$História e Geografia de Rondônia (complementar)$q$,null,$q$Internet: <sempog.portovelho.ro.gov.br> (com adaptações). O conjunto de cartogramas apresentado retrata a evolução político administrativa do município de Porto Velho e do estado de Rondônia, desde o período em que o estado era território federal (1976) até o início do século XXI (2002). Acerca da evolução político administrativa do estado de Rondônia, assinale a opção correta.$q$,$q${"A": "A rede urbana de Rondônia em grande parte deriva de núcleos de povoamento criados, nos séculos XIX e XX, a partir das missões militares coordenadas pelo Marechal Rondon.", "B": "O nome Rondônia foi dado em homenagem ao Marechal Rondon, a partir da criação do estado em 1956.", "C": "A transformação do território federal em estado, em conjunto com diversas políticas de ocupação, possibilitou, a partir da segunda metade do século XX, a criação de diversos novos municípios.", "D": "A construção da rodovia BR-364, popularmente chamada Cuiabá-Santarém, seguiu o traçado da expedição do Marechal Rondon e foi o eixo de criação de diversos municípios em Rondônia.", "E": "As terras férteis e a extensa rede hidrográfica permitiram a colonização agrícola de Rondônia e a criação de diversos municípios a partir do governo Juscelino Kubistchek (1956- 1960)."}$q$::jsonb,'C',true,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Depende de figura, tabela, fórmula ou símbolo que a extração de texto pode ter perdido: conferir no caderno antes de liberar. Fora do Anexo III da PC-AC (conteúdo específico de Rondônia): Complementar, sem vínculo ao edital.$q$,'under_review',null),
('1f074d9b-2d88-5cf6-a282-0e6ad41c2b0f'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',27,$q$História e Geografia de Rondônia (complementar)$q$,null,$q$Internet: <journals.openedition.org> (com adaptações). Considerando que os cartogramas anteriores representam as dinâmicas dos setores da agropecuária no território brasileiro, assinale a opção correta no que diz respeito especialmente ao estado de Rondônia, na Amazônia.$q$,$q${"A": "Nos dois períodos em análise verifica-se a expansão da produção de grãos em todas as regiões brasileiras, como a de soja e cana-de-açúcar em Rondônia.", "B": "A agricultura familiar tem sido reestruturada em Rondônia, contribuindo para a diversificação produtiva, o aumento da produção de commodities e a produção consorciada com a pecuária bovina.", "C": "O modelo de expansão da agropecuária, em Rondônia, ocorre a partir da agricultura familiar e da pequena propriedade rural.", "D": "Em Rondônia, a expansão dos setores produtivos da agropecuária tem intensificado a ocupação de áreas devolutas e vazios demográficos, cumprindo o papel de desenvolvimento regional e de resolução de conflitos no campo brasileiro.", "E": "No estado de Rondônia, o arco do desmatamento avança em paralelo à expansão da agropecuária e, nos demais estados da Amazônia, o arco do desmatamento avança especialmente em paralelo à expansão da pecuária bovina, que cria pastagens em áreas anteriormente de floresta."}$q$::jsonb,'E',true,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Depende de figura, tabela, fórmula ou símbolo que a extração de texto pode ter perdido: conferir no caderno antes de liberar. Fora do Anexo III da PC-AC (conteúdo específico de Rondônia): Complementar, sem vínculo ao edital.$q$,'under_review',null),
('f954a433-f4f4-5a0c-a9cb-169fdcd19c89'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',28,$q$História e Geografia de Rondônia (complementar)$q$,null,$q$Considerando que o processo de ocupação da Amazônia por populações de fora do território ocorre em diversos movimentos a partir do período colonial, assinale a opção correta em relação aos processos de exploração, conquista e colonização da Amazônia.$q$,$q${"A": "Na segunda metade do século XX, a ocupação do território da Amazônia ocorreu a partir da implantação de rodovias, em especial a Transamazônica, que criou frentes de ocupação do território, apesar de não ter sido concluída em seu projeto original.", "B": "A colonização da Amazônia, em especial no século XX, incorporou a noção de espaço transnacional, reconhecendo que outros países detêm territórios na região e reconhecendo também a necessidade de cooperação internacional com países de outros continentes.", "C": "A ocupação do território a partir de rodovias dá-se em paralelo à concessão de grandes áreas para exploração agropecuária e expansão da indústria sob comando de empresas transnacionais.", "D": "A colonização da Amazônia inicia-se no século XVIII sob o lema “integrar para não entregar”, criado pelo Primeiro Ministro de Portugal, o Marquês de Pombal, que temia a ocupação espanhola da região.", "E": "As rodovias Transamazônica e Cuiabá-Santarém integraram uma rede de cidades ribeirinhas, intensificando o processo de colonização da região a partir do início do século XX."}$q$::jsonb,'A',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Fora do Anexo III da PC-AC (conteúdo específico de Rondônia): Complementar, sem vínculo ao edital.$q$,'under_review',null),
('c5837197-b5bb-5170-90ae-c9709b792fbd'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',29,$q$História e Geografia de Rondônia (complementar)$q$,null,$q$No que se refere aos ciclos da borracha, na Amazônia, assinale a opção correta.$q$,$q${"A": "Os ciclos da borracha na Amazônia atraíram migrantes de diversos países para o Brasil, com destaque para os japoneses, bolivianos e peruanos.", "B": "A exploração da borracha na Amazônia, durante os séculos XIX e XX, foi um projeto geopolítico nacional criado pela União para grupos privados nacionais.", "C": "O modelo de implantação dos seringais respeitou as terras indígenas previamente demarcadas, evitando assim o choque civilizatório entre o seringueiro e as tribos indígenas.", "D": "Os trabalhadores dos seringais eram submetidos a regimes de trabalho extenuantes e à intensa exploração de sua força de trabalho.", "E": "A popularização da borracha galvanizada ocorreu a partir do século XVIII, mediante a Revolução Industrial na Inglaterra, que utilizou essa matéria prima em diversos produtos."}$q$::jsonb,'D',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Fora do Anexo III da PC-AC (conteúdo específico de Rondônia): Complementar, sem vínculo ao edital.$q$,'under_review',null),
('388a3ff9-6798-5cae-adc3-79e5ebdc6648'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',30,$q$História e Geografia de Rondônia (complementar)$q$,null,$q$Nos últimos anos, os evangélicos pentecostais e neopentecostais têm crescido, em número de fiéis, no Brasil, especialmente nos estados amazônicos. Internet: <revistasenso.com.br> (com adaptações). Considerando as informações apresentadas, assinale a opção correta.$q$,$q${"A": "Nos estados da Amazônia ocidental, como Acre, Amazonas, Rondônia e Roraima, há forte difusão das igrejas neopentecostais em comunidades indígenas, o que representa uma ameaça à cultura tradicional desses povos.", "B": "A influência neopentecostal é maior nas cidades pequenas do interior da Amazônia, em razão da capilaridade de redes missionárias e templos, do que nas capitais e cidades médias, onde o catolicismo é um entrave a esse avanço.", "C": "A igreja metodista neopentecostal é a de maior número de fieis, pois foi a primeira denominação a realizar evangelização no interior da Amazônia.", "D": "Na colonização, a Amazônia sofreu o processo de aculturação, a partir da entrada da Igreja Católica Apostólica Romana; já as igrejas protestantes iniciaram sua evangelização a partir da segunda metade do século XX, acompanhando as frentes pioneiras de ocupação do território da Amazônia.", "E": "São consideradas igrejas protestantes tradicionais as denominações Assembleia de Deus, Igreja Universal do Reino de Deus, Igreja Deus é Amor e Igreja Quadrangular, presentes em todos os estados da Amazônia."}$q$::jsonb,'A',true,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_CG1_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Depende de figura, tabela, fórmula ou símbolo que a extração de texto pode ter perdido: conferir no caderno antes de liberar. Fora do Anexo III da PC-AC (conteúdo específico de Rondônia): Complementar, sem vínculo ao edital.$q$,'under_review',null),
('575f3502-eb51-50ae-970d-1ee04bab92f1'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',31,$q$Estatística$q$,null,$q$Conforme a figura precedente, que mostra os valores da variável  obtidos em uma amostra de tamanho 7, tem-se que a moda de é igual a$q$,$q${"A": "0.", "B": "1.", "C": "1,5.", "D": "3.", "E": "2."}$q$::jsonb,'B',true,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_001_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_001_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Depende de figura, tabela, fórmula ou símbolo que a extração de texto pode ter perdido: conferir no caderno antes de liberar.$q$,'under_review',(select id from ed where discipline = $q$Estatística$q$)),
('456d00e1-f359-5084-bc6d-29d93d451488'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',32,$q$Estatística$q$,null,$q$Para a estimação de uma proporção por meio de amostragem aleatória simples (com reposição) de tamanho 100, considere que o estimador dessa proporção seja  ̂, em que representa uma soma de valores 1 (sucessos) ou 0 (fracassos). Se a estimativa da variância de ̂ for igual a 0,0025, então ̂ será igual a$q$,$q${"A": "0,95.", "B": "0,05.", "C": "0,25.", "D": "0,50.", "E": "0,75."}$q$::jsonb,'D',true,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_001_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_001_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Depende de figura, tabela, fórmula ou símbolo que a extração de texto pode ter perdido: conferir no caderno antes de liberar.$q$,'under_review',(select id from ed where discipline = $q$Estatística$q$)),
('936b82ca-9a6e-53de-a4e6-479bb0a40ffe'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',34,$q$Estatística$q$,null,$q$Um andarilho pode chegar a determinado destino (C) partindo de uma origem A ou B. A probabilidade de ele chegar em C a partir de A é representada pela probabilidade condicional |0,3, enquanto a probabilidade de ele chegar em C a partir de B é representada pela probabilidade condicional |0,2. Considerando-se a situação hipotética apresentada, e ainda que 0,5, é correto afirmar que é igual a$q$,$q${"A": "0,25.", "B": "0,30.", "C": "1,00.", "D": "0,50.", "E": "0,75."}$q$::jsonb,'A',true,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_001_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_001_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Depende de figura, tabela, fórmula ou símbolo que a extração de texto pode ter perdido: conferir no caderno antes de liberar.$q$,'under_review',(select id from ed where discipline = $q$Estatística$q$)),
('a71b177d-45a6-5a0b-9185-9bf89c3a239b'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',35,$q$Estatística$q$,null,$q$Caso uma amostra aleatória simples (com reposição) de tamanho 400 seja retirada de uma população com média desconhecida e desvio padrão 6, então o erro padrão da média amostral será igual a$q$,$q${"A": "6.", "B": "0,3.", "C": "1,8.", "D": "1.", "E": "0,9."}$q$::jsonb,'B',true,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_001_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_001_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Depende de figura, tabela, fórmula ou símbolo que a extração de texto pode ter perdido: conferir no caderno antes de liberar.$q$,'under_review',(select id from ed where discipline = $q$Estatística$q$)),
('62512d45-8d71-55c3-8089-631d62499bf5'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',36,$q$Noções de Informática$q$,null,$q$O dispositivo utilizado para se criar uma DMZ (zona desmilitarizada) e para se oferecer mais segurança ao ambiente de rede é chamado de$q$,$q${"A": "firewall.", "B": "antivírus.", "C": "arpanet.", "D": ".mil.", "E": "servidor."}$q$::jsonb,'A',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_001_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_001_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo.$q$,'under_review',(select id from ed where discipline = $q$Noções de Informática$q$)),
('27ded4ac-6275-5cc2-86f2-942d2ba6c80d'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',37,$q$Noções de Informática$q$,null,$q$Um tipo de malware que, ao infectar um computador, pode tanto criptografar dados de arquivos individuais quanto corromper algumas funções básicas do computador, realizando uma extorsão cuja recuperação é feita mediante algum tipo de resgate, é o$q$,$q${"A": "backdoor.", "B": "rootkit.", "C": "screenlogger.", "D": "ransomware.", "E": "spyware."}$q$::jsonb,'D',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_001_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_001_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo.$q$,'under_review',(select id from ed where discipline = $q$Noções de Informática$q$)),
('3bbe2b5c-d4ec-5374-80d1-5edd131731bb'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',38,$q$Noções de Informática$q$,null,$q$No Explorador de Arquivos do Windows, a opção que permite disponibilizar um arquivo na nuvem para um usuário, seja por meio do seu endereço de email ou envio do link de acesso ao arquivo, é$q$,$q${"A": "Exibir online.", "B": "Compartilhar.", "C": "Conceder acesso a.", "D": "Abrir com.", "E": "Enviar para."}$q$::jsonb,'B',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_001_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_001_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo.$q$,'under_review',(select id from ed where discipline = $q$Noções de Informática$q$)),
('07903806-84be-5a56-9fff-91786ccd1070'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',39,$q$Noções de Informática$q$,null,$q$O backup que se faz toda vez em que arquivos são alterados, copiando-se apenas os arquivos que foram alterados desde o último backup, seja ele incremental ou completo, chama-se de$q$,$q${"A": "incremental.", "B": "diferencial.", "C": "compactado.", "D": "completo.", "E": "espelhado."}$q$::jsonb,'X',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_001_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_001_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Anulada pela banca: não usar para estudo.$q$,'under_review',(select id from ed where discipline = $q$Noções de Informática$q$)),
('c3c879a9-3d94-55ae-8a9a-a76bbc48f2f2'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',40,$q$Noções de Informática$q$,null,$q$No MS Word, a orientação da página é um recurso de configuração de página adequado para permitir alternância entre os modos$q$,$q${"A": "recuo e espaçamento.", "B": "cabeçalho e rodapé.", "C": "A4 e carta.", "D": "linha e coluna.", "E": "retrato e paisagem."}$q$::jsonb,'E',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_001_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_001_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo.$q$,'under_review',(select id from ed where discipline = $q$Noções de Informática$q$)),
('3e748495-2f62-52e6-acb2-15d3aae0acc3'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',41,$q$Noções de Informática$q$,null,$q$Ao se revisar um texto no MS Word, é possível realizar alterações no texto e na formatação do documento de modo que tais mudanças fiquem visíveis para fins de rastreamento. Tal recurso chama-se$q$,$q${"A": "Salvar como.", "B": "Marcação Simples.", "C": "Mostrar Comentários.", "D": "Ortografia e Gramática.", "E": "Comparar."}$q$::jsonb,'B',true,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_001_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_001_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Depende de figura, tabela, fórmula ou símbolo que a extração de texto pode ter perdido: conferir no caderno antes de liberar.$q$,'under_review',(select id from ed where discipline = $q$Noções de Informática$q$)),
('2b320f36-e0e4-5f5c-820a-0bc3d1f1a1a0'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',42,$q$Noções de Informática$q$,null,$q$No MS Word, o botão indica o comando destinado a$q$,$q${"A": "alterar espaçamento de linha e parágrafo.", "B": "adicionar uma tabela.", "C": "ajustar layout de colunas.", "D": "definir margens personalizadas.", "E": "adicionar ou remover bordas."}$q$::jsonb,'E',true,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_001_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_001_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Depende de figura, tabela, fórmula ou símbolo que a extração de texto pode ter perdido: conferir no caderno antes de liberar.$q$,'under_review',(select id from ed where discipline = $q$Noções de Informática$q$)),
('8451dca9-0490-5b6c-acea-e6ebaf86e24d'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',43,$q$Noções de Informática$q$,null,$q$No MS Word, o botão da barra de ferramentas permite o uso do recurso$q$,$q${"A": "Sublinhado.", "B": "Cor da Fonte.", "C": "Efeitos de Texto e Tipografia.", "D": "Limpar Toda Formatação.", "E": "Cor do Realce do Texto."}$q$::jsonb,'E',true,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_001_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_001_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Depende de figura, tabela, fórmula ou símbolo que a extração de texto pode ter perdido: conferir no caderno antes de liberar.$q$,'under_review',(select id from ed where discipline = $q$Noções de Informática$q$)),
('30b32f94-19c6-5cb1-91eb-bb0bc3b7b12e'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',44,$q$Noções de Informática$q$,null,$q$No MS Windows, o comando utilizado para se ausentar de uma sessão, de modo a bloquear a estação de trabalho contra acesso indevido, mantendo-se o computador ligado e os programas em uso ativos, é o$q$,$q${"A": "c + g + m.", "B": "c + b + k e Trocar Usuário.", "C": "c + b + k e Gerenciador de Tarefas.", "D": "c + b + k e Bloquear.", "E": "c + b + k e Sair."}$q$::jsonb,'X',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_001_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_001_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo. Anulada pela banca: não usar para estudo.$q$,'under_review',(select id from ed where discipline = $q$Noções de Informática$q$)),
('dfe5e3c0-a856-5d27-b491-eb326b8e19bd'::uuid,'CEBRASPE',$q$Polícia Civil de Rondônia (PC-RO) — Edital 2022$q$,$q$Agente de Polícia$q$,2022,'2022-10-09','Tipo 1',45,$q$Noções de Informática$q$,null,$q$No MS Windows, uma das opções para se fazer o backup apenas das pastas e arquivos selecionados pelo usuário, indicando-se a periodicidade e o período de disponibilidade do backup, é chamada de$q$,$q${"A": "Fazer o backup de arquivos no OneDrive.", "B": "Fazer backup usando Histórico de arquivos.", "C": "Fazer backup agora.", "D": "Fazer backup em uma unidade diferente.", "E": "Restaurar arquivos de um backup atual."}$q$::jsonb,'B',false,false,'RO','Polícia Civil',$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_001_01.PDF$q$,$q$https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_001_01.PDF$q$,$q$Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo.$q$,'under_review',(select id from ed where discipline = $q$Noções de Informática$q$))
on conflict do nothing;
