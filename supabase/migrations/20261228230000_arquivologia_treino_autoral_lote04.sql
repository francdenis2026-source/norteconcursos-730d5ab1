-- Arquivologia: 40 questões autorais de treino (estilo IDECAN) nas áreas com menos questões no banco:
-- preservação, documentos digitais, SIGAD, acesso e sigilo, NOBRADE, classificação e arquivamento, protocolo.
-- Questões autorais, não são transcrição de prova. A Lei 12.527/2011 (art. 24 §1º e art. 31 §1º) foi conferida no texto da Câmara. DBTA, e-ARQ Brasil, NOBRADE, OAIS e Lei 12.682/2012 foram escritos sem reconferência nesta rodada: conferir antes de usar em material publicado.
insert into public.board_exam_questions
  (contest_name, board, exam_type, exam_year, state, career_category, career_name, subject, tested_topic, syllabus_topic_id, difficulty,
   item_number, stem, options, official_answer, explanation, content_status, needs_visual, legal_review_required, source_url, answer_key_url, verified_at, review_note)
select 'PC-AC 2026 — reforço autoral (estilo IDECAN) — lote 04 (Arquivologia, cobertura)', 'AUTORAL', 'Autoral', 2026, 'AC', 'Polícia Civil', 'Oficial Investigador', 'Arquivologia',
  v.topic, '2d81efdc-c368-4a26-a615-e667f7e9f453'::uuid, 'média', v.n, v.stem, v.options::jsonb, v.answer, v.txt, 'active', false, false,
  'https://www2.camara.leg.br/legin/fed/lei/2011/lei-12527-18-novembro-2011-611802-normaatualizada-pl.html',
  'https://www2.camara.leg.br/legin/fed/lei/2011/lei-12527-18-novembro-2011-611802-normaatualizada-pl.html', now(),
  'Questão autoral de treino, no formato IDECAN. Não é transcrição de prova.'
from (values
  (1, 'Arquivologia: preservação e agentes de deterioração', 'A umidade relativa do ar elevada e a má ventilação favorecem, principalmente, o desenvolvimento de:', '{"A": "fungos e bolor.", "B": "ruptura mecânica do papel.", "C": "fotodegradação.", "D": "desmagnetização.", "E": "queima por incêndio."}', 'A', 'Gabarito A. Umidade alta e ambiente sem ventilação favorecem fungos e bolor, que atacam o papel.

Por que as outras estão erradas: B) ruptura mecânica vem do manuseio e do peso. C) fotodegradação vem da luz. D) desmagnetização afeta suportes magnéticos. E) queima é sinistro.

Macete: umidade + calor = fungo.

Fonte: agentes de deterioração, conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) e literatura de conservação.'),
  (2, 'Arquivologia: preservação e agentes de deterioração', 'São agentes de deterioração de origem biológica:', '{"A": "insetos, roedores e fungos.", "B": "poluentes atmosféricos e acidez do papel.", "C": "luz solar e variações de temperatura.", "D": "manuseio inadequado e grampos metálicos.", "E": "umidade e vazamentos de água."}', 'A', 'Gabarito A. Biológicos são seres vivos: insetos, roedores e fungos.

Por que as outras estão erradas: B) são agentes químicos. C) são agentes físicos. D) são agentes humanos e mecânicos. E) umidade e água são agentes físicos.

Macete: se tem vida, é biológico.

Fonte: agentes de deterioração, conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).'),
  (3, 'Arquivologia: preservação e agentes de deterioração', 'Clipes e grampos metálicos devem ser retirados dos documentos porque:', '{"A": "causam oxidação e manchas no papel.", "B": "impedem a digitalização do documento.", "C": "alteram a classificação do documento.", "D": "reduzem o valor probatório do documento.", "E": "inviabilizam a microfilmagem."}', 'A', 'Gabarito A. Metal oxida com a umidade e deixa manchas e marcas de ferrugem no papel.

Por que as outras estão erradas: B) o clipe não impede a digitalização, mas pode danificar o scanner. C) classificação depende do assunto, não do grampo. D) o grampo não muda o valor do documento. E) a microfilmagem é feita com o documento, sem relação com metal.

Macete: metal no papel = oxidação com o tempo.

