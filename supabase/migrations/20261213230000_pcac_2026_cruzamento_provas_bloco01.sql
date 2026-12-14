-- PC-AC 2026 (IDECAN) – Bloco 01 de questões autorais de treino, prioridade 1 do cruzamento das provas de Polícia Civil de 2026.
-- Enunciados originais (nenhum texto de prova de banca). Vinculadas ao edital ativo do Oficial Investigador via syllabus_topics.
-- O número da questão (NC-XXXXXXXX) é atribuído automaticamente pelo gatilho assign_question_short_code.
-- Repetição é bloqueada pelo guarda de duplicidade da plataforma; este script também é idempotente (não reinsere a mesma chave).
begin;

with edition as (
  select e.id as edition_id, e.source_id
  from public.syllabus_editions e
  where e.contest_name = 'Polícia Civil do Acre' and e.role_name = 'Oficial Investigador de Polícia' and e.contest_year = 2026
  limit 1
),
q(external_item_key, discipline, subtopic, question_text, official_answer, explanation, legal_basis, difficulty, tested_topic) as (values
  ('pcac26-cruz-b01-01', 'Noções de Informática', $s$Redes, internet e protocolos$s$, $q$Conteúdo de apoio: DNS (Domain Name System) traduz nomes de domínio, fáceis de lembrar, em endereços IP, que as máquinas usam para se localizar. Exemplo: ao digitar um endereço de site, o computador consulta o DNS para descobrir o IP do servidor, e só depois abre a conexão. O DHCP entrega endereço IP automático à máquina que entra na rede; o HTTP/HTTPS carrega as páginas; o SMTP envia e-mail.

Um investigador digita o endereço de um portal de transparência no navegador. Antes de a página abrir, o computador precisa descobrir qual é o endereço IP do servidor que hospeda esse portal. O serviço responsável por converter o nome do domínio em endereço IP é o
A) DHCP.
B) DNS.
C) SMTP.
D) FTP.
E) HTTPS.$q$, 'B', $e$Gabarito: B. O DNS funciona como a lista telefônica da internet: recebe o nome e devolve o número (IP). Os demais protocolos têm outra função: DHCP configura o endereço da máquina, SMTP envia e-mails, FTP transfere arquivos e HTTPS transporta páginas de forma criptografada.

Exemplo: você digita um site de notícias; o DNS devolve o IP do servidor, como uma agenda que troca o nome do contato pelo telefone.

Macete: Nome vira número = DNS. Quem distribui endereço sozinho = DHCP. Quem envia e-mail = SMTP.

Como diferenciar: DNS x DHCP: o DNS traduz nomes em IP; o DHCP entrega o IP ao computador.$e$, '[]'::jsonb, 'fácil', $t$Redes, internet e protocolos$t$),
  ('pcac26-cruz-b01-02', 'Noções de Informática', $s$Segurança da informação, malware e golpes$s$, $q$Conteúdo de apoio: Phishing é a fraude em que o golpista se passa por uma instituição de confiança, por e-mail, mensagem ou site falso, para fazer a vítima entregar senhas, dados ou instalar programas. Sinais comuns: urgência, link com endereço diferente do oficial, anexo inesperado e pedido de senha. Exemplo: e-mail dizendo que a conta será bloqueada em 2 horas e trazendo um botão para 'confirmar a senha'. Conduta correta: não clicar, acessar o serviço pelo endereço oficial digitado à mão e comunicar o setor de segurança.

Uma servidora de uma delegacia recebe um e-mail que aparenta ser do setor de TI do órgão, informando que a caixa postal será bloqueada em duas horas, a menos que ela clique em um link e confirme usuário e senha. O endereço do remetente é parecido com o do órgão, mas escrito de forma ligeiramente diferente. A conduta mais adequada é
A) clicar no link e confirmar os dados, para evitar o bloqueio da caixa postal.
B) encaminhar a mensagem a todos os colegas, para que também confirmem os dados a tempo.
C) responder ao e-mail pedindo que o remetente confirme que a mensagem é verdadeira.
D) não clicar no link, não informar dados e comunicar o setor de segurança da informação pelo canal oficial.
E) baixar o antivírus indicado no corpo da mensagem e só então acessar o link.$q$, 'D', $e$Gabarito: D. A mensagem reúne os sinais clássicos de phishing: urgência, pedido de senha e remetente com endereço falso. A conduta segura é não interagir com o conteúdo e avisar o setor responsável. Responder confirma ao golpista que o endereço está ativo; encaminhar espalha o golpe.

