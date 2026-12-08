/**
 * Conteúdo didático de redação para o concurso PC-AC 2026 (Oficial Investigador, IDECAN).
 * Fatos do edital: valor 40 pontos, mínimo 20, 20 a 30 linhas, aspecto formal 12 / textual 12 / técnico 16.
 * ATENÇÃO: o edital NÃO divulga os temas. Os temas abaixo são ESTIMATIVAS de treino, baseadas na carreira
 * e nas disciplinas do edital. Referências legais devem ser conferidas na fonte oficial antes da prova.
 */

export const REDACAO_EDITAL = {
  valor: 40,
  minimo: 20,
  linhasMin: 20,
  linhasMax: 30,
  criterios: [
    {
      id: "formal",
      nome: "Aspecto formal",
      pontos: 12,
      cor: "text-sky-700 dark:text-sky-300",
      avalia: "Ortografia, acentuação, pontuação, concordância, regência, crase, margem e legibilidade.",
      comoGanhar: [
        "Revise o texto na ordem: concordância, regência/crase, pontuação, ortografia.",
        "Prefira períodos curtos e médios: quanto mais longo o período, maior o risco de erro.",
        "Letra legível e sem rasuras; se errar, risque uma vez com um traço.",
        "Respeite as 20 a 30 linhas: abaixo do mínimo ou acima do máximo gera desconto.",
      ],
    },
    {
      id: "textual",
      nome: "Aspecto textual",
      pontos: 12,
      cor: "text-emerald-700 dark:text-emerald-300",
      avalia: "Coesão, coerência, progressão das ideias, paragrafação, unidade do texto e adequação à norma culta.",
      comoGanhar: [
        "Um parágrafo = uma ideia central, aberta por uma frase-tópico.",
        "Use conectivos de funções diferentes (adição, oposição, causa, conclusão) sem repetir.",
        "Retome a tese na conclusão para fechar o texto em círculo.",
        "Evite primeira pessoa, gírias, perguntas retóricas em excesso e generalizações vagas.",
      ],
    },
    {
      id: "tecnico",
      nome: "Aspecto técnico",
      pontos: 16,
      cor: "text-amber-700 dark:text-amber-300",
      avalia: "Compreensão da proposta, domínio técnico da carreira, organização dos argumentos e capacidade de resolver o problema apresentado.",
      comoGanhar: [
        "Responda exatamente ao tema proposto e a todos os comandos do enunciado.",
        "Declare a tese na introdução e sustente-a com dado, lei, princípio ou exemplo concreto.",
        "Cite a base legal certa e de forma curta (Lei, artigo, princípio).",
        "Feche com proposta completa: quem faz, o que faz, como faz e para qual fim.",
      ],
    },
  ],
  descontos: [
    "Erro de forma, de ortografia ou de gramática: desconto de 0,20 ponto por erro, até o limite do aspecto.",
    "Erro textual: desconto de 0,50 ponto por erro, até o limite do aspecto.",
    "Menos de 20 linhas: nota zero. O que passar da linha 30 é desconsiderado.",
    "Nota zero também para fuga ao tema ou à modalidade, prova em branco, escrita a lápis, letra ilegível, texto não articulado, ofensas ou qualquer identificação fora do local próprio.",
    "Citar ou reproduzir artigo de lei, por si só, não garante pontos (item 11.4.6): a lei deve sustentar o argumento.",
  ],
  aviso:
    "Fonte: edital 001/2026 PC-AC, itens 11.4.3 a 11.4.6. Confira o texto oficial.",
} as const;

export const PASSOS = [
  {
    n: 1,
    titulo: "Leia o comando e sublinhe 3 coisas",
    tempo: "2 min",
    texto:
      "A prova é uma redação sobre conhecimentos específicos da carreira: responda como Oficial Investigador, com técnica, e não como texto de atualidades. Sublinhe o tema, o verbo de comando (discorra, analise, argumente, proponha) e qualquer limitação (esfera, época, público). A maior perda de nota técnica vem de responder um tema parecido, não o pedido.",
  },
  {
    n: 2,
    titulo: "Monte o miolo em 5 linhas no rascunho",
    tempo: "4 min",
    texto:
      "Escreva: TESE (sua posição em uma frase), ARGUMENTO 1, ARGUMENTO 2, BASE LEGAL de cada um e PROPOSTA (agente + ação + meio + finalidade). Se você não consegue escrever isso, ainda não está pronto para redigir.",
  },
  {
    n: 3,
    titulo: "Escreva a introdução (4 a 6 linhas)",
    tempo: "5 min",
    texto:
      "Contexto curto + tese clara + anúncio dos dois argumentos. Não copie o enunciado e não comece com 'Desde os primórdios'.",
  },
  {
    n: 4,
    titulo: "Escreva os dois desenvolvimentos (6 a 8 linhas cada)",
    tempo: "12 min",
    texto:
      "Cada parágrafo: frase-tópico, explicação, prova (lei, dado, princípio ou exemplo) e fechamento que volta à tese.",
  },
  {
    n: 5,
    titulo: "Escreva a conclusão (4 a 6 linhas)",
    tempo: "4 min",
    texto:
      "Retome a tese, apresente a proposta completa e feche com a consequência esperada. Não traga ideia nova que não foi desenvolvida.",
  },
  {
    n: 6,
    titulo: "Revise em quatro passadas (4 min)",
    tempo: "4 min",
    texto:
      "1) Tema e tese presentes? 2) Concordância e regência. 3) Pontuação e crase. 4) Contagem de linhas e legibilidade. Passar a limpo só se houver tempo; um bom rascunho riscado é melhor que um texto limpo incompleto.",
  },
] as const;

export interface Esqueleto {
  id: string;
  nome: string;
  quandoUsar: string;
  blocos: { papel: string; linhas: string; modelo: string; dica: string }[];
}

export const ESQUELETOS: Esqueleto[] = [
  {
    id: "dissertativo",
    nome: "Dissertativo-argumentativo clássico",
    quandoUsar:
      "Tema que pede posicionamento e debate (ex.: uso de tecnologia pela polícia, audiência de custódia, câmeras corporais).",
    blocos: [
      {
        papel: "Introdução",
        linhas: "4 a 6 linhas",
        modelo:
          "[Contexto do tema]. Nesse cenário, [tese: sua posição]. Isso ocorre porque [argumento 1] e [argumento 2].",
        dica: "A tese precisa ser uma opinião defendível, não um fato. 'A violência existe' não é tese.",
      },
      {
        papel: "Desenvolvimento 1",
        linhas: "6 a 8 linhas",
        modelo:
          "Em primeiro lugar, [argumento 1]. Segundo [lei/princípio/dado], [explicação]. Assim, [consequência que volta à tese].",
        dica: "Prove com lei, princípio constitucional, dado oficial ou exemplo concreto da realidade.",
      },
      {
        papel: "Desenvolvimento 2",
        linhas: "6 a 8 linhas",
        modelo:
          "Além disso, [argumento 2]. [Dado ou base legal]. Dessa forma, [consequência].",
        dica: "O segundo argumento deve ser diferente do primeiro (outra dimensão: jurídica, social, institucional).",
      },
      {
        papel: "Conclusão",
        linhas: "4 a 6 linhas",
        modelo:
          "Portanto, [retomada da tese]. Para isso, [agente] deve [ação] por meio de [meio], a fim de [finalidade].",
        dica: "Proposta completa tem 4 partes: agente, ação, meio e finalidade.",
      },
    ],
  },
  {
    id: "problema-solucao",
    nome: "Problema, causas e solução",
    quandoUsar:
      "Tema sobre um problema social ou de segurança (facções, violência doméstica, crimes digitais, desmatamento).",
    blocos: [
      {
        papel: "Introdução",
        linhas: "4 a 5 linhas",
        modelo:
          "[Apresente o problema com um dado ou fato]. Tal cenário decorre de [causa 1] e de [causa 2], e exige resposta do Estado.",
        dica: "Abra com dado verificável. Se não lembrar do número, use a base legal ou o fato institucional.",
      },
      {
        papel: "Causa 1",
        linhas: "6 a 8 linhas",
        modelo:
          "A primeira causa é [causa 1]. [Explique o mecanismo: como ela produz o problema]. Consequentemente, [efeito].",
        dica: "Mostre o mecanismo (causa → efeito), não apenas liste.",
      },
      {
        papel: "Causa 2",
        linhas: "6 a 8 linhas",
        modelo:
          "Soma-se a isso [causa 2], pois [explicação]. Conforme [lei/princípio], [reflexo no tema].",
        dica: "Se a causa 2 for um problema do Estado, cite o dever constitucional correspondente.",
      },
      {
        papel: "Solução",
        linhas: "4 a 6 linhas",
        modelo:
          "Logo, o [agente 1] deve [ação 1] mediante [meio], enquanto o [agente 2] precisa [ação 2], com o objetivo de [finalidade].",
        dica: "Duas medidas com agentes diferentes valem mais que uma medida genérica.",
      },
    ],
  },
  {
    id: "tese-antitese",
    nome: "Tese, antítese e síntese",
    quandoUsar:
      "Temas polêmicos em que há dois lados legítimos (segurança versus direitos, eficiência versus privacidade).",
    blocos: [
      {
        papel: "Introdução",
        linhas: "4 a 5 linhas",
        modelo:
          "[Contexto]. Embora [posição contrária tenha seu valor], [sua tese equilibrada]. Cabe, pois, conciliar [valor A] e [valor B].",
        dica: "Reconhecer o outro lado mostra maturidade, mas a sua tese precisa ficar clara.",
      },
      {
        papel: "Tese (valor A)",
        linhas: "6 a 8 linhas",
        modelo:
          "De um lado, [valor A] é necessário porque [razão]. [Base legal]. Sem ele, [prejuízo].",
        dica: "Fundamente com artigo da Constituição ou lei específica.",
      },
      {
        papel: "Antítese (valor B)",
        linhas: "6 a 8 linhas",
        modelo:
          "Por outro lado, [valor B] não pode ser sacrificado, uma vez que [razão]. [Base legal]. A restrição desproporcional geraria [prejuízo].",
        dica: "Use proporcionalidade, legalidade e dignidade da pessoa humana como pontes.",
      },
      {
        papel: "Síntese",
        linhas: "4 a 6 linhas",
        modelo:
          "Conclui-se que [síntese]. Assim, [agente] deve [ação] com [garantia/controle], de modo a [finalidade].",
        dica: "A síntese precisa ser proposta concreta, não 'equilíbrio' abstrato.",
      },
    ],
  },
  {
    id: "tecnico",
    nome: "Resposta técnico-jurídica",
    quandoUsar:
      "Quando o enunciado cobra conhecimento específico (conceito, requisitos, procedimento) além de opinião, como em cadeia de custódia ou prova digital.",
    blocos: [
      {
        papel: "Conceito e fundamento",
        linhas: "5 a 7 linhas",
        modelo:
          "[Instituto] consiste em [conceito objetivo], previsto no [lei, artigo]. Sua finalidade é [finalidade].",
        dica: "Comece pelo conceito certo e pela base legal. Isso garante a nota técnica antes de qualquer opinião.",
      },
      {
        papel: "Requisitos ou etapas",
        linhas: "7 a 10 linhas",
        modelo:
          "Para sua validade, exige-se [requisito 1], [requisito 2] e [requisito 3]. A inobservância de [requisito] gera [consequência].",
        dica: "Liste em prosa os requisitos na ordem legal, sempre ligando cada um à sua consequência.",
      },
      {
        papel: "Importância prática",
        linhas: "5 a 7 linhas",
        modelo:
          "Na prática policial, [aplicação concreta]. Dessa forma, o [agente] garante [valor protegido].",
        dica: "Aterre no dia a dia do Oficial Investigador: inquérito, prova, flagrante, preservação de local.",
      },
      {
        papel: "Fechamento",
        linhas: "3 a 4 linhas",
        modelo:
          "Em suma, [retomada em uma frase], de modo que [consequência prática para a investigação].",
        dica: "Feche curto: o conteúdo técnico já foi dado.",
      },
    ],
  },
];

