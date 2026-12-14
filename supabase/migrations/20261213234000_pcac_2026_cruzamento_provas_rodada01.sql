-- PC-AC 2026 (IDECAN) - Rodada 01: 50 questões autorais de treino (10 disciplinas x 5), baseadas nos assuntos que mais caíram nas provas de Polícia Civil de 2026.
-- Enunciados originais, no estilo da banca (nenhum texto de prova copiado). Vinculadas ao edital do Oficial Investigador via syllabus_topics.
-- O número NC-XXXXXXXX é atribuído automaticamente pelo gatilho da plataforma. Idempotente: não reinsere a mesma chave.
begin;

with edition as (
  select e.id as edition_id, e.source_id
  from public.syllabus_editions e
  where e.contest_name = 'Polícia Civil do Acre' and e.role_name = 'Oficial Investigador de Polícia' and e.contest_year = 2026
  limit 1
),
q(external_item_key, discipline, subtopic, question_text, official_answer, explanation, legal_basis, difficulty, tested_topic) as (values
  ('pcac26-cruz-r1-01', 'Língua Portuguesa', $s$Crase$s$, $q$Conteúdo de apoio: Crase é a fusão da preposição "a" com o artigo feminino "a" (ou com os pronomes aquele, aquela, aquilo). Ocorre quando o verbo ou nome pede "a" e a palavra seguinte aceita "a(s)".

Assinale a alternativa em que o sinal indicativo de crase está empregado de acordo com a norma-padrão.
A) Pediu a palavra à Vossa Excelência.
B) Os agentes chegaram à delegacia antes das oito horas.
C) Entregou o relatório à todos os agentes.
D) O delegado referiu-se à aquela testemunha.
E) Passou a andar à pé pela região.$q$, 'A', $e$Gabarito: A. Chegar pede preposição "a" e "delegacia" aceita artigo "a": a + a = à. Não há crase diante de "todos" (masculino plural), diante de "aquela" (o correto é "àquela"), de pronome de tratamento ou de palavra masculina.

Exemplo: "Fui à escola" (ir a + a escola) tem crase; "Fui a casa de Pedro" não tem, porque "casa" sem adjunto não aceita artigo.

Macete: Troque a palavra feminina por uma masculina: se aparecer "ao", há crase; se aparecer só "a", não há.

Como diferenciar: Crase x só preposição: crase exige artigo feminino; antes de masculino, verbo ou pronome de tratamento, usa-se apenas "a".$e$, '[]'::jsonb, 'fácil', $t$Crase$t$),
  ('pcac26-cruz-r1-02', 'Língua Portuguesa', $s$Concordância verbal$s$, $q$Conteúdo de apoio: Os verbos "haver" (no sentido de existir ou ocorrer) e "fazer" (indicando tempo decorrido) são impessoais: ficam na 3ª pessoa do singular. Com locução verbal, o auxiliar também fica no singular.

Assinale a alternativa em que a concordância verbal está de acordo com a norma-padrão.
A) Haverá novas perícias no próximo mês.
B) Fazem dois anos que o inquérito foi aberto.
C) Houveram várias denúncias anônimas.
D) Devem haver provas suficientes no processo.
E) Existe muitos suspeitos no caso.$q$, 'E', $e$Gabarito: E. "Haverá" e singular impessoal. As demais erram: "Faz dois anos", "Houve várias denúncias", "Deve haver provas" e "Existem muitos suspeitos" (o verbo existir concorda com o sujeito).

Exemplo: "Há dois anos" e "Faz dois anos" (singular); "Existem dois anos de registros" (sujeito plural).

Macete: Haver = existir fica no singular sempre; existir é o que varia.

Como diferenciar: Haver x existir: haver é impessoal e não tem sujeito; existir tem sujeito e concorda com ele.$e$, '[]'::jsonb, 'fácil', $t$Concordância verbal$t$),
  ('pcac26-cruz-r1-03', 'Língua Portuguesa', $s$Pontuação (vírgula)$s$, $q$Conteúdo de apoio: A vírgula isola orações adjetivas explicativas, adjuntos deslocados e vocativos. Não se separa sujeito de verbo, nem verbo de complemento.

A pontuação está de acordo com a norma-padrão em:
A) Os policiais, que estavam de plantão, atenderam a ocorrência.
B) O investigador, chegou cedo à delegacia.
C) Ele disse, que viria na manhã seguinte.
D) A testemunha afirmou que, não viu nada.
E) Os agentes cumpriram, o mandado, com rigor.$q$, 'A', $e$Gabarito: A. A oração "que estavam de plantão" é explicativa e vem entre vírgulas. Nas demais, a vírgula separa sujeito do verbo ou o verbo do seu complemento, o que é proibido.

Exemplo: "Os alunos, que estudaram, passaram" (todos estudaram) x "Os alunos que estudaram passaram" (só alguns).

Macete: Vírgula nunca fica entre sujeito e verbo, nem entre verbo e objeto.

Como diferenciar: Oração explicativa (com vírgulas) x restritiva (sem vírgulas): a primeira vale para todos do grupo; a segunda, só para parte dele.$e$, '[]'::jsonb, 'média', $t$Pontuação (vírgula)$t$),
  ('pcac26-cruz-r1-04', 'Língua Portuguesa', $s$Interpretação de texto$s$, $q$Conteúdo de apoio: Inferir é concluir algo que o texto sugere, sem dizer de forma literal.

Leia: "A confiança na polícia depende menos da força exibida e mais da transparência com que ela presta contas à sociedade. Quando o cidadão compreende como as decisões são tomadas, tende a colaborar; quando as desconhece, tende a desconfiar." Infere-se do texto que:
A) a transparência na prestação de contas favorece a colaboração do cidadão.
B) a força policial é irrelevante para qualquer atividade.
C) a sociedade não deve cobrar explicações da polícia.
D) a confiança independe do conhecimento sobre as decisões.
E) o cidadão desconfia sempre de qualquer decisão.$q$, 'E', $e$Gabarito: E. O texto liga compreensão das decisões a colaboração. "Menos" não equivale a "irrelevante", e as demais contradizem a ideia central.

Exemplo: "Choveu menos que em 2020" não significa que não choveu.

Macete: Cuidado com palavras absolutas (sempre, nunca, qualquer, irrelevante): costumam tornar a alternativa errada.

Como diferenciar: Inferência x extrapolação: inferir fica preso ao texto; extrapolar acrescenta ideia que o texto não sustenta.$e$, '[]'::jsonb, 'média', $t$Interpretação de texto$t$),
  ('pcac26-cruz-r1-05', 'Língua Portuguesa', $s$Semântica$s$, $q$Conteúdo de apoio: Palavras de sentido próximo (sinônimas) podem ter nuances. O contexto define o sentido.

No trecho "O perito foi categórico: não havia sinais de violação", a palavra "categórico" tem sentido de:
A) enfático e sem margem para dúvida.
B) hesitante e inseguro.
C) irônico e debochado.
D) evasivo e vago.
E) curioso e investigativo.$q$, 'A', $e$Gabarito: A. "Categórico" é o que afirma de modo claro e definitivo, sem deixar dúvida. O oposto é "hesitante" ou "evasivo".

Exemplo: "Resposta categórica" é "sim" ou "não" claros, sem "talvez".

Macete: Lembre: categórico = sem rodeio. Antônimos: vago, duvidoso, titubeante.

