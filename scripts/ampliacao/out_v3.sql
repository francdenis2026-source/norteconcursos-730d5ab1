-- PC-AC 2026 (IDECAN) - Ampliação 'v3': 28 questões autorais de treino por conteúdo do edital (Oficial Investigador).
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
  ('pcac26-ampl-v3-001', $s$Noções de Direito Penal e Processual Penal$s$, $s$Lei penal e teoria do crime$s$, $q$Conteúdo de apoio: Art. 14, parágrafo único, do Código Penal: salvo disposição em contrário, pune-se a tentativa com a pena do crime consumado, diminuída de um a dois terços. Na tentativa, o crime não se consuma por circunstâncias alheias à vontade do agente.

Um agente inicia a execução de um roubo, mas é impedido por policiais antes de levar o bem. Nesse caso, a regra geral de punição, prevista no Código Penal, é que a tentativa será punida com
A) a pena do crime consumado, aumentada de um terço.
B) a pena do crime consumado, diminuída de um sexto a um terço.
C) pena de multa, apenas.
D) a mesma pena do crime consumado, sem qualquer diminuição.
E) a pena do crime consumado, diminuída de um a dois terços.$q$, 'E', $e$Gabarito: E. Art. 14, parágrafo único, CP: diminuição de um a dois terços, salvo disposição em contrário.

Macete: Tentativa = pena do consumado reduzida de 1/3 a 2/3.$e$, $j$[{"title": "Código Penal — Decreto-Lei nº 2.848/1940, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]$j$::jsonb, 'fácil', $t$Lei penal e teoria do crime$t$),
  ('pcac26-ampl-v3-002', $s$Noções de Direito Penal e Processual Penal$s$, $s$Lei penal e teoria do crime$s$, $q$Conteúdo de apoio: Art. 18 do CP: o crime é doloso quando o agente quis o resultado ou assumiu o risco de produzi-lo (dolo direto e eventual); é culposo quando o agente dá causa ao resultado por imprudência, negligência ou imperícia.

O agente que, sem querer o resultado, mas assumindo o risco de produzi-lo, age de modo a causar a morte de alguém, pratica conduta com
A) preterdolo.
B) erro de tipo.
C) culpa consciente.
D) dolo eventual.
E) dolo direto de primeiro grau.$q$, 'D', $e$Gabarito: D. Assumir o risco do resultado caracteriza dolo eventual (art. 18, I, CP). Na culpa consciente o agente prevê, mas acredita sinceramente que não ocorrerá.

Macete: Dolo eventual: "tanto faz"; culpa consciente: "não vai acontecer comigo".$e$, $j$[{"title": "Código Penal — Decreto-Lei nº 2.848/1940, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]$j$::jsonb, 'média', $t$Lei penal e teoria do crime$t$),
  ('pcac26-ampl-v3-003', $s$Noções de Direito Penal e Processual Penal$s$, $s$Lei penal e teoria do crime$s$, $q$Conteúdo de apoio: Art. 23 do CP: não há crime quando o agente pratica o fato em estado de necessidade, em legítima defesa, em estrito cumprimento de dever legal ou no exercício regular de direito. O agente responde pelo excesso doloso ou culposo.

Um policial que, em cumprimento de ordem legal, efetua a prisão em flagrante de um criminoso, usando a força estritamente necessária, atua em
A) legítima defesa.
B) obediência hierárquica ilegal.
C) estrito cumprimento de dever legal.
D) estado de necessidade.
E) exercício arbitrário das próprias razões.$q$, 'C', $e$Gabarito: C. Cumprir o dever imposto por lei (prender em flagrante) com a força estritamente necessária é excludente de ilicitude do art. 23, III, CP.

Macete: Dever imposto por lei = estrito cumprimento; faculdade da lei = exercício regular de direito.$e$, $j$[{"title": "Código Penal — Decreto-Lei nº 2.848/1940, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]$j$::jsonb, 'média', $t$Lei penal e teoria do crime$t$),
  ('pcac26-ampl-v3-004', $s$Noções de Direito Penal e Processual Penal$s$, $s$Lei penal e teoria do crime$s$, $q$Conteúdo de apoio: Art. 25 do CP: entende-se em legítima defesa quem, usando moderadamente dos meios necessários, repele injusta agressão, atual ou iminente, a direito seu ou de outrem. O parágrafo único inclui o agente de segurança pública que repele agressão ou risco de agressão a vítima mantida refém durante a prática de crimes.

Para a configuração da legítima defesa, é requisito que a agressão seja
A) futura e certa.
B) passada, já consumada.
C) injusta, atual ou iminente.
D) legítima, mas excessiva.
E) apenas verbal.$q$, 'C', $e$Gabarito: C. Art. 25, CP: repele injusta agressão, atual ou iminente, usando moderadamente os meios necessários.