export const CONECTIVOS = [
  { funcao: "Sequência", itens: ["em primeiro lugar", "em segundo lugar", "por fim", "de um lado", "por outro lado"] },
  { funcao: "Adição", itens: ["além disso", "ademais", "soma-se a isso", "outrossim", "bem como"] },
  { funcao: "Oposição", itens: ["no entanto", "contudo", "todavia", "embora", "não obstante"] },
  { funcao: "Causa", itens: ["uma vez que", "visto que", "em razão de", "tendo em vista", "porquanto"] },
  { funcao: "Consequência", itens: ["por conseguinte", "dessa forma", "logo", "de modo que", "o que resulta em"] },
  { funcao: "Finalidade", itens: ["a fim de", "com o objetivo de", "para que", "visando a"] },
  { funcao: "Conclusão", itens: ["portanto", "diante disso", "em suma", "conclui-se que", "assim sendo"] },
  { funcao: "Exemplo", itens: ["a título de exemplo", "como ocorre em", "é o caso de", "por exemplo"] },
] as const;

export const ERROS_FORMAIS = [
  { errado: "a nível de", certo: "em nível de / no âmbito de", dica: "Evite a locução 'a nível de' com sentido de 'quanto a'." },
  { errado: "haja visto", certo: "haja vista", dica: "'Haja vista' é invariável." },
  { errado: "houveram problemas", certo: "houve problemas", dica: "Haver no sentido de existir é impessoal: não vai ao plural." },
  { errado: "fazem dois anos", certo: "faz dois anos", dica: "Fazer indicando tempo é impessoal." },
  { errado: "assistir o jogo", certo: "assistir ao jogo", dica: "No sentido de ver, 'assistir' pede preposição 'a'." },
  { errado: "o policial aspira o cargo", certo: "aspira ao cargo", dica: "Aspirar a é transitivo indireto com sentido de desejar." },
  { errado: "prefiro mais do que", certo: "prefiro X a Y", dica: "Preferir pede 'a', sem 'mais' nem 'do que'." },
  { errado: "vou estar enviando", certo: "enviarei / vou enviar", dica: "Gerundismo prejudica a clareza." },
  { errado: "entre eu e ela", certo: "entre mim e ela", dica: "Depois de preposição, pronome oblíquo." },
  { errado: "mal / mau confundidos", certo: "mal (oposto de bem) / mau (oposto de bom)", dica: "Troque por bem/bom para testar." },
  { errado: "porque / por que mal usados", certo: "por que (pergunta), porque (resposta), por quê (fim de frase), porquê (substantivo)", dica: "Revise sempre as quatro formas." },
] as const;

export const CHECKLIST_FINAL = [
  "Respondi ao tema exato, com todos os comandos do enunciado?",
  "A tese aparece na introdução e volta na conclusão?",
  "Cada desenvolvimento tem frase-tópico, prova e fechamento?",
  "Citei pelo menos duas bases legais ou institucionais corretas?",
  "A proposta tem agente, ação, meio e finalidade?",
  "Não usei primeira pessoa, gíria ou ponto de exclamação?",
  "Usei conectivos variados e sem repetição?",
  "Revisei concordância, regência, crase e pontuação?",
  "Tenho entre 20 e 30 linhas e letra legível?",
  "Não escrevi meu nome ou qualquer sinal de identificação?",
] as const;

export interface TemaRedacao {
  id: string;
  titulo: string;
  eixo: string;
  chance: "Alta" | "Média";
  porQueCai: string;
  enunciado: string;
  quesitos: string[];
  repertorio: { ref: string; uso: string }[];
  conceitos: string[]; // palavras-chave para a conferência automática
  tese: string;
  argumentos: string[];
  proposta: string;
  modelo: string[];
  armadilhas: string[];
}