Como diferenciar: Categórico x taxativo: sinônimos próximos; taxativo é o que fixa de modo estrito, como numa lista fechada.$e$, '[]'::jsonb, 'fácil', $t$Semântica$t$),
  ('pcac26-cruz-r1-06', 'Raciocínio Lógico', $s$Lógica proposicional (negação)$s$, $q$Conteúdo de apoio: A condicional "se p, então q" é falsa só quando p é verdadeira e q é falsa. Por isso, sua negação é "p e não q".

A negação da proposição "Se o suspeito fugiu, então ele é culpado" é:
A) Se o suspeito não fugiu, então não é culpado.
B) O suspeito não fugiu e é culpado.
C) Se o suspeito é culpado, então fugiu.
D) O suspeito fugiu e não é culpado.
E) O suspeito não fugiu ou é culpado.$q$, 'D', $e$Gabarito: D. Negar "p então q" é "p e não q": o suspeito fugiu (p) e não é culpado (não q). A alternativa "Se não fugiu, não é culpado" é a inversa, e "Se é culpado, fugiu" é a recíproca.

Exemplo: negar "Se chover, levo guarda-chuva" é "Choveu e não levei guarda-chuva".

Macete: Macete MANE: Mantém a primeira, Nega a segunda, troca o "se então" por "E".

Como diferenciar: Negação x contrapositiva: a negação vira "e"; a contrapositiva ("se não q, então não p") é equivalente à original.$e$, '[]'::jsonb, 'média', $t$Lógica proposicional (negação)$t$),
  ('pcac26-cruz-r1-07', 'Raciocínio Lógico', $s$Porcentagem$s$, $q$Conteúdo de apoio: Aumento de i% multiplica por (1 + i/100); desconto de d% multiplica por (1 − d/100). Aumentos e descontos sucessivos se multiplicam, não se somam.

Um produto custava R$ 800,00. Teve aumento de 25% e, depois, desconto de 20% sobre o novo preço. O preço final foi de:
A) R$ 760,00
B) R$ 780,00
C) R$ 800,00
D) R$ 820,00
E) R$ 1.000,00$q$, 'C', $e$Gabarito: C. 800 × 1,25 = 1.000; 1.000 × 0,80 = 800. Fatores: 1,25 × 0,80 = 1,00, ou seja, o preço volta ao original.

Exemplo: 100 com +10% e depois −10% dá 100 × 1,1 × 0,9 = 99, e não 100.

Macete: Multiplique os fatores: +25% e −20% dão 1,25 × 0,8 = 1.

Como diferenciar: Soma de percentuais x fator: +25% e −20% não dão +5%; o desconto incide sobre o valor já aumentado.$e$, '[]'::jsonb, 'média', $t$Porcentagem$t$),
  ('pcac26-cruz-r1-08', 'Raciocínio Lógico', $s$Análise combinatória$s$, $q$Conteúdo de apoio: Combinação é a escolha de grupos em que a ordem não importa: C(n,p) = n! / (p! × (n − p)!), em que n e o total e p, o tamanho do grupo.

De um grupo de 7 agentes, será formada uma comissão de 3 membros, sem funções distintas. O número de comissões possíveis é:
A) 21
B) 35
C) 42
D) 210
E) 343$q$, 'B', $e$Gabarito: B. C(7,3) = 7×6×5 / (3×2×1) = 210 / 6 = 35. O número 210 seria o arranjo, em que a ordem importa.

Exemplo: escolher 2 de 4 pessoas para uma dupla: C(4,2) = 6.

Macete: Pergunte: trocar a ordem gera outro caso? Se não, combinação; se sim, arranjo.

Como diferenciar: Combinação x arranjo: o arranjo conta A,B e B,A como diferentes; a combinação conta como um só. Arranjo = combinação × p!.$e$, '[]'::jsonb, 'média', $t$Análise combinatória$t$),
  ('pcac26-cruz-r1-09', 'Raciocínio Lógico', $s$Probabilidade$s$, $q$Conteúdo de apoio: Probabilidade = casos favoráveis / casos possíveis, desde que os casos sejam igualmente prováveis.

Uma urna tem 12 bolas: 5 brancas e 7 pretas. Retirando-se uma bola ao acaso, a probabilidade de ela não ser preta é:
A) 5/7
B) 7/12
C) 1/2
D) 5/12
E) 1/12$q$, 'D', $e$Gabarito: D. Não ser preta é ser branca: 5 favoráveis em 12 possíveis, ou seja, 5/12. A fração 7/12 é a probabilidade de ser preta.

Exemplo: em um dado, a chance de sair número par é 3/6 = 1/2.

Macete: Probabilidade do contrário: P(não A) = 1 − P(A). Aqui, 1 − 7/12 = 5/12.

Como diferenciar: Probabilidade x razão: probabilidade usa o total no denominador (12); razão entre brancas e pretas seria 5/7.$e$, '[]'::jsonb, 'fácil', $t$Probabilidade$t$),
  ('pcac26-cruz-r1-10', 'Raciocínio Lógico', $s$Sequências$s$, $q$Conteúdo de apoio: Em sequências numéricas, observe a diferença entre termos, o produto por constante ou uma regra combinada.

Na sequência 3, 7, 15, 31, ..., o termo seguinte é:
A) 47
B) 55
C) 61
D) 63
E) 65$q$, 'D', $e$Gabarito: D. Cada termo é o anterior multiplicado por 2, mais 1: 3×2+1=7; 7×2+1=15; 15×2+1=31; 31×2+1=63.

Exemplo: 1, 3, 7, 15 segue a mesma regra (×2 + 1).

Macete: Se as diferenças dobram (4, 8, 16, 32), a regra é multiplicar por 2 e somar uma constante.

Como diferenciar: Progressão aritmética x geométrica: na PA soma-se um valor fixo; na PG multiplica-se por um valor fixo; esta sequência mistura as duas ideias.$e$, '[]'::jsonb, 'média', $t$Sequências$t$),
  ('pcac26-cruz-r1-11', 'Noções de Informática', $s$Planilhas (Excel)$s$, $q$Conteúdo de apoio: Funções comuns: SE (testa condição), MÁXIMO (maior valor do intervalo), SOMA e MÉDIA.

Em uma planilha, as células A1, A2 e A3 contêm 10, 20 e 30. A fórmula =SE(A1>A2;A1;A2)+MÁXIMO(A1:A3) resulta em:
A) 30
B) 40
C) 50
D) 60
E) 70$q$, 'C', $e$Gabarito: C. SE(10>20) é falso, então devolve A2 = 20. MÁXIMO(A1:A3) = 30. Soma: 20 + 30 = 50.

Exemplo: =SE(B1>=6;"Aprovado";"Reprovado") mostra o texto conforme a nota.

Macete: Resolva de dentro para fora: primeiro cada função, depois a soma.

Como diferenciar: SE x SES (ou SEERRO): SE testa uma condição; SEERRO troca um erro de fórmula por um valor alternativo.$e$, '[]'::jsonb, 'média', $t$Planilhas (Excel)$t$),
  ('pcac26-cruz-r1-12', 'Noções de Informática', $s$Backup$s$, $q$Conteúdo de apoio: Backup completo copia tudo; incremental copia o que mudou desde o último backup (qualquer tipo); diferencial copia o que mudou desde o último backup completo.

O tipo de backup que copia apenas os arquivos alterados desde o último backup completo, independentemente de backups intermediários, é o:
A) completo.
B) incremental.
C) espelhado.
D) sob demanda.
E) diferencial.$q$, 'E', $e$Gabarito: E. O diferencial parte sempre do último completo, por isso cresce a cada dia. O incremental parte do último backup de qualquer tipo.

Exemplo: completo no domingo; na quarta, o diferencial traz tudo de segunda a quarta; o incremental traria só o de quarta.

Macete: Diferencial = diferença para o completo; incremental = incremento desde o último.

