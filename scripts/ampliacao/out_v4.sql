-- PC-AC 2026 (IDECAN) - Ampliação 'v4': 15 questões autorais de treino por conteúdo do edital (Oficial Investigador).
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
  ('pcac26-ampl-v4-001', $s$Noções de Direito Constitucional$s$, $s$Direitos e garantias fundamentais$s$, $q$Conteúdo de apoio: Art. 5º, XI, CF: a casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial.

Segundo a Constituição Federal, a entrada na casa de alguém sem o consentimento do morador é permitida, durante a noite, em caso de
A) cumprimento de mandado administrativo.
B) ordem do Ministério Público.
C) ordem judicial.
D) flagrante delito, desastre ou para prestar socorro.
E) simples suspeita policial.$q$, 'D', $e$Gabarito: D. À noite só se entra sem consentimento em flagrante, desastre ou socorro. Ordem judicial só vale durante o dia.

Macete: Noite: flagrante, desastre, socorro. Dia: esses três mais ordem judicial.$e$, $j$[{"title": "Constituição Federal de 1988, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$j$::jsonb, 'fácil', $t$Direitos e garantias fundamentais$t$),
  ('pcac26-ampl-v4-002', $s$Noções de Direito Constitucional$s$, $s$Direitos e garantias fundamentais$s$, $q$Conteúdo de apoio: Art. 5º, XII, CF: é inviolável o sigilo da correspondência e das comunicações telegráficas, de dados e das comunicações telefônicas, salvo, no último caso, por ordem judicial, nas hipóteses e na forma que a lei estabelecer para fins de investigação criminal ou instrução processual penal.

A quebra do sigilo das comunicações telefônicas, para fins de investigação criminal, depende de
A) consentimento da operadora.
B) decisão da corregedoria da polícia.
C) simples requisição do delegado.
D) autorização do Ministério Público.
E) ordem judicial, nas hipóteses e na forma da lei.$q$, 'E', $e$Gabarito: E. A Constituição exige ordem judicial para a interceptação telefônica.

Macete: Telefone: só juiz, e só para investigação criminal ou processo penal.$e$, $j$[{"title": "Constituição Federal de 1988, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$j$::jsonb, 'média', $t$Direitos e garantias fundamentais$t$),
  ('pcac26-ampl-v4-003', $s$Noções de Direito Constitucional$s$, $s$Direitos e garantias fundamentais$s$, $q$Conteúdo de apoio: Art. 5º, LVII, CF: ninguém será considerado culpado até o trânsito em julgado de sentença penal condenatória. É a presunção de inocência (ou de não culpabilidade).

O princípio segundo o qual ninguém será considerado culpado até o trânsito em julgado de sentença penal condenatória é o da
A) individualização da pena.
B) anterioridade penal.
C) legalidade estrita.
D) presunção de inocência.
E) proibição de provas ilícitas.$q$, 'D', $e$Gabarito: D. É a presunção de inocência, prevista no art. 5º, LVII.

Macete: Culpado só depois do trânsito em julgado.$e$, $j$[{"title": "Constituição Federal de 1988, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$j$::jsonb, 'média', $t$Direitos e garantias fundamentais$t$),
  ('pcac26-ampl-v4-004', $s$Noções de Direito Constitucional$s$, $s$Direitos e garantias fundamentais$s$, $q$Conteúdo de apoio: Art. 5º, LXI, CF: ninguém será preso senão em flagrante delito ou por ordem escrita e fundamentada de autoridade judiciária competente, salvo nos casos de transgressão militar ou crime propriamente militar, definidos em lei.

Em regra, a prisão de alguém só pode ocorrer
A) por requisição do Ministério Público.
B) por simples suspeita.
C) por decisão administrativa.
D) em flagrante delito ou por ordem escrita e fundamentada de autoridade judiciária competente.
E) por ordem verbal do delegado.$q$, 'D', $e$Gabarito: D. Duas hipóteses: flagrante ou ordem escrita e fundamentada do juiz (exceções militares).

Macete: Flagrante ou juiz, por escrito e fundamentada.$e$, $j$[{"title": "Constituição Federal de 1988, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$j$::jsonb, 'difícil', $t$Direitos e garantias fundamentais$t$),
  ('pcac26-ampl-v4-005', $s$Noções de Direito Constitucional$s$, $s$Direitos e garantias fundamentais$s$, $q$Conteúdo de apoio: Art. 5º, LXII e LXIII, CF: a prisão de qualquer pessoa e o local onde se encontre serão comunicados imediatamente ao juiz competente e à família do preso ou à pessoa por ele indicada. O preso será informado de seus direitos, entre os quais o de permanecer calado, sendo-lhe assegurada a assistência da família e de advogado.

Ao ser preso, o indivíduo tem direito, segundo a Constituição, de
A) ser interrogado sem advogado.
B) permanecer calado e ser assistido por advogado.
C) recusar-se a ser identificado.
D) ter sua prisão comunicada somente após o inquérito.
E) ser ouvido apenas após 48 horas.$q$, 'B', $e$Gabarito: B. O art. 5º, LXIII, assegura o direito ao silêncio e à assistência da família e de advogado.

