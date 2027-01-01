-- Arquivologia: 35 questões autorais de treino (estilo IDECAN), aprofundando métodos de
-- arquivamento (9), protocolo/tramitação (9), avaliação documental (7) e tabela de
-- temporalidade (10) além do que os lotes 03, 04 e 05 já cobriam (conferido por leitura
-- integral dos três arquivos antes de escrever estas, para não repetir conteúdo). Questões
-- autorais, não são transcrição de prova. Gabaritos conferidos em: Marilena Leite Paes,
-- Arquivo: teoria e prática (Editora FGV, 2004); Dicionário Brasileiro de Terminologia
-- Arquivística (Conarq, 2005); Lei 8.159/1991; Decreto 4.073/2002; normativos reais de CPAD
-- (TJSE, Cade, TJSP, UFPA) para as questões de avaliação documental.
-- Idempotente: a chave única (board, contest_name, career_name, exam_year, exam_type,
-- item_number) já existe em public.board_exam_questions; ON CONFLICT DO NOTHING evita
-- duplicar se este arquivo for rodado mais de uma vez.
insert into public.board_exam_questions
  (contest_name, board, exam_type, exam_year, state, career_category, career_name, subject, tested_topic, syllabus_topic_id, difficulty,
   item_number, stem, options, official_answer, explanation, content_status, needs_visual, legal_review_required, source_url, answer_key_url, verified_at, review_note)
select 'PC-AC 2026 — reforço autoral (estilo IDECAN) — lote 06 (Arquivologia)', 'AUTORAL', 'Autoral', 2026, 'AC', 'Polícia Civil', 'Oficial Investigador', 'Arquivologia',
  v.topic, '2d81efdc-c368-4a26-a615-e667f7e9f453'::uuid, 'média', v.n, v.stem, v.options::jsonb, v.answer, v.txt, 'active', false, false,
  'https://www.gov.br/conarq/pt-br/centrais-de-conteudo/publicacoes/dicionrio_de_terminologia_arquivistica.pdf',
  'https://www.gov.br/conarq/pt-br/centrais-de-conteudo/publicacoes/dicionrio_de_terminologia_arquivistica.pdf', now(),
  'Questão autoral de treino, inspirada no formato IDECAN. Não é transcrição de prova.'
from (values
  (1, 'Arquivologia: métodos de arquivamento', 'Quanto à necessidade de consulta a um instrumento auxiliar para localizar o documento, os métodos de arquivamento se dividem em sistema direto, indireto e semi-indireto. O método alfanumérico, que combina letras e números, pertence ao sistema:', '{"A": "direto, porque a busca é feita sem qualquer consulta prévia.", "B": "indireto, porque exige sempre um índice remissivo completo.", "C": "semi-indireto, porque dispensa parte, mas não toda, a consulta a um índice.", "D": "numérico, porque usa números como elemento principal.", "E": "nenhum dos três, por ser um método exclusivamente padronizado."}', 'C', 'Gabarito C. O alfanumérico combina letras e números e, por isso, é classificado como semi-indireto: parte da busca é feita diretamente (pela letra), sem exigir a consulta completa a um índice, como exigiria um método totalmente indireto.

Por que as outras estão erradas: A) o direto (ex.: alfabético) não precisa de índice algum. B) o indireto (ex.: numérico simples) exige o índice por inteiro para achar o número. D) "numérico" não é o nome do sistema, é um método. E) o alfanumérico é um método básico, que combina letra e número, não um padronizado.

Macete: direto = sem índice; indireto = com índice; semi-indireto (alfanumérico) = só parte da consulta.

Fonte: métodos de arquivamento (sistemas direto, indireto e semi-indireto), conforme Marilena Leite Paes, Arquivo: teoria e prática (Editora FGV, 2004).'),
  (2, 'Arquivologia: métodos de arquivamento', 'O método padronizado em que a ordenação alfabética é reforçada por um código de cinco cores, atribuído conforme a segunda letra do nome do correspondente, é o:', '{"A": "soundex.", "B": "variadex.", "C": "rôneo.", "D": "mnemônico.", "E": "automático."}', 'B', 'Gabarito B. O variadex é um método padronizado que soma ao método alfabético um código de cinco cores, definido pela segunda letra do nome, para facilitar a localização visual.

Por que as outras estão erradas: A) soundex usa código fonético, pelo som do nome, não cor. C) e D) rôneo e mnemônico são métodos padronizados considerados obsoletos, sem uso de cores por segunda letra. E) automático é outro método padronizado, distinto do variadex.

Macete: variadex = alfabético + 5 cores pela 2ª letra.

Fonte: métodos de arquivamento padronizados, conforme Marilena Leite Paes, Arquivo: teoria e prática (Editora FGV, 2004).'),
  (3, 'Arquivologia: métodos de arquivamento', 'O método padronizado que ordena os documentos por um código baseado no som do nome do correspondente, e não pela sequência estrita das letras, de modo a agrupar nomes de grafia diferente mas pronúncia semelhante, é o:', '{"A": "soundex (fonético).", "B": "variadex.", "C": "dígito-terminal.", "D": "duplex.", "E": "geográfico."}', 'A', 'Gabarito A. O soundex (método fonético) usa um código baseado no som do nome, o que agrupa nomes com grafias diferentes, mas pronúncia parecida, reduzindo erros de arquivamento por variação ortográfica.

Por que as outras estão erradas: B) variadex usa cores pela segunda letra, não som. C) dígito-terminal é método numérico, lido em grupos. D) duplex é ideográfico numérico, por assunto. E) geográfico usa o lugar.

Macete: soundex = som; variadex = cor.

Fonte: métodos de arquivamento padronizados, conforme Marilena Leite Paes, Arquivo: teoria e prática (Editora FGV, 2004).'),
  (4, 'Arquivologia: métodos de arquivamento', 'No método ideográfico alfabético, a variante em que os assuntos são agrupados sob títulos gerais e depois subdivididos hierarquicamente (cada grupo, internamente, em ordem alfabética) chama-se:', '{"A": "dicionário.", "B": "enciclopédico.", "C": "duplex.", "D": "decimal.", "E": "numérico simples."}', 'B', 'Gabarito B. No método enciclopédico, os assuntos são agrupados sob títulos gerais e, dentro de cada grupo, subdivididos hierarquicamente em ordem alfabética (ex.: Finanças, depois Contabilidade, depois Auditoria).

Por que as outras estão erradas: A) no dicionário, os assuntos ficam em ordem alfabética simples, sem agrupamento hierárquico prévio. C) e D) duplex e decimal são ideográficos numéricos, não alfabéticos. E) numérico simples não é por assunto.

