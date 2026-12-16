-- PC-AC 2026 (IDECAN) - Ampliação 'v1': 111 questões autorais de treino por conteúdo do edital (Oficial Investigador).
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
  ('pcac26-ampl-v1-001', $s$Análise de Dados e Informações$s$, $s$Métodos de análise (fatos, inferências, hipóteses)$s$, $q$Conteúdo de apoio: Em análise de inteligência, fato é o que foi observado e comprovado; inferência é a conclusão tirada a partir dos fatos; hipótese é uma explicação provisória que ainda precisa ser testada. Exemplo: "o veículo foi visto na cena" é fato; "o dono do veículo estava no local" é inferência; "o dono participou do crime" é hipótese.

Um analista recebe o relatório de uma diligência. Assinale a alternativa que apresenta uma HIPÓTESE, e não um fato.
A) O suspeito foi filmado entrando na loja às 14h12.
B) A vítima registrou a ocorrência às 16h.
C) A câmera da loja registrou o horário de forma contínua.
D) O cartão da vítima foi usado em um caixa eletrônico às 14h40.
E) O suspeito usou o cartão da vítima para financiar a fuga.$q$, 'E', $e$Gabarito: E. Usar o cartão para financiar a fuga é uma explicação provável, ainda não comprovada; as demais alternativas descrevem registros objetivos.

Macete: Fato = prova direta; se aparece "provavelmente", "para" (finalidade) ou "porque" sem prova, desconfie: é hipótese.$e$, '[]'::jsonb, 'fácil', $t$Métodos de análise (fatos, inferências, hipóteses)$t$),
  ('pcac26-ampl-v1-002', $s$Análise de Dados e Informações$s$, $s$Métodos de análise (fatos, inferências, hipóteses)$s$, $q$Conteúdo de apoio: Uma boa hipótese deve ser testável, isto é, deve existir alguma informação que possa confirmá-la ou refutá-la. A análise de hipóteses concorrentes compara várias explicações e procura as evidências que enfraquecem cada uma, e não apenas as que a confirmam.

Ao conduzir a análise de hipóteses concorrentes, o analista deve, prioritariamente,
A) procurar evidências que refutem cada hipótese e manter as que resistirem melhor aos testes.
B) considerar verdadeira a hipótese com maior número de defensores.
C) descartar as hipóteses que contrariem a opinião do chefe da investigação.
D) escolher a hipótese mais antiga e buscar apenas dados que a confirmem.
E) evitar registrar as hipóteses descartadas para não poluir o relatório.$q$, 'A', $e$Gabarito: A. O método valoriza a refutação: a hipótese que melhor resiste às evidências contrárias é a mais sólida. Buscar só confirmação gera viés.

Macete: Confirmar é fácil, refutar é que filtra: na dúvida, escolha a alternativa que manda testar contra a hipótese.$e$, '[]'::jsonb, 'média', $t$Métodos de análise (fatos, inferências, hipóteses)$t$),
  ('pcac26-ampl-v1-003', $s$Análise de Dados e Informações$s$, $s$Métodos de análise (fatos, inferências, hipóteses)$s$, $q$Conteúdo de apoio: Viés de confirmação é a tendência de valorizar as informações que combinam com a crença inicial e ignorar as que a contrariam. Ele compromete a imparcialidade da análise.

Um analista, convencido desde o início de que o crime foi cometido por um ex-funcionário, descarta três registros que indicam outro autor e destaca apenas os que reforçam sua ideia. Esse comportamento caracteriza
A) cruzamento de dados.
B) análise temporal.
C) viés de confirmação.
D) inferência dedutiva rigorosa.
E) triangulação de fontes.$q$, 'C', $e$Gabarito: C. O analista seleciona apenas o que confirma a crença inicial, que é o conceito de viés de confirmação.

Macete: Viés = olhar torto para um lado só; a cura é a triangulação (várias fontes) e a análise de hipóteses concorrentes.$e$, '[]'::jsonb, 'média', $t$Métodos de análise (fatos, inferências, hipóteses)$t$),
  ('pcac26-ampl-v1-004', $s$Análise de Dados e Informações$s$, $s$Análise de vínculos$s$, $q$Conteúdo de apoio: Na análise de vínculos, cada pessoa, empresa, telefone ou endereço é um nó (entidade) e cada relação entre eles é uma aresta (vínculo). O gráfico resultante mostra quem se liga a quem e quais nós concentram mais ligações.

Em um diagrama de vínculos de uma organização criminosa, um nó que se conecta a muitos outros e funciona como ponte entre grupos diferentes tende a ser, para o analista,
A) um registro duplicado que deve ser apagado.
B) um indício de que o grupo não possui hierarquia.
C) um possível intermediário ou líder, merecendo atenção prioritária.
D) um dado irrelevante, por estar no centro do gráfico.
E) uma prova definitiva de culpa de todos os demais nós.$q$, 'C', $e$Gabarito: C. Nós com alta centralidade e papel de ponte indicam intermediários ou lideranças, mas isso é indício a ser verificado, e não prova de culpa.

Macete: Muitos fios chegando = nó central; olhe para ele primeiro, mas lembre: vínculo não é condenação.$e$, '[]'::jsonb, 'difícil', $t$Análise de vínculos$t$),
  ('pcac26-ampl-v1-005', $s$Análise de Dados e Informações$s$, $s$Análise de vínculos$s$, $q$Conteúdo de apoio: A matriz de associação é uma tabela em que linhas e colunas listam as mesmas entidades e cada célula marca se há ligação entre elas. Ela organiza os vínculos antes de desenhar o gráfico.

A principal função de uma matriz de associação na análise de vínculos é
A) substituir a necessidade de comprovar os vínculos.
B) organizar em tabela quais entidades se relacionam entre si, para posterior construção do gráfico de vínculos.
C) registrar o horário em que cada ligação telefônica ocorreu.
D) mapear a localização geográfica das entidades investigadas.
E) calcular a média e o desvio padrão dos dados coletados.$q$, 'B', $e$Gabarito: B. A matriz cruza as entidades em linhas e colunas e indica as relações existentes. Horário e local são outras análises (temporal e geográfica).

Macete: Matriz = tabela quadrada de quem-com-quem; gráfico = o desenho dessa tabela.$e$, '[]'::jsonb, 'fácil', $t$Análise de vínculos$t$),
  ('pcac26-ampl-v1-006', $s$Análise de Dados e Informações$s$, $s$Análise de vínculos$s$, $q$Conteúdo de apoio: Vínculo confirmado decorre de documento, registro ou testemunho verificado; vínculo suposto decorre de indício não confirmado. O relatório deve distinguir os dois, geralmente com linha contínua e linha tracejada.

No gráfico de vínculos, o analista usa linha tracejada entre duas pessoas. A convenção mais usual para esse traçado é indicar
A) ligação familiar comprovada.
B) ligação encerrada há mais de um ano.
C) ligação confirmada por documento oficial.
D) ligação ainda não confirmada, baseada em indício.
E) ligação entre pessoa e empresa registrada.$q$, 'D', $e$Gabarito: D. Convencionalmente, linha contínua indica vínculo confirmado e linha tracejada indica vínculo suposto, o que preserva a transparência do grau de certeza.

Macete: Contínua = certeza; tracejada = "talvez".$e$, '[]'::jsonb, 'média', $t$Análise de vínculos$t$),
  ('pcac26-ampl-v1-007', $s$Análise de Dados e Informações$s$, $s$Análise temporal$s$, $q$Conteúdo de apoio: A linha do tempo (cronologia) ordena os eventos por data e hora, permitindo identificar sequência, intervalos, padrões e contradições entre versões. A análise temporal também revela rotinas, como horários recorrentes de deslocamento.

Ao montar a linha do tempo de um caso, o analista percebe que o álibi apresentado pelo suspeito indica sua presença em outra cidade no horário em que seu celular se conectou a uma antena próxima ao local do crime. A principal contribuição da análise temporal, nesse caso, foi
A) comprovar a autoria do crime sem necessidade de outras provas.
B) eliminar a necessidade de ouvir testemunhas.
C) calcular o valor do prejuízo da vítima.
D) identificar uma contradição entre a versão apresentada e os registros cronológicos.
E) definir a pena aplicável.$q$, 'D', $e$Gabarito: D. A cronologia permitiu confrontar o álibi com o registro de conexão e revelar uma contradição, que orienta novas diligências, mas não prova sozinha a autoria.

Macete: Tempo + lugar batendo = coerência; tempo + lugar em choque = contradição a investigar.$e$, '[]'::jsonb, 'média', $t$Análise temporal$t$),
  ('pcac26-ampl-v1-008', $s$Análise de Dados e Informações$s$, $s$Análise temporal$s$, $q$Conteúdo de apoio: Padrão de vida (ou rotina) é o conjunto de comportamentos que se repetem no tempo. Quebra de padrão é uma mudança brusca em relação à rotina e costuma merecer atenção especial do analista.

Um alvo monitorado sempre saía de casa às 7h e retornava às 18h. Em determinada semana, deixou de sair pela manhã e passou a se deslocar apenas à noite. Para o analista, esse comportamento é um exemplo de
A) prova de crime.
B) quebra de padrão, que merece verificação.
C) erro de digitação dos dados.
D) irrelevância, pois rotinas não importam.
E) vínculo societário.$q$, 'B', $e$Gabarito: B. A mudança abrupta em relação à rotina é quebra de padrão: não prova crime, mas sinaliza que algo mudou e deve ser investigado.

Macete: Rotina estabelecida + mudança súbita = quebra de padrão (alerta, não condenação).$e$, '[]'::jsonb, 'difícil', $t$Análise temporal$t$),
  ('pcac26-ampl-v1-009', $s$Análise de Dados e Informações$s$, $s$Análise temporal$s$, $q$Conteúdo de apoio: Em um evento de tempo, é importante verificar o fuso horário e o horário de verão das fontes, pois registros de sistemas diferentes podem estar em horários distintos e gerar leitura errada da sequência dos fatos.

Duas fontes registram o mesmo evento, uma em horário de Brasília e outra em horário do Acre (duas horas a menos, no período considerado). Para comparar corretamente os registros, o analista deve
A) descartar a fonte do Acre.
B) ignorar a diferença, pois não influencia a sequência.
C) considerar apenas a fonte de horário mais recente.
D) padronizar os horários para um mesmo fuso antes de ordenar os eventos.
E) somar os dois horários e dividir por dois.$q$, 'D', $e$Gabarito: D. Sem padronizar o fuso, a ordem dos eventos pode ser invertida. A normalização é etapa básica da análise temporal.

Macete: Antes de ordenar no tempo, coloque todo mundo no mesmo relógio.$e$, '[]'::jsonb, 'fácil', $t$Análise temporal$t$),
  ('pcac26-ampl-v1-010', $s$Análise de Dados e Informações$s$, $s$Registros de comunicação$s$, $q$Conteúdo de apoio: Os registros de comunicação (extratos de chamadas, mensagens e conexões) mostram origem, destino, data, hora e duração, mas não revelam, por si, o conteúdo da conversa. O acesso ao conteúdo ou aos dados protegidos exige ordem judicial, conforme a legislação.

Em uma análise de registros de chamadas, a informação que o extrato normalmente permite obter é
A) o conteúdo integral das conversas.
B) origem, destino, data, hora e duração das chamadas.
C) as senhas dos aparelhos envolvidos.
D) as mensagens apagadas pelo usuário.
E) a opinião dos interlocutores sobre os fatos.$q$, 'B', $e$Gabarito: B. O extrato registra metadados da comunicação, e não o conteúdo, que depende de interceptação ou acesso autorizado judicialmente.

Macete: Extrato = quem, quando, quanto tempo. Conteúdo = ordem judicial.$e$, '[]'::jsonb, 'média', $t$Registros de comunicação$t$),
  ('pcac26-ampl-v1-011', $s$Análise de Dados e Informações$s$, $s$Registros de comunicação$s$, $q$Conteúdo de apoio: A frequência de contatos entre números ajuda a identificar quais ligações são mais fortes. Contatos curtos e repetidos em horários próximos a um evento podem indicar coordenação.

Ao verificar que três números trocaram diversas chamadas curtas nos minutos anteriores a um roubo, mas não se comunicaram nos dias anteriores, o analista pode levantar a hipótese de
A) erro de leitura do extrato, que deve ser descartado.
B) parentesco entre os usuários.
C) condenação automática dos três titulares.
D) inexistência de qualquer relação entre os números.
E) coordenação entre os usuários para o evento, a ser confirmada com outras fontes.$q$, 'E', $e$Gabarito: E. O padrão sugere coordenação momentânea, mas é só hipótese e exige confirmação, pois titularidade e uso do número podem divergir.

Macete: Contato curto + próximo ao fato = suspeita de combinação; ainda assim, só hipótese.$e$, '[]'::jsonb, 'média', $t$Registros de comunicação$t$),
  ('pcac26-ampl-v1-012', $s$Análise de Dados e Informações$s$, $s$Registros de comunicação$s$, $q$Conteúdo de apoio: Cada registro de conexão associa um aparelho a uma estação rádio-base (antena). A localização por antena é aproximada, indicando a área de cobertura, e não o ponto exato em que o aparelho estava.

Sobre a localização obtida por meio de antenas de telefonia móvel, é correto afirmar que ela
A) indica o ponto exato em que o aparelho se encontrava.
B) dispensa a análise de outros dados.
C) só é possível para aparelhos desligados.
D) revela a identidade do usuário.
E) indica a região de cobertura da antena utilizada, portanto com precisão aproximada.$q$, 'E', $e$Gabarito: E. A antena cobre uma área, de modo que o dado informa região aproximada. Precisão maior exige outras fontes.