Como diferenciar: Diferencial x incremental: o diferencial é maior, mas restaura com 2 conjuntos; o incremental é menor, mas restaura com toda a cadeia.$e$, '[]'::jsonb, 'média', $t$Backup$t$),
  ('pcac26-cruz-r1-13', 'Noções de Informática', $s$Navegadores e cookies$s$, $q$Conteúdo de apoio: Cookies são pequenos arquivos que o site grava no navegador para lembrar preferências, sessão e login.

Os cookies armazenados pelo navegador têm como finalidade principal:
A) guardar informações de navegação e preferências do usuário em um site.
B) bloquear vírus em páginas suspeitas.
C) aumentar a velocidade da conexão com a internet.
D) criptografar toda a comunicação do computador.
E) impedir o acesso de outros usuários à rede.$q$, 'A', $e$Gabarito: A. Cookies guardam dados de sessão e preferências. Não são antivírus, não aceleram a rede e não criptografam a comunicação.

Exemplo: o carrinho de compras continua cheio ao voltar à loja virtual graças ao cookie.

Macete: Cookie = lembrete do site no seu navegador. Cache = cópia de arquivos para abrir mais rápido.

Como diferenciar: Cookie x cache: cookie guarda dados do usuário e da sessão; cache guarda arquivos da página para acelerar o carregamento.$e$, '[]'::jsonb, 'fácil', $t$Navegadores e cookies$t$),
  ('pcac26-cruz-r1-14', 'Noções de Informática', $s$Criptografia$s$, $q$Conteúdo de apoio: Na criptografia assimétrica, cada pessoa tem um par de chaves: a pública, que pode ser divulgada, e a privada, que é secreta.

Para que Ana envie uma mensagem confidencial a Bruno usando criptografia assimétrica, ela deve cifrar a mensagem com:
A) a chave privada de Ana.
B) a chave privada de Bruno.
C) a chave pública de Ana.
D) a chave pública de Bruno.
E) uma chave simétrica de Ana.$q$, 'D', $e$Gabarito: D. Quem cifra para Bruno usa a chave pública dele; somente a chave privada de Bruno decifra. Cifrar com a chave privada de Ana serve para assinar, e não para manter sigilo.

Exemplo: o cadeado (chave pública) fica aberto para todos, mas só o dono tem a chave que o abre.

Macete: Sigilo: cifra com a pública do destinatário. Assinatura: cifra com a privada do remetente.

Como diferenciar: Confidencialidade x autenticidade: a primeira usa a chave pública do destino; a segunda usa a chave privada de quem envia.$e$, '[]'::jsonb, 'média', $t$Criptografia$t$),
  ('pcac26-cruz-r1-15', 'Noções de Informática', $s$Correio eletrônico$s$, $q$Conteúdo de apoio: No e-mail, "Para" e "Cc" são visíveis a todos os destinatários; "Cco" (cópia oculta) esconde os endereços dos demais.

Ao enviar um e-mail com o campo "Cco" preenchido, os endereços inseridos nesse campo:
A) são visíveis a todos os destinatários.
B) impedem a leitura da mensagem.
C) recebem a mensagem sem anexos.
D) são removidos antes do envio.
E) não são visíveis aos demais destinatários.$q$, 'E', $e$Gabarito: E. A cópia oculta preserva o endereço de quem está em Cco, que também recebe a mensagem. Não altera anexos nem impede a leitura.

Exemplo: ao enviar um aviso a muitos contatos, use Cco para não expor os endereços.

Macete: Cco = Cópia Oculta (em inglês, Bcc: blind carbon copy).

Como diferenciar: Cc x Cco: no Cc todos veem quem recebeu cópia; no Cco, só o remetente sabe.$e$, '[]'::jsonb, 'fácil', $t$Correio eletrônico$t$),
  ('pcac26-cruz-r1-16', 'Noções de Direito Constitucional', $s$Direitos fundamentais (prisão)$s$, $q$Conteúdo de apoio: CF, art. 5º, LXI: ninguém será preso senão em flagrante delito ou por ordem escrita e fundamentada de autoridade judiciária competente, salvo nos casos de transgressão militar ou crime propriamente militar.

Segundo a Constituição Federal, a prisão de uma pessoa:
A) somente ocorre em flagrante delito ou por ordem escrita e fundamentada de autoridade judiciária competente, ressalvadas as hipóteses militares.
B) pode ser determinada por qualquer autoridade policial em crime comum.
C) dispensa fundamentação quando decretada por juiz.
D) é livre em qualquer hipótese, desde que a família seja avisada.
E) depende de autorização do Ministério Público.$q$, 'A', $e$Gabarito: A. A regra é flagrante ou ordem judicial escrita e fundamentada. Exceção: transgressão militar e crime propriamente militar. Delegado não decreta prisão comum fora do flagrante.

Exemplo: o juiz expede mandado de prisão preventiva por escrito, com os motivos; o policial cumpre.

Macete: Duas portas para a prisão: flagrante OU juiz (por escrito e fundamentado).

Como diferenciar: Prisão em flagrante x por ordem judicial: a primeira dispensa mandado; a segunda exige mandado escrito.$e$, jsonb_build_array(jsonb_build_object('title','Constituição Federal, art. 5º, LXI','url','https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm')), 'média', $t$Direitos fundamentais (prisão)$t$),
  ('pcac26-cruz-r1-17', 'Noções de Direito Constitucional', $s$Remédios constitucionais$s$, $q$Conteúdo de apoio: Habeas corpus protege a liberdade de locomoção contra ilegalidade ou abuso de poder (CF, art. 5º, LXVIII). Mandado de segurança protege direito líquido e certo (LXIX). Habeas data trata de informações pessoais (LXXII).

Uma pessoa está presa ilegalmente. O remédio constitucional adequado para proteger sua liberdade de locomoção é o:
A) mandado de segurança.
B) habeas data.
C) mandado de injunção.
D) habeas corpus.
E) ação popular.$q$, 'D', $e$Gabarito: D. Violação da liberdade de ir e vir por ilegalidade ou abuso de poder pede habeas corpus. Mandado de segurança é para direito líquido e certo que não seja de locomoção; habeas data, para dados pessoais.

Exemplo: quem está preso sem ordem judicial e fora do flagrante impetra habeas corpus.

Macete: Habeas corpus = corpo livre (liberdade de locomoção). Habeas data = dados.

Como diferenciar: Habeas corpus x mandado de segurança: o primeiro defende a locomoção; o segundo, o direito líquido e certo não amparado por HC ou HD.$e$, jsonb_build_array(jsonb_build_object('title','Constituição Federal, art. 5º, LXVIII e LXIX','url','https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm')), 'fácil', $t$Remédios constitucionais$t$),
  ('pcac26-cruz-r1-18', 'Noções de Direito Constitucional', $s$Segurança pública (polícias civis)$s$, $q$Conteúdo de apoio: CF, art. 144, § 4º: às polícias civis, dirigidas por delegados de polícia de carreira, incumbem, ressalvada a competência da União, as funções de polícia judiciária e a apuração de infrações penais, exceto as militares.

Nos termos da Constituição Federal, incumbe às polícias civis, ressalvada a competência da União:
A) o policiamento ostensivo e a preservação da ordem pública.
B) a execução de atividades de defesa civil.
C) a polícia marítima, aérea e de fronteiras.
D) o patrulhamento das rodovias federais.
E) a apuração de infrações penais, exceto as militares, e as funções de polícia judiciária.$q$, 'E', $e$Gabarito: E. Polícia civil = polícia judiciária e apuração de infrações penais, salvo as militares. Policiamento ostensivo é da PM; rodovias federais, da PRF; fronteiras, da PF.

Exemplo: o inquérito sobre um furto é conduzido pela polícia civil.

Macete: Civil investiga; militar faz o policiamento ostensivo.

