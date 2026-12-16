-- PC-AC 2026 (IDECAN) - Ampliação 'v2': 62 questões autorais de treino por conteúdo do edital (Oficial Investigador).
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
  ('pcac26-ampl-v2-001', $s$Língua Portuguesa$s$, $s$Concordância verbal e nominal$s$, $q$Conteúdo de apoio: Na concordância verbal, o verbo concorda com o sujeito em número e pessoa. Com sujeito posposto ao verbo, a concordância continua com o sujeito. Verbos impessoais (haver no sentido de existir, fazer indicando tempo) ficam no singular.

Assinale a alternativa em que a concordância está de acordo com a norma-padrão.
A) Existe muitos suspeitos na região.
B) Fazem dois anos que o investigador mudou de delegacia.
C) Chegaram à delegacia os documentos solicitados.
D) Houveram muitas denúncias anônimas ontem.
E) Devem haver provas suficientes nos autos.$q$, 'C', $e$Gabarito: C. "Os documentos" é o sujeito (posposto) e exige "chegaram". Corretos: "Faz dois anos", "Houve muitas denúncias", "Deve haver provas", "Existem muitos suspeitos".

Macete: Haver (existir) e fazer (tempo) não vão para o plural.$e$, $j$[]$j$::jsonb, 'fácil', $t$Concordância verbal e nominal$t$),
  ('pcac26-ampl-v2-002', $s$Língua Portuguesa$s$, $s$Concordância verbal e nominal$s$, $q$Conteúdo de apoio: Com expressões partitivas (a maioria de, grande parte de) seguidas de plural, o verbo pode ficar no singular ou no plural. Com sujeito composto posposto, o verbo pode concordar com o mais próximo ou ir ao plural. Na concordância nominal, adjetivo e artigo concordam com o substantivo.

Em qual alternativa a concordância nominal está de acordo com a norma-padrão?
A) Ela mesmo preparou o relatório.
B) As testemunhas ficaram meio nervosas.
C) Obrigada, disse o investigador.
D) Estou bastantes cansada.
E) Seguem anexo as cópias dos laudos.$q$, 'B', $e$Gabarito: B. "Meio" (advérbio, equivale a "um pouco") é invariável. Corretos: "seguem anexas", "ela mesma", "bastante cansada", "obrigado" (dito pelo homem).

Macete: Meio = um pouco: não varia. Anexo, obrigado e mesmo concordam com o substantivo.$e$, $j$[]$j$::jsonb, 'média', $t$Concordância verbal e nominal$t$),
  ('pcac26-ampl-v2-003', $s$Língua Portuguesa$s$, $s$Regência e crase$s$, $q$Conteúdo de apoio: Regência é a relação entre o verbo ou nome e seu complemento. Assistir (ver) pede "a"; obedecer e desobedecer pedem "a"; preferir pede "a" (e não "do que"); aspirar (desejar) pede "a"; visar (ter como meta) pede "a".

A regência verbal está de acordo com a norma-padrão em:
A) Os agentes obedeceram à ordem judicial.
B) O delegado assistiu o interrogatório.
C) Prefiro estudar do que trabalhar à noite.
D) O investigador chegou na delegacia às oito.
E) O candidato aspira o cargo de investigador.$q$, 'A', $e$Gabarito: A. Obedecer pede objeto indireto com "a": "obedeceram à ordem". Assistir (ver) = "assistiu ao"; preferir = "prefiro estudar a trabalhar"; aspirar (desejar) = "aspira ao"; chegar = "chegou à delegacia".

Macete: Obedecer, preferir, aspirar e chegar pedem "a".$e$, $j$[]$j$::jsonb, 'média', $t$Regência e crase$t$),
  ('pcac26-ampl-v2-004', $s$Língua Portuguesa$s$, $s$Regência e crase$s$, $q$Conteúdo de apoio: Há crase antes de palavra feminina quando o termo regente exige "a". Não há crase antes de masculino, de verbo, de pronome pessoal, de numeral não ligado a horas e de expressões repetidas (frente a frente).

O sinal indicativo de crase está empregado corretamente em:
A) Refiro-me à todos os presentes.
B) Fui à pé até a delegacia.
C) Ele começou a falar à partir das dez.
D) Entregou o documento à secretária do delegado.
E) Voltou à Rio Branco ontem.$q$, 'D', $e$Gabarito: D. "A secretária" é feminino e "entregar" pede "a": a + a = à. Sem crase: "a pé", "a partir", "a todos"; "voltar a Rio Branco" não tem artigo (voltar de, volto da).

Macete: Teste: troque por "voltar da"; se aparecer "da", há crase; se aparecer "de", não há.$e$, $j$[]$j$::jsonb, 'difícil', $t$Regência e crase$t$),
  ('pcac26-ampl-v2-005', $s$Língua Portuguesa$s$, $s$Pontuação$s$, $q$Conteúdo de apoio: A vírgula separa elementos de mesma função, isola adjuntos adverbiais deslocados, apostos, vocativos e orações intercaladas. Não se separa sujeito do verbo, nem verbo do complemento, com vírgula.

Em qual alternativa a vírgula está empregada de acordo com a norma-padrão?
A) A testemunha disse, que viu o crime.
B) Doutor, o laudo já foi entregue.
C) O investigador, chegou cedo à delegacia.
D) O delegado ouviu, os depoimentos.
E) Os agentes, entraram na casa, e prenderam o suspeito.$q$, 'B', $e$Gabarito: B. A vírgula isola o vocativo ("Doutor"). Nas demais, separa indevidamente sujeito do verbo ou verbo do complemento.

Macete: Nunca separe sujeito do verbo nem verbo do complemento com vírgula.$e$, $j$[]$j$::jsonb, 'fácil', $t$Pontuação$t$),
  ('pcac26-ampl-v2-006', $s$Língua Portuguesa$s$, $s$Pontuação$s$, $q$Conteúdo de apoio: Os dois-pontos introduzem enumeração, citação ou explicação. O ponto e vírgula separa itens de enumeração complexa ou orações coordenadas mais longas. O aposto explicativo vem entre vírgulas.

Assinale a frase em que o aposto está corretamente isolado por vírgulas.
A) Maria Silva a delegada, chegou ao local.
B) Maria Silva, a delegada chegou ao local.
C) Maria Silva, a delegada chegou, ao local.
D) Maria Silva, a delegada, chegou ao local.
E) Maria Silva a delegada chegou, ao local.$q$, 'D', $e$Gabarito: D. O aposto "a delegada" é explicativo e deve estar entre duas vírgulas.

Macete: Aposto = duas vírgulas (uma antes, outra depois), como parênteses.$e$, $j$[]$j$::jsonb, 'média', $t$Pontuação$t$),
  ('pcac26-ampl-v2-007', $s$Língua Portuguesa$s$, $s$Interpretação de texto e tipologia$s$, $q$Conteúdo de apoio: Em interpretação, é preciso distinguir o que o texto diz (explícito), o que sugere (implícito, pressuposto ou subentendido) e o que o leitor acrescenta (extrapolação). Uma alternativa correta se sustenta no texto; a que ultrapassa o texto é incorreta.

Texto: "Depois que a nova lei entrou em vigor, os registros de furto de celulares diminuíram em 12%." É possível inferir do texto, com segurança, que
A) a lei foi aprovada sem debate.
B) os furtos acabaram por completo.
C) houve redução nos registros de furto de celulares após a vigência da lei.
D) o número de roubos também caiu.
E) a lei foi a única causa da redução.$q$, 'C', $e$Gabarito: C. O texto afirma a queda nos registros depois da lei. Causalidade exclusiva, fim total dos furtos e roubos são extrapolações.