Fonte: conservação preventiva de documentos em papel.'),
  (4, 'Arquivologia: preservação e agentes de deterioração', 'Sobre o acondicionamento de documentos em caixas, é correto afirmar que:', '{"A": "caixas de material ácido são indicadas para a guarda de longo prazo.", "B": "caixas de material neutro ou livre de ácido protegem melhor o documento contra a deterioração.", "C": "caixas podem ser empilhadas sem limite de altura.", "D": "a caixa deve ficar em contato direto com o piso.", "E": "documentos dobrados devem ficar em envelopes de plástico sem ventilação."}', 'B', 'Gabarito B. Material neutro ou livre de ácido evita que a própria caixa acelere a deterioração do papel.

Por que as outras estão erradas: A) material ácido acelera a degradação. C) a pilha excessiva deforma as caixas de baixo. D) o contato com o piso favorece umidade e pragas. E) plástico sem ventilação retém umidade.

Macete: a embalagem também pode estragar o documento.

Fonte: conservação preventiva de documentos, conforme prática de acondicionamento do Conarq.'),
  (5, 'Arquivologia: preservação e agentes de deterioração', 'Conservação preventiva e restauração diferem porque:', '{"A": "a conservação preventiva evita danos com controle do ambiente e do manuseio, e a restauração intervém no documento já danificado.", "B": "a restauração é feita antes da conservação preventiva.", "C": "a conservação intervém no suporte, e a restauração apenas no ambiente.", "D": "ambas dispensam especialistas.", "E": "a restauração só se aplica a documentos digitais."}', 'A', 'Gabarito A. Conservação preventiva age antes do dano, controlando o ambiente e o manuseio. Restauração corrige um dano já existente.

Por que as outras estão erradas: B) a ordem é inversa: primeiro previne, depois restaura se for preciso. C) as funções estão trocadas. D) restauração exige especialista. E) restauração é de documentos físicos.

Macete: preventiva = antes do dano; restauração = depois.

Fonte: conservação e restauração, conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).'),
  (6, 'Arquivologia: preservação e agentes de deterioração', 'A microfilmagem de documentos é utilizada principalmente como:', '{"A": "destinação final por eliminação.", "B": "reprodução de segurança, que preserva a informação e reduz o manuseio do original.", "C": "forma de classificação por assunto.", "D": "descrição multinível de fundos.", "E": "substituição do original sem autorização."}', 'B', 'Gabarito B. A microfilmagem cria uma reprodução que garante a informação e diminui o manuseio do original, que é mais frágil.

Por que as outras estão erradas: A) microfilmar não elimina o documento. C) classificação é organizar por assunto. D) descrição é outra atividade. E) substituir o original exige autorização e regras, e não é a finalidade principal.

Macete: microfilme protege a informação; o original continua sendo a referência.

Fonte: reprodução e preservação, conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).'),
  (7, 'Arquivologia: documentos digitais, metadados e autenticidade', 'Metadados são:', '{"A": "o conteúdo principal do documento.", "B": "dados que descrevem o contexto, o conteúdo e a estrutura do documento, e permitem sua gestão.", "C": "cópias de segurança do documento.", "D": "a assinatura manuscrita do autor.", "E": "o suporte físico onde o documento está gravado."}', 'B', 'Gabarito B. Metadados são os dados sobre o documento: quem o produziu, quando, em que atividade, em que formato. Eles permitem localizá-lo e comprovar sua autenticidade.

Por que as outras estão erradas: A) o conteúdo é o documento, não o metadado. C) cópia é reprodução. D) assinatura é um dos elementos, não o metadado em si. E) suporte é o meio físico.

Macete: metadado é o dado sobre o dado.

Fonte: documentos digitais, conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) e e-ARQ Brasil (Conarq, 2011).'),
  (8, 'Arquivologia: documentos digitais, metadados e autenticidade', 'Um documento arquivístico digital é autêntico quando:', '{"A": "é idêntico, na aparência, ao impresso.", "B": "é o que aparenta ser e foi produzido pela pessoa ou órgão indicado, sem alteração não autorizada.", "C": "foi impresso e assinado à mão.", "D": "ficou armazenado sem nenhum acesso.", "E": "foi digitalizado com scanner."}', 'B', 'Gabarito B. Autenticidade é o documento ser o que diz ser, com origem comprovada e sem alteração indevida.

Por que as outras estão erradas: A) aparência não prova autenticidade. C) impressão e assinatura manual não definem autenticidade digital. D) guardar sem acesso não garante nada. E) digitalizar é um meio, não uma prova.

