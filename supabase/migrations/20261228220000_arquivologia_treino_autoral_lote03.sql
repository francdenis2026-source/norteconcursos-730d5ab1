-- Arquivologia: 24 questões autorais de treino (estilo IDECAN) nas áreas com pouca cobrança no banco:
-- protocolo, métodos de arquivamento, avaliação documental e tabela de temporalidade.
-- Questões autorais, não são transcrição de prova. Gabaritos conferidos em DBTA (Conarq) e Lei 8.159/1991, art. 9º.
insert into public.board_exam_questions
  (contest_name, board, exam_type, exam_year, state, career_category, career_name, subject, tested_topic, syllabus_topic_id, difficulty,
   item_number, stem, options, official_answer, explanation, content_status, needs_visual, legal_review_required, source_url, answer_key_url, verified_at, review_note)
select 'PC-AC 2026 — reforço autoral (estilo IDECAN) — lote 03 (Arquivologia)', 'AUTORAL', 'Autoral', 2026, 'AC', 'Polícia Civil', 'Oficial Investigador', 'Arquivologia',
  v.topic, '2d81efdc-c368-4a26-a615-e667f7e9f453'::uuid, 'média', v.n, v.stem, v.options::jsonb, v.answer, v.txt, 'active', false, false,
  'https://www2.camara.leg.br/legin/fed/lei/1991/lei-8159-8-janeiro-1991-322180-normaatualizada-pl.html',
  'https://www2.camara.leg.br/legin/fed/lei/1991/lei-8159-8-janeiro-1991-322180-normaatualizada-pl.html', now(),
  'Questão autoral de treino, inspirada no formato IDECAN. Não é transcrição de prova.'
from (values
  (1, 'Arquivologia: protocolo e controle da tramitação', 'Na rotina de protocolo, a atividade de anotar a entrada do documento recebido, com número e data, é denominada:', '{"A": "expedição.", "B": "registro.", "C": "desarquivamento.", "D": "juntada definitiva.", "E": "eliminação."}', 'B', 'Gabarito B. Registro é a anotação da entrada do documento no protocolo, com número e data, o que permite localizá-lo depois.

Por que as outras estão erradas: A) expedição é a remessa do documento para fora do órgão. C) desarquivamento é a retirada de documento do arquivo. D) juntada definitiva une documentos em um só processo. E) eliminação é destinação final.

Macete: quem entra e recebe número é registro; quem sai é expedição.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).'),
  (2, 'Arquivologia: protocolo e controle da tramitação', 'Sobre o serviço de protocolo, é correto afirmar que ele:', '{"A": "realiza a avaliação e a eliminação dos documentos do arquivo permanente.", "B": "realiza o recebimento, o registro, a distribuição e o controle da tramitação dos documentos.", "C": "substitui o arquivo corrente na guarda definitiva dos documentos.", "D": "é responsável pela descrição dos fundos documentais.", "E": "executa a destinação final dos documentos."}', 'B', 'Gabarito B. O protocolo é o serviço que recebe, registra, classifica, distribui e controla a tramitação dos documentos.

Por que as outras estão erradas: A) avaliação e eliminação não são do protocolo. C) a guarda definitiva cabe ao arquivo permanente. D) descrição é função do arquivo. E) a destinação final é decidida após a avaliação.

Macete: protocolo cuida da entrada e da movimentação; o arquivo cuida da guarda e da destinação.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).'),
  (3, 'Arquivologia: protocolo e controle da tramitação', 'Um processo é juntado a outro para esclarecer a matéria tratada, sem perder sua identidade e independência, e pode ser separado depois. Trata-se de:', '{"A": "anexação.", "B": "apensação.", "C": "desentranhamento.", "D": "arquivamento.", "E": "juntada definitiva."}', 'B', 'Gabarito B. Apensação é a juntada temporária de um processo a outro. Cada um conserva sua identidade e pode ser separado depois.

Por que as outras estão erradas: A) anexação é juntada definitiva, em que um processo passa a fazer parte do outro. C) desentranhamento é retirar documento de um processo. D) arquivamento é a guarda ordenada, e não a juntada. E) juntada definitiva não é temporária.