Macete: Agressão injusta e presente (ou prestes a acontecer): nunca passada, nunca futura.$e$, $j$[{"title": "Código Penal — Decreto-Lei nº 2.848/1940, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]$j$::jsonb, 'difícil', $t$Lei penal e teoria do crime$t$),
  ('pcac26-ampl-v3-005', $s$Noções de Direito Penal e Processual Penal$s$, $s$Lei penal e teoria do crime$s$, $q$Conteúdo de apoio: Art. 107 do CP, extinção da punibilidade: morte do agente; anistia, graça ou indulto; retroatividade de lei que não mais considera o fato como criminoso; prescrição, decadência ou perempção, entre outras causas.

Constitui causa de extinção da punibilidade, prevista no art. 107 do Código Penal,
A) o arrependimento posterior.
B) a tentativa.
C) a legítima defesa.
D) a morte do agente.
E) o concurso formal.$q$, 'D', $e$Gabarito: D. A morte do agente extingue a punibilidade (art. 107, I). Legítima defesa exclui a ilicitude; arrependimento posterior reduz a pena.

Macete: Extingue punibilidade: morte, anistia/graça/indulto, abolitio criminis, prescrição, decadência, perempção.$e$, $j$[{"title": "Código Penal — Decreto-Lei nº 2.848/1940, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]$j$::jsonb, 'fácil', $t$Lei penal e teoria do crime$t$),
  ('pcac26-ampl-v3-006', $s$Noções de Direito Penal e Processual Penal$s$, $s$Lei penal e teoria do crime$s$, $q$Conteúdo de apoio: Art. 109 do CP: a prescrição da pretensão punitiva antes do trânsito em julgado regula-se pelo máximo da pena privativa de liberdade cominada: 20 anos se o máximo é superior a 12; 16 anos se superior a 8 e não excede 12; 12 anos se superior a 4 e não excede 8; 8 anos se superior a 2 e não excede 4; 4 anos se igual a 1 ou, sendo superior, não excede 2; 3 anos se inferior a 1.

Segundo a regra do art. 109 do Código Penal, se o máximo da pena privativa de liberdade cominada ao crime for superior a 4 anos e não exceder 8, a prescrição ocorre em
A) 16 anos.
B) 3 anos.
C) 4 anos.
D) 12 anos.
E) 8 anos.$q$, 'D', $e$Gabarito: D. Máximo superior a 4 e até 8: 12 anos (art. 109, III, CP).

Macete: Escada: 20-16-12-8-4-3 para máximos acima de 12, 8, 4, 2, 1 e abaixo de 1.$e$, $j$[{"title": "Código Penal — Decreto-Lei nº 2.848/1940, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]$j$::jsonb, 'média', $t$Lei penal e teoria do crime$t$),
  ('pcac26-ampl-v3-007', $s$Noções de Direito Penal e Processual Penal$s$, $s$Crimes contra a pessoa, o patrimônio, a dignidade sexual e os mortos$s$, $q$Conteúdo de apoio: Art. 121, caput, CP: matar alguém, reclusão de 6 a 20 anos. Art. 129, caput: ofender a integridade corporal ou a saúde de outrem, detenção de 3 meses a 1 ano.

A pena prevista no Código Penal para o homicídio simples (art. 121, caput) é de
A) detenção, de 1 a 3 anos.
B) reclusão, de 6 a 20 anos.
C) detenção, de 3 meses a 1 ano.
D) reclusão, de 4 a 10 anos.
E) reclusão, de 12 a 30 anos.$q$, 'B', $e$Gabarito: B. Homicídio simples: reclusão de 6 a 20 anos. A lesão corporal simples é punida com detenção de 3 meses a 1 ano.

Macete: Homicídio simples: 6 a 20; qualificado: 12 a 30.$e$, $j$[{"title": "Código Penal — Decreto-Lei nº 2.848/1940, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]$j$::jsonb, 'média', $t$Crimes contra a pessoa, o patrimônio, a dignidade sexual e os mortos$t$),
  ('pcac26-ampl-v3-008', $s$Noções de Direito Penal e Processual Penal$s$, $s$Crimes contra a pessoa, o patrimônio, a dignidade sexual e os mortos$s$, $q$Conteúdo de apoio: Furto (art. 155, CP) é subtrair coisa alheia móvel, para si ou para outrem; roubo (art. 157) é a subtração mediante grave ameaça ou violência à pessoa, ou depois de havê-la, por qualquer meio, reduzido à impossibilidade de resistência. A diferença está no emprego de violência ou grave ameaça.

A diferença essencial entre o furto e o roubo é que, no roubo, a subtração de coisa alheia móvel ocorre
A) com o emprego de violência ou grave ameaça à pessoa.
B) sem prejuízo para a vítima.
C) exclusivamente com o uso de arma de fogo.
D) em período noturno.
E) apenas com bens de valor elevado.$q$, 'A', $e$Gabarito: A. O roubo exige violência ou grave ameaça à pessoa (ou impossibilidade de resistência); o furto é subtração sem esse emprego.