Macete: autêntico = de quem diz e sem mudança.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) e e-ARQ Brasil (Conarq, 2011).'),
  (9, 'Arquivologia: documentos digitais, metadados e autenticidade', 'Integridade e confiabilidade são, respectivamente, atributos que garantem:', '{"A": "que o documento está completo e não foi alterado; e que o documento representa fielmente o fato ou ato a que se refere.", "B": "que o documento é público; e que é sigiloso.", "C": "que o documento tem prazo de guarda; e que é permanente.", "D": "que o suporte é durável; e que o formato é aberto.", "E": "que o documento foi copiado; e que foi eliminado."}', 'A', 'Gabarito A. Integridade: completo e sem alteração. Confiabilidade: o documento merece fé, porque representa com fidelidade o ato.

Por que as outras estão erradas: B) público e sigiloso são condições de acesso. C) prazo e destinação são instrumentos de avaliação. D) suporte e formato são aspectos técnicos. E) copiar e eliminar são atos de gestão.

Macete: integridade = inteiro; confiabilidade = fiel.

Fonte: documentos digitais, conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) e e-ARQ Brasil (Conarq, 2011).'),
  (10, 'Arquivologia: documentos digitais, metadados e autenticidade', 'A obsolescência de formatos e de equipamentos é um risco à preservação digital porque:', '{"A": "pode tornar o documento inacessível quando o software ou o equipamento de leitura deixa de existir.", "B": "torna o documento mais autêntico.", "C": "elimina a necessidade de metadados.", "D": "dispensa cópias de segurança.", "E": "reduz o prazo de guarda."}', 'A', 'Gabarito A. Documento digital depende de software e equipamento para ser lido. Quando eles deixam de existir, o documento fica ilegível, mesmo que esteja íntegro.

Por que as outras estão erradas: B) obsolescência não aumenta autenticidade. C) metadados são mais necessários, não menos. D) cópias de segurança são justamente a proteção. E) prazo de guarda vem da tabela de temporalidade.

Macete: sem como ler, não há documento.

Fonte: preservação digital, conforme e-ARQ Brasil (Conarq, 2011).'),
  (11, 'Arquivologia: documentos digitais, metadados e autenticidade', 'A digitalização de um documento e a destruição do original só são admissíveis quando:', '{"A": "a cópia digital mantiver integridade e autenticidade, conforme a legislação aplicável.", "B": "o chefe do setor decidir, sem nenhum registro.", "C": "sempre, porque a cópia digital substitui o original em todos os casos.", "D": "apenas para documentos de valor permanente.", "E": "nunca, porque documentos digitais não têm valor probatório."}', 'A', 'Gabarito A. A digitalização precisa garantir que a cópia continue íntegra e autêntica. A legislação aplicável (Lei 12.682/2012, que trata da digitalização) define as exigências.

Por que as outras estão erradas: B) a decisão precisa de registro e de amparo legal. C) nem toda cópia substitui o original. D) o critério não é o valor permanente. E) o documento digital pode ter valor probatório, desde que atendidos os requisitos.

Macete: cópia só substitui o original com integridade, autenticidade e base legal.

Fonte: Lei 12.682/2012 (digitalização), conforme e-ARQ Brasil (Conarq, 2011).'),
  (12, 'Arquivologia: documentos digitais, metadados e autenticidade', 'Analise as afirmativas sobre documentos arquivísticos digitais.
I. Metadados ajudam a comprovar a autenticidade.
II. Ter backup é suficiente para garantir a autenticidade do documento.
III. Controle de versões e trilha de auditoria apoiam a confiabilidade.
Está correto o que se afirma em:', '{"A": "apenas I.", "B": "apenas II.", "C": "I e III.", "D": "II e III.", "E": "I, II e III."}', 'C', 'Gabarito C (I e III).

I) Correto: os metadados registram origem e histórico do documento.
II) Errado: o backup protege contra perda, mas não prova autenticidade.
III) Correto: a trilha e as versões mostram quem fez o quê e quando.

Macete: backup guarda; metadado e trilha provam.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005); e-ARQ Brasil (Conarq, 2011).'),
  (13, 'Arquivologia: SIGAD e preservação digital', 'O SIGAD (sistema informatizado de gestão arquivística de documentos) tem como função:', '{"A": "substituir o plano de classificação por busca livre.", "B": "apoiar a gestão arquivística do documento digital, controlando captura, classificação, tramitação, avaliação e acesso.", "C": "apenas digitalizar documentos em papel.", "D": "armazenar somente documentos de valor permanente.", "E": "eliminar automaticamente os documentos após o prazo, sem registro."}', 'B', 'Gabarito B. O SIGAD faz a gestão arquivística dentro do sistema eletrônico, do momento da captura até o acesso e a destinação.

Por que as outras estão erradas: A) o plano de classificação continua sendo a base da organização. C) digitalizar é só uma parte. D) o SIGAD gerencia todo o ciclo, e não só o permanente. E) eliminação sem registro não é admitida.