Macete: Marque o que o texto sustenta, e não o que "parece lógico".$e$, $j$[]$j$::jsonb, 'média', $t$Interpretação de texto e tipologia$t$),
  ('pcac26-ampl-v2-008', $s$Língua Portuguesa$s$, $s$Interpretação de texto e tipologia$s$, $q$Conteúdo de apoio: Tipos textuais: narração (ações no tempo), descrição (características), dissertação (defesa de ideias com argumentos), injunção (instruções) e exposição. O texto dissertativo-argumentativo apresenta tese, argumentos e conclusão.

Um texto que apresenta uma tese e a defende com argumentos e dados é predominantemente
A) lírico.
B) narrativo.
C) injuntivo.
D) dissertativo-argumentativo.
E) descritivo.$q$, 'D', $e$Gabarito: D. Defender ponto de vista com argumentos caracteriza a dissertação argumentativa.

Macete: Tese + argumentos = dissertativo-argumentativo.$e$, $j$[]$j$::jsonb, 'difícil', $t$Interpretação de texto e tipologia$t$),
  ('pcac26-ampl-v2-009', $s$Língua Portuguesa$s$, $s$Semântica, ortografia e acentuação$s$, $q$Conteúdo de apoio: Sinônimos têm sentido próximo; antônimos têm sentido oposto; homônimos têm mesma grafia ou som e sentidos diferentes (cela/sela; cessão/sessão/seção); parônimos são parecidos (infringir/infligir).

Assinale a alternativa em que a palavra destacada está empregada adequadamente.
A) A sessão do imóvel foi registrada em cartório.
B) Ele infringiu a lei de trânsito ao ultrapassar o sinal vermelho.
C) O investigador cumpriu o mandado de busca e apreensão na seção de eleição.
D) Houve um mau entendido durante a ordem.
E) O juiz deferiu o pedido, e o réu foi inocentado por mal ter infligido a lei.$q$, 'B', $e$Gabarito: B. Infringir = violar (infringiu a lei). Infligir = aplicar pena. Cessão = ato de ceder; sessão = reunião; seção = divisão.

Macete: Infringir a lei (violar); infligir pena (aplicar).$e$, $j$[]$j$::jsonb, 'fácil', $t$Semântica, ortografia e acentuação$t$),
  ('pcac26-ampl-v2-010', $s$Língua Portuguesa$s$, $s$Semântica, ortografia e acentuação$s$, $q$Conteúdo de apoio: Acentuam-se as paroxítonas terminadas em ditongo, i(s), us, l, r, x, n, ps, ã(s), ão(s) (ex.: júri, útil, tórax). Acentuam-se oxítonas terminadas em a, e, o, em (café, também). Hiatos i/u tônicos recebem acento (saída, saúde).

Assinale a alternativa em que todas as palavras estão acentuadas corretamente.
A) tática, âmbito, indício.
B) heroi, cafe, pólen.
C) juiz, saude, órfão.
D) caráter, caracter, júri.
E) armazem, ônibus, pessoa.$q$, 'A', $e$Gabarito: A. Tática, âmbito e indício são paroxítonas terminadas em ditongo (ou com acento obrigatório). Corretas as outras: armazém; herói; café.

Macete: Paroxítona + terminação em ditongo/l/r/x/n/i/us/ps: acentua.$e$, $j$[]$j$::jsonb, 'média', $t$Semântica, ortografia e acentuação$t$),
  ('pcac26-ampl-v2-011', $s$Língua Portuguesa$s$, $s$Redação oficial$s$, $q$Conteúdo de apoio: O Manual de Redação da Presidência da República orienta a escrita oficial: impessoalidade, formalidade, padronização, clareza e concisão. O vocativo "Excelentíssimo Senhor" é usado para autoridades como Chefe de Poder; "Senhor + cargo" para demais autoridades. O ofício é comunicação entre órgãos; o memorando, interna entre unidades do mesmo órgão.

A comunicação oficial entre unidades administrativas de um mesmo órgão, com tramitação simples, é o
A) requerimento.
B) edital.
C) memorando.
D) procuração.
E) ofício.$q$, 'C', $e$Gabarito: C. Memorando é interno (mesmo órgão); ofício é externo ou entre órgãos distintos.

Macete: Memorando = de dentro para dentro; ofício = para fora.$e$, $j$[]$j$::jsonb, 'média', $t$Redação oficial$t$),
  ('pcac26-ampl-v2-012', $s$Língua Portuguesa$s$, $s$Redação oficial$s$, $q$Conteúdo de apoio: A linguagem oficial deve evitar gírias, regionalismos, abreviações não convencionais e termos emotivos. Deve ser impessoal (não opinativa) e objetiva.

Qual trecho é mais adequado à redação oficial?
A) Cara, o negócio foi feio por lá.
B) Informo que foram apreendidos três aparelhos celulares na diligência.
C) Achei o suspeito muito esquisito.
D) Pô, a gente não conseguiu fazer nada.
E) Vou tentar resolver isso aí rapidinho.$q$, 'B', $e$Gabarito: B. A segunda opção é impessoal, objetiva e formal. As demais usam gíria, opinião ou informalidade.

Macete: Formal, impessoal, objetivo: sem gíria e sem "achismo".$e$, $j$[]$j$::jsonb, 'difícil', $t$Redação oficial$t$),
  ('pcac26-ampl-v2-013', $s$Língua Portuguesa$s$, $s$Sintaxe: termos da oração e intercalação$s$, $q$Conteúdo de apoio: Sujeito é o termo que concorda com o verbo; predicado é o que se diz do sujeito. Objeto direto completa o verbo sem preposição; objeto indireto, com preposição. Adjunto adverbial indica circunstância (tempo, lugar, modo). Agente da passiva é quem pratica a ação na voz passiva.

Na frase "O inquérito foi instaurado pelo delegado", a expressão "pelo delegado" exerce a função de
A) agente da passiva.
B) aposto.
C) objeto direto.
D) predicativo do sujeito.
E) adjunto adnominal.$q$, 'A', $e$Gabarito: A. Na voz passiva analítica, quem pratica a ação é o agente da passiva, introduzido por "por".

Macete: Voz passiva: sujeito sofre; "por + quem faz" = agente da passiva.$e$, $j$[]$j$::jsonb, 'fácil', $t$Sintaxe: termos da oração e intercalação$t$),
  ('pcac26-ampl-v2-014', $s$Língua Portuguesa$s$, $s$Sintaxe: termos da oração e intercalação$s$, $q$Conteúdo de apoio: Orações subordinadas substantivas desempenham função de substantivo (sujeito, objeto etc.). Orações adjetivas modificam substantivo (introduzidas por que, quem, cujo). Orações adverbiais indicam circunstância (causa, tempo, concessão, condição).

Em "Embora estivesse cansado, o investigador concluiu o relatório", a oração destacada expressa ideia de
A) condição.
B) consequência.
C) finalidade.
D) causa.
E) concessão.$q$, 'E', $e$Gabarito: E. "Embora" introduz oração adverbial concessiva: um fato que seria obstáculo, mas não impede o resultado.

