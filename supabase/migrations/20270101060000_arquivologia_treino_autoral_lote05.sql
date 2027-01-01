-- Arquivologia: 16 questões autorais de treino (estilo IDECAN), fechando pontos de
-- métodos de arquivamento, protocolo/tramitação e tabela de temporalidade que os lotes
-- 03 e 20261228220000_arquivologia_treino_autoral_lote03.sql e
-- 20261228230000_arquivologia_treino_autoral_lote04.sql ainda não cobriam (conferido por
-- leitura integral dos dois arquivos antes de escrever estas). Questões autorais, não são
-- transcrição de prova. Estilo/fraseado inspirado em provas reais da IDECAN lidas antes de
-- escrever (ex.: IDECAN/UNILAB 2026, IDECAN/AGU, IDECAN/Piauí 2024). Gabaritos conferidos em
-- DBTA (Conarq, 2005), e-ARQ Brasil (Conarq, 2011) e Lei 8.159/1991.
-- Idempotente: a chave única (board, contest_name, career_name, exam_year, exam_type,
-- item_number) already exists on public.board_exam_questions; ON CONFLICT DO NOTHING evita
-- duplicar se este arquivo for rodado mais de uma vez.
insert into public.board_exam_questions
  (contest_name, board, exam_type, exam_year, state, career_category, career_name, subject, tested_topic, syllabus_topic_id, difficulty,
   item_number, stem, options, official_answer, explanation, content_status, needs_visual, legal_review_required, source_url, answer_key_url, verified_at, review_note)
select 'PC-AC 2026 — reforço autoral (estilo IDECAN) — lote 05 (Arquivologia)', 'AUTORAL', 'Autoral', 2026, 'AC', 'Polícia Civil', 'Oficial Investigador', 'Arquivologia',
  v.topic, '2d81efdc-c368-4a26-a615-e667f7e9f453'::uuid, 'média', v.n, v.stem, v.options::jsonb, v.answer, v.txt, 'active', false, false,
  'https://www.gov.br/conarq/pt-br/centrais-de-conteudo/publicacoes/dicionrio_de_terminologia_arquivistica.pdf',
  'https://www.gov.br/conarq/pt-br/centrais-de-conteudo/publicacoes/dicionrio_de_terminologia_arquivistica.pdf', now(),
  'Questão autoral de treino, inspirada no formato IDECAN. Não é transcrição de prova.'
from (values
  (1, 'Arquivologia: métodos de arquivamento', 'Um arquivo ideográfico numérico organiza os assuntos por código: cada classe recebe um número, as subdivisões são ilimitadas (sem o teto de dez por nível) e os níveis se separam por traços, como em 1-2-1 (Administração-Pessoal-Férias). Esse é o método:', '{"A": "alfabético.", "B": "duplex (numérico-duplex).", "C": "decimal.", "D": "dígito-terminal.", "E": "geográfico."}', 'B', 'Gabarito B. No método duplex (numérico-duplex), cada assunto recebe um código numérico que pode ser subdividido indefinidamente, sem limite de dez subdivisões por nível, com os níveis separados por traços (ex.: 1-2-1).

Por que as outras estão erradas: A) alfabético usa letras do nome. C) o decimal também é numérico por assunto, mas se baseia na Classificação Decimal de Dewey, limitado a dez classes principais por nível, com subdivisões após um ponto (ex.: 513.1) — o oposto da subdivisão ilimitada do duplex. D) dígito-terminal lê o número do documento em grupos da direita para a esquerda, sem relação com código de assunto. E) geográfico usa o lugar.

Macete: duplex é ilimitado e usa traço; decimal é limitado a dez por nível e usa ponto.

Fonte: métodos de arquivamento (ideográficos numéricos), conforme Marilena Leite Paes, Arquivo: teoria e prática (Editora FGV, 2004); Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbetes método duplex e método decimal).'),
  (2, 'Arquivologia: métodos de arquivamento', 'Na alfabetação de nomes de pessoas físicas para fins de arquivamento, a regra geral sobre artigos e preposições (como "de", "da", "do") é a de que eles:', '{"A": "são considerados na ordenação, como se fossem parte do sobrenome.", "B": "não são considerados na ordenação, sendo ignorados.", "C": "substituem o sobrenome na ordenação.", "D": "sempre vêm antes do prenome na ficha.", "E": "transformam o nome em método numérico."}', 'B', 'Gabarito B. Artigos e preposições (de, da, do, dos, e) não entram na ordenação alfabética; o nome é alfabetado pelo elemento significativo (em regra, o último sobrenome).

Por que as outras estão erradas: A) é o oposto da regra. C) o sobrenome continua sendo a chave, só a preposição é ignorada. D) a ordem na ficha não inverte sozinha por causa da preposição. E) alfabetação continua sendo método alfabético, não vira numérico.