Macete: dicionário é só alfabético e direto; enciclopédico tem grupo geral com subdivisão hierárquica.

Fonte: métodos de arquivamento ideográficos, conforme Marilena Leite Paes, Arquivo: teoria e prática (Editora FGV, 2004).'),
  (5, 'Arquivologia: métodos de arquivamento', 'No método unitermo (indexação coordenada), cada documento recebe um número sequencial, e a recuperação é feita por meio de:', '{"A": "um índice alfabético remissivo com o nome do correspondente.", "B": "fichas com palavras-chave (descritores), que remetem aos números dos documentos que tratam daquele termo.", "C": "um código de cinco cores pela segunda letra do assunto.", "D": "a leitura do número em grupos, da direita para a esquerda.", "E": "a ordem geográfica de procedência do documento."}', 'B', 'Gabarito B. No unitermo, cada documento recebe um número sequencial, e fichas de palavras-chave (descritores) indicam quais documentos tratam de cada termo, permitindo cruzar mais de um descritor na busca.

Por que as outras estão erradas: A) índice por nome é característico do numérico simples. C) cores por segunda letra é do variadex. D) leitura em grupos da direita para a esquerda é do dígito-terminal. E) ordem geográfica é do método geográfico.

Macete: unitermo busca por palavra-chave (descritor), não por nome nem por lugar.

Fonte: métodos de arquivamento ideográficos numéricos, conforme Marilena Leite Paes, Arquivo: teoria e prática (Editora FGV, 2004).'),
  (6, 'Arquivologia: métodos de arquivamento', 'Pelas regras de alfabetação, um sobrenome composto por um substantivo e um adjetivo, ou unido por hífen, deve ser tratado, para fins de ordenação, como:', '{"A": "dois elementos separados, alfabetados de forma independente.", "B": "um elemento único, que não se separa.", "C": "parte do prenome.", "D": "uma preposição, sendo ignorado.", "E": "um grau de parentesco."}', 'B', 'Gabarito B. Sobrenomes compostos por substantivo e adjetivo, ou ligados por hífen, não se separam na alfabetação; são tratados como um elemento único (ex.: "Villa-Lobos" ou "Castelo Branco").

Por que as outras estão erradas: A) separá-los contraria a regra, que os trata como uma unidade. C) não tem relação com prenome. D) não é preposição. E) grau de parentesco é outra regra (Filho, Neto, Sobrinho, Júnior).

Macete: substantivo+adjetivo ou nome com hífen = não separa.

Fonte: regras de alfabetação, conforme Marilena Leite Paes, Arquivo: teoria e prática (Editora FGV, 2004).'),
  (7, 'Arquivologia: métodos de arquivamento', 'Pelas regras de alfabetação, os nomes iniciados por "Santa", "Santo" ou "São" seguem a mesma regra dos:', '{"A": "artigos e preposições, sendo ignorados.", "B": "sobrenomes compostos, não se separando do elemento seguinte.", "C": "graus de parentesco, indo ao final entre parênteses.", "D": "nomes espanhóis, alfabetados pelo penúltimo sobrenome.", "E": "nomes orientais, mantidos sem qualquer inversão."}', 'B', 'Gabarito B. "Santa", "Santo" e "São" seguem a regra dos sobrenomes compostos: não se separam do elemento que vem a seguir (ex.: "Santa Rita" é tratado como uma unidade).

Por que as outras estão erradas: A) não são ignorados como artigo/preposição. C) não são grau de parentesco. D) a regra dos nomes espanhóis é outra, específica. E) nomes orientais têm regra própria, de não inversão.

Macete: Santa/Santo/São grudam no nome seguinte, como um sobrenome composto.

Fonte: regras de alfabetação, conforme Marilena Leite Paes, Arquivo: teoria e prática (Editora FGV, 2004).'),
  (8, 'Arquivologia: métodos de arquivamento', 'Pelas regras de alfabetação de nomes estrangeiros, um nome espanhol como "Diego Armando Maradona Franco" deve ser alfabetado pelo:', '{"A": "último sobrenome, como nos demais nomes estrangeiros.", "B": "prenome, por não ter sobrenome definido.", "C": "penúltimo sobrenome, que corresponde ao sobrenome paterno.", "D": "primeiro sobrenome citado.", "E": "sobrenome materno, sempre colocado em primeiro lugar."}', 'C', 'Gabarito C. Nos nomes espanhóis, a alfabetação é feita pelo penúltimo sobrenome, que é o sobrenome paterno (o último costuma ser o materno) — por isso "Diego Armando Maradona Franco" entra como "MARADONA FRANCO, Diego Armando".

Por que as outras estão erradas: A) a regra geral do último sobrenome vale para a maioria dos nomes estrangeiros, mas não para os espanhóis, que têm regra própria. B) o nome tem sobrenomes, só não segue a regra geral. D) não é o primeiro sobrenome citado. E) o materno não vai em primeiro lugar; ele fica por último, mas não é a chave de ordenação.

Macete: nome espanhol foge da regra geral: entra pelo penúltimo (paterno), não pelo último.

Fonte: regras de alfabetação de nomes estrangeiros, conforme Marilena Leite Paes, Arquivo: teoria e prática (Editora FGV, 2004).'),
  (9, 'Arquivologia: métodos de arquivamento', 'Pelas regras de alfabetação, os nomes orientais (japoneses, chineses e árabes), ao contrário dos demais nomes estrangeiros, devem ser registrados:', '{"A": "pelo último sobrenome, invertendo a ordem como nos nomes ocidentais.", "B": "pelo penúltimo sobrenome, como nos nomes espanhóis.", "C": "como se apresentam, sem qualquer inversão.", "D": "apenas pelo prenome, ignorando o sobrenome.", "E": "entre parênteses, ao final do registro."}', 'C', 'Gabarito C. Os nomes orientais (japoneses, chineses e árabes) são registrados como se apresentam, sem a inversão que se aplica aos nomes ocidentais.

Por que as outras estão erradas: A) é justamente a regra que não se aplica aos nomes orientais. B) a regra do penúltimo sobrenome é dos nomes espanhóis. D) o sobrenome não é ignorado, só não há inversão. E) não vão entre parênteses; isso vale para títulos e artigos de firmas.