Como diferenciar: Polícia judiciária x polícia ostensiva: a primeira investiga depois do fato; a segunda previne com presença nas ruas.$e$, jsonb_build_array(jsonb_build_object('title','Constituição Federal, art. 144, § 4º','url','https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm')), 'média', $t$Segurança pública (polícias civis)$t$),
  ('pcac26-cruz-r1-19', 'Noções de Direito Constitucional', $s$Presunção de inocência$s$, $q$Conteúdo de apoio: CF, art. 5º, LVII: ninguém será considerado culpado até o trânsito em julgado de sentença penal condenatória.

O princípio da presunção de inocência, previsto na Constituição Federal, estabelece que ninguém será considerado culpado:
A) até o trânsito em julgado de sentença penal condenatória.
B) antes do oferecimento da denúncia.
C) antes de decisão do delegado de polícia.
D) enquanto o inquérito policial estiver em andamento apenas.
E) até que o Ministério Público se manifeste.$q$, 'A', $e$Gabarito: A. O marco é o trânsito em julgado da sentença penal condenatória, ou seja, quando não cabe mais recurso.

Exemplo: condenado em 1ª instância que ainda pode recorrer continua protegido pela presunção.

Macete: Inocente até o fim dos recursos: trânsito em julgado.

Como diferenciar: Trânsito em julgado x sentença: a sentença pode ser recorrida; o trânsito em julgado é quando acabam os recursos.$e$, jsonb_build_array(jsonb_build_object('title','Constituição Federal, art. 5º, LVII','url','https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm')), 'fácil', $t$Presunção de inocência$t$),
  ('pcac26-cruz-r1-20', 'Noções de Direito Constitucional', $s$Inviolabilidade do domicílio$s$, $q$Conteúdo de apoio: CF, art. 5º, XI: a casa é asilo inviolável; nela só se entra com consentimento do morador, em flagrante delito, desastre ou para prestar socorro, ou, durante o dia, por determinação judicial.

Durante a noite, agentes poderão entrar em uma residência sem consentimento do morador e sem mandado judicial quando:
A) houver suspeita genérica de crime no local.
B) a vizinhança reclamar de barulho comum.
C) houver flagrante delito em curso no interior da casa.
D) o delegado determinar a entrada por escrito.
E) o proprietário for investigado em inquérito.$q$, 'C', $e$Gabarito: C. À noite, só se entra sem consentimento nos casos de flagrante delito, desastre ou socorro. Ordem judicial vale apenas de dia, e ordem do delegado não substitui o juiz.

Exemplo: ouvir pedidos de socorro ou ver um crime acontecendo dentro da casa autoriza a entrada, de dia ou de noite.

Macete: Noite: flagrante, desastre ou socorro. Dia: tudo isso, mais ordem judicial.

Como diferenciar: Flagrante x mandado: o flagrante vale a qualquer hora; o mandado judicial só durante o dia.$e$, jsonb_build_array(jsonb_build_object('title','Constituição Federal, art. 5º, XI','url','https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm')), 'média', $t$Inviolabilidade do domicílio$t$),
  ('pcac26-cruz-r1-21', 'Noções de Direito Penal e Processual Penal', $s$Legítima defesa$s$, $q$Conteúdo de apoio: CP, art. 25: entende-se em legítima defesa quem, usando moderadamente dos meios necessários, repele injusta agressão, atual ou iminente, a direito seu ou de outrem.

Constitui requisito da legítima defesa:
A) agressão passada, para evitar nova ofensa futura.
B) provocação prévia por parte do agredido sempre.
C) uso imoderado dos meios disponíveis.
D) agressão injusta, atual ou iminente.
E) proteção exclusiva de bem próprio, nunca de terceiro.$q$, 'D', $e$Gabarito: D. A agressão deve ser injusta e estar acontecendo ou prestes a acontecer. Agressão passada é vingança, uso imoderado dos meios gera excesso, e a lei admite defesa de direito alheio.

Exemplo: reagir a um assaltante que aponta uma arma é legítima defesa; perseguir quem já fugiu, não.

Macete: Atual ou iminente + injusta + meios moderados = legítima defesa.

Como diferenciar: Legítima defesa x vingança: a vingança reage a agressão já encerrada; a defesa reage à agressão em curso ou prestes a ocorrer.$e$, jsonb_build_array(jsonb_build_object('title','Código Penal, art. 25','url','https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm')), 'média', $t$Legítima defesa$t$),
  ('pcac26-cruz-r1-22', 'Noções de Direito Penal e Processual Penal', $s$Tentativa$s$, $q$Conteúdo de apoio: CP, art. 14, II: diz-se o crime tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente.

Um agente inicia a subtração de um objeto de uma loja, mas é impedido pelos seguranças antes de sair com o bem. Nessa situação, o crime é:
A) consumado.
B) impossível.
C) praticado com desistência voluntária.
D) mero ato preparatório, sem punição.
E) tentado.$q$, 'E', $e$Gabarito: E. Houve início da execução, e o resultado não ocorreu por causa alheia à vontade do agente (a atuação dos seguranças): tentativa. Na desistência voluntária, o agente para por vontade própria.

Exemplo: o ladrão que é detido ao pular o muro tentou o crime.

Macete: Tentativa = começou + não terminou por causa externa.

Como diferenciar: Tentativa x desistência voluntária: na primeira o motivo é externo; na segunda, o agente para por vontade própria e só responde pelos atos já praticados.$e$, jsonb_build_array(jsonb_build_object('title','Código Penal, arts. 14, II e 15','url','https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm')), 'fácil', $t$Tentativa$t$),
  ('pcac26-cruz-r1-23', 'Noções de Direito Penal e Processual Penal', $s$Prisão em flagrante$s$, $q$Conteúdo de apoio: CPP, art. 302: considera-se em flagrante delito quem está cometendo a infração, acaba de cometê-la, é perseguido logo após em situação que faça presumir ser autor ou é encontrado logo depois com instrumentos ou objetos que façam presumir ser autor.

Considera-se em flagrante delito, nos termos do CPP, quem:
A) é perseguido, logo após, pela autoridade, em situação que faça presumir ser o autor.
B) é encontrado meses depois com um objeto semelhante ao do crime.
C) é apontado como suspeito por uma única testemunha.
D) tem antecedentes criminais, independentemente de qualquer conduta.
E) foi denunciado em ação penal anterior.$q$, 'A', $e$Gabarito: A. A perseguição logo após o fato, com presunção de autoria, é hipótese do art. 302. A passagem de meses e o simples antecedente não configuram flagrante.

Exemplo: o suspeito que corre da polícia logo depois do roubo, perseguido sem interrupção, está em flagrante.

Macete: Flagrante é "agora": cometendo, acabou de cometer, perseguido logo após ou encontrado logo depois.

Como diferenciar: Flagrante próprio x impróprio x presumido: próprio (comete ou acaba de cometer), impróprio (perseguido) e presumido (encontrado logo depois com objetos).$e$, jsonb_build_array(jsonb_build_object('title','Código de Processo Penal, art. 302','url','https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm')), 'média', $t$Prisão em flagrante$t$),
  ('pcac26-cruz-r1-24', 'Noções de Direito Penal e Processual Penal', $s$Inquérito policial (prazo)$s$, $q$Conteúdo de apoio: CPP, art. 10: o inquérito deve terminar no prazo de 10 dias, se o indiciado estiver preso (em flagrante ou preventivamente), contado do dia da prisão, ou em 30 dias, quando estiver solto.

De acordo com o CPP, o inquérito policial deve ser concluído, em regra, no prazo de:
A) 30 dias, se o indiciado estiver preso, e 10 dias, se estiver solto.
B) 15 dias, em qualquer hipótese.
C) 10 dias, se o indiciado estiver preso, e 30 dias, se estiver solto.
D) 60 dias, em qualquer hipótese.
E) 5 dias, se o indiciado estiver preso, e 15 dias, se estiver solto.$q$, 'C', $e$Gabarito: C. Preso: 10 dias, contados da prisão. Solto: 30 dias. A alternativa que inverte os prazos é a mais comum nas pegadinhas.