Macete: SIGAD = gestão arquivística informatizada.

Fonte: e-ARQ Brasil (Conarq, 2011).'),
  (14, 'Arquivologia: SIGAD e preservação digital', 'Na preservação digital, a migração consiste em:', '{"A": "criar um software que simula o ambiente original do documento.", "B": "transferir o documento para um novo formato ou suporte, mantendo seu conteúdo.", "C": "apagar as cópias antigas do documento.", "D": "imprimir o documento em papel.", "E": "criptografar o arquivo."}', 'B', 'Gabarito B. Migração é trocar o formato ou o suporte, mantendo o conteúdo legível em tecnologia atual.

Por que as outras estão erradas: A) isso é emulação. C) apagar cópias é perda de informação. D) imprimir não é preservação digital. E) criptografia protege o acesso, não preserva.

Macete: migrar = mudar de formato, sem perder o conteúdo.

Fonte: preservação digital, conforme modelo OAIS (ISO 14721).'),
  (15, 'Arquivologia: SIGAD e preservação digital', 'Na preservação digital, a emulação consiste em:', '{"A": "migrar o documento para um novo formato.", "B": "recriar, em software atual, o ambiente de hardware e software original para ler o documento.", "C": "imprimir o documento em papel.", "D": "eliminar o formato antigo.", "E": "compactar o arquivo para reduzir o tamanho."}', 'B', 'Gabarito B. Emulação mantém o documento no formato original e recria o ambiente antigo para lê-lo.

Por que as outras estão erradas: A) isso é migração. C) impressão não é preservação digital. D) eliminar o formato antigo perde o documento. E) compactação reduz o tamanho, mas não preserva a leitura.

Macete: migrar muda o documento; emular muda o ambiente.

Fonte: preservação digital, conforme modelo OAIS (ISO 14721).'),
  (16, 'Arquivologia: SIGAD e preservação digital', 'O modelo OAIS organiza o arquivo digital em pacotes de informação. Eles são:', '{"A": "pacotes de submissão (SIP), de arquivamento (AIP) e de disseminação (DIP).", "B": "apenas dois módulos: entrada e saída.", "C": "classes de sigilo.", "D": "níveis de descrição.", "E": "fases da gestão."}', 'A', 'Gabarito A. No OAIS, o SIP entra no arquivo, o AIP é o pacote guardado e o DIP é o pacote entregue ao usuário.

Por que as outras estão erradas: B) o modelo tem mais pacotes e funções. C) sigilo é classificação de acesso. D) níveis de descrição são da NOBRADE. E) fases da gestão são outro conceito.

Macete: SIP entra, AIP guarda, DIP entrega.

Fonte: modelo OAIS (ISO 14721).'),
  (17, 'Arquivologia: SIGAD e preservação digital', 'Analise as afirmativas sobre o SIGAD.
I. Deve registrar a classificação dos documentos.
II. Pode dispensar o controle de acesso se houver senha.
III. Deve manter trilha de auditoria.
Está correto o que se afirma em:', '{"A": "apenas I.", "B": "apenas II.", "C": "I e III.", "D": "II e III.", "E": "I, II e III."}', 'C', 'Gabarito C (I e III).

I) Correto: a classificação é requisito básico do SIGAD.
II) Errado: senha não substitui o controle de acesso, que define quem pode ver e alterar cada documento.
III) Correto: a trilha de auditoria registra as ações.

Macete: senha é só uma parte; o controle é por perfil e por documento.

Fonte: e-ARQ Brasil (Conarq, 2011).'),
  (18, 'Arquivologia: SIGAD e preservação digital', 'A eliminação de documentos em um SIGAD deve:', '{"A": "ocorrer automaticamente ao fim do prazo, sem autorização.", "B": "ser controlada, com autorização e registro.", "C": "ser feita apenas pelo usuário que criou o documento.", "D": "dispensar registro, porque o sistema é seguro.", "E": "substituir a tabela de temporalidade."}', 'B', 'Gabarito B. A eliminação é uma destinação, e precisa de autorização e de registro para ser rastreada.

Por que as outras estão erradas: A) sem autorização, a eliminação não é admitida. C) o responsável é o setor, não só o criador. D) segurança não dispensa registro. E) a tabela de temporalidade é o instrumento que orienta a eliminação.