Macete: Antena = bairro/região; GPS = ponto. Não confunda.$e$, '[]'::jsonb, 'difícil', $t$Registros de comunicação$t$),
  ('pcac26-ampl-v1-013', $s$Análise de Dados e Informações$s$, $s$Cruzamento e comparação de informações$s$, $q$Conteúdo de apoio: Cruzar informações é comparar dados de fontes diferentes para encontrar coincidências ou divergências. A triangulação confirma um dado por pelo menos três fontes independentes, aumentando a confiabilidade.

A técnica que consiste em confirmar uma informação a partir de diferentes fontes independentes entre si é denominada
A) triangulação.
B) criptografia.
C) tabulação.
D) compactação.
E) indexação.$q$, 'A', $e$Gabarito: A. Triangulação é a conferência por múltiplas fontes independentes, o que reduz o risco de erro ou manipulação.

Macete: Três pontos formam um triângulo: três fontes independentes confirmam o dado.$e$, '[]'::jsonb, 'fácil', $t$Cruzamento e comparação de informações$t$),
  ('pcac26-ampl-v1-014', $s$Análise de Dados e Informações$s$, $s$Cruzamento e comparação de informações$s$, $q$Conteúdo de apoio: Na comparação de bases de dados, um identificador comum (como CPF, placa ou número do processo) permite ligar registros de bases distintas. Identificadores com erros ou formatos diferentes devem ser padronizados antes do cruzamento.

Para cruzar duas planilhas que registram a mesma placa de veículo, uma com hífen (ABC-1234) e outra sem (ABC1234), o procedimento mais adequado é
A) somar os valores das duas colunas.
B) padronizar o formato da placa nas duas bases antes de cruzar.
C) cruzar diretamente, pois o sistema reconhece sozinho a equivalência.
D) apagar a planilha com maior número de linhas.
E) considerar que são veículos diferentes.$q$, 'B', $e$Gabarito: B. Sem padronização, os registros iguais não são reconhecidos como tal e o cruzamento falha em encontrar coincidências.

Macete: Antes de cruzar, limpe e padronize: mesma chave, mesmo formato.$e$, '[]'::jsonb, 'média', $t$Cruzamento e comparação de informações$t$),
  ('pcac26-ampl-v1-015', $s$Análise de Dados e Informações$s$, $s$Cruzamento e comparação de informações$s$, $q$Conteúdo de apoio: Falso positivo é a indicação de coincidência que não é real; falso negativo é a coincidência real que não foi detectada. Homônimos (pessoas com o mesmo nome) são fonte comum de falso positivo.

Ao cruzar nomes de duas listas, o analista encontra "José da Silva" em ambas e conclui, de imediato, que se trata da mesma pessoa. Essa conclusão apressada pode gerar
A) falso positivo, por causa de homônimos.
B) normalização de horário.
C) falso negativo, por ausência de dados.
D) criptografia reversa.
E) triangulação.$q$, 'A', $e$Gabarito: A. Nomes comuns se repetem, e coincidência apenas de nome não comprova identidade; é preciso outro identificador (CPF, data de nascimento, filiação).

Macete: Mesmo nome não é mesma pessoa: confirme com um segundo dado.$e$, '[]'::jsonb, 'média', $t$Cruzamento e comparação de informações$t$),
  ('pcac26-ampl-v1-016', $s$Análise de Dados e Informações$s$, $s$Organização e tratamento de dados$s$, $q$Conteúdo de apoio: O tratamento de dados envolve coleta, limpeza (remoção de duplicidades e erros), padronização, classificação e armazenamento. Dados limpos e padronizados são pré-requisito para qualquer análise confiável.

Na etapa de limpeza de uma base de dados investigativos, é adequado
A) remover duplicidades e corrigir erros evidentes de digitação, preservando os dados originais.
B) alterar datas para que a cronologia fique coerente.
C) excluir os registros que contrariam a hipótese principal.
D) misturar fontes sem registrar a origem.
E) apagar a base original após a análise.$q$, 'A', $e$Gabarito: A. A limpeza remove duplicidade e corrige erros, mas deve preservar a base original e documentar o que foi alterado, para garantir a rastreabilidade.

Macete: Limpar não é manipular: corrija o erro, guarde o original e documente.$e$, '[]'::jsonb, 'difícil', $t$Organização e tratamento de dados$t$),
  ('pcac26-ampl-v1-017', $s$Análise de Dados e Informações$s$, $s$Organização e tratamento de dados$s$, $q$Conteúdo de apoio: Dados estruturados estão organizados em linhas e colunas (como planilhas e bancos de dados); dados não estruturados não seguem um modelo fixo (como textos livres, áudios, imagens e vídeos).

São exemplos de dados não estruturados:
A) conversas de áudio, imagens e textos livres de relatórios.
B) uma planilha com colunas de nome, CPF e data.
C) a tabela de um banco de dados relacional.
D) uma matriz de associação.
E) um cadastro com campos obrigatórios.$q$, 'A', $e$Gabarito: A. Áudio, imagem e texto livre não têm modelo fixo de campos. Planilhas, tabelas e cadastros são estruturados.

Macete: Cabe numa tabela? Estruturado. Precisa ser "lido" ou "ouvido"? Não estruturado.$e$, '[]'::jsonb, 'fácil', $t$Organização e tratamento de dados$t$),
  ('pcac26-ampl-v1-018', $s$Análise de Dados e Informações$s$, $s$Organização e tratamento de dados$s$, $q$Conteúdo de apoio: Metadados são dados que descrevem outros dados, como a data de criação, o autor e o tamanho de um arquivo. Registrar a fonte, a data de obtenção e o grau de confiabilidade de cada dado é boa prática de organização.

Registrar, para cada informação coletada, sua fonte, a data de obtenção e o grau de confiabilidade atende principalmente à finalidade de
A) tornar o relatório mais extenso.
B) impedir que outros analistas tenham acesso.
C) alterar o conteúdo original.
D) substituir a necessidade de checar os fatos.
E) permitir avaliar a qualidade da informação e rastrear sua origem.$q$, 'E', $e$Gabarito: E. Esses registros permitem avaliar a confiabilidade e rastrear a origem, o que sustenta a análise e a eventual prova.

Macete: Sem fonte e data, o dado vira boato; com fonte e data, vira informação rastreável.$e$, '[]'::jsonb, 'média', $t$Organização e tratamento de dados$t$),
  ('pcac26-ampl-v1-019', $s$Análise de Dados e Informações$s$, $s$Produção de informações analíticas$s$, $q$Conteúdo de apoio: O produto analítico (relatório, informe ou nota) deve ser claro, objetivo, preciso e oportuno, identificando fonte, grau de confiabilidade e a diferença entre fatos e avaliações do analista. A linguagem deve evitar adjetivos e termos imprecisos.

Qual característica NÃO é desejável em um relatório analítico?
A) Linguagem opinativa sem indicação de fonte.
B) Clareza.
C) Distinção entre fato e avaliação.
D) Oportunidade.
E) Objetividade.$q$, 'A', $e$Gabarito: A. Opinião sem fonte compromete a credibilidade do produto. Clareza, objetividade, oportunidade e separação entre fato e avaliação são qualidades esperadas.

Macete: Pergunta "NÃO desejável": procure o defeito (opinião sem base).$e$, '[]'::jsonb, 'média', $t$Produção de informações analíticas$t$),
  ('pcac26-ampl-v1-020', $s$Análise de Dados e Informações$s$, $s$Produção de informações analíticas$s$, $q$Conteúdo de apoio: Ao concluir o relatório, o analista deve indicar o grau de certeza de suas conclusões (por exemplo: confirmado, provável, possível), para que o destinatário saiba quanto confiar em cada afirmação.

A indicação do grau de certeza das conclusões em um relatório serve para
A) informar ao leitor o quanto cada afirmação é sustentada pelas evidências.
B) aumentar artificialmente a credibilidade do documento.
C) ocultar as hipóteses descartadas.
D) impedir a revisão do relatório.
E) dispensar a apresentação das fontes.$q$, 'A', $e$Gabarito: A. Graduar a certeza dá transparência: o leitor sabe o que é confirmado e o que é apenas provável ou possível.

Macete: Graduação de certeza = honestidade intelectual do relatório.$e$, '[]'::jsonb, 'difícil', $t$Produção de informações analíticas$t$),
  ('pcac26-ampl-v1-021', $s$Análise de Dados e Informações$s$, $s$Produção de informações analíticas$s$, $q$Conteúdo de apoio: Em ordem usual, o relatório de análise traz: objetivo, resumo, desenvolvimento (fatos, análise), conclusão e recomendações. O resumo executivo apresenta, logo no início, as conclusões principais para leitura rápida.

O resumo executivo de um relatório analítico tem como finalidade
A) apresentar logo no início as conclusões principais, para leitura rápida pelo decisor.
B) registrar a opinião pessoal do analista sobre o investigado.
C) substituir o corpo do relatório.
D) reproduzir integralmente as conversas interceptadas.
E) listar todos os dados brutos coletados.$q$, 'A', $e$Gabarito: A. O resumo executivo antecipa o essencial para quem decide, sem dispensar o desenvolvimento do relatório.

Macete: Resumo executivo = o recado em um minuto.$e$, '[]'::jsonb, 'fácil', $t$Produção de informações analíticas$t$),
  ('pcac26-ampl-v1-022', $s$Análise de Dados e Informações$s$, $s$Análise geográfica básica$s$, $q$Conteúdo de apoio: A análise geográfica (georreferenciamento) representa eventos em mapas, permitindo identificar concentração de ocorrências (pontos quentes), rotas e áreas de atuação. Um mapa de calor usa cores para indicar a intensidade das ocorrências em cada região.

Em um mapa de calor de roubos de uma cidade, as áreas representadas em cor mais intensa indicam
A) menor número de ocorrências.
B) maior altitude do terreno.
C) local de residência dos autores.
D) ausência de patrulhamento.
E) maior concentração de ocorrências naquela região.$q$, 'E', $e$Gabarito: E. O mapa de calor mostra a densidade de eventos: cor mais intensa significa mais ocorrências na área.

Macete: Calor = concentração. Quanto mais quente, mais ocorrências.$e$, '[]'::jsonb, 'média', $t$Análise geográfica básica$t$),
  ('pcac26-ampl-v1-023', $s$Análise de Dados e Informações$s$, $s$Análise geográfica básica$s$, $q$Conteúdo de apoio: Coordenadas geográficas (latitude e longitude) localizam um ponto na superfície terrestre. A latitude mede a distância ao Equador (norte/sul) e a longitude mede a distância ao meridiano de Greenwich (leste/oeste).

Em coordenadas geográficas, a latitude indica a posição de um ponto em relação
A) à linha do Equador, no sentido norte-sul.
B) ao fuso horário local.
C) à população do município.
D) à altitude acima do nível do mar.
E) ao meridiano de Greenwich, no sentido leste-oeste.$q$, 'A', $e$Gabarito: A. Latitude = norte/sul a partir do Equador. Longitude = leste/oeste a partir de Greenwich.

Macete: Latitude = "lat" de "deitada": linhas horizontais paralelas ao Equador; longitude = linhas verticais.$e$, '[]'::jsonb, 'média', $t$Análise geográfica básica$t$),
  ('pcac26-ampl-v1-024', $s$Análise de Dados e Informações$s$, $s$Análise geográfica básica$s$, $q$Conteúdo de apoio: Em investigação, a análise de rotas e deslocamentos compara trajetos prováveis com horários registrados, ajudando a testar se um deslocamento é compatível com o tempo disponível.

Se um suspeito afirma ter percorrido, em 10 minutos, um trajeto que, pela via mais rápida, exigiria cerca de 50 minutos, a análise geográfica e temporal combinada indica que a versão
A) não pode ser analisada por mapas.
B) é incompatível com os dados e merece verificação.
C) é plenamente compatível com os dados.
D) comprova a culpa do suspeito.
E) comprova a inocência do suspeito.$q$, 'B', $e$Gabarito: B. Distância, via e tempo disponível são incompatíveis com a versão, o que a torna suspeita e exige conferência, mas não prova culpa por si.

Macete: Distância ÷ tempo: se a conta não fecha, a versão não fecha.$e$, '[]'::jsonb, 'difícil', $t$Análise geográfica básica$t$),
  ('pcac26-ampl-v1-025', $s$Análise de Dados e Informações$s$, $s$Proteção e qualidade das informações$s$, $q$Conteúdo de apoio: O princípio da necessidade de conhecer determina que a informação sensível só deve ser acessada por quem precisa dela para cumprir sua função. Complementa-se com a compartimentação, que separa as informações por áreas para reduzir o risco de vazamento.

A restrição de acesso a informações sigilosas apenas aos servidores que delas necessitam para cumprir suas funções decorre do princípio da
A) impessoalidade.
B) publicidade irrestrita.
C) necessidade de conhecer.
D) imparcialidade.
E) oportunidade.$q$, 'C', $e$Gabarito: C. "Necessidade de conhecer" limita o acesso ao estritamente necessário, protegendo fontes e investigações.

Macete: Sigilo: quem não precisa, não vê.$e$, '[]'::jsonb, 'fácil', $t$Proteção e qualidade das informações$t$),
  ('pcac26-ampl-v1-026', $s$Análise de Dados e Informações$s$, $s$Proteção e qualidade das informações$s$, $q$Conteúdo de apoio: A qualidade da informação depende de características como exatidão, completude, atualidade e relevância. Dados antigos ou incompletos podem levar a conclusões equivocadas.

Um analista utiliza o endereço de um investigado obtido há seis anos, sem checar se ainda é válido. Nesse caso, a característica da qualidade da informação mais comprometida é a
A) objetividade.
B) formalidade.
C) clareza.
D) concisão.
E) atualidade.$q$, 'E', $e$Gabarito: E. O dado pode estar defasado; atualidade é a qualidade ligada à vigência da informação no momento da análise.