Exemplo: preso em flagrante em 1º de março, o prazo de 10 dias corre desde o dia da prisão.

Macete: Preso tem pressa: 10 dias. Solto tem calma: 30 dias.

Como diferenciar: Prazo do inquérito x prazo da prisão temporária: o primeiro é o do art. 10 do CPP; a temporária tem prazo próprio na Lei 7.960/89.$e$, jsonb_build_array(jsonb_build_object('title','Código de Processo Penal, art. 10','url','https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm')), 'média', $t$Inquérito policial (prazo)$t$),
  ('pcac26-cruz-r1-25', 'Noções de Direito Penal e Processual Penal', $s$Prisão preventiva$s$, $q$Conteúdo de apoio: CPP, art. 312: a prisão preventiva pode ser decretada como garantia da ordem pública ou econômica, por conveniência da instrução criminal ou para assegurar a aplicação da lei penal, havendo prova da existência do crime e indício suficiente de autoria.

Constitui fundamento legal para a decretação da prisão preventiva:
A) antecipar o cumprimento da pena.
B) a mera gravidade abstrata do crime.
C) o clamor popular isolado.
D) a conveniência da instrução criminal.
E) a simples existência de inquérito aberto.$q$, 'D', $e$Gabarito: D. Conveniência da instrução criminal está no art. 312. Antecipar pena, gravidade abstrata e clamor popular isolado não bastam para fundamentar a preventiva.

Exemplo: o investigado que ameaça testemunhas pode ter preventiva decretada para proteger a instrução.

Macete: Preventiva: ordem pública/econômica, instrução ou aplicação da lei penal.

Como diferenciar: Prisão preventiva x temporária: a preventiva pode ocorrer em qualquer fase; a temporária só no inquérito e para crimes listados em lei.$e$, jsonb_build_array(jsonb_build_object('title','Código de Processo Penal, art. 312','url','https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm')), 'média', $t$Prisão preventiva$t$),
  ('pcac26-cruz-r1-26', 'Noções de Direito Administrativo', $s$Princípios da administração$s$, $q$Conteúdo de apoio: CF, art. 37, caput: legalidade, impessoalidade, moralidade, publicidade e eficiência. O art. 37, § 1º, veda nomes, símbolos ou imagens que caracterizem promoção pessoal de autoridades na publicidade oficial.

A vedação de promoção pessoal de autoridades em publicidade dos órgãos públicos decorre do princípio da:
A) legalidade.
B) moralidade.
C) publicidade.
D) eficiência.
E) impessoalidade.$q$, 'E', $e$Gabarito: E. A publicidade oficial deve ter caráter educativo e informativo, sem favorecer pessoas. Isso decorre da impessoalidade (art. 37, § 1º).

Exemplo: placa de obra com nome do prefeito e foto fere a impessoalidade.

Macete: LIMPE: Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência.

Como diferenciar: Publicidade x impessoalidade: publicidade é dar transparência; impessoalidade proíbe usar essa divulgação para promover agentes.$e$, jsonb_build_array(jsonb_build_object('title','Constituição Federal, art. 37, caput e § 1º','url','https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm')), 'fácil', $t$Princípios da administração$t$),
  ('pcac26-cruz-r1-27', 'Noções de Direito Administrativo', $s$Atributos do ato administrativo$s$, $q$Conteúdo de apoio: Atributos: presunção de legitimidade, imperatividade, autoexecutoriedade e tipicidade.

O atributo do ato administrativo que permite à Administração executar suas decisões diretamente, sem necessidade de autorização prévia do Judiciário, é a:
A) autoexecutoriedade.
B) presunção de legitimidade.
C) tipicidade.
D) imperatividade.
E) razoabilidade.$q$, 'A', $e$Gabarito: A. Autoexecutoriedade é executar a decisão por conta própria. Imperatividade é impor obrigação a terceiros sem consentimento; presunção de legitimidade é presumir o ato conforme a lei.

Exemplo: a fiscalização apreende mercadoria estragada na hora, sem ordem judicial.

Macete: Auto-executoria = a Administração faz sozinha.

Como diferenciar: Imperatividade x autoexecutoriedade: a primeira impõe a obrigação; a segunda executa à força, se necessário.$e$, jsonb_build_array(jsonb_build_object('title','Constituição Federal, art. 37','url','https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm')), 'média', $t$Atributos do ato administrativo$t$),
  ('pcac26-cruz-r1-28', 'Noções de Direito Administrativo', $s$Poderes administrativos$s$, $q$Conteúdo de apoio: Poder de polícia é a atividade que limita direitos individuais (liberdade e propriedade) em benefício do interesse público.

A fiscalização sanitária que interdita um estabelecimento por falta de condições de higiene é exemplo de exercício do poder:
A) hierárquico.
B) de polícia.
C) disciplinar.
D) regulamentar.
E) normativo exclusivo.$q$, 'B', $e$Gabarito: B. Limitar a atividade de um particular para proteger a coletividade é poder de polícia. Hierárquico organiza subordinação; disciplinar pune servidores; regulamentar detalha leis.

Exemplo: interdição de bar sem alvará sanitário.

Macete: Poder de polícia = limita o particular. Poder disciplinar = pune quem tem vínculo com a Administração.

Como diferenciar: Polícia administrativa x polícia judiciária: a primeira previne ilícitos administrativos; a segunda apura crimes.$e$, jsonb_build_array(jsonb_build_object('title','Constituição Federal, art. 37','url','https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm')), 'média', $t$Poderes administrativos$t$),
  ('pcac26-cruz-r1-29', 'Noções de Direito Administrativo', $s$Processo administrativo (Lei 9.784/99)$s$, $q$Conteúdo de apoio: Lei 9.784/99, art. 59: salvo disposição legal específica, é de dez dias o prazo para interposição de recurso administrativo, contado da ciência ou divulgação oficial da decisão recorrida.

Na ausência de disposição legal específica, o prazo para interpor recurso administrativo, segundo a Lei nº 9.784/99, é de:
A) três dias.
B) cinco dias.
C) dez dias.
D) quinze dias.
E) trinta dias.$q$, 'C', $e$Gabarito: C. A regra geral é de dez dias, contados da ciência da decisão. O prazo para decidir o recurso é de trinta dias (art. 59, § 1º).

Exemplo: decisão publicada em 1º de junho permite recurso até o décimo dia, conforme a contagem legal.

Macete: Recorrer: 10 dias. Decidir o recurso: 30 dias.

Como diferenciar: Prazo para recorrer x prazo para decidir: o particular tem 10 dias; a Administração tem 30, prorrogáveis.$e$, jsonb_build_array(jsonb_build_object('title','Lei nº 9.784/1999, art. 59','url','https://www.planalto.gov.br/ccivil_03/leis/l9784.htm')), 'fácil', $t$Processo administrativo (Lei 9.784/99)$t$),
  ('pcac26-cruz-r1-30', 'Noções de Direito Administrativo', $s$Responsabilidade civil do Estado$s$, $q$Conteúdo de apoio: CF, art. 37, § 6º: as pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos respondem pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.

Segundo a Constituição Federal, o direito de regresso do Estado contra o agente que causou dano a terceiro é assegurado nos casos de:
A) qualquer conduta, mesmo sem dolo ou culpa.
B) somente dolo.
C) dolo ou culpa do agente.
D) somente culpa grave.
E) apenas quando o servidor for efetivo.$q$, 'C', $e$Gabarito: C. A responsabilidade do Estado perante a vítima é objetiva, mas o regresso contra o agente exige dolo ou culpa (responsabilidade subjetiva).