Macete: Preso: silêncio + advogado + comunicação imediata ao juiz e à família.$e$, $j$[{"title": "Constituição Federal de 1988, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$j$::jsonb, 'fácil', $t$Direitos e garantias fundamentais$t$),
  ('pcac26-ampl-v4-006', $s$Noções de Direito Constitucional$s$, $s$Direitos e garantias fundamentais$s$, $q$Conteúdo de apoio: Art. 5º, XLIII, CF: a lei considerará crimes inafiançáveis e insuscetíveis de graça ou anistia a prática da tortura, o tráfico ilícito de entorpecentes e drogas afins, o terrorismo e os definidos como crimes hediondos.

Segundo a Constituição, são inafiançáveis e insuscetíveis de graça ou anistia, entre outros, a prática da tortura, o tráfico ilícito de entorpecentes, o terrorismo e
A) a contravenção penal.
B) a injúria.
C) os crimes hediondos.
D) a lesão corporal leve.
E) o furto simples.$q$, 'C', $e$Gabarito: C. O rol do art. 5º, XLIII: tortura, tráfico, terrorismo e hediondos.

Macete: Memorize: TTTH (tortura, tráfico, terrorismo, hediondos).$e$, $j$[{"title": "Constituição Federal de 1988, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$j$::jsonb, 'média', $t$Direitos e garantias fundamentais$t$),
  ('pcac26-ampl-v4-007', $s$Noções de Direito Constitucional$s$, $s$Direitos e garantias fundamentais$s$, $q$Conteúdo de apoio: Art. 5º, LXVIII e LXIX, CF: conceder-se-á habeas corpus sempre que alguém sofrer ou se achar ameaçado de sofrer violência ou coação em sua liberdade de locomoção, por ilegalidade ou abuso de poder. Conceder-se-á mandado de segurança para proteger direito líquido e certo, não amparado por habeas corpus ou habeas data.

O remédio constitucional adequado para proteger a liberdade de locomoção ameaçada por ilegalidade ou abuso de poder é o
A) habeas data.
B) ação popular.
C) mandado de injunção.
D) habeas corpus.
E) mandado de segurança.$q$, 'D', $e$Gabarito: D. Liberdade de locomoção = habeas corpus (art. 5º, LXVIII).

Macete: Locomoção: HC. Direito líquido e certo: MS.$e$, $j$[{"title": "Constituição Federal de 1988, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$j$::jsonb, 'média', $t$Direitos e garantias fundamentais$t$),
  ('pcac26-ampl-v4-008', $s$Noções de Direito Constitucional$s$, $s$Direitos e garantias fundamentais$s$, $q$Conteúdo de apoio: Art. 5º, LXXVII, CF: são gratuitas as ações de habeas corpus e habeas data e, na forma da lei, os atos necessários ao exercício da cidadania.

São gratuitas, por previsão constitucional, as ações de
A) ação civil pública e habeas data.
B) mandado de segurança e ação popular.
C) habeas corpus e habeas data.
D) mandado de injunção e habeas corpus.
E) habeas corpus e mandado de segurança.$q$, 'C', $e$Gabarito: C. O art. 5º, LXXVII, garante gratuidade a habeas corpus e habeas data.

Macete: Gratuitos: HC e HD.$e$, $j$[{"title": "Constituição Federal de 1988, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$j$::jsonb, 'difícil', $t$Direitos e garantias fundamentais$t$),
  ('pcac26-ampl-v4-009', $s$Noções de Direito Constitucional$s$, $s$Administração pública e segurança pública$s$, $q$Conteúdo de apoio: Art. 37, caput, CF: a administração pública direta e indireta de qualquer dos Poderes obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência (LIMPE).

Entre os princípios expressos no caput do art. 37 da Constituição Federal NÃO se inclui o da
A) moralidade.
B) publicidade.
C) eficiência.
D) legalidade.
E) razoabilidade.$q$, 'E', $e$Gabarito: E. Razoabilidade é princípio implícito. Os expressos são LIMPE.

Macete: LIMPE: Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência.$e$, $j$[{"title": "Constituição Federal de 1988, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$j$::jsonb, 'fácil', $t$Administração pública e segurança pública$t$),
  ('pcac26-ampl-v4-010', $s$Noções de Direito Constitucional$s$, $s$Administração pública e segurança pública$s$, $q$Conteúdo de apoio: Art. 37, II, CF: a investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos, ressalvadas as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração.

Constitui exceção à exigência de concurso público para a investidura em cargo público a nomeação para
A) qualquer cargo de natureza técnica.
B) cargo em comissão declarado em lei de livre nomeação e exoneração.
C) cargo de carreira policial.
D) cargo efetivo após estágio probatório.
E) cargo de auxiliar administrativo.$q$, 'B', $e$Gabarito: B. O art. 37, II, ressalva só os cargos em comissão de livre nomeação e exoneração.