Exemplo: um e-mail "sua conta será bloqueada em 2 horas, clique aqui" deve ser apagado e comunicado à segurança, nunca respondido.

Macete: Urgência + pedido de senha + link = suspeite. Nunca resolva pelo link do e-mail; use o canal oficial.

Como diferenciar: Phishing x malware: phishing engana a pessoa; malware é o programa malicioso que pode vir junto.$e$, '[]'::jsonb, 'média', $t$Segurança da informação, malware e golpes$t$),
  ('pcac26-cruz-b01-03', 'Raciocínio Lógico', $s$Lógica de problemas (verdades e mentiras)$s$, $q$Conteúdo de apoio: Em problemas com afirmações verdadeiras e falsas, teste cada hipótese: suponha que um dos suspeitos seja o culpado e conte quantas afirmações ficam verdadeiras. A hipótese correta é a única que respeita a regra dada no enunciado. Exemplo resolvido: se a regra diz que só uma afirmação é verdadeira, descarte toda hipótese que gere duas ou nenhuma.

Exatamente um entre três investigados, Ana, Bruno e Carla, cometeu um furto. Em depoimento, Ana disse: 'Foi o Bruno.' Bruno disse: 'A Ana está mentindo.' Carla disse: 'Não fui eu.' Sabe-se que apenas uma das três declarações é verdadeira. Com base nessas informações, o autor do furto foi
A) Ana.
B) Bruno.
C) Carla.
D) Ana ou Bruno, indistintamente.
E) impossível de determinar.$q$, 'C', $e$Gabarito: C. Teste as três hipóteses. Se a culpada fosse Ana: a fala de Ana é falsa, a de Bruno ('Ana mente') é verdadeira e a de Carla é verdadeira, ou seja, duas verdadeiras. Se o culpado fosse Bruno: a fala de Ana é verdadeira, a de Bruno é falsa e a de Carla é verdadeira, de novo duas. Se a culpada fosse Carla: Ana falsa, Bruno verdadeira e Carla falsa, exatamente uma verdadeira. Só essa hipótese respeita a regra.

Exemplo: se só uma afirmação pode ser verdadeira, teste cada suspeito como culpado e fique com a hipótese que gera exatamente uma verdade.

Macete: Teste cada suspeito como culpado e conte as verdades. Fique com a única hipótese que bate com o número de verdades do enunciado.

Como diferenciar: Quando duas falas se contradizem diretamente (uma afirma o que a outra nega), uma delas é necessariamente verdadeira e a outra falsa.$e$, '[]'::jsonb, 'média', $t$Lógica de problemas (verdades e mentiras)$t$),
  ('pcac26-cruz-b01-04', 'Contabilidade Geral e Análise Financeira', $s$Patrimônio e equação patrimonial$s$, $q$Conteúdo de apoio: Equação fundamental do patrimônio: Ativo = Passivo + Patrimônio Líquido. Ativo são os bens e direitos; Passivo, as obrigações; Patrimônio Líquido, o que sobra para os donos (PL = Ativo − Passivo). Exemplo resolvido: ativo de R$ 400 mil e passivo de R$ 150 mil dão PL de R$ 250 mil. Uma compra a prazo aumenta o ativo e o passivo no mesmo valor, e o PL não muda.

Uma empresa investigada possui ativo total de R$ 500.000,00 e passivo total de R$ 320.000,00. Em seguida, ela compra uma máquina por R$ 50.000,00, a prazo, sem outros efeitos. Após essa operação, o patrimônio líquido da empresa é de
A) R$ 130.000,00.
B) R$ 180.000,00.
C) R$ 230.000,00.
D) R$ 550.000,00.
E) R$ 370.000,00.$q$, 'B', $e$Gabarito: B. Antes da compra: PL = 500.000 − 320.000 = 180.000. A compra a prazo soma 50.000 ao ativo (máquina) e 50.000 ao passivo (dívida com o fornecedor). Ativo = 550.000 e passivo = 370.000, logo o PL continua 180.000. Os valores 550.000 e 370.000 aparecem como armadilha: são o novo ativo e o novo passivo, não o PL.