Macete: Embora, ainda que, apesar de que = concessão (contraria, mas não impede).$e$, $j$[]$j$::jsonb, 'média', $t$Sintaxe: termos da oração e intercalação$t$),
  ('pcac26-ampl-v2-015', $s$Língua Portuguesa$s$, $s$Coesão textual$s$, $q$Conteúdo de apoio: Conectivos estabelecem relações de sentido: adição (e, além disso), oposição (mas, porém, contudo), causa (porque, pois), conclusão (portanto, logo), concessão (embora). Pronomes e sinônimos retomam termos (coesão referencial).

No trecho "O suspeito negou o crime; ____, as imagens o desmentiram", o conectivo que estabelece adequadamente a relação de oposição é
A) contudo
B) além disso
C) porque
D) logo
E) portanto$q$, 'A', $e$Gabarito: A. "Contudo" indica oposição entre a negativa e as imagens. Portanto/logo = conclusão; porque = causa; além disso = adição.

Macete: Mas, porém, contudo, todavia, entretanto = oposição.$e$, $j$[]$j$::jsonb, 'média', $t$Coesão textual$t$),
  ('pcac26-ampl-v2-016', $s$Língua Portuguesa$s$, $s$Coesão textual$s$, $q$Conteúdo de apoio: A coesão referencial usa pronomes, sinônimos e elipses para evitar repetição. O pronome relativo "cujo" indica posse e concorda com o termo que vem depois dele.

Em "O réu, cujos advogados faltaram à audiência, pediu adiamento", o pronome "cujos" estabelece relação de
A) tempo.
B) modo.
C) posse.
D) consequência.
E) lugar.$q$, 'C', $e$Gabarito: C. "Cujos" relaciona o réu aos advogados (os advogados do réu) e concorda com o termo seguinte.

Macete: Cujo = de quem; nunca vem seguido de artigo.$e$, $j$[]$j$::jsonb, 'difícil', $t$Coesão textual$t$),
  ('pcac26-ampl-v2-017', $s$Língua Portuguesa$s$, $s$Colocação pronominal$s$, $q$Conteúdo de apoio: Na norma-padrão, não se inicia frase com pronome átono (próclise obrigatória após palavras negativas, advérbios e pronomes relativos). Em locuções verbais, o pronome pode vir antes do auxiliar ou após o verbo principal.

Em qual alternativa a colocação do pronome está de acordo com a norma-padrão?
A) Disseram-me que o laudo saiu.
B) Me disseram que o laudo saiu.
C) Não disseram-me nada sobre o caso.
D) Que disseram-me os peritos?
E) Tudo disseram-me ontem.$q$, 'A', $e$Gabarito: A. Não se inicia com pronome átono, e palavras atrativas (não, que, tudo) exigem próclise: "não me disseram".

Macete: Palavra atrativa (não, que, tudo) puxa o pronome para antes do verbo.$e$, $j$[]$j$::jsonb, 'fácil', $t$Colocação pronominal$t$),
  ('pcac26-ampl-v2-018', $s$Língua Portuguesa$s$, $s$Colocação pronominal$s$, $q$Conteúdo de apoio: A ênclise é usada com verbo no início da oração, no imperativo afirmativo e com infinitivo impessoal precedido de "a" ou "para" sem atração. A mesóclise ocorre com futuro do presente e do pretérito quando não há atração.

A mesóclise está corretamente empregada em:
A) O delegado entregar-se-á amanhã.
B) Se entregará o relatório amanhã.
C) Entregar-lhe-ei o relatório amanhã.
D) Entregará-se o relatório amanhã.
E) Não entregar-lhe-ei o relatório.$q$, 'C', $e$Gabarito: C. "Entregar-lhe-ei" usa mesóclise no futuro, sem palavra atrativa. Com "não" haveria próclise ("não lhe entregarei").

Macete: Futuro sem palavra atrativa: pronome no meio (entregar-lhe-ei).$e$, $j$[]$j$::jsonb, 'média', $t$Colocação pronominal$t$),
  ('pcac26-ampl-v2-019', $s$Língua Portuguesa$s$, $s$Figuras de linguagem$s$, $q$Conteúdo de apoio: Metáfora compara sem conectivo ("o delegado é uma rocha"); comparação usa conectivo (como); metonímia substitui um termo por outro de relação próxima (parte pelo todo, autor pela obra); hipérbole é exagero; eufemismo suaviza; ironia diz o oposto do que se pensa.

Em "A polícia leu Machado de Assis em seu tempo livre", ocorre metonímia, pois
A) há suavização de ideia desagradável.
B) a frase diz o contrário do que se pensa.
C) há exagero intencional.
D) há comparação explícita.
E) o autor é usado no lugar da obra.$q$, 'E', $e$Gabarito: E. "Leu Machado de Assis" significa ler a obra dele: troca do autor pela obra.

Macete: Metonímia = troca por proximidade (autor/obra, continente/conteúdo, parte/todo).$e$, $j$[]$j$::jsonb, 'média', $t$Figuras de linguagem$t$),
  ('pcac26-ampl-v2-020', $s$Língua Portuguesa$s$, $s$Figuras de linguagem$s$, $q$Conteúdo de apoio: Antítese opõe ideias contrárias; paradoxo une ideias contraditórias em uma mesma afirmação; pleonasmo repete a ideia por ênfase ("vi com meus olhos"); prosopopeia atribui ações humanas a seres inanimados.

"A lei dorme enquanto o crime trabalha." Nessa frase predomina a figura de linguagem denominada
A) hipérbole.
B) eufemismo.
C) prosopopeia (personificação).
D) pleonasmo.
E) ironia.$q$, 'C', $e$Gabarito: C. Atribui comportamento humano (dormir) à lei, que é inanimada.

Macete: Objeto ou ideia agindo como gente = prosopopeia.$e$, $j$[]$j$::jsonb, 'difícil', $t$Figuras de linguagem$t$),
  ('pcac26-ampl-v2-021', $s$Língua Portuguesa$s$, $s$Tempos e modos verbais$s$, $q$Conteúdo de apoio: O subjuntivo expressa dúvida, hipótese ou desejo (presente: que eu faça; imperfeito: se eu fizesse; futuro: quando eu fizer). Em período hipotético, "se" + imperfeito do subjuntivo + futuro do pretérito.

Assinale a alternativa em que a correlação entre tempos e modos verbais está de acordo com a norma-padrão.
A) Se o agente chegou antes, evitaria o crime.
B) Se o agente chegaria antes, evitaria o crime.
C) Se o agente chegue antes, evitaria o crime.
D) Se o agente chegar antes, evitaria o crime.
E) Se o agente chegasse antes, evitaria o crime.$q$, 'E', $e$Gabarito: E. "Se chegasse (imperfeito do subjuntivo), evitaria (futuro do pretérito)" é a correlação padrão em hipótese irreal.