Macete: Sem concurso: apenas cargo em comissão.$e$, $j$[{"title": "Constituição Federal de 1988, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$j$::jsonb, 'média', $t$Administração pública e segurança pública$t$),
  ('pcac26-ampl-v4-011', $s$Noções de Direito Constitucional$s$, $s$Administração pública e segurança pública$s$, $q$Conteúdo de apoio: Art. 37, V, CF: as funções de confiança, exercidas exclusivamente por servidores ocupantes de cargo efetivo, e os cargos em comissão, a serem preenchidos por servidores de carreira nos casos, condições e percentuais mínimos previstos em lei, destinam-se apenas às atribuições de direção, chefia e assessoramento.

Segundo o art. 37, V, da Constituição, as funções de confiança e os cargos em comissão destinam-se apenas às atribuições de
A) serviços operacionais.
B) execução e fiscalização.
C) direção, chefia e assessoramento.
D) perícia e investigação.
E) atendimento ao público.$q$, 'C', $e$Gabarito: C. Direção, chefia e assessoramento.

Macete: DCA: Direção, Chefia, Assessoramento.$e$, $j$[{"title": "Constituição Federal de 1988, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$j$::jsonb, 'média', $t$Administração pública e segurança pública$t$),
  ('pcac26-ampl-v4-012', $s$Noções de Direito Constitucional$s$, $s$Administração pública e segurança pública$s$, $q$Conteúdo de apoio: Art. 144 da CF: a segurança pública é exercida para a preservação da ordem pública e da incolumidade das pessoas e do patrimônio, através dos seguintes órgãos: polícia federal; polícia rodoviária federal; polícia ferroviária federal; polícias civis; polícias militares e corpos de bombeiros militares; polícias penais federais, estaduais e distritais.

Entre os órgãos de segurança pública relacionados no art. 144 da Constituição Federal NÃO se inclui
A) as polícias civis.
B) as polícias penais.
C) a guarda portuária estadual.
D) a polícia ferroviária federal.
E) a polícia rodoviária federal.$q$, 'C', $e$Gabarito: C. As guardas municipais são previstas no §8º, mas a 'guarda portuária estadual' não consta do rol.

Macete: Rol do art. 144: PF, PRF, PFF, PC, PM/CBM, polícias penais.$e$, $j$[{"title": "Constituição Federal de 1988, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$j$::jsonb, 'difícil', $t$Administração pública e segurança pública$t$),
  ('pcac26-ampl-v4-013', $s$Noções de Direito Constitucional$s$, $s$Administração pública e segurança pública$s$, $q$Conteúdo de apoio: Art. 144, §4º, CF: às polícias civis, dirigidas por delegados de polícia de carreira, incumbem, ressalvada a competência da União, as funções de polícia judiciária e a apuração de infrações penais, exceto as militares.

De acordo com a Constituição, às polícias civis incumbem, ressalvada a competência da União, as funções de
A) defesa civil.
B) policiamento ostensivo e preservação da ordem pública.
C) polícia judiciária e a apuração de infrações penais, exceto as militares.
D) patrulhamento de rodovias federais.
E) guarda de fronteiras.$q$, 'C', $e$Gabarito: C. Polícia civil: polícia judiciária e apuração de infrações penais, exceto militares. Ostensivo é da PM.

Macete: Civil = judiciária/investigação; Militar = ostensiva.$e$, $j$[{"title": "Constituição Federal de 1988, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$j$::jsonb, 'fácil', $t$Administração pública e segurança pública$t$),
  ('pcac26-ampl-v4-014', $s$Noções de Direito Constitucional$s$, $s$Administração pública e segurança pública$s$, $q$Conteúdo de apoio: Art. 144, §4º, CF: as polícias civis são dirigidas por delegados de polícia de carreira.

As polícias civis são dirigidas, segundo a Constituição Federal, por
A) peritos criminais.
B) oficiais da polícia militar.
C) juízes de direito.
D) delegados de polícia de carreira.
E) membros do Ministério Público.$q$, 'D', $e$Gabarito: D. O §4º do art. 144 estabelece a direção por delegados de polícia de carreira.

Macete: Civil: dirigida por delegado de carreira.$e$, $j$[{"title": "Constituição Federal de 1988, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$j$::jsonb, 'média', $t$Administração pública e segurança pública$t$),
  ('pcac26-ampl-v4-015', $s$Noções de Direito Constitucional$s$, $s$Direitos políticos$s$, $q$Conteúdo de apoio: Art. 14, §1º, CF: o alistamento eleitoral e o voto são obrigatórios para os maiores de dezoito anos e facultativos para os analfabetos, os maiores de setenta anos e os maiores de dezesseis e menores de dezoito anos.

O voto é facultativo, segundo a Constituição Federal, para
A) os servidores públicos.
B) os maiores de dezoito anos alfabetizados.
C) os militares.
D) os maiores de setenta anos.
E) os maiores de sessenta e cinco anos.$q$, 'D', $e$Gabarito: D. Facultativo: analfabetos, maiores de 70 e maiores de 16 e menores de 18.

Macete: Facultativo: 16-17, analfabetos, 70+.$e$, $j$[{"title": "Constituição Federal de 1988, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"}]$j$::jsonb, 'média', $t$Direitos políticos$t$)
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