Macete: Dado velho = risco de erro: confira a atualidade.$e$, '[]'::jsonb, 'média', $t$Proteção e qualidade das informações$t$),
  ('pcac26-ampl-v1-027', $s$Análise de Dados e Informações$s$, $s$Proteção e qualidade das informações$s$, $q$Conteúdo de apoio: A cadeia de custódia documenta quem manteve contato com a evidência, quando e como, desde a coleta até o descarte, preservando sua integridade e autenticidade como prova.

O principal objetivo da cadeia de custódia é
A) acelerar a análise estatística dos dados.
B) substituir o laudo pericial.
C) tornar a evidência pública.
D) registrar o histórico de manuseio da evidência, garantindo sua integridade e autenticidade.
E) reduzir o volume de provas.$q$, 'D', $e$Gabarito: D. Registrar cada etapa do manuseio evita contestação sobre adulteração e preserva o valor probatório.

Macete: Custódia = quem pegou, quando, como; se falta algum elo, a prova enfraquece.$e$, '[]'::jsonb, 'média', $t$Proteção e qualidade das informações$t$),
  ('pcac26-ampl-v1-028', $s$Análise de Dados e Informações$s$, $s$Conceitos fundamentais$s$, $q$Conteúdo de apoio: Dado é o registro bruto, sem interpretação; informação é o dado contextualizado e interpretado; conhecimento é a informação analisada e integrada, capaz de apoiar decisões. Exemplo: "14h12" é dado; "o suspeito entrou na loja às 14h12" é informação; "o padrão de horários indica planejamento" é conhecimento.

Na sequência dado, informação e conhecimento, a frase "o veículo placa ABC-1234 passou às 22h pelo pedágio X" corresponde a
A) conhecimento analítico completo.
B) hipótese.
C) informação, pois reúne dados contextualizados.
D) dado bruto sem contexto.
E) conclusão do relatório.$q$, 'C', $e$Gabarito: C. A frase junta placa, hora e local, formando uma informação. Dado seria apenas a placa ou o horário isolados.

Macete: Dado = pedaço solto; informação = pedaços com contexto; conhecimento = interpretação.$e$, '[]'::jsonb, 'difícil', $t$Conceitos fundamentais$t$),
  ('pcac26-ampl-v1-029', $s$Análise de Dados e Informações$s$, $s$Conceitos fundamentais$s$, $q$Conteúdo de apoio: O ciclo da análise costuma ter as etapas: planejamento, coleta, processamento, análise e difusão. A difusão é a entrega do produto ao destinatário adequado.

Entregar o relatório final de análise ao órgão ou autoridade que dele necessita corresponde, no ciclo da análise, à etapa de
A) planejamento.
B) difusão.
C) armazenamento definitivo.
D) coleta.
E) processamento.$q$, 'B', $e$Gabarito: B. A etapa que leva o produto ao usuário é a difusão, que encerra o ciclo e permite o retorno (feedback) para novo planejamento.

Macete: Planejar, coletar, processar, analisar, difundir: o último é entregar.$e$, '[]'::jsonb, 'fácil', $t$Conceitos fundamentais$t$),
  ('pcac26-ampl-v1-030', $s$Análise de Dados e Informações$s$, $s$Conceitos fundamentais$s$, $q$Conteúdo de apoio: Indício é a circunstância conhecida que, relacionada ao fato, permite concluir sobre outra circunstância. Prova é o elemento que demonstra a existência de um fato. Na análise, indícios devem ser reunidos e cruzados antes de se chegar a conclusões.

Em análise de informações, um indício isolado, sem corroboração de outras fontes,
A) deve ser apenas considerado como ponto de partida para novas verificações.
B) equivale a confissão.
C) deve ser descartado por qualquer hipótese.
D) dispensa a coleta de outros dados.
E) constitui prova absoluta.$q$, 'A', $e$Gabarito: A. Um indício isolado orienta a investigação, mas precisa ser corroborado antes de sustentar conclusão.

Macete: Um indício é pista, não veredito.$e$, '[]'::jsonb, 'média', $t$Conceitos fundamentais$t$),
  ('pcac26-ampl-v1-031', $s$Arquivologia$s$, $s$Conceitos fundamentais$s$, $q$Conteúdo de apoio: Segundo a Lei 8.159/1991, arquivos são conjuntos de documentos produzidos e recebidos por órgãos públicos, instituições e pessoas no exercício de suas atividades, qualquer que seja o suporte da informação. O princípio da proveniência determina que os documentos de uma mesma origem (produtor) não devem ser misturados com os de outra.

O princípio arquivístico segundo o qual os documentos produzidos por uma instituição não devem ser misturados aos de outra denomina-se
A) princípio da ordem alfabética.
B) princípio da reversibilidade.
C) princípio da proveniência (ou do respeito aos fundos).
D) princípio da publicidade.
E) princípio da cronologia obrigatória.$q$, 'C', $e$Gabarito: C. A proveniência preserva a origem do documento e é a base da organização dos fundos de arquivo.

Macete: Proveniência = de onde vem. Mesma origem junta; origem diferente separada.$e$, '[]'::jsonb, 'média', $t$Conceitos fundamentais$t$),
  ('pcac26-ampl-v1-032', $s$Arquivologia$s$, $s$Conceitos fundamentais$s$, $q$Conteúdo de apoio: Os documentos de arquivo possuem características próprias: são produzidos de forma natural e orgânica no cumprimento das funções do órgão (organicidade), são únicos no contexto em que foram criados (unicidade) e se acumulam progressivamente (cumulatividade).

A característica segundo a qual os documentos de arquivo refletem a estrutura, as funções e as atividades da entidade que os produziu é a
A) aleatoriedade.
B) padronização estética.
C) reprografia.
D) organicidade.
E) imparcialidade.$q$, 'D', $e$Gabarito: D. Organicidade é a relação natural entre os documentos e as atividades do produtor, que revela a estrutura e a função institucional.

Macete: Orgânico = nasce da atividade; se a pergunta fala em estrutura e funções, é organicidade.$e$, '[]'::jsonb, 'difícil', $t$Conceitos fundamentais$t$),
  ('pcac26-ampl-v1-033', $s$Arquivologia$s$, $s$Conceitos fundamentais$s$, $q$Conteúdo de apoio: Fundo é o conjunto de documentos de uma mesma proveniência; série é o conjunto de documentos do mesmo tipo ou assunto, resultantes da mesma atividade; dossiê é o conjunto de documentos relacionados a um assunto, reunidos para uma finalidade específica.

Ao reunir todas as portarias de nomeação expedidas por um órgão, em um mesmo período, o arquivista forma uma
A) biblioteca.
B) hemeroteca.
C) série documental.
D) coleção de livros.
E) museu.$q$, 'C', $e$Gabarito: C. Documentos do mesmo tipo (portarias), resultantes da mesma atividade, formam uma série.

Macete: Fundo = todo o órgão; série = um tipo documental; dossiê = um assunto/caso.$e$, '[]'::jsonb, 'fácil', $t$Conceitos fundamentais$t$),
  ('pcac26-ampl-v1-034', $s$Arquivologia$s$, $s$Ciclo de vida dos documentos (três idades)$s$, $q$Conteúdo de apoio: Pela teoria das três idades, os documentos passam por: arquivo corrente (uso frequente, na fase de trâmite e consulta pelo produtor), arquivo intermediário (uso eventual, aguardando prazo de guarda) e arquivo permanente (valor histórico, probatório ou informativo, guarda definitiva).

Os documentos que já não são consultados com frequência, mas ainda aguardam o cumprimento de prazos legais ou administrativos antes da destinação final, encontram-se no arquivo
A) intermediário.
B) histórico, apenas.
C) permanente.
D) corrente.
E) virtual, obrigatoriamente.$q$, 'A', $e$Gabarito: A. Uso eventual com prazo de guarda pendente caracteriza a fase intermediária.

Macete: Corrente = uso diário; intermediário = espera; permanente = guarda para sempre.$e$, '[]'::jsonb, 'média', $t$Ciclo de vida dos documentos (três idades)$t$),
  ('pcac26-ampl-v1-035', $s$Arquivologia$s$, $s$Ciclo de vida dos documentos (três idades)$s$, $q$Conteúdo de apoio: A tabela de temporalidade documental define os prazos de guarda de cada tipo de documento nas fases corrente e intermediária e indica a destinação final: eliminação ou guarda permanente.

A tabela de temporalidade tem por função principal
A) indexar documentos por ordem alfabética de assunto.
B) registrar o número de consultas de cada documento.
C) listar apenas documentos digitais.
D) definir os prazos de guarda e a destinação final dos documentos.
E) substituir a classificação documental.$q$, 'D', $e$Gabarito: D. É o instrumento que fixa por quanto tempo cada documento será guardado e se será eliminado ou preservado permanentemente.

Macete: Temporalidade = tempo de guarda + destino (eliminar ou guardar para sempre).$e$, '[]'::jsonb, 'média', $t$Ciclo de vida dos documentos (três idades)$t$),
  ('pcac26-ampl-v1-036', $s$Arquivologia$s$, $s$Ciclo de vida dos documentos (três idades)$s$, $q$Conteúdo de apoio: A avaliação documental é o processo de análise que determina os prazos de guarda e a destinação dos documentos, com base em seu valor primário (administrativo, legal, fiscal) e secundário (histórico, probatório, informativo). A eliminação de documentos públicos deve seguir a legislação e ser autorizada pela instituição arquivística competente.

O valor secundário de um documento está ligado, principalmente, a seu interesse
A) exclusivamente jurídico para o produtor.
B) fiscal imediato.
C) administrativo corrente.
D) histórico, probatório ou informativo para a sociedade.
E) financeiro mensal.$q$, 'D', $e$Gabarito: D. Valor secundário é o que justifica a guarda permanente: histórico, probatório ou informativo. Valor primário é o ligado ao uso imediato (administrativo, legal, fiscal).

Macete: Primário = uso para o produtor; secundário = interesse para a pesquisa e a história.$e$, '[]'::jsonb, 'difícil', $t$Ciclo de vida dos documentos (três idades)$t$),
  ('pcac26-ampl-v1-037', $s$Arquivologia$s$, $s$Gestão da informação arquivística (acesso, sigilo)$s$, $q$Conteúdo de apoio: A Lei de Acesso à Informação (Lei 12.527/2011) estabelece que o acesso é a regra e o sigilo, a exceção. Os graus de sigilo e os prazos máximos de restrição são: ultrassecreta (25 anos), secreta (15 anos) e reservada (5 anos).

De acordo com a Lei 12.527/2011, o prazo máximo de restrição de acesso para informação classificada como secreta é de
A) 50 anos.
B) 10 anos.
C) 25 anos.
D) 5 anos.
E) 15 anos.$q$, 'E', $e$Gabarito: E. Ultrassecreta: 25 anos; secreta: 15 anos; reservada: 5 anos.

Macete: Escada 25-15-5: do mais sigiloso para o menos.$e$, '[]'::jsonb, 'fácil', $t$Gestão da informação arquivística (acesso, sigilo)$t$),
  ('pcac26-ampl-v1-038', $s$Arquivologia$s$, $s$Gestão da informação arquivística (acesso, sigilo)$s$, $q$Conteúdo de apoio: Informações pessoais relativas à intimidade, vida privada, honra e imagem têm acesso restrito, independentemente de classificação de sigilo, pelo prazo máximo de 100 anos a contar da data de sua produção, salvo consentimento do titular ou previsão legal.

As informações pessoais relativas à intimidade e à vida privada têm acesso restrito, a agentes públicos legalmente autorizados e à pessoa a que se referem, pelo prazo máximo de
A) 50 anos.
B) 100 anos.
C) 25 anos.
D) 15 anos.
E) 5 anos.$q$, 'B', $e$Gabarito: B. Prazo de 100 anos, contado da produção, para informações pessoais; o prazo não se confunde com os graus de sigilo (5, 15 e 25 anos).

Macete: Pessoal = 100 anos; sigilo de Estado = 5, 15 ou 25 anos.$e$, '[]'::jsonb, 'média', $t$Gestão da informação arquivística (acesso, sigilo)$t$),
  ('pcac26-ampl-v1-039', $s$Arquivologia$s$, $s$Gestão da informação arquivística (acesso, sigilo)$s$, $q$Conteúdo de apoio: A classificação de informação quanto ao grau de sigilo é feita por autoridades definidas em lei e deve ser formalizada em decisão com indicação do assunto, fundamento, prazo e autoridade classificadora. Informações ou documentos que versem sobre condutas que impliquem violação de direitos humanos praticada por agentes públicos não podem ser objeto de restrição de acesso.

Segundo a Lei de Acesso à Informação, é vedada a restrição de acesso a informações que
A) contenham estratégias militares em curso.
B) tratem de pesquisas científicas sigilosas de interesse nacional.
C) comprometam atividades de inteligência em andamento.
D) versem sobre condutas que impliquem violação de direitos humanos praticadas por agentes públicos.
E) coloquem em risco a segurança do Presidente da República.$q$, 'D', $e$Gabarito: D. A violação de direitos humanos por agentes públicos não pode ser objeto de restrição de acesso; as demais hipóteses admitem sigilo conforme a lei.

