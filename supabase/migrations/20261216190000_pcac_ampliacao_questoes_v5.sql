-- PC-AC 2026 (IDECAN) - Ampliação 'v5': 14 questões autorais de treino por conteúdo do edital (Oficial Investigador).
-- Enunciados originais, no estilo da banca e dos assuntos recorrentes nas provas de Polícia Civil (nenhum texto de prova copiado).
-- Vinculadas ao edital via syllabus_topics; subtópico e 'tested_topic' = conteúdo do painel. Idempotente: não reinsere a mesma chave.
begin;

with edition as (
  select e.id as edition_id, e.source_id
  from public.syllabus_editions e
  where e.contest_name = 'Polícia Civil do Acre' and e.role_name = 'Oficial Investigador de Polícia' and e.contest_year = 2026
  limit 1
),
q(external_item_key, discipline, subtopic, question_text, official_answer, explanation, legal_basis, difficulty, tested_topic) as (values
  ('pcac26-ampl-v5-001', $s$Noções de Direito Administrativo$s$, $s$Provimento, posse e exercício (Lei 8.112/1990)$s$, $q$Conteúdo de apoio: Art. 8º da Lei 8.112/1990: são formas de provimento de cargo público: nomeação, promoção, readaptação, reversão, aproveitamento, reintegração e recondução.

Segundo a Lei 8.112/1990, é forma de provimento de cargo público
A) a exoneração.
B) a aposentadoria.
C) a vacância.
D) a reintegração.
E) a demissão.$q$, 'D', $e$Gabarito: D. Reintegração está no art. 8º. Exoneração, demissão e aposentadoria são formas de vacância.

Macete: Provimento = entrada/retorno; vacância = saída.$e$, $j$[{"title": "Lei nº 8.112/1990 (Regime Jurídico dos Servidores Públicos Civis da União), texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm"}]$j$::jsonb, 'fácil', $t$Provimento, posse e exercício (Lei 8.112/1990)$t$),
  ('pcac26-ampl-v5-002', $s$Noções de Direito Administrativo$s$, $s$Provimento, posse e exercício (Lei 8.112/1990)$s$, $q$Conteúdo de apoio: Art. 13 da Lei 8.112/1990: a posse ocorre com a assinatura do respectivo termo. O prazo para a posse é de trinta dias contados da publicação do ato de provimento.

Pela Lei 8.112/1990, a posse deve ocorrer no prazo de
A) noventa dias, contados do edital.
B) dez dias, contados do exercício.
C) quinze dias, contados da nomeação.
D) sessenta dias, contados da aprovação.
E) trinta dias, contados da publicação do ato de provimento.$q$, 'E', $e$Gabarito: E. Art. 13: posse em 30 dias da publicação do ato de provimento.

Macete: Posse: 30 dias. Exercício: 15 dias.$e$, $j$[{"title": "Lei nº 8.112/1990 (Regime Jurídico dos Servidores Públicos Civis da União), texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm"}]$j$::jsonb, 'média', $t$Provimento, posse e exercício (Lei 8.112/1990)$t$),
  ('pcac26-ampl-v5-003', $s$Noções de Direito Administrativo$s$, $s$Provimento, posse e exercício (Lei 8.112/1990)$s$, $q$Conteúdo de apoio: Art. 15 da Lei 8.112/1990: exercício é o efetivo desempenho das atribuições do cargo. O prazo para o servidor entrar em exercício é de quinze dias contados da data da posse.

O prazo para o servidor entrar em exercício, na Lei 8.112/1990, é de
A) trinta dias, contados da posse.
B) cinco dias, contados da nomeação.
C) sessenta dias, contados da posse.
D) quinze dias, contados da posse.
E) vinte dias, contados da publicação.$q$, 'D', $e$Gabarito: D. Art. 15: 15 dias contados da posse.

Macete: Posse 30 / exercício 15.$e$, $j$[{"title": "Lei nº 8.112/1990 (Regime Jurídico dos Servidores Públicos Civis da União), texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm"}]$j$::jsonb, 'média', $t$Provimento, posse e exercício (Lei 8.112/1990)$t$),
  ('pcac26-ampl-v5-004', $s$Noções de Direito Administrativo$s$, $s$Provimento, posse e exercício (Lei 8.112/1990)$s$, $q$Conteúdo de apoio: Art. 5º da Lei 8.112/1990: são requisitos básicos para investidura em cargo público a nacionalidade brasileira, o gozo dos direitos políticos, a quitação com as obrigações militares e eleitorais, o nível de escolaridade exigido para o exercício do cargo, a idade mínima de dezoito anos e a aptidão física e mental.

Constitui requisito básico para investidura em cargo público, segundo a Lei 8.112/1990,
A) a residência no local do cargo.
B) a idade máxima de trinta e cinco anos.
C) a experiência anterior de dois anos.
D) a idade mínima de dezoito anos.
E) a filiação partidária.$q$, 'D', $e$Gabarito: D. Idade mínima de 18 anos está no art. 5º. Idade máxima só se a lei específica do cargo exigir.