Macete: Se + imperfeito do subjuntivo → futuro do pretérito.$e$, $j$[]$j$::jsonb, 'fácil', $t$Tempos e modos verbais$t$),
  ('pcac26-ampl-v2-022', $s$Língua Portuguesa$s$, $s$Tempos e modos verbais$s$, $q$Conteúdo de apoio: Verbos como "manter, deter, conter" derivam de "ter": ele mantém/eles mantêm; ele detém/eles detêm; ele vê/eles veem; ele vem/eles vêm. O verbo "intervir" segue "vir": ele intervém/eles intervêm.

A forma verbal está corretamente flexionada em:
A) Os policiais intervém na ocorrência.
B) As testemunhas mantém a versão.
C) As câmeras vêem tudo.
D) Os peritos detêm o material apreendido.
E) Eles vem cedo à delegacia.$q$, 'D', $e$Gabarito: D. "Detêm" (plural de deter) leva circunflexo. Corretos: intervêm, mantêm, vêm, veem.

Macete: Singular: tem/vem (agudo); plural: têm/vêm (circunflexo).$e$, $j$[]$j$::jsonb, 'média', $t$Tempos e modos verbais$t$),
  ('pcac26-ampl-v2-023', $s$Raciocínio Lógico$s$, $s$Proposições e negação$s$, $q$Conteúdo de apoio: Negação de "todo A é B": "algum A não é B". Negação de "algum A é B": "nenhum A é B". Negação de "p e q": "não p ou não q" (De Morgan). Negação de "p ou q": "não p e não q".

A negação da proposição "Todo investigador é concursado" é
A) Algum investigador é concursado.
B) Todo concursado é investigador.
C) Nenhum investigador é concursado.
D) Todo investigador não é concursado.
E) Algum investigador não é concursado.$q$, 'E', $e$Gabarito: E. Para negar "todo" basta um contraexemplo: "algum investigador não é concursado".

Macete: Negou "todo"? Vire "algum ... não". Negou "nenhum"? Vire "algum".$e$, $j$[]$j$::jsonb, 'média', $t$Proposições e negação$t$),
  ('pcac26-ampl-v2-024', $s$Raciocínio Lógico$s$, $s$Proposições e negação$s$, $q$Conteúdo de apoio: Pelas leis de De Morgan, ~(p ∧ q) = ~p ∨ ~q e ~(p ∨ q) = ~p ∧ ~q.

A negação de "O suspeito fugiu e o veículo foi encontrado" é
A) O suspeito fugiu e o veículo não foi encontrado.
B) O suspeito não fugiu ou o veículo não foi encontrado.
C) O suspeito não fugiu e o veículo não foi encontrado.
D) O suspeito não fugiu, e o veículo foi encontrado.
E) O suspeito fugiu ou o veículo foi encontrado.$q$, 'B', $e$Gabarito: B. Nega-se cada parte e troca-se "e" por "ou".

Macete: E vira OU, OU vira E; e nega cada pedaço.$e$, $j$[]$j$::jsonb, 'difícil', $t$Proposições e negação$t$),
  ('pcac26-ampl-v2-025', $s$Raciocínio Lógico$s$, $s$Proposições e negação$s$, $q$Conteúdo de apoio: Uma proposição é uma sentença declarativa que pode ser classificada como verdadeira ou falsa. Perguntas, ordens e exclamações não são proposições.

Dentre as sentenças abaixo, a única que é uma proposição lógica é
A) Que dia lindo!
B) Prenda o suspeito.
C) Rio Branco é a capital do Acre.
D) Por favor, entregue o relatório.
E) Qual é o nome do delegado?$q$, 'C', $e$Gabarito: C. Só a afirmação "Rio Branco é a capital do Acre" tem valor lógico (verdadeiro ou falso).

Macete: Pergunta, ordem, exclamação e pedido não são proposições.$e$, $j$[]$j$::jsonb, 'fácil', $t$Proposições e negação$t$),
  ('pcac26-ampl-v2-026', $s$Raciocínio Lógico$s$, $s$Condicionais e equivalências$s$, $q$Conteúdo de apoio: A condicional p → q só é falsa quando p é verdadeira e q é falsa. Equivalências: p → q ≡ ~q → ~p (contrapositiva) ≡ ~p ∨ q. Negação: ~(p → q) ≡ p ∧ ~q.

A proposição equivalente a "Se o suspeito é identificado, então ele é preso" é
A) O suspeito é preso ou é identificado.
B) Se o suspeito não é preso, então não foi identificado.
C) O suspeito é identificado e não é preso.
D) Se o suspeito não é identificado, então não é preso.
E) Se o suspeito é preso, então foi identificado.$q$, 'B', $e$Gabarito: B. A contrapositiva (~q → ~p) é equivalente: "se não é preso, então não foi identificado".

Macete: Inverta e negue: p→q vira ~q→~p.$e$, $j$[]$j$::jsonb, 'média', $t$Condicionais e equivalências$t$),
  ('pcac26-ampl-v2-027', $s$Raciocínio Lógico$s$, $s$Condicionais e equivalências$s$, $q$Conteúdo de apoio: Negação de p → q é p ∧ ~q: a condição ocorre e a consequência não.

A negação de "Se chover, o evento será cancelado" é
A) Não chove e o evento é cancelado.
B) Se não chover, o evento não será cancelado.
C) Se o evento for cancelado, choveu.
D) Não chove ou o evento é cancelado.
E) Chove e o evento não é cancelado.$q$, 'E', $e$Gabarito: E. ~(p → q) = p e não q.

Macete: Negar "se...então" = condição verdadeira e consequência falsa.$e$, $j$[]$j$::jsonb, 'média', $t$Condicionais e equivalências$t$),
  ('pcac26-ampl-v2-028', $s$Raciocínio Lógico$s$, $s$Condicionais e equivalências$s$, $q$Conteúdo de apoio: A equivalência p → q ≡ ~p ∨ q permite converter condicionais em disjunções. Exemplo: "se estuda, passa" é equivalente a "não estuda ou passa".

A proposição "Se o agente chegou, então o plantão começou" é logicamente equivalente a
A) O plantão começou se, e somente se, o agente chegou.
B) O agente não chegou e o plantão começou.
C) Se o plantão começou, o agente chegou.
D) O agente não chegou ou o plantão começou.
E) O agente chegou e o plantão não começou.$q$, 'D', $e$Gabarito: D. p → q ≡ ~p ∨ q.

Macete: Se P então Q = não P ou Q.$e$, $j$[]$j$::jsonb, 'difícil', $t$Condicionais e equivalências$t$),
  ('pcac26-ampl-v2-029', $s$Raciocínio Lógico$s$, $s$Conjuntos e diagramas$s$, $q$Conteúdo de apoio: Para dois conjuntos, n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Exemplo: 30 em A, 20 em B e 10 em ambos: união = 30 + 20 − 10 = 40.

Em uma turma de 60 candidatos, 35 estudam Português, 28 estudam Matemática e 12 estudam as duas disciplinas. Quantos candidatos estudam pelo menos uma das duas?
A) 63.
B) 51.
C) 47.
D) 52.
E) 75.$q$, 'B', $e$Gabarito: B. 35 + 28 − 12 = 51.