Macete: Direitos humanos violados por agente público: nunca sigilo.$e$, '[]'::jsonb, 'média', $t$Gestão da informação arquivística (acesso, sigilo)$t$),
  ('pcac26-ampl-v1-040', $s$Arquivologia$s$, $s$Descrição, classificação e avaliação (NOBRADE, SIGAD)$s$, $q$Conteúdo de apoio: A NOBRADE (Norma Brasileira de Descrição Arquivística) padroniza a descrição de documentos de arquivo, em níveis que vão do fundo ao item documental, e é compatível com normas internacionais de descrição.

A NOBRADE tem por finalidade
A) definir os prazos de guarda dos documentos.
B) padronizar a descrição de documentos arquivísticos.
C) regulamentar a eliminação de documentos.
D) definir o grau de sigilo das informações.
E) normatizar a gestão de bibliotecas.$q$, 'B', $e$Gabarito: B. NOBRADE trata da descrição arquivística; prazos de guarda são da tabela de temporalidade e o sigilo é da LAI.

Macete: NOBRADE = descrever; temporalidade = prazos.$e$, '[]'::jsonb, 'difícil', $t$Descrição, classificação e avaliação (NOBRADE, SIGAD)$t$),
  ('pcac26-ampl-v1-041', $s$Arquivologia$s$, $s$Descrição, classificação e avaliação (NOBRADE, SIGAD)$s$, $q$Conteúdo de apoio: O SIGAD (Sistema Informatizado de Gestão Arquivística de Documentos) é um conjunto de procedimentos e operações técnicas que, apoiado em sistema informatizado, controla a produção, tramitação, uso, destinação e armazenamento dos documentos. O e-ARQ Brasil estabelece requisitos para esse tipo de sistema.

Um sistema informatizado que controla a produção, a tramitação, o uso e a destinação de documentos arquivísticos, observando os requisitos do e-ARQ Brasil, é denominado
A) plano de classificação.
B) protocolo físico.
C) tabela de temporalidade.
D) NOBRADE.
E) SIGAD.$q$, 'E', $e$Gabarito: E. SIGAD é o sistema de gestão arquivística; o e-ARQ Brasil traz seus requisitos.

Macete: SIGAD = sistema; e-ARQ = requisitos do sistema; NOBRADE = descrição.$e$, '[]'::jsonb, 'fácil', $t$Descrição, classificação e avaliação (NOBRADE, SIGAD)$t$),
  ('pcac26-ampl-v1-042', $s$Arquivologia$s$, $s$Descrição, classificação e avaliação (NOBRADE, SIGAD)$s$, $q$Conteúdo de apoio: O plano de classificação organiza os documentos de um órgão de acordo com suas funções e atividades, em uma estrutura hierárquica de classes. Ele é a base para a aplicação da tabela de temporalidade, pois cada classe recebe seu prazo de guarda.

O instrumento que organiza hierarquicamente os documentos conforme as funções e atividades do órgão é o
A) glossário jurídico.
B) plano de classificação.
C) índice remissivo.
D) inventário de bens.
E) termo de eliminação.$q$, 'B', $e$Gabarito: B. O plano de classificação estrutura as classes por funções e atividades e fundamenta a temporalidade.

Macete: Classificar = agrupar por função/atividade; temporalidade = dar prazo a cada classe.$e$, '[]'::jsonb, 'média', $t$Descrição, classificação e avaliação (NOBRADE, SIGAD)$t$),
  ('pcac26-ampl-v1-043', $s$Arquivologia$s$, $s$Gestão documental$s$, $q$Conteúdo de apoio: A gestão de documentos é o conjunto de procedimentos relativos à produção, tramitação, uso, avaliação e arquivamento dos documentos em fase corrente e intermediária, visando à eliminação ou ao recolhimento para guarda permanente. O protocolo é o setor responsável por receber, registrar, distribuir e controlar a tramitação.

As atividades de receber, registrar, distribuir e controlar a tramitação de documentos são típicas do setor de
A) conservação preventiva.
B) protocolo.
C) microfilmagem.
D) preservação.
E) descrição.$q$, 'B', $e$Gabarito: B. O protocolo faz o controle de entrada, registro, distribuição e tramitação.

Macete: Protocolo = porta de entrada e trânsito do documento.$e$, '[]'::jsonb, 'média', $t$Gestão documental$t$),
  ('pcac26-ampl-v1-044', $s$Arquivologia$s$, $s$Gestão documental$s$, $q$Conteúdo de apoio: Métodos de arquivamento: alfabético (por nome), numérico (por número), geográfico (por localidade), por assunto e cronológico (por data). O método numérico exige um índice alfabético para localização.

No método de arquivamento numérico, a localização do documento depende, geralmente, da consulta a um
A) relógio de ponto.
B) calendário lunar.
C) inventário patrimonial.
D) mapa geográfico.
E) índice alfabético auxiliar.$q$, 'E', $e$Gabarito: E. O método numérico organiza por número, e o índice alfabético permite descobrir o número de cada nome.

Macete: Número não se adivinha: precisa do índice alfabético.$e$, '[]'::jsonb, 'difícil', $t$Gestão documental$t$),
  ('pcac26-ampl-v1-045', $s$Arquivologia$s$, $s$Gestão documental$s$, $q$Conteúdo de apoio: A transferência é a passagem de documentos do arquivo corrente para o intermediário; o recolhimento é a passagem do intermediário para o permanente.

A passagem de documentos do arquivo intermediário para o arquivo permanente é denominada
A) descarte imediato.
B) eliminação.
C) transferência.
D) digitalização.
E) recolhimento.$q$, 'E', $e$Gabarito: E. Transferência: corrente → intermediário. Recolhimento: intermediário → permanente.

Macete: T vem antes (transferir para esperar); R vem depois (recolher para guardar).$e$, '[]'::jsonb, 'fácil', $t$Gestão documental$t$),
  ('pcac26-ampl-v1-046', $s$Arquivologia$s$, $s$Documentos digitais$s$, $q$Conteúdo de apoio: Para ter valor como prova, o documento arquivístico digital deve manter autenticidade (ser o que diz ser) e confiabilidade (ser capaz de sustentar os fatos que atesta). A assinatura digital com certificado em padrão ICP-Brasil confere autenticidade e integridade ao documento eletrônico.

A assinatura digital baseada em certificado ICP-Brasil em um documento eletrônico contribui, principalmente, para garantir sua
A) confidencialidade absoluta do conteúdo.
B) impressão em papel.
C) redução de tamanho.
D) legibilidade manual.
E) autenticidade e integridade.$q$, 'E', $e$Gabarito: E. A assinatura digital identifica o signatário e permite detectar alterações; confidencialidade depende de criptografia, e não da assinatura.

Macete: Assinatura = autor (autenticidade) + sem alteração (integridade).$e$, '[]'::jsonb, 'média', $t$Documentos digitais$t$),
  ('pcac26-ampl-v1-047', $s$Arquivologia$s$, $s$Documentos digitais$s$, $q$Conteúdo de apoio: A digitalização é a conversão de documento em suporte analógico para formato digital. A digitalização, por si só, não dispensa a gestão arquivística, e a eliminação do original só pode ocorrer nas condições previstas na legislação.

Sobre a digitalização de documentos arquivísticos, é correto afirmar que
A) gera uma cópia digital que deve ser gerida e preservada, observada a legislação para eventual eliminação do original.
B) autoriza a eliminação imediata de todos os originais.
C) torna o documento automaticamente permanente.
D) dispensa qualquer política de gestão e preservação do acervo digital.
E) elimina a necessidade de metadados.$q$, 'A', $e$Gabarito: A. A cópia digital precisa de gestão, metadados e preservação; a eliminação do original segue as regras legais.

Macete: Digitalizar não é mágica: continua precisando de gestão.$e$, '[]'::jsonb, 'média', $t$Documentos digitais$t$),
  ('pcac26-ampl-v1-048', $s$Arquivologia$s$, $s$Documentos digitais$s$, $q$Conteúdo de apoio: A obsolescência tecnológica (de formatos, programas e equipamentos) ameaça a acessibilidade dos documentos digitais ao longo do tempo. Estratégias de preservação digital incluem migração de formatos, emulação e uso de formatos abertos.

A migração periódica dos documentos para formatos atualizados tem como objetivo principal enfrentar a
A) necessidade de reprodução em papel.
B) extinção de fundos documentais.
C) obsolescência tecnológica dos formatos e suportes.
D) umidade do ar nos depósitos.
E) falta de espaço em prateleiras.$q$, 'C', $e$Gabarito: C. Formatos e programas envelhecem; migrar mantém o acesso ao conteúdo.

Macete: Computador envelhece mais rápido que papel: migre antes de perder o acesso.$e$, '[]'::jsonb, 'difícil', $t$Documentos digitais$t$),
  ('pcac26-ampl-v1-049', $s$Arquivologia$s$, $s$Preservação e conservação$s$, $q$Conteúdo de apoio: A conservação preventiva atua sobre o ambiente e as condições de guarda para reduzir a deterioração dos documentos, controlando temperatura, umidade relativa, iluminação, poluição e pragas.

São fatores que aceleram a deterioração de documentos em papel:
A) manuseio com luvas e higiene das mãos.
B) alta umidade, calor excessivo e exposição à luz.
C) ar filtrado e limpeza regular.
D) temperatura estável e baixa luminosidade.
E) armazenamento em mobiliário adequado.$q$, 'B', $e$Gabarito: B. Umidade alta, calor e luz favorecem fungos, acidez e desbotamento. As demais alternativas são boas práticas.

Macete: Papel gosta de lugar fresco, seco e escuro.$e$, '[]'::jsonb, 'fácil', $t$Preservação e conservação$t$),
  ('pcac26-ampl-v1-050', $s$Arquivologia$s$, $s$Preservação e conservação$s$, $q$Conteúdo de apoio: A restauração é a intervenção direta sobre o documento danificado, com o objetivo de recuperar sua integridade, devendo ser reversível e documentada. A conservação preventiva, por sua vez, atua de forma indireta, no ambiente.

A intervenção direta em documento já danificado, para recuperar sua integridade, é denominada
A) avaliação.
B) classificação.
C) conservação preventiva.
D) protocolo.
E) restauração.$q$, 'E', $e$Gabarito: E. Restauração age no objeto danificado; conservação preventiva age no ambiente.

Macete: Restaurar = consertar o documento; conservar = cuidar do ambiente.$e$, '[]'::jsonb, 'média', $t$Preservação e conservação$t$),
  ('pcac26-ampl-v1-051', $s$Arquivologia$s$, $s$Preservação e conservação$s$, $q$Conteúdo de apoio: Plano de contingência (ou de gestão de riscos) para acervos prevê procedimentos em caso de sinistros como incêndio, inundação e infestação, incluindo salvaguarda de documentos essenciais e cópias de segurança.

Manter cópias de segurança dos documentos vitais em local distinto do original é medida que visa principalmente
A) eliminar o prazo de guarda.
B) reduzir o espaço do acervo corrente.
C) impedir a classificação.
D) evitar a descrição arquivística.
E) assegurar a continuidade do acesso em caso de sinistro.$q$, 'E', $e$Gabarito: E. A cópia em local diferente protege o conteúdo contra a perda do original por sinistro.

Macete: Não guarde todos os ovos na mesma cesta.$e$, '[]'::jsonb, 'média', $t$Preservação e conservação$t$),
  ('pcac26-ampl-v1-052', $s$Noções de Administração$s$, $s$Funções administrativas e conceitos gerais$s$, $q$Conteúdo de apoio: O processo administrativo clássico (Fayol) é formado pelas funções planejar, organizar, dirigir (comandar) e controlar. Eficiência é fazer corretamente as coisas (uso adequado dos recursos); eficácia é atingir os resultados; efetividade é produzir impacto duradouro e relevante.

Atingir plenamente os objetivos e as metas estabelecidos, independentemente do custo envolvido, refere-se, na administração, à
A) eficiência.
B) economicidade.
C) eficácia.
D) impessoalidade.
E) produtividade, apenas.$q$, 'C', $e$Gabarito: C. Eficácia diz respeito ao alcance dos resultados; eficiência está ligada ao uso adequado dos recursos.

Macete: Eficácia = chegar lá; eficiência = chegar lá gastando bem.$e$, '[]'::jsonb, 'difícil', $t$Funções administrativas e conceitos gerais$t$),
  ('pcac26-ampl-v1-053', $s$Noções de Administração$s$, $s$Funções administrativas e conceitos gerais$s$, $q$Conteúdo de apoio: A Administração Pública brasileira passou pelos modelos patrimonialista (confusão entre o público e o privado), burocrático (regras e hierarquia) e gerencial (foco em resultados e eficiência).

O modelo de administração pública que enfatiza o controle de resultados, a eficiência e a orientação para o cidadão é o
A) burocrático.
B) artesanal.
C) patrimonialista.
D) feudal.
E) gerencial.$q$, 'E', $e$Gabarito: E. Administração gerencial prioriza resultados e eficiência. A burocrática valoriza processos e regras; a patrimonialista mistura o público com o privado.

Macete: Patrimonialista = patrimônio do rei; burocrático = regras; gerencial = resultados.$e$, '[]'::jsonb, 'fácil', $t$Funções administrativas e conceitos gerais$t$),
  ('pcac26-ampl-v1-054', $s$Noções de Administração$s$, $s$Funções administrativas e conceitos gerais$s$, $q$Conteúdo de apoio: Princípios gerais de Fayol: divisão do trabalho, autoridade e responsabilidade, disciplina, unidade de comando (cada empregado recebe ordens de um único chefe), unidade de direção, entre outros.

O princípio segundo o qual cada subordinado deve receber ordens de apenas um superior é o da
A) divisão do trabalho.
B) unidade de comando.
C) remuneração por produtividade.
D) centralização absoluta.
E) cadeia de suprimentos.$q$, 'B', $e$Gabarito: B. Unidade de comando evita ordens conflitantes ao subordinado.

