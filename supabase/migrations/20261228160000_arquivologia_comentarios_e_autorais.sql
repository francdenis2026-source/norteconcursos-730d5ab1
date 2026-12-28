-- Arquivologia: comentário nas 23 questões oficiais que não tinham e 24 questões autorais inspiradas nas oficiais.
-- As autorais levam banca AUTORAL e citam a questão que serviu de base. Pode rodar de novo sem efeito.
update public.board_exam_questions q set explanation = v.txt
from (values
  ('88b4da8e', 'Gabarito E. Organicidade, unicidade, naturalidade, autenticidade e imparcialidade são as características do documento de arquivo: ele nasce da atividade do órgão, ligado aos demais do mesmo conjunto. As outras alternativas descrevem livro (A e D), jornal (B) e peça de museu (C).'),
  ('99e147f5', 'Gabarito C. O pen drive vira peça do processo: vai em envelope próprio, dentro dos autos, e o envelope recebe a numeração da peça. Perfurar (A) danifica a mídia. Manter fora dos autos (D) ou mandar para o arquivo só com anotação (E) separa a peça do processo.'),
  ('b3f8e2ae', 'Gabarito D. O enunciado descreve o inquérito policial. Na tabela, o original fica na delegacia durante a vigência e segue para o Fórum da Comarca. A cópia fica durante a vigência, mais 10 anos no intermediário, e é eliminada, com amostra para o acervo histórico. As alternativas A e E usam o Juizado Especial Criminal, que é o destino do termo circunstanciado.'),
  ('bbd8c27d', 'Gabarito A. Acondicionamento é a embalagem do documento. Armazenamento é a guarda em móveis e depósitos. Encapsulação protege o documento entre folhas de poliéster transparente. Macete: acondiciona na caixa, armazena na estante.'),
  ('0f65f638', 'Gabarito E. Velatura é o processo de restauração que reforça a folha com papel ou tecido aplicado em uma das faces. É a resposta para folha frágil que precisa de resistência. Desacidificação corrige o pH do papel, e desinfestação combate insetos. Fonte: Dicionário Brasileiro de Terminologia Arquivística.'),
  ('9997c4dd', 'Gabarito B. Alvará é a espécie, isto é, o formato do documento. Alvará de soltura é o tipo, porque junta a espécie à função. Macete: tire o complemento e sobra a espécie.'),
  ('423c9c44', 'Gabarito D. Sinalética é o recurso de comunicação filmado junto com os documentos para informar algo sobre o conteúdo do microfilme. A banca apontou a figura D como a que avisa que o original tem texto deteriorado. Assim, quem consulta o filme sabe que a falha é do documento, não da filmagem.'),
  ('a224d3db', 'Gabarito E. Recolhimento é a entrada de documentos públicos em arquivos permanentes, com competência formalmente estabelecida. A alternativa A define custódia, e a B define destinação. Não confunda: transferência leva ao intermediário; recolhimento leva ao permanente. Fonte: Dicionário Brasileiro de Terminologia Arquivística.'),
  ('f30bb996', 'Gabarito D. Reconstituição, juntada, tramitação e expedição são rotinas de protocolo. As outras alternativas incluem algo que não é dele: descarte (A), produção (B e C) e avaliação (E). Procure a palavra intrusa.'),
  ('f7301f30', 'Gabarito D. Edital de eliminação trata da destinação dos documentos, código 131. Ata de registro de preços é aquisição (141). Frequência de servidor é gestão de pessoas (110). Alienação de bens inservíveis é descarte (142). Guia de recolhimento não é ato de classificar nem de organizar, então não cabe em 132.'),
  ('25496f43', 'Gabarito A. Guardar e embalar bem evita o dano antes que ele aconteça: é conservação preventiva. Usar luvas também é prevenção, não correção (D). Retirar grampos e clipes é limpeza, não restauração (E). Perfurar o documento causa dano (C).'),
  ('cf9b0eb5', 'Gabarito A. No e-ARQ Brasil, os requisitos não funcionais tratam de armazenamento, funções administrativas, conformidade com a legislação, usabilidade, interoperabilidade, disponibilidade, desempenho e escalabilidade. Avaliação, captura, segurança e preservação são capítulos dos requisitos funcionais.'),
  ('acb0fa10', 'Gabarito B. Protocolo recebe, classifica, registra, distribui, controla a tramitação e expede. A alternativa A traz as três idades, e a C traz as fases da gestão de documentos. Fonte: Dicionário Brasileiro de Terminologia Arquivística.'),
  ('228a2e71', 'Gabarito B. A gestão tem três fases: produção, utilização e destinação. Protocolo, classificação, organização e gestão dos arquivos correntes e intermediários fazem parte da utilização. Permanente e histórico (D e E) não são fases da gestão.'),
  ('6e5099b7', 'Gabarito D. O item I erra na palavra “apenas”: classificar exige olhar também a função e a atividade que geraram o documento. Os itens II e III estão certos: a classificação reúne documentos da mesma atividade e deve ser feita já no recebimento e registro.'),
  ('6eca49af', 'Gabarito B. Valor secundário é o interesse do documento para outros usuários, com fim diferente do original, como a pesquisa histórica. O valor primário interessa a quem produziu, para fins administrativos, legais e fiscais.'),
  ('e4972b28', 'Gabarito B. Não misturar o arquivo de um produtor com o de outro é o princípio da proveniência, também chamado de respeito aos fundos. A ordem original (A) cuida de outra coisa: manter o arranjo que o próprio produtor deu aos documentos.'),
  ('22ead9fd', 'Gabarito C. Documentos sobre origem, direitos e objetivos do órgão (I) e os de valor artístico e cultural (III) são de guarda permanente. O item II descreve documento de interesse passageiro e sem valor administrativo, legal ou fiscal, que não justifica guarda permanente.'),
  ('e6cb3270', 'Gabarito C. O tipo documental junta a espécie com a função que gerou o documento, por isso vale nas três idades: corrente, intermediária e permanente. A alternativa A erra ao limitar o tipo ao trâmite e ao arquivo corrente. A E descreve gestão e conservação, não tipo.'),
  ('1dd9097c', 'Gabarito E. Para chegar ao tipo, primeiro se reconhece a espécie: tipo é a espécie mais a função. Exemplo: reconheço a espécie “relatório” e, com a atividade, chego ao tipo “relatório de fiscalização”.'),
  ('a011daeb', 'Gabarito D. A questão pede só os problemas da microfilmagem. Consulta incômoda (I), pesquisa lenta e sequencial (II), dano à obra (IV) e investimento inicial alto (VI) são os problemas apontados pela banca. Dificultar a falsificação (III) e voltar com facilidade ao papel (V) são vantagens.'),
  ('eb556225', 'Gabarito D. Conservação reparadora intervém na estrutura do material para melhorar o estado físico do documento. A alternativa E é a preventiva, que retarda a deterioração criando boas condições. A alternativa A descreve a higienização.'),
  ('7277b300', 'Gabarito A. Fatores intrínsecos vêm da própria fabricação do papel: fibra, encolagem e resíduos químicos. O item III troca os conceitos, pois meio ambiente é fator extrínseco. Os itens II e IV fazem a mesma troca: acidez e tinta fazem parte do próprio documento.')
) as v(pid, txt)
where left(q.id::text, 8) = v.pid and q.subject ilike '%arquiv%' and coalesce(btrim(q.explanation), '') = '';

