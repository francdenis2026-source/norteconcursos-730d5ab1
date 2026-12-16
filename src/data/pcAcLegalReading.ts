export type ReadingPoint = {
  article: string;
  title: string;
  explanation: string;
  example: string;
  caution: string;
};

export type ReadingLaw = {
  id: string;
  group: "institucional" | "constitucional" | "administrativo" | "penal";
  name: string;
  short: string;
  source: string;
  scope: string;
  points: ReadingPoint[];
  update?: { label: string; url: string };
  course?: string;
  exam?: { label: string; url: string; note: string };
};

export const PCAC_LEGAL_READING: ReadingLaw[] = [
  {
    id: "lonpc", group: "institucional", short: "Lei 14.735/2023",
    name: "Lei Orgânica Nacional das Polícias Civis",
    source: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14735.htm",
    scope: "Edital de Oficial Investigador · Legislação Institucional",
    exam: {
      label: "IDECAN · PC-SC · Agente, 2026",
      url: "https://arquivos.qconcursos.com/prova/arquivo_prova/148842/idecan-2026-pc-sc-agente-de-policia-civil-prova.pdf",
      note: "O acervo identifica questão sobre a natureza da instituição e suas funções, com referência aos arts. 1º e 6º."
    },
    points: [
      { article: "Arts. 1º e 6º", title: "Natureza e competências", explanation: "A lei estabelece normas gerais para as polícias civis. A polícia judiciária civil e a apuração de infrações penais observam a ressalva da competência da União e das infrações militares.", example: "Ao identificar o órgão competente para apurar uma infração, verifique se existe competência federal ou natureza militar.", caution: "A ressalva de competência muda a resposta. Confira também o âmbito de aplicação da lei." },
      { article: "Art. 19", title: "Cargos da Polícia Civil", explanation: "A lei prevê delegado, oficial investigador e perito oficial criminal quando o órgão central de perícia integrar a Polícia Civil.", example: "Uma alternativa que inclua o perito sem mencionar a condição legal exige atenção ao inciso III.", caution: "Observe a condição de integração da perícia à estrutura da Polícia Civil." },
      { article: "Art. 20, §§ 1º, 3º e 5º", title: "Ingresso e escolaridade", explanation: "Para oficial investigador, a lei nacional exige graduação reconhecida pelo MEC em qualquer área. O requisito de bacharelado em Direito e atividade jurídica ou policial pertence ao cargo de delegado.", example: "Uma pessoa graduada em Administração pode atender à exigência nacional de escolaridade para investigador, desde que cumpra os demais requisitos.", caution: "Separe a escolaridade do investigador dos requisitos específicos do delegado." },
      { article: "Arts. 26, 27 e 29", title: "Atribuições e limites", explanation: "O delegado preside o inquérito. O oficial investigador exerce suas atribuições sob determinação ou coordenação do delegado, com atuação técnica e científica dentro dos limites legais.", example: "O investigador organiza peças de uma apuração e as encaminha ao delegado para apreciação.", caution: "A coordenação do delegado e a atuação técnica do investigador são elementos distintos." }
    ]
  },
  {
    id: "lc129", group: "institucional", short: "LC 129/2004",
    name: "Lei Orgânica da Polícia Civil do Acre",
    source: "https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/6614",
    scope: "Edital de Oficial Investigador · Legislação Institucional",
    update: { label: "Consultar alterações da LC 526/2026", url: "https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/9836" },
    points: [
      { article: "Arts. 1º a 4º", title: "Instituição e funções", explanation: "A lei estadual organiza a Polícia Civil do Acre e descreve suas funções institucionais. Compare a organização estadual com as normas gerais da lei nacional.", example: "Uma questão pode perguntar qual norma organiza a instituição no Acre. Identifique a lei estadual e sua relação com a lei nacional.", caution: "Confira a redação com as alterações posteriores antes de memorizar a estrutura." },
      { article: "Arts. 64 a 67 · LC 526/2026", title: "Ingresso na carreira", explanation: "A alteração de 2026 atualizou as regras de ingresso, concurso e requisitos. O ingresso ocorre na classe inicial após aprovação em concurso, conforme o regime estatutário.", example: "Ao estudar a escolaridade do investigador, consulte o art. 67, § 3º, na redação dada em 2026.", caution: "O texto antigo pode apresentar cargos e exigências já modificados. Leia também a LC 526/2026." },
      { article: "Arts. 100 a 102", title: "Deveres e transgressões", explanation: "O art. 100 reúne deveres funcionais. Os artigos seguintes classificam transgressões disciplinares em grupos, com condutas específicas.", example: "Ser pontual é um dever. Faltar a plantão nas condições previstas no art. 102, XI, pode configurar transgressão do segundo grupo.", caution: "Leia as exceções e os elementos de cada inciso antes de classificar a conduta." }
    ]
  },
  {
    id: "pccr", group: "institucional", short: "Lei 2.250/2009",
    name: "Plano de Cargos, Carreiras e Remuneração da PC-AC",
    source: "https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/5556",
    scope: "Edital de Oficial Investigador · Legislação Institucional",
    points: [
      { article: "Arts. 1º e 2º", title: "Finalidade do PCCR", explanation: "O plano organiza cargos, carreiras e remuneração dos servidores da Polícia Civil estadual. A organização do plano se relaciona com a lei orgânica.", example: "Uma pergunta sobre a estrutura remuneratória remete ao PCCR e aos seus anexos.", caution: "Diferencie a organização institucional da estrutura de carreira." },
      { article: "Arts. 20 e 21", title: "Vencimentos e referências", explanation: "A lei relaciona vencimentos ao cargo, classe e referência, acrescidos das vantagens cabíveis. A fixação considera responsabilidade, complexidade e requisitos.", example: "Dois servidores podem ocupar o mesmo cargo e estar em referências diferentes.", caution: "Confira os anexos e alterações antes de usar valores de tabelas antigas." },
      { article: "Art. 22", title: "Vantagens previstas no plano", explanation: "O dispositivo enumera vantagens e suas condições são tratadas na própria legislação. A aplicação depende do cargo e das alterações específicas.", example: "Uma vantagem prevista para determinado grupo pode ter regras próprias de elegibilidade.", caution: "Evite presumir que toda vantagem se aplica indistintamente a todos os cargos." }
    ]
  },
  {
    id: "estatuto", group: "institucional", short: "LC 39/1993",
    name: "Estatuto dos Servidores Públicos Civis do Acre",
    source: "https://legis.ac.gov.br/detalhar/110",
    scope: "Edital de Oficial Investigador · direitos, deveres e regime disciplinar",
    points: [
      { article: "Arts. 1º e 2º", title: "Regime jurídico estadual", explanation: "O estatuto disciplina o vínculo dos servidores civis estaduais abrangidos pela lei. A legislação específica da Polícia Civil também deve ser consultada.", example: "Para resolver uma questão sobre direitos funcionais, identifique se ela trata da regra geral ou da regra específica policial.", caution: "Leia a norma especial quando a situação envolver a carreira policial." },
      { article: "Título dos direitos e vantagens", title: "Direitos funcionais", explanation: "O estatuto reúne regras sobre direitos e vantagens, incluindo férias e afastamentos. Os requisitos variam conforme o benefício.", example: "Uma questão sobre férias pode trocar a duração prevista por um prazo de licença.", caution: "Confira o dispositivo atualizado e as condições de concessão." },
      { article: "Arts. 166 e seguintes", title: "Deveres e disciplina", explanation: "A leitura do regime disciplinar envolve deveres, proibições, responsabilidade e penalidades. A apuração deve observar as garantias do processo administrativo.", example: "Uma infração funcional exige examinar a conduta e o procedimento aplicável antes de definir uma penalidade.", caution: "Distinga dever, proibição e sanção e consulte a disciplina específica da PC-AC." }
    ]
  },
  {
    id: "cf", group: "constitucional", short: "Constituição Federal",
    name: "Constituição Federal de 1988",
    source: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm",
    scope: "Edital · Noções de Direito Constitucional", course: "direito-constitucional-cf",
    points: [
      { article: "Art. 5º", title: "Direitos e garantias", explanation: "O artigo reúne garantias individuais e coletivas, incluindo devido processo e remédios constitucionais.", example: "O habeas corpus protege a liberdade de locomoção diante de ilegalidade ou abuso de poder.", caution: "Compare os requisitos de habeas corpus, mandado de segurança e habeas data." },
      { article: "Arts. 37 a 41", title: "Administração e servidores", explanation: "Os dispositivos tratam de princípios da administração, ingresso, regime e estabilidade dos servidores.", example: "Uma nomeação para cargo efetivo exige observar a regra constitucional do concurso público.", caution: "Diferencie cargo efetivo e cargo em comissão." },
      { article: "Art. 144", title: "Segurança pública", explanation: "A Constituição distribui funções entre os órgãos de segurança pública e disciplina competências das polícias civis.", example: "Compare a função de polícia judiciária civil com as atribuições das demais instituições.", caution: "Leia o texto constitucional atualizado, inclusive as emendas recentes." }
    ]
  },
  {
    id: "ceac", group: "constitucional", short: "Constituição do Acre",
    name: "Constituição do Estado do Acre",
    source: "https://legis.ac.gov.br/detalhar_constituicao",
    scope: "Edital · segurança pública e Polícia Civil",
    points: [
      { article: "Seção de segurança pública", title: "Organização estadual", explanation: "A Constituição estadual complementa a organização da segurança pública no Acre dentro dos limites da Constituição Federal.", example: "Ao comparar os dois textos, identifique qual disposição trata da estrutura estadual.", caution: "A numeração e a redação podem mudar com emendas estaduais. Consulte o portal oficial." },
      { article: "Disposições sobre a Polícia Civil", title: "Relação com a lei orgânica", explanation: "A Constituição fornece a base estadual e a LC 129/2004 detalha a organização e o estatuto policial.", example: "Uma questão sobre o detalhamento da carreira exige consultar também a lei orgânica.", caution: "Não confunda disposições constitucionais com regras específicas do PCCR." }
    ]
  },
  {
    id: "lia", group: "administrativo", short: "Lei 8.429/1992",
    name: "Lei de Improbidade Administrativa",
    source: "https://www.planalto.gov.br/ccivil_03/leis/l8429compilada.htm",
    scope: "Edital · Noções de Direito Administrativo",
    update: { label: "Reforma da Lei 14.230/2021", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14230.htm" },
    points: [
      { article: "Art. 1º, §§ 1º e 2º", title: "Dolo na improbidade", explanation: "A lei exige conduta dolosa tipificada. A simples voluntariedade do agente não basta para caracterizar o dolo definido na lei.", example: "Um erro administrativo isolado não demonstra por si só a vontade de alcançar um resultado ilícito tipificado.", caution: "A redação anterior à reforma de 2021 não representa a regra atual." },
      { article: "Arts. 9º a 11", title: "Categorias de atos", explanation: "Os artigos tratam de enriquecimento ilícito, lesão ao erário e atos contra princípios da administração, com requisitos próprios.", example: "Uma vantagem patrimonial indevida deve ser analisada à luz dos elementos do art. 9º.", caution: "Identifique os elementos do tipo e a exigência de dolo." },
      { article: "Art. 12", title: "Sanções", explanation: "As sanções variam conforme a categoria e a gravidade do ato. A aplicação depende dos critérios legais.", example: "Uma questão pode apresentar uma sanção correspondente a outra categoria de ato.", caution: "Consulte o inciso correspondente e as condições legais." }
    ]
  },
  {
    id: "cp", group: "penal", short: "Código Penal",
    exam: { label: "IDECAN · PC-SC · Escrivão, 2026", url: "https://dsoconcursos.com.br/wp-content/uploads/2026/03/prova-escrivao.pdf", note: "O acervo registra cobrança relacionada à falsa identidade e ao direito de não se autoincriminar." },
    name: "Código Penal", source: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm",
    scope: "Edital · Noções de Direito Penal e Processual Penal", course: "codigo-penal",
    points: [
      { article: "Arts. 1º e 2º", title: "Lei penal no tempo", explanation: "A legalidade exige lei anterior que defina o crime e a pena. A lei posterior mais favorável pode alcançar fatos anteriores.", example: "Se uma lei deixa de considerar um fato criminoso, cessa a execução e os efeitos penais da condenação.", caution: "Diferencie a lei posterior mais benéfica da lei mais gravosa." },
      { article: "Arts. 14 a 18", title: "Consumação, tentativa e elemento subjetivo", explanation: "A tentativa pressupõe início da execução e não consumação por circunstâncias alheias à vontade do agente. Dolo e culpa têm definições próprias.", example: "A execução iniciada pode ser interrompida por causa externa antes da consumação.", caution: "Compare a tentativa com a desistência voluntária do art. 15." },
      { article: "Art. 25", title: "Retratação da representação", explanation: "A representação torna-se irretratável depois de oferecida a denúncia. Leis especiais podem estabelecer regras próprias.", example: "Em uma questão sobre a regra geral, compare o oferecimento da denúncia com seu recebimento.", caution: "Observe o marco temporal e a eventual existência de lei especial." },
      { article: "Arts. 155 e 157", title: "Crimes patrimoniais", explanation: "O furto envolve subtração de coisa alheia móvel. O roubo inclui violência ou grave ameaça, ou redução da resistência da vítima nas condições legais.", example: "A retirada de um objeto sem violência ou grave ameaça pode se enquadrar como furto, conforme os demais elementos.", caution: "A classificação depende dos elementos do caso e das qualificadoras aplicáveis." },
      { article: "Art. 307", title: "Falsa identidade", explanation: "O tipo trata de atribuir a si ou a terceiro falsa identidade para obter vantagem ou causar dano, quando o fato não constitui elemento de crime mais grave.", example: "Na análise de uma declaração de identidade falsa, identifique a finalidade exigida pelo tipo.", caution: "O direito ao silêncio e os elementos do tipo devem ser examinados separadamente." },
      { article: "Arts. 312 a 327", title: "Crimes de funcionário público", explanation: "O capítulo reúne crimes funcionais, como peculato e concussão. O art. 327 define funcionário público para efeitos penais.", example: "A apropriação de bem sob posse em razão do cargo pode ser analisada como peculato.", caution: "Compare exigir vantagem indevida e solicitar ou receber vantagem indevida." }
    ]
  },
  {
    id: "cpp", group: "penal", short: "Código de Processo Penal",
    exam: { label: "IDECAN · PC-SC · Escrivão, 2026", url: "https://dsoconcursos.com.br/wp-content/uploads/2026/03/prova-escrivao.pdf", note: "O acervo registra questão sobre retratação da representação na ação penal pública condicionada." },
    name: "Código de Processo Penal", source: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm",
    scope: "Edital · Noções de Direito Penal e Processual Penal", course: "codigo-processo-penal",
    points: [
      { article: "Arts. 4º a 23", title: "Inquérito policial", explanation: "O CPP disciplina a apuração das infrações e de sua autoria. A autoridade policial reúne elementos informativos para a análise do caso.", example: "A autoridade policial elabora relatório ao concluir o inquérito, conforme o art. 10.", caution: "O art. 17 impede a autoridade policial de determinar o arquivamento." },
      { article: "Art. 25", title: "Retratação da representação", explanation: "A representação torna-se irretratável depois de oferecida a denúncia. Leis especiais podem estabelecer regras próprias.", example: "Em uma questão sobre a regra geral, compare o oferecimento da denúncia com seu recebimento.", caution: "Observe o marco temporal e a eventual existência de lei especial." },
      { article: "Arts. 155 e 157", title: "Valoração e prova ilícita", explanation: "O juiz forma sua convicção a partir da prova produzida em contraditório judicial, observadas as exceções legais. Provas ilícitas são inadmissíveis.", example: "Elementos informativos da investigação exigem atenção às regras de valoração do art. 155.", caution: "Observe as ressalvas para provas cautelares, não repetíveis e antecipadas." },
      { article: "Arts. 158-A a 158-F", title: "Cadeia de custódia", explanation: "A cadeia de custódia documenta a história cronológica do vestígio e permite rastrear sua posse e seu manuseio.", example: "O registro da transferência de um vestígio permite acompanhar sua procedência.", caution: "Diferencie reconhecimento, coleta, acondicionamento e recebimento." },
      { article: "Arts. 159 a 184 e 275 a 281", title: "Perícias e intérpretes", explanation: "O CPP disciplina o exame pericial e a atuação de peritos e intérpretes, com requisitos próprios.", example: "Quando a infração deixa vestígios, examine a regra do exame de corpo de delito do art. 158.", caution: "A confissão não substitui o exame exigido pelo art. 158." }
    ]
  },
  {
    id: "abuso", group: "penal", short: "Lei 13.869/2019", name: "Lei de Abuso de Autoridade",
    source: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13869compilado.htm",
    scope: "Edital · Noções de Direito Penal e Processual Penal",
    course: "abuso",
    points: [
      { article: "Art. 1º, §§ 1º e 2º", title: "Finalidade específica", explanation: "Os crimes exigem a finalidade específica prevista na lei. Divergência na interpretação da lei ou na avaliação de fatos e provas não configura abuso por si só.", example: "Uma interpretação jurídica divergente, isoladamente, exige análise dos demais elementos legais.", caution: "Identifique a finalidade específica em cada hipótese." },
      { article: "Arts. 2º e 4º", title: "Sujeito ativo e efeitos", explanation: "A lei define quem pode ser sujeito ativo e estabelece efeitos da condenação com condições próprias.", example: "Uma pessoa pode exercer função pública transitoriamente e integrar o conceito legal.", caution: "Confira a exigência de reincidência para determinados efeitos." }
    ]
  },
  {
    id: "tortura", group: "penal", short: "Lei 9.455/1997", name: "Lei dos Crimes de Tortura",
    source: "https://www.planalto.gov.br/ccivil_03/leis/l9455.htm", course: "tortura",
    scope: "Edital · Noções de Direito Penal e Processual Penal",
    points: [
      { article: "Art. 1º", title: "Modalidades legais", explanation: "O artigo descreve modalidades de tortura com elementos próprios. O estudo exige distinguir os sujeitos e a finalidade exigida em cada inciso.", example: "Ao comparar duas hipóteses, confira qual finalidade e qual vínculo com a vítima a lei exige.", caution: "A redação recebeu alterações. Consulte todos os incisos vigentes." },
      { article: "Art. 1º · parágrafos", title: "Omissão e efeitos", explanation: "A lei prevê responsabilidade por omissão em determinadas condições e efeitos específicos da condenação.", example: "Uma questão sobre omissão deve identificar o dever legal de evitar ou apurar o fato.", caution: "Leia separadamente as hipóteses e consequências de cada parágrafo." }
    ]
  },
  {
    id: "identificacao", group: "penal", short: "Lei 12.037/2009", name: "Identificação Criminal",
    source: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l12037.htm", course: "identificacao-criminal",
    scope: "Edital · Noções de Direito Penal e Processual Penal",
    update: { label: "Alteração da Lei 15.295/2025", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15295.htm" },
    points: [
      { article: "Arts. 1º a 3º", title: "Identificação civil e criminal", explanation: "A identificação criminal do civilmente identificado depende das hipóteses legais. O art. 3º enumera situações específicas.", example: "Documentos de identidade com informações conflitantes são uma das situações previstas.", caution: "Confira as alterações recentes do art. 3º." },
      { article: "Art. 5º", title: "Modalidades de identificação", explanation: "O dispositivo trata dos elementos da identificação criminal e das hipóteses legais relacionadas ao perfil genético.", example: "Leia o art. 5º em conjunto com a hipótese específica do art. 3º.", caution: "A coleta de material biológico depende das condições legais." }
    ]
  },
  {
    id: "temporaria", group: "penal", short: "Lei 7.960/1989", name: "Prisão Temporária",
    source: "https://www.planalto.gov.br/ccivil_03/leis/l7960.htm", course: "temporaria",
    scope: "Edital · prisão temporária",
    points: [
      { article: "Art. 1º", title: "Hipóteses legais", explanation: "A lei disciplina a prisão temporária para a investigação criminal. Sua aplicação exige interpretação conjunta dos requisitos legais e da jurisprudência do STF.", example: "Uma questão sobre cabimento exige conferir a hipótese legal e a fundamentação da decisão.", caution: "Consulte a interpretação do STF nas ADIs 3360 e 4109." },
      { article: "Art. 2º", title: "Decisão e prazo", explanation: "O dispositivo regula a decretação, os prazos e as condições de prorrogação da medida.", example: "Compare o prazo geral com a regra especial dos crimes hediondos.", caution: "Confira a Lei 8.072/1990 para a hipótese especial." }
    ]
  }
];

export const PCAC_READING_GROUPS = [
  { id: "institucional", label: "Legislação Institucional" },
  { id: "constitucional", label: "Constitucional" },
  { id: "administrativo", label: "Administrativo" },
  { id: "penal", label: "Penal e Processo Penal" },
] as const;