Macete: nome ocidental inverte; nome espanhol usa o penúltimo; nome oriental não inverte nada.

Fonte: regras de alfabetação de nomes estrangeiros, conforme Marilena Leite Paes, Arquivo: teoria e prática (Editora FGV, 2004).'),
  (10, 'Arquivologia: protocolo e controle da tramitação', 'A primeira atividade do protocolo, que consiste em receber a correspondência ou o documento e verificar, antes de tudo, se ele é mesmo destinado ao órgão, é denominada:', '{"A": "recebimento.", "B": "registro.", "C": "distribuição.", "D": "expedição.", "E": "autuação."}', 'A', 'Gabarito A. O recebimento é a primeira atividade: receber a correspondência e conferir se ela é realmente destinada ao órgão, antes de qualquer registro ou distribuição.

Por que as outras estão erradas: B) registro é a anotação da entrada, ato posterior ao recebimento. C) distribuição encaminha o documento já registrado ao setor competente. D) expedição é a saída do documento. E) autuação é a formação do processo.

Macete: primeiro recebe e confere; só depois registra.

Fonte: protocolo, conforme Marilena Leite Paes, Arquivo: teoria e prática (Editora FGV, 2004); Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).'),
  (11, 'Arquivologia: protocolo e controle da tramitação', 'Ao receber uma correspondência com indicação de sigilo (ex.: lacrada e endereçada pessoalmente à autoridade), a rotina correta do protocolo é:', '{"A": "abrir, registrar o conteúdo integralmente e depois encaminhar.", "B": "registrar apenas os dados externos do envelope (sem abri-lo) e encaminhar fechado ao destinatário ou ao setor de tratamento de documentos sigilosos.", "C": "eliminar a correspondência, por não poder ser processada.", "D": "abrir e fotocopiar o conteúdo antes de encaminhar.", "E": "devolver ao remetente sem qualquer registro."}', 'B', 'Gabarito B. Correspondência sigilosa não deve ser aberta pelo protocolo comum; registram-se apenas os dados externos visíveis (remetente, data, destinatário) e ela é encaminhada fechada ao destinatário ou ao setor responsável pelo tratamento de documentos sigilosos.

Por que as outras estão erradas: A) abrir e registrar o conteúdo viola o sigilo. C) não há base para eliminar a correspondência. D) fotocopiar o conteúdo sigiloso sem autorização também viola o sigilo. E) a correspondência deve ser registrada e tramitada, não devolvida sem mais.

Macete: sigiloso não se abre no protocolo comum; só se registra por fora e se encaminha fechado.

Fonte: protocolo e tratamento de documentos sigilosos, conforme prática de protocolo e gestão de documentos (ex.: Paes, Arquivo: teoria e prática).'),
  (12, 'Arquivologia: protocolo e controle da tramitação', 'A concessão de vista de um processo a um interessado, para que ele tome conhecimento do conteúdo sem retirar o processo do controle do órgão, é controlada pelo:', '{"A": "arquivo permanente, que decide sozinho sobre o acesso.", "B": "protocolo, mediante registro da vista concedida.", "C": "serviço de avaliação documental.", "D": "plano de classificação.", "E": "tabela de temporalidade."}', 'B', 'Gabarito B. A vista do processo (consulta pelo interessado, sem retirada do controle do órgão) é controlada pelo protocolo, que registra a concessão para manter o rastreamento da movimentação e do acesso.

Por que as outras estão erradas: A) o arquivo permanente não é quem controla vista de processo em tramitação. C) avaliação documental decide prazos e destinação, não vista. D) e E) são instrumentos de classificação e de prazos, não de controle de acesso/vista.

Macete: vista é consulta controlada pelo protocolo, sem tirar o processo do órgão.

Fonte: protocolo e controle da tramitação, conforme prática de protocolo (ex.: Paes, Arquivo: teoria e prática).'),
  (13, 'Arquivologia: protocolo e controle da tramitação', 'Quando um processo é emprestado a uma unidade ou servidor, permanecendo sob o controle do protocolo quanto ao prazo e à responsabilidade de devolução, essa operação é denominada:', '{"A": "carga.", "B": "apensação.", "C": "desentranhamento.", "D": "expedição.", "E": "recolhimento."}', 'A', 'Gabarito A. A carga é o empréstimo controlado do processo a uma unidade ou pessoa, com prazo e responsabilidade de devolução, sem que ele saia do controle do protocolo — por isso, em regra, processos incluídos em editais de eliminação não podem estar em carga.

Por que as outras estão erradas: B) apensação é a juntada temporária de processos. C) desentranhamento é a retirada de um documento do processo. D) expedição é a saída do documento para fora do órgão. E) recolhimento é a entrega ao arquivo permanente.

Macete: carga é empréstimo controlado; o processo continua sob o protocolo.

Fonte: prática de protocolo, conforme normativos de gestão documental do Judiciário (ex.: regras de carga de processos em editais de eliminação).'),
  (14, 'Arquivologia: protocolo e controle da tramitação', 'Ao formar um processo, cada folha deve ser:', '{"A": "deixada sem numeração, já que o protocolo a identifica pelo número do processo.", "B": "numerada e rubricada sequencialmente, sem falhas na numeração.", "C": "numerada apenas na capa do processo.", "D": "numerada apenas quando o processo é enviado a outro órgão.", "E": "identificada só pela data, sem número de folha."}', 'B', 'Gabarito B. Cada folha do processo deve ser numerada e rubricada em sequência, sem falhas, o que permite conferir a integridade do processo e detectar qualquer retirada ou inserção indevida de documento.

Por que as outras estão erradas: A) a numeração de folha é distinta do número do processo, e é indispensável. C) não basta numerar a capa; cada folha deve ser numerada. D) a numeração é contínua desde a formação do processo, não só ao enviar a outro órgão. E) data não substitui a numeração sequencial de folhas.

