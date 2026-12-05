#!/usr/bin/env python3
"""Arquivologia (Lei 8.159/1991 e Lei 12.527/2011, texto vigente lido no Planalto em 05/12/2026, + conceitos consolidados) e Noções de Administração (teorias e funções clássicas).
python3 scripts/content-adm-arq-2.py"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar, lei
def Qs(t, q, right, wrongs, steps, dica, pede):
    w = [x if isinstance(x, tuple) else (x, "Não corresponde ao conceito ou ao texto da lei; veja o gabarito.") for x in wrongs]
    Q(t, q, right, w, steps, dica, pede)
def L1(art): qlib.LEI = [lei("Lei 8.159/1991 (Política Nacional de Arquivos Públicos e Privados), texto compilado", art, "https://www.planalto.gov.br/ccivil_03/leis/l8159.htm")]
def L2(art): qlib.LEI = [lei("Lei 12.527/2011 (Lei de Acesso à Informação), texto compilado", art, "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm")]
def L0(): qlib.LEI = []
AC, AI, AG, AV, AD, AP, AA = "arq_conc", "arq_info", "arq_gest", "arq_ciclo", "arq_desc", "arq_pres", "arq_dig"

L1("arts. 1º a 3º")
Qs(AC, "Segundo o art. 1º da Lei 8.159/1991, é dever do Poder Público:",
   "a gestão documental e a proteção especial a documentos de arquivos, como instrumento de apoio à administração, à cultura, ao desenvolvimento científico e como elementos de prova e informação", ["somente a guarda de documentos históricos", "a eliminação de todos os documentos após cinco anos", "a venda de documentos antigos a particulares", "a proteção apenas de documentos sigilosos"],
   ["Art. 1º: é dever do Poder Público a gestão documental e a proteção especial a documentos de arquivos, como instrumento de apoio à administração, à cultura, ao desenvolvimento científico e como elementos de prova e informação."], "Gestão documental e proteção especial: dever do Poder Público.", "O dever do Poder Público.")
Qs(AC, "Consideram-se arquivos, para os fins da Lei 8.159/1991 (art. 2º), os conjuntos de documentos produzidos e recebidos por órgãos públicos, instituições de caráter público e entidades privadas, em decorrência do exercício de atividades específicas, bem como por pessoa física:",
   "qualquer que seja o suporte da informação ou a natureza dos documentos", ["somente em papel", "somente em suporte digital", "apenas os de natureza textual", "somente os de interesse histórico"],
   ["Art. 2º: consideram-se arquivos os conjuntos de documentos produzidos e recebidos... em decorrência do exercício de atividades específicas, bem como por pessoa física, qualquer que seja o suporte da informação ou a natureza dos documentos."], "Arquivo: qualquer suporte e natureza do documento.", "O conceito legal de arquivo.")
Qs(AG, "Considera-se gestão de documentos, segundo o art. 3º da Lei 8.159/1991, o conjunto de procedimentos e operações técnicas referentes à sua:",
   "produção, tramitação, uso, avaliação e arquivamento em fase corrente e intermediária, visando à sua eliminação ou recolhimento para guarda permanente", ["compra, venda e leilão", "conservação exclusivamente em fase permanente", "digitalização obrigatória e destruição do original", "divulgação irrestrita"],
   ["Art. 3º: gestão de documentos é o conjunto de procedimentos e operações técnicas referentes à sua produção, tramitação, uso, avaliação e arquivamento em fase corrente e intermediária, visando a sua eliminação ou recolhimento para guarda permanente."], "Gestão: produção, tramitação, uso, avaliação, arquivamento (corrente e intermediária) → eliminação ou guarda permanente.", "O conceito de gestão de documentos.")
L1("arts. 7º a 10")
Qs(AV, "Os documentos públicos são identificados, segundo o art. 8º da Lei 8.159/1991, como:",
   "correntes, intermediários e permanentes", ["ativos, passivos e extintos", "originais, cópias e duplicatas", "históricos, comuns e especiais", "administrativos, jurídicos e fiscais"],
   ["Art. 8º: os documentos públicos são identificados como correntes, intermediários e permanentes (teoria das três idades)."], "Três idades: corrente, intermediária, permanente.", "A classificação por idade.")
Qs(AV, "Consideram-se documentos correntes, segundo a Lei 8.159/1991 (art. 8º, § 1º):",
   "aqueles em curso ou que, mesmo sem movimentação, constituam objeto de consultas frequentes", ["os que aguardam eliminação ou recolhimento para guarda permanente", "os de valor histórico a ser definitivamente preservado", "os já eliminados", "os de uso raro e sem valor"],
   ["Art. 8º, § 1º: documentos correntes são os em curso ou que, mesmo sem movimentação, constituam objeto de consultas frequentes."], "Corrente: em curso ou de consulta frequente.", "O conceito de documento corrente.")
Qs(AV, "Segundo o art. 8º, § 2º, da Lei 8.159/1991, documentos intermediários são aqueles que:",
   "não sendo de uso corrente nos órgãos produtores, por razões de interesse administrativo, aguardam a sua eliminação ou recolhimento para guarda permanente", ["estão em curso e são consultados com frequência", "são de valor histórico e definitivamente preservados", "foram digitalizados", "não têm valor algum"],
   ["Art. 8º, § 2º: consideram-se documentos intermediários aqueles que, não sendo de uso corrente nos órgãos produtores, por razões de interesse administrativo, aguardam a sua eliminação ou recolhimento para guarda permanente."], "Intermediário: uso não corrente; aguarda eliminação ou guarda permanente.", "O conceito de documento intermediário.")
Qs(AV, "Consideram-se documentos permanentes, segundo o art. 8º, § 3º, da Lei 8.159/1991:",
   "os conjuntos de documentos de valor histórico, probatório e informativo que devem ser definitivamente preservados", ["os que aguardam eliminação", "os de uso corrente frequente", "os rascunhos e minutas", "os documentos sem valor secundário"],
   ["Art. 8º, § 3º: consideram-se permanentes os conjuntos de documentos de valor histórico, probatório e informativo que devem ser definitivamente preservados."], "Permanente: valor histórico, probatório e informativo; guarda definitiva.", "O conceito de documento permanente.")
Qs(AG, "Segundo o art. 9º da Lei 8.159/1991, a eliminação de documentos produzidos por instituições públicas e de caráter público será realizada:",
   "mediante autorização da instituição arquivística pública, na sua específica esfera de competência", ["por decisão livre do chefe da repartição", "sempre após cinco anos, sem autorização", "mediante simples ordem do servidor responsável", "somente após digitalização"],
   ["Art. 9º: a eliminação de documentos produzidos por instituições públicas e de caráter público será realizada mediante autorização da instituição arquivística pública, na sua específica esfera de competência."], "Eliminação: só com autorização da instituição arquivística pública.", "Quem autoriza a eliminação.")
Qs(AC, "Segundo o art. 10 da Lei 8.159/1991, os documentos de valor permanente são:",
   "inalienáveis e imprescritíveis", ["alienáveis e prescritíveis", "alienáveis, mas imprescritíveis", "inalienáveis, mas prescritíveis", "livremente vendidos após 20 anos"],
   ["Art. 10: os documentos de valor permanente são inalienáveis e imprescritíveis."], "Documentos permanentes: inalienáveis e imprescritíveis.", "O regime dos documentos permanentes.")
Qs(AC, "São também públicos, segundo o art. 7º, § 1º, da Lei 8.159/1991, os conjuntos de documentos produzidos e recebidos por:",
   "instituições de caráter público e por entidades privadas encarregadas da gestão de serviços públicos no exercício de suas atividades", ["qualquer pessoa física", "qualquer empresa privada, em qualquer atividade", "apenas as autarquias", "somente o Poder Executivo federal"],
   ["Art. 7º, § 1º: são também públicos os conjuntos de documentos produzidos e recebidos por instituições de caráter público, por entidades privadas encarregadas da gestão de serviços públicos no exercício de suas atividades."], "Também são públicos: instituições de caráter público e entidades privadas que gerem serviços públicos.", "O alcance do conceito de arquivo público.")
L1("arts. 11 a 18, 25 e 26")
Qs(AC, "Consideram-se arquivos privados, segundo o art. 11 da Lei 8.159/1991:",
   "os conjuntos de documentos produzidos ou recebidos por pessoas físicas ou jurídicas, em decorrência de suas atividades", ["somente os de empresas estrangeiras", "os de órgãos públicos federais", "os que foram eliminados", "os documentos sigilosos do Estado"],
   ["Art. 11: consideram-se arquivos privados os conjuntos de documentos produzidos ou recebidos por pessoas físicas ou jurídicas, em decorrência de suas atividades."], "Arquivos privados: de pessoas físicas ou jurídicas.", "O conceito de arquivo privado.")
Qs(AC, "Os arquivos privados identificados como de interesse público e social (art. 13 da Lei 8.159/1991) não poderão ser:",
   "alienados com dispersão ou perda da unidade documental, nem transferidos para o exterior", ["consultados pelo público", "depositados em arquivos públicos", "doados a instituições arquivísticas públicas", "digitalizados"],
   ["Art. 13: os arquivos privados identificados como de interesse público e social não poderão ser alienados com dispersão ou perda da unidade documental, nem transferidos para o exterior.", "Parágrafo único: na alienação desses arquivos o Poder Público exercerá preferência na aquisição."], "Arquivo privado de interesse público e social: sem dispersão e sem ir para o exterior.", "A restrição aos arquivos privados de interesse público.")
Qs(AC, "Compete ao Arquivo Nacional, segundo o art. 18 da Lei 8.159/1991:",
   "a gestão e o recolhimento dos documentos produzidos e recebidos pelo Poder Executivo Federal, preservar e facultar o acesso aos documentos sob sua guarda e acompanhar e implementar a política nacional de arquivos", ["a gestão dos arquivos estaduais e municipais", "a eliminação de todos os documentos privados", "a guarda dos documentos do Poder Judiciário estadual", "a fiscalização das empresas privadas"],
   ["Art. 18: compete ao Arquivo Nacional a gestão e o recolhimento dos documentos produzidos e recebidos pelo Poder Executivo Federal, bem como preservar e facultar o acesso aos documentos sob sua guarda, e acompanhar e implementar a política nacional de arquivos."], "Arquivo Nacional: documentos do Poder Executivo Federal e política nacional de arquivos.", "As competências do Arquivo Nacional.")
Qs(AC, "Ficará sujeito à responsabilidade penal, civil e administrativa, segundo o art. 25 da Lei 8.159/1991, aquele que:",
   "desfigurar ou destruir documentos de valor permanente ou considerado como de interesse público e social", ["arquivar documentos por ordem alfabética", "digitalizar documentos correntes", "consultar documentos públicos", "transferir documentos para o arquivo intermediário"],
   ["Art. 25: ficará sujeito à responsabilidade penal, civil e administrativa, na forma da legislação em vigor, aquele que desfigurar ou destruir documentos de valor permanente ou considerado como de interesse público e social."], "Destruir ou desfigurar documento permanente: responsabilidade penal, civil e administrativa.", "A responsabilização por destruição.")
Qs(AC, "O Conselho Nacional de Arquivos (CONARQ), criado pela Lei 8.159/1991 (art. 26), é:",
   "órgão vinculado ao Arquivo Nacional, que define a política nacional de arquivos, como órgão central do Sistema Nacional de Arquivos (SINAR)", ["órgão privado de pesquisa histórica", "um tribunal para julgar crimes contra o patrimônio", "um órgão vinculado ao Poder Judiciário", "uma empresa pública de microfilmagem"],
   ["Art. 26: fica criado o Conselho Nacional de Arquivos (CONARQ), órgão vinculado ao Arquivo Nacional, que definirá a política nacional de arquivos, como órgão central de um Sistema Nacional de Arquivos (SINAR).", "§ 1º: será presidido pelo Diretor-Geral do Arquivo Nacional."], "CONARQ: órgão central do SINAR; define a política nacional de arquivos.", "A natureza do CONARQ.")
L2("arts. 3º, 4º e 6º")
Qs(AI, "Segundo o art. 3º, I, da Lei 12.527/2011 (Lei de Acesso à Informação), a observância da publicidade é:",
   "preceito geral, e o sigilo é a exceção", ["a exceção, e o sigilo é a regra", "obrigatória apenas para informações pessoais", "facultativa para todos os órgãos", "restrita ao Poder Judiciário"],
   ["Art. 3º, I: observância da publicidade como preceito geral e do sigilo como exceção.", "Art. 3º, II: divulgação de informações de interesse público, independentemente de solicitações."], "LAI: publicidade é a regra; sigilo é a exceção.", "A regra geral da LAI.")
Qs(AI, "Para os efeitos da Lei 12.527/2011 (art. 4º), informação sigilosa é:",
   "aquela submetida temporariamente à restrição de acesso público em razão de sua imprescindibilidade para a segurança da sociedade e do Estado", ["aquela relacionada à pessoa natural identificada ou identificável", "qualquer documento do Poder Executivo", "dados processados ou não, em qualquer suporte", "aquela já eliminada"],
   ["Art. 4º, III: informação sigilosa é aquela submetida temporariamente à restrição de acesso público em razão de sua imprescindibilidade para a segurança da sociedade e do Estado.", "Art. 4º, IV: informação pessoal é aquela relacionada à pessoa natural identificada ou identificável."], "Sigilosa: restrição temporária por segurança da sociedade e do Estado; pessoal: pessoa natural identificável.", "O conceito de informação sigilosa.")
Qs(AI, "Na Lei 12.527/2011 (art. 4º), 'autenticidade' é a qualidade da informação:",
   "que tenha sido produzida, expedida, recebida ou modificada por determinado indivíduo, equipamento ou sistema", ["que pode ser conhecida e utilizada por indivíduos, equipamentos ou sistemas autorizados", "que não foi modificada, inclusive quanto à origem e ao trânsito", "que é sigilosa", "que está disponível a qualquer pessoa sem restrição"],
   ["Art. 4º: disponibilidade é a qualidade da informação que pode ser conhecida e utilizada por indivíduos, equipamentos ou sistemas autorizados; autenticidade é a qualidade da informação que tenha sido produzida, expedida, recebida ou modificada por determinado indivíduo, equipamento ou sistema; integridade é a qualidade da informação não modificada, inclusive quanto à origem, trânsito e destino."], "Disponibilidade, autenticidade e integridade (art. 4º).", "O conceito de autenticidade.")
L2("arts. 23 e 24")
Qs(AI, "Segundo o art. 24, § 1º, da Lei 12.527/2011, os prazos máximos de restrição de acesso, a partir da data de produção, são de:",
   "25 anos (ultrassecreta), 15 anos (secreta) e 5 anos (reservada)", ["50, 25 e 10 anos", "30, 20 e 10 anos", "15, 10 e 5 anos", "100 anos para todas"],
   ["Art. 24, § 1º: ultrassecreta: 25 anos; secreta: 15 anos; reservada: 5 anos."], "Ultrassecreta 25; secreta 15; reservada 5 anos.", "Os prazos de classificação.")
Qs(AI, "Pela Lei 12.527/2011 (art. 24, caput), a informação pode ser classificada, em razão de sua imprescindibilidade à segurança da sociedade ou do Estado, como:",
   "ultrassecreta, secreta ou reservada", ["confidencial, restrita ou pública", "sigilosa, pessoal ou comum", "ultrassecreta, reservada ou aberta", "classificada, desclassificada ou arquivada"],
   ["Art. 24: a informação poderá ser classificada como ultrassecreta, secreta ou reservada."], "Graus de sigilo: ultrassecreta, secreta, reservada.", "Os graus de classificação.")
Qs(AI, "As informações pessoais relativas à intimidade, vida privada, honra e imagem terão seu acesso restrito, independentemente de classificação de sigilo, pelo prazo máximo de (art. 31, § 1º, I, da Lei 12.527/2011):",
   "100 anos, a contar da data de produção, a agentes públicos legalmente autorizados e à pessoa a que se referirem", ["5 anos", "25 anos", "50 anos", "30 anos"],
   ["Art. 31, § 1º, I: terão acesso restrito, independentemente de classificação de sigilo e pelo prazo máximo de 100 anos a contar da sua data de produção, a agentes públicos legalmente autorizados e à pessoa a que elas se referirem."], "Informação pessoal: acesso restrito por até 100 anos.", "O prazo das informações pessoais.")
L0()
Qs(AV, "A teoria das três idades dos documentos de arquivo distingue as fases:",
   "corrente, intermediária e permanente", ["inicial, média e final", "original, cópia e microfilme", "digital, analógica e híbrida", "ativa, inativa e extinta"],
   ["As três idades correspondem ao ciclo de vida: corrente (uso frequente), intermediária (uso eventual, aguardando destinação) e permanente (guarda definitiva)."], "Três idades: corrente, intermediária, permanente.", "As fases do ciclo de vida.")
Qs(AG, "A tabela de temporalidade documental é o instrumento de avaliação que:",
   "define os prazos de guarda nas fases corrente e intermediária e a destinação final (eliminação ou guarda permanente)", ["classifica os documentos por assunto apenas", "descreve o conteúdo de cada documento", "indica a localização física dos documentos", "autoriza a venda de documentos"],
   ["A tabela de temporalidade estabelece prazos de guarda e a destinação final de cada tipo documental, com base na avaliação."], "Tabela de temporalidade: prazos de guarda + destinação final.", "A função da tabela de temporalidade.")
Qs(AG, "Na avaliação documental, a destinação final de um documento pode ser:",
   "eliminação ou guarda permanente", ["apenas eliminação", "apenas guarda permanente", "venda ou leilão", "transferência a particulares"],
   ["Ao final dos prazos de guarda, o documento é eliminado (sem valor secundário) ou recolhido para guarda permanente (valor histórico, probatório ou informativo)."], "Destinação final: eliminação ou guarda permanente.", "A destinação final.")
Qs(AG, "O plano de classificação de documentos é o instrumento que:",
   "organiza os documentos de acordo com as funções e atividades do órgão, permitindo agrupá-los em classes", ["define quando cada documento será eliminado", "descreve cada documento individualmente em fichas", "regula o horário de atendimento", "indica os responsáveis pela impressão"],
   ["O plano de classificação ordena o acervo segundo funções, atividades e assuntos do produtor; a temporalidade define prazos e destinação."], "Classificação: organiza por funções/atividades; temporalidade: prazos e destinação.", "A função do plano de classificação.")
Qs(AC, "O princípio da proveniência (respeito aos fundos) determina que:",
   "os documentos de um mesmo produtor (órgão ou pessoa) não devem ser misturados com os de outro produtor", ["os documentos são organizados apenas por assunto, sem importar o produtor", "os documentos são divididos por data", "todos os documentos de órgãos diferentes são reunidos em um só fundo", "os documentos são sempre eliminados após a guarda"],
   ["Pelo princípio da proveniência, o fundo (conjunto de documentos de um mesmo produtor) deve ser mantido íntegro e separado dos demais."], "Proveniência: manter o fundo de cada produtor separado.", "O princípio da proveniência.")
Qs(AC, "A organicidade, como princípio arquivístico, refere-se:",
   "ao fato de os documentos refletirem a estrutura, funções e atividades do produtor, mantendo relações entre si", ["à beleza física do documento", "ao uso de material orgânico na confecção", "à ordem alfabética obrigatória", "à eliminação periódica"],
   ["Organicidade: os documentos de arquivo têm relações orgânicas entre si, decorrentes das atividades do produtor."], "Organicidade: relações entre documentos refletem as atividades do produtor.", "O princípio da organicidade.")
Qs(AC, "A unicidade, como característica dos documentos de arquivo, significa que:",
   "cada documento mantém seu caráter único, conforme o contexto em que foi produzido, mesmo havendo cópias", ["só pode existir um único documento por órgão", "documentos iguais devem ser eliminados", "todos os documentos têm a mesma importância", "documentos de arquivo são sempre manuscritos"],
   ["Unicidade: os documentos de arquivo são únicos no contexto de sua produção, ainda que existam cópias."], "Unicidade: único no seu contexto de produção.", "A característica da unicidade.")
Qs(AC, "Quanto à espécie, documento é a unidade de registro de informações. A 'espécie documental' refere-se:",
   "à configuração que assume o documento de acordo com a disposição e a natureza das informações nele contidas (ex.: ofício, ata, certidão)", ["ao suporte físico (papel, fita)", "ao assunto do documento", "à data de produção", "ao local de guarda"],
   ["Espécie documental: ata, ofício, certidão, relatório, etc. O tipo documental é a espécie acrescida da atividade que ela representa (ex.: ofício de requisição)."], "Espécie: ofício, ata, certidão...; tipo: espécie + atividade.", "O conceito de espécie documental.")
Qs(AC, "Quanto ao gênero, os documentos podem ser:",
   "textuais, iconográficos, cartográficos, sonoros, audiovisuais e informáticos, entre outros", ["originais, cópias e duplicatas", "públicos, privados e mistos", "correntes, intermediários e permanentes", "alfabéticos, numéricos e geográficos"],
   ["Gênero documental: forma de apresentação da informação (textual, iconográfico, cartográfico, sonoro, audiovisual, informático)."], "Gênero: textual, iconográfico, cartográfico, sonoro, audiovisual, informático.", "O gênero documental.")
Qs(AG, "Em um método de arquivamento alfabético, o documento de 'Maria da Silva Santos' é arquivado, em regra, pelo:",
   "último sobrenome (Santos), seguido do prenome", ["prenome (Maria)", "primeiro sobrenome (Silva)", "ano de produção", "número do protocolo"],
   ["No método alfabético por nome de pessoa, em regra se inverte o nome: sobrenome final, depois prenome (Santos, Maria da Silva)."], "Alfabético: sobrenome primeiro.", "A ordenação alfabética.")
Qs(AG, "O método de arquivamento em que os documentos são ordenados pelos números de registro, por exemplo, números de processo, é o:",
   "numérico", ["alfabético", "geográfico", "ideográfico", "cronológico apenas"],
   ["Método numérico: ordenação por números (simples, cronológico ou dígito-terminal)."], "Numérico: por números (processos, protocolos).", "O método de arquivamento numérico.")
Qs(AG, "O protocolo, no ambiente arquivístico, é o setor responsável por:",
   "receber, registrar, classificar, distribuir e controlar a tramitação dos documentos", ["eliminar documentos sem autorização", "descrever documentos permanentes", "microfilmar todo o acervo", "encadernar documentos"],
   ["O protocolo registra, classifica, distribui e controla a tramitação dos documentos recebidos e expedidos."], "Protocolo: registro, distribuição e controle de tramitação.", "A função do protocolo.")
Qs(AD, "A NOBRADE (Norma Brasileira de Descrição Arquivística) é aplicada à:",
   "descrição de documentos de arquivo, em diferentes níveis (fundo, série, dossiê, item)", ["classificação de livros em bibliotecas", "digitalização de acervos", "microfilmagem", "gestão de projetos"],
   ["A NOBRADE, baseada na ISAD(G), padroniza a descrição arquivística nos níveis de fundo, série, dossiê e item."], "NOBRADE: descrição arquivística (ISAD(G)).", "A finalidade da NOBRADE.")
Qs(AD, "O SIGAD (Sistema Informatizado de Gestão Arquivística de Documentos) é:",
   "um sistema que aplica os procedimentos da gestão arquivística, inclusive em documentos digitais, mantendo a autenticidade e a ordem", ["apenas um aplicativo de edição de texto", "um sistema de vigilância", "uma rede social interna", "um repositório de imagens sem controle"],
   ["O SIGAD incorpora classificação, tramitação, temporalidade e destinação na gestão de documentos arquivísticos, especialmente os digitais."], "SIGAD: gestão arquivística informatizada.", "O conceito de SIGAD.")
Qs(AA, "Em documentos arquivísticos digitais, a autenticidade é garantida, entre outros meios, por:",
   "metadados, controle de acesso, trilhas de auditoria e assinatura digital", ["impressão e destruição do original", "alteração livre do conteúdo", "armazenamento sem controle de acesso", "uso exclusivo de senha compartilhada"],
   ["A autenticidade e a integridade do documento digital dependem de metadados, trilhas de auditoria, controle de acesso e assinatura digital/certificação."], "Autenticidade digital: metadados, auditoria e assinatura digital.", "Como garantir a autenticidade.")
Qs(AA, "Os metadados em um sistema de gestão de documentos digitais são:",
   "dados que descrevem o documento e seu contexto de produção, uso e gestão (autor, data, classificação, tramitação)", ["o conteúdo principal do documento", "cópias de segurança", "vírus de computador", "arquivos temporários"],
   ["Metadados são 'dados sobre dados': identificam, descrevem e contextualizam o documento e permitem sua gestão."], "Metadados: dados que descrevem o documento e seu contexto.", "O conceito de metadados.")
Qs(AA, "O e-ARQ Brasil é:",
   "um modelo de requisitos para sistemas informatizados de gestão arquivística de documentos, elaborado pelo CONARQ", ["um software de edição de imagens", "um programa de leilão de documentos", "um tipo de papel de arquivo", "um protocolo de e-mail"],
   ["O e-ARQ Brasil, do CONARQ, estabelece requisitos para os sistemas de gestão arquivística de documentos (SIGAD)."], "e-ARQ Brasil: requisitos para SIGAD (CONARQ).", "O que é o e-ARQ Brasil.")
Qs(AP, "A temperatura e a umidade relativa adequadas, associadas à boa ventilação e à limpeza, fazem parte:",
   "da conservação preventiva do acervo", ["da eliminação de documentos", "da classificação por assunto", "da descrição arquivística", "do protocolo"],
   ["Controlar temperatura, umidade, luz, poluentes e pragas é conservação preventiva, para retardar a deterioração do suporte."], "Conservação preventiva: controle de temperatura, umidade, luz e pragas.", "A medida de conservação.")
Qs(AP, "A restauração de documentos difere da conservação porque a restauração:",
   "intervém diretamente no documento danificado para recuperar, na medida do possível, suas características originais", ["apenas controla o ambiente do depósito", "elimina documentos de pouco valor", "classifica os documentos por assunto", "digitaliza o acervo sem tocar no original"],
   ["Conservação é preventiva (ambiente, manuseio, acondicionamento). Restauração é intervenção direta no suporte danificado."], "Conservação previne; restauração intervém no documento.", "A diferença entre conservação e restauração.")
Qs(AP, "A microfilmagem de documentos tem, entre seus objetivos:",
   "reduzir o espaço de armazenamento e preservar a informação de documentos de grande uso ou valor", ["eliminar a necessidade de qualquer controle", "substituir a avaliação documental", "descartar originais permanentes sem autorização", "aumentar o espaço físico necessário"],
   ["A microfilmagem preserva e reduz volume; a eliminação do original depende da legislação e da avaliação, e documentos permanentes não podem ser eliminados sem autorização."], "Microfilmagem: preserva e economiza espaço.", "O objetivo da microfilmagem.")
Qs(AI, "O acesso a documentos públicos classificados como sigilosos, segundo a Lei 12.527/2011 (art. 25, § 1º), fica restrito:",
   "a pessoas que tenham necessidade de conhecê-los e que sejam devidamente credenciadas", ["a qualquer cidadão que solicite", "somente a jornalistas", "apenas ao Poder Judiciário", "somente a servidores aposentados"],
   ["Art. 25, § 1º: o acesso, a divulgação e o tratamento de informação classificada como sigilosa ficarão restritos a pessoas que tenham necessidade de conhecê-la e que sejam devidamente credenciadas na forma do regulamento."], "Informação sigilosa: necessidade de conhecer + credenciamento.", "O acesso à informação sigilosa.")

# ======================= NOÇÕES DE ADMINISTRAÇÃO
F, P, O, D, C, Ql = "adm_funcoes", "adm_plan", "adm_org", "adm_dir", "adm_ctrl", "adm_qual"
Qs(F, "O processo administrativo clássico é composto das funções de:",
   "planejar, organizar, dirigir e controlar", ["comprar, vender, estocar e distribuir", "produzir, embalar, transportar e entregar", "contratar, demitir, treinar e promover", "analisar, projetar, programar e testar"],
   ["As funções administrativas (PODC) são planejamento, organização, direção e controle."], "PODC: planejar, organizar, dirigir, controlar.", "As funções administrativas.")
Qs(F, "Segundo Henri Fayol, as funções do administrador são:",
   "prever, organizar, comandar, coordenar e controlar", ["produzir, vender, comprar e contratar", "planejar, vender e comprar", "observar, medir e analisar", "liderar, motivar e premiar"],
   ["Fayol (Teoria Clássica) propôs prever, organizar, comandar, coordenar e controlar; hoje sintetizadas em planejar, organizar, dirigir e controlar."], "Fayol: prever, organizar, comandar, coordenar e controlar.", "As funções de Fayol.")
Qs(F, "Frederick W. Taylor, pai da Administração Científica, enfatizou:",
   "a racionalização do trabalho, com estudo de tempos e movimentos e a divisão de tarefas, para aumentar a eficiência", ["a burocracia impessoal", "as relações humanas e os grupos informais", "a hierarquia das necessidades", "a motivação por fatores higiênicos"],
   ["Taylor propôs estudos de tempos e movimentos, padronização, seleção e treinamento do operário e remuneração por produção."], "Taylor: tempos e movimentos; eficiência na tarefa.", "A ênfase de Taylor.")
Qs(F, "Max Weber é associado ao modelo burocrático, cujas características incluem:",
   "formalismo, impessoalidade, hierarquia, divisão do trabalho e profissionalismo", ["informalidade, pessoalidade e improviso", "ênfase nas relações humanas e na motivação", "ausência de normas escritas", "centralidade exclusiva do cliente"],
   ["A burocracia weberiana: normas escritas, impessoalidade, hierarquia de autoridade, divisão racional do trabalho, mérito e profissionalização."], "Burocracia: formalismo, impessoalidade, hierarquia, mérito.", "As características da burocracia.")
Qs(F, "A Escola de Relações Humanas, derivada dos estudos de Elton Mayo em Hawthorne, concluiu que:",
   "fatores sociais e psicológicos, como o grupo e a atenção dada aos trabalhadores, influenciam a produtividade", ["só o salário determina a produtividade", "a produtividade depende apenas do método de trabalho", "o grupo informal é prejudicial e deve ser eliminado", "as pessoas devem ser tratadas como máquinas"],
   ["Os estudos de Hawthorne mostraram a influência do grupo social, da atenção da chefia e da satisfação sobre o rendimento."], "Hawthorne/Mayo: o fator humano e o grupo influenciam a produtividade.", "A conclusão dos estudos de Hawthorne.")
Qs(F, "Eficiência, eficácia e efetividade, em Administração, são distintas: a eficácia refere-se:",
   "ao alcance dos resultados e objetivos esperados", ["ao uso econômico dos recursos, apenas", "ao impacto de longo prazo na sociedade, apenas", "ao cumprimento de normas escritas", "à rapidez do atendimento"],
   ["Eficiência: fazer bem as coisas (uso adequado dos recursos). Eficácia: alcançar os objetivos. Efetividade: impacto e resultados duradouros na sociedade."], "Eficiência = meios; eficácia = resultados; efetividade = impacto.", "A noção de eficácia.")
Qs(F, "Os modelos de administração pública no Brasil, em ordem histórica, são:",
   "patrimonialista, burocrático e gerencial", ["gerencial, burocrático e patrimonialista", "burocrático, gerencial e patrimonialista", "gerencial, patrimonialista e burocrático", "patrimonialista, gerencial e burocrático"],
   ["Patrimonialista (confusão entre público e privado), burocrático (anos 1930, DASP) e gerencial (reforma de 1995, foco em resultados e eficiência)."], "Patrimonialista → burocrático → gerencial.", "A sequência dos modelos.")
Qs(P, "O planejamento estratégico se caracteriza por ser:",
   "de longo prazo, amplo e definido pela alta direção, voltado à organização como um todo", ["de curto prazo e voltado a tarefas específicas", "restrito a cada departamento e de médio prazo", "operacional e feito pelos executores", "sem objetivos definidos"],
   ["Estratégico: longo prazo, alta direção, organização inteira. Tático: médio prazo, por departamentos. Operacional: curto prazo, tarefas e rotinas."], "Estratégico: longo prazo/alta direção; tático: departamentos; operacional: tarefas.", "As características do planejamento estratégico.")
Qs(P, "A análise SWOT (FOFA) avalia:",
   "forças e fraquezas (ambiente interno) e oportunidades e ameaças (ambiente externo)", ["apenas forças e fraquezas", "custos e receitas", "clientes e fornecedores", "qualidade e quantidade"],
   ["SWOT: Strengths (forças), Weaknesses (fraquezas), Opportunities (oportunidades), Threats (ameaças). Forças e fraquezas são internas; oportunidades e ameaças, externas."], "SWOT: forças/fraquezas (interno); oportunidades/ameaças (externo).", "A análise SWOT.")
Qs(P, "A missão de uma organização expressa:",
   "a razão de ser da organização, o que ela faz e para quem", ["onde a organização pretende chegar no futuro", "os princípios éticos de conduta apenas", "os resultados financeiros do ano", "a lista de fornecedores"],
   ["Missão: propósito e razão de existir; visão: o futuro desejado; valores: princípios que orientam a conduta."], "Missão = razão de ser; visão = futuro desejado; valores = princípios.", "O conceito de missão.")
Qs(P, "A visão de uma organização representa:",
   "a situação futura desejada, aonde se pretende chegar", ["a razão de existir no presente", "o conjunto de normas internas", "o resultado do último balanço", "o organograma"],
   ["Visão é a imagem do futuro desejado, que orienta o planejamento."], "Visão = futuro desejado.", "O conceito de visão.")
Qs(P, "A ferramenta 5W2H é usada para:",
   "planejar ações respondendo o que, por que, onde, quando, quem, como e quanto custa", ["analisar o ambiente em quatro quadrantes", "medir a satisfação do cliente", "classificar documentos", "avaliar o clima organizacional"],
   ["5W2H: What, Why, Where, When, Who, How e How much."], "5W2H: o quê, por quê, onde, quando, quem, como, quanto.", "A finalidade do 5W2H.")
Qs(O, "A amplitude de controle (ou de comando) refere-se:",
   "ao número de subordinados que um chefe consegue supervisionar efetivamente", ["à extensão territorial da organização", "ao número de níveis hierárquicos", "à quantidade de clientes", "ao tempo de serviço do chefe"],
   ["Amplitude de controle: quantos subordinados se reportam diretamente a um gestor. Estruturas achatadas têm maior amplitude e menos níveis."], "Amplitude de controle: subordinados por chefe.", "O conceito de amplitude de controle.")
Qs(O, "Em uma estrutura organizacional com poucos níveis hierárquicos e grande amplitude de controle, diz-se que ela é:",
   "achatada (horizontal)", ["alta (vertical)", "matricial por natureza", "informal", "burocrática obrigatoriamente"],
   ["Poucos níveis e muitos subordinados por chefe: estrutura achatada. Muitos níveis e amplitude pequena: estrutura alta."], "Achatada: poucos níveis; alta: muitos níveis.", "O formato da estrutura.")
Qs(O, "O organograma é:",
   "a representação gráfica da estrutura formal da organização, mostrando órgãos, níveis hierárquicos e relações de subordinação", ["o cronograma de atividades", "o registro das despesas", "o plano de carreira", "o manual de qualidade"],
   ["O organograma mostra a estrutura formal: divisão, hierarquia, canais de comunicação e subordinação."], "Organograma: estrutura formal e hierarquia.", "A função do organograma.")
Qs(O, "A departamentalização funcional agrupa as atividades por:",
   "funções semelhantes, como finanças, produção e recursos humanos", ["regiões geográficas", "produtos ou serviços", "clientes", "projetos temporários"],
   ["Funcional: por funções (finanças, RH). Por produto, por região, por cliente e por projeto são outros critérios."], "Funcional: por funções; produto, região, cliente, projeto.", "A departamentalização funcional.")
Qs(O, "A centralização, em uma organização, significa que:",
   "as decisões estão concentradas no topo da hierarquia", ["as decisões são tomadas em todos os níveis", "não há hierarquia", "as decisões são sempre coletivas", "todas as tarefas são terceirizadas"],
   ["Centralização: poder decisório concentrado na alta direção. Descentralização: delegação de decisões a níveis inferiores."], "Centralização: decisões no topo; descentralização: delegação.", "O conceito de centralização.")
Qs(O, "O princípio da unidade de comando, defendido por Fayol, afirma que:",
   "cada subordinado deve receber ordens de um único chefe", ["cada chefe deve ter um único subordinado", "as ordens podem vir de qualquer superior", "não deve haver chefia", "o comando é sempre coletivo"],
   ["Unidade de comando: um empregado recebe ordens de apenas um superior, evitando conflitos e ambiguidades."], "Unidade de comando: um único chefe por subordinado.", "O princípio da unidade de comando.")
Qs(D, "Segundo a pirâmide de Maslow, a ordem das necessidades, da base ao topo, é:",
   "fisiológicas, segurança, sociais, estima e autorrealização", ["estima, sociais, segurança, fisiológicas e autorrealização", "sociais, fisiológicas, estima, segurança e autorrealização", "autorrealização, estima, sociais, segurança e fisiológicas", "segurança, fisiológicas, estima, sociais e autorrealização"],
   ["Maslow: fisiológicas → segurança → sociais → estima → autorrealização."], "Maslow: fisiológicas, segurança, sociais, estima, autorrealização.", "A hierarquia das necessidades.")
Qs(D, "Na Teoria dos Dois Fatores, de Herzberg, os fatores higiênicos:",
   "evitam a insatisfação, mas não motivam por si mesmos (ex.: salário, condições de trabalho)", ["motivam de forma duradoura", "são os fatores ligados ao conteúdo do cargo", "são irrelevantes", "referem-se à autorrealização"],
   ["Higiênicos: extrínsecos (salário, supervisão, condições). Motivacionais: intrínsecos (reconhecimento, responsabilidade, realização)."], "Higiênicos evitam insatisfação; motivacionais motivam.", "Os fatores higiênicos.")
Qs(D, "Na Teoria X e Teoria Y, de McGregor, a Teoria Y pressupõe que:",
   "o trabalho pode ser fonte de satisfação e as pessoas, sob condições adequadas, buscam responsabilidade e autocontrole", ["as pessoas são preguiçosas e precisam ser controladas", "a motivação decorre só de punição", "as pessoas evitam responsabilidade", "o controle rígido é indispensável"],
   ["Teoria X: pessoas evitam o trabalho e exigem controle. Teoria Y: pessoas se autodirigem e buscam responsabilidade."], "Teoria X: controle; Teoria Y: autocontrole e responsabilidade.", "A Teoria Y.")
Qs(D, "No estilo de liderança autocrático, o líder:",
   "centraliza as decisões e dá ordens aos subordinados", ["compartilha as decisões com o grupo", "deixa o grupo totalmente livre", "evita decidir", "delega todo o poder"],
   ["Autocrático: decisões centralizadas. Democrático: participação do grupo. Liberal (laissez-faire): liberdade total do grupo."], "Autocrático: centraliza; democrático: participação; liberal: liberdade.", "O estilo autocrático.")
Qs(D, "Em uma comunicação organizacional, o 'ruído' é:",
   "qualquer interferência que distorce ou dificulta a transmissão da mensagem", ["o canal formal", "o emissor da mensagem", "o feedback obrigatório", "a resposta do receptor"],
   ["Ruído é toda interferência no processo de comunicação (emissor → mensagem → canal → receptor), física ou semântica."], "Ruído: interferência na comunicação.", "O conceito de ruído.")
Qs(C, "O controle preventivo, em Administração, é aquele que:",
   "atua antes da ocorrência do problema, para evitá-lo", ["atua depois de o problema ocorrer", "atua apenas na fase final", "ocorre sem planejamento", "é exercido apenas pelo cliente"],
   ["Preventivo (feedforward): antes; concomitante: durante; corretivo (feedback): depois da execução."], "Preventivo: antes; concomitante: durante; corretivo: depois.", "O controle preventivo.")
Qs(C, "O ciclo PDCA, utilizado no controle e na melhoria contínua, é formado pelas etapas:",
   "planejar, executar, verificar e agir", ["produzir, distribuir, comprar e armazenar", "prever, definir, comandar e analisar", "planejar, decidir, comunicar e avaliar", "projetar, desenvolver, concluir e arquivar"],
   ["PDCA: Plan (planejar), Do (executar), Check (verificar), Act (agir corretivamente)."], "PDCA: planejar, executar, verificar, agir.", "As etapas do PDCA.")
Qs(C, "Um indicador de desempenho, em um sistema de controle, serve para:",
   "medir o grau de alcance de metas e objetivos, permitindo comparar o resultado com o padrão esperado", ["substituir o planejamento", "definir a missão da organização", "contratar pessoas", "eliminar a necessidade de metas"],
   ["Indicadores medem desempenho em relação a metas; o controle compara o realizado com o planejado e corrige desvios."], "Indicador: mede desempenho versus meta.", "A função do indicador.")
Qs(C, "O Balanced Scorecard (BSC) avalia o desempenho organizacional sob quatro perspectivas:",
   "financeira, clientes, processos internos e aprendizado e crescimento", ["produção, vendas, compras e estoques", "planejamento, organização, direção e controle", "forças, fraquezas, oportunidades e ameaças", "missão, visão, valores e metas"],
   ["O BSC, de Kaplan e Norton, traduz a estratégia em indicadores nas perspectivas financeira, clientes, processos internos e aprendizado e crescimento."], "BSC: financeira, clientes, processos internos, aprendizado e crescimento.", "As perspectivas do BSC.")
Qs(Ql, "No ciclo PDCA, a etapa 'Check' (verificar) consiste em:",
   "comparar os resultados obtidos com os planejados, para identificar desvios", ["definir os objetivos", "executar as ações", "padronizar sem avaliar", "demitir os responsáveis"],
   ["Check: monitorar e comparar o realizado com o planejado; Act: corrigir ou padronizar."], "Check: comparar resultado com plano.", "A etapa Check.")
Qs(Ql, "A Gestão pela Qualidade Total (TQM) tem, entre seus princípios:",
   "foco no cliente, melhoria contínua, trabalho em equipe e decisões baseadas em fatos", ["foco exclusivo na redução de pessoal", "controle apenas ao final do processo", "decisão baseada em opinião", "ausência de padrões"],
   ["A qualidade total prioriza o cliente, a melhoria contínua, o envolvimento de todos e decisões baseadas em dados."], "Qualidade total: cliente, melhoria contínua, equipe, fatos.", "Os princípios da qualidade total.")
Qs(Ql, "O Diagrama de Ishikawa (espinha de peixe) é usado para:",
   "identificar e organizar as possíveis causas de um problema", ["medir a satisfação do cliente", "calcular custos", "programar entregas", "elaborar o orçamento"],
   ["O diagrama de causa e efeito (Ishikawa) organiza causas de um problema em categorias (método, máquina, mão de obra, material, meio ambiente, medição)."], "Ishikawa: causas de um problema (espinha de peixe).", "A finalidade do diagrama.")
Qs(Ql, "A gestão por resultados na administração pública enfatiza:",
   "o alcance de metas e resultados mensuráveis em benefício do cidadão, com foco na eficiência e na transparência", ["o cumprimento de normas sem considerar resultados", "a hierarquia rígida como fim", "a pessoalização do poder", "o controle exclusivamente formal"],
   ["O modelo gerencial valoriza resultados, metas, indicadores, eficiência e responsabilização, sem abandonar a legalidade."], "Gestão por resultados: metas, indicadores, eficiência.", "O foco da gestão por resultados.")
Qs(Ql, "O programa 5S, de origem japonesa, tem como objetivo:",
   "organizar o ambiente de trabalho por meio de utilização, ordenação, limpeza, padronização e disciplina", ["demitir pessoas", "aumentar apenas os custos", "eliminar a qualidade", "terceirizar atividades"],
   ["Os 5S (Seiri, Seiton, Seiso, Seiketsu, Shitsuke): senso de utilização, ordenação, limpeza, padronização (saúde) e autodisciplina."], "5S: utilização, ordenação, limpeza, padronização, disciplina.", "A finalidade do 5S.")
salvar()