Exemplo: viatura causa acidente por imprudência do motorista; o Estado indeniza a vítima e pode cobrar do motorista.

Macete: Estado paga primeiro (objetiva); depois cobra do agente se houve dolo ou culpa.

Como diferenciar: Responsabilidade objetiva x subjetiva: a do Estado dispensa culpa; a do agente, no regresso, exige dolo ou culpa.$e$, jsonb_build_array(jsonb_build_object('title','Constituição Federal, art. 37, § 6º','url','https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm')), 'média', $t$Responsabilidade civil do Estado$t$),
  ('pcac26-cruz-r1-31', 'Contabilidade Geral e Análise Financeira', $s$Balanço patrimonial$s$, $q$Conteúdo de apoio: No Ativo, as contas são organizadas em ordem decrescente de grau de liquidez (Lei 6.404/76, art. 178): quanto mais rápido o bem vira dinheiro, mais acima fica.

No balanço patrimonial, a conta que figura em primeiro lugar no Ativo, por ter maior liquidez, é:
A) Imobilizado.
B) Estoques.
C) Clientes.
D) Caixa e equivalentes de caixa.
E) Investimentos.$q$, 'D', $e$Gabarito: D. Caixa já é dinheiro, portanto o mais líquido. Depois vêm clientes, estoques e, por fim, o imobilizado.

Exemplo: Caixa (R$ 10 mil), Clientes (R$ 20 mil), Estoques (R$ 30 mil), Imobilizado (R$ 100 mil), nessa ordem.

Macete: Ativo: do que vira dinheiro mais rápido para o mais lento.

Como diferenciar: Ativo circulante x não circulante: o primeiro se realiza em até 12 meses; o segundo, depois.$e$, '[]'::jsonb, 'fácil', $t$Balanço patrimonial$t$),
  ('pcac26-cruz-r1-32', 'Contabilidade Geral e Análise Financeira', $s$Regime de competência$s$, $q$Conteúdo de apoio: Pelo regime de competência, receitas e despesas são reconhecidas no período a que se referem, independentemente do recebimento ou do pagamento.

Uma empresa prestou um serviço em dezembro e recebeu o pagamento em janeiro. Pelo regime de competência, a receita deve ser reconhecida em:
A) janeiro, pois foi quando houve o recebimento.
B) fevereiro, no fechamento do trimestre.
C) qualquer mês, à escolha do contador.
D) dezembro e janeiro, metade em cada um.
E) dezembro, pois o serviço foi prestado nesse mês.$q$, 'E', $e$Gabarito: E. A receita pertence ao período em que o fato gerador ocorreu (a prestação do serviço), e não ao do recebimento (regime de caixa).

Exemplo: aluguel de dezembro pago em janeiro é despesa de dezembro.

Macete: Competência = quando aconteceu. Caixa = quando o dinheiro mexeu.

Como diferenciar: Regime de competência x regime de caixa: o primeiro olha o fato; o segundo olha o dinheiro.$e$, '[]'::jsonb, 'fácil', $t$Regime de competência$t$),
  ('pcac26-cruz-r1-33', 'Contabilidade Geral e Análise Financeira', $s$Depreciação$s$, $q$Conteúdo de apoio: Depreciação linear (linha reta) = (valor do bem − valor residual) / vida útil. Representa o desgaste do bem ao longo do tempo.

Um equipamento custou R$ 120.000,00, tem vida útil de 10 anos e valor residual zero. Pelo método linear, a depreciação anual é de:
A) R$ 10.000,00
B) R$ 12.000,00
C) R$ 15.000,00
D) R$ 20.000,00
E) R$ 24.000,00$q$, 'B', $e$Gabarito: B. (120.000 − 0) / 10 = 12.000 por ano.

Exemplo: bem de R$ 50.000 com vida útil de 5 anos deprecia R$ 10.000 por ano.

Macete: Divida o valor depreciável pelo número de anos.

Como diferenciar: Depreciação x amortização x exaustão: depreciação desgasta bens físicos; amortização, intangíveis; exaustão, recursos naturais.$e$, '[]'::jsonb, 'média', $t$Depreciação$t$),
  ('pcac26-cruz-r1-34', 'Contabilidade Geral e Análise Financeira', $s$Índices de liquidez$s$, $q$Conteúdo de apoio: Liquidez corrente = Ativo Circulante / Passivo Circulante. Mostra quanto a empresa tem a receber e a realizar em curto prazo para cada real de dívida em curto prazo.

Uma empresa tem Ativo Circulante de R$ 300.000,00 e Passivo Circulante de R$ 200.000,00. Sua liquidez corrente é:
A) 0,67
B) 1,00
C) 1,50
D) 2,00
E) 3,00$q$, 'C', $e$Gabarito: C. 300.000 / 200.000 = 1,5. A empresa dispõe de R$ 1,50 de ativo de curto prazo para cada R$ 1,00 de dívida de curto prazo.

Exemplo: AC de 100 e PC de 100 dão liquidez de 1,0 (equilíbrio).

Macete: Corrente = AC dividido por PC. Acima de 1 é folga.

Como diferenciar: Liquidez corrente x seca: a seca desconta os estoques do ativo circulante antes da divisão.$e$, '[]'::jsonb, 'média', $t$Índices de liquidez$t$),
  ('pcac26-cruz-r1-35', 'Contabilidade Geral e Análise Financeira', $s$Demonstração do resultado (DRE)$s$, $q$Conteúdo de apoio: Lucro bruto = Receita líquida − Custo das mercadorias vendidas (CMV). Receita líquida = Receita bruta − deduções (impostos sobre vendas, devoluções, abatimentos).

Uma empresa teve receita bruta de R$ 500.000,00, deduções de R$ 100.000,00 e CMV de R$ 250.000,00. O lucro bruto foi de:
A) R$ 100.000,00
B) R$ 150.000,00
C) R$ 250.000,00
D) R$ 400.000,00
E) R$ 500.000,00$q$, 'B', $e$Gabarito: B. Receita líquida = 500.000 − 100.000 = 400.000; lucro bruto = 400.000 − 250.000 = 150.000.

Exemplo: vendas de 200, deduções de 20 e CMV de 100 dão lucro bruto de 80.

Macete: Receita bruta, tira as deduções, tira o CMV: sobra o lucro bruto.

Como diferenciar: Lucro bruto x lucro líquido: o bruto vem antes das despesas operacionais e dos impostos sobre o lucro.$e$, '[]'::jsonb, 'média', $t$Demonstração do resultado (DRE)$t$),
  ('pcac26-cruz-r1-36', 'Estatística', $s$Média aritmética$s$, $q$Conteúdo de apoio: Média aritmética = soma dos valores / quantidade de valores.

A média aritmética dos valores 4, 6, 8, 10 e 12 é:
A) 7
B) 8
C) 9
D) 10
E) 12$q$, 'B', $e$Gabarito: B. Soma = 40; 40 / 5 = 8.

Exemplo: notas 6 e 8 dão média 7.

Macete: Em sequência uniforme (PA), a média é o termo do meio.

Como diferenciar: Média x mediana: a média usa todos os valores e é sensível a extremos; a mediana é o valor central.$e$, '[]'::jsonb, 'fácil', $t$Média aritmética$t$),
  ('pcac26-cruz-r1-37', 'Estatística', $s$Mediana$s$, $q$Conteúdo de apoio: Mediana é o valor central de um conjunto ordenado. Se a quantidade for par, é a média dos dois valores centrais.

A mediana do conjunto {7, 3, 9, 5, 11, 1} é:
A) 5
B) 6
C) 7
D) 8
E) 9$q$, 'B', $e$Gabarito: B. Ordenando: 1, 3, 5, 7, 9, 11. Os centrais são 5 e 7: (5 + 7) / 2 = 6.