Macete: União = soma − interseção (para não contar duas vezes).$e$, $j$[]$j$::jsonb, 'fácil', $t$Conjuntos e diagramas$t$),
  ('pcac26-ampl-v2-030', $s$Raciocínio Lógico$s$, $s$Conjuntos e diagramas$s$, $q$Conteúdo de apoio: Com três conjuntos, n(A ∪ B ∪ C) = n(A)+n(B)+n(C) − n(A∩B) − n(A∩C) − n(B∩C) + n(A∩B∩C). O complementar corresponde ao que está fora da união.

Em um grupo de 50 pessoas, 30 usam o serviço X, 25 usam o serviço Y e 10 usam ambos. Quantas não usam nenhum dos dois serviços?
A) 15.
B) 25.
C) 20.
D) 10.
E) 5.$q$, 'E', $e$Gabarito: E. União = 30 + 25 − 10 = 45; fora da união: 50 − 45 = 5.

Macete: Total − união = quem ficou de fora.$e$, $j$[]$j$::jsonb, 'média', $t$Conjuntos e diagramas$t$),
  ('pcac26-ampl-v2-031', $s$Raciocínio Lógico$s$, $s$Conjuntos e diagramas$s$, $q$Conteúdo de apoio: Nos diagramas de Venn, a proposição "todo A é B" é representada com o conjunto A inteiramente dentro de B. "Algum A é B" indica interseção não vazia.

Se "todo policial é servidor público" e "todo servidor público é cidadão", conclui-se necessariamente que
A) nenhum policial é cidadão.
B) algum cidadão não é servidor público.
C) todo servidor público é policial.
D) todo policial é cidadão.
E) todo cidadão é policial.$q$, 'D', $e$Gabarito: D. A está dentro de B e B está dentro de C, logo A está dentro de C.

Macete: Propriedade transitiva: se A⊂B e B⊂C, então A⊂C.$e$, $j$[]$j$::jsonb, 'média', $t$Conjuntos e diagramas$t$),
  ('pcac26-ampl-v2-032', $s$Raciocínio Lógico$s$, $s$Contagem e probabilidade$s$, $q$Conteúdo de apoio: Princípio multiplicativo: se uma escolha pode ser feita de m maneiras e outra de n, o total é m × n. Permutação de n elementos: n!. Exemplo: 3 camisas e 4 calças dão 12 combinações.

Um investigador dispõe de 4 viaturas e 3 rotas diferentes. De quantas maneiras ele pode escolher uma viatura e uma rota?
A) 24.
B) 81.
C) 7.
D) 12.
E) 64.$q$, 'D', $e$Gabarito: D. 4 × 3 = 12.

Macete: Escolha e escolha = multiplique.$e$, $j$[]$j$::jsonb, 'difícil', $t$Contagem e probabilidade$t$),
  ('pcac26-ampl-v2-033', $s$Raciocínio Lógico$s$, $s$Contagem e probabilidade$s$, $q$Conteúdo de apoio: Probabilidade = casos favoráveis ÷ casos possíveis. Exemplo: lançar um dado e obter número par: 3/6 = 1/2.

Em uma urna há 5 bolas vermelhas e 3 azuis, todas idênticas ao toque. Retirando-se uma bola ao acaso, a probabilidade de ser azul é
A) 3/8.
B) 1/3.
C) 1/2.
D) 5/8.
E) 3/5.$q$, 'A', $e$Gabarito: A. Favoráveis: 3 azuis; possíveis: 8 bolas; P = 3/8.

Macete: Parte (favorável) sobre o total (possível).$e$, $j$[]$j$::jsonb, 'fácil', $t$Contagem e probabilidade$t$),
  ('pcac26-ampl-v2-034', $s$Raciocínio Lógico$s$, $s$Contagem e probabilidade$s$, $q$Conteúdo de apoio: Permutação com repetição: n! ÷ (a! · b! ...). Exemplo: anagramas de AMA: 3!/2! = 3.

Quantos anagramas distintos possui a palavra "ARARA"?
A) 10.
B) 120.
C) 60.
D) 5.
E) 20.$q$, 'A', $e$Gabarito: A. 5!/(3!·2!) = 120/12 = 10 (A repete 3 vezes e R repete 2).

Macete: Divida pelo fatorial de cada letra repetida.$e$, $j$[]$j$::jsonb, 'média', $t$Contagem e probabilidade$t$),
  ('pcac26-ampl-v2-035', $s$Raciocínio Lógico$s$, $s$Sequências e calendário$s$, $q$Conteúdo de apoio: Em sequências, observe a diferença (progressão aritmética), a razão (geométrica) ou padrões alternados. Em calendário, some os dias e use o resto da divisão por 7 para encontrar o dia da semana.

Na sequência 3, 7, 11, 15, ..., o 10º termo é
A) 40.
B) 47.
C) 43.
D) 39.
E) 35.$q$, 'D', $e$Gabarito: D. É uma progressão aritmética de razão 4: a10 = 3 + 9 × 4 = 39.

Macete: Termo n = primeiro + (n−1) × razão.$e$, $j$[]$j$::jsonb, 'média', $t$Sequências e calendário$t$),
  ('pcac26-ampl-v2-036', $s$Raciocínio Lógico$s$, $s$Sequências e calendário$s$, $q$Conteúdo de apoio: Para calcular o dia da semana, divida o número de dias por 7 e observe o resto. Resto 0 mantém o dia; resto 1 avança um dia; e assim por diante.

Se hoje é quarta-feira, que dia da semana será daqui a 100 dias?
A) Domingo.
B) Sábado.
C) Sexta-feira.
D) Quinta-feira.
E) Segunda-feira.$q$, 'C', $e$Gabarito: C. 100 ÷ 7 = 14 e resto 2. Quarta-feira + 2 dias = sexta-feira.

Macete: Resto da divisão por 7 = quantos dias avançar.$e$, $j$[]$j$::jsonb, 'difícil', $t$Sequências e calendário$t$),
  ('pcac26-ampl-v2-037', $s$Raciocínio Lógico$s$, $s$Sequências e calendário$s$, $q$Conteúdo de apoio: Em sequências geométricas, cada termo é o anterior multiplicado pela razão. Exemplo: 2, 6, 18, 54 (razão 3).

Na sequência 2, 6, 18, 54, o próximo termo é
A) 72.
B) 216.
C) 148.
D) 108.
E) 162.$q$, 'E', $e$Gabarito: E. A razão é 3: 54 × 3 = 162.

Macete: Divida um termo pelo anterior para achar a razão.$e$, $j$[]$j$::jsonb, 'fácil', $t$Sequências e calendário$t$),
  ('pcac26-ampl-v2-038', $s$Raciocínio Lógico$s$, $s$Porcentagem, razão e proporção$s$, $q$Conteúdo de apoio: x% de y = (x/100) · y. Aumento de p%: multiplique por (1 + p/100). Desconto de p%: multiplique por (1 − p/100).

Um produto que custava R$ 200 teve um aumento de 15%. O novo preço é
A) R$ 215.
B) R$ 220.
C) R$ 230.
D) R$ 245.
E) R$ 250.$q$, 'C', $e$Gabarito: C. 200 × 1,15 = 230.