Macete: Furto = sem violência; roubo = com violência ou grave ameaça.$e$, $j$[{"title": "Código Penal — Decreto-Lei nº 2.848/1940, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]$j$::jsonb, 'difícil', $t$Crimes contra a pessoa, o patrimônio, a dignidade sexual e os mortos$t$),
  ('pcac26-ampl-v3-009', $s$Noções de Direito Penal e Processual Penal$s$, $s$Crimes contra a pessoa, o patrimônio, a dignidade sexual e os mortos$s$, $q$Conteúdo de apoio: Estelionato (art. 171, CP): obter, para si ou para outrem, vantagem ilícita, em prejuízo alheio, induzindo ou mantendo alguém em erro, mediante artifício, ardil ou qualquer outro meio fraudulento. Pena: reclusão de 1 a 5 anos e multa.

Quem obtém vantagem ilícita em prejuízo alheio, induzindo a vítima em erro mediante ardil, pratica o crime de
A) roubo.
B) concussão.
C) estelionato.
D) extorsão.
E) peculato.$q$, 'C', $e$Gabarito: C. Induzir ou manter alguém em erro, mediante artifício ou ardil, para obter vantagem ilícita é estelionato (art. 171, CP).

Macete: Estelionato = enganar; extorsão = constranger.$e$, $j$[{"title": "Código Penal — Decreto-Lei nº 2.848/1940, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]$j$::jsonb, 'fácil', $t$Crimes contra a pessoa, o patrimônio, a dignidade sexual e os mortos$t$),
  ('pcac26-ampl-v3-010', $s$Noções de Direito Penal e Processual Penal$s$, $s$Fé pública e administração pública$s$, $q$Conteúdo de apoio: Art. 297 (falsificação de documento público): reclusão de 2 a 6 anos e multa. Art. 299 (falsidade ideológica): omitir declaração que devia constar ou inserir declaração falsa, com fim de prejudicar direito, criar obrigação ou alterar a verdade sobre fato juridicamente relevante. Art. 304: quem faz uso de documento falso incorre na pena cominada à falsificação.

A conduta de inserir declaração falsa em documento, com o fim de alterar a verdade sobre fato juridicamente relevante, sem alterar materialmente o documento, caracteriza
A) falsificação material de documento público.
B) uso de documento falso.
C) peculato.
D) falsidade ideológica.
E) corrupção ativa.$q$, 'D', $e$Gabarito: D. A falsidade ideológica atinge o conteúdo (a declaração), e não a forma do documento, que pode ser autêntico.

Macete: Ideológica = conteúdo falso em documento verdadeiro; material = documento fabricado ou alterado.$e$, $j$[{"title": "Código Penal — Decreto-Lei nº 2.848/1940, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]$j$::jsonb, 'média', $t$Fé pública e administração pública$t$),
  ('pcac26-ampl-v3-011', $s$Noções de Direito Penal e Processual Penal$s$, $s$Fé pública e administração pública$s$, $q$Conteúdo de apoio: Peculato (art. 312, CP): o funcionário público apropria-se de dinheiro, valor ou bem móvel, público ou particular, de que tem a posse em razão do cargo, ou o desvia, em proveito próprio ou alheio. Pena: reclusão de 2 a 12 anos e multa.

O servidor público que se apropria de dinheiro público de que tem a posse em razão do cargo pratica
A) desacato.
B) prevaricação.
C) peculato.
D) resistência.
E) corrupção passiva.$q$, 'C', $e$Gabarito: C. Apropriar-se ou desviar bem de que tem a posse em razão do cargo é peculato (art. 312, CP).