Macete: Requisitos básicos: nacionalidade, direitos políticos, militar/eleitoral, escolaridade, 18 anos, aptidão.$e$, $j$[{"title": "Lei nº 8.112/1990 (Regime Jurídico dos Servidores Públicos Civis da União), texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm"}]$j$::jsonb, 'difícil', $t$Provimento, posse e exercício (Lei 8.112/1990)$t$),
  ('pcac26-ampl-v5-005', $s$Noções de Direito Administrativo$s$, $s$Provimento, posse e exercício (Lei 8.112/1990)$s$, $q$Conteúdo de apoio: Art. 9º da Lei 8.112/1990: a nomeação far-se-á em caráter efetivo, quando se tratar de cargo isolado de provimento efetivo ou de carreira, ou em comissão, inclusive na condição de interino, para cargos de confiança vagos.

A nomeação para cargo de confiança vago far-se-á
A) por reversão.
B) em caráter efetivo.
C) por promoção.
D) em comissão.
E) por readaptação.$q$, 'D', $e$Gabarito: D. Cargos de confiança são providos em comissão (art. 9º, II).

Macete: Efetivo = concurso; comissão = confiança.$e$, $j$[{"title": "Lei nº 8.112/1990 (Regime Jurídico dos Servidores Públicos Civis da União), texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm"}]$j$::jsonb, 'fácil', $t$Provimento, posse e exercício (Lei 8.112/1990)$t$),
  ('pcac26-ampl-v5-006', $s$Noções de Direito Administrativo$s$, $s$Regime disciplinar (Lei 8.112/1990)$s$, $q$Conteúdo de apoio: Art. 127 da Lei 8.112/1990: são penalidades disciplinares: advertência; suspensão; demissão; cassação de aposentadoria ou disponibilidade; destituição de cargo em comissão; destituição de função comissionada.

Entre as penalidades disciplinares previstas na Lei 8.112/1990 NÃO se inclui
A) a demissão.
B) a destituição de cargo em comissão.
C) a multa.
D) a suspensão.
E) a advertência.$q$, 'C', $e$Gabarito: C. A multa não consta do rol do art. 127.

Macete: Rol: advertência, suspensão, demissão, cassação, destituição de cargo ou função.$e$, $j$[{"title": "Lei nº 8.112/1990 (Regime Jurídico dos Servidores Públicos Civis da União), texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm"}]$j$::jsonb, 'média', $t$Regime disciplinar (Lei 8.112/1990)$t$),
  ('pcac26-ampl-v5-007', $s$Noções de Direito Administrativo$s$, $s$Regime disciplinar (Lei 8.112/1990)$s$, $q$Conteúdo de apoio: Art. 132 da Lei 8.112/1990: a demissão será aplicada nos seguintes casos, entre outros: crime contra a administração pública; abandono de cargo; inassiduidade habitual; improbidade administrativa; corrupção; acumulação ilegal de cargos.

De acordo com a Lei 8.112/1990, aplica-se a pena de demissão em caso de
A) atraso eventual ao serviço.
B) manifestação de apreço no recinto da repartição.
C) crime contra a administração pública.
D) ausência breve do serviço com autorização.
E) recusa de cumprir ordem manifestamente ilegal.$q$, 'C', $e$Gabarito: C. Crime contra a administração pública é causa de demissão (art. 132, I). Recusar ordem manifestamente ilegal é dever (art. 116).

Macete: Demissão: crime contra a adm., abandono, inassiduidade habitual, improbidade, corrupção, acumulação ilegal...$e$, $j$[{"title": "Lei nº 8.112/1990 (Regime Jurídico dos Servidores Públicos Civis da União), texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm"}]$j$::jsonb, 'média', $t$Regime disciplinar (Lei 8.112/1990)$t$),
  ('pcac26-ampl-v5-008', $s$Noções de Direito Administrativo$s$, $s$Regime disciplinar (Lei 8.112/1990)$s$, $q$Conteúdo de apoio: Art. 142 da Lei 8.112/1990: a ação disciplinar prescreverá em cinco anos quanto às infrações puníveis com demissão, cassação de aposentadoria ou disponibilidade e destituição de cargo em comissão; em dois anos, quanto à suspensão; em cento e oitenta dias, quanto à advertência.

Segundo a Lei 8.112/1990, a ação disciplinar relativa a infração punível com suspensão prescreve em
A) cento e oitenta dias.
B) um ano.
C) dois anos.
D) três anos.
E) cinco anos.$q$, 'C', $e$Gabarito: C. Art. 142, II: 2 anos para a suspensão.