Exemplo: {2, 4, 10} tem mediana 4.

Macete: Primeiro ordene! Número par de dados: média dos dois do meio.

Como diferenciar: Mediana x moda: a mediana divide o conjunto ao meio; a moda é o valor que mais se repete.$e$, '[]'::jsonb, 'média', $t$Mediana$t$),
  ('pcac26-cruz-r1-38', 'Estatística', $s$Moda$s$, $q$Conteúdo de apoio: Moda é o valor de maior frequência em um conjunto de dados.

No conjunto {2, 3, 3, 5, 3, 7, 5}, a moda é:
A) 2
B) 3
C) 5
D) 7
E) 4$q$, 'B', $e$Gabarito: B. O 3 aparece três vezes, mais que qualquer outro valor.

Exemplo: em {1, 1, 2, 3}, a moda é 1.

Macete: Moda = mais frequente. Pode haver mais de uma (bimodal).

Como diferenciar: Moda x média: a moda é um valor que aparece no conjunto; a média pode nem ser um dos dados.$e$, '[]'::jsonb, 'fácil', $t$Moda$t$),
  ('pcac26-cruz-r1-39', 'Estatística', $s$Desvio padrão$s$, $q$Conteúdo de apoio: Desvio padrão populacional = raiz quadrada da variância. Variância = média dos quadrados dos desvios em relação à média: σ² = Σ(x − μ)² / N.

Para o conjunto {2, 4, 4, 4, 5, 5, 7, 9}, considerado uma população, o desvio padrão é:
A) 1
B) 2
C) 3
D) 4
E) 5$q$, 'B', $e$Gabarito: B. Média = 40/8 = 5. Desvios ao quadrado: 9, 1, 1, 1, 0, 0, 4, 16, soma = 32; variância = 32/8 = 4; desvio padrão = 2.

Exemplo: {5, 5, 5} tem desvio padrão 0, porque não há dispersão.

Macete: Desvio padrão é a raiz da variância. Se todos os valores são iguais, vale zero.

Como diferenciar: Variância x desvio padrão: a variância está em unidade ao quadrado; o desvio padrão volta à unidade original.$e$, '[]'::jsonb, 'difícil', $t$Desvio padrão$t$),
  ('pcac26-cruz-r1-40', 'Estatística', $s$Média ponderada$s$, $q$Conteúdo de apoio: Média ponderada = Σ(valor × peso) / Σ(pesos).

Um candidato tirou 6 em uma prova de peso 2 e 8 em outra de peso 3. Sua média ponderada é:
A) 6,8
B) 7,0
C) 7,2
D) 7,5
E) 8,0$q$, 'C', $e$Gabarito: C. (6×2 + 8×3) / (2 + 3) = (12 + 24) / 5 = 36 / 5 = 7,2.

Exemplo: notas 10 (peso 1) e 5 (peso 1) dão média simples 7,5.

Macete: Multiplique cada nota pelo peso, some e divida pela soma dos pesos.

Como diferenciar: Média simples x ponderada: a simples dá o mesmo peso a todos; a ponderada valoriza quem tem peso maior.$e$, '[]'::jsonb, 'média', $t$Média ponderada$t$),
  ('pcac26-cruz-r1-41', 'Arquivologia', $s$Teoria das três idades$s$, $q$Conteúdo de apoio: Ciclo vital dos documentos: corrente (uso frequente), intermediário (uso esporádico, aguardando destino) e permanente (valor histórico, guarda definitiva).

Os documentos que perderam o uso frequente, mas ainda são guardados aguardando o cumprimento de prazos de guarda, estão na fase:
A) intermediária.
B) corrente.
C) permanente.
D) de eliminação imediata.
E) de arquivo setorial.$q$, 'A', $e$Gabarito: A. A fase intermediária é de uso esporádico e guarda temporária. A permanente é de guarda definitiva por valor histórico ou probatório.

Exemplo: contratos já encerrados, guardados até vencer o prazo legal de guarda.

Macete: Corrente = uso diário. Intermediária = espera. Permanente = história.

Como diferenciar: Arquivo intermediário x permanente: o primeiro é provisório; o segundo é definitivo.$e$, '[]'::jsonb, 'média', $t$Teoria das três idades$t$),
  ('pcac26-cruz-r1-42', 'Arquivologia', $s$Princípios arquivísticos$s$, $q$Conteúdo de apoio: Princípio da proveniência (ou respeito aos fundos): os documentos de uma mesma origem não devem ser misturados com os de outras origens.

O princípio arquivístico segundo o qual os documentos produzidos por uma instituição não devem ser misturados aos de outra é o da:
A) ordem original.
B) proveniência.
C) organicidade.
D) unicidade.
E) indivisibilidade.$q$, 'B', $e$Gabarito: B. Proveniência (respeito aos fundos) preserva a origem. A ordem original mantém a sequência em que o produtor arquivou os documentos.

Exemplo: documentos da Polícia Civil não se misturam aos da Secretaria de Fazenda no mesmo fundo.

Macete: Proveniência = de onde veio. Ordem original = como estava arrumado.

Como diferenciar: Proveniência x ordem original: a primeira separa por origem; a segunda mantém a organização interna do produtor.$e$, '[]'::jsonb, 'média', $t$Princípios arquivísticos$t$),
  ('pcac26-cruz-r1-43', 'Arquivologia', $s$Lei 8.159/1991$s$, $q$Conteúdo de apoio: Lei 8.159/91, art. 2º: consideram-se arquivos os conjuntos de documentos produzidos e recebidos por órgãos públicos, instituições de caráter público e entidades privadas, em decorrência do exercício de atividades específicas, bem como por pessoa física, qualquer que seja o suporte da informação ou a natureza dos documentos.

De acordo com a Lei nº 8.159/1991, arquivos são conjuntos de documentos:
A) produzidos apenas por órgãos públicos, em papel.
B) somente de valor histórico, guardados em caráter permanente.
C) produzidos e recebidos por órgãos públicos, entidades privadas ou pessoas físicas, em razão de suas atividades, qualquer que seja o suporte.
D) digitalizados, independentemente da origem.
E) de natureza exclusivamente administrativa.$q$, 'C', $e$Gabarito: C. A definição abrange público e privado, e qualquer suporte (papel, digital, imagem). Não se limita a documentos históricos.

Exemplo: o acervo de uma empresa privada e o de uma delegacia são arquivos.

Macete: Arquivo = produzido ou recebido por causa da atividade, em qualquer suporte.

Como diferenciar: Arquivo x biblioteca: o arquivo reúne documentos gerados na atividade; a biblioteca reúne publicações reunidas por seleção.$e$, jsonb_build_array(jsonb_build_object('title','Lei nº 8.159/1991, art. 2º','url','https://www.planalto.gov.br/ccivil_03/leis/l8159.htm')), 'média', $t$Lei 8.159/1991$t$),
  ('pcac26-cruz-r1-44', 'Arquivologia', $s$Gestão documental$s$, $q$Conteúdo de apoio: A tabela de temporalidade define prazos de guarda de cada tipo de documento e sua destinação final (eliminação ou guarda permanente).

O instrumento que estabelece os prazos de guarda dos documentos e sua destinação final é a:
A) planilha de empréstimos.
B) guia de remessa.
C) lista de verificação.
D) tabela de temporalidade.
E) relação de transferência.$q$, 'D', $e$Gabarito: D. A tabela de temporalidade fixa quanto tempo cada documento é guardado e se, ao fim, será eliminado ou preservado.

Exemplo: folha de ponto guardada por prazo X e depois eliminada, conforme a tabela.

Macete: Tabela de temporalidade = tempo de guarda + destino.