Macete: Peculato = o servidor fica com o que está sob sua guarda por causa do cargo.$e$, $j$[{"title": "Código Penal — Decreto-Lei nº 2.848/1940, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]$j$::jsonb, 'média', $t$Fé pública e administração pública$t$),
  ('pcac26-ampl-v3-012', $s$Noções de Direito Penal e Processual Penal$s$, $s$Fé pública e administração pública$s$, $q$Conteúdo de apoio: Corrupção passiva (art. 317): solicitar ou receber, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida, ou aceitar promessa de tal vantagem. Corrupção ativa (art. 333): oferecer ou prometer vantagem indevida a funcionário público para determiná-lo a praticar, omitir ou retardar ato de ofício.

Quem oferece vantagem indevida a um funcionário público para que ele retarde um ato de ofício pratica o crime de
A) corrupção passiva.
B) prevaricação.
C) advocacia administrativa.
D) concussão.
E) corrupção ativa.$q$, 'E', $e$Gabarito: E. Oferecer ou prometer vantagem ao funcionário é corrupção ativa (particular); solicitar ou receber é corrupção passiva (funcionário).

Macete: Ativa = quem oferece; passiva = quem pede ou recebe.$e$, $j$[{"title": "Código Penal — Decreto-Lei nº 2.848/1940, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]$j$::jsonb, 'difícil', $t$Fé pública e administração pública$t$),
  ('pcac26-ampl-v3-013', $s$Noções de Direito Penal e Processual Penal$s$, $s$Fé pública e administração pública$s$, $q$Conteúdo de apoio: Prevaricação (art. 319): retardar ou deixar de praticar, indevidamente, ato de ofício, ou praticá-lo contra disposição expressa de lei, para satisfazer interesse ou sentimento pessoal. Pena: detenção de 3 meses a 1 ano e multa.

O funcionário que deixa de praticar, indevidamente, ato de ofício para satisfazer interesse pessoal comete
A) falsidade ideológica.
B) estelionato.
C) peculato.
D) prevaricação.
E) corrupção ativa.$q$, 'D', $e$Gabarito: D. Prevaricação exige a finalidade de satisfazer interesse ou sentimento pessoal.

Macete: Prevaricar = deixar de agir (ou agir contra a lei) por interesse ou sentimento pessoal.$e$, $j$[{"title": "Código Penal — Decreto-Lei nº 2.848/1940, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]$j$::jsonb, 'fácil', $t$Fé pública e administração pública$t$),
  ('pcac26-ampl-v3-014', $s$Noções de Direito Penal e Processual Penal$s$, $s$Fé pública e administração pública$s$, $q$Conteúdo de apoio: Desacato (art. 331): desacatar funcionário público no exercício da função ou em razão dela, com pena de detenção de 6 meses a 2 anos, ou multa. Resistência (art. 329): opor-se à execução de ato legal, mediante violência ou ameaça a funcionário competente para executá-lo ou a quem lhe esteja prestando auxílio.

Opor-se à execução de ato legal, mediante violência ou ameaça ao funcionário competente para executá-lo, caracteriza o crime de
A) desobediência.
B) coação no curso do processo.
C) resistência.
D) favorecimento pessoal.
E) desacato.$q$, 'C', $e$Gabarito: C. Resistência exige violência ou ameaça contra quem executa o ato legal; desacato é ofender o funcionário.

Macete: Resistência = reagir com violência ou ameaça; desacato = ofender.$e$, $j$[{"title": "Código Penal — Decreto-Lei nº 2.848/1940, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]$j$::jsonb, 'média', $t$Fé pública e administração pública$t$),
  ('pcac26-ampl-v3-015', $s$Noções de Direito Penal e Processual Penal$s$, $s$Fé pública e administração pública$s$, $q$Conteúdo de apoio: Comunicação falsa de crime ou contravenção (art. 340): provocar a ação de autoridade, comunicando-lhe a ocorrência de crime ou contravenção que sabe não se ter verificado. Pena: detenção de 1 a 6 meses, ou multa. Falso testemunho (art. 342): fazer afirmação falsa, ou negar ou calar a verdade, como testemunha, perito, contador, tradutor ou intérprete em processo judicial ou administrativo, inquérito policial ou juízo arbitral.

Comunicar à polícia a ocorrência de um crime que se sabe não ter ocorrido configura
A) denunciação caluniosa.
B) fraude processual.
C) falso testemunho.
D) favorecimento real.
E) comunicação falsa de crime ou de contravenção.$q$, 'E', $e$Gabarito: E. Se a pessoa apenas comunica crime inexistente (sem imputar a alguém determinado), é comunicação falsa de crime (art. 340).