Macete: Prescrição: 5 anos (demissão e afins), 2 anos (suspensão), 180 dias (advertência).$e$, $j$[{"title": "Lei nº 8.112/1990 (Regime Jurídico dos Servidores Públicos Civis da União), texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm"}]$j$::jsonb, 'difícil', $t$Regime disciplinar (Lei 8.112/1990)$t$),
  ('pcac26-ampl-v5-009', $s$Noções de Direito Administrativo$s$, $s$Regime disciplinar (Lei 8.112/1990)$s$, $q$Conteúdo de apoio: Art. 142 da Lei 8.112/1990: a ação disciplinar prescreverá em cinco anos (demissão, cassação, destituição de cargo em comissão), em dois anos (suspensão) e em cento e oitenta dias (advertência).

O prazo de prescrição da ação disciplinar para infrações puníveis com advertência é de
A) um ano.
B) trinta dias.
C) dois anos.
D) cento e oitenta dias.
E) cinco anos.$q$, 'D', $e$Gabarito: D. Art. 142, III: 180 dias.

Macete: Advertência = 180 dias.$e$, $j$[{"title": "Lei nº 8.112/1990 (Regime Jurídico dos Servidores Públicos Civis da União), texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm"}]$j$::jsonb, 'fácil', $t$Regime disciplinar (Lei 8.112/1990)$t$),
  ('pcac26-ampl-v5-010', $s$Noções de Direito Administrativo$s$, $s$Regime disciplinar (Lei 8.112/1990)$s$, $q$Conteúdo de apoio: Art. 143 da Lei 8.112/1990: a autoridade que tiver ciência de irregularidade no serviço público é obrigada a promover a sua apuração imediata, mediante sindicância ou processo administrativo disciplinar, assegurada ao acusado ampla defesa.

Ao ter ciência de irregularidade no serviço público, a autoridade é obrigada a
A) promover sua apuração imediata, assegurada ampla defesa ao acusado.
B) aplicar demissão sem apuração.
C) arquivar o caso se o acusado pedir.
D) aguardar denúncia formal do Ministério Público.
E) aguardar a prescrição.$q$, 'A', $e$Gabarito: A. Art. 143: apuração imediata por sindicância ou processo disciplinar, com ampla defesa.

Macete: Irregularidade conhecida = dever de apurar, com defesa.$e$, $j$[{"title": "Lei nº 8.112/1990 (Regime Jurídico dos Servidores Públicos Civis da União), texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm"}]$j$::jsonb, 'média', $t$Regime disciplinar (Lei 8.112/1990)$t$),
  ('pcac26-ampl-v5-011', $s$Noções de Direito Administrativo$s$, $s$Regime disciplinar (Lei 8.112/1990)$s$, $q$Conteúdo de apoio: Art. 152 da Lei 8.112/1990: o prazo para a conclusão do processo disciplinar não excederá sessenta dias, contados da data de publicação do ato que constituir a comissão, admitida a sua prorrogação por igual prazo, quando as circunstâncias o exigirem.

O prazo para conclusão do processo disciplinar, na Lei 8.112/1990, é de sessenta dias, contados da publicação do ato que constituir a comissão, podendo ser prorrogado
A) por noventa dias.
B) por igual prazo, quando as circunstâncias o exigirem.
C) por cento e oitenta dias.
D) por tempo indeterminado.
E) por trinta dias, uma única vez.$q$, 'B', $e$Gabarito: B. Art. 152: 60 dias prorrogáveis por igual prazo.

Macete: PAD: 60 + 60.$e$, $j$[{"title": "Lei nº 8.112/1990 (Regime Jurídico dos Servidores Públicos Civis da União), texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm"}]$j$::jsonb, 'média', $t$Regime disciplinar (Lei 8.112/1990)$t$),
  ('pcac26-ampl-v5-012', $s$Noções de Direito Administrativo$s$, $s$Regime disciplinar (Lei 8.112/1990)$s$, $q$Conteúdo de apoio: Art. 145 da Lei 8.112/1990: da sindicância poderá resultar arquivamento do processo, aplicação de penalidade de advertência ou suspensão de até trinta dias, ou instauração de processo disciplinar. O prazo para conclusão da sindicância não excederá trinta dias, podendo ser prorrogado por igual período.

Da sindicância pode resultar, segundo a Lei 8.112/1990,
A) suspensão de noventa dias.
B) destituição de cargo em comissão.
C) demissão do servidor.
D) cassação de aposentadoria.
E) arquivamento, advertência ou suspensão de até trinta dias, ou instauração de processo disciplinar.$q$, 'E', $e$Gabarito: E. Art. 145: arquivamento, advertência, suspensão até 30 dias ou instauração de PAD.