insert into public.board_exam_questions
  (contest_name, board, exam_type, exam_year, state, career_category, career_name, subject, tested_topic, syllabus_topic_id, difficulty,
   item_number, stem, options, official_answer, explanation, content_status, needs_visual, legal_review_required, source_url, answer_key_url, verified_at, review_note)
select 'PC-AC 2026 — reforço autoral (estilo IDECAN) — lote 02', 'AUTORAL', 'Autoral', 2026, 'AC', 'Polícia Civil', 'Oficial Investigador', 'Arquivologia',
  v.topic, '2d81efdc-c368-4a26-a615-e667f7e9f453'::uuid, 'média', v.n, v.stem, v.options::jsonb, v.answer, v.txt, 'active', false, false,
  'https://github.com/francdenis2026-source/norteconcursos-730d5ab1/blob/main/supabase/imports/autorais/pcac_2026_reforco_20261228_lote02_arquivologia.json', 'https://github.com/francdenis2026-source/norteconcursos-730d5ab1/blob/main/supabase/imports/autorais/pcac_2026_reforco_20261228_lote02_arquivologia.json', now(), 'Questão autoral inspirada em questão oficial, citada no comentário. Não é transcrição de prova.'
from (values
  (1, 'Conceitos fundamentais', 'Na delegacia, um servidor registra no sistema a expressão “mandado de busca e apreensão”. Na análise tipológica, é correto afirmar que:', '{"A": "“mandado” é o tipo documental e “busca e apreensão” é o gênero.", "B": "“mandado de busca e apreensão” é a espécie documental.", "C": "“mandado” é a espécie e “mandado de busca e apreensão” é o tipo documental.", "D": "“busca e apreensão” é o suporte do documento.", "E": "a expressão indica apenas o formato do documento."}', 'C', 'Gabarito C. Mandado é a espécie. Com a função, busca e apreensão, forma-se o tipo. A alternativa B troca espécie por tipo, que é a confusão mais cobrada.

Base: PC-BA 2026, questão 98 (AOCP). Questão autoral, não é transcrição de prova.'),
  (2, 'Conceitos fundamentais', 'Assinale a alternativa em que todos os termos indicam espécies documentais.', '{"A": "Ata, relatório e certidão.", "B": "Papel, filme e disco óptico.", "C": "Textual, iconográfico e cartográfico.", "D": "Ata de reunião, relatório de atividades e certidão de nascimento.", "E": "Corrente, intermediário e permanente."}', 'A', 'Gabarito A. Ata, relatório e certidão são espécies. B traz suportes; C, gêneros; D, tipos, pois junta a função; E, idades do arquivo.

Base: PC-BA 2022, questão 91 (IDECAN) e PC-SE 2021, questão 98 (Cebraspe). Questão autoral, não é transcrição de prova.'),
  (3, 'Conceitos fundamentais', 'Com a extinção de um órgão, seu arquivo deixou de receber novos documentos. Do ponto de vista arquivístico, esse conjunto passa a ser um:', '{"A": "fundo aberto.", "B": "arquivo corrente.", "C": "dossiê.", "D": "repertório.", "E": "fundo fechado."}', 'E', 'Gabarito E. Fundo fechado não recebe mais documentos porque a entidade produtora encerrou as atividades. O fundo aberto pertence a entidade que continua em atividade. O tamanho do acervo não interfere nisso.

Base: Polícia Federal 2009, questão 58 (Cebraspe). Questão autoral, não é transcrição de prova.'),
  (4, 'Conceitos fundamentais', 'Um arquivo público recebe os acervos de duas secretarias extintas. Um servidor propõe juntar tudo por assunto, em um só conjunto. A proposta contraria, principalmente, o princípio:', '{"A": "da reversibilidade.", "B": "da proveniência.", "C": "da publicidade.", "D": "da temporalidade.", "E": "da pertinência temática."}', 'B', 'Gabarito B. Pelo princípio da proveniência, o arquivo de um produtor não se mistura com o de outro. Reunir por assunto é justamente a lógica que esse princípio afasta. Reversibilidade é outra regra: o tratamento feito no arquivo pode ser desfeito, se necessário.

Base: PC-AM 2022, questão 43 (FGV) e AL-CE 2026, questão 47 (IDECAN). Questão autoral, não é transcrição de prova.'),
  (5, 'Conceitos fundamentais', 'A relação natural entre os documentos de um arquivo, em decorrência das atividades da entidade produtora, é denominada:', '{"A": "unicidade.", "B": "imparcialidade.", "C": "acessibilidade.", "D": "organicidade.", "E": "temporalidade."}', 'D', 'Gabarito D. Organicidade é essa ligação entre os documentos e a atividade que os gerou. Unicidade diz que cada documento tem lugar único no conjunto em que está.

Base: PC-BA 2026, questão 91 (AOCP) e Polícia Federal 2018, questão 112 (Cebraspe). Questão autoral, não é transcrição de prova.'),
  (6, 'Conceitos fundamentais', 'Fotografias e gravuras do acervo de uma delegacia integram, quanto ao gênero, os documentos:', '{"A": "cartográficos.", "B": "textuais.", "C": "iconográficos.", "D": "micrográficos.", "E": "sonoros."}', 'C', 'Gabarito C. Iconográfico é o gênero das imagens fixas, como fotografias e gravuras. Mapas e plantas são cartográficos. A banca costuma trocar esses dois conceitos.

Base: Polícia Federal 2009, questão 66 (Cebraspe). Questão autoral, não é transcrição de prova.'),
  (7, 'Gestão documental', 'A respeito das rotinas de protocolo, a juntada em caráter temporário, feita para esclarecer a matéria tratada e em que cada processo conserva sua identidade, denomina-se:', '{"A": "anexação.", "B": "apensação.", "C": "autuação.", "D": "expedição.", "E": "reconstituição."}', 'B', 'Gabarito B. Apensação é temporária, e cada processo continua independente. Anexação é definitiva, e prevalece o número do processo mais antigo. Macete: apenso se separa; anexo fica.

Base: PC-PE 2024, questão 54 (Cebraspe). Questão autoral, não é transcrição de prova.'),
  (8, 'Gestão documental', 'Assinale a alternativa em que TODAS as atividades são próprias do serviço de protocolo.', '{"A": "Recebimento, avaliação e eliminação.", "B": "Registro, descrição e difusão.", "C": "Classificação, restauração e expedição.", "D": "Distribuição, recolhimento e microfilmagem.", "E": "Recebimento, registro e controle da tramitação."}', 'E', 'Gabarito E. Protocolo recebe, registra, classifica, distribui, controla a tramitação e expede. Avaliação, descrição, restauração, recolhimento e microfilmagem são de outros serviços do arquivo.

Base: PC-AM 2022, questão 37 (FGV) e PC-PE 2024, questão 54 (Cebraspe). Questão autoral, não é transcrição de prova.'),
  (9, 'Gestão documental', 'O instrumento que determina prazos de guarda e condições para transferência, recolhimento e eliminação de documentos, aprovado por autoridade competente, é:', '{"A": "a tabela de temporalidade.", "B": "o plano de classificação.", "C": "o quadro de arranjo.", "D": "o inventário.", "E": "o guia do arquivo."}', 'A', 'Gabarito A. Quem fixa prazo e destino é a tabela de temporalidade. O plano de classificação distribui os documentos em classes. Inventário e guia são instrumentos de pesquisa.

Base: PC-SE 2021, questão 95 (Cebraspe). Questão autoral, não é transcrição de prova.'),
  (10, 'Gestão documental', 'Sobre a classificação de documentos de arquivo, analise os itens.

I. Considera as funções e atividades que geraram os documentos.
II. Deve ser deixada para o momento do recolhimento ao arquivo permanente.
III. Reúne documentos de uma mesma atividade e facilita a avaliação.

Está correto o que se afirma em:', '{"A": "I, apenas.", "B": "II, apenas.", "C": "I e II, apenas.", "D": "I e III, apenas.", "E": "I, II e III."}', 'D', 'Gabarito D. O item II erra o momento: a classificação deve ser feita, de preferência, já no recebimento e registro. Os itens I e III estão certos.

Base: PC-AM 2022, questão 40 (FGV) e Polícia Federal 2018, questão 115 (Cebraspe). Questão autoral, não é transcrição de prova.'),
  (11, 'Gestão documental', 'Uma delegacia organiza seus dossiês pelo município em que ocorreu cada fato. O método de arquivamento adotado é o:', '{"A": "alfabético.", "B": "numérico cronológico.", "C": "geográfico.", "D": "ideográfico.", "E": "dígito-terminal."}', 'C', 'Gabarito C. Quando o elemento principal da busca é o lugar, o método é geográfico. Se fosse o nome, seria alfabético. Se fosse o assunto, seria ideográfico.

Base: PC-BA 2026, questão 94 (AOCP). Questão autoral, não é transcrição de prova.'),
  (12, 'Gestão documental', 'São métodos de arquivamento que têm o ASSUNTO como elemento principal:', '{"A": "alfabético e geográfico.", "B": "decimal e duplex.", "C": "numérico simples e dígito-terminal.", "D": "geográfico e numérico cronológico.", "E": "alfabético e numérico simples."}', 'B', 'Gabarito B. Decimal e duplex dividem os assuntos em classes numeradas. O número, nesses métodos, representa o assunto. Nos numéricos simples, cronológico e dígito-terminal, o eixo é o próprio número.

Base: ALEMA 2023, questão 55 (FGV). Questão autoral, não é transcrição de prova.'),
  (13, 'Gestão documental', 'Na gestão de documentos, a fase em que se avaliam os documentos e se decide entre a eliminação e a guarda permanente é a de:', '{"A": "produção.", "B": "utilização.", "C": "tramitação.", "D": "difusão.", "E": "destinação."}', 'E', 'Gabarito E. As três fases da gestão são produção, utilização e destinação. Decidir o destino, com base na avaliação, é destinação. Protocolo e organização dos arquivos correntes ficam na utilização.

Base: PC-AM 2022, questão 39 (FGV). Questão autoral, não é transcrição de prova.'),
  (14, 'Ciclo de vida dos documentos (três idades)', 'Inquéritos encerrados, com consulta pouco frequente, saem do setor que os produziu e passam ao arquivo intermediário. Essa passagem denomina-se:', '{"A": "transferência.", "B": "recolhimento.", "C": "eliminação.", "D": "difusão.", "E": "custódia."}', 'A', 'Gabarito A. Do corrente para o intermediário é transferência. Para o permanente, é recolhimento. Macete: primeiro transfere, depois recolhe.

Base: PC-DF 2025, questão 86 (Cebraspe) e PC-PE 2024, questão 51 (Cebraspe). Questão autoral, não é transcrição de prova.'),
  (15, 'Ciclo de vida dos documentos (três idades)', 'Um processo já não serve à administração que o criou, mas é consultado por historiadores. O valor que justifica sua guarda permanente é o:', '{"A": "primário.", "B": "fiscal.", "C": "corrente.", "D": "secundário.", "E": "administrativo."}', 'D', 'Gabarito D. Valor secundário é o interesse para outros usuários, com fim diferente do original. Valores administrativo, legal e fiscal são primários e servem a quem produziu o documento.

Base: PC-AM 2022, questão 41 (FGV) e PC-SE 2021, questão 91 (Cebraspe). Questão autoral, não é transcrição de prova.'),
  (16, 'Ciclo de vida dos documentos (três idades)', 'Assinale a alternativa que apresenta documento que deve ser encaminhado à guarda permanente.', '{"A": "Convite para evento já realizado, sem relação com as funções do órgão.", "B": "Cópia repetida de circular interna.", "C": "Ato de criação do órgão, com seus direitos e objetivos.", "D": "Rascunho substituído pela versão final.", "E": "Aviso de interesse passageiro, sem valor administrativo, legal ou fiscal."}', 'C', 'Gabarito C. Documentos sobre a origem, os direitos e os objetivos do órgão são de guarda permanente. As demais alternativas trazem material de interesse passageiro ou repetido.

Base: PC-AM 2022, questão 45 (FGV). Questão autoral, não é transcrição de prova.'),
  (17, 'Preservação e conservação', 'Uma folha manuscrita está frágil e com pequenos rasgos. O restaurador aplica reforço de papel em uma das faces da folha. A técnica empregada é a:', '{"A": "encapsulação.", "B": "velatura.", "C": "desinfestação.", "D": "higienização.", "E": "desacidificação."}', 'B', 'Gabarito B. Velatura reforça uma face da folha com papel ou tecido. Na encapsulação, o documento fica entre folhas de poliéster seladas nas bordas, sem reforço colado. Preste atenção em “uma das faces”.

Base: PC-BA 2026, questões 96 e 97 (AOCP). Questão autoral, não é transcrição de prova.'),
  (18, 'Preservação e conservação', 'É ação de conservação PREVENTIVA, e não de restauração:', '{"A": "a velatura de folha rasgada.", "B": "a laminação de documento frágil.", "C": "a reconstrução de parte perdida do papel.", "D": "o reforço da estrutura de folha danificada.", "E": "o controle da temperatura e da umidade do depósito."}', 'E', 'Gabarito E. Prevenir é cuidar do ambiente antes do dano. Velatura, laminação, reconstrução e reforço agem em documento já danificado.

Base: PC-BA 2022, questão 98 (IDECAN) e PC-PE 2024, questão 56 (Cebraspe). Questão autoral, não é transcrição de prova.'),
  (19, 'Preservação e conservação', 'É fator INTRÍNSECO de degradação de documentos em papel:', '{"A": "a luz solar.", "B": "a ação de insetos.", "C": "o manuseio incorreto.", "D": "o tipo de fibra usado na fabricação do papel.", "E": "a poeira do depósito."}', 'D', 'Gabarito D. Intrínseco vem de dentro, da fabricação do papel: fibra, encolagem e resíduos químicos. Luz, insetos, manuseio e poeira vêm de fora, então são extrínsecos.

Base: PC-BA 2022, questão 100 (IDECAN). Questão autoral, não é transcrição de prova.'),
  (20, 'Preservação e conservação', 'Sobre a microfilmagem, assinale a alternativa que apresenta uma VANTAGEM dessa técnica.', '{"A": "Dificultar a falsificação.", "B": "Exigir consulta em equipamento próprio.", "C": "Ter pesquisa lenta e sequencial.", "D": "Demandar investimento inicial elevado.", "E": "Tornar a leitura mais cansativa."}', 'A', 'Gabarito A. Dificultar a falsificação é vantagem. As demais alternativas trazem limitações. Leia sempre se o comando pede vantagem ou problema.

Base: PC-BA 2022, questão 97 (IDECAN). Questão autoral, não é transcrição de prova.'),
  (21, 'Documentos digitais', 'No e-ARQ Brasil, é exemplo de requisito NÃO funcional:', '{"A": "a captura de documentos.", "B": "a avaliação e a destinação.", "C": "a usabilidade.", "D": "a tramitação.", "E": "a recuperação da informação."}', 'C', 'Gabarito C. Requisito não funcional não é uma tarefa do sistema, mas uma condição para ele funcionar bem: usabilidade, desempenho, disponibilidade e armazenamento, por exemplo. Captura, avaliação, tramitação e recuperação são funções do sistema.

Base: PC-PE 2024, questão 59 (Cebraspe). Questão autoral, não é transcrição de prova.'),
  (22, 'Documentos digitais', 'Para abrir documentos digitais antigos, um arquivo usa programa atual que imita o funcionamento do sistema original, já obsoleto. Essa estratégia de preservação digital é a:', '{"A": "migração.", "B": "emulação.", "C": "indexação.", "D": "captura.", "E": "digitalização."}', 'B', 'Gabarito B. Emulação imita a tecnologia antiga, e o documento não muda. Na migração, o próprio documento passa para outro suporte ou formato.

Base: PC-SE 2021, questão 97 (Cebraspe). Questão autoral, não é transcrição de prova.'),
  (23, 'Documentos digitais', 'Um arquivo migra seus documentos digitais para outro sistema e confere se cada um pode ser localizado, recuperado, apresentado e interpretado. A característica preservada é a:', '{"A": "unicidade.", "B": "imparcialidade.", "C": "organicidade.", "D": "naturalidade.", "E": "acessibilidade."}', 'E', 'Gabarito E. Localizar, recuperar, apresentar e interpretar é a definição de documento acessível no e-ARQ Brasil. Autenticidade seria outra coisa: a identidade e a integridade do documento.

Base: PC-PE 2024, questão 53 (Cebraspe). Questão autoral, não é transcrição de prova.'),
  (24, 'Descrição arquivística (NOBRADE)', 'Na NOBRADE, a informação sobre o assunto e a organização da unidade de descrição é registrada na área de:', '{"A": "conteúdo e estrutura.", "B": "identificação.", "C": "condições de acesso e uso.", "D": "notas.", "E": "controle da descrição."}', 'A', 'Gabarito A. O próprio nome responde: conteúdo é o assunto; estrutura é a organização. A área de identificação traz dados como código e título.

Base: PC-SE 2021, questão 92 (Cebraspe). Questão autoral, não é transcrição de prova.')
) as v(n, topic, stem, options, answer, txt)
where not exists (select 1 from public.board_exam_questions b where b.contest_name = 'PC-AC 2026 — reforço autoral (estilo IDECAN) — lote 02' and b.item_number = v.n);