Macete: Um empregado, um chefe.$e$, '[]'::jsonb, 'média', $t$Funções administrativas e conceitos gerais$t$),
  ('pcac26-ampl-v1-055', $s$Noções de Administração$s$, $s$Planejamento$s$, $q$Conteúdo de apoio: O planejamento ocorre em três níveis: estratégico (longo prazo, toda a organização, definido pela alta administração), tático (médio prazo, por área) e operacional (curto prazo, tarefas e rotinas).

O planejamento de longo prazo, que envolve toda a organização e é elaborado pela alta administração, é denominado
A) operacional.
B) funcional.
C) estratégico.
D) tático.
E) rotineiro.$q$, 'C', $e$Gabarito: C. Estratégico = longo prazo, visão global. Tático = por departamento. Operacional = curto prazo e tarefas.

Macete: Estratégico = estrela guia (longo); tático = meio; operacional = dia a dia.$e$, '[]'::jsonb, 'média', $t$Planejamento$t$),
  ('pcac26-ampl-v1-056', $s$Noções de Administração$s$, $s$Planejamento$s$, $q$Conteúdo de apoio: A análise SWOT (FOFA, em português) avalia forças e fraquezas (fatores internos) e oportunidades e ameaças (fatores externos) da organização.

Na análise SWOT, são fatores internos à organização:
A) forças e fraquezas.
B) ameaças e fraquezas.
C) apenas ameaças.
D) oportunidades e ameaças.
E) oportunidades e forças.$q$, 'A', $e$Gabarito: A. Forças e fraquezas pertencem ao ambiente interno; oportunidades e ameaças, ao externo.

Macete: Interno: forças e fraquezas (F e F). Externo: oportunidades e ameaças (O e A).$e$, '[]'::jsonb, 'difícil', $t$Planejamento$t$),
  ('pcac26-ampl-v1-057', $s$Noções de Administração$s$, $s$Planejamento$s$, $q$Conteúdo de apoio: Missão é a razão de ser da organização; visão é a situação desejada no futuro; valores são os princípios que orientam o comportamento. Objetivos e metas traduzem a estratégia em resultados mensuráveis.

A declaração que expressa a razão de ser da organização e o que ela se propõe a fazer é a
A) missão.
B) norma operacional.
C) tarefa.
D) visão.
E) meta mensal.$q$, 'A', $e$Gabarito: A. A missão responde "por que existimos"; a visão responde "aonde queremos chegar".

Macete: Missão = hoje; visão = amanhã.$e$, '[]'::jsonb, 'fácil', $t$Planejamento$t$),
  ('pcac26-ampl-v1-058', $s$Noções de Administração$s$, $s$Organização e estruturas organizacionais$s$, $q$Conteúdo de apoio: Na estrutura funcional, as áreas se agrupam por especialidade (finanças, pessoal etc.). Na estrutura por departamentalização geográfica, por região; por produto, conforme as linhas de produtos ou serviços.

Agrupar as unidades de uma organização de acordo com as regiões em que atuam caracteriza a departamentalização
A) por produto.
B) por clientela.
C) funcional.
D) por projeto.
E) geográfica (territorial).$q$, 'E', $e$Gabarito: E. Agrupar por área de atuação territorial é a departamentalização geográfica.

Macete: Mapa na parede = geográfica.$e$, '[]'::jsonb, 'média', $t$Organização e estruturas organizacionais$t$),
  ('pcac26-ampl-v1-059', $s$Noções de Administração$s$, $s$Organização e estruturas organizacionais$s$, $q$Conteúdo de apoio: Amplitude de controle (ou de comando) é o número de subordinados que um gerente consegue supervisionar com eficácia. Estruturas com amplitude pequena tendem a ser altas (muitos níveis); com amplitude grande, achatadas.

Em uma estrutura organizacional com grande amplitude de controle, espera-se, em geral, que ela seja
A) alta, com muitos níveis hierárquicos.
B) sem chefias.
C) achatada, com poucos níveis hierárquicos.
D) extinta.
E) exclusivamente matricial.$q$, 'C', $e$Gabarito: C. Quanto mais subordinados por chefe, menos níveis são necessários: a estrutura é achatada.

Macete: Chefe com muita gente = pirâmide baixa.$e$, '[]'::jsonb, 'média', $t$Organização e estruturas organizacionais$t$),
  ('pcac26-ampl-v1-060', $s$Noções de Administração$s$, $s$Organização e estruturas organizacionais$s$, $q$Conteúdo de apoio: Centralização concentra as decisões na cúpula; descentralização distribui a autoridade decisória para níveis inferiores, tornando as decisões mais ágeis e próximas da realidade local.

A delegação de poder de decisão a níveis hierárquicos inferiores caracteriza
A) unidade de direção.
B) burocratização.
C) centralização.
D) descentralização.
E) especialização absoluta.$q$, 'D', $e$Gabarito: D. Descentralizar é transferir poder decisório para baixo na hierarquia.

Macete: Descentralizar = espalhar a decisão.$e$, '[]'::jsonb, 'difícil', $t$Organização e estruturas organizacionais$t$),
  ('pcac26-ampl-v1-061', $s$Noções de Administração$s$, $s$Direção (liderança, motivação, comunicação)$s$, $q$Conteúdo de apoio: Na teoria da hierarquia das necessidades de Maslow, as necessidades são: fisiológicas, de segurança, sociais, de estima e de autorrealização. Segundo Herzberg, fatores higiênicos (salário, condições de trabalho) evitam a insatisfação, e fatores motivacionais (reconhecimento, realização) geram satisfação.

Segundo Maslow, a necessidade situada no topo da hierarquia é a de
A) estima, apenas.
B) relacionamento social.
C) autorrealização.
D) fisiologia.
E) segurança.$q$, 'C', $e$Gabarito: C. Autorrealização é o topo da pirâmide de Maslow.

Macete: Pirâmide: base fisiologia, topo autorrealização.$e$, '[]'::jsonb, 'fácil', $t$Direção (liderança, motivação, comunicação)$t$),
  ('pcac26-ampl-v1-062', $s$Noções de Administração$s$, $s$Direção (liderança, motivação, comunicação)$s$, $q$Conteúdo de apoio: Estilos de liderança: autocrática (decisões centralizadas no líder), democrática (participação do grupo) e liberal (laissez-faire; delegação total). Cada estilo se adapta a contextos diferentes.

O estilo de liderança em que o líder toma as decisões sozinho, sem consultar a equipe, é o
A) participativo.
B) autocrático.
C) situacional.
D) democrático.
E) liberal.$q$, 'B', $e$Gabarito: B. Autocrático = decisão centralizada; democrático = participação; liberal = liberdade total ao grupo.

Macete: Auto = eu sozinho decido.$e$, '[]'::jsonb, 'média', $t$Direção (liderança, motivação, comunicação)$t$),
  ('pcac26-ampl-v1-063', $s$Noções de Administração$s$, $s$Direção (liderança, motivação, comunicação)$s$, $q$Conteúdo de apoio: Na comunicação organizacional, ruído é qualquer interferência que prejudica a compreensão da mensagem; feedback é a resposta do receptor, que permite ao emissor verificar se a mensagem foi compreendida.

O retorno dado pelo receptor ao emissor, que permite verificar a compreensão da mensagem, é chamado
A) meio.
B) código.
C) ruído.
D) canal.
E) feedback.$q$, 'E', $e$Gabarito: E. Feedback fecha o ciclo da comunicação e confirma a compreensão.

Macete: Feedback = o "entendi" de volta.$e$, '[]'::jsonb, 'média', $t$Direção (liderança, motivação, comunicação)$t$),
  ('pcac26-ampl-v1-064', $s$Noções de Administração$s$, $s$Controle$s$, $q$Conteúdo de apoio: O controle compara o desempenho real com o planejado e adota ações corretivas. As etapas básicas: estabelecer padrões, medir o desempenho, comparar e corrigir desvios.

Entre as etapas do processo de controle, aquela que consiste em verificar se o resultado alcançado está de acordo com o padrão estabelecido é a
A) comparação entre o desempenho real e o padrão.
B) escolha do organograma.
C) definição da missão.
D) contratação de pessoal.
E) elaboração do orçamento.$q$, 'A', $e$Gabarito: A. Comparar o real com o esperado revela desvios, que então são corrigidos.

Macete: Controle = comparar e corrigir.$e$, '[]'::jsonb, 'difícil', $t$Controle$t$),
  ('pcac26-ampl-v1-065', $s$Noções de Administração$s$, $s$Controle$s$, $q$Conteúdo de apoio: O ciclo PDCA (Plan, Do, Check, Act) é um método de melhoria contínua: planejar, executar, verificar e agir corretivamente.

Na sequência do ciclo PDCA, a etapa "Check" corresponde a
A) executar.
B) padronizar o produto.
C) verificar os resultados.
D) planejar.
E) agir corretivamente.$q$, 'C', $e$Gabarito: C. Check = verificar; Act = agir para corrigir e padronizar o que deu certo.

Macete: P-D-C-A: planejar, fazer, checar, agir.$e$, '[]'::jsonb, 'fácil', $t$Controle$t$),
  ('pcac26-ampl-v1-066', $s$Noções de Administração$s$, $s$Controle$s$, $q$Conteúdo de apoio: Os indicadores de desempenho medem eficiência, eficácia e efetividade. Um indicador deve ser mensurável, relevante e comparável a uma meta.

Um bom indicador de desempenho deve ser, entre outras características,
A) subjetivo e sem fonte.
B) mensurável e comparável a uma meta.
C) impossível de verificar.
D) dependente da opinião do avaliado.
E) imutável e sem periodicidade.$q$, 'B', $e$Gabarito: B. Indicadores precisam ser mensuráveis e comparáveis a metas para permitir o controle.

Macete: Sem número e sem meta, não é indicador.$e$, '[]'::jsonb, 'média', $t$Controle$t$),
  ('pcac26-ampl-v1-067', $s$Noções de Administração$s$, $s$Qualidade nos serviços e gestão por resultados$s$, $q$Conteúdo de apoio: A gestão da qualidade total (TQM) busca satisfazer o cliente por meio da melhoria contínua de processos e do envolvimento de todos. A gestão por resultados orienta a ação para metas e indicadores.

A abordagem que busca a melhoria contínua de processos, com envolvimento de toda a organização e foco no cliente, é a
A) administração patrimonialista.
B) gestão da qualidade total.
C) gestão informal.
D) centralização.
E) divisão rígida do trabalho.$q$, 'B', $e$Gabarito: B. TQM combina foco no cliente, melhoria contínua e participação de todos.

Macete: Qualidade total = todo mundo, o tempo todo, pelo cliente.$e$, '[]'::jsonb, 'média', $t$Qualidade nos serviços e gestão por resultados$t$),
  ('pcac26-ampl-v1-068', $s$Noções de Administração$s$, $s$Qualidade nos serviços e gestão por resultados$s$, $q$Conteúdo de apoio: Na administração pública, a Carta de Serviços ao Usuário informa os serviços prestados, requisitos e prazos, e os compromissos de atendimento assumidos pelo órgão, ampliando a transparência.

A Carta de Serviços ao Usuário tem a finalidade de
A) tratar exclusivamente de sigilo.
B) informar ao cidadão os serviços oferecidos, requisitos e compromissos de atendimento.
C) regulamentar a punição de servidores.
D) definir o orçamento anual.
E) substituir a Constituição.$q$, 'B', $e$Gabarito: B. A carta dá transparência aos serviços, prazos e padrões de atendimento.

Macete: Carta de serviços = cardápio de serviços públicos.$e$, '[]'::jsonb, 'difícil', $t$Qualidade nos serviços e gestão por resultados$t$),
  ('pcac26-ampl-v1-069', $s$Noções de Administração$s$, $s$Qualidade nos serviços e gestão por resultados$s$, $q$Conteúdo de apoio: Benchmarking é o processo de comparar processos e desempenho com os de organizações reconhecidas como referência, para identificar melhorias.

A prática de comparar processos e resultados de uma organização com os das melhores do setor, para buscar melhorias, é o
A) job rotation.
B) endomarketing.
C) benchmarking.
D) outsourcing.
E) downsizing.$q$, 'C', $e$Gabarito: C. Benchmarking busca referências de excelência para aprender e melhorar.

Macete: Benchmark = régua dos melhores.$e$, '[]'::jsonb, 'fácil', $t$Qualidade nos serviços e gestão por resultados$t$),
  ('pcac26-ampl-v1-070', $s$Contabilidade Geral e Análise Financeira$s$, $s$Conceitos fundamentais (patrimônio, ativo, passivo, PL)$s$, $q$Conteúdo de apoio: A equação fundamental do patrimônio é Ativo = Passivo + Patrimônio Líquido (A = P + PL). Ativo são os bens e direitos; passivo, as obrigações com terceiros; patrimônio líquido, a parte do ativo que pertence aos proprietários (PL = A − P). Exemplo: ativo de R$ 100.000 e passivo de R$ 60.000 geram PL de R$ 40.000.

Uma empresa possui ativo total de R$ 250.000 e obrigações com terceiros de R$ 90.000. Seu patrimônio líquido é de
A) R$ 60.000.
B) R$ 160.000.
C) R$ 250.000.
D) R$ 90.000.
E) R$ 340.000.$q$, 'B', $e$Gabarito: B. PL = Ativo − Passivo = 250.000 − 90.000 = 160.000.