Macete: apensar é prender temporariamente; anexar é incorporar de vez.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbetes apensação e anexação).'),
  (4, 'Arquivologia: protocolo e controle da tramitação', 'Tramitação, no contexto do protocolo, é o:', '{"A": "guarda ordenada de documentos já encerrados.", "B": "curso do documento desde a produção ou o recebimento até o cumprimento de sua função administrativa.", "C": "registro de entrada do documento no sistema.", "D": "envio postal do documento a destinatário externo.", "E": "momento da destinação final do documento."}', 'B', 'Gabarito B. Tramitação é o caminho completo do documento dentro do órgão, do início até cumprir sua função.

Por que as outras estão erradas: A) isso é arquivamento. C) registro é apenas o primeiro ato. D) isso é expedição. E) destinação ocorre no fim do ciclo, após a tramitação.

Macete: tramitação é a viagem inteira; registro é só a entrada.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).'),
  (5, 'Arquivologia: protocolo e controle da tramitação', 'A remessa de documento a destinatário externo ao órgão, depois de registrado e conferido, é atividade do protocolo denominada:', '{"A": "expedição.", "B": "recebimento.", "C": "distribuição.", "D": "juntada.", "E": "recolhimento."}', 'A', 'Gabarito A. Expedição é a saída do documento do órgão, para outro órgão ou pessoa externa.

Por que as outras estão erradas: B) recebimento é a entrada. C) distribuição é o encaminhamento interno ao setor. D) juntada reúne documentos dentro do órgão. E) recolhimento é a entrega ao arquivo.

Macete: expedição sai; recebimento entra; distribuição circula dentro.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).'),
  (6, 'Arquivologia: protocolo e controle da tramitação', 'Analise as afirmativas sobre o registro de documentos no protocolo.
I. Deve permitir localizar o documento em qualquer etapa da tramitação.
II. Substitui a classificação do documento.
III. Dispensa número de controle.
Está correto o que se afirma em:', '{"A": "apenas I.", "B": "apenas II.", "C": "apenas III.", "D": "apenas I e II.", "E": "I, II e III."}', 'A', 'Gabarito A (apenas I).

I) Correto: o registro serve para localizar o documento durante toda a tramitação.
II) Errado: registro e classificação são atos diferentes. A classificação atribui o código de assunto.
III) Errado: o número de controle é justamente o que o registro cria.

Macete: registro identifica e acompanha; classificação organiza por assunto.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete protocolo).'),
  (7, 'Arquivologia: métodos de arquivamento', 'Arquivar, em sentido técnico, é:', '{"A": "eliminar documentos sem valor administrativo.", "B": "realizar operações intelectuais e físicas para a guarda ordenada de documentos.", "C": "transferir documentos para o arquivo permanente.", "D": "reproduzir documentos em microfilme.", "E": "descrever os fundos documentais."}', 'B', 'Gabarito B. Arquivamento é a sequência de operações intelectuais e físicas que visa à guarda ordenada dos documentos.

Por que as outras estão erradas: A) isso é eliminação. C) transferir é outra etapa do ciclo. D) microfilmagem é reprodução. E) descrição é atividade de instrumentos de pesquisa.

Macete: arquivar é guardar em ordem, com método.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete arquivamento).'),
  (8, 'Arquivologia: métodos de arquivamento', 'Documentos ordenados pelo nome de pessoas físicas ou jurídicas, em ordem de letras do alfabeto, seguem o método:', '{"A": "alfabético.", "B": "numérico.", "C": "geográfico.", "D": "por assunto.", "E": "cronológico."}', 'A', 'Gabarito A. No método alfabético, a ordem segue as letras do nome do interessado.

Por que as outras estão erradas: B) numérico ordena por número. C) geográfico ordena por lugar. D) por assunto ordena pelo tema. E) cronológico ordena pela data.

Macete: se a chave é nome, o método é alfabético.

Fonte: métodos de arquivamento, conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete métodos).'),
  (9, 'Arquivologia: métodos de arquivamento', 'Em um arquivo de processos, os documentos recebem números sequenciais na ordem de entrada, e um índice remissivo permite localizá-los pelo nome do interessado. O método utilizado é o:', '{"A": "alfabético.", "B": "numérico.", "C": "ideográfico.", "D": "geográfico.", "E": "temático."}', 'B', 'Gabarito B. O método numérico ordena pelo número atribuído ao documento. Como o nome aparece só no índice, a busca passa por ele.

Por que as outras estão erradas: A) no alfabético, o nome seria a própria chave de ordenação. C) ideográfico ordena por ideia ou assunto. D) geográfico ordena por lugar. E) temático ordena por tema.