Macete: Aumento de 15% = multiplicar por 1,15.$e$, $j$[]$j$::jsonb, 'média', $t$Porcentagem, razão e proporção$t$),
  ('pcac26-ampl-v2-039', $s$Raciocínio Lógico$s$, $s$Porcentagem, razão e proporção$s$, $q$Conteúdo de apoio: Aumentos e descontos sucessivos são multiplicados, e não somados. Um aumento de 20% seguido de desconto de 20% não retorna ao valor original: 1,2 × 0,8 = 0,96.

Um salário sofre aumento de 10% e, em seguida, redução de 10%. Em relação ao valor inicial, o resultado final é
A) 1% maior.
B) 20% menor.
C) 10% menor.
D) 1% menor.
E) igual ao valor inicial.$q$, 'D', $e$Gabarito: D. 1,10 × 0,90 = 0,99, ou seja, 1% menor.

Macete: Percentuais sucessivos: multiplique os fatores, não some as taxas.$e$, $j$[]$j$::jsonb, 'média', $t$Porcentagem, razão e proporção$t$),
  ('pcac26-ampl-v2-040', $s$Raciocínio Lógico$s$, $s$Porcentagem, razão e proporção$s$, $q$Conteúdo de apoio: Em regra de três simples direta, as grandezas crescem juntas; na inversa, uma cresce quando a outra diminui. Exemplo: 3 agentes fazem um serviço em 12 dias; 6 agentes (inversa) o fazem em 6 dias.

Dois agentes analisam 40 processos em 5 dias. Mantendo o mesmo ritmo, quantos processos 3 agentes analisam em 5 dias?
A) 30.
B) 80.
C) 50.
D) 45.
E) 60.$q$, 'E', $e$Gabarito: E. Proporção direta: 40 processos para 2 agentes, x para 3: x = 40 × 3 / 2 = 60.

Macete: Mais agentes, mesmos dias: mais processos (direta).$e$, $j$[]$j$::jsonb, 'difícil', $t$Porcentagem, razão e proporção$t$),
  ('pcac26-ampl-v2-041', $s$Noções de Informática$s$, $s$Windows e atalhos$s$, $q$Conteúdo de apoio: Atalhos do Windows: Ctrl+C copia; Ctrl+X recorta; Ctrl+V cola; Ctrl+Z desfaz; Ctrl+Y refaz; Ctrl+A seleciona tudo; Alt+Tab alterna janelas; Win+D mostra a área de trabalho; Win+L bloqueia a sessão.

O atalho do Windows utilizado para bloquear rapidamente a sessão do usuário é
A) Alt + Tab.
B) Ctrl + Z.
C) Win + D.
D) Ctrl + Alt + C.
E) Win + L.$q$, 'E', $e$Gabarito: E. Win+L bloqueia o computador. Win+D mostra a área de trabalho; Alt+Tab troca de janela.

Macete: L de Lock (bloquear).$e$, $j$[]$j$::jsonb, 'fácil', $t$Windows e atalhos$t$),
  ('pcac26-ampl-v2-042', $s$Noções de Informática$s$, $s$Windows e atalhos$s$, $q$Conteúdo de apoio: Arquivos excluídos pelo Explorador de Arquivos vão para a Lixeira, de onde podem ser restaurados. Com Shift+Delete, o arquivo é excluído definitivamente, sem passar pela Lixeira.

Ao selecionar um arquivo e pressionar Shift + Delete no Windows, o arquivo
A) é compactado.
B) é renomeado.
C) é excluído permanentemente, sem passar pela Lixeira (após confirmação).
D) é copiado para a área de transferência.
E) vai para a Lixeira.$q$, 'C', $e$Gabarito: C. A combinação exclui o arquivo sem enviá-lo à Lixeira.

Macete: Shift+Delete = exclusão direta.$e$, $j$[]$j$::jsonb, 'média', $t$Windows e atalhos$t$),
  ('pcac26-ampl-v2-043', $s$Noções de Informática$s$, $s$Windows e atalhos$s$, $q$Conteúdo de apoio: O Gerenciador de Tarefas (Ctrl+Shift+Esc) lista processos e permite encerrar programas que não respondem. O Explorador de Arquivos (Win+E) gerencia pastas e arquivos.

O atalho que abre diretamente o Gerenciador de Tarefas do Windows é
A) Win + E.
B) Ctrl + P.
C) Alt + F4, apenas.
D) Win + R, apenas.
E) Ctrl + Shift + Esc.$q$, 'E', $e$Gabarito: E. Ctrl+Shift+Esc abre o Gerenciador de Tarefas.

Macete: Esc de escapar do programa travado.$e$, $j$[]$j$::jsonb, 'média', $t$Windows e atalhos$t$),
  ('pcac26-ampl-v2-044', $s$Noções de Informática$s$, $s$Editor de textos$s$, $q$Conteúdo de apoio: No Word em português: Ctrl+N aplica negrito, Ctrl+I aplica itálico e Ctrl+S aplica sublinhado; para salvar o documento, usa-se Ctrl+B; Ctrl+P imprime.

No Microsoft Word (versão em português), o atalho Ctrl + N aplica ao texto selecionado o formato
A) negrito.
B) itálico.
C) maiúsculas.
D) tachado.
E) sublinhado.$q$, 'A', $e$Gabarito: A. Em português: N = negrito, I = itálico, S = sublinhado.

Macete: N-I-S: Negrito, Itálico, Sublinhado.$e$, $j$[]$j$::jsonb, 'difícil', $t$Editor de textos$t$),
  ('pcac26-ampl-v2-045', $s$Noções de Informática$s$, $s$Editor de textos$s$, $q$Conteúdo de apoio: O recurso "Controlar alterações" (Revisão) registra as modificações feitas em um documento, permitindo aceitar ou rejeitar cada uma. Comentários servem para observações sem alterar o texto.

O recurso do Word que registra as modificações feitas por cada revisor, permitindo aceitá-las ou rejeitá-las, é
A) Controlar Alterações.
B) Formatar Pincel.
C) Referências Cruzadas.
D) Sumário Automático.
E) Mala Direta.$q$, 'A', $e$Gabarito: A. Controlar Alterações (guia Revisão) mantém o histórico das edições.

Macete: Revisão em equipe = controlar alterações.$e$, $j$[]$j$::jsonb, 'fácil', $t$Editor de textos$t$),
  ('pcac26-ampl-v2-046', $s$Noções de Informática$s$, $s$Planilhas$s$, $q$Conteúdo de apoio: No Excel, funções: SOMA(A1:A5), MÉDIA, MÁXIMO, MÍNIMO, SE(teste; verdadeiro; falso), CONT.SE(intervalo; critério), PROCV. Referência absoluta usa $ (ex.: $A$1) e não muda ao copiar a fórmula.

Considere que as células A1, A2 e A3 contêm os valores 10, 20 e 30. O resultado da fórmula =MÉDIA(A1:A3) é
A) 30.
B) 60.
C) 10.
D) 20.
E) 15.$q$, 'D', $e$Gabarito: D. (10 + 20 + 30) ÷ 3 = 20.

Macete: Média = soma ÷ quantidade.$e$, $j$[]$j$::jsonb, 'média', $t$Planilhas$t$),
  ('pcac26-ampl-v2-047', $s$Noções de Informática$s$, $s$Planilhas$s$, $q$Conteúdo de apoio: A função SE retorna um valor se o teste for verdadeiro e outro se for falso. Exemplo: =SE(B1>=6;"Aprovado";"Reprovado"). A função CONT.SE conta as células que atendem a um critério.

Se a célula B1 contém o valor 5, o resultado de =SE(B1>=6;"Aprovado";"Reprovado") é
A) 6.
B) Aprovado.
C) Erro #VALOR!.
D) Reprovado.
E) 5.$q$, 'D', $e$Gabarito: D. 5 não é maior ou igual a 6: retorna o segundo valor, "Reprovado".