Macete: Sem apontar culpado = comunicação falsa; apontando alguém inocente = denunciação caluniosa.$e$, $j$[{"title": "Código Penal — Decreto-Lei nº 2.848/1940, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"}]$j$::jsonb, 'média', $t$Fé pública e administração pública$t$),
  ('pcac26-ampl-v3-016', $s$Noções de Direito Penal e Processual Penal$s$, $s$Tortura e abuso de autoridade$s$, $q$Conteúdo de apoio: Lei 9.455/1997, art. 1º: constitui crime de tortura constranger alguém com emprego de violência ou grave ameaça, causando-lhe sofrimento físico ou mental, para obter informação, declaração ou confissão, para provocar ação ou omissão criminosa ou em razão de discriminação racial ou religiosa. A pena base é de reclusão de 2 a 8 anos. O condenado inicia o cumprimento da pena em regime fechado (salvo no caso do §2º) e a perda do cargo é efeito da condenação.

Pela Lei nº 9.455/1997, a pena do crime de tortura previsto no art. 1º, em sua modalidade básica, é de
A) reclusão, de 4 a 10 anos.
B) detenção, de 6 meses a 2 anos.
C) reclusão, de 8 a 16 anos.
D) detenção, de 1 a 4 anos.
E) reclusão, de 2 a 8 anos.$q$, 'E', $e$Gabarito: E. Art. 1º da Lei 9.455/1997: reclusão de 2 a 8 anos. Se resulta morte: 8 a 16 anos (§3º); lesão grave: 4 a 10.

Macete: Tortura básica 2 a 8; lesão grave ou gravíssima 4 a 10; morte 8 a 16.$e$, $j$[{"title": "Lei nº 9.455/1997 (Crimes de tortura)", "url": "https://www.planalto.gov.br/ccivil_03/leis/l9455.htm"}]$j$::jsonb, 'difícil', $t$Tortura e abuso de autoridade$t$),
  ('pcac26-ampl-v3-017', $s$Noções de Direito Penal e Processual Penal$s$, $s$Tortura e abuso de autoridade$s$, $q$Conteúdo de apoio: Lei 9.455/1997, art. 1º, §2º: aquele que se omite em face dessas condutas, quando tinha o dever de evitá-las ou apurá-las, incorre em pena de detenção de 1 a 4 anos. §6º: o crime de tortura é inafiançável e insuscetível de graça ou anistia. §7º: o condenado iniciará o cumprimento da pena em regime fechado, salvo o caso do §2º.

Em relação ao crime de tortura, a Lei nº 9.455/1997 estabelece que ele é
A) inafiançável e insuscetível de graça ou anistia.
B) afiançável e passível de anistia.
C) passível de fiança, mas não de indulto.
D) sempre cumprido em regime aberto.
E) afiançável, mas insuscetível de graça.$q$, 'A', $e$Gabarito: A. Art. 1º, §6º: inafiançável e insuscetível de graça ou anistia.

Macete: Tortura: sem fiança, sem graça, sem anistia.$e$, $j$[{"title": "Lei nº 9.455/1997 (Crimes de tortura)", "url": "https://www.planalto.gov.br/ccivil_03/leis/l9455.htm"}]$j$::jsonb, 'fácil', $t$Tortura e abuso de autoridade$t$),
  ('pcac26-ampl-v3-018', $s$Noções de Direito Penal e Processual Penal$s$, $s$Tortura e abuso de autoridade$s$, $q$Conteúdo de apoio: Lei 13.869/2019, art. 1º, §1º: as condutas descritas na lei constituem crime de abuso de autoridade quando praticadas pelo agente com a finalidade específica de prejudicar outrem ou beneficiar a si mesmo ou a terceiro, ou, ainda, por mero capricho ou satisfação pessoal. §2º: a divergência na interpretação de lei ou na avaliação de fatos e provas não configura abuso de autoridade.

Segundo a Lei de Abuso de Autoridade (Lei nº 13.869/2019), para que as condutas nela descritas configurem crime, é necessário, em regra,
A) a finalidade específica de prejudicar outrem, beneficiar a si ou a terceiro, ou agir por capricho ou satisfação pessoal.
B) apenas a divergência de interpretação da lei.
C) que o agente seja policial civil.
D) que a vítima seja agente público.
E) a ocorrência de lesão corporal grave.$q$, 'A', $e$Gabarito: A. A lei exige o dolo específico previsto no art. 1º, §1º; a mera divergência de interpretação não é abuso (§2º).