Macete: processo sem numeração de folha contínua não tem como provar integridade.

Fonte: prática de formação e controle de processos, conforme literatura de protocolo (ex.: Paes, Arquivo: teoria e prática).'),
  (15, 'Arquivologia: protocolo e controle da tramitação', 'A adoção de um sistema eletrônico de protocolo e tramitação de processos (como o processo eletrônico) tem, sobre as atividades essenciais do protocolo tradicional (registro, classificação, distribuição, controle da tramitação), o efeito de:', '{"A": "eliminá-las, já que o sistema dispensa qualquer uma delas.", "B": "mantê-las, ainda que automatizadas e registradas em meio digital.", "C": "restringi-las apenas ao registro de entrada.", "D": "transferi-las integralmente para a avaliação documental.", "E": "substituí-las pela tabela de temporalidade."}', 'B', 'Gabarito B. O processo eletrônico automatiza o protocolo tradicional, mas mantém as mesmas atividades essenciais — registro, classificação, distribuição e controle da tramitação —, agora executadas e registradas em meio digital.

Por que as outras estão erradas: A) nenhuma dessas atividades é eliminada; elas continuam necessárias. C) o sistema eletrônico não se limita ao registro de entrada. D) avaliação documental é atividade distinta, de prazos e destinação. E) a tabela de temporalidade trata de prazos, não substitui as atividades de protocolo.

Macete: o meio muda (de papel para eletrônico); a função do protocolo continua a mesma.

Fonte: gestão documental e processo eletrônico, conforme e-ARQ Brasil (Conarq, 2011); Guia de gestão de documentos para os órgãos e entidades do Poder Executivo Federal (Arquivo Nacional, 2025).'),
  (16, 'Arquivologia: protocolo e controle da tramitação', 'O acompanhamento, pelo setor de protocolo, dos prazos de resposta e de andamento de um processo em tramitação tem por finalidade:', '{"A": "decidir o mérito do processo no lugar da autoridade competente.", "B": "monitorar e sinalizar atrasos, sem substituir a decisão de mérito, que continua com a autoridade competente.", "C": "substituir o despacho da autoridade.", "D": "eliminar o processo quando o prazo vence.", "E": "arquivar definitivamente o processo, independentemente do seu andamento."}', 'B', 'Gabarito B. O controle de prazos pelo protocolo serve para monitorar e sinalizar atrasos na tramitação, sem decidir o mérito do processo — essa decisão continua sendo da autoridade competente.

Por que as outras estão erradas: A) e C) o protocolo não decide o mérito nem substitui o despacho da autoridade. D) o vencimento do prazo de tramitação não gera eliminação automática do processo. E) o protocolo não arquiva definitivamente por conta própria, à revelia do andamento.

Macete: protocolo controla o prazo; quem decide o mérito é a autoridade.

Fonte: prática de protocolo e controle de prazos, conforme literatura de gestão documental (ex.: Paes, Arquivo: teoria e prática).'),
  (17, 'Arquivologia: protocolo e controle da tramitação', 'Um servidor, por engano, reúne definitivamente dois processos distintos como se fossem um só, quando deveria apenas juntá-los temporariamente para exame conjunto. O erro está em confundir:', '{"A": "registro com distribuição.", "B": "expedição com recebimento.", "C": "anexação com apensação.", "D": "autuação com desentranhamento.", "E": "arquivamento com desarquivamento."}', 'C', 'Gabarito C. A anexação é a juntada definitiva de um processo a outro, que perde sua individualidade; a apensação é a juntada temporária, para exame conjunto, preservando a identidade de cada processo, que pode ser desapensado depois. O servidor confundiu as duas.

Por que as outras estão erradas: A) registro e distribuição são atividades distintas de entrada/encaminhamento, sem relação com o erro descrito. B) expedição e recebimento são saída e entrada de documentos, não o erro descrito. D) autuação forma o processo; desentranhamento retira documento de um processo — nenhuma é o erro descrito. E) arquivamento e desarquivamento tratam de guarda e retirada do arquivo, não de juntada de processos.

Macete: apensar é temporário (pode separar depois); anexar é definitivo (perde a identidade).

Fonte: protocolo e controle da tramitação, conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbetes apensação e anexação).'),
  (18, 'Arquivologia: protocolo e controle da tramitação', 'Após a expedição de um documento a destinatário externo, a prática recomendada para garantir o controle da tramitação é:', '{"A": "considerar a expedição automaticamente concluída, sem qualquer registro posterior.", "B": "registrar e, quando possível, confirmar o recebimento pelo destinatário (ex.: aviso de recebimento).", "C": "eliminar a cópia do documento expedido, para economizar espaço.", "D": "devolver o documento ao setor de origem, sem enviá-lo ao destinatário.", "E": "arquivar o documento expedido no arquivo permanente, antes mesmo do envio."}', 'B', 'Gabarito B. Para manter o controle da tramitação, a expedição deve ser registrada e, quando possível, confirmado o recebimento pelo destinatário (por exemplo, por aviso de recebimento), o que permite comprovar que o documento chegou a quem de direito.

Por que as outras estão erradas: A) considerar a expedição concluída sem qualquer registro compromete o controle da tramitação. C) eliminar a cópia expedida sem seguir a tabela de temporalidade não é prática recomendada. D) contraria o próprio objetivo da expedição, que é enviar ao destinatário. E) o arquivamento no permanente não precede o envio; seria incoerente com a função de expedir.

Macete: expedir é enviar, mas o controle exige registro — e, se possível, confirmação de chegada.