Macete: PL é o que sobra do ativo depois de pagar todo mundo.$e$, '[]'::jsonb, 'média', $t$Conceitos fundamentais (patrimônio, ativo, passivo, PL)$t$),
  ('pcac26-ampl-v1-071', $s$Contabilidade Geral e Análise Financeira$s$, $s$Conceitos fundamentais (patrimônio, ativo, passivo, PL)$s$, $q$Conteúdo de apoio: São elementos do ativo: caixa, bancos, estoques, contas a receber, imóveis e veículos. São elementos do passivo: fornecedores, salários a pagar, impostos a recolher e empréstimos. Receitas e despesas afetam o resultado e, por consequência, o patrimônio líquido.

Assinale a alternativa que contém apenas contas do ativo.
A) Salários a pagar, caixa e imóveis.
B) Caixa, estoques e fornecedores.
C) Bancos, contas a receber e veículos.
D) Impostos a recolher, veículos e clientes.
E) Empréstimos, estoques e bancos.$q$, 'C', $e$Gabarito: C. Bancos, duplicatas/contas a receber e veículos são bens e direitos. Fornecedores, salários a pagar, empréstimos e impostos a recolher são obrigações.

Macete: Se entra dinheiro ou algo que vale dinheiro: ativo; se deve a alguém: passivo.$e$, '[]'::jsonb, 'média', $t$Conceitos fundamentais (patrimônio, ativo, passivo, PL)$t$),
  ('pcac26-ampl-v1-072', $s$Contabilidade Geral e Análise Financeira$s$, $s$Conceitos fundamentais (patrimônio, ativo, passivo, PL)$s$, $q$Conteúdo de apoio: Capital social é o valor aportado pelos sócios; reservas e lucros acumulados também compõem o patrimônio líquido. O prejuízo acumulado reduz o PL.

Um aumento de capital em dinheiro, realizado pelos sócios, provoca, imediatamente, na equação patrimonial,
A) nenhuma variação no patrimônio.
B) redução do ativo e aumento do passivo.
C) aumento do ativo e aumento do patrimônio líquido.
D) redução do patrimônio líquido e aumento do passivo.
E) aumento do passivo e redução do ativo.$q$, 'C', $e$Gabarito: C. Entra dinheiro no caixa (ativo sobe) e o capital social (PL) sobe no mesmo valor.

Macete: Sócio põe dinheiro: ativo e PL sobem juntos.$e$, '[]'::jsonb, 'difícil', $t$Conceitos fundamentais (patrimônio, ativo, passivo, PL)$t$),
  ('pcac26-ampl-v1-073', $s$Contabilidade Geral e Análise Financeira$s$, $s$Demonstrações contábeis (BP, DRE, caixa e competência)$s$, $q$Conteúdo de apoio: O Balanço Patrimonial (BP) apresenta a posição patrimonial em uma data (ativo, passivo e PL). A DRE (Demonstração do Resultado do Exercício) mostra receitas, custos e despesas de um período e o resultado (lucro ou prejuízo).

A demonstração que evidencia receitas, despesas e o resultado de um período é a
A) Livro Razão.
B) Nota promissória.
C) Balanço Patrimonial.
D) Demonstração do Resultado do Exercício (DRE).
E) Balancete de verificação, apenas.$q$, 'D', $e$Gabarito: D. A DRE trata do desempenho no período; o BP mostra a posição em uma data.

Macete: BP = foto de um dia; DRE = filme do período.$e$, '[]'::jsonb, 'fácil', $t$Demonstrações contábeis (BP, DRE, caixa e competência)$t$),
  ('pcac26-ampl-v1-074', $s$Contabilidade Geral e Análise Financeira$s$, $s$Demonstrações contábeis (BP, DRE, caixa e competência)$s$, $q$Conteúdo de apoio: Pelo regime de competência, receitas e despesas são reconhecidas no período em que ocorrem, independentemente do recebimento ou do pagamento. No regime de caixa, o reconhecimento ocorre quando há entrada ou saída de dinheiro.

Uma empresa prestou um serviço em dezembro e receberá o pagamento em janeiro. Pelo regime de competência, a receita deve ser reconhecida
A) somente se o cliente pagar em dinheiro.
B) apenas no ano seguinte.
C) em dezembro, quando o serviço foi prestado.
D) em janeiro, quando o dinheiro entrar.
E) em fevereiro, no fechamento do trimestre.$q$, 'C', $e$Gabarito: C. Competência = quando o fato gerador ocorre (o serviço foi prestado em dezembro).

Macete: Competência olha o fato; caixa olha o dinheiro.$e$, '[]'::jsonb, 'média', $t$Demonstrações contábeis (BP, DRE, caixa e competência)$t$),
  ('pcac26-ampl-v1-075', $s$Contabilidade Geral e Análise Financeira$s$, $s$Demonstrações contábeis (BP, DRE, caixa e competência)$s$, $q$Conteúdo de apoio: A Demonstração dos Fluxos de Caixa (DFC) evidencia as entradas e saídas de caixa em atividades operacionais, de investimento e de financiamento. Ela explica a variação do caixa no período.

A demonstração que explica as variações das disponibilidades da empresa em um período, classificando-as em atividades operacionais, de investimento e de financiamento, é a
A) DVA, exclusivamente.
B) DMPL.
C) BP.
D) DFC.
E) DRE.$q$, 'D', $e$Gabarito: D. DFC = Demonstração dos Fluxos de Caixa. DMPL trata do patrimônio líquido; DVA, do valor adicionado.

Macete: DFC = F de fluxo, C de caixa.$e$, '[]'::jsonb, 'média', $t$Demonstrações contábeis (BP, DRE, caixa e competência)$t$),
  ('pcac26-ampl-v1-076', $s$Contabilidade Geral e Análise Financeira$s$, $s$Perícia, ética profissional e notas explicativas$s$, $q$Conteúdo de apoio: A perícia contábil é o conjunto de procedimentos técnicos para elaboração de laudo ou parecer, com base em exame de documentos, livros e registros, a pedido de juiz, autoridade ou parte. O perito deve atuar com independência, imparcialidade, zelo e sigilo.

Entre os deveres do perito contador, destaca-se a atuação
A) condicionada ao resultado favorável da causa.
B) com divulgação livre das informações obtidas.
C) sem necessidade de fundamentar o laudo.
D) tendenciosa em favor de quem o contratou.
E) com independência, imparcialidade e sigilo profissional.$q$, 'E', $e$Gabarito: E. Independência, imparcialidade, zelo e sigilo são pilares éticos da atividade pericial.

Macete: Perito = neutro. Se a alternativa fala em favorecer alguém, está errada.$e$, '[]'::jsonb, 'difícil', $t$Perícia, ética profissional e notas explicativas$t$),
  ('pcac26-ampl-v1-077', $s$Contabilidade Geral e Análise Financeira$s$, $s$Perícia, ética profissional e notas explicativas$s$, $q$Conteúdo de apoio: Notas explicativas são parte integrante das demonstrações contábeis: apresentam informações adicionais sobre políticas contábeis, critérios de avaliação, eventos subsequentes e outras explicações necessárias para a compreensão das demonstrações.

As notas explicativas das demonstrações contábeis têm como função
A) registrar apenas as operações de caixa.
B) substituir o balanço patrimonial.
C) indicar o salário de cada empregado.
D) listar o nome dos clientes inadimplentes.
E) complementar as demonstrações com informações necessárias à sua compreensão.$q$, 'E', $e$Gabarito: E. São parte integrante das demonstrações e explicam critérios, políticas e fatos relevantes.

Macete: Notas = rodapé que explica os números.$e$, '[]'::jsonb, 'fácil', $t$Perícia, ética profissional e notas explicativas$t$),
  ('pcac26-ampl-v1-078', $s$Contabilidade Geral e Análise Financeira$s$, $s$Perícia, ética profissional e notas explicativas$s$, $q$Conteúdo de apoio: O laudo pericial contábil é peça técnica do perito nomeado e deve conter: identificação do processo, resumo dos autos, diligências realizadas, metodologia, resposta aos quesitos e conclusão. O parecer pericial é a manifestação do assistente técnico indicado por uma das partes.

A manifestação técnica elaborada pelo profissional indicado por uma das partes do processo, para acompanhar a perícia, denomina-se
A) laudo do perito do juízo.
B) sentença.
C) acórdão.
D) parecer técnico do assistente.
E) certidão.$q$, 'D', $e$Gabarito: D. O perito do juízo elabora o laudo; o assistente técnico das partes elabora o parecer.

Macete: Laudo = perito do juiz; parecer = assistente da parte.$e$, '[]'::jsonb, 'média', $t$Perícia, ética profissional e notas explicativas$t$),
  ('pcac26-ampl-v1-079', $s$Contabilidade Geral e Análise Financeira$s$, $s$Matemática financeira$s$, $q$Conteúdo de apoio: Juros simples: J = C · i · t, em que C é o capital, i é a taxa por período e t é o número de períodos; montante M = C + J. Exemplo: R$ 1.000 a 2% ao mês, em 5 meses, rendem J = 1.000 × 0,02 × 5 = R$ 100.

Um capital de R$ 2.000 aplicado a juros simples, à taxa de 3% ao mês, durante 4 meses, gera juros de
A) R$ 240.
B) R$ 60.
C) R$ 360.
D) R$ 480.
E) R$ 120.$q$, 'A', $e$Gabarito: A. J = 2.000 × 0,03 × 4 = 240.

Macete: Juros simples: multiplique capital × taxa × tempo e pronto.$e$, '[]'::jsonb, 'média', $t$Matemática financeira$t$),
  ('pcac26-ampl-v1-080', $s$Contabilidade Geral e Análise Financeira$s$, $s$Matemática financeira$s$, $q$Conteúdo de apoio: Juros compostos: M = C · (1 + i)^t. Os juros de cada período são calculados sobre o montante do período anterior (juros sobre juros). Exemplo: R$ 1.000 a 10% ao mês por 2 meses: M = 1.000 × 1,1² = 1.210.

Um capital de R$ 5.000 é aplicado a juros compostos de 10% ao ano. O montante ao final de 2 anos será de
A) R$ 5.500.
B) R$ 6.100.
C) R$ 6.000.
D) R$ 6.500.
E) R$ 6.050.$q$, 'E', $e$Gabarito: E. M = 5.000 × 1,1² = 5.000 × 1,21 = 6.050.

Macete: Composto = sobe a cada período em cima do anterior: 10% de 5.000 = 500; depois 10% de 5.500 = 550.$e$, '[]'::jsonb, 'difícil', $t$Matemática financeira$t$),
  ('pcac26-ampl-v1-081', $s$Contabilidade Geral e Análise Financeira$s$, $s$Matemática financeira$s$, $q$Conteúdo de apoio: Desconto simples comercial (por fora): D = N · i · t, em que N é o valor nominal; o valor atual (líquido) é A = N − D. Exemplo: título de R$ 1.000 descontado 2 meses antes, a 3% ao mês: D = 1.000 × 0,03 × 2 = 60 e A = 940.

Um título de valor nominal R$ 4.000 é descontado 3 meses antes do vencimento, a uma taxa de desconto comercial simples de 2% ao mês. O valor líquido recebido é de
A) R$ 4.240.
B) R$ 3.800.
C) R$ 240.
D) R$ 3.880.
E) R$ 3.760.$q$, 'E', $e$Gabarito: E. D = 4.000 × 0,02 × 3 = 240; valor líquido = 4.000 − 240 = 3.760.

Macete: Desconto sai do valor de face: receba o nominal menos o desconto.$e$, '[]'::jsonb, 'fácil', $t$Matemática financeira$t$),
  ('pcac26-ampl-v1-082', $s$Contabilidade Geral e Análise Financeira$s$, $s$Escrituração contábil$s$, $q$Conteúdo de apoio: O método das partidas dobradas determina que todo lançamento tenha, ao menos, um débito e um crédito de igual valor. Exemplo: compra de mercadorias à vista por R$ 500: débito em Estoques e crédito em Caixa.

Pelo método das partidas dobradas, em todo lançamento contábil
A) há apenas contas devedoras.
B) só se registram receitas.
C) o crédito é sempre maior que o débito.
D) o total dos débitos é igual ao total dos créditos.
E) apenas o caixa é movimentado.$q$, 'D', $e$Gabarito: D. Para cada débito existe um crédito de valor correspondente: a soma dos débitos iguala a dos créditos.

Macete: Todo débito tem crédito parceiro: a conta sempre fecha.$e$, '[]'::jsonb, 'média', $t$Escrituração contábil$t$),
  ('pcac26-ampl-v1-083', $s$Contabilidade Geral e Análise Financeira$s$, $s$Escrituração contábil$s$, $q$Conteúdo de apoio: O Livro Diário registra os fatos contábeis em ordem cronológica; o Livro Razão agrupa os lançamentos por conta, permitindo ver o movimento e o saldo de cada uma. O balancete de verificação lista os saldos das contas para conferir se débitos e créditos se igualam.

O livro que registra os fatos contábeis em ordem cronológica é o
A) Inventário.
B) Balancete.
C) Caixa, apenas.
D) Diário.
E) Razão.$q$, 'D', $e$Gabarito: D. Diário = cronologia; Razão = por conta.

Macete: Diário é a agenda do dia a dia; Razão é a ficha de cada conta.$e$, '[]'::jsonb, 'média', $t$Escrituração contábil$t$),
  ('pcac26-ampl-v1-084', $s$Contabilidade Geral e Análise Financeira$s$, $s$Escrituração contábil$s$, $q$Conteúdo de apoio: Na natureza das contas, o saldo normal das contas de ativo é devedor; o das contas de passivo e do patrimônio líquido é credor; o das contas de receita é credor; o das contas de despesa é devedor.

Assinale a alternativa que apresenta a natureza do saldo normal das contas de receita.
A) Sempre zero.
B) Credora.
C) Devedora.
D) Indiferente.
E) Nula.$q$, 'B', $e$Gabarito: B. Receitas aumentam com créditos e têm saldo credor; despesas aumentam com débitos e têm saldo devedor.