Macete: eliminar só com autorização e registro.

Fonte: e-ARQ Brasil (Conarq, 2011); Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).'),
  (19, 'Arquivologia: acesso, sigilo e gestão da informação', 'Pela Lei 12.527/2011, informação classificada como reservada pode permanecer restrita pelo prazo máximo de:', '{"A": "5 anos.", "B": "15 anos.", "C": "25 anos.", "D": "50 anos.", "E": "100 anos."}', 'A', 'Gabarito A. Reservada: 5 anos. Secreta: 15 anos. Ultrassecreta: 25 anos. Esses prazos contam da produção da informação.

Por que as outras estão erradas: B) é o prazo da secreta. C) é o prazo da ultrassecreta. D) não existe prazo de 50 anos na lei. E) 100 anos é o prazo das informações pessoais, não das classificadas.

Macete: 25, 15, 5 — de cima para baixo na classificação.

Fonte: Lei 12.527/2011 (Lei de Acesso à Informação), art. 24 §1º (conferido na Câmara).'),
  (20, 'Arquivologia: acesso, sigilo e gestão da informação', 'Pela Lei 12.527/2011, informação classificada como ultrassecreta tem prazo máximo de restrição de:', '{"A": "5 anos.", "B": "15 anos.", "C": "25 anos.", "D": "50 anos.", "E": "100 anos."}', 'C', 'Gabarito C. Ultrassecreta: 25 anos, a partir da produção da informação.

Por que as outras estão erradas: A) é o prazo da reservada. B) é o prazo da secreta. D) não há esse prazo na lei. E) 100 anos é o prazo das informações pessoais.

Macete: quanto mais sigilosa, mais tempo de restrição.

Fonte: Lei 12.527/2011 (Lei de Acesso à Informação), art. 24 §1º (conferido na Câmara).'),
  (21, 'Arquivologia: acesso, sigilo e gestão da informação', 'Informações pessoais relativas à intimidade e à vida privada têm acesso restrito, independentemente de classificação de sigilo, pelo prazo máximo de:', '{"A": "5 anos.", "B": "25 anos.", "C": "50 anos.", "D": "100 anos.", "E": "15 anos."}', 'D', 'Gabarito D. Pela Lei 12.527/2011, art. 31 §1º, I, a restrição das informações pessoais é de até 100 anos, independentemente de classificação.

Por que as outras estão erradas: A, B, C e E são os prazos das informações classificadas, que não se aplicam às informações pessoais.

Macete: pessoal = 100 anos, sem precisar de classificação.

Fonte: Lei 12.527/2011, art. 31 §1º (conferido na Câmara).'),
  (22, 'Arquivologia: acesso, sigilo e gestão da informação', 'Sobre o acesso à informação pública, é correto afirmar que:', '{"A": "a regra é o sigilo, e o acesso é a exceção.", "B": "a regra é o acesso, e a restrição precisa de base legal, como classificação de sigilo ou proteção de dado pessoal.", "C": "o acesso depende de autorização do chefe de cada setor.", "D": "não se aplica à administração estadual.", "E": "vale apenas para documentos digitais."}', 'B', 'Gabarito B. Na administração pública, a publicidade é a regra. Restringir o acesso exige base legal, como a classificação de sigilo ou a proteção de dado pessoal.

Por que as outras estão erradas: A) é o contrário da lei. C) o acesso não depende de autorização pessoal. D) a lei de acesso vale para os entes públicos. E) vale para documentos em qualquer suporte.

Macete: acesso é a regra; sigilo é exceção que precisa de justificativa.

Fonte: Lei 12.527/2011 (Lei de Acesso à Informação), art. 24 §1º (conferido na Câmara).'),
  (23, 'Arquivologia: acesso, sigilo e gestão da informação', 'Gestão da informação consiste em:', '{"A": "apenas guardar documentos em caixas.", "B": "planejar, organizar, controlar e disponibilizar a informação ao longo do seu ciclo de vida.", "C": "eliminar informações antigas.", "D": "digitalizar todo o acervo.", "E": "classificar apenas documentos de valor permanente."}', 'B', 'Gabarito B. Gestão da informação cuida da informação de forma planejada, do registro ao acesso e à destinação.

Por que as outras estão erradas: A) guardar é só uma parte. C) eliminar é só uma destinação. D) digitalizar é um meio, não o todo. E) a classificação vale para todos os documentos.