Macete: SE(teste; se verdadeiro; se falso).$e$, $j$[]$j$::jsonb, 'média', $t$Planilhas$t$),
  ('pcac26-ampl-v2-048', $s$Noções de Informática$s$, $s$Planilhas$s$, $q$Conteúdo de apoio: Em uma fórmula, $A$1 é referência absoluta (fixa na coluna e linha); A$1 fixa só a linha; $A1 fixa só a coluna; A1 é relativa. Ao copiar para outras células, as referências relativas se ajustam.

Ao copiar a fórmula =$A$1*B1 da célula C1 para C2, a fórmula resultante em C2 será
A) =$A$2*B2.
B) =$A$1*B2.
C) =A2*B2.
D) =$A$1*B1.
E) =A1*B1.$q$, 'B', $e$Gabarito: B. $A$1 permanece fixa; B1 (relativa) passa a B2.

Macete: Cifrão trava o que vem depois dele.$e$, $j$[]$j$::jsonb, 'difícil', $t$Planilhas$t$),
  ('pcac26-ampl-v2-049', $s$Noções de Informática$s$, $s$Internet, e-mail e navegação$s$, $q$Conteúdo de apoio: Em e-mail, "Cc" envia cópia visível a todos os destinatários; "Cco" (cópia oculta) envia cópia sem revelar o destinatário aos demais. O protocolo SMTP envia; POP3 e IMAP recebem.

Ao enviar uma mensagem a vários destinatários sem que eles vejam os endereços uns dos outros, deve-se usar o campo
A) Para.
B) Cc.
C) Cco.
D) Assunto.
E) Anexo.$q$, 'C', $e$Gabarito: C. Cco (cópia oculta) esconde os destinatários entre si.

Macete: Cco = oculto.$e$, $j$[]$j$::jsonb, 'fácil', $t$Internet, e-mail e navegação$t$),
  ('pcac26-ampl-v2-050', $s$Noções de Informática$s$, $s$Internet, e-mail e navegação$s$, $q$Conteúdo de apoio: A navegação anônima (janela privativa) não guarda histórico, cookies e dados de formulários após o fechamento, mas não torna o usuário invisível ao provedor, ao empregador ou aos sites visitados.

Sobre a navegação anônima em navegadores, é correto afirmar que
A) não grava localmente o histórico de navegação ao final da sessão.
B) impede o rastreio pelo empregador na rede corporativa.
C) oculta o endereço IP dos sites visitados.
D) impede que o provedor de internet saiba os sites acessados.
E) protege contra vírus de qualquer origem.$q$, 'A', $e$Gabarito: A. O recurso evita guardar histórico e cookies no dispositivo, mas não esconde a atividade da rede.

Macete: Anônima só no seu computador; na rede, todo mundo vê.$e$, $j$[]$j$::jsonb, 'média', $t$Internet, e-mail e navegação$t$),
  ('pcac26-ampl-v2-051', $s$Noções de Informática$s$, $s$Segurança básica$s$, $q$Conteúdo de apoio: Boas práticas: senhas longas e distintas; gerenciador de senhas; autenticação em dois fatores; atualizações em dia; backup (regra 3-2-1: três cópias, dois tipos de mídia, uma fora do local); atenção a links e anexos suspeitos.

A regra de backup conhecida como 3-2-1 recomenda manter
A) três cópias dos dados, em dois tipos de mídia, com uma delas fora do local.
B) uma cópia, em duas mídias, por três dias.
C) dois backups mensais e um anual.
D) três discos, dois computadores e um servidor.
E) três senhas, duas contas e um e-mail.$q$, 'A', $e$Gabarito: A. 3 cópias, 2 mídias diferentes e 1 cópia armazenada em local distinto.

Macete: 3-2-1: três cópias, duas mídias, uma fora.$e$, $j$[]$j$::jsonb, 'média', $t$Segurança básica$t$),
  ('pcac26-ampl-v2-052', $s$Noções de Informática$s$, $s$Segurança básica$s$, $q$Conteúdo de apoio: O antivírus detecta e remove malware; o firewall controla o tráfego de rede; o backup restaura dados. Vírus precisam de hospedeiro e se propagam com a execução do arquivo infectado; worms se replicam sozinhos pela rede; cavalos de troia se passam por programas legítimos.

O malware que se disfarça de programa legítimo para induzir o usuário a instalá-lo é o
A) firewall.
B) backup.
C) cookie.
D) cavalo de troia (trojan).
E) worm.$q$, 'D', $e$Gabarito: D. Trojan engana o usuário parecendo inofensivo; worm se espalha sozinho.

Macete: Troia: presente de grego (parece bom, mas esconde o perigo).$e$, $j$[]$j$::jsonb, 'difícil', $t$Segurança básica$t$),
  ('pcac26-ampl-v2-053', $s$Realidade do Estado do Acre$s$, $s$História do Acre$s$, $q$Conteúdo de apoio: O território do Acre pertencia à Bolívia, mas foi ocupado por brasileiros, sobretudo seringueiros nordestinos, no auge da borracha. A Revolução Acreana (1899-1903) teve liderança de Plácido de Castro e terminou com o Tratado de Petrópolis (1903), pelo qual o Brasil incorporou o território mediante compensações à Bolívia.

O tratado que, em 1903, selou a incorporação do território do Acre ao Brasil foi o Tratado de
A) Madri.
B) Versalhes.
C) Petrópolis.
D) Ayacucho.
E) Tordesilhas.$q$, 'C', $e$Gabarito: C. O Tratado de Petrópolis (1903) pôs fim ao conflito com a Bolívia e incorporou o Acre ao Brasil.

Macete: Petrópolis = Acre (1903).$e$, $j$[]$j$::jsonb, 'fácil', $t$História do Acre$t$),
  ('pcac26-ampl-v2-054', $s$Realidade do Estado do Acre$s$, $s$História do Acre$s$, $q$Conteúdo de apoio: O Acre foi elevado à categoria de estado pela Lei nº 4.070, de 15 de junho de 1962, sancionada durante o governo de João Goulart. Antes, era território federal desde 1904 (Território do Acre).

A elevação do Acre à categoria de estado ocorreu em
A) 1962.
B) 1903.
C) 1904.
D) 1988.
E) 1930.$q$, 'A', $e$Gabarito: A. Em 15 de junho de 1962, a Lei 4.070 transformou o Território Federal do Acre em estado.

Macete: 62: Acre vira estado (15 de junho).$e$, $j$[]$j$::jsonb, 'média', $t$História do Acre$t$),
  ('pcac26-ampl-v2-055', $s$Realidade do Estado do Acre$s$, $s$História do Acre$s$, $q$Conteúdo de apoio: A economia acreana do final do século XIX e início do XX baseou-se na extração do látex da seringueira (Hevea brasiliensis). O declínio da borracha ocorreu com a concorrência da produção asiática. Durante a Segunda Guerra, os "soldados da borracha" foram recrutados para ampliar a extração.

A atividade econômica que impulsionou a ocupação do Acre no final do século XIX foi
A) a mineração de ouro.
B) a pesca industrial marítima.
C) a produção de café.
D) a indústria automobilística.
E) a extração do látex da seringueira.$q$, 'E', $e$Gabarito: E. A borracha atraiu migrantes e definiu a ocupação do território.