Macete: "de", "da", "do" não contam para ordenar.

Fonte: regras de alfabetação, conforme literatura de métodos de arquivamento (ex.: Paes, Arquivo: teoria e prática) e Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete método alfabético).'),
  (3, 'Arquivologia: métodos de arquivamento', 'Para arquivar pelo método alfabético uma ficha em nome de "João da Silva Sobrinho", a entrada correta (elemento considerado primeiro na ordenação) é:', '{"A": "João.", "B": "da.", "C": "Silva Sobrinho.", "D": "Sobrinho.", "E": "da Silva."}', 'C', 'Gabarito C. Na alfabetação de nomes de pessoas, entra-se pelo último sobrenome; "Sobrinho" aqui é um sobrenome de grau de parentesco, que se mantém junto ao sobrenome anterior ("Silva Sobrinho"), e a preposição "da" é ignorada.

Por que as outras estão erradas: A) prenome não é a chave de ordenação. B) preposição não entra na ordenação. D) "Sobrinho" sozinho descola o grau de parentesco do sobrenome a que se liga. E) a preposição continua sendo ignorada.

Macete: sobrenomes que indicam grau de parentesco (Filho, Neto, Júnior, Sobrinho) ficam junto ao sobrenome anterior.

Fonte: regras de alfabetação, conforme literatura de métodos de arquivamento (ex.: Paes, Arquivo: teoria e prática).'),
  (4, 'Arquivologia: métodos de arquivamento', 'Ao arquivar fichas em nome de firmas, instituições e entidades pelo método alfabético, o nome deve ser transcrito tal como se apresenta; o artigo inicial, quando houver, deve ser:', '{"A": "ignorado, como nos nomes de pessoas físicas.", "B": "transposto para o final do nome, entre parênteses.", "C": "usado como primeira chave de ordenação.", "D": "substituído pelo nome fantasia.", "E": "eliminado definitivamente do registro."}', 'B', 'Gabarito B. Nomes de firmas, instituições e entidades são transcritos como se apresentam; quando começam por artigo, ele é transposto para o final do nome, entre parênteses (ex.: "The Washington Post" vira "Washington Post (The)").

Por que as outras estão erradas: A) a regra de nomes de pessoas físicas (ignorar a preposição) não é a mesma regra usada para o artigo inicial de firmas. C) a chave é o restante do nome, não o artigo. D) não se troca pelo nome fantasia. E) nada é eliminado, apenas reposicionado.

Macete: pessoa física ignora o artigo/preposição; firma transpõe o artigo inicial para o final.

Fonte: regras de alfabetação de firmas e entidades, conforme literatura de métodos de arquivamento (ex.: Paes, Arquivo: teoria e prática).'),
  (5, 'Arquivologia: métodos de arquivamento', 'Em um arquivo médico, os prontuários recebem números de seis dígitos, lidos e arquivados em grupos de dois dígitos, da direita para a esquerda (ex.: 34-52-17). Esse é o método:', '{"A": "alfabético.", "B": "numérico simples.", "C": "dígito-terminal.", "D": "duplex.", "E": "geográfico."}', 'C', 'Gabarito C. No método dígito-terminal, o número é dividido em grupos (em geral de dois dígitos) e lido da direita para a esquerda, o que facilita a distribuição física do acervo e reduz erros de arquivamento em grandes volumes.

Por que as outras estão erradas: A) alfabético usa nome. B) numérico simples arquiva pela sequência direta do número, sem dividir em grupos lidos da direita. D) duplex nasce de um código de assunto. E) geográfico usa o lugar.

Macete: número em grupos, lido de trás para frente = dígito-terminal.

Fonte: métodos de arquivamento, conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete método dígito-terminal).'),
  (6, 'Arquivologia: métodos de arquivamento', 'Diferentemente dos métodos básicos (alfabético, numérico, geográfico e ideográfico/por assunto), que cada instituição organiza segundo seu próprio critério, os métodos padronizados, como o variadex e o soundex, caracterizam-se por serem:', '{"A": "sistemas prontos, criados por fabricantes de material de arquivo, com regras e, por vezes, materiais próprios (como as cores do variadex).", "B": "elaborados exclusivamente pelo Arquivo Nacional, de uso obrigatório em todo órgão público.", "C": "aplicáveis somente a documentos em suporte digital.", "D": "dispensados de qualquer código ou regra de ordenação.", "E": "idênticos aos métodos básicos, mudando apenas o nome."}', 'A', 'Gabarito A. Os métodos padronizados (variadex, soundex/fonético, automático, mnemônico, rôneo) são sistemas prontos, oferecidos por fabricantes de material de arquivo, com regras e, em alguns casos, materiais próprios — o variadex, por exemplo, usa cores conforme a segunda letra do nome.

Por que as outras estão erradas: B) não são de elaboração exclusiva do Arquivo Nacional nem de uso obrigatório. C) não se limitam a documentos digitais. D) têm regra própria, só que pronta por um fabricante. E) justamente se diferenciam dos básicos por serem sistemas comerciais prontos.