Macete: Receita = crédito; despesa = débito (a regra do resultado).$e$, '[]'::jsonb, 'difícil', $t$Escrituração contábil$t$),
  ('pcac26-ampl-v1-085', $s$Contabilidade Geral e Análise Financeira$s$, $s$Contas contábeis (patrimoniais e de resultado)$s$, $q$Conteúdo de apoio: Contas patrimoniais (ativo, passivo e PL) permanecem entre os exercícios; contas de resultado (receitas e despesas) são encerradas ao final do exercício, e seu saldo é apurado e transferido para o patrimônio líquido.

Ao término do exercício social, as contas de resultado
A) são excluídas sem apuração do resultado.
B) são transformadas em contas de passivo.
C) transferem seu saldo para o caixa.
D) são encerradas, e o resultado apurado é transferido ao patrimônio líquido.
E) permanecem com saldo para o exercício seguinte.$q$, 'D', $e$Gabarito: D. As contas de resultado são zeradas no encerramento do exercício, e o lucro ou prejuízo vai para o PL (lucros ou prejuízos acumulados).

Macete: Patrimonial continua; resultado zera a cada ano.$e$, '[]'::jsonb, 'fácil', $t$Contas contábeis (patrimoniais e de resultado)$t$),
  ('pcac26-ampl-v1-086', $s$Contabilidade Geral e Análise Financeira$s$, $s$Contas contábeis (patrimoniais e de resultado)$s$, $q$Conteúdo de apoio: Despesas são gastos consumidos para obter receitas (aluguel, salários, energia); custos estão ligados à produção ou à aquisição das mercadorias vendidas; investimentos são gastos ativados por trazerem benefício futuro.

O gasto com a compra de um veículo para uso da empresa, que trará benefício por vários exercícios, é classificado como
A) custo da mercadoria vendida.
B) investimento (imobilizado).
C) passivo circulante.
D) despesa operacional do mês.
E) receita diferida.$q$, 'B', $e$Gabarito: B. Bem de uso de longa duração é ativado no imobilizado (investimento) e depreciado ao longo da vida útil.

Macete: Gasto que traz benefício por anos = investimento; gasto consumido no mês = despesa.$e$, '[]'::jsonb, 'média', $t$Contas contábeis (patrimoniais e de resultado)$t$),
  ('pcac26-ampl-v1-087', $s$Contabilidade Geral e Análise Financeira$s$, $s$Contas contábeis (patrimoniais e de resultado)$s$, $q$Conteúdo de apoio: A depreciação é a perda de valor de bens do imobilizado pelo uso, ação da natureza ou obsolescência. Ela é registrada como despesa e reduz o valor contábil do bem, por meio de conta redutora (depreciação acumulada).

A depreciação acumulada é uma conta classificada como
A) despesa antecipada.
B) receita operacional.
C) passivo exigível.
D) redutora do ativo imobilizado.
E) aumento do patrimônio líquido.$q$, 'D', $e$Gabarito: D. É retificadora (redutora) do ativo imobilizado, e reduz seu valor contábil.

Macete: Depreciação acumulada = a conta que "come" o valor do bem.$e$, '[]'::jsonb, 'média', $t$Contas contábeis (patrimoniais e de resultado)$t$),
  ('pcac26-ampl-v1-088', $s$Contabilidade Geral e Análise Financeira$s$, $s$Análise de movimentações financeiras$s$, $q$Conteúdo de apoio: A liquidez corrente é calculada por Ativo Circulante ÷ Passivo Circulante e mostra a capacidade de pagar as dívidas de curto prazo. Valores acima de 1 indicam que o circulante cobre as obrigações de curto prazo.

Uma empresa tem ativo circulante de R$ 300.000 e passivo circulante de R$ 200.000. Seu índice de liquidez corrente é de
A) 1,00.
B) 3,00.
C) 1,50.
D) 0,67.
E) 2,00.$q$, 'C', $e$Gabarito: C. 300.000 ÷ 200.000 = 1,50.

Macete: Liquidez corrente = AC ÷ PC. Acima de 1 é folga no curto prazo.$e$, '[]'::jsonb, 'difícil', $t$Análise de movimentações financeiras$t$),
  ('pcac26-ampl-v1-089', $s$Contabilidade Geral e Análise Financeira$s$, $s$Análise de movimentações financeiras$s$, $q$Conteúdo de apoio: A conciliação bancária compara os registros da empresa com o extrato do banco para identificar diferenças, como cheques emitidos e não compensados, depósitos em trânsito, tarifas e juros não contabilizados.

A conciliação bancária tem por objetivo
A) apurar o lucro bruto.
B) comparar o saldo contábil com o extrato bancário e identificar diferenças.
C) emitir o balanço consolidado.
D) registrar a depreciação.
E) calcular o imposto de renda.$q$, 'B', $e$Gabarito: B. Confronta o caixa/banco registrado pela empresa com o extrato do banco, apontando e explicando as divergências.

Macete: Conciliar = bater o que a empresa anotou com o que o banco registrou.$e$, '[]'::jsonb, 'fácil', $t$Análise de movimentações financeiras$t$),
  ('pcac26-ampl-v1-090', $s$Contabilidade Geral e Análise Financeira$s$, $s$Análise de movimentações financeiras$s$, $q$Conteúdo de apoio: Em análise de movimentações para fins de investigação, sinais de alerta incluem depósitos fracionados em valores logo abaixo do limite de comunicação, movimentações incompatíveis com a renda declarada e contas que recebem e repassam rapidamente os valores. Instituições financeiras comunicam operações suspeitas ao COAF.

Receber vários depósitos fracionados e repassá-los rapidamente a terceiros, incompatíveis com a renda declarada do titular, é comportamento que, em análise financeira, pode configurar
A) simples planejamento tributário regular.
B) operação com indícios de ocultação de origem (sinal de alerta).
C) aplicação de renda fixa.
D) pagamento de dividendos.
E) reserva de lucros.$q$, 'B', $e$Gabarito: B. Fracionamento e repasse rápido, sem compatibilidade com a renda, são tipologias clássicas de alerta para lavagem de dinheiro, a serem comunicadas e investigadas.

Macete: Dinheiro que entra e sai rápido, sem lógica de renda: acenda o alerta.$e$, '[]'::jsonb, 'média', $t$Análise de movimentações financeiras$t$),
  ('pcac26-ampl-v1-091', $s$Contabilidade Geral e Análise Financeira$s$, $s$Sistema bancário e operações financeiras$s$, $q$Conteúdo de apoio: O Sistema Financeiro Nacional é regulado pelo Conselho Monetário Nacional (CMN), órgão normativo, e o Banco Central do Brasil (BCB) executa a política monetária e fiscaliza as instituições financeiras. A Comissão de Valores Mobiliários (CVM) regula o mercado de capitais.

No Sistema Financeiro Nacional, a fiscalização das instituições financeiras cabe ao
A) Tribunal de Contas da União.
B) Instituto Brasileiro de Geografia e Estatística.
C) Banco Central do Brasil.
D) Ministério da Justiça.
E) Conselho Federal de Contabilidade.$q$, 'C', $e$Gabarito: C. O BCB fiscaliza as instituições financeiras; o CMN edita normas; a CVM atua no mercado de valores mobiliários.

Macete: CMN dita a regra; BCB fiscaliza a banca; CVM cuida das bolsas.$e$, '[]'::jsonb, 'média', $t$Sistema bancário e operações financeiras$t$),
  ('pcac26-ampl-v1-092', $s$Contabilidade Geral e Análise Financeira$s$, $s$Sistema bancário e operações financeiras$s$, $q$Conteúdo de apoio: O PIX é arranjo de pagamentos instantâneos do Banco Central, disponível 24h por dia, todos os dias. O TED é transferência eletrônica disponível, com liquidação no mesmo dia, em horário de funcionamento do sistema; o DOC foi descontinuado. O boleto bancário usa código de barras.

Entre os meios de pagamento, aquele que se caracteriza por funcionar de forma instantânea, 24 horas por dia, em todos os dias do ano, é o
A) cheque comum.
B) TED, exclusivamente.
C) ordem de pagamento física.
D) PIX.
E) boleto compensável em dias úteis.$q$, 'D', $e$Gabarito: D. O PIX opera de modo instantâneo, 24 horas por dia, todos os dias.

Macete: PIX = instantâneo e sem folga.$e$, '[]'::jsonb, 'difícil', $t$Sistema bancário e operações financeiras$t$),
  ('pcac26-ampl-v1-093', $s$Contabilidade Geral e Análise Financeira$s$, $s$Sistema bancário e operações financeiras$s$, $q$Conteúdo de apoio: O sigilo bancário é protegido por lei complementar (LC 105/2001), mas pode ser afastado por ordem judicial, por requisição de comissões parlamentares de inquérito e em hipóteses legais específicas. As instituições devem comunicar ao COAF operações atípicas.

Segundo a legislação, a quebra do sigilo bancário, para fins de investigação, pode ser determinada por
A) pedido verbal de terceiros.
B) simples solicitação de qualquer particular.
C) vontade do gerente.
D) decisão judicial, por exemplo.
E) decisão de associações privadas.$q$, 'D', $e$Gabarito: D. A regra é o sigilo, mas ele cede por ordem judicial e nas hipóteses legais.

Macete: Sigilo bancário: regra; exceção: ordem judicial (e CPI, na forma da lei).$e$, '[]'::jsonb, 'fácil', $t$Sistema bancário e operações financeiras$t$),
  ('pcac26-ampl-v1-094', $s$Tecnologia da Informação e Segurança da Informação$s$, $s$Criptografia, hash, blockchain e perícia digital$s$, $q$Conteúdo de apoio: Na criptografia simétrica, a mesma chave cifra e decifra (rápida; exemplo: AES). Na assimétrica, há um par de chaves: a pública cifra e a privada decifra (exemplo: RSA); na assinatura digital, a privada assina e a pública verifica.

Em um sistema de criptografia assimétrica, a mensagem cifrada com a chave pública do destinatário só poderá ser decifrada com
A) qualquer chave do sistema.
B) a chave privada do remetente.
C) a chave pública do remetente.
D) a mesma chave pública.
E) a chave privada do destinatário.$q$, 'E', $e$Gabarito: E. Quem cifra com a pública do destinatário garante que só o dono da privada correspondente leia a mensagem.

Macete: Pública tranca para o destinatário; só a privada dele destranca.$e$, '[]'::jsonb, 'média', $t$Criptografia, hash, blockchain e perícia digital$t$),
  ('pcac26-ampl-v1-095', $s$Tecnologia da Informação e Segurança da Informação$s$, $s$Criptografia, hash, blockchain e perícia digital$s$, $q$Conteúdo de apoio: Função hash gera, a partir de qualquer dado, um resumo de tamanho fixo. Qualquer alteração mínima no dado muda totalmente o hash, o que permite verificar integridade. Hash não é reversível. Algoritmos como SHA-256 são usados em perícia digital para comprovar que uma cópia é idêntica ao original.

Na perícia digital, o cálculo do hash (por exemplo, SHA-256) de um arquivo antes e depois da cópia serve principalmente para
A) apagar os metadados.
B) comprovar a integridade da cópia em relação ao original.
C) tornar o arquivo ilegível.
D) aumentar a velocidade do computador.
E) descobrir a senha do usuário.$q$, 'B', $e$Gabarito: B. Hashes idênticos indicam que o conteúdo não foi alterado.

Macete: Hash = impressão digital do arquivo: mudou um bit, mudou tudo.$e$, '[]'::jsonb, 'média', $t$Criptografia, hash, blockchain e perícia digital$t$),
  ('pcac26-ampl-v1-096', $s$Tecnologia da Informação e Segurança da Informação$s$, $s$Criptografia, hash, blockchain e perícia digital$s$, $q$Conteúdo de apoio: Blockchain é um registro distribuído em que blocos de dados são encadeados por hashes. Alterar um bloco exige refazer os seguintes, o que torna o registro resistente a adulteração. A rede é mantida por vários nós, sem autoridade central única.

A principal característica do blockchain que dificulta a adulteração de registros passados é
A) o encadeamento dos blocos por hash e a replicação entre vários nós.
B) o uso exclusivo de papel.
C) o armazenamento em um único servidor.
D) a ausência de qualquer criptografia.
E) a edição livre dos blocos antigos.$q$, 'A', $e$Gabarito: A. Cada bloco guarda o hash do anterior e há cópias distribuídas; alterar um bloco quebra a cadeia.

Macete: Corrente de blocos: mexeu num elo, todos os seguintes se alteram.$e$, '[]'::jsonb, 'difícil', $t$Criptografia, hash, blockchain e perícia digital$t$),
  ('pcac26-ampl-v1-097', $s$Tecnologia da Informação e Segurança da Informação$s$, $s$Marco Civil e crimes cibernéticos$s$, $q$Conteúdo de apoio: O Marco Civil da Internet (Lei 12.965/2014) estabelece princípios, garantias, direitos e deveres para o uso da internet no Brasil, como a neutralidade da rede, a proteção da privacidade e dos dados pessoais e a liberdade de expressão. Os provedores de conexão devem guardar os registros de conexão por 1 ano; os provedores de aplicações, os registros de acesso por 6 meses.

Segundo o Marco Civil da Internet, o provedor de conexão deve manter os registros de conexão, sob sigilo, pelo prazo de
A) 6 meses.
B) 30 dias.
C) 5 anos.
D) indeterminado.
E) 1 ano.$q$, 'E', $e$Gabarito: E. Provedor de conexão (acesso): 1 ano. Provedor de aplicações: 6 meses.