Macete: número na pasta, nome no índice = numérico.

Fonte: métodos de arquivamento, conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).'),
  (10, 'Arquivologia: métodos de arquivamento', 'Assinale a alternativa em que o método de arquivamento está indicado corretamente.', '{"A": "ocorrências ordenadas por bairro: alfabético.", "B": "processos ordenados por código de assunto: por assunto.", "C": "contratos ordenados pela data de assinatura: numérico.", "D": "fichas de servidores ordenadas pelo nome: geográfico.", "E": "livros de registro ordenados por número de tombo: temático."}', 'B', 'Gabarito B. Ordenar pelo código de assunto é o método por assunto.

Por que as outras estão erradas: A) bairro é lugar, então o método é geográfico. C) data é cronológico, não numérico. D) nome de servidor é alfabético. E) tombo é número, então o método é numérico.

Macete: procure a chave de ordenação: nome = alfabético; lugar = geográfico; data = cronológico; assunto = por assunto.

Fonte: métodos de arquivamento, conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).'),
  (11, 'Arquivologia: métodos de arquivamento', 'Documentos cuja tramitação já se encerrou, mas que ainda são guardados junto ao setor que os produziu para consulta frequente, estão na fase:', '{"A": "corrente.", "B": "permanente.", "C": "de avaliação.", "D": "de recolhimento.", "E": "de eliminação."}', 'A', 'Gabarito A. Na fase corrente, os documentos ficam com a unidade produtora e são consultados com frequência.

Por que as outras estão erradas: B) a permanente é a de guarda definitiva. C) avaliação é um processo, não uma fase. D) recolhimento é a passagem ao arquivo. E) eliminação é destinação, não fase.

Macete: corrente = perto da unidade; intermediária = depósito; permanente = guarda definitiva.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete fase corrente).'),
  (12, 'Arquivologia: avaliação documental', 'A análise de documentos de arquivo que estabelece prazos de guarda e a destinação final é denominada:', '{"A": "avaliação.", "B": "classificação.", "C": "descrição.", "D": "higienização.", "E": "digitalização."}', 'A', 'Gabarito A. Avaliação é o processo de análise dos documentos que define prazos de guarda e destinação.

Por que as outras estão erradas: B) classificação organiza por assunto. C) descrição registra informações para pesquisa. D) higienização limpa o documento. E) digitalização cria cópia digital.

Macete: avaliar é decidir o destino; classificar é organizar.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete avaliação).'),
  (13, 'Arquivologia: avaliação documental', 'Quem deve conduzir a avaliação de documentos em um órgão público, em regra, é uma comissão de avaliação que reúna:', '{"A": "somente o arquivista, sem participação das áreas.", "B": "representantes da autoridade, do arquivo e das áreas produtoras, com decisão registrada.", "C": "apenas o arquivo permanente, sem consulta aos setores.", "D": "somente a autoridade máxima, sem análise técnica.", "E": "exclusivamente o Arquivo Nacional, em todos os órgãos."}', 'B', 'Gabarito B. A avaliação reúne conhecimento técnico e conhecimento da área que produziu o documento. Por isso a comissão tem representantes das áreas, e a decisão fica registrada.

Por que as outras estão erradas: A) sem as áreas, a avaliação perde o contexto do documento. C) o arquivo não decide sozinho. D) decisão sem análise técnica não atende ao processo. E) cada esfera tem sua instituição arquivística (Lei 8.159/1991, art. 17).

Macete: quem produz o documento precisa opinar sobre o destino dele.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete comissão de avaliação); Lei 8.159/1991, art. 9º (câmara.leg.br).'),
  (14, 'Arquivologia: avaliação documental', 'Sobre a avaliação documental, analise as afirmativas.
I. Ocorre antes da eliminação de documentos.
II. A eliminação de documentos públicos depende de autorização da instituição arquivística pública.
III. Ocorre somente no arquivo permanente.
Está correto o que se afirma em:', '{"A": "apenas I.", "B": "apenas II.", "C": "I e II.", "D": "II e III.", "E": "I, II e III."}', 'C', 'Gabarito C (I e II).

I) Correto: avaliar vem antes da eliminação, que é uma das destinações possíveis.
II) Correto: pela Lei 8.159/1991, art. 9º, a eliminação de documentos de instituições públicas exige autorização da instituição arquivística pública, na sua esfera.
III) Errado: a avaliação começa na fase corrente e não fica só no permanente.