Macete: básico a instituição monta; padronizado vem pronto de fabricante, com regra (e às vezes material) própria.

Fonte: métodos de arquivamento (básicos x padronizados), conforme Marilena Leite Paes, Arquivo: teoria e prática (Editora FGV, 2004).'),
  (7, 'Arquivologia: protocolo e controle da tramitação', 'Depois de registrado, o documento é encaminhado ao setor ou à pessoa competente para dele tratar. Essa atividade do protocolo é denominada:', '{"A": "expedição.", "B": "distribuição.", "C": "arquivamento.", "D": "recolhimento.", "E": "avaliação."}', 'B', 'Gabarito B. Distribuição é o encaminhamento do documento, já registrado, ao setor ou servidor competente, dentro do próprio órgão.

Por que as outras estão erradas: A) expedição é o envio para fora do órgão. C) arquivamento é guarda ordenada, posterior à tramitação. D) recolhimento é a entrega ao arquivo permanente. E) avaliação define prazos e destinação, não encaminha documento.

Macete: distribuição é interna (dentro do órgão); expedição é externa.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete distribuição).'),
  (8, 'Arquivologia: protocolo e controle da tramitação', 'Atribuir a um documento, logo no protocolo, o código correspondente ao assunto de que ele trata, para facilitar sua tramitação e seu arquivamento futuro, é atividade de:', '{"A": "classificação.", "B": "descrição.", "C": "avaliação.", "D": "higienização.", "E": "microfilmagem."}', 'A', 'Gabarito A. A classificação (atribuição do código de assunto) deve ocorrer o quanto antes no ciclo do documento, ainda no protocolo, para orientar a tramitação e, depois, o arquivamento.

Por que as outras estão erradas: B) descrição é atividade do arquivo permanente, para instrumentos de pesquisa. C) avaliação define prazos e destinação, não atribui assunto. D) higienização é limpeza física. E) microfilmagem é reprodução.

Macete: classificar é dar o código de assunto; quanto antes, melhor orienta a tramitação.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete classificação).'),
  (9, 'Arquivologia: protocolo e controle da tramitação', 'A manifestação da autoridade competente sobre o andamento de um processo, lançada no próprio documento ou em folha de continuação, é denominada:', '{"A": "despacho.", "B": "registro.", "C": "autuação.", "D": "apensação.", "E": "expedição."}', 'A', 'Gabarito A. Despacho é a decisão ou a determinação da autoridade sobre o andamento do processo, anotada no próprio documento.

Por que as outras estão erradas: B) registro é a anotação de entrada no protocolo. C) autuação é a formação do processo. D) apensação é a juntada temporária de processos. E) expedição é a saída do documento para fora do órgão.

Macete: quem decide sobre o andamento despacha; quem anota a entrada registra.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete despacho).'),
  (10, 'Arquivologia: protocolo e controle da tramitação', 'Quando um processo atinge um número elevado de folhas (em regra, cerca de 200), a prática de protocolo recomenda:', '{"A": "eliminar as folhas mais antigas.", "B": "encerrar o volume e abrir um novo volume, em sequência.", "C": "transformá-lo em dois processos independentes, sem ligação.", "D": "transferi-lo direto ao arquivo permanente.", "E": "interromper a numeração das folhas."}', 'B', 'Gabarito B. Ao atingir um número elevado de folhas, encerra-se o volume corrente e abre-se um novo volume do mesmo processo, em sequência, mantendo a numeração contínua.

Por que as outras estão erradas: A) não se elimina folha de processo em tramitação. C) os volumes continuam do mesmo processo, não viram processos independentes. D) a fase corrente não pula direto para o arquivo permanente. E) a numeração das folhas deve ser contínua, inclusive entre volumes.

Macete: processo grande demais vira vários volumes do mesmo processo, não processos novos.