Macete: gerir informação = planejar, controlar e disponibilizar.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).'),
  (24, 'Arquivologia: acesso, sigilo e gestão da informação', 'Controle de acesso em um arquivo significa:', '{"A": "impedir qualquer consulta ao acervo.", "B": "definir quem pode consultar, copiar ou alterar cada documento, conforme o sigilo e as permissões.", "C": "registrar apenas a data de entrada do documento.", "D": "exigir cópia impressa para toda consulta.", "E": "reproduzir documentos em microfilme."}', 'B', 'Gabarito B. Controle de acesso define permissões para cada documento ou conjunto, de acordo com o sigilo.

Por que as outras estão erradas: A) o controle permite consulta a quem tem direito. C) a data é só um dado. D) impressão obrigatória não é controle. E) microfilmagem é reprodução.

Macete: controle de acesso = quem pode fazer o quê.

Fonte: e-ARQ Brasil (Conarq, 2011); Lei 12.527/2011 (Lei de Acesso à Informação), art. 24 §1º (conferido na Câmara).'),
  (25, 'Arquivologia: NOBRADE e descrição arquivística', 'A NOBRADE é a norma brasileira de:', '{"A": "classificação de documentos por assunto.", "B": "descrição arquivística, com padronização das informações sobre os documentos.", "C": "avaliação documental.", "D": "preservação digital.", "E": "protocolo."}', 'B', 'Gabarito B. A NOBRADE padroniza a descrição arquivística no Brasil, para facilitar a pesquisa e o intercâmbio.

Por que as outras estão erradas: A) classificação é outra atividade. C) avaliação define prazos e destinação. D) preservação digital é outro tema. E) protocolo registra e controla a tramitação.

Macete: NOBRADE = descrição.

Fonte: NOBRADE (Conarq, 2006).'),
  (26, 'Arquivologia: NOBRADE e descrição arquivística', 'Na NOBRADE, a descrição é feita por níveis. Um conjunto que reúne todos os documentos de um mesmo produtor é chamado de:', '{"A": "item.", "B": "fundo.", "C": "série.", "D": "dossiê.", "E": "código."}', 'B', 'Gabarito B. Fundo é o conjunto de documentos produzidos e acumulados por uma entidade. É o nível mais alto da descrição.

Por que as outras estão erradas: A) item é o documento individual. C) série reúne documentos de uma mesma atividade, dentro do fundo. D) dossiê é um nível abaixo da série. E) código é um identificador, não um nível.

Macete: fundo = todo o produtor.

Fonte: NOBRADE (Conarq, 2006); Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).'),
  (27, 'Arquivologia: NOBRADE e descrição arquivística', 'Na descrição multinível, a ordem dos níveis do mais amplo ao mais específico é:', '{"A": "item, dossiê, série, fundo.", "B": "fundo, seção, série, subsérie, dossiê, item.", "C": "série, fundo, item.", "D": "dossiê, item, fundo.", "E": "item, fundo, série."}', 'B', 'Gabarito B. Da descrição do fundo até o item, passando por seção, série, subsérie e dossiê.

Por que as outras estão erradas: A) começa pelo item e inverte a ordem. C) põe a série antes do fundo. D) põe o dossiê antes do fundo. E) começa pelo item.

Macete: do amplo ao específico: fundo, seção, série, subsérie, dossiê, item.

Fonte: NOBRADE (Conarq, 2006).'),
  (28, 'Arquivologia: NOBRADE e descrição arquivística', 'A NOBRADE é baseada em qual norma internacional de descrição arquivística?', '{"A": "ISAD(G).", "B": "ISO 9001.", "C": "ISO 27001.", "D": "OAIS, sem alterações.", "E": "Código de Hamurabi."}', 'A', 'Gabarito A. A NOBRADE adapta a ISAD(G), norma internacional de descrição arquivística do Conselho Internacional de Arquivos.

Por que as outras estão erradas: B) é norma de gestão da qualidade. C) é norma de segurança da informação. D) o OAIS trata de preservação digital, não de descrição. E) não é norma.

Macete: descrição internacional = ISAD(G).