Fonte: protocolo e controle da tramitação, conforme prática de protocolo (ex.: Paes, Arquivo: teoria e prática).'),
  (19, 'Arquivologia: avaliação documental', 'A missão central da Comissão Permanente de Avaliação de Documentos (CPAD) de um órgão é:', '{"A": "decidir, isoladamente e sem critérios técnicos, o que deve ser eliminado.", "B": "orientar e realizar o processo de análise, avaliação e seleção dos documentos produzidos e acumulados, para definir sua destinação final.", "C": "substituir o arquivo corrente na guarda do dia a dia.", "D": "fiscalizar exclusivamente o protocolo de entrada de documentos.", "E": "aprovar sozinha, sem qualquer outra instância, a eliminação de documentos de guarda permanente."}', 'B', 'Gabarito B. A CPAD orienta e realiza o processo de análise, avaliação e seleção da documentação produzida e acumulada pelo órgão, para definir a destinação final (eliminação ou recolhimento), normalmente com composição multidisciplinar (arquivista, representantes da área jurídica, histórica, de TI e das unidades produtoras).

Por que as outras estão erradas: A) a avaliação segue critérios técnicos definidos, não decisão isolada sem critério. C) a CPAD não substitui o arquivo corrente na guarda cotidiana. D) sua função vai muito além da fiscalização do protocolo de entrada. E) documentos de guarda permanente não podem ser eliminados, ainda que pela CPAD.

Macete: CPAD analisa, avalia e seleciona — quem decide a destinação é a autoridade competente, com base no parecer da CPAD.

Fonte: composição e atribuições de Comissões Permanentes de Avaliação de Documentos, conforme normativos de CPAD de órgãos públicos (ex.: TJSE, Cade, TJSP, UFPA) e Decreto 4.073/2002.'),
  (20, 'Arquivologia: avaliação documental', 'Antes de efetivar a eliminação de documentos já avaliados, a prática recomendada é a publicação de um(a):', '{"A": "edital ou listagem de eliminação, para conhecimento público e eventual impugnação por interessados.", "B": "tabela de temporalidade nova, substituindo a anterior.", "C": "plano de classificação revisado.", "D": "certidão de arquivamento definitivo.", "E": "ata de apensação dos documentos eliminados."}', 'A', 'Gabarito A. Antes da eliminação efetiva, publica-se edital ou listagem de eliminação, dando publicidade ao ato e permitindo que interessados se manifestem ou impugnem a eliminação de documentos que considerem de interesse.

Por que as outras estão erradas: B) não é necessário criar uma tabela de temporalidade nova para eliminar; a eliminação decorre da tabela já aprovada. C) o plano de classificação organiza por assunto, não substitui o edital de eliminação. D) não existe "certidão de arquivamento definitivo" como etapa da eliminação. E) apensação não tem relação com o procedimento de eliminação.

Macete: antes de eliminar, dá-se publicidade pelo edital/listagem de eliminação.

Fonte: procedimentos de eliminação de documentos, conforme normativos de gestão documental do Judiciário e Lei 8.159/1991, art. 9º.'),
  (21, 'Arquivologia: avaliação documental', 'Documentos de valor permanente, já recolhidos ao arquivo permanente, mesmo depois de microfilmados, digitalizados ou reproduzidos por qualquer outro meio:', '{"A": "podem ser eliminados, já que a reprodução preserva a informação.", "B": "não podem ser eliminados, sendo vedada a eliminação do original de guarda permanente.", "C": "devem obrigatoriamente ser eliminados, para liberar espaço físico.", "D": "perdem o valor permanente, passando a ter valor secundário apenas na cópia.", "E": "podem ser eliminados sem qualquer restrição, a critério do arquivista."}', 'B', 'Gabarito B. É vedada a eliminação de documentos e processos de guarda permanente, mesmo depois de microfilmados, digitalizados ou reproduzidos por qualquer outra forma — a reprodução não autoriza o descarte do original de valor permanente.

Por que as outras estão erradas: A), C) e E) contrariam a vedação expressa à eliminação de documentos de guarda permanente. D) o valor permanente do documento original não desaparece com a existência de uma cópia reproduzida.

Macete: documento de guarda permanente nunca se elimina, nem com cópia digital ou microfilmada.

Fonte: avaliação e destinação de documentos, conforme normativos de gestão documental do Judiciário (ex.: Resolução do TJSP sobre gestão documental) e Lei 8.159/1991.'),
  (22, 'Arquivologia: avaliação documental', 'Quando uma série documental é muito volumosa e repetitiva, uma técnica de avaliação admitida é a:', '{"A": "eliminação integral da série, sem qualquer preservação de exemplar.", "B": "amostragem, que preserva uma fração representativa da série e permite eliminar o restante.", "C": "classificação funcional, que define prazos de guarda.", "D": "digitalização obrigatória de toda a série, sem avaliação.", "E": "apensação de todos os exemplares da série a um processo único."}', 'B', 'Gabarito B. Na amostragem, preserva-se uma fração representativa de uma série volumosa e repetitiva (quando o conteúdo informacional se repete), permitindo eliminar o restante sem perder a capacidade de pesquisa futura sobre o conjunto.

Por que as outras estão erradas: A) eliminar tudo, sem preservar amostra, pode apagar informação de interesse para pesquisa. C) classificação funcional organiza por assunto, não é técnica de amostragem. D) digitalizar toda a série não substitui a decisão de avaliação. E) apensação é juntada temporária de processos, sem relação com amostragem.

Macete: série repetitiva e volumosa pode ter amostra preservada; o resto se elimina.

Fonte: avaliação documental (técnica de amostragem), conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete amostragem).'),
  (23, 'Arquivologia: avaliação documental', 'Um contrato administrativo, enquanto ainda gera obrigações entre as partes, tem valor primário de natureza:', '{"A": "histórica, por documentar a atuação do órgão.", "B": "probatória, apenas para fins de pesquisa futura.", "C": "administrativa, legal ou fiscal, conforme a finalidade que ainda cumpre para a entidade que o produziu.", "D": "informativa, para uso de pesquisadores externos.", "E": "nenhuma, já que contrato não tem valor arquivístico."}', 'C', 'Gabarito C. O valor primário pode ser administrativo (uso corrente pela própria entidade), legal (base de direitos e obrigações) ou fiscal (comprovação contábil/financeira) — um contrato vigente pode reunir mais de uma dessas razões enquanto cumpre sua função original.

Por que as outras estão erradas: A), B) e D) descrevem o valor secundário (histórico, probatório, informativo), que interessa a terceiros, e não o valor primário, que interessa à própria entidade produtora enquanto o documento ainda cumpre sua função.  E) todo documento de arquivo, por definição, tem valor arquivístico, ainda que temporário.