Fonte: prática de protocolo e formação de processos, conforme literatura de métodos de arquivamento (ex.: Paes, Arquivo: teoria e prática).'),
  (11, 'Arquivologia: protocolo e controle da tramitação', 'Constatado o extravio de um processo em tramitação, a providência adequada do setor de protocolo é:', '{"A": "abrir novo processo com outro número, ignorando o anterior.", "B": "reconstituir o processo, reunindo cópias dos documentos e registrando formalmente a reconstituição.", "C": "arquivar a ocorrência sem qualquer registro.", "D": "aguardar o aparecimento espontâneo do processo, sem tomar providência.", "E": "eliminar o número do processo extraviado do sistema."}', 'B', 'Gabarito B. Diante do extravio, reconstitui-se o processo com cópias dos documentos que o compunham, com registro formal do ocorrido e da reconstituição, preservando o número original.

Por que as outras estão erradas: A) abrir processo novo, sem vínculo, rompe a rastreabilidade do trâmite. C) e D) a omissão não é providência adequada. E) eliminar o número do sistema apaga o rastro, o que é o oposto do objetivo.

Macete: extraviou, reconstitui — e registra o que aconteceu.

Fonte: prática de protocolo, conforme literatura de métodos de arquivamento (ex.: Paes, Arquivo: teoria e prática).'),
  (12, 'Arquivologia: protocolo e controle da tramitação', 'Sobre a organização do protocolo nos órgãos públicos, é correto afirmar que:', '{"A": "só pode existir um único protocolo centralizado, sendo proibida a descentralização.", "B": "pode ser centralizado, descentralizado por setor ou organizado em sistema integrado entre unidades.", "C": "é sempre função exclusiva do arquivo permanente.", "D": "dispensa qualquer registro quando o órgão é pequeno.", "E": "é etapa posterior à avaliação documental."}', 'B', 'Gabarito B. Não há um único modelo obrigatório: o protocolo pode ser centralizado (um só setor para todo o órgão), descentralizado (um por unidade) ou integrado (sistema comum entre vários órgãos ou unidades), conforme a organização de cada entidade.

Por que as outras estão erradas: A) a descentralização é uma opção legítima, não proibida. C) o protocolo é atividade da fase corrente, não do arquivo permanente. D) mesmo em órgão pequeno, o registro é necessário para controle da tramitação. E) o protocolo ocorre no início do ciclo, antes da avaliação.

Macete: protocolo pode ser centralizado, descentralizado ou integrado — não há modelo único.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbetes protocolo e protocolo integrado).'),
  (13, 'Arquivologia: tabela de temporalidade e destinação', 'O prazo fixado pela tabela de temporalidade para a guarda de um documento na fase corrente ou intermediária não se confunde com o prazo prescricional ou decadencial previsto em lei, porque o prazo da tabela é definido, em regra, com base:', '{"A": "exclusivamente no valor de mercado do documento.", "B": "no valor administrativo, legal e fiscal do documento para a atividade que o gerou, podendo ser mais longo que o prazo legal por cautela.", "C": "apenas na vontade do arquivista responsável.", "D": "unicamente no espaço físico disponível no depósito.", "E": "na data de nascimento do servidor que produziu o documento."}', 'B', 'Gabarito B. A tabela de temporalidade pondera o valor administrativo, legal e fiscal de cada série, e pode fixar prazo de guarda maior que o prazo prescricional ou decadencial da lei, por cautela administrativa, até ser aprovada e aplicada.

Por que as outras estão erradas: A) valor de mercado não é critério de avaliação arquivística. C) a definição passa por comissão técnica, não por vontade isolada. D) o espaço físico não é o critério que define o prazo, ainda que seja uma consequência prática. E) não há relação com data de nascimento de servidor.

Macete: o prazo da tabela pode ser maior que o prazo legal, por segurança administrativa.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete tabela de temporalidade); Lei 8.159/1991, art. 9º (câmara.leg.br).'),
  (14, 'Arquivologia: tabela de temporalidade e destinação', 'A tabela de temporalidade de um órgão não é um instrumento definitivo e imutável; ela deve ser:', '{"A": "aplicada uma única vez, sem nunca mais ser revista.", "B": "revisada e atualizada periodicamente, conforme mudanças nas atividades do órgão e na legislação.", "C": "substituída todo ano por uma tabela inteiramente nova, sem relação com a anterior.", "D": "elaborada apenas pelo Arquivo Nacional, para todos os órgãos do país.", "E": "aplicada só aos documentos já recolhidos ao arquivo permanente."}', 'B', 'Gabarito B. Como as atividades do órgão e a legislação mudam com o tempo, a tabela de temporalidade precisa de revisão e atualização periódicas, para continuar refletindo os prazos de guarda corretos.

Por que as outras estão erradas: A) aplicar uma vez e nunca revisar contraria a necessidade de atualização. C) a revisão aproveita e ajusta a tabela existente, não a substitui do zero sem relação alguma. D) cada órgão, no âmbito de sua esfera, participa da elaboração de sua própria tabela, com aprovação da instituição arquivística competente. E) a tabela orienta as fases corrente e intermediária, antes do recolhimento ao permanente.