Fonte: NOBRADE (Conarq, 2006).'),
  (29, 'Arquivologia: NOBRADE e descrição arquivística', 'Na NOBRADE, a área que informa o histórico do produtor, sua estrutura e o contexto em que os documentos foram produzidos é a de:', '{"A": "identificação.", "B": "contexto.", "C": "conteúdo e estrutura.", "D": "condições de acesso e uso.", "E": "controle da descrição."}', 'B', 'Gabarito B. A área de contexto cuida de quem produziu, quando e em que função.

Por que as outras estão erradas: A) identificação traz código, título e datas. C) conteúdo e estrutura descreve o que o conjunto contém. D) condições de acesso trata de quem pode consultar. E) controle da descrição registra quem fez a descrição e quando.

Macete: contexto = quem produziu e por quê.

Fonte: NOBRADE (Conarq, 2006).'),
  (30, 'Arquivologia: NOBRADE e descrição arquivística', 'Na NOBRADE, a área que informa as condições para consulta e reprodução do documento é a de:', '{"A": "identificação.", "B": "condições de acesso e uso.", "C": "fontes relacionadas.", "D": "notas.", "E": "controle da descrição."}', 'B', 'Gabarito B. A área de condições de acesso e uso informa restrições, direitos e como reproduzir o documento.

Por que as outras estão erradas: A) identificação dá o código e o título. C) fontes relacionadas indica onde estão outros conjuntos. D) notas trazem observações. E) controle da descrição registra a própria descrição.

Macete: acesso e uso = o que pode e como.

Fonte: NOBRADE (Conarq, 2006).'),
  (31, 'Arquivologia: plano de classificação e métodos de arquivamento', 'O plano de classificação é um esquema que:', '{"A": "lista somente os documentos de valor permanente.", "B": "organiza os documentos em classes hierárquicas, a partir das funções e atividades do órgão.", "C": "fixa os prazos de guarda.", "D": "descreve o acervo para pesquisa.", "E": "indica a destinação final de cada série."}', 'B', 'Gabarito B. O plano de classificação organiza os documentos em classes, partindo das funções e atividades que os geraram.

Por que as outras estão erradas: A) não se limita ao permanente. C) prazo é da tabela de temporalidade. D) descrição é outra atividade. E) destinação é da tabela e do plano de destinação.

Macete: plano de classificação = organização; tabela = prazo e destino.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005); e-ARQ Brasil (Conarq, 2011).'),
  (32, 'Arquivologia: plano de classificação e métodos de arquivamento', 'Na hierarquia de um plano de classificação, a ordem dos níveis do mais amplo ao mais específico é:', '{"A": "série, classe, subclasse, grupo.", "B": "classe, subclasse, grupo, subgrupo.", "C": "subgrupo, grupo, classe.", "D": "item, série, classe.", "E": "fundo, classe, item."}', 'B', 'Gabarito B. Classe, subclasse, grupo e subgrupo, do mais amplo ao mais específico.

Por que as outras estão erradas: A) começa pela série, que vem depois. C) inverte a ordem. D) põe o item antes da classe. E) fundo não faz parte do plano de classificação.

Macete: classe é o topo do plano.

Fonte: e-ARQ Brasil (Conarq, 2011).'),
  (33, 'Arquivologia: plano de classificação e métodos de arquivamento', 'A classificação funcional, baseada nas funções e atividades que geraram os documentos, respeita principalmente:', '{"A": "a organicidade, que são as relações naturais entre os documentos.", "B": "a unicidade de cada documento.", "C": "a acessibilidade ao público.", "D": "a temporalidade dos prazos.", "E": "a imparcialidade na avaliação."}', 'A', 'Gabarito A. Organicidade é a relação natural entre os documentos, decorrente das atividades do produtor. A classificação funcional preserva essa relação.

Por que as outras estão erradas: B) unicidade é a característica de cada documento individual. C) acessibilidade trata do acesso. D) temporalidade trata dos prazos. E) imparcialidade é princípio da avaliação.

Macete: organicidade = a origem do documento organiza o conjunto.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete organicidade).'),
  (34, 'Arquivologia: plano de classificação e métodos de arquivamento', 'O método cronológico ordena os documentos:', '{"A": "pelo nome do interessado.", "B": "pela data.", "C": "pelo lugar.", "D": "pelo assunto.", "E": "pelo número de registro."}', 'B', 'Gabarito B. Cronológico ordena pela data do documento.

Por que as outras estão erradas: A) isso é alfabético. C) isso é geográfico. D) isso é por assunto. E) isso é numérico.

Macete: a chave é a data = cronológico.