Macete: valor primário é administrativo, legal ou fiscal, para quem produziu; valor secundário é histórico, probatório ou informativo, para quem vem depois.

Fonte: avaliação documental (espécies de valor primário e secundário), conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbetes valor administrativo, valor legal, valor fiscal e valor secundário).'),
  (24, 'Arquivologia: avaliação documental', 'Antes da eliminação efetiva de documentos cujo prazo de guarda já expirou segundo a tabela de temporalidade, pode-se proceder a uma reavaliação quando:', '{"A": "a tabela de temporalidade for ilegal por natureza, o que nunca ocorre na prática.", "B": "surgir dúvida fundada sobre o valor do documento, não prevista originalmente na tabela.", "C": "o arquivista decidir, por preferência pessoal, independentemente de qualquer critério técnico.", "D": "o prazo apenas tiver vencido há poucos dias.", "E": "nunca, pois a tabela de temporalidade é imutável depois de aprovada."}', 'B', 'Gabarito B. Mesmo com o prazo vencido, pode haver reavaliação quando surge dúvida fundada sobre o valor do documento, que não foi prevista (ou foi mal avaliada) na elaboração original da tabela de temporalidade, evitando a eliminação precipitada de algo que, na prática, tem valor não identificado antes.

Por que as outras estão erradas: A) a tabela não ser "ilegal por natureza" não é o critério que autoriza reavaliação. C) decisão pessoal sem critério técnico não é o fundamento correto. D) o tempo desde o vencimento do prazo, por si só, não é o critério determinante. E) a tabela pode e deve ser revisada e atualizada, conforme necessário.

Macete: prazo vencido não impede reavaliação, se houver dúvida fundada sobre o valor do documento.

Fonte: avaliação e revisão da tabela de temporalidade, conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005); e-ARQ Brasil (Conarq, 2011).'),
  (25, 'Arquivologia: avaliação documental', 'O parecer técnico da Comissão Permanente de Avaliação de Documentos sobre a destinação final (eliminação ou recolhimento) de uma série documental deve, para produzir efeitos, ser:', '{"A": "executado de imediato pela própria comissão, sem qualquer aprovação.", "B": "submetido à aprovação da autoridade competente do órgão.", "C": "ignorado, já que a comissão tem poder decisório final e absoluto.", "D": "aprovado apenas pelo setor de protocolo.", "E": "dispensado de registro em ata."}', 'B', 'Gabarito B. O parecer da CPAD sobre a destinação final precisa ser submetido à aprovação da autoridade competente do órgão antes de ser executado — a comissão analisa e recomenda, mas não decide sozinha, de forma definitiva, sem essa aprovação.

Por que as outras estão erradas: A) a comissão não executa a destinação por conta própria, sem aprovação. C) a comissão não tem poder decisório absoluto e final, à revelia da autoridade competente. D) o protocolo não é a instância que aprova pareceres de avaliação documental. E) o registro em ata das deliberações é prática recomendada, não dispensável.

Macete: a CPAD recomenda; a autoridade competente aprova.

Fonte: atribuições e funcionamento de Comissões Permanentes de Avaliação de Documentos, conforme normativos de CPAD de órgãos públicos (ex.: TJSE, TJSP) e Decreto 4.073/2002.'),
  (26, 'Arquivologia: tabela de temporalidade e destinação', 'Muitos órgãos adotam, ao lado da tabela de temporalidade específica de suas atividades-fim, uma tabela básica, comum a vários órgãos, para as atividades-meio (como recursos humanos e orçamento/finanças). Essa distinção existe porque:', '{"A": "atividades-meio não geram documentos de arquivo.", "B": "atividades-meio se repetem de forma semelhante entre diferentes órgãos, permitindo uma tabela comum, enquanto as atividades-fim são próprias de cada instituição.", "C": "só as atividades-fim precisam de avaliação documental.", "D": "a tabela básica substitui integralmente a necessidade de uma tabela específica.", "E": "atividades-meio têm sempre valor permanente, dispensando avaliação."}', 'B', 'Gabarito B. Atividades-meio (recursos humanos, orçamento, finanças, patrimônio, entre outras) tendem a se repetir de forma semelhante entre instituições diferentes, o que permite uma tabela básica comum; já as atividades-fim são específicas de cada órgão, exigindo tabela própria.

Por que as outras estão erradas: A) atividades-meio também geram documentos de arquivo, sujeitos a avaliação. C) ambas precisam de avaliação documental, cada uma com sua tabela. D) a tabela básica não dispensa a tabela específica das atividades-fim; elas coexistem. E) atividades-meio não têm valor permanente automaticamente; dependem de avaliação, como qualquer outra.

Macete: tabela básica = atividades-meio, comuns a vários órgãos; tabela específica = atividades-fim, próprias de cada um.

Fonte: instrumentos de gestão documental (tabela básica e específica), conforme Guia de gestão de documentos para os órgãos e entidades do Poder Executivo Federal (Arquivo Nacional, 2025).'),
  (27, 'Arquivologia: tabela de temporalidade e destinação', 'Além de prazos fixados em unidades de tempo (anos), a tabela de temporalidade pode fixar o prazo de guarda condicionado à ocorrência de um evento, como em "até o pagamento" ou "até o trânsito em julgado". Para que essa condição seja válida, ela deve ser:', '{"A": "vaga, sem qualquer referência objetiva.", "B": "objetiva, permitindo identificar com clareza o momento em que se cumpre a condição.", "C": "dispensada sempre que o documento tiver valor fiscal.", "D": "substituída obrigatoriamente por um prazo fixo em anos.", "E": "decidida apenas pelo arquivista, sem base na tabela aprovada."}', 'B', 'Gabarito B. A condição que define o prazo de guarda (ex.: "até a homologação da aposentadoria", "até a quitação da dívida") precisa ser objetiva, permitindo identificar com clareza o momento em que o prazo se cumpre, sem margem para dúvida sobre se a condição já ocorreu.

Por que as outras estão erradas: A) uma condição vaga inviabiliza saber quando o prazo se cumpriu. C) não há essa dispensa automática por valor fiscal. D) a tabela pode legitimamente usar prazo por evento, sem precisar converter em anos. E) a condição deve estar prevista na própria tabela aprovada, não decidida informalmente pelo arquivista.