Macete: Abuso de autoridade exige finalidade específica: prejudicar, beneficiar-se ou agir por capricho.$e$, $j$[{"title": "Lei nº 9.455/1997 (Crimes de tortura)", "url": "https://www.planalto.gov.br/ccivil_03/leis/l9455.htm"}, {"title": "Lei nº 13.869/2019 (Abuso de autoridade)", "url": "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13869.htm"}]$j$::jsonb, 'média', $t$Tortura e abuso de autoridade$t$),
  ('pcac26-ampl-v3-019', $s$Noções de Direito Penal e Processual Penal$s$, $s$Tortura e abuso de autoridade$s$, $q$Conteúdo de apoio: Lei 13.869/2019, art. 18: submeter o preso a interrogatório policial durante o período de repouso noturno, salvo se capturado em flagrante delito ou se o preso, devidamente assistido, consentir em prestar declarações. Pena: detenção de 6 meses a 2 anos, e multa. Art. 4º: são efeitos da condenação, entre outros, a inabilitação para o exercício de cargo, mandato ou função pública, de 1 a 5 anos, e a perda do cargo.

Segundo a Lei nº 13.869/2019, configura abuso de autoridade submeter o preso a interrogatório policial durante o repouso noturno, EXCETO
A) se o delegado estiver de plantão.
B) se for domingo.
C) se ele for menor de 21 anos.
D) se ele for primário.
E) se ele for capturado em flagrante delito.$q$, 'E', $e$Gabarito: E. A lei excepciona o caso de captura em flagrante e o caso de preso, devidamente assistido, que consente em depor.

Macete: Repouso noturno: só interroga se for flagrante ou se o preso, assistido, consentir.$e$, $j$[{"title": "Lei nº 9.455/1997 (Crimes de tortura)", "url": "https://www.planalto.gov.br/ccivil_03/leis/l9455.htm"}, {"title": "Lei nº 13.869/2019 (Abuso de autoridade)", "url": "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13869.htm"}]$j$::jsonb, 'média', $t$Tortura e abuso de autoridade$t$),
  ('pcac26-ampl-v3-020', $s$Noções de Direito Penal e Processual Penal$s$, $s$Inquérito policial$s$, $q$Conteúdo de apoio: Art. 10 do CPP: o inquérito deverá terminar no prazo de 10 dias, se o indiciado tiver sido preso em flagrante ou estiver preso preventivamente, contado o prazo, nesta hipótese, do dia em que se executar a ordem de prisão, ou no prazo de 30 dias, quando estiver solto, mediante fiança ou sem ela.

No Código de Processo Penal, o prazo para a conclusão do inquérito policial, quando o indiciado estiver solto, é de
A) 10 dias.
B) 15 dias.
C) 30 dias.
D) 90 dias.
E) 60 dias.$q$, 'C', $e$Gabarito: C. Art. 10 do CPP: 10 dias se preso; 30 dias se solto.

Macete: Preso: 10; solto: 30.$e$, $j$[{"title": "Código de Processo Penal — Decreto-Lei nº 3.689/1941, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm"}]$j$::jsonb, 'difícil', $t$Inquérito policial$t$),
  ('pcac26-ampl-v3-021', $s$Noções de Direito Penal e Processual Penal$s$, $s$Inquérito policial$s$, $q$Conteúdo de apoio: Art. 6º do CPP: logo que tiver conhecimento da prática da infração penal, a autoridade policial deverá, entre outras providências, dirigir-se ao local, providenciando para que não se alterem o estado e conservação das coisas até a chegada dos peritos criminais; apreender os objetos que tiverem relação com o fato, após liberados pelos peritos; colher todas as provas que servirem para o esclarecimento do fato e suas circunstâncias.

Ao tomar conhecimento da prática de uma infração penal, uma das providências a cargo da autoridade policial é
A) arquivar o inquérito imediatamente.
B) interromper a investigação até a denúncia.
C) alterar o local para facilitar a perícia.
D) providenciar que o estado e a conservação do local não se alterem até a chegada dos peritos.
E) aguardar o Ministério Público para qualquer diligência.$q$, 'D', $e$Gabarito: D. Art. 6º, I, do CPP: preservar o local até a chegada dos peritos criminais.

Macete: Primeiro preserve o local; depois, colha as provas.$e$, $j$[{"title": "Código de Processo Penal — Decreto-Lei nº 3.689/1941, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm"}]$j$::jsonb, 'fácil', $t$Inquérito policial$t$),
  ('pcac26-ampl-v3-022', $s$Noções de Direito Penal e Processual Penal$s$, $s$Inquérito policial$s$, $q$Conteúdo de apoio: Art. 5º, §5º, do CPP: nos crimes de ação privada, a autoridade policial somente poderá proceder a inquérito a requerimento de quem tenha qualidade para intentar a ação. O inquérito é procedimento administrativo, inquisitorial e informativo, que serve de base à denúncia.

O inquérito policial tem natureza de procedimento
A) administrativo, inquisitorial e informativo.
B) exclusivamente privado.
C) legislativo.
D) judicial, contraditório e vinculante.
E) obrigatório em todos os crimes.$q$, 'A', $e$Gabarito: A. O inquérito é peça administrativa, de caráter inquisitorial (sem contraditório pleno) e destinada a informar o titular da ação penal.