export const TEMAS: TemaRedacao[] = [
  {
    id: "vinculos",
    titulo: "Análise de vínculos e cruzamento de dados na investigação",
    eixo: "Análise de dados e informações",
    chance: "Alta",
    porQueCai:
      "O Anexo III do Oficial Investigador traz tratamento e cruzamento de dados, análise de vínculos, análise temporal e geográfica e registros de comunicação. A prova é redação sobre conhecimentos específicos da carreira.",
    enunciado:
      "Discorra sobre a importância da análise de vínculos e do cruzamento de dados para a investigação criminal e proponha como organizar esse trabalho na rotina da unidade policial.",
    quesitos: [
      "Conceituar análise de vínculos (relações entre pessoas, contas, telefones, veículos e locais).",
      "Explicar tratamento e cruzamento de dados: padronização, integração de bases e validação.",
      "Citar análise temporal (linha do tempo) e geográfica (localização e deslocamentos).",
      "Reconhecer o limite: o resultado é indício, exige diligência e, para dados sigilosos, ordem judicial.",
      "Fechar com proposta de padronização, capacitação e etapa obrigatória de validação.",
    ],
    repertorio: [
      { ref: "CF/88, art. 5º, X e XII", uso: "Intimidade e sigilo das comunicações: acesso a dados sigilosos depende de ordem judicial." },
      { ref: "Lei 9.296/1996", uso: "Interceptação telefônica e de fluxos de comunicação, com autorização judicial." },
      { ref: "LGPD, art. 4º, III", uso: "Tratamento de dados na segurança pública deve seguir legislação específica." },
      { ref: "CPP, art. 158-A", uso: "Preservação e rastreabilidade do dado como vestígio." },
    ],
    conceitos: ["vínculo", "cruzamento de dados", "linha do tempo", "análise temporal", "análise geográfica", "registro de comunicação", "validação", "ordem judicial", "base de dados"],
    tese: "A análise de vínculos e o cruzamento de dados aceleram e qualificam a investigação, desde que seus resultados sejam tratados como indício, validados por diligências e obtidos dentro da lei.",
    argumentos: [
      "A organização das conexões entre pessoas, contas, locais e eventos revela a estrutura criminosa e os intermediários.",
      "Dados desatualizados, homônimos e erros de registro podem criar vínculos falsos, o que exige validação e respeito às garantias legais.",
    ],
    proposta:
      "A chefia da unidade policial padronizar as bases de dados, capacitar os analistas em tratamento e cruzamento de dados e instituir etapa obrigatória de validação das conclusões, a fim de produzir informação segura para a persecução penal.",
    modelo: [
      "A investigação contemporânea lida com enorme volume de informações dispersas em telefones, contas bancárias, veículos e registros de comunicação. Nesse cenário, a análise de vínculos e o cruzamento de dados transformam fragmentos isolados em um panorama coerente das relações entre pessoas, locais e eventos, o que torna a investigação mais rápida, precisa e menos dependente de intuição.",
      "Em primeiro lugar, a análise de vínculos organiza as conexões entre os investigados, como ligações telefônicas, transferências financeiras, deslocamentos e uso conjunto de endereços. Ao cruzar bases distintas, o analista identifica a posição de cada pessoa na estrutura criminosa e descobre intermediários que não apareceriam em uma consulta isolada. A linha do tempo e o mapeamento geográfico completam o trabalho, pois mostram quem estava onde e em que momento, o que permite confirmar ou descartar hipóteses.",
      "Contudo, o resultado dessa análise é indício, e não prova definitiva. Dados desatualizados, homônimos e erros de digitação podem criar vínculos falsos e levar a imputações equivocadas, de modo que a validação por diligências é indispensável. Além disso, o acesso a registros de comunicação e a outros dados sigilosos depende de ordem judicial, conforme o art. 5º, XII, da Constituição Federal e a Lei 9.296/1996, e sua guarda exige cuidado com a integridade e com a proteção dos dados pessoais.",
      "Portanto, cabe à chefia da unidade policial padronizar as bases de dados, capacitar os analistas em técnicas de tratamento e cruzamento e instituir etapa obrigatória de validação das conclusões, a fim de que as informações produzidas orientem decisões seguras, respeitem as garantias legais e fortaleçam a persecução penal.",
    ],
    armadilhas: [
      "Tratar o resultado do cruzamento como prova de autoria. Ele é indício a ser confirmado.",
      "Esquecer a ordem judicial para dados sigilosos e a proteção dos dados pessoais.",
    ],
  },
  {
    id: "financeiro",
    titulo: "Análise de movimentações financeiras (PIX, TED, extratos) e lavagem de dinheiro",
    eixo: "Contabilidade e análise financeira",
    chance: "Alta",
    porQueCai:
      "O Anexo III do Oficial Investigador traz sistema bancário (extratos, PIX, TED) e análise de movimentações financeiras. É a disciplina mais característica deste cargo.",
    enunciado:
      "Analise a importância da análise de movimentações financeiras, inclusive de PIX e TED, para a investigação de crimes patrimoniais e de lavagem de dinheiro.",
    quesitos: [
      "Explicar como o extrato permite reconstruir o fluxo de recursos (origem, destino, valor e data).",
      "Apontar sinais de movimentação atípica: fracionamento, contas de passagem e renda incompatível.",
      "Conceituar lavagem de dinheiro (ocultar ou dissimular a origem de bens de infração penal; Lei 9.613/1998).",
      "Tratar do sigilo bancário e da ordem judicial (LC 105/2001) e do papel da Unidade de Inteligência Financeira.",
      "Propor núcleo de análise financeira, cooperação institucional e capacitação contábil.",
    ],
    repertorio: [
      { ref: "Lei 9.613/1998, art. 1º", uso: "Define o crime de lavagem de dinheiro." },
      { ref: "Lei Complementar 105/2001", uso: "Sigilo das operações financeiras e as hipóteses de seu afastamento, com autorização judicial." },
      { ref: "CF/88, art. 5º, X e XII", uso: "Intimidade e sigilo de dados." },
      { ref: "Lei 12.850/2013", uso: "Organização criminosa, frequentemente associada à lavagem." },
    ],
    conceitos: ["extrato bancário", "PIX", "fluxo financeiro", "lavagem de dinheiro", "ocultação", "sigilo bancário", "ordem judicial", "fracionamento", "movimentação atípica", "laranja"],
    tese: "Seguir o dinheiro é a forma mais eficaz de alcançar a estrutura das organizações criminosas, o que exige capacidade técnica em análise financeira e respeito ao sigilo bancário.",
    argumentos: [
      "A leitura de extratos reconstrói o fluxo de recursos e revela interpostas pessoas e contas de passagem.",
      "O acesso aos dados depende de ordem judicial e a cooperação com órgãos de inteligência financeira amplia a detecção.",
    ],
    proposta:
      "A Polícia Civil instituir núcleo de análise financeira com profissionais capacitados em contabilidade e sistema bancário e firmar fluxos de cooperação com o Judiciário, o Ministério Público e as instituições financeiras, a fim de rastrear e bloquear o patrimônio criminoso.",
    modelo: [
      "O dinheiro é o elo que liga a maior parte das organizações criminosas ao seu lucro, e rastrear seu caminho tornou-se tarefa central da investigação. Com a popularização do PIX e das transferências instantâneas, os valores circulam em segundos entre muitas contas, o que exige da polícia capacidade técnica para analisar movimentações financeiras e identificar a lavagem de dinheiro.",
      "Em primeiro lugar, a leitura de extratos permite reconstruir o fluxo de recursos, com origem, destino, valor e data de cada operação. Sinais como fracionamento de depósitos, contas utilizadas apenas como passagem e movimentação incompatível com a renda declarada indicam o uso de interpostas pessoas, os chamados laranjas. A lavagem, descrita no art. 1º da Lei 9.613/1998, consiste em ocultar ou dissimular a origem de bens provenientes de infração penal, e a análise contábil mostra como esse ciclo se completa.",
      "Entretanto, o acesso a esses dados é limitado por garantias constitucionais. O sigilo bancário integra a proteção da intimidade, prevista no art. 5º, X, da Constituição, e somente pode ser afastado por ordem judicial, nos termos da Lei Complementar 105/2001. Além disso, a cooperação com a Unidade de Inteligência Financeira, que recebe comunicações de operações suspeitas, amplia a capacidade de detecção, desde que o uso dessas informações respeite os limites legais.",
      "Portanto, cabe à Polícia Civil instituir núcleo de análise financeira, com profissionais capacitados em contabilidade e em sistema bancário, e firmar fluxos de cooperação com o Judiciário, o Ministério Público e as instituições financeiras, a fim de rastrear o patrimônio criminoso com rapidez e fundamentação e de enfraquecer financeiramente as organizações.",
    ],
    armadilhas: [
      "Dizer que a polícia pode requisitar extratos sem ordem judicial. Em regra, o afastamento do sigilo bancário exige autorização judicial.",
      "Tratar movimentação atípica como prova de crime. É indício que precisa de investigação.",
    ],
  },
  {
    id: "seginfo",
    titulo: "Segurança da informação e proteção dos dados sensíveis da investigação",
    eixo: "TI e segurança da informação",
    chance: "Alta",
    porQueCai:
      "O Anexo III traz segurança da informação (confidencialidade, integridade, disponibilidade, criptografia), metadados e organização de dados.",
    enunciado:
      "Discorra sobre a segurança da informação na atividade policial e proponha medidas para proteger os dados sensíveis das investigações.",
    quesitos: [
      "Explicar a tríade confidencialidade, integridade e disponibilidade.",
      "Citar controles: criptografia, autenticação forte, controle de acesso, backup e registro de acessos (logs).",
      "Apontar riscos: vazamento, malware, engenharia social e falha humana.",
      "Relacionar ao sigilo funcional (CP, art. 325) e à LGPD (art. 46).",
      "Propor política de segurança, treinamento e auditoria.",
    ],
    repertorio: [
      { ref: "LGPD, art. 46", uso: "Dever de adotar medidas de segurança para proteger dados pessoais." },
      { ref: "CP, art. 325", uso: "Violação de sigilo funcional." },
      { ref: "CF/88, art. 5º, X", uso: "Proteção da intimidade e da vida privada." },
      { ref: "Lei 12.527/2011", uso: "Classificação e proteção de informações sigilosas." },
    ],
    conceitos: ["confidencialidade", "integridade", "disponibilidade", "criptografia", "controle de acesso", "vazamento", "engenharia social", "backup", "log", "autenticação", "sigilo"],
    tese: "A proteção dos dados sensíveis é condição de êxito da investigação e depende de controles técnicos e, sobretudo, da conduta dos servidores.",
    argumentos: [
      "A tríade confidencialidade, integridade e disponibilidade orienta controles como criptografia, acesso por perfil, backup e logs.",
      "A maior parte das falhas decorre de fator humano, o que exige política, treinamento e auditoria.",
    ],
    proposta:
      "A chefia da instituição aprovar política de segurança da informação, com autenticação em dois fatores, auditoria periódica dos acessos e treinamento contínuo dos servidores, a fim de preservar o sigilo e a credibilidade das investigações.",
    modelo: [
      "A atividade investigativa reúne dados altamente sensíveis, como a identidade de testemunhas, interceptações, relatórios de inteligência e provas digitais. Nesse contexto, a segurança da informação deixa de ser tema restrito à informática e torna-se condição de êxito das investigações, pois um vazamento pode expor pessoas, destruir provas e frustrar operações.",
      "Em primeiro lugar, a proteção da informação se apoia em três pilares: a confidencialidade, que impede o acesso por pessoas não autorizadas; a integridade, que garante que o dado não seja alterado indevidamente; e a disponibilidade, que assegura o acesso quando necessário. Para sustentá-los, as instituições empregam criptografia, autenticação forte, controle de acesso por perfil, cópias de segurança e registro de acessos, os chamados logs, que permitem identificar quem consultou cada informação.",
      "Contudo, as principais falhas decorrem do fator humano, como o compartilhamento de senhas, o uso de aplicativos pessoais para tratar dados de inquéritos e a vulnerabilidade à engenharia social. O vazamento de informações sigilosas pode configurar violação de sigilo funcional, prevista no art. 325 do Código Penal, e a Lei Geral de Proteção de Dados, em seu art. 46, impõe a adoção de medidas de segurança aptas a proteger os dados pessoais contra acessos não autorizados, o que reforça a responsabilidade da instituição.",
      "Portanto, cabe à chefia da instituição aprovar política de segurança da informação, com autenticação em dois fatores, auditoria periódica dos registros de acesso e treinamento contínuo dos servidores, a fim de reduzir a vulnerabilidade humana e preservar o sigilo e a credibilidade das investigações.",
    ],
    armadilhas: [
      "Falar só de tecnologia. A banca espera a dimensão humana e a normativa.",
      "Confundir integridade (dado não alterado) com disponibilidade (dado acessível quando preciso).",
    ],
  },
  {
    id: "estatistica",
    titulo: "Estatística e análise criminal no planejamento da segurança pública",
    eixo: "Estatística",
    chance: "Alta",
    porQueCai:
      "O Anexo III traz estatística descritiva e inferencial, tendência central, dispersão, correlação e séries temporais, aplicáveis à análise criminal.",
    enunciado:
      "Analise de que forma a estatística pode orientar o planejamento policial e quais cuidados são necessários na interpretação dos dados criminais.",
    quesitos: [
      "Explicar média, mediana e desvio padrão e quando cada um é mais adequado.",
      "Citar séries temporais (sazonalidade) e análise de concentração geográfica.",
      "Alertar que correlação não prova causalidade.",
      "Tratar de subnotificação e de qualidade e padronização dos registros.",
      "Propor padronização, indicadores e painéis de acompanhamento.",
    ],
    repertorio: [
      { ref: "CF/88, art. 37", uso: "Princípio da eficiência como fundamento do planejamento baseado em dados." },
      { ref: "Lei 13.675/2018 (SUSP)", uso: "Prevê sistema de informações de segurança pública e uso de dados no planejamento (confira os artigos)." },
      { ref: "Lei 12.527/2011", uso: "Transparência e divulgação de dados públicos." },
      { ref: "LGPD, art. 4º, III", uso: "Cuidado com dados pessoais na segurança pública." },
    ],
    conceitos: ["média", "mediana", "desvio padrão", "série temporal", "correlação", "causalidade", "subnotificação", "indicador", "sazonalidade", "dispersão"],
    tese: "A estatística qualifica o planejamento policial, desde que o analista conheça os limites dos dados e evite conclusões causais indevidas.",
    argumentos: [
      "Medidas de tendência central, dispersão e séries temporais orientam onde e quando agir.",
      "Subnotificação, falta de padronização e confusão entre correlação e causa levam a decisões equivocadas.",
    ],
    proposta:
      "A Secretaria de Segurança e a Polícia Civil padronizarem o registro das ocorrências, definirem indicadores claros e capacitarem analistas em estatística, a fim de orientar o planejamento por meio de painéis atualizados.",
    modelo: [
      "O planejamento da segurança pública exige decisões sobre onde, quando e como empregar recursos escassos, e essas decisões ganham qualidade quando se baseiam em dados. A estatística oferece as ferramentas para transformar registros de ocorrências em informação útil, desde que o analista conheça suas possibilidades e seus limites.",
      "Em primeiro lugar, as medidas de tendência central e de dispersão resumem grandes conjuntos de dados. A média mostra o valor típico, mas é sensível a valores extremos, de modo que a mediana descreve melhor distribuições assimétricas, como o tempo de resposta aos chamados. O desvio padrão indica o quanto os valores se afastam do centro, revelando regularidade ou instabilidade. Já a análise de séries temporais e da concentração geográfica identifica sazonalidade e áreas críticas, o que orienta o patrulhamento e a investigação.",
      "Entretanto, a interpretação exige cautela. A correlação entre duas variáveis não prova que uma causa a outra, e a subnotificação de crimes, como a violência doméstica e os furtos, faz com que os registros subestimem a realidade. Além disso, registros mal padronizados comprometem a comparação entre períodos e regiões, o que pode levar a conclusões equivocadas e a decisões ineficazes, em desacordo com o princípio da eficiência do art. 37 da Constituição Federal.",
      "Portanto, cabe à Secretaria de Segurança e à Polícia Civil padronizar o registro das ocorrências, definir indicadores claros e capacitar analistas em estatística, a fim de que painéis atualizados orientem o planejamento e a avaliação dos resultados com transparência. Com isso, o Estado passa a decidir com base em evidências, e não em percepções, e a sociedade acompanha os resultados das políticas adotadas.",
    ],
    armadilhas: [
      "Afirmar que correlação entre aumento do efetivo e queda do crime prova eficácia. Pode haver outras causas.",
      "Usar a média em distribuição com valores extremos sem mencionar a mediana.",
    ],
  },
  {
    id: "arquivologia",
    titulo: "Gestão documental e preservação de documentos digitais na polícia judiciária",
    eixo: "Arquivologia",
    chance: "Alta",
    porQueCai:
      "O Anexo III traz arquivologia: ciclo de vida (três idades), gestão documental, preservação e documentos digitais.",
    enunciado:
      "Explique a importância da gestão documental e da preservação dos documentos, inclusive digitais, para a atividade de polícia judiciária.",
    quesitos: [
      "Explicar a teoria das três idades (corrente, intermediária e permanente).",
      "Citar classificação, avaliação e tabela de temporalidade.",
      "Tratar de documento digital: autenticidade, integridade, assinatura digital, formatos e backup.",
      "Relacionar à segurança jurídica do inquérito e da prova.",
      "Propor sistema de gestão, política de preservação digital e capacitação.",
    ],
    repertorio: [
      { ref: "Lei 8.159/1991", uso: "Política Nacional de Arquivos Públicos e Privados e dever de gestão documental." },
      { ref: "Lei 12.682/2012", uso: "Digitalização e arquivamento de documentos em meio eletrônico." },
      { ref: "MP 2.200-2/2001 (ICP-Brasil)", uso: "Validade jurídica de documentos eletrônicos com certificação digital." },
      { ref: "Lei 12.527/2011", uso: "Gestão da informação e acesso a documentos públicos." },
    ],
    conceitos: ["três idades", "arquivo corrente", "arquivo permanente", "tabela de temporalidade", "gestão documental", "digitalização", "autenticidade", "integridade", "ICP-Brasil", "classificação"],
    tese: "A gestão documental garante que a informação correta esteja disponível, autêntica e íntegra, o que sustenta a segurança jurídica da atividade de polícia judiciária.",
    argumentos: [
      "A teoria das três idades e a tabela de temporalidade evitam perda precoce e acúmulo desordenado de documentos.",
      "A preservação digital exige autenticidade, integridade, assinatura digital e cópias de segurança.",
    ],
    proposta:
      "A Polícia Civil implantar sistema de gestão documental com classificação padronizada, tabela de temporalidade e política de preservação digital, além de capacitar os servidores, a fim de garantir a rastreabilidade e a segurança jurídica dos atos.",
    modelo: [
      "Inquéritos, laudos, boletins de ocorrência e relatórios compõem a memória da atividade de polícia judiciária e sustentam decisões que afetam a liberdade das pessoas. Nesse cenário, a gestão documental, orientada pela arquivologia, assegura que a informação correta esteja disponível no momento certo e que sua autenticidade seja preservada ao longo do tempo.",
      "Em primeiro lugar, a teoria das três idades organiza o ciclo de vida dos documentos. Na fase corrente, eles são consultados com frequência e ficam próximos de quem os produz; na intermediária, aguardam o cumprimento dos prazos de guarda; e, na permanente, são preservados por seu valor histórico ou probatório. A classificação e a tabela de temporalidade definem por quanto tempo cada documento deve ser mantido, evitando tanto a eliminação precoce quanto o acúmulo desordenado, conforme a política nacional instituída pela Lei 8.159/1991.",
      "Além disso, o avanço dos documentos digitais cria novos desafios. A Lei 12.682/2012 admite a digitalização e o arquivamento em meio eletrônico, mas a validade do documento depende de garantir sua autenticidade e integridade, o que se obtém com assinatura digital no padrão da ICP-Brasil, cópias de segurança e formatos que resistam à obsolescência tecnológica. Sem esses cuidados, provas e registros podem se perder ou ser contestados em juízo.",
      "Portanto, cabe à Polícia Civil implantar sistema de gestão documental com classificação padronizada, tabela de temporalidade e política de preservação digital, além de capacitar seus servidores, a fim de garantir a rastreabilidade das informações, a segurança jurídica dos atos e a eficiência do serviço.",
    ],
    armadilhas: [
      "Confundir as fases: corrente (uso frequente), intermediária (guarda temporária) e permanente (valor histórico ou probatório).",
      "Tratar digitalização como simples escaneamento, sem autenticidade e integridade.",
    ],
  },
  {
    id: "administracao",
    titulo: "Planejamento e gestão por resultados na atividade investigativa",
    eixo: "Noções de administração",
    chance: "Alta",
    porQueCai:
      "O Anexo III traz noções de administração: princípios gerais e estruturas organizacionais. Combina com o princípio da eficiência.",
    enunciado:
      "Discorra sobre a importância do planejamento e da gestão por indicadores para a eficiência da atividade investigativa.",
    quesitos: [
      "Explicar as funções administrativas: planejar, organizar, dirigir e controlar.",
      "Diferenciar eficiência, eficácia e efetividade.",
      "Citar indicadores e metas, com o risco de privilegiar números em detrimento da qualidade.",
      "Tratar da gestão de pessoas e da capacitação.",
      "Relacionar ao princípio da eficiência (CF, art. 37).",
    ],
    repertorio: [
      { ref: "CF/88, art. 37", uso: "Eficiência como princípio da administração pública (EC 19/1998)." },
      { ref: "CF/88, art. 144, §4º", uso: "Polícias civis dirigidas por delegados de carreira, com a função de polícia judiciária." },
      { ref: "Decreto-Lei 200/1967", uso: "Planejamento, coordenação, descentralização, delegação de competência e controle." },
      { ref: "Lei 13.675/2018 (SUSP)", uso: "Planejamento, metas e avaliação de resultados na segurança pública (confira os artigos)." },
    ],
    conceitos: ["planejamento", "organização", "direção", "controle", "eficiência", "eficácia", "efetividade", "indicador", "meta", "capacitação", "hierarquia"],
    tese: "O planejamento e o acompanhamento por indicadores elevam a efetividade da investigação, desde que combinados com avaliação qualitativa e valorização dos servidores.",
    argumentos: [
      "O ciclo planejar, organizar, dirigir e controlar substitui a atuação reativa por prioridades e correções de rumo.",
      "Indicadores mal escolhidos estimulam a busca por números em detrimento da qualidade.",
    ],
    proposta:
      "A direção da Polícia Civil estabelecer planejamento estratégico com metas e indicadores públicos, instituir capacitação continuada e avaliar periodicamente os resultados, a fim de aumentar a efetividade da investigação.",
    modelo: [
      "A Polícia Civil atua com recursos limitados diante de uma demanda crescente de ocorrências complexas, e isso torna a gestão tão relevante quanto a técnica investigativa. Nesse contexto, o planejamento e o acompanhamento por indicadores permitem usar melhor equipes, tempo e tecnologia, o que aproxima a instituição do princípio da eficiência previsto no art. 37 da Constituição Federal.",
      "Em primeiro lugar, as funções administrativas de planejar, organizar, dirigir e controlar formam um ciclo contínuo. O planejamento define objetivos e prioridades, a organização distribui atribuições, a direção orienta as equipes e o controle compara os resultados com o previsto para corrigir rumos. É preciso, ainda, distinguir a eficiência, que é fazer bem com os recursos disponíveis, da eficácia, que é atingir o objetivo, e da efetividade, que é produzir mudança real na sociedade, como a redução da impunidade.",
      "Ademais, a gestão por resultados depende de indicadores claros, como o tempo médio de conclusão dos inquéritos e a taxa de esclarecimento de crimes, além de metas realistas. Entretanto, indicadores mal escolhidos podem estimular a busca por números em detrimento da qualidade, motivo pelo qual devem ser combinados com avaliação qualitativa e com a valorização e a capacitação dos servidores, que são o principal recurso da atividade investigativa.",
      "Portanto, cabe à direção da Polícia Civil estabelecer planejamento estratégico com metas e indicadores públicos, instituir programas de capacitação continuada e avaliar periodicamente os resultados, a fim de aumentar a efetividade da investigação e fortalecer a confiança da população. Dessa maneira, a instituição transforma o esforço individual dos servidores em resultado coletivo e demonstra à sociedade que os recursos públicos são bem aplicados.",
    ],
    armadilhas: [
      "Usar eficiência, eficácia e efetividade como sinônimos. A banca costuma cobrar a diferença.",
      "Defender metas numéricas sem mencionar a qualidade do trabalho.",
    ],
  },
  {
    id: "faccoes",
    titulo: "Facções criminosas e controle do sistema prisional",
    eixo: "Crime organizado",
    chance: "Média",
    porQueCai:
      "É o maior desafio de segurança do Norte do Brasil e conversa com Lei 12.850/2013, LEP, inteligência policial e fronteiras.",
    enunciado:
      "Discorra sobre o avanço das facções criminosas a partir dos presídios e apresente medidas de enfrentamento pelo Estado.",
    quesitos: [
      "Definir organização criminosa (Lei 12.850/2013, art. 1º, §1º).",
      "Explicar a relação entre superlotação, falta de controle estatal e recrutamento.",
      "Citar dever do Estado (CF, art. 144; LEP) e a segurança pública como direito de todos.",
      "Propor medida concreta (inteligência, separação de presos, bloqueio de sinal, reintegração).",
    ],
    repertorio: [
      { ref: "Lei 12.850/2013, art. 1º, §1º", uso: "Conceito de organização criminosa: 4 ou mais pessoas, estrutura ordenada, vantagem e infrações graves ou transnacionais." },
      { ref: "Lei 7.210/1984 (LEP), art. 52", uso: "Regime disciplinar diferenciado para líderes de organizações criminosas." },
      { ref: "CF/88, art. 144", uso: "Segurança pública como dever do Estado e responsabilidade de todos." },
      { ref: "ADPF 347 (STF)", uso: "Reconhece o estado de coisas inconstitucional do sistema carcerário." },
    ],
    conceitos: ["facção", "presídio", "organização criminosa", "inteligência", "superlotação", "Lei 12.850", "LEP", "recrutamento"],
    tese: "As facções crescem onde o Estado perde o controle da custódia e da reinserção, e só serão enfraquecidas por inteligência integrada e gestão prisional séria.",
    argumentos: [
      "Superlotação e ausência de separação por perfil entregam o recrutamento às lideranças.",
      "A falta de inteligência e de integração entre as forças permite o comando do crime de dentro da prisão.",
    ],
    proposta:
      "Governo estadual e Secretaria de Justiça modernizarem a gestão prisional (bloqueio de sinal, triagem e separação) e integrarem a inteligência das polícias, para retirar das facções o controle da custódia.",
    modelo: [
      "O fortalecimento das facções criminosas a partir dos presídios brasileiros revela um paradoxo: o local destinado à punição do crime tornou-se, em muitos casos, centro de comando e recrutamento. Nesse cenário, o enfrentamento exige mais controle estatal da custódia e inteligência integrada, uma vez que a superlotação e a fragilidade da fiscalização alimentam o poder dessas organizações.",
      "Em primeiro lugar, a superlotação sem separação por perfil empurra o preso primário para a proteção das lideranças. Embora a Lei de Execução Penal imponha a individualização da pena, o reconhecimento pelo Supremo Tribunal Federal do estado de coisas inconstitucional, na ADPF 347, mostra que esse comando não se cumpre. Consequentemente, a facção ocupa o espaço do Estado, oferece proteção e cobra lealdade. Some-se a isso o fato de que a ausência de trabalho e de estudo nas unidades mantém o preso ocioso e disponível ao recrutamento, o que contraria a finalidade ressocializadora da pena.",
      "Além disso, a ausência de inteligência integrada permite que líderes dirijam ações criminosas de dentro das celas. Conforme a Lei 12.850/2013, a organização criminosa se caracteriza pela estrutura ordenada e pela divisão de tarefas, o que demanda investigação coordenada entre as polícias, o Ministério Público e a administração penitenciária. Sem essa articulação, a prisão não interrompe o comando do crime. Na prática, a prisão de uma liderança não basta se os fluxos financeiros e as comunicações da organização permanecem ativos, pois a estrutura se reorganiza e preserva sua capacidade de mando.",
      "Portanto, cabe ao governo estadual, por meio da Secretaria de Justiça, modernizar a gestão prisional com bloqueio de sinal, triagem e separação de presos, além de integrar os dados das polícias civil e militar, a fim de retirar das facções o controle da custódia e cumprir o dever de segurança previsto no art. 144 da Constituição Federal.",
    ],
    armadilhas: [
      "Defender apenas 'mais prisões'. A banca quer visão sistêmica: custódia, inteligência e reintegração.",
      "Citar o RDD sem dizer que ele é medida excepcional e com limites legais.",
    ],
  },
  {
    id: "mulher",
    titulo: "Violência contra a mulher e feminicídio",
    eixo: "Direitos humanos e polícia judiciária",
    chance: "Média",
    porQueCai:
      "Tema permanente em concursos policiais, ligado à Lei Maria da Penha, ao feminicídio autônomo e às medidas protetivas.",
    enunciado:
      "Analise os desafios para reduzir a violência contra a mulher e o feminicídio e proponha ações de prevenção e proteção.",
    quesitos: [
      "Citar a Lei 11.340/2006 (Maria da Penha) e as medidas protetivas.",
      "Tratar do feminicídio como crime autônomo (CP, art. 121-A, Lei 14.994/2024).",
      "Apontar a subnotificação, a dependência econômica e o descumprimento de medidas protetivas.",
      "Propor ação concreta (delegacia especializada, atendimento 24h, monitoramento, rede de proteção).",
    ],
    repertorio: [
      { ref: "Lei 11.340/2006 (Maria da Penha)", uso: "Marco de proteção, medidas protetivas e rede de atendimento." },
      { ref: "CP, art. 121-A (Lei 14.994/2024)", uso: "Feminicídio como crime autônomo, por razões da condição de sexo feminino." },
      { ref: "Lei 11.340/2006, art. 24-A", uso: "Descumprimento de medida protetiva é crime." },
      { ref: "CF/88, art. 226, §8º", uso: "Dever do Estado de coibir a violência no âmbito das relações familiares." },
    ],
    conceitos: ["Maria da Penha", "feminicídio", "medida protetiva", "rede de proteção", "denúncia", "dependência", "violência doméstica", "121-A"],
    tese: "A violência contra a mulher persiste porque a norma é avançada, mas a proteção real depende de atendimento rápido, rede integrada e fiscalização das medidas protetivas.",
    argumentos: [
      "A subnotificação e o medo da denúncia mantêm o ciclo da violência.",
      "O descumprimento de medidas protetivas mostra a distância entre a lei e a fiscalização.",
    ],
    proposta:
      "Secretarias de Segurança e de Assistência Social ampliarem delegacias especializadas e o monitoramento de medidas protetivas, integrando o atendimento psicossocial e jurídico, para reduzir o ciclo de violência.",
    modelo: [
      "A violência contra a mulher, mesmo diante de uma legislação reconhecida internacionalmente, permanece como grave problema de segurança pública. Nesse contexto, o enfrentamento exige mais do que a punição do agressor: demanda atendimento qualificado e rede de proteção eficaz, pois a subnotificação e o descumprimento de medidas protetivas fragilizam a norma.",
      "Em primeiro lugar, o medo e a dependência econômica levam muitas vítimas ao silêncio. A Lei Maria da Penha estruturou a prevenção, a assistência e as medidas protetivas, mas, sem atendimento acolhedor e acessível, a denúncia não ocorre. Dessa forma, o ciclo de agressões escala até o feminicídio, hoje crime autônomo previsto no art. 121-A do Código Penal. Soma-se a isso a naturalização de comportamentos controladores, que antecedem a agressão física e que, muitas vezes, passam despercebidos por familiares, vizinhos e profissionais de saúde e de educação.",
      "Ademais, o descumprimento de medidas protetivas, tipificado como crime no art. 24-A da Lei 11.340/2006, evidencia a distância entre o comando legal e a fiscalização. Sem monitoramento efetivo e resposta rápida, a ordem judicial perde força, e a vítima permanece exposta ao agressor. Por conseguinte, a efetividade da proteção depende também da capacitação dos agentes que realizam o primeiro atendimento, para que o relato da vítima seja acolhido, registrado e encaminhado sem julgamentos.",
      "Logo, as Secretarias de Segurança Pública e de Assistência Social devem ampliar as delegacias especializadas e o monitoramento das medidas protetivas, integrando o atendimento psicossocial e jurídico, a fim de romper o ciclo da violência e concretizar o dever estatal previsto no art. 226, §8º, da Constituição Federal.",
    ],
    armadilhas: [
      "Falar só de campanhas educativas. A banca cobra a atuação policial e judicial.",
      "Confundir feminicídio (homicídio por razões da condição de sexo feminino) com qualquer homicídio de mulher.",
    ],
  },
  {
    id: "ciber",
    titulo: "Crimes cibernéticos, golpes digitais e prova digital",
    eixo: "Tecnologia e investigação",
    chance: "Alta",
    porQueCai:
      "Golpes por aplicativos e redes explodiram, e o edital contempla legislação especial, informática e cadeia de custódia.",
    enunciado:
      "Discorra sobre o crescimento dos crimes cibernéticos e os desafios da investigação policial no ambiente digital.",
    quesitos: [
      "Citar Marco Civil da Internet (Lei 12.965/2014) e guarda de registros.",
      "Citar tipos penais: invasão de dispositivo (CP, art. 154-A) e estelionato eletrônico (art. 171, §2º-A).",
      "Tratar da prova digital e da cadeia de custódia (CPP, arts. 158-A a 158-F).",
      "Propor cooperação com provedores, capacitação e delegacias especializadas.",
    ],
    repertorio: [
      { ref: "Lei 12.965/2014 (Marco Civil)", uso: "Guarda de registros de conexão e de acesso e ordem judicial para o fornecimento." },
      { ref: "CP, art. 154-A (Lei 12.737/2012)", uso: "Invasão de dispositivo informático." },
      { ref: "CP, art. 171, §2º-A (Lei 14.155/2021)", uso: "Fraude eletrônica com pena mais severa." },
      { ref: "CPP, arts. 158-A a 158-F", uso: "Cadeia de custódia da prova, também aplicável à prova digital." },
    ],
    conceitos: ["cibernético", "Marco Civil", "prova digital", "cadeia de custódia", "estelionato", "provedor", "golpe", "154-A"],
    tese: "A investigação de crimes digitais só terá eficácia com cooperação rápida entre polícia e provedores e com a preservação adequada da prova digital.",
    argumentos: [
      "O anonimato e a volatilidade dos dados exigem preservação rápida e cadeia de custódia.",
      "A baixa capacitação e a lentidão na obtenção de registros dificultam a identificação dos autores.",
    ],
    proposta:
      "Governo estadual e Polícia Civil criarem núcleo especializado e protocolos de cooperação com provedores, além de capacitar policiais em preservação de prova digital, para acelerar a identificação de autores.",
    modelo: [
      "O crescimento dos golpes e das invasões no ambiente digital desafia a investigação policial tradicional, que precisa lidar com autores distantes, dados voláteis e provas que desaparecem em minutos. Nesse cenário, a resposta estatal depende de cooperação com os provedores e da preservação correta da prova digital.",
      "Em primeiro lugar, a volatilidade das evidências exige método. Os arts. 158-A a 158-F do Código de Processo Penal estabelecem a cadeia de custódia, que garante a integridade e a rastreabilidade da prova. Sem isso, um conteúdo digital pode ser considerado ilícito ou frágil, o que compromete a responsabilização, mesmo diante de crimes como a invasão de dispositivo, do art. 154-A, ou a fraude eletrônica, do art. 171, §2º-A, do Código Penal. Cumpre destacar que as organizações criminosas migraram para o ambiente digital porque o risco de captura é menor e o lucro é maior, o que amplia a escala dos golpes e atinge sobretudo idosos e pessoas com pouca familiaridade tecnológica.",
      "Além disso, a identificação dos autores depende da guarda de registros prevista no Marco Civil da Internet, Lei 12.965/2014, que condiciona o fornecimento de dados a ordem judicial. Quando esse fluxo é lento ou a polícia não domina o procedimento, os rastros se perdem e a impunidade se amplia. Por isso, também é indispensável orientar a população sobre prevenção e sobre o registro imediato da ocorrência, pois a denúncia rápida aumenta as chances de bloqueio de valores e de preservação dos registros.",
      "Portanto, o governo estadual e a Polícia Civil devem criar núcleo especializado e protocolos de cooperação com provedores, bem como capacitar os policiais em coleta e preservação de prova digital, a fim de acelerar a identificação dos autores e proteger a população.",
    ],
    armadilhas: [
      "Tratar a internet como 'terra sem lei'. A banca espera a citação de lei e de procedimento.",
      "Esquecer que o acesso a dados depende de autorização judicial, salvo exceções previstas em lei.",
    ],
  },
  {
    id: "fronteira",
    titulo: "Fronteira, tráfico de drogas e crimes transnacionais no Acre",
    eixo: "Realidade regional",
    chance: "Média",
    porQueCai:
      "O Acre faz fronteira com Peru e Bolívia; a banca costuma regionalizar temas de segurança.",
    enunciado:
      "Analise os desafios da segurança nas regiões de fronteira e proponha medidas contra o tráfico e os crimes transnacionais.",
    quesitos: [
      "Reconhecer a extensão e a vulnerabilidade da fronteira amazônica.",
      "Citar Lei 11.343/2006 (art. 33 e tráfico transnacional) e Lei 12.850/2013.",
      "Tratar da integração entre polícias, Forças Armadas e cooperação internacional.",
      "Propor ação concreta (inteligência, tecnologia de monitoramento, cooperação com países vizinhos).",
    ],
    repertorio: [
      { ref: "Lei 11.343/2006, arts. 33 e 40, I", uso: "Tráfico e causa de aumento quando há transnacionalidade." },
      { ref: "Lei 12.850/2013, art. 1º, §1º, II", uso: "Organização criminosa transnacional." },
      { ref: "Decreto 8.903/2016 (PPIF)", uso: "Programa de Proteção Integrada de Fronteiras." },
      { ref: "CF/88, art. 144", uso: "Responsabilidade compartilhada em segurança pública." },
    ],
    conceitos: ["fronteira", "tráfico", "transnacional", "Peru", "Bolívia", "integração", "inteligência", "11.343"],
    tese: "A segurança da fronteira amazônica exige integração entre as instituições e tecnologia de monitoramento, e não apenas aumento de efetivo.",
    argumentos: [
      "A extensão e o isolamento geográfico criam rotas difíceis de fiscalizar.",
      "A fragmentação entre órgãos e a falta de troca de informações favorecem organizações transnacionais.",
    ],
    proposta:
      "União e Estado reforçarem a integração entre polícias, Receita e Forças Armadas, com monitoramento tecnológico e cooperação com Peru e Bolívia, para interromper as rotas do tráfico.",
    modelo: [
      "O Acre, ao fazer fronteira com o Peru e a Bolívia, ocupa posição estratégica em rotas de tráfico de drogas e de armas. Nesse contexto, a segurança fronteiriça desafia o Estado, que precisa unir monitoramento tecnológico e integração institucional, já que apenas o aumento de efetivo não alcança territórios tão extensos e isolados.",
      "Em primeiro lugar, a geografia amazônica, de rios, florestas e estradas vicinais, favorece rotas clandestinas e dificulta a fiscalização permanente. A Lei 11.343/2006 pune o tráfico e agrava a pena quando há transnacionalidade, mas a norma só produz efeito se houver capacidade de detecção e de investigação na ponta. Soma-se a isso a atuação de grupos que se aproveitam das populações ribeirinhas e da carência de serviços públicos para recrutar mão de obra, o que amplia o alcance das organizações e dificulta a repressão.",
      "Além disso, a fragmentação entre órgãos permite que organizações criminosas, definidas pela Lei 12.850/2013 inclusive em sua dimensão transnacional, explorem as lacunas de comunicação. Sem troca de informações entre polícias, Receita Federal e Forças Armadas, as apreensões se tornam episódicas e não desmontam a estrutura do crime. Nessa perspectiva, a cooperação internacional com as autoridades peruanas e bolivianas é essencial, uma vez que o crime se desloca com facilidade entre os territórios e se beneficia das diferenças entre as legislações.",
      "Logo, a União e o Estado devem reforçar a integração entre as instituições, por meio de bases de dados compartilhadas e monitoramento tecnológico, além de ampliar a cooperação com os países vizinhos, a fim de interromper as rotas do tráfico e proteger a população fronteiriça.",
    ],
    armadilhas: [
      "Falar de fronteira de forma genérica, sem citar o Acre ou a Amazônia.",
      "Confundir competência federal (crimes transnacionais) com a atuação da Polícia Civil: ela atua no inquérito dos crimes de sua atribuição e colabora com os demais órgãos.",
    ],
  },
  {
    id: "cadeia",
    titulo: "Cadeia de custódia e a validade da prova penal",
    eixo: "Processo penal e perícia",
    chance: "Alta",
    porQueCai:
      "Conteúdo central do edital (processo penal e criminalística) e muito cobrado depois do pacote anticrime.",
    enunciado:
      "Explique a importância da cadeia de custódia para a validade da prova e as consequências de sua quebra.",
    quesitos: [
      "Definir cadeia de custódia (CPP, art. 158-A).",
      "Citar as etapas (reconhecimento, isolamento, fixação, coleta, acondicionamento, transporte, recebimento, processamento, armazenamento e descarte).",
      "Explicar as consequências da quebra: nulidade ou menor valor probatório, conforme a análise judicial.",
      "Relacionar ao papel do policial que primeiro chega ao local.",
    ],
    repertorio: [
      { ref: "CPP, art. 158-A", uso: "Conceito de cadeia de custódia e início no reconhecimento do vestígio." },
      { ref: "CPP, art. 158-B", uso: "Dez etapas da cadeia de custódia." },
      { ref: "CPP, art. 157", uso: "Prova ilícita e seu desentranhamento." },
      { ref: "CF/88, art. 5º, LVI", uso: "Inadmissibilidade das provas obtidas por meios ilícitos." },
    ],
    conceitos: ["cadeia de custódia", "vestígio", "158-A", "perícia", "integridade", "rastreabilidade", "prova ilícita", "local de crime"],
    tese: "A cadeia de custódia é garantia de confiabilidade da prova, e sua observância pelo primeiro policial é decisiva para a condenação justa.",
    argumentos: [
      "Ela assegura a rastreabilidade e a integridade do vestígio desde o reconhecimento até o descarte.",
      "Sua quebra compromete a credibilidade da prova e pode levar à absolvição de culpados ou à condenação de inocentes.",
    ],
    proposta:
      "As corregedorias e as academias de polícia padronizarem protocolos de isolamento e coleta e treinarem os primeiros agentes a chegar ao local, para preservar a integridade das provas.",
    modelo: [
      "A cadeia de custódia, positivada pelo pacote anticrime nos arts. 158-A a 158-F do Código de Processo Penal, é a garantia de que o vestígio coletado na cena do crime chega ao julgamento sem adulteração. Nesse sentido, sua observância não é formalidade burocrática, mas condição de confiabilidade da prova.",
      "Em primeiro lugar, o conjunto de procedimentos que vai do reconhecimento ao descarte do vestígio, detalhado no art. 158-B, assegura a rastreabilidade e a integridade do material. Cada etapa, como isolamento, fixação, coleta e acondicionamento, registra quem manuseou e em que condições, o que permite ao juiz avaliar a autenticidade da evidência. Na rotina da investigação, o primeiro agente a chegar ao local de crime tem papel decisivo: se o isolamento é falho ou se o vestígio é manuseado sem registro, o trabalho posterior do perito perde valor, ainda que realizado com excelência técnica.",
      "Ademais, a quebra dessa cadeia fragiliza o valor da prova e, a depender da gravidade e da análise judicial, pode levar ao seu afastamento, conforme os arts. 157 do Código de Processo Penal e 5º, LVI, da Constituição Federal. Assim, falhas na coleta podem levar à impunidade de culpados ou, em sentido inverso, a decisões baseadas em material duvidoso. Por isso, o registro de cada manuseio, com data, responsável e condições de guarda, deve ser tratado como rotina obrigatória, e não como burocracia, já que é ele que sustenta a credibilidade da prova perante o juiz.",
      "Portanto, as corregedorias e as academias de polícia devem padronizar protocolos de isolamento e de coleta e treinar os primeiros agentes que chegam ao local, a fim de preservar a integridade das provas e fortalecer a investigação criminal.",
    ],
    armadilhas: [
      "Afirmar que a quebra da cadeia gera sempre nulidade automática. A doutrina e a jurisprudência analisam o caso concreto.",
      "Esquecer que a cadeia começa no reconhecimento do vestígio, não no laboratório.",
    ],
  },
  {
    id: "camera",
    titulo: "Câmeras corporais e controle do uso da força policial",
    eixo: "Direitos humanos e atividade policial",
    chance: "Média",
    porQueCai: "Tema atual de políticas de segurança, ligado a direitos humanos e a ética policial.",
    enunciado: "Discuta a adoção de câmeras corporais e o uso proporcional da força na atividade policial.",
    quesitos: [
      "Citar a Lei 13.060/2014 (uso de instrumentos de menor potencial ofensivo) e os princípios da legalidade, necessidade e proporcionalidade.",
      "Explicar a função de transparência e de produção de prova da câmera.",
      "Apontar limites (privacidade, armazenamento, acesso às imagens).",
      "Propor regulamentação com controle externo e capacitação.",
    ],
    repertorio: [
      { ref: "Lei 13.060/2014", uso: "Disciplina o uso de instrumentos de menor potencial ofensivo." },
      { ref: "CF/88, art. 5º, caput e art. 144", uso: "Direito à vida, dever de segurança e limites da atuação estatal." },
      { ref: "LGPD (Lei 13.709/2018)", uso: "Proteção de dados e cuidados com imagens armazenadas." },
      { ref: "Diretrizes federais de 2024 sobre câmeras corporais", uso: "Orientação para programas de uso (confira o texto oficial)." },
    ],
    conceitos: ["câmera corporal", "uso da força", "proporcionalidade", "transparência", "controle externo", "13.060", "necessidade", "legalidade"],
    tese: "As câmeras corporais fortalecem a legalidade e a prova, desde que acompanhadas de regras claras, controle externo e capacitação.",
    argumentos: [
      "Registram a abordagem e protegem tanto o cidadão quanto o policial.",
      "Sem protocolo de ativação, armazenamento e acesso, o equipamento perde utilidade e pode violar a privacidade.",
    ],
    proposta:
      "Governo estadual regulamentar o uso das câmeras, com protocolos de gravação, armazenamento seguro e auditoria independente, e capacitar as equipes em uso progressivo da força.",
    modelo: [
      "O uso de câmeras corporais por agentes de segurança tornou-se instrumento central de transparência e de controle da força estatal. Nesse contexto, o equipamento não substitui a formação policial, mas reforça a legalidade das ações, desde que acompanhado de regras claras e fiscalização.",
      "Em primeiro lugar, as imagens documentam a abordagem e produzem prova objetiva, protegendo o cidadão contra abusos e o policial contra acusações infundadas. Esse efeito se alinha à Lei 13.060/2014, que exige a observância dos princípios da legalidade, da necessidade e da proporcionalidade no uso dos meios de menor potencial ofensivo. Experiências de diversas corporações indicam, ainda, que a presença do equipamento tende a reduzir a agressividade nas abordagens, tanto por parte do cidadão quanto por parte do policial, o que contribui para diminuir o número de ocorrências violentas.",
      "Contudo, sem protocolo de ativação, de armazenamento e de acesso às gravações, o dispositivo perde eficácia e pode violar a privacidade, o que impõe a observância da Lei Geral de Proteção de Dados. Assim, a tecnologia somente cumpre sua finalidade quando integrada a um regime de controle e responsabilização. Por outro lado, a gravação seletiva, feita apenas quando o agente decide acioná-la, enfraquece o controle, de modo que as regras devem prever a ativação automática e a sanção para a omissão injustificada.",
      "Logo, o governo estadual deve regulamentar o uso das câmeras com regras de gravação, armazenamento seguro e auditoria independente, além de capacitar as equipes no uso progressivo da força, a fim de fortalecer a confiança pública na polícia.",
    ],
    armadilhas: [
      "Defender a câmera como solução única. Ela é ferramenta de controle, não substitui formação.",
      "Ignorar a privacidade e a proteção de dados.",
    ],
  },
  {
    id: "ia",
    titulo: "Inteligência artificial e reconhecimento facial na segurança pública",
    eixo: "Tecnologia e direitos",
    chance: "Média",
    porQueCai: "Tecnologia em alta, com forte debate sobre eficiência e riscos a direitos fundamentais.",
    enunciado:
      "Analise vantagens e riscos do uso de inteligência artificial e reconhecimento facial pelas forças de segurança.",
    quesitos: [
      "Apresentar ganhos (identificação rápida, análise de dados, prevenção).",
      "Apontar riscos (falsos positivos, viés, vigilância em massa, privacidade).",
      "Relacionar à LGPD (art. 4º, III) e à necessidade de lei específica para a segurança pública.",
      "Propor supervisão humana, transparência e auditoria.",
    ],
    repertorio: [
      { ref: "LGPD, art. 4º, III", uso: "Tratamento de dados para segurança pública é regido por legislação específica." },
      { ref: "CF/88, art. 5º, X", uso: "Inviolabilidade da intimidade e da vida privada." },
      { ref: "Princípio da proporcionalidade", uso: "Limite de medidas restritivas de direitos." },
      { ref: "Projetos de lei sobre IA em tramitação", uso: "Debate regulatório atual (confira a situação)." },
    ],
    conceitos: ["inteligência artificial", "reconhecimento facial", "LGPD", "viés", "falso positivo", "privacidade", "supervisão humana", "proporcionalidade"],
    tese: "A inteligência artificial pode ampliar a eficiência da investigação, mas somente é legítima com supervisão humana, transparência e proteção de direitos.",
    argumentos: [
      "A tecnologia acelera a análise de grande volume de dados e a identificação de suspeitos.",
      "Falsos positivos e vieses podem gerar prisões indevidas e discriminação.",
    ],
    proposta:
      "O Legislativo e os órgãos de segurança estabelecerem regras de uso, com avaliação prévia de impacto, supervisão humana obrigatória e auditoria dos sistemas.",
    modelo: [
      "A incorporação da inteligência artificial e do reconhecimento facial às atividades policiais promete rapidez na identificação de suspeitos e na análise de dados, mas inaugura riscos inéditos para os direitos fundamentais. Nesse cenário, a legitimidade da tecnologia depende de regras claras e de supervisão humana permanente.",
      "Em primeiro lugar, o benefício é inegável: algoritmos processam grande volume de imagens e registros em tempo muito inferior ao humano, o que auxilia a investigação e a prevenção de crimes. Entretanto, esse ganho não dispensa a validação por agentes e peritos, pois o resultado do sistema é indício, e não prova definitiva. A experiência internacional mostra que sistemas treinados com bases de dados desbalanceadas tendem a errar mais ao identificar determinados grupos, o que transforma uma ferramenta de apoio em fonte de injustiça se não houver controle.",
      "Além disso, falsos positivos e vieses nos dados de treinamento podem produzir abordagens e prisões indevidas, afetando de modo desigual determinados grupos. A Lei Geral de Proteção de Dados, em seu art. 4º, III, remete o tratamento de dados na segurança pública a lei específica, o que reforça a necessidade de regulação própria e de respeito à intimidade, protegida pelo art. 5º, X, da Constituição. Assim, a adoção da tecnologia deve ser gradual, com testes, relatórios públicos de desempenho e canais para que o cidadão conteste decisões e abordagens baseadas em resultados automatizados.",
      "Portanto, o Legislativo e os órgãos de segurança devem estabelecer regras de uso, com avaliação prévia de impacto, supervisão humana obrigatória e auditoria independente dos sistemas, a fim de conciliar eficiência policial e proteção dos direitos.",
    ],
    armadilhas: [
      "Exaltar ou condenar a tecnologia sem equilíbrio. A banca valoriza a ponderação.",
      "Tratar o resultado do algoritmo como prova suficiente de autoria.",
    ],
  },
  {
    id: "crianca",
    titulo: "Proteção de crianças e adolescentes e escuta especializada",
    eixo: "Direitos humanos",
    chance: "Média",
    porQueCai: "Conversa com o ECA, a Lei 13.431/2017 e a atuação das delegacias especializadas.",
    enunciado:
      "Discorra sobre a proteção de crianças e adolescentes vítimas de violência e o papel da polícia na escuta especializada.",
    quesitos: [
      "Citar a doutrina da proteção integral (CF, art. 227; ECA).",
      "Explicar a escuta especializada e o depoimento especial (Lei 13.431/2017) para evitar a revitimização.",
      "Apontar subnotificação e violência no ambiente doméstico.",
      "Propor rede integrada (conselho tutelar, saúde, escola, polícia).",
    ],
    repertorio: [
      { ref: "CF/88, art. 227", uso: "Prioridade absoluta e proteção integral." },
      { ref: "ECA (Lei 8.069/1990)", uso: "Direitos e medidas de proteção." },
      { ref: "Lei 13.431/2017", uso: "Escuta especializada e depoimento especial; evita a revitimização." },
      { ref: "Lei 14.344/2022", uso: "Mecanismos de combate à violência doméstica contra a criança e o adolescente." },
    ],
    conceitos: ["proteção integral", "revitimização", "escuta especializada", "depoimento especial", "ECA", "227", "conselho tutelar", "13.431"],
    tese: "A proteção efetiva da criança exige atendimento integrado e escuta especializada, que evitem a revitimização e assegurem a responsabilização do agressor.",
    argumentos: [
      "A violência ocorre, em grande parte, no ambiente doméstico, o que dificulta a denúncia.",
      "A repetição de depoimentos agrava o sofrimento e fragiliza a prova.",
    ],
    proposta:
      "Estado e municípios fortalecerem a rede de proteção, com salas de escuta especializada e capacitação dos policiais, para reduzir a revitimização.",
    modelo: [
      "A proteção de crianças e adolescentes, garantida com prioridade absoluta pelo art. 227 da Constituição Federal, esbarra em obstáculos concretos quando a vítima é violentada por quem deveria protegê-la. Nesse contexto, a resposta do Estado deve combinar responsabilização do agressor e atendimento que não agrave o sofrimento da vítima.",
      "Em primeiro lugar, grande parte das violações ocorre no ambiente doméstico, o que gera subnotificação e silêncio. Por isso, a articulação entre escola, serviços de saúde, conselho tutelar e polícia é indispensável para a identificação precoce, conforme a doutrina da proteção integral adotada pelo Estatuto da Criança e do Adolescente. Esse quadro se agrava quando o agressor é pessoa de confiança da criança, pois o medo, a vergonha e a dependência afetiva dificultam o relato espontâneo e retardam a chegada da informação às autoridades.",
      "Ademais, a repetição de relatos perante diferentes autoridades causa a revitimização e prejudica a qualidade da prova. A Lei 13.431/2017 respondeu a esse problema ao instituir a escuta especializada e o depoimento especial, que exigem profissionais capacitados e ambiente adequado. Dessa forma, a capacitação de professores e de profissionais de saúde para reconhecer sinais de violência é medida preventiva essencial, pois são eles que convivem diariamente com a criança e podem acionar a rede a tempo.",
      "Portanto, o Estado e os municípios devem fortalecer a rede de proteção, com salas de escuta especializada e capacitação continuada dos policiais, a fim de reduzir a revitimização e assegurar a responsabilização dos agressores. Somente assim a infância será protegida de forma efetiva, e o Estado cumprirá o compromisso de tratar a criança como prioridade absoluta, e não como destinatária de ações isoladas.",
    ],
    armadilhas: [
      "Chamar a escuta especializada de 'interrogatório'. É procedimento protetivo, não de acusação.",
      "Esquecer o conselho tutelar e a rede de proteção.",
    ],
  },
  {
    id: "ambiental",
    titulo: "Crimes ambientais e desmatamento na Amazônia",
    eixo: "Realidade regional",
    chance: "Média",
    porQueCai: "O Acre integra a Amazônia Legal e o tema aparece em legislação especial e em questões regionais.",
    enunciado:
      "Analise os desafios do combate aos crimes ambientais na Amazônia e proponha medidas de repressão e prevenção.",
    quesitos: [
      "Citar CF, art. 225 e Lei 9.605/1998.",
      "Relacionar desmatamento, grilagem, queimadas e crime organizado.",
      "Apontar a dificuldade de fiscalização em área extensa.",
      "Propor integração entre órgãos ambientais e polícias, com uso de sensoriamento remoto.",
    ],
    repertorio: [
      { ref: "CF/88, art. 225", uso: "Direito ao meio ambiente equilibrado e dever do Poder Público." },
      { ref: "Lei 9.605/1998", uso: "Sanções penais e administrativas por condutas lesivas ao meio ambiente." },
      { ref: "Princípio do poluidor-pagador e da prevenção", uso: "Fundamento da responsabilização e da precaução." },
      { ref: "Lei 12.651/2012 (Código Florestal)", uso: "Regras de proteção da vegetação nativa." },
    ],
    conceitos: ["desmatamento", "Amazônia", "9.605", "225", "grilagem", "queimada", "fiscalização", "sensoriamento"],
    tese: "O combate aos crimes ambientais depende da integração entre fiscalização, inteligência e responsabilização, uma vez que o desmatamento se conecta a redes criminosas.",
    argumentos: [
      "A extensão territorial e a baixa presença do Estado favorecem a ilegalidade.",
      "O desmatamento financia e se associa a grilagem e outros crimes.",
    ],
    proposta:
      "Órgãos ambientais e polícias integrarem monitoramento por satélite e operações conjuntas, além de responsabilizarem os financiadores, para reduzir o desmatamento ilegal.",
    modelo: [
      "A Amazônia, patrimônio nacional protegido pelo art. 225 da Constituição Federal, sofre com o desmatamento ilegal, a grilagem e as queimadas que avançam em ritmo superior à capacidade de fiscalização. Nesse contexto, enfrentar o crime ambiental exige integração institucional e responsabilização de toda a cadeia criminosa.",
      "Em primeiro lugar, a vasta extensão territorial e a baixa presença do Estado favorecem a ilegalidade. Embora a Lei 9.605/1998 preveja sanções penais e administrativas severas, a ausência de fiscalização contínua reduz a percepção de risco dos infratores. Soma-se a isso a dificuldade de acesso às áreas de floresta, onde a presença de agentes é rara e a prova do dano depende de imagens de satélite, perícias e da identificação precisa da área, o que exige estrutura técnica especializada.",
      "Além disso, o desmatamento se vincula à grilagem e ao financiamento por organizações que lucram com a terra e a madeira ilegais. Quando o foco se limita ao executor, o mandante permanece impune, o que perpetua o ciclo de degradação. Além disso, a regularização fundiária e a oferta de alternativas econômicas sustentáveis às comunidades locais reduzem a dependência de atividades ilegais e fortalecem a proteção da floresta no longo prazo.",
      "Portanto, os órgãos ambientais e as polícias devem integrar o monitoramento por satélite e as operações conjuntas, além de rastrear e responsabilizar os financiadores, a fim de reduzir o desmatamento ilegal e cumprir o dever de proteção do meio ambiente. Dessa maneira, o Estado combina repressão qualificada e desenvolvimento sustentável, protegendo a floresta e as comunidades que dela dependem, em benefício das gerações presentes e futuras.",
    ],
    armadilhas: [
      "Tratar o tema só como questão ecológica. Na prova da polícia, destaque a dimensão criminal.",
      "Responsabilizar apenas o pequeno infrator, ignorando financiadores.",
    ],
  },
  {
    id: "custodia-audiencia",
    titulo: "Audiência de custódia e presunção de inocência",
    eixo: "Processo penal e direitos fundamentais",
    chance: "Média",
    porQueCai: "Tema clássico de debate entre segurança e garantias, ligado ao CPP e aos direitos humanos.",
    enunciado:
      "Discuta a importância da audiência de custódia para o equilíbrio entre eficiência da persecução penal e garantia de direitos.",
    quesitos: [
      "Explicar a audiência de custódia (CPP, art. 310) e seu prazo de 24 horas.",
      "Citar o Pacto de San José da Costa Rica e a presunção de inocência (CF, art. 5º, LVII).",
      "Tratar da prevenção de tortura e de prisões ilegais.",
      "Propor estrutura e capacitação para evitar o discurso de 'soltura automática'.",
    ],
    repertorio: [
      { ref: "CPP, art. 310", uso: "Audiência de custódia em até 24 horas após a prisão em flagrante." },
      { ref: "CF/88, art. 5º, LVII", uso: "Presunção de inocência." },
      { ref: "Pacto de San José da Costa Rica (art. 7º, 5)", uso: "Direito de ser apresentado sem demora a um juiz." },
      { ref: "Resolução CNJ 213/2015", uso: "Regulamentação da apresentação do preso." },
    ],
    conceitos: ["audiência de custódia", "310", "presunção de inocência", "flagrante", "tortura", "24 horas", "San José", "garantias"],
    tese: "A audiência de custódia protege direitos e qualifica a persecução penal, pois permite o controle imediato da legalidade da prisão sem impedir a medida cautelar necessária.",
    argumentos: [
      "Permite o controle imediato da legalidade da prisão e a identificação de abusos.",
      "Quando bem estruturada, subsidia o juiz a decidir entre liberdade, medida cautelar e prisão preventiva.",
    ],
    proposta:
      "O Judiciário, o Ministério Público e a polícia estruturarem as audiências com atendimento biopsicossocial e informações completas do auto de prisão, para decisões mais seguras.",
    modelo: [
      "A audiência de custódia, prevista no art. 310 do Código de Processo Penal, assegura que o preso em flagrante seja apresentado a um juiz em até 24 horas. Nesse contexto, o instituto equilibra a eficiência da persecução penal e a proteção de direitos, ao permitir o controle imediato da legalidade da prisão.",
      "Em primeiro lugar, a apresentação célere reduz o risco de prisões ilegais e de maus-tratos, em consonância com o Pacto de San José da Costa Rica e com a presunção de inocência, consagrada no art. 5º, LVII, da Constituição Federal. Dessa forma, o Estado demonstra que o poder de prender se submete ao Direito. Cabe lembrar que a apresentação do preso também protege o agente público, pois o relato registrado e a avaliação da integridade física da pessoa presa afastam acusações infundadas e conferem transparência ao ato.",
      "Ademais, a audiência qualifica a decisão judicial, pois o juiz analisa os fatos com informações da polícia, da defesa e do Ministério Público para optar entre a liberdade, as medidas cautelares ou a prisão preventiva. Longe de significar soltura automática, o ato exige fundamentação e depende de um auto de prisão bem instruído. Para que cumpra esse papel, a audiência precisa de estrutura mínima, como sala adequada, acesso prévio da defesa ao auto e presença das instituições envolvidas, sob pena de se tornar mera formalidade.",
      "Portanto, o Judiciário, o Ministério Público e a polícia devem estruturar as audiências com atendimento biopsicossocial e informações completas do flagrante, a fim de garantir decisões mais seguras e preservar a credibilidade do sistema de justiça.",
    ],
    armadilhas: [
      "Dizer que a audiência 'solta bandidos'. O juiz pode converter o flagrante em preventiva.",
      "Esquecer o papel do auto de prisão bem instruído pelo delegado e pelo agente.",
    ],
  },
  {
    id: "etica",
    titulo: "Ética, probidade e corrupção na administração pública",
    eixo: "Ética e Direito Administrativo",
    chance: "Média",
    porQueCai: "Cobra princípios do art. 37 da CF, improbidade e ética policial, comuns em concursos de carreiras de Estado.",
    enunciado:
      "Discorra sobre a importância da ética e dos mecanismos de controle para o combate à corrupção no serviço público.",
    quesitos: [
      "Citar os princípios do art. 37 da CF (LIMPE).",
      "Citar a Lei 8.429/1992 (com redação da Lei 14.230/2021) e a Lei 12.846/2013.",
      "Tratar de transparência, controle interno e externo e canais de denúncia.",
      "Propor educação ética, controle e responsabilização.",
    ],
    repertorio: [
      { ref: "CF/88, art. 37", uso: "Legalidade, impessoalidade, moralidade, publicidade e eficiência." },
      { ref: "Lei 8.429/1992 (Lei 14.230/2021)", uso: "Improbidade administrativa." },
      { ref: "Lei 12.846/2013", uso: "Responsabilização de pessoas jurídicas por atos contra a administração." },
      { ref: "Lei 12.527/2011", uso: "Acesso à informação e transparência." },
    ],
    conceitos: ["moralidade", "improbidade", "art. 37", "transparência", "corrupção", "controle", "8.429", "ética"],
    tese: "O combate à corrupção exige cultura ética e controles efetivos, pois a lei sozinha não impede o desvio sem transparência e responsabilização.",
    argumentos: [
      "A moralidade administrativa é princípio e limite da atuação do agente público.",
      "A transparência e o controle reduzem o espaço para o desvio e fortalecem a confiança social.",
    ],
    proposta:
      "Órgãos públicos ampliarem programas de integridade, canais de denúncia protegidos e a divulgação de dados, e responsabilizarem de forma célere os infratores.",
    modelo: [
      "A corrupção corrói a confiança nas instituições e desvia recursos que deveriam atender à população, o que torna a ética no serviço público condição de legitimidade do Estado. Nesse cenário, o combate ao desvio demanda cultura de integridade e controles efetivos, já que a norma isolada não basta.",
      "Em primeiro lugar, o art. 37 da Constituição Federal submete a administração aos princípios da legalidade, impessoalidade, moralidade, publicidade e eficiência, que funcionam como limites à atuação do agente público. A moralidade, em especial, exige honestidade e lealdade às instituições, mesmo quando a lei não prevê expressamente a conduta. A ética pública, por sua vez, não se limita a evitar o ilícito: ela exige que o servidor oriente suas decisões pelo interesse coletivo, recuse vantagens indevidas e preste contas de seus atos, o que fortalece a credibilidade da instituição.",
      "Ademais, a transparência e o controle reduzem o espaço do desvio. A Lei de Acesso à Informação e a Lei de Improbidade Administrativa, alterada pela Lei 14.230/2021, oferecem instrumentos de fiscalização e de responsabilização, mas sua eficácia depende de órgãos de controle atuantes e de canais de denúncia protegidos. Nesse sentido, a educação continuada em integridade, associada a corregedorias independentes e a sanções proporcionais, cria um ambiente em que a conduta correta é a regra, e o desvio é rapidamente identificado.",
      "Portanto, os órgãos públicos devem ampliar os programas de integridade, proteger os denunciantes e divulgar dados de forma acessível, além de responsabilizar com celeridade os infratores, a fim de consolidar a ética como prática cotidiana na administração.",
    ],
    armadilhas: [
      "Reduzir o tema à punição. Prevenção e cultura de integridade também contam.",
      "Citar a Lei 8.429/1992 sem lembrar que sua redação foi alterada em 2021.",
    ],
  },
  {
    id: "saude-policial",
    titulo: "Saúde mental e valorização do profissional de segurança pública",
    eixo: "Gestão e segurança pública",
    chance: "Média",
    porQueCai: "Tema crescente em políticas de segurança, ligado a qualidade do serviço e a direitos do servidor.",
    enunciado:
      "Analise a importância da saúde mental dos policiais para a qualidade do serviço de segurança e proponha medidas de apoio.",
    quesitos: [
      "Relacionar estresse, risco da atividade e prejuízos ao atendimento.",
      "Citar o direito à saúde (CF, arts. 6º e 196) e a valorização no SUSP (Lei 13.675/2018).",
      "Apontar barreiras (estigma, falta de serviço de apoio).",
      "Propor programas de atenção psicossocial e prevenção.",
    ],
    repertorio: [
      { ref: "CF/88, arts. 6º e 196", uso: "Saúde como direito social e dever do Estado." },
      { ref: "Lei 13.675/2018 (SUSP)", uso: "Diretrizes de valorização profissional e de qualidade de vida (confira os artigos)." },
      { ref: "Princípio da eficiência (CF, art. 37)", uso: "Serviço público de qualidade depende de quem o presta." },
      { ref: "Dignidade da pessoa humana (CF, art. 1º, III)", uso: "Fundamento da proteção ao trabalhador." },
    ],
    conceitos: ["saúde mental", "estresse", "SUSP", "valorização", "atenção psicossocial", "eficiência", "196", "prevenção"],
    tese: "Cuidar da saúde mental do policial é medida de eficiência e de proteção à população, e não benefício secundário.",
    argumentos: [
      "A exposição contínua a risco e a pressão aumentam o adoecimento e reduzem a qualidade do serviço.",
      "O estigma e a ausência de apoio institucional impedem a busca de ajuda.",
    ],
    proposta:
      "Corporações criarem núcleos de atenção psicossocial com acesso sigiloso e acompanhamento preventivo, valorizando o profissional e a qualidade do atendimento.",
    modelo: [
      "O trabalho policial expõe o profissional a situações de risco, tensão e sofrimento que, se não forem acompanhadas, comprometem sua saúde e o serviço prestado. Nesse contexto, a atenção à saúde mental dos agentes de segurança é medida de eficiência pública e de proteção à própria sociedade.",
      "Em primeiro lugar, a exposição contínua à violência e à pressão institucional favorece o adoecimento, o que reduz a atenção, aumenta os conflitos e prejudica o atendimento ao cidadão. A Constituição, ao assegurar a saúde como direito social e dever do Estado, nos arts. 6º e 196, alcança também os servidores que a defendem. Estudos sobre o tema indicam que o acúmulo de plantões, a exposição a cenas de violência e a cobrança por resultados favorecem quadros de esgotamento, o que afeta o convívio familiar, a conduta profissional e a tomada de decisões sob pressão.",
      "Além disso, o estigma em torno do sofrimento psíquico e a falta de apoio institucional impedem muitos profissionais de buscar ajuda. A Lei 13.675/2018, que organiza o Sistema Único de Segurança Pública, reconhece a valorização profissional como diretriz, o que reforça a necessidade de programas permanentes de acompanhamento. Portanto, a prevenção deve incluir a avaliação periódica, a escuta qualificada e o acesso fácil a profissionais de saúde, sem receio de exposição ou de prejuízo à carreira, para que o cuidado ocorra antes do agravamento.",
      "Portanto, as corporações devem criar núcleos de atenção psicossocial com acesso sigiloso e ações de prevenção, a fim de proteger o profissional e elevar a qualidade da segurança pública oferecida à população.",
    ],
    armadilhas: [
      "Culpar o indivíduo. Aponte o dever institucional de cuidado.",
      "Usar linguagem clínica imprecisa. Prefira 'sofrimento psíquico' e 'atenção psicossocial'.",
    ],
  },
  {
    id: "transito",
    titulo: "Violência no trânsito e responsabilização penal",
    eixo: "Legislação especial",
    chance: "Média",
    porQueCai: "O CTB e os crimes de trânsito são cobrados em legislação especial e atingem o cotidiano da população.",
    enunciado:
      "Discorra sobre a violência no trânsito e as medidas de prevenção e responsabilização dos infratores.",
    quesitos: [
      "Citar o Código de Trânsito (Lei 9.503/1997) e os crimes dos arts. 302 e 303.",
      "Tratar da combinação entre álcool e direção (art. 306).",
      "Equilibrar punição, fiscalização e educação.",
      "Propor ação concreta (fiscalização, campanhas, melhoria da infraestrutura).",
    ],
    repertorio: [
      { ref: "Lei 9.503/1997 (CTB), arts. 302, 303 e 306", uso: "Homicídio culposo, lesão corporal culposa e embriaguez ao volante." },
      { ref: "Lei 13.546/2017", uso: "Endureceu as penas para crimes de trânsito com embriaguez e morte." },
      { ref: "CF/88, art. 144, §10", uso: "Segurança viária como parte da segurança pública." },
      { ref: "Princípio da prevenção", uso: "Educação e fiscalização como ferramentas centrais." },
    ],
    conceitos: ["trânsito", "CTB", "embriaguez", "302", "306", "fiscalização", "educação", "segurança viária"],
    tese: "A redução da violência no trânsito exige combinar fiscalização constante, educação e responsabilização proporcional, e não apenas penas severas.",
    argumentos: [
      "A combinação entre álcool e direção e o excesso de velocidade são causas recorrentes de mortes.",
      "A sensação de impunidade e a fiscalização insuficiente reduzem o efeito dissuasório da lei.",
    ],
    proposta:
      "Órgãos de trânsito e polícia intensificarem a fiscalização e as campanhas educativas, com tecnologia de monitoramento, para reduzir as mortes e reforçar a prevenção.",
    modelo: [
      "A violência no trânsito responde por grande número de mortes e de lesões graves no país, o que a torna problema de segurança e de saúde pública. Nesse contexto, a redução desse quadro exige fiscalização constante, educação e responsabilização proporcional dos infratores.",
      "Em primeiro lugar, a combinação entre álcool e direção, tipificada no art. 306 do Código de Trânsito, e o excesso de velocidade figuram entre as causas mais recorrentes de acidentes graves. Mesmo com o endurecimento das penas pela Lei 13.546/2017, os números persistem, o que mostra que a pena severa, isolada, não basta. Ressalte-se que o impacto das mortes e das sequelas recai sobre pessoas em idade produtiva, o que gera custos para o sistema de saúde e para a previdência, além do sofrimento das famílias, de modo que o problema ultrapassa o campo penal.",
      "Ademais, a fiscalização insuficiente e a sensação de impunidade reduzem o efeito dissuasório da lei. Sem presença efetiva dos agentes e sem tecnologia de monitoramento, o motorista tende a subestimar o risco de ser flagrado, o que perpetua condutas perigosas. Dessa maneira, a melhoria da sinalização, a fiscalização eletrônica e a educação para o trânsito desde a escola formam um conjunto que previne o dano antes que a norma penal precise ser aplicada.",
      "Portanto, os órgãos de trânsito e a polícia devem intensificar a fiscalização e as campanhas educativas, com apoio de tecnologia, a fim de reduzir as mortes e consolidar a segurança viária como dever compartilhado. Com essas ações combinadas, o país reduz o sofrimento das famílias, diminui os custos públicos e cumpre o dever constitucional de proteger a vida de quem circula nas vias.",
    ],
    armadilhas: [
      "Defender só o aumento de pena. A banca valoriza prevenção e fiscalização.",
      "Misturar infração administrativa com crime de trânsito.",
    ],
  },
];

export const PLANO_TREINO = [
  { semana: "Semana 1", foco: "Estrutura e critérios", tarefa: "Estude o passo a passo e um esqueleto. Reescreva a introdução de 3 temas usando a fórmula contexto + tese + argumentos." },
  { semana: "Semana 2", foco: "Repertório legal", tarefa: "Leia 4 temas (facções, mulher, ciber, fronteira). Anote as bases legais e escreva 2 redações completas." },
  { semana: "Semana 3", foco: "Coesão e conectivos", tarefa: "Escreva 2 redações por semana, variando os esqueletos. Use a tabela de conectivos e a conferência automática." },
  { semana: "Semana 4", foco: "Tempo de prova", tarefa: "Treine em modo prova (40 minutos, 30 linhas). Corrija os erros formais mais frequentes." },
  { semana: "Semana 5 em diante", foco: "Ciclo", tarefa: "1 redação por semana com tema novo, revisão pelo checklist e reescrita da conclusão com proposta mais completa." },
] as const;