Macete: tabela de temporalidade é instrumento vivo, revisado com o tempo.

Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete tabela de temporalidade); e-ARQ Brasil (Conarq, 2011).'),
  (15, 'Arquivologia: tabela de temporalidade e destinação', 'Sobre a aplicação da tabela de temporalidade a documentos digitais, é correto afirmar que:', '{"A": "a tabela de temporalidade não se aplica a documentos digitais, apenas a documentos em papel.", "B": "os prazos de guarda e a destinação final valem também para documentos digitais, que exigem ainda cuidado com a migração de suporte e formato.", "C": "documentos digitais devem ser sempre eliminados, independentemente de prazo.", "D": "documentos digitais têm guarda permanente automática, sem necessidade de avaliação.", "E": "a tabela de temporalidade de documentos digitais é sempre idêntica à de microfilmes."}', 'B', 'Gabarito B. A tabela de temporalidade aplica-se a qualquer suporte, inclusive digital; para documentos digitais, soma-se a preocupação com a preservação digital, incluindo a migração de formatos e suportes ao longo do tempo, para não perder o acesso ao documento dentro do prazo fixado.

Por que as outras estão erradas: A) o instrumento vale para qualquer suporte. C) a eliminação depende de avaliação e de prazo vencido, não é automática por ser digital. D) também o documento digital passa por avaliação; a permanência não é automática. E) microfilme e documento digital têm tratamentos de preservação distintos.

Macete: tabela de temporalidade vale para qualquer suporte; o digital soma o cuidado com a migração.

Fonte: e-ARQ Brasil (Conarq, 2011); Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete preservação digital).'),
  (16, 'Arquivologia: tabela de temporalidade e destinação', 'Cada órgão ou entidade pode ter sua própria tabela de temporalidade, específica para as suas funções e atividades. Essa tabela própria deve, no entanto, ser:', '{"A": "aprovada pela instituição arquivística pública na sua respectiva esfera de governo.", "B": "mantida em sigilo, sem aprovação de qualquer instância.", "C": "idêntica, em todos os itens, à tabela de um órgão de outra esfera de governo.", "D": "dispensada de qualquer aprovação, bastando o uso interno.", "E": "aplicada apenas após a eliminação dos documentos, nunca antes."}', 'A', 'Gabarito A. A tabela de temporalidade específica de cada órgão precisa de aprovação da instituição arquivística pública competente na sua esfera (federal, estadual, do Distrito Federal ou municipal), conforme a Lei 8.159/1991.

Por que as outras estão erradas: B) não há previsão de sigilo para esse instrumento. C) cada órgão tem funções próprias; a tabela não precisa ser idêntica à de outra esfera. D) a aprovação formal é exigida, não dispensada. E) a tabela é aplicada antes da eliminação, para orientar justamente se e quando ela pode ocorrer.

Macete: tabela própria existe, mas precisa de aprovação da instituição arquivística competente.

Fonte: Lei 8.159/1991, art. 9º (câmara.leg.br); Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) (verbete tabela de temporalidade).')
) as v(n, topic, stem, options, answer, txt)
on conflict (board, contest_name, career_name, exam_year, exam_type, item_number) do nothing;

-- Exclusão do Painel do Investigador de 2 questões de Arquivologia baseadas em lei estadual
-- específica de Pernambuco (fora do edital PC-AC). Não apaga nem altera a questão em
-- public.board_exam_questions — ela continua normal no Treinador/Acervo para quem estuda
-- pelo concurso de origem (PC-PE). Só marca, no painel de tópicos do Investigador, que ela
-- não pertence a nenhum ponto do Anexo III (repassado pela thread "Alinhar questões de
-- Arquivologia ao edital PC-AC").
insert into public.pcac_investigator_items (question_id, representative_id, topic_key)
select b.id, b.id, '!Legislação estadual de Pernambuco (fora do edital PC-AC)'
from public.board_exam_questions b
where b.subject = 'Arquivologia' and (b.id::text like '778be6a5%' or b.id::text like 'b8e117bb%')
on conflict (question_id) do update set topic_key = excluded.topic_key;