Exemplo: ativo 400 e passivo 150 dão PL 250; comprar a prazo um bem de 50 deixa ativo 450, passivo 200 e PL continua 250.

Macete: Compra a prazo mexe nos dois lados (ativo e passivo) e não altera o PL. Só lucro, prejuízo e aporte dos sócios mudam o PL.

Como diferenciar: Compra à vista: um ativo (caixa) diminui e outro (máquina) aumenta; o total do ativo e o PL não mudam.$e$, '[]'::jsonb, 'média', $t$Patrimônio e equação patrimonial$t$),
  ('pcac26-cruz-b01-05', 'Noções de Direito Penal e Processual Penal', $s$Provas, cadeia de custódia e busca$s$, $q$Conteúdo de apoio: A cadeia de custódia é o conjunto de procedimentos que documenta a história cronológica do vestígio, da identificação até o descarte, para garantir sua autenticidade (CPP, arts. 158-A e seguintes). Etapas: reconhecimento, isolamento, fixação, coleta, acondicionamento, transporte, recebimento, processamento, armazenamento e descarte. A fixação é a descrição detalhada do vestígio como foi encontrado, com fotografias, filmagem ou croqui. Exemplo: antes de recolher uma arma achada no local, o perito a fotografa e anota sua posição.

Em um local de crime, a equipe pericial fotografa um aparelho celular exatamente na posição em que foi encontrado, elabora um croqui da cena e registra por escrito sua localização e seu estado. Na sistemática da cadeia de custódia prevista no Código de Processo Penal, essa etapa corresponde à
A) coleta.
B) fixação.
C) acondicionamento.
D) reconhecimento.
E) armazenamento.$q$, 'B', $e$Gabarito: B. Fixar é registrar o vestígio como ele foi achado, com descrição detalhada, fotografias, filmagem ou croqui, antes de qualquer movimentação. A coleta é o recolhimento em si; o acondicionamento é a embalagem individualizada; o reconhecimento é a identificação de um elemento como potencial vestígio; o armazenamento é a guarda em local apropriado.

Exemplo: antes de recolher uma arma achada no local, o perito a fotografa e anota a posição; isso é a fixação, anterior à coleta.

Macete: Fixação = 'fotografar e descrever antes de mexer'. Se tocou e recolheu, já é coleta.

Como diferenciar: Reconhecimento x fixação: reconhecer é perceber que aquilo pode ser prova; fixar é registrar como está.$e$, jsonb_build_array(jsonb_build_object('title','Código de Processo Penal, arts. 158-A e 158-B','url','https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm')), 'média', $t$Provas, cadeia de custódia e busca$t$)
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

-- Conferência (rode depois): deve listar 5 linhas, cada uma com seu código NC-XXXXXXXX.
-- select c.external_item_key, c.subject, s.code from public.curated_question_catalog c
--   left join public.question_short_codes s on s.question_table = 'curated_question_catalog' and s.question_id = c.id
--  where c.external_item_key like 'pcac26-cruz-b01-%' order by 1;