Macete: Acre e borracha: seringueiro.$e$, $j$[]$j$::jsonb, 'média', $t$História do Acre$t$),
  ('pcac26-ampl-v2-056', $s$Realidade do Estado do Acre$s$, $s$Geografia do Acre$s$, $q$Conteúdo de apoio: O Acre está no extremo sudoeste da Amazônia brasileira, na Região Norte, e faz fronteira com os estados do Amazonas e de Rondônia e com os países Peru e Bolívia. Sua capital é Rio Branco, banhada pelo rio Acre. O clima é equatorial, quente e úmido.

Fazem fronteira com o Acre, no território brasileiro, os estados do
A) Mato Grosso e Rondônia.
B) Tocantins e Maranhão.
C) Amazonas e Rondônia.
D) Pará e Mato Grosso.
E) Amapá e Roraima.$q$, 'C', $e$Gabarito: C. Ao norte e leste, o Acre limita-se ao Amazonas e a Rondônia; ao sul e oeste, ao Peru e à Bolívia.

Macete: Acre faz limite com AM e RO, e com Peru e Bolívia.$e$, $j$[]$j$::jsonb, 'difícil', $t$Geografia do Acre$t$),
  ('pcac26-ampl-v2-057', $s$Realidade do Estado do Acre$s$, $s$Geografia do Acre$s$, $q$Conteúdo de apoio: O Acre abriga a Serra do Divisor (parque nacional) e grandes áreas de floresta. Os principais rios incluem o Acre, o Juruá, o Purus e o Tarauacá.

O rio que banha a capital do estado, Rio Branco, é o
A) Rio Paraná.
B) Rio Tocantins.
C) Rio Acre.
D) Rio Madeira.
E) Rio São Francisco.$q$, 'C', $e$Gabarito: C. Rio Branco é banhada pelo rio Acre.

Macete: A capital está no rio que dá nome ao estado.$e$, $j$[]$j$::jsonb, 'fácil', $t$Geografia do Acre$t$),
  ('pcac26-ampl-v2-058', $s$Realidade do Estado do Acre$s$, $s$Geografia do Acre$s$, $q$Conteúdo de apoio: As reservas extrativistas (RESEX) são unidades de conservação de uso sustentável, criadas para proteger o modo de vida de populações extrativistas, como seringueiros. A Reserva Extrativista Chico Mendes foi criada em 1990, em homenagem ao líder seringueiro.

As reservas extrativistas do Acre, como a Chico Mendes, são unidades de conservação voltadas para
A) a mineração em larga escala.
B) a proibição de qualquer presença humana.
C) a proteção do modo de vida de populações extrativistas, com uso sustentável dos recursos.
D) a exploração do petróleo.
E) a instalação de zonas industriais.$q$, 'C', $e$Gabarito: C. A RESEX combina conservação e uso sustentável por comunidades tradicionais.

Macete: RESEX = reserva extrativista: gente e floresta juntas.$e$, $j$[]$j$::jsonb, 'média', $t$Geografia do Acre$t$),
  ('pcac26-ampl-v2-059', $s$Realidade do Estado do Acre$s$, $s$Povos e sociedade$s$, $q$Conteúdo de apoio: O Acre abriga povos indígenas como Huni Kuin (Kaxinawá), Ashaninka, Jaminawa, Yawanawá, Apurinã, Katukina e outros. A Constituição de 1988 reconhece aos indígenas sua organização social, costumes, línguas, crenças e tradições, e os direitos originários sobre as terras que ocupam.

Entre os povos indígenas presentes no Acre estão os
A) Tupinambá e Pataxó.
B) Guarani-Kaiowá e Xavante.
C) Huni Kuin (Kaxinawá) e Ashaninka.
D) Bororo e Karajá.
E) Yanomami e Munduruku.$q$, 'C', $e$Gabarito: C. Huni Kuin e Ashaninka são povos tradicionais do Acre. Os demais são de outras regiões do país.

Macete: Huni Kuin e Ashaninka: povos conhecidos do Acre.$e$, $j$[]$j$::jsonb, 'média', $t$Povos e sociedade$t$),
  ('pcac26-ampl-v2-060', $s$Realidade do Estado do Acre$s$, $s$Povos e sociedade$s$, $q$Conteúdo de apoio: Chico Mendes (1944-1988) foi seringueiro, sindicalista e ambientalista acreano, líder dos "empates" (ações pacíficas contra o desmatamento) e fundador do Conselho Nacional dos Seringueiros. Foi assassinado em Xapuri, em 22 de dezembro de 1988.

Chico Mendes ficou nacional e internacionalmente conhecido por
A) comandar a Revolução Acreana.
B) negociar o Tratado de Petrópolis.
C) governar o Acre como interventor.
D) fundar a cidade de Rio Branco.
E) liderar a defesa dos seringueiros e da floresta por meio dos empates.$q$, 'E', $e$Gabarito: E. Foi líder seringueiro e ambientalista, associado à defesa da floresta e dos povos extrativistas.

Macete: Chico Mendes = empates e defesa da floresta.$e$, $j$[]$j$::jsonb, 'difícil', $t$Povos e sociedade$t$),
  ('pcac26-ampl-v2-061', $s$Realidade do Estado do Acre$s$, $s$Economia e integração$s$, $q$Conteúdo de apoio: A economia do Acre se baseia em serviços e administração pública, agropecuária (pecuária bovina), extrativismo (castanha-do-brasil, borracha, açaí) e manejo florestal. A Rodovia BR-364 conecta o estado ao restante do país e a Interoceânica liga o Acre ao Peru e ao Pacífico.

A rodovia federal que liga o Acre ao restante do país é a
A) BR-040.
B) BR-381.
C) BR-116.
D) BR-364.
E) BR-101.$q$, 'D', $e$Gabarito: D. A BR-364 conecta Rio Branco a Rondônia e ao centro do país.

Macete: 364: a estrada do Acre.$e$, $j$[]$j$::jsonb, 'fácil', $t$Economia e integração$t$),
  ('pcac26-ampl-v2-062', $s$Realidade do Estado do Acre$s$, $s$Economia e integração$s$, $q$Conteúdo de apoio: A Estrada do Pacífico (Interoceânica), concluída em 2011, liga o Brasil (Assis Brasil, no Acre) a portos do Pacífico no Peru, viabilizando integração comercial com a Ásia e a América do Sul.

A Estrada do Pacífico (Rodovia Interoceânica) tem como finalidade principal
A) substituir a navegação fluvial no Juruá.
B) conectar o Acre ao Nordeste brasileiro.
C) integrar o Brasil, a partir do Acre, a portos do Pacífico, no Peru.
D) facilitar o acesso à Bolívia exclusivamente.
E) ligar Rio Branco a Manaus pelos rios.$q$, 'C', $e$Gabarito: C. A rota passa por Assis Brasil e chega aos portos peruanos, abrindo saída para o Pacífico.

Macete: Interoceânica = Atlântico ao Pacífico, via Acre e Peru.$e$, $j$[]$j$::jsonb, 'média', $t$Economia e integração$t$)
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