Macete: Inquérito = administrativo e inquisitorial; processo = judicial e com contraditório.$e$, $j$[{"title": "Código de Processo Penal — Decreto-Lei nº 3.689/1941, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm"}]$j$::jsonb, 'média', $t$Inquérito policial$t$),
  ('pcac26-ampl-v3-023', $s$Noções de Direito Penal e Processual Penal$s$, $s$Prova, perícia e identificação criminal$s$, $q$Conteúdo de apoio: Art. 158-A do CPP: considera-se cadeia de custódia o conjunto de todos os procedimentos utilizados para manter e documentar a história cronológica do vestígio coletado em locais ou em vítimas de crimes, para rastrear sua posse e manuseio a partir de seu reconhecimento até o descarte.

A cadeia de custódia, prevista no CPP, tem como finalidade
A) substituir a perícia oficial.
B) anular provas obtidas pela polícia.
C) acelerar o julgamento do processo.
D) manter o vestígio exclusivamente em posse da defesa.
E) rastrear a posse e o manuseio do vestígio desde seu reconhecimento até o descarte.$q$, 'E', $e$Gabarito: E. A cadeia de custódia documenta o caminho do vestígio, preservando sua integridade e a confiabilidade da prova.

Macete: Cadeia de custódia = histórico documentado do vestígio, do início ao fim.$e$, $j$[{"title": "Código de Processo Penal — Decreto-Lei nº 3.689/1941, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm"}]$j$::jsonb, 'média', $t$Prova, perícia e identificação criminal$t$),
  ('pcac26-ampl-v3-024', $s$Noções de Direito Penal e Processual Penal$s$, $s$Prova, perícia e identificação criminal$s$, $q$Conteúdo de apoio: Art. 6º, III, do CPP: a autoridade policial deve colher todas as provas que servirem para o esclarecimento do fato e suas circunstâncias. A polícia pode determinar a realização de exame de corpo de delito e outras perícias, além de ouvir o ofendido e o indiciado.

Nas diligências do inquérito, a autoridade policial deve
A) aguardar autorização judicial para qualquer oitiva.
B) ignorar as perícias disponíveis.
C) produzir somente provas que incriminem o investigado.
D) dispensar a oitiva do ofendido.
E) colher todas as provas que sirvam ao esclarecimento do fato e suas circunstâncias.$q$, 'E', $e$Gabarito: E. Art. 6º, III: colher todas as provas, tanto as de acusação quanto as que esclareçam os fatos.

Macete: A polícia busca a verdade dos fatos, e não apenas a condenação.$e$, $j$[{"title": "Código de Processo Penal — Decreto-Lei nº 3.689/1941, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm"}]$j$::jsonb, 'difícil', $t$Prova, perícia e identificação criminal$t$),
  ('pcac26-ampl-v3-025', $s$Noções de Direito Penal e Processual Penal$s$, $s$Prisões e medidas cautelares$s$, $q$Conteúdo de apoio: Art. 302 do CPP: considera-se em flagrante delito quem: I - está cometendo a infração penal; II - acaba de cometê-la; III - é perseguido, logo após, pela autoridade, pelo ofendido ou por qualquer pessoa, em situação que faça presumir ser autor da infração; IV - é encontrado, logo depois, com instrumentos, armas, objetos ou papéis que façam presumir ser ele autor da infração. Art. 301: qualquer do povo poderá e as autoridades policiais e seus agentes deverão prender quem quer que seja encontrado em flagrante delito.

Considera-se em flagrante delito quem é encontrado, logo depois, com instrumentos, armas, objetos ou papéis que façam presumir ser ele o autor da infração. Trata-se de flagrante
A) presumido (ficto).
B) esperado.
C) preparado.
D) impróprio.
E) próprio.$q$, 'A', $e$Gabarito: A. É o flagrante presumido (art. 302, IV). Próprio: está cometendo ou acaba de cometer (I e II); impróprio: perseguição logo após (III).