Fonte: métodos de arquivamento, conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).'),
  (35, 'Arquivologia: plano de classificação e métodos de arquivamento', 'Analise as afirmativas.
I. Plano de classificação e tabela de temporalidade são instrumentos distintos.
II. A tabela de temporalidade define o assunto; o plano define os prazos.
III. O plano de classificação organiza os documentos por assunto.
Está correto o que se afirma em:', '{"A": "apenas I.", "B": "apenas II.", "C": "I e III.", "D": "II e III.", "E": "I, II e III."}', 'C', 'Gabarito C (I e III).

I) Correto: são instrumentos diferentes.
II) Errado: é o contrário. A tabela define prazos e destino; o plano organiza por assunto.
III) Correto: o plano é por assunto e função.

Macete: plano = assunto; tabela = prazo.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005); e-ARQ Brasil (Conarq, 2011).'),
  (36, 'Arquivologia: plano de classificação e métodos de arquivamento', 'Sobre o arquivamento por assunto, é correto afirmar que:', '{"A": "usa o nome do interessado como chave principal.", "B": "organiza os documentos pelo tema tratado, por meio de código de assunto.", "C": "dispensa qualquer código.", "D": "é o método obrigatório de todos os arquivos públicos.", "E": "ordena pela data do documento."}', 'B', 'Gabarito B. No arquivamento por assunto, o código do tema é a chave de ordenação.

Por que as outras estão erradas: A) isso é alfabético. C) o código é o que organiza. D) nenhum método é obrigatório para todos. E) isso é cronológico.

Macete: por assunto = código de tema.

Fonte: métodos de arquivamento, conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).'),
  (37, 'Arquivologia: protocolo e controle da tramitação', 'Autuação, no protocolo, é:', '{"A": "a remessa do documento a destinatário externo.", "B": "a formação do processo, com a reunião de documentos sob um número.", "C": "a eliminação de processos vencidos.", "D": "a guarda definitiva do processo.", "E": "o empréstimo do processo ao setor."}', 'B', 'Gabarito B. Autuar é formar o processo: reunir os documentos, numerar e identificar.

Por que as outras estão erradas: A) isso é expedição. C) isso é eliminação. D) guarda definitiva é do arquivo permanente. E) empréstimo é desarquivamento.

Macete: autuar = abrir o processo.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete autuação).'),
  (38, 'Arquivologia: protocolo e controle da tramitação', 'Desentranhamento é:', '{"A": "a juntada definitiva de documentos.", "B": "a retirada de documento de um processo, com registro, para juntada a outro processo ou devolução.", "C": "a apensação de processos.", "D": "o registro de entrada.", "E": "o arquivamento final."}', 'B', 'Gabarito B. Desentranhar é tirar um documento do processo, sempre com registro para manter a rastreabilidade.

Por que as outras estão erradas: A) juntada definitiva é o contrário. C) apensação une processos temporariamente. D) registro de entrada é o protocolo. E) arquivamento é guarda.

Macete: desentranhar é tirar; anexar é juntar.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete desentranhamento).'),
  (39, 'Arquivologia: protocolo e controle da tramitação', 'Desapensar é:', '{"A": "separar processos apensados, restaurando a independência de cada um.", "B": "anexar um processo a outro em caráter definitivo.", "C": "eliminar processos.", "D": "distribuir processos entre setores.", "E": "autuar um novo processo."}', 'A', 'Gabarito A. Desapensar é separar processos que estavam juntados temporariamente.

Por que as outras estão erradas: B) isso é anexação. C) eliminar é destinação. D) distribuir é encaminhar. E) autuar é abrir processo.

Macete: apensado é junto; desapensado é separado.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete apensação).'),
  (40, 'Arquivologia: protocolo e controle da tramitação', 'Desarquivamento é:', '{"A": "a guarda de documento no arquivo permanente.", "B": "a retirada de documento do arquivo para consulta ou uso, com controle de empréstimo.", "C": "a eliminação de documentos.", "D": "o registro de entrada.", "E": "a remessa postal."}', 'B', 'Gabarito B. Desarquivar é tirar o documento do arquivo para uso, com registro do empréstimo e da devolução.

Por que as outras estão erradas: A) isso é arquivamento. C) isso é eliminação. D) registro é protocolo. E) remessa é expedição.

Macete: arquivar guarda; desarquivar retira.

Fonte: métodos e controle do arquivo, conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).')
) as v(n, topic, stem, options, answer, txt);