Macete: Conexão = 1 ano; aplicação = 6 meses (a conexão é a mais "antiga").$e$, '[]'::jsonb, 'fácil', $t$Marco Civil e crimes cibernéticos$t$),
  ('pcac26-ampl-v1-098', $s$Tecnologia da Informação e Segurança da Informação$s$, $s$Marco Civil e crimes cibernéticos$s$, $q$Conteúdo de apoio: A Lei 12.737/2012 (Lei Carolina Dieckmann) tipificou a invasão de dispositivo informático (art. 154-A do Código Penal): invadir dispositivo alheio, conectado ou não à rede, mediante violação indevida de mecanismo de segurança, com o fim de obter, adulterar ou destruir dados ou instalar vulnerabilidades. A Lei 14.155/2021 aumentou as penas.

A conduta de invadir dispositivo informático alheio, mediante violação indevida de mecanismo de segurança, para obter dados, está prevista no Código Penal como
A) peculato.
B) falsidade ideológica, exclusivamente.
C) invasão de dispositivo informático.
D) dano ao patrimônio histórico.
E) injúria racial.$q$, 'C', $e$Gabarito: C. O art. 154-A do Código Penal trata da invasão de dispositivo informático.

Macete: 154-A: A de Acesso indevido ao dispositivo.$e$, '[]'::jsonb, 'média', $t$Marco Civil e crimes cibernéticos$t$),
  ('pcac26-ampl-v1-099', $s$Tecnologia da Informação e Segurança da Informação$s$, $s$Marco Civil e crimes cibernéticos$s$, $q$Conteúdo de apoio: Para obter o conteúdo das comunicações privadas armazenadas por provedores, o Marco Civil exige ordem judicial. Os dados cadastrais (qualificação pessoal, filiação e endereço) podem ser requisitados por autoridades administrativas com competência legal, conforme a lei.

De acordo com o Marco Civil da Internet, a disponibilização do conteúdo de comunicações privadas armazenadas por provedores depende de
A) autorização do provedor, apenas.
B) solicitação verbal de autoridade.
C) ordem judicial.
D) simples pedido de qualquer interessado.
E) decisão de associação civil.$q$, 'C', $e$Gabarito: C. O conteúdo das comunicações privadas só pode ser fornecido mediante ordem judicial.

Macete: Conteúdo privado = juiz; cadastro = lei específica.$e$, '[]'::jsonb, 'média', $t$Marco Civil e crimes cibernéticos$t$),
  ('pcac26-ampl-v1-100', $s$Tecnologia da Informação e Segurança da Informação$s$, $s$Inteligência artificial generativa$s$, $q$Conteúdo de apoio: IA generativa produz novos conteúdos (texto, imagem, áudio, vídeo) a partir de padrões aprendidos em grandes volumes de dados. Pode produzir informações incorretas apresentadas com aparência convincente, as chamadas alucinações; por isso, as saídas devem ser verificadas.

Em ferramentas de IA generativa, a produção de informação falsa com aparência convincente é conhecida como
A) compilação.
B) fragmentação de disco.
C) alucinação.
D) virtualização.
E) criptografia.$q$, 'C', $e$Gabarito: C. Alucinação é o resultado plausível, porém incorreto, gerado pelo modelo.

Macete: IA "inventa" com segurança: sempre confira a fonte.$e$, '[]'::jsonb, 'difícil', $t$Inteligência artificial generativa$t$),
  ('pcac26-ampl-v1-101', $s$Tecnologia da Informação e Segurança da Informação$s$, $s$Inteligência artificial generativa$s$, $q$Conteúdo de apoio: Deepfake é a técnica que usa IA para criar ou alterar vídeos, áudios e imagens de modo a simular pessoas dizendo ou fazendo algo que não ocorreu. Seu uso pode configurar crimes, como fraude e difamação, e exige perícia para identificação.

A manipulação de imagem ou voz por IA para simular uma pessoa dizendo algo que nunca disse denomina-se
A) firewall.
B) phishing.
C) cookie.
D) backup.
E) deepfake.$q$, 'E', $e$Gabarito: E. Deepfake combina aprendizado profundo e falsificação para criar mídias sintéticas.

Macete: Deep (aprendizado profundo) + fake (falso).$e$, '[]'::jsonb, 'fácil', $t$Inteligência artificial generativa$t$),
  ('pcac26-ampl-v1-102', $s$Tecnologia da Informação e Segurança da Informação$s$, $s$Segurança da informação$s$, $q$Conteúdo de apoio: Os pilares da segurança da informação são confidencialidade (acesso só a quem tem direito), integridade (a informação não é alterada indevidamente) e disponibilidade (acesso quando necessário). Autenticidade e não repúdio complementam o conjunto.

Garantir que a informação não seja alterada de forma não autorizada refere-se ao princípio da
A) integridade.
B) portabilidade.
C) disponibilidade.
D) obsolescência.
E) confidencialidade.$q$, 'A', $e$Gabarito: A. Integridade = informação íntegra, sem alteração indevida. Confidencialidade = sigilo. Disponibilidade = acesso.

Macete: CID: Confidencialidade (sigilo), Integridade (sem mudança), Disponibilidade (acesso).$e$, '[]'::jsonb, 'média', $t$Segurança da informação$t$),
  ('pcac26-ampl-v1-103', $s$Tecnologia da Informação e Segurança da Informação$s$, $s$Segurança da informação$s$, $q$Conteúdo de apoio: Phishing é a fraude em que o golpista se passa por entidade confiável (por e-mail, mensagem ou site falso) para obter dados sensíveis. Ransomware sequestra dados por criptografia e exige pagamento. Engenharia social manipula pessoas para obter acesso ou informações.

O malware que criptografa os arquivos da vítima e exige pagamento para devolver o acesso é denominado
A) ransomware.
B) adware.
C) worm, exclusivamente.
D) keylogger.
E) spyware.$q$, 'A', $e$Gabarito: A. Ransomware sequestra os dados (ransom = resgate).

Macete: Ransom = resgate. Pagou? Nem sempre devolve.$e$, '[]'::jsonb, 'média', $t$Segurança da informação$t$),
  ('pcac26-ampl-v1-104', $s$Tecnologia da Informação e Segurança da Informação$s$, $s$Segurança da informação$s$, $q$Conteúdo de apoio: A autenticação multifator (MFA) combina dois ou mais fatores: algo que o usuário sabe (senha), algo que possui (token, celular) e algo que é (biometria). Ela reduz o risco de acesso indevido mesmo com a senha vazada.

Combinar senha e código enviado ao celular do usuário caracteriza, em segurança da informação,
A) autenticação de múltiplos fatores.
B) firewall de aplicação.
C) criptografia assimétrica.
D) fragmentação de dados.
E) backup incremental.$q$, 'A', $e$Gabarito: A. Senha (o que sabe) + celular (o que possui) são dois fatores diferentes.

Macete: Dois fatores de naturezas diferentes = MFA (duas senhas não contam).$e$, '[]'::jsonb, 'difícil', $t$Segurança da informação$t$),
  ('pcac26-ampl-v1-105', $s$Tecnologia da Informação e Segurança da Informação$s$, $s$Redes de computadores$s$, $q$Conteúdo de apoio: O endereço IP identifica um dispositivo em uma rede. O IPv4 usa 32 bits (ex.: 192.168.0.1) e o IPv6, 128 bits. Endereços privados (como 192.168.x.x) não são roteados na internet pública. O NAT permite que vários dispositivos compartilhem um IP público.

O protocolo de endereçamento IPv6 utiliza endereços de
A) 256 bits.
B) 128 bits.
C) 64 bits.
D) 16 bits.
E) 32 bits.$q$, 'B', $e$Gabarito: B. IPv4 tem 32 bits; IPv6 tem 128 bits.

Macete: 4 → 32 (4×8); 6 → 128.$e$, '[]'::jsonb, 'fácil', $t$Redes de computadores$t$),
  ('pcac26-ampl-v1-106', $s$Tecnologia da Informação e Segurança da Informação$s$, $s$Redes de computadores$s$, $q$Conteúdo de apoio: O DNS traduz nomes de domínio em endereços IP. O DHCP atribui endereços IP automaticamente aos dispositivos da rede. O HTTPS é o HTTP com criptografia (TLS), na porta 443.

O serviço responsável por atribuir automaticamente endereços IP aos dispositivos que se conectam a uma rede é o
A) SSH.
B) SMTP.
C) DHCP.
D) FTP.
E) DNS.$q$, 'C', $e$Gabarito: C. DHCP distribui IP automaticamente. DNS resolve nomes.

Macete: DHCP = "dá" o IP; DNS = "descobre" o IP.$e$, '[]'::jsonb, 'média', $t$Redes de computadores$t$),
  ('pcac26-ampl-v1-107', $s$Tecnologia da Informação e Segurança da Informação$s$, $s$Redes de computadores$s$, $q$Conteúdo de apoio: O firewall controla o tráfego de rede com base em regras, permitindo ou bloqueando conexões. O IDS detecta e alerta sobre atividades suspeitas; o IPS, além de detectar, pode bloquear. A VPN cria um túnel criptografado entre o usuário e a rede.

O recurso que cria um canal criptografado entre o dispositivo do usuário e a rede da organização pela internet é a
A) planilha eletrônica.
B) DHCP.
C) fragmentação.
D) VPN.
E) DNS.$q$, 'D', $e$Gabarito: D. A VPN estabelece um túnel seguro por meio da rede pública.

Macete: VPN = túnel privado dentro da rede pública.$e$, '[]'::jsonb, 'média', $t$Redes de computadores$t$),
  ('pcac26-ampl-v1-108', $s$Tecnologia da Informação e Segurança da Informação$s$, $s$Metadados$s$, $q$Conteúdo de apoio: Metadados são dados que descrevem outros dados. Em arquivos, podem incluir autor, data de criação e modificação, programa usado e, em imagens, o modelo da câmera e a localização (EXIF). Em perícia, os metadados ajudam a reconstruir a origem e a história do arquivo.

Em uma fotografia digital, a informação sobre data, modelo do aparelho e coordenadas de geolocalização, gravada no arquivo, constitui exemplo de
A) metadados (EXIF).
B) senha de acesso.
C) pixels da imagem.
D) código-fonte.
E) cookie de sessão.$q$, 'A', $e$Gabarito: A. EXIF são metadados incorporados às imagens, que podem revelar data, aparelho e local.

Macete: Metadado = dado sobre o dado (quem, quando, onde, com o quê).$e$, '[]'::jsonb, 'difícil', $t$Metadados$t$),
  ('pcac26-ampl-v1-109', $s$Tecnologia da Informação e Segurança da Informação$s$, $s$Metadados$s$, $q$Conteúdo de apoio: Metadados podem ser alterados ou removidos, e plataformas como redes sociais costumam removê-los ao compartilhar imagens. Por isso, a análise de metadados é um indício e deve ser confrontada com outras provas.

Ao receber uma imagem que foi compartilhada por aplicativo de mensagens, o perito observa que os metadados de localização não estão presentes. A explicação mais provável é que
A) o aparelho não possuía câmera.
B) o aplicativo pode ter removido os metadados durante o envio.
C) não existiu fotografia.
D) a imagem é obrigatoriamente falsa.
E) a imagem foi tirada em local sem GPS, obrigatoriamente.$q$, 'B', $e$Gabarito: B. Muitos aplicativos removem metadados por privacidade; a ausência, por si só, não prova falsidade.

Macete: Sem metadados não é igual a falso: pode ter sido removido.$e$, '[]'::jsonb, 'fácil', $t$Metadados$t$),
  ('pcac26-ampl-v1-110', $s$Tecnologia da Informação e Segurança da Informação$s$, $s$Bancos de dados$s$, $q$Conteúdo de apoio: Em um banco de dados relacional, os dados ficam em tabelas, com linhas (registros) e colunas (campos). A chave primária identifica unicamente cada registro; a chave estrangeira relaciona uma tabela a outra. A linguagem SQL consulta e manipula os dados (SELECT, INSERT, UPDATE, DELETE).

Em um banco de dados relacional, o campo que identifica de modo único cada registro de uma tabela é a
A) chave estrangeira.
B) consulta.
C) view.
D) chave primária.
E) visão.$q$, 'D', $e$Gabarito: D. A chave primária é única e não nula; a estrangeira faz o vínculo com outra tabela.

Macete: Primária = identidade do registro; estrangeira = ponte para outra tabela.$e$, '[]'::jsonb, 'média', $t$Bancos de dados$t$),
  ('pcac26-ampl-v1-111', $s$Tecnologia da Informação e Segurança da Informação$s$, $s$Bancos de dados$s$, $q$Conteúdo de apoio: O comando SQL SELECT recupera dados; o WHERE filtra as linhas; o ORDER BY ordena; o GROUP BY agrupa. Exemplo: SELECT nome FROM pessoas WHERE cidade = 'Feijó' ORDER BY nome;

Em SQL, a cláusula utilizada para filtrar os registros retornados por uma consulta é
A) GROUP BY.
B) WHERE.
C) CREATE.
D) ORDER BY.
E) INSERT.$q$, 'B', $e$Gabarito: B. WHERE estabelece a condição de filtragem; ORDER BY ordena; GROUP BY agrupa.

Macete: W de "onde": filtra onde a condição é verdadeira.$e$, '[]'::jsonb, 'média', $t$Bancos de dados$t$)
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