Macete: Sindicância: penas leves (até 30 dias); penas graves só por PAD.$e$, $j$[{"title": "Lei nº 8.112/1990 (Regime Jurídico dos Servidores Públicos Civis da União), texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm"}]$j$::jsonb, 'difícil', $t$Regime disciplinar (Lei 8.112/1990)$t$),
  ('pcac26-ampl-v5-013', $s$Noções de Direito Administrativo$s$, $s$Regime disciplinar (Lei 8.112/1990)$s$, $q$Conteúdo de apoio: Art. 116 da Lei 8.112/1990 (deveres do servidor): exercer com zelo e dedicação as atribuições do cargo; ser leal às instituições; observar as normas legais e regulamentares; cumprir as ordens superiores, exceto quando manifestamente ilegais; levar ao conhecimento da autoridade superior as irregularidades de que tiver ciência; zelar pela economia do material e conservação do patrimônio público; guardar sigilo sobre assunto da repartição; ser assíduo e pontual; tratar com urbanidade as pessoas.

Constitui dever do servidor, segundo a Lei 8.112/1990, cumprir as ordens superiores, exceto quando
A) dirigidas a vários servidores.
B) emitidas fora do expediente.
C) relativas a horário.
D) dadas por escrito.
E) manifestamente ilegais.$q$, 'E', $e$Gabarito: E. Art. 116, IV: cumprir ordens, salvo as manifestamente ilegais.

Macete: Ordem manifestamente ilegal não se cumpre.$e$, $j$[{"title": "Lei nº 8.112/1990 (Regime Jurídico dos Servidores Públicos Civis da União), texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm"}]$j$::jsonb, 'fácil', $t$Regime disciplinar (Lei 8.112/1990)$t$),
  ('pcac26-ampl-v5-014', $s$Noções de Direito Administrativo$s$, $s$Regime disciplinar (Lei 8.112/1990)$s$, $q$Conteúdo de apoio: Art. 117 da Lei 8.112/1990 (proibições ao servidor): I - ausentar-se do serviço durante o expediente, sem prévia autorização do chefe imediato; II - retirar, sem prévia anuência da autoridade competente, qualquer documento ou objeto da repartição; III - recusar fé a documentos públicos; IV - opor resistência injustificada ao andamento de documento, processo ou execução de serviço; V - promover manifestação de apreço ou desapreço no recinto da repartição.

É proibido ao servidor, nos termos do art. 117 da Lei 8.112/1990,
A) zelar pelo patrimônio público.
B) tratar as pessoas com urbanidade.
C) ausentar-se do serviço durante o expediente sem prévia autorização do chefe imediato.
D) cumprir ordens superiores legais.
E) ser assíduo e pontual.$q$, 'C', $e$Gabarito: C. Ausentar-se sem autorização é proibição (art. 117, I). As demais são deveres do art. 116.

Macete: Art. 116 = deveres; art. 117 = proibições.$e$, $j$[{"title": "Lei nº 8.112/1990 (Regime Jurídico dos Servidores Públicos Civis da União), texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm"}]$j$::jsonb, 'média', $t$Regime disciplinar (Lei 8.112/1990)$t$)
)
insert into public.curated_question_catalog
  (source_id, syllabus_topic_id, external_item_key, contest_name, contest_year, career_name, exam_board, subject, subtopic, question_text, official_answer, explanation, legal_basis, difficulty, content_status, is_original, law_version_checked_at, tested_topic)
select ed.source_id,
       (select t.id from public.syllabus_topics t where t.edition_id = ed.edition_id and (t.discipline = q.discipline or t.discipline like q.discipline || ' (%') order by t.topic_order limit 1),
       q.external_item_key, 'Polícia Civil do Acre', 2026, 'Oficial Investigador de Polícia', 'IDECAN', q.discipline, q.subtopic,
       q.question_text, q.official_answer, q.explanation, q.legal_basis, q.difficulty, 'active', true, now(), q.tested_topic
from q cross join edition ed
where ed.source_id is not null
  and exists (select 1 from public.syllabus_topics t where t.edition_id = ed.edition_id and (t.discipline = q.discipline or t.discipline like q.discipline || ' (%'))
  and not exists (select 1 from public.curated_question_catalog c where c.source_id = ed.source_id and c.external_item_key = q.external_item_key);

commit;