Macete: I e II = próprio; III = impróprio (persegue); IV = presumido (encontrado com os objetos).$e$, $j$[{"title": "Código de Processo Penal — Decreto-Lei nº 3.689/1941, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm"}]$j$::jsonb, 'fácil', $t$Prisões e medidas cautelares$t$),
  ('pcac26-ampl-v3-026', $s$Noções de Direito Penal e Processual Penal$s$, $s$Prisões e medidas cautelares$s$, $q$Conteúdo de apoio: Art. 310 do CPP: ao receber o auto de prisão em flagrante, no prazo máximo de 24 horas após a realização da prisão, o juiz deverá promover audiência de custódia e, fundamentadamente: I - relaxar a prisão ilegal; II - converter a prisão em flagrante em preventiva, quando presentes os requisitos do art. 312 e se as medidas cautelares diversas da prisão se mostrarem inadequadas ou insuficientes; III - conceder liberdade provisória, com ou sem fiança.

Segundo o art. 310 do CPP, ao analisar a prisão em flagrante, o juiz poderá
A) decretar a prisão perpétua.
B) relaxar a prisão ilegal, convertê-la em preventiva ou conceder liberdade provisória.
C) arquivar o inquérito policial por conta própria.
D) apenas manter a prisão até o trânsito em julgado.
E) condenar o preso sem a ação penal.$q$, 'B', $e$Gabarito: B. O art. 310 lista três opções: relaxar, converter em preventiva ou conceder liberdade provisória, de forma fundamentada.

Macete: Flagrante ilegal: relaxa; legal e perigoso: preventiva; legal e sem perigo: liberdade provisória.$e$, $j$[{"title": "Código de Processo Penal — Decreto-Lei nº 3.689/1941, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm"}]$j$::jsonb, 'média', $t$Prisões e medidas cautelares$t$),
  ('pcac26-ampl-v3-027', $s$Noções de Direito Penal e Processual Penal$s$, $s$Prisões e medidas cautelares$s$, $q$Conteúdo de apoio: Art. 313 do CPP: será admitida a prisão preventiva nos crimes dolosos punidos com pena privativa de liberdade máxima superior a 4 anos; se tiver sido condenado por outro crime doloso, em sentença transitada em julgado; se o crime envolver violência doméstica e familiar contra a mulher, criança, adolescente, idoso, enfermo ou pessoa com deficiência, para garantir a execução das medidas protetivas de urgência. Art. 312: a preventiva poderá ser decretada como garantia da ordem pública, da ordem econômica, por conveniência da instrução criminal ou para assegurar a aplicação da lei penal, quando houver prova da existência do crime e indício suficiente de autoria.

Segundo o CPP, a prisão preventiva será admitida, em regra, nos crimes dolosos punidos com pena privativa de liberdade máxima superior a
A) 12 anos.
B) 8 anos.
C) 1 ano.
D) 2 anos.
E) 4 anos.$q$, 'E', $e$Gabarito: E. Art. 313, I: crimes dolosos com pena máxima superior a 4 anos (além das demais hipóteses legais).

Macete: Preventiva: dolosos com pena máxima acima de 4 anos.$e$, $j$[{"title": "Código de Processo Penal — Decreto-Lei nº 3.689/1941, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm"}]$j$::jsonb, 'média', $t$Prisões e medidas cautelares$t$),
  ('pcac26-ampl-v3-028', $s$Noções de Direito Penal e Processual Penal$s$, $s$Prisões e medidas cautelares$s$, $q$Conteúdo de apoio: Art. 283 do CPP: ninguém poderá ser preso senão em flagrante delito ou por ordem escrita e fundamentada da autoridade judiciária competente, em decorrência de sentença condenatória transitada em julgado ou, no curso da investigação ou do processo, em virtude de prisão temporária ou prisão preventiva. Art. 311: em qualquer fase da investigação policial ou do processo penal, caberá a prisão preventiva decretada pelo juiz, de ofício, se no curso da ação penal, ou a requerimento do Ministério Público, do querelante ou do assistente, ou por representação da autoridade policial.

Segundo o art. 311 do CPP, a prisão preventiva, na fase de investigação policial, pode ser decretada pelo juiz
A) por ordem do delegado.
B) a requerimento do Ministério Público ou por representação da autoridade policial.
C) apenas após o trânsito em julgado.
D) a pedido de qualquer cidadão.
E) de ofício, em qualquer hipótese.$q$, 'B', $e$Gabarito: B. Na fase de investigação, o juiz não age de ofício: depende de requerimento do MP, do querelante, do assistente ou de representação da autoridade policial.

Macete: Na investigação: o juiz só decreta se for provocado.$e$, $j$[{"title": "Código de Processo Penal — Decreto-Lei nº 3.689/1941, texto compilado", "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm"}]$j$::jsonb, 'difícil', $t$Prisões e medidas cautelares$t$)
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