Como diferenciar: Tabela de temporalidade x plano de classificação: o plano organiza por função e assunto; a tabela define prazos.$e$, '[]'::jsonb, 'fácil', $t$Gestão documental$t$),
  ('pcac26-cruz-r1-45', 'Arquivologia', $s$Métodos de arquivamento$s$, $q$Conteúdo de apoio: Métodos básicos: alfabético (nomes), numérico, geográfico (locais) e ideográfico (assuntos).

O método em que os documentos são organizados pela ordem alfabética de cidades, estados ou países é o:
A) alfabético.
B) numérico simples.
C) ideográfico.
D) cronológico.
E) geográfico.$q$, 'E', $e$Gabarito: E. Geográfico ordena por lugar. O alfabético ordena por nome de pessoa ou instituição; o ideográfico, por assunto.

Exemplo: contratos arquivados por município: Feijó, Rio Branco, Tarauacá.

Macete: Geo = lugar. Ideo = assunto (ideia).

Como diferenciar: Geográfico x ideográfico: o primeiro usa o local; o segundo, o tema.$e$, '[]'::jsonb, 'fácil', $t$Métodos de arquivamento$t$),
  ('pcac26-cruz-r1-46', 'Tecnologia da Informação e Segurança da Informação', $s$Tríade da segurança (CID)$s$, $q$Conteúdo de apoio: Confidencialidade (só quem pode acessa), integridade (dados não alterados indevidamente) e disponibilidade (acesso quando necessário).

Um ataque de negação de serviço (DDoS) que deixa um sistema fora do ar compromete, principalmente, a:
A) disponibilidade.
B) confidencialidade.
C) integridade.
D) autenticidade.
E) irretratabilidade.$q$, 'A', $e$Gabarito: A. O DDoS sobrecarrega o serviço e impede o acesso legítimo, afetando a disponibilidade.

Exemplo: site da instituição que não abre porque recebeu milhões de acessos falsos.

Macete: CID: Confidencialidade (sigilo), Integridade (sem alteração), Disponibilidade (acesso).

Como diferenciar: Disponibilidade x integridade: a primeira trata de estar acessível; a segunda, de estar correto e sem alteração.$e$, '[]'::jsonb, 'fácil', $t$Tríade da segurança (CID)$t$),
  ('pcac26-cruz-r1-47', 'Tecnologia da Informação e Segurança da Informação', $s$Firewall$s$, $q$Conteúdo de apoio: Firewall é um sistema que filtra o tráfego de rede segundo regras de segurança, bloqueando ou permitindo conexões.

Em segurança de redes, o firewall tem como função principal:
A) recuperar arquivos apagados acidentalmente.
B) filtrar o tráfego de rede conforme regras de segurança definidas.
C) aumentar a velocidade de download.
D) guardar senhas dos usuários em texto aberto.
E) criar cópias de segurança automáticas.$q$, 'B', $e$Gabarito: B. O firewall controla o que entra e sai da rede, conforme regras. Não faz backup, não acelera a rede e não guarda senhas.

Exemplo: regra que bloqueia acessos externos à porta de administração do servidor.

Macete: Firewall = porteiro da rede, com lista de regras.

Como diferenciar: Firewall x antivírus: o firewall controla o tráfego; o antivírus detecta e remove programas maliciosos.$e$, '[]'::jsonb, 'fácil', $t$Firewall$t$),
  ('pcac26-cruz-r1-48', 'Tecnologia da Informação e Segurança da Informação', $s$Criptografia simétrica$s$, $q$Conteúdo de apoio: Na criptografia simétrica, a mesma chave cifra e decifra. É rápida, mas exige que as partes compartilhem a chave com segurança.

A principal característica da criptografia simétrica é:
A) o uso de um par de chaves, pública e privada.
B) a ausência de qualquer chave.
C) o uso da mesma chave para cifrar e decifrar.
D) a impossibilidade de decifrar a mensagem.
E) o uso exclusivo de certificado digital.$q$, 'C', $e$Gabarito: C. Simétrica = uma só chave. O par de chaves é da criptografia assimétrica.

Exemplo: AES é um algoritmo simétrico; RSA é assimétrico.

Macete: Simétrica = 1 chave. Assimétrica = 2 chaves.

Como diferenciar: Simétrica x assimétrica: a primeira é mais rápida, mas tem o problema da distribuição da chave; a segunda resolve a distribuição, mas é mais lenta.$e$, '[]'::jsonb, 'média', $t$Criptografia simétrica$t$),
  ('pcac26-cruz-r1-49', 'Tecnologia da Informação e Segurança da Informação', $s$Malwares$s$, $q$Conteúdo de apoio: Ransomware cifra os dados da vítima e exige resgate para liberar. Worm se propaga sozinho pela rede; trojan se disfarça de programa útil; spyware espiona.

O malware que sequestra dados do usuário, cifrando-os e exigindo pagamento para liberá-los, é o:
A) worm.
B) spyware.
C) adware.
D) ransomware.
E) rootkit.$q$, 'D', $e$Gabarito: D. Ransomware = sequestro de dados com pedido de resgate. Worm se espalha; spyware coleta informações; adware exibe anúncios.

Exemplo: tela avisando que os arquivos foram cifrados e que é preciso pagar para recuperá-los.

Macete: Ransom = resgate.

Como diferenciar: Ransomware x spyware: o primeiro bloqueia e pede resgate; o segundo observa e rouba informações.$e$, '[]'::jsonb, 'fácil', $t$Malwares$t$),
  ('pcac26-cruz-r1-50', 'Tecnologia da Informação e Segurança da Informação', $s$Assinatura digital$s$, $q$Conteúdo de apoio: A assinatura digital garante autenticidade, integridade e não repúdio. Não garante, por si só, o sigilo (confidencialidade).

A assinatura digital NÃO tem como finalidade garantir:
A) a autenticidade do remetente.
B) a integridade do documento.
C) o não repúdio.
D) a identificação de quem assinou.
E) a confidencialidade do conteúdo.$q$, 'E', $e$Gabarito: E. Assinar não esconde o conteúdo; para sigilo, é preciso cifrar a mensagem. As demais propriedades a assinatura digital oferece.

Exemplo: um PDF assinado digitalmente pode ser lido por qualquer pessoa, mas se alguém alterar uma vírgula a assinatura deixa de ser válida.

Macete: Assinar = provar quem é e que não mudou. Cifrar = esconder.

Como diferenciar: Assinatura digital x criptografia: a assinatura prova origem e integridade; a criptografia protege o sigilo.$e$, '[]'::jsonb, 'média', $t$Assinatura digital$t$)
)
insert into public.curated_question_catalog
  (source_id, syllabus_topic_id, external_item_key, contest_name, contest_year, career_name, exam_board, subject, subtopic, question_text, official_answer, explanation, legal_basis, difficulty, content_status, is_original, law_version_checked_at, tested_topic)
select ed.source_id,
       (select t.id from public.syllabus_topics t where t.edition_id = ed.edition_id and t.discipline = q.discipline order by t.topic_order limit 1),
       q.external_item_key, 'Polícia Civil do Acre', 2026, 'Oficial Investigador de Polícia', 'IDECAN', q.discipline, q.subtopic,
       q.question_text, q.official_answer, q.explanation, q.legal_basis, q.difficulty, 'active', true, now(), q.tested_topic
from q cross join edition ed
where ed.source_id is not null
  and exists (select 1 from public.syllabus_topics t where t.edition_id = ed.edition_id and t.discipline = q.discipline)
  and not exists (select 1 from public.curated_question_catalog c where c.source_id = ed.source_id and c.external_item_key = q.external_item_key);

commit;

-- Conferência (rode depois): deve listar 50 linhas.
-- select count(*) from public.curated_question_catalog where external_item_key like 'pcac26-cruz-r1-%';