Macete: prazo por evento vale, desde que o evento seja objetivo e verificável.

Fonte: tabela de temporalidade (prazos condicionados a evento), conforme literatura de gestão documental sobre elaboração de tabelas de temporalidade.'),
  (28, 'Arquivologia: tabela de temporalidade e destinação', 'Uma tabela de temporalidade elaborada por um órgão só passa a produzir efeitos, isto é, só pode ser efetivamente aplicada, a partir:', '{"A": "do início de sua elaboração pela comissão técnica.", "B": "de sua aprovação pela autoridade/instituição arquivística competente.", "C": "do momento em que o primeiro documento é eliminado com base nela.", "D": "da data de produção do documento mais antigo do acervo.", "E": "da publicação do plano de classificação, que é pré-requisito único."}', 'B', 'Gabarito B. A tabela de temporalidade só produz efeitos a partir de sua aprovação pela autoridade ou instituição arquivística competente (na esfera do órgão) — antes disso, é apenas uma proposta técnica, sem força para autorizar eliminação ou fixar prazos.

Por que as outras estão erradas: A) o início da elaboração não equivale à vigência; a tabela ainda pode ser alterada até a aprovação. C) eliminar com base numa tabela ainda não aprovada seria irregular, não o marco que a torna válida. D) a data do documento mais antigo do acervo não tem relação com a vigência da tabela. E) o plano de classificação é instrumento relacionado, mas não é, por si só, o que torna a tabela de temporalidade vigente.

Macete: tabela só "vale" depois de aprovada pela instituição arquivística competente.

Fonte: elaboração e aprovação de tabela de temporalidade, conforme Lei 8.159/1991, art. 9º; e-ARQ Brasil (Conarq, 2011).'),
  (29, 'Arquivologia: tabela de temporalidade e destinação', 'A mudança de suporte de um documento (por exemplo, sua digitalização) tem, sobre o prazo de guarda fixado pela tabela de temporalidade para aquele documento, o seguinte efeito:', '{"A": "zera o prazo de guarda, que recomeça a contar a partir da digitalização.", "B": "não altera, por si só, o prazo nem a destinação fixados na tabela, que incidem sobre o conteúdo, não sobre o suporte.", "C": "elimina automaticamente a necessidade de observar a tabela de temporalidade.", "D": "converte, automaticamente, qualquer documento em documento de guarda permanente.", "E": "dispensa a assinatura digital ou qualquer garantia de autenticidade da cópia."}', 'B', 'Gabarito B. A tabela de temporalidade incide sobre o conteúdo informacional do documento, não sobre o suporte em que ele está registrado; a simples mudança de suporte (como a digitalização) não altera, por si só, o prazo de guarda nem a destinação já fixados.

Por que as outras estão erradas: A) o prazo não "zera" com a digitalização; ele segue contando a partir dos marcos já definidos na tabela. C) a digitalização não dispensa a observância da tabela de temporalidade. D) não há essa conversão automática em guarda permanente pela simples mudança de suporte. E) ao contrário, a mudança de suporte exige cuidado redobrado com autenticidade, o que é o oposto de dispensar essa garantia.

Macete: o suporte pode mudar; o prazo e a destinação da tabela continuam valendo para o conteúdo.

Fonte: preservação digital e gestão de documentos em meio digital, conforme e-ARQ Brasil (Conarq, 2011); Guia de gestão de documentos para os órgãos e entidades do Poder Executivo Federal (Arquivo Nacional, 2025).'),
  (30, 'Arquivologia: tabela de temporalidade e destinação', 'Em caso de extinção de um órgão, com sucessão por outro órgão, os documentos produzidos pelo órgão extinto e sua tabela de temporalidade:', '{"A": "podem ser eliminados de imediato, já que o órgão que os produziu não existe mais.", "B": "acompanham o órgão sucessor, que deve observar os prazos e a destinação já fixados, sem descarte motivado apenas pela extinção.", "C": "perdem toda e qualquer validade, tornando-se acervo sem regras.", "D": "passam automaticamente à guarda permanente, independentemente de avaliação.", "E": "ficam sob responsabilidade pessoal do último dirigente do órgão extinto."}', 'B', 'Gabarito B. A extinção do órgão não autoriza, por si só, o descarte de seus documentos: eles acompanham o sucessor legal, que deve observar os prazos de guarda e a destinação já fixados pela tabela de temporalidade vigente até então.

Por que as outras estão erradas: A) a mera extinção do órgão não é motivo válido para eliminação imediata. C) a tabela de temporalidade não perde validade simplesmente porque o órgão produtor foi extinto. D) não há conversão automática em guarda permanente pela extinção do órgão. E) a responsabilidade é institucional, do sucessor, não pessoal do último dirigente.

Macete: extinguir o órgão não apaga as regras de guarda e destinação já fixadas para seus documentos.

Fonte: gestão documental em casos de extinção/sucessão de órgãos, conforme Lei 8.159/1991 e Decreto 4.073/2002.'),
  (31, 'Arquivologia: tabela de temporalidade e destinação', 'A tabela de temporalidade de documentos orienta a gestão documental desde a fase:', '{"A": "exclusivamente permanente, não se aplicando às fases corrente e intermediária.", "B": "corrente, continuando a orientar a guarda e a consulta ao longo das fases intermediária e, se for o caso, permanente.", "C": "intermediária, sem qualquer relação com a fase corrente.", "D": "posterior à eliminação, para documentar o que já foi descartado.", "E": "de produção do plano de classificação, sendo dispensável depois disso."}', 'B', 'Gabarito B. A tabela de temporalidade já orienta a gestão desde a fase corrente, definindo prazos de guarda e destinação que continuam a valer ao longo da fase intermediária e, quando for o caso, na passagem para a fase permanente.

Por que as outras estão erradas: A) a tabela se aplica desde a fase corrente, não só à permanente. C) ela já orienta desde a fase corrente, não nasce só na intermediária. D) a tabela orienta a decisão antes da eliminação, não depois. E) a tabela continua valendo mesmo depois de o plano de classificação estar pronto; são instrumentos complementares e permanentes.