Macete: avaliar é antes; eliminar é com autorização.

Fonte: Lei 8.159/1991, art. 9º (câmara.leg.br); Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).'),
  (15, 'Arquivologia: avaliação documental', 'Um contrato ainda vigente, usado para cobrar obrigações da administração, tem valor:', '{"A": "primário.", "B": "secundário.", "C": "permanente.", "D": "residual.", "E": "de memória."}', 'A', 'Gabarito A. Valor primário é o que o documento tem para a finalidade que motivou sua produção. Um contrato vigente serve para cobrar a obrigação.

Por que as outras estão erradas: B) secundário é o uso por outros, para pesquisa ou prova, depois de cumprida a finalidade inicial. C) permanente é a destinação de guarda definitiva, e não um valor. D) residual não é conceito de avaliação. E) memória é a finalidade do valor secundário.

Macete: enquanto o documento serve a quem o produziu, é primário.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbetes valor primário e valor secundário).'),
  (16, 'Arquivologia: avaliação documental', 'O valor secundário de um documento é:', '{"A": "o uso administrativo imediato pela unidade produtora.", "B": "o interesse de outros usuários, além do produtor, como pesquisa e prova.", "C": "o prazo de guarda na fase corrente.", "D": "a obrigação fiscal de guardar o documento.", "E": "o valor de compra do material de arquivo."}', 'B', 'Gabarito B. O valor secundário aparece quando o documento interessa a outros usuários, como pesquisadores, depois de cumprida a finalidade original.

Por que as outras estão erradas: A) isso é valor primário. C) prazo de guarda é instrumento, e não valor. D) a obrigação fiscal é uma razão específica de guarda, não o valor secundário. E) o valor de compra não é valor arquivístico.

Macete: primário é para quem produziu; secundário é para quem vem depois.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete valor secundário).'),
  (17, 'Arquivologia: tabela de temporalidade e destinação', 'O instrumento que define prazos de guarda nas fases corrente e intermediária e a destinação final dos documentos é:', '{"A": "o plano de classificação.", "B": "a tabela de temporalidade.", "C": "o inventário.", "D": "o quadro de arranjo.", "E": "o código de classificação."}', 'B', 'Gabarito B. A tabela de temporalidade fixa, para cada série, o prazo de guarda em cada fase e a destinação final.

Por que as outras estão erradas: A) plano de classificação organiza por assunto, sem prazos. C) inventário lista o acervo. D) quadro de arranjo mostra a estrutura do fundo. E) código de classificação é a codificação dos assuntos.

Macete: tabela de temporalidade = prazo + destino.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete tabela de temporalidade).'),
  (18, 'Arquivologia: tabela de temporalidade e destinação', 'O instrumento que aplica a tabela de temporalidade às séries documentais de cada órgão, indicando a destinação de cada uma, é o:', '{"A": "plano de classificação.", "B": "plano de destinação.", "C": "glossário.", "D": "catálogo.", "E": "índice."}', 'B', 'Gabarito B. O plano de destinação é o esquema que fixa a destinação de cada série. Ele usa a tabela como base.

Por que as outras estão erradas: A) plano de classificação organiza por assunto. C) glossário explica termos. D) catálogo descreve itens. E) índice remete a termos ou localizações.

Macete: tabela = regra geral; plano de destinação = aplicação às séries de cada órgão.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete plano de destinação).'),
  (19, 'Arquivologia: tabela de temporalidade e destinação', 'Sobre a tabela de temporalidade, é correto afirmar que:', '{"A": "é elaborada pelo arquivo permanente, sem consulta às áreas.", "B": "define prazos de guarda por fase e a destinação final de cada série.", "C": "substitui o plano de classificação.", "D": "aplica-se somente aos documentos digitais.", "E": "dispensa aprovação da autoridade competente."}', 'B', 'Gabarito B. A tabela de temporalidade traz, para cada série, os prazos de guarda por fase e a destinação final.

Por que as outras estão erradas: A) a elaboração precisa da participação das áreas produtoras. C) classificação e temporalidade são instrumentos diferentes. D) vale para qualquer suporte. E) a aprovação pela autoridade é exigida.

Macete: tabela tem prazo e destino, não assunto.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete tabela de temporalidade).'),
  (20, 'Arquivologia: tabela de temporalidade e destinação', 'Na teoria das três idades, o documento na fase intermediária:', '{"A": "é consultado com frequência pela unidade produtora.", "B": "aguarda a destinação final em depósito, com consultas esporádicas.", "C": "tem guarda permanente obrigatória.", "D": "é eliminado sem avaliação.", "E": "está em uso administrativo imediato."}', 'B', 'Gabarito B. Na fase intermediária o documento aguarda a destinação final, em depósito, com consultas esporádicas.

Por que as outras estão erradas: A) isso é a fase corrente. C) a guarda permanente é outra fase. D) eliminação só ocorre após avaliação. E) uso imediato é a fase corrente.

Macete: corrente = consulta frequente; intermediária = aguarda destino; permanente = guarda definitiva.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbetes fase corrente, intermediária e permanente).'),
  (21, 'Arquivologia: tabela de temporalidade e destinação', 'Analise as afirmativas sobre a tabela de temporalidade e a destinação.
I. A tabela de temporalidade fixa prazos de guarda.
II. A eliminação de documentos pode ocorrer sem qualquer registro.
III. Documentos de valor permanente devem ser recolhidos ao arquivo permanente.
Está correto o que se afirma em:', '{"A": "apenas I.", "B": "apenas II.", "C": "I e III.", "D": "II e III.", "E": "I, II e III."}', 'C', 'Gabarito C (I e III).

I) Correto: prazo de guarda é o que a tabela fixa.
II) Errado: a eliminação precisa de registro e autorização.
III) Correto: o valor permanente leva ao recolhimento.

Macete: sem registro, não há eliminação segura.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005); Lei 8.159/1991, art. 9º (câmara.leg.br).'),
  (22, 'Arquivologia: tabela de temporalidade e destinação', 'A eliminação de documentos de guarda temporária, após o término do prazo e com autorização, é uma forma de:', '{"A": "destinação.", "B": "classificação.", "C": "descrição.", "D": "digitalização.", "E": "recuperação."}', 'A', 'Gabarito A. Destinação é o conjunto de decisões sobre o destino do documento: eliminação ou recolhimento para guarda permanente.

Por que as outras estão erradas: B) classificação organiza. C) descrição registra. D) digitalização cria cópia. E) recuperação é busca de informação.

Macete: destinação tem duas saídas: eliminar ou guardar para sempre.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete destinação); Lei 8.159/1991, art. 9º (câmara.leg.br).'),
  (23, 'Arquivologia: métodos de arquivamento', 'Documentos sobre fazendas são organizados primeiro pelo estado e pelo município e, depois, pelo nome do proprietário. O método de arquivamento utilizado é o:', '{"A": "geográfico.", "B": "alfabético.", "C": "por assunto.", "D": "numérico.", "E": "cronológico."}', 'A', 'Gabarito A. No método geográfico, a ordenação primeira é pelo lugar (estado e município). O nome do proprietário vem depois, como segunda chave.

Por que as outras estão erradas: B) alfabético seria a chave principal, e aqui o nome só aparece depois do lugar. C) por assunto ordena pelo tema. D) numérico ordena por número. E) cronológico ordena pela data.

Macete: quando o lugar é a primeira chave, o método é geográfico.

Fonte: métodos de arquivamento, conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).'),
  (24, 'Arquivologia: avaliação documental', 'Antes de eliminar um documento de guarda temporária, a instituição deve, em regra, passar por:', '{"A": "avaliação.", "B": "classificação.", "C": "descrição.", "D": "digitalização.", "E": "protocolo de entrada."}', 'A', 'Gabarito A. A eliminação é uma destinação, e a destinação é decidida na avaliação, que analisa o valor do documento e fixa o prazo de guarda.

Por que as outras estão erradas: B) classificação organiza. C) descrição registra informações. D) digitalização cria cópia. E) protocolo de entrada registra o documento que chega, e não decide o destino.

Macete: antes de eliminar, avalie.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete avaliação); Lei 8.159/1991, art. 9º (câmara.leg.br).')
) as v(n, topic, stem, options, answer, txt);