Macete: a tabela acompanha o documento desde o nascimento (fase corrente) até a destinação final.

Fonte: tabela de temporalidade e as três idades dos documentos, conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).'),
  (32, 'Arquivologia: tabela de temporalidade e destinação', 'As duas informações centrais que a tabela de temporalidade fixa para cada série documental são:', '{"A": "o nome do produtor e o local de guarda.", "B": "o prazo de guarda em cada fase e a destinação final.", "C": "o código de classificação e o título da série.", "D": "o valor de mercado do documento e seu suporte físico.", "E": "a data de produção e o número de folhas."}', 'B', 'Gabarito B. Para cada série documental, a tabela de temporalidade fixa o prazo de guarda (em cada fase, corrente e intermediária) e a destinação final (eliminação ou recolhimento ao arquivo permanente).

Por que as outras estão erradas: A) nome do produtor e local de guarda não são as informações centrais da tabela. C) código de classificação e título de série são do plano de classificação, não da tabela de temporalidade. D) valor de mercado não é critério arquivístico, e suporte físico não é informação central da tabela. E) data de produção e número de folhas são dados do documento, não o que a tabela fixa.

Macete: tabela de temporalidade = prazo + destino, para cada série.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete tabela de temporalidade).'),
  (33, 'Arquivologia: tabela de temporalidade e destinação', 'Quando a estrutura de um órgão muda (por exemplo, com a criação de novas unidades ou funções), a tabela de temporalidade existente deve ser:', '{"A": "ignorada, já que a estrutura antiga deixou de existir.", "B": "atualizada ou complementada, para refletir as novas atividades e seus respectivos prazos e destinação.", "C": "substituída por uma tabela genérica do Arquivo Nacional, sem participação do órgão.", "D": "mantida exatamente igual, sem qualquer ajuste, para preservar o histórico.", "E": "aplicada apenas às unidades antigas, nunca às novas."}', 'B', 'Gabarito B. Mudanças na estrutura e nas atividades do órgão exigem atualização ou complementação da tabela de temporalidade, para que ela continue refletindo corretamente as funções exercidas e seus respectivos prazos e destinação.

Por que as outras estão erradas: A) ignorar a tabela existente não resolve a necessidade de cobrir as novas atividades. C) a atualização é feita com participação do próprio órgão, não por substituição genérica unilateral. D) manter a tabela igual, sem ajuste, deixaria as novas atividades sem cobertura. E) a tabela deve cobrir tanto as unidades antigas quanto as novas, conforme as funções exercidas.

Macete: estrutura nova, função nova → tabela de temporalidade precisa acompanhar.

Fonte: revisão e atualização da tabela de temporalidade, conforme e-ARQ Brasil (Conarq, 2011); práticas de elaboração de tabela de temporalidade (ex.: manuais de CPAD institucionais).'),
  (34, 'Arquivologia: tabela de temporalidade e destinação', 'Enquanto aguardam o cumprimento do prazo fixado pela tabela de temporalidade na fase intermediária, os documentos devem:', '{"A": "ser descartados de imediato, já que a fase intermediária não exige conservação.", "B": "continuar recebendo cuidados adequados de conservação, ainda que a consulta seja esporádica.", "C": "ser obrigatoriamente digitalizados, sob pena de perda do prazo.", "D": "perder toda proteção jurídica, por estarem fora da fase corrente.", "E": "ser misturados sem qualquer ordenação, já que aguardam destinação."}', 'B', 'Gabarito B. Mesmo na fase intermediária, com consulta esporádica, os documentos precisam continuar recebendo cuidados adequados de conservação, já que ainda não tiveram sua destinação final decidida e executada.

Por que as outras estão erradas: A) a fase intermediária não dispensa conservação; ela só reduz a frequência de consulta, não o cuidado com o acervo. C) a digitalização não é condição para preservar o prazo fixado pela tabela. D) os documentos continuam protegidos enquanto aguardam destinação, não perdem proteção jurídica por estarem na fase intermediária. E) a desordem do acervo prejudicaria a própria aplicação da tabela e a eventual localização do documento.

Macete: fase intermediária muda a frequência de consulta, não dispensa a conservação.

Fonte: fases do ciclo vital dos documentos e conservação na fase intermediária, conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).'),
  (35, 'Arquivologia: tabela de temporalidade e destinação', 'Para que a tabela de temporalidade seja aplicada com êxito nas unidades produtoras de documentos, é necessário, além de aprová-la formalmente:', '{"A": "nada além da aprovação, já que a tabela se aplica sozinha.", "B": "promover o treinamento e a capacitação dos responsáveis pela execução das atividades arquivísticas que vão aplicá-la no dia a dia.", "C": "restringir o acesso à tabela apenas à CPAD, sem divulgação às unidades.", "D": "aguardar, sem qualquer ação, que as unidades produtoras a apliquem por conta própria.", "E": "eliminar o plano de classificação, para simplificar a aplicação da tabela."}', 'B', 'Gabarito B. Além da aprovação formal, é necessário promover o treinamento dos responsáveis pela execução das atividades arquivísticas nas unidades produtoras, para que eles apliquem a tabela corretamente no dia a dia, e propor atualizações quando necessário.

Por que as outras estão erradas: A) a aprovação formal, sozinha, não garante a aplicação correta sem capacitação das pessoas envolvidas. C) restringir o acesso só à CPAD contraria a necessidade de que as unidades produtoras conheçam e apliquem a tabela. D) deixar as unidades aplicarem por conta própria, sem orientação, tende a gerar erro e inconsistência. E) o plano de classificação é instrumento complementar à tabela, não algo a ser eliminado para "simplificar".

Macete: aprovar a tabela não basta; quem vai aplicá-la precisa ser treinado.

Fonte: aplicação da tabela de temporalidade nas unidades produtoras, conforme normativos institucionais de CPAD (ex.: UFPA).')
) as v(n, topic, stem, options, answer, txt)
on conflict (board, contest_name, career_name, exam_year, exam_type, item_number) do nothing;
