import type { VisualCard } from "./visualCards";

/**
 * Direito Constitucional (art. 5º) e Direito Administrativo (organização
 * administrativa): peças de texto geradas com Claude a partir do material de
 * estudo enviado pelo dono da plataforma. Texto conferido na CF/88; exemplos
 * e questões são inéditos.
 */
const G = "claude" as const;
const ART5 = { area: "const", topic: "const_dir", sub: "Art. 5º: temas que mais caem", generatedWith: G } as const;
const ORG = { area: "dadm", topic: "dadm_org", sub: "Administração direta e indireta", generatedWith: G } as const;

export const DIREITO_CARDS: VisualCard[] = [
  {
    ...ART5,
    id: "pkg-const-art5-postit-domicilio",
    kind: "postit",
    title: "Pegadinha: casa, dia e noite",
    alt: "Post-it sobre inviolabilidade de domicílio: flagrante, desastre e socorro a qualquer hora e ordem judicial somente durante o dia.",
    caption: "Flagrante, desastre e socorro: 24 horas. Mandado de busca: só de dia.",
    order: 10,
    body: [
      {
        h: "Art. 5º, XI",
        items: [
          "Regra: a casa é asilo inviolável; ninguém entra sem consentimento do morador.",
          "Sem consentimento, de dia ou de noite: flagrante delito, desastre ou prestar socorro.",
          "Por determinação judicial (mandado de busca): somente durante o dia.",
        ],
        alert: "A banca troca “durante o dia” por “a qualquer hora” na hipótese do mandado. Domicílio é conceito amplo: abrange também escritório e consultório.",
      },
    ],
  },
  {
    ...ART5,
    id: "pkg-const-art5-postit-cpi-interceptacao",
    kind: "postit",
    title: "Pegadinha: CPI e sigilo telefônico",
    alt: "Post-it: a CPI pode quebrar sigilo de dados telefônicos, mas não pode determinar interceptação de conversas, que depende de ordem judicial.",
    caption: "CPI pede registros de ligações. Interceptar a conversa, só o juiz.",
    order: 11,
    body: [
      {
        h: "Art. 5º, XII",
        items: [
          "A interceptação telefônica depende de ordem judicial, para investigação criminal ou instrução processual penal.",
          "A CPI tem poderes de investigação próprios das autoridades judiciais (art. 58, § 3º).",
          "Por isso a CPI pode determinar a quebra do sigilo de dados telefônicos, como o histórico de chamadas.",
        ],
        alert: "A CPI não pode determinar interceptação das conversas, nem busca domiciliar: essas medidas são reservadas ao juiz.",
      },
    ],
  },
  {
    ...ART5,
    id: "pkg-const-art5-postit-reuniao",
    kind: "postit",
    title: "Pegadinha: reunião exige aviso, não autorização",
    alt: "Post-it sobre liberdade de reunião: pacífica, sem armas, em local aberto, sem autorização, com prévio aviso.",
    caption: "Aviso prévio sim, autorização não.",
    order: 12,
    body: [
      {
        h: "Art. 5º, XVI",
        items: [
          "Todos podem reunir-se pacificamente, sem armas, em locais abertos ao público.",
          "Não depende de autorização.",
          "Exige-se prévio aviso à autoridade competente.",
          "A reunião não pode frustrar outra anteriormente convocada para o mesmo local.",
        ],
        alert: "“Depende de autorização da autoridade” é alternativa errada. O aviso existe para a autoridade organizar a segurança e evitar duas reuniões no mesmo local.",
      },
    ],
  },
  {
    ...ART5,
    id: "pkg-const-art5-postit-associacao",
    kind: "postit",
    title: "Pegadinha: suspender × dissolver associação",
    alt: "Post-it: associação só pode ser suspensa por decisão judicial e só pode ser dissolvida por decisão judicial transitada em julgado.",
    caption: "Suspender: decisão judicial. Dissolver: decisão judicial transitada em julgado.",
    order: 13,
    body: [
      {
        h: "Art. 5º, XVII a XXI",
        items: [
          "A criação de associações e cooperativas independe de autorização, e o Estado não pode interferir no funcionamento.",
          "Suspender atividades: decisão judicial.",
          "Dissolver compulsoriamente: decisão judicial com trânsito em julgado.",
          "Ninguém é obrigado a associar-se ou a permanecer associado.",
          "É vedada a associação de caráter paramilitar.",
        ],
        alert: "A banca inverte as exigências: o trânsito em julgado vale para dissolver, não para suspender.",
      },
    ],
  },
  {
    ...ART5,
    id: "pkg-const-art5-postit-anonimato",
    kind: "postit",
    title: "Pegadinha: livre, mas sem anonimato",
    alt: "Post-it sobre manifestação do pensamento livre com anonimato vedado e direito de resposta proporcional ao agravo.",
    caption: "Pensamento livre, anonimato proibido, resposta proporcional ao agravo.",
    order: 14,
    body: [
      {
        h: "Art. 5º, IV e V",
        items: [
          "É livre a manifestação do pensamento, vedado o anonimato.",
          "É assegurado o direito de resposta, proporcional ao agravo.",
          "A resposta não afasta a indenização por dano material, moral ou à imagem.",
        ],
        alert: "Para o trabalho policial: o STF admite que a denúncia anônima motive diligências preliminares de verificação, mas ela não serve como prova nem como único fundamento de medidas invasivas.",
      },
    ],
  },
  {
    ...ART5,
    id: "pkg-const-art5-tabela-temas",
    kind: "tabela",
    title: "Tabela: regra e exceção dos cinco temas",
    alt: "Tabela com domicílio, comunicações, reunião, associação e anonimato, mostrando a regra, a exceção e quem decide.",
    caption: "Cada tema tem uma regra, uma exceção e uma autoridade.",
    order: 15,
    body: [
      {
        h: "Art. 5º em cinco linhas",
        table: {
          head: ["Tema", "Regra", "Exceção ou limite", "Quem decide"],
          rows: [
            ["Domicílio (XI)", "Inviolável sem consentimento do morador", "Flagrante, desastre e socorro: a qualquer hora", "Juiz: só de dia"],
            ["Comunicações (XII)", "Sigilo de correspondência, telégrafo, dados e telefone", "Interceptação telefônica para investigação ou processo penal", "Juiz"],
            ["Reunião (XVI)", "Livre, pacífica, sem armas, em local aberto", "Prévio aviso; não frustrar reunião já convocada", "Ninguém autoriza"],
            ["Associação (XVII a XXI)", "Criação livre, sem interferência do Estado", "Suspensão e dissolução só por decisão judicial", "Juiz (dissolução: trânsito em julgado)"],
            ["Pensamento (IV e V)", "Manifestação livre", "Anonimato vedado; direito de resposta", "Judiciário, se houver ofensa"],
          ],
        },
      },
    ],
  },
  {
    ...ART5,
    id: "pkg-const-art5-interativo-quiz",
    kind: "interativo",
    title: "Art. 5º: pode ou não pode?",
    alt: "Seis perguntas rápidas sobre domicílio, sigilo telefônico, reunião, associação e anonimato, com a resposta logo abaixo.",
    caption: "Decida de cabeça e confira o fundamento.",
    order: 16,
    body: [
      {
        h: "Seis situações de plantão",
        p: "Responda cada pergunta antes de abrir a resposta.",
        qa: [
          { q: "Às 22h, a polícia tem mandado de busca para uma casa. Pode entrar sem consentimento do morador?", a: "Não. A ordem judicial só autoriza a entrada durante o dia (art. 5º, XI)." },
          { q: "Às 3h, ouve-se pedido de socorro vindo de dentro da casa. Pode entrar?", a: "Pode. Prestar socorro permite entrar a qualquer hora, sem consentimento." },
          { q: "A CPI pode determinar a quebra do sigilo do histórico de chamadas de um investigado?", a: "Pode. Mas não pode determinar a interceptação das conversas, que exige ordem judicial." },
          { q: "Um grupo quer fazer uma passeata pacífica em praça pública. Precisa de autorização?", a: "Não. Basta o prévio aviso à autoridade competente (art. 5º, XVI)." },
          { q: "Para dissolver compulsoriamente uma associação, basta decisão judicial?", a: "Não. É preciso decisão judicial transitada em julgado. Para suspender, basta decisão judicial." },
          { q: "Uma carta sem assinatura pode ser usada como manifestação protegida pela Constituição?", a: "Não. É livre a manifestação do pensamento, mas o anonimato é vedado (art. 5º, IV)." },
        ],
      },
    ],
  },
  {
    ...ART5,
    id: "pkg-const-art5-fluxograma-casa",
    kind: "fluxograma",
    title: "Fluxograma: posso entrar nesta casa?",
    alt: "Fluxograma de decisão sobre entrada em domicílio: consentimento, flagrante, desastre, socorro e mandado judicial durante o dia.",
    caption: "Consentimento, emergência ou mandado de dia. Fora disso, não entre.",
    order: 17,
    body: [
      {
        h: "Caminho da decisão",
        steps: [
          "O morador consentiu a entrada? Então pode entrar, a qualquer hora.",
          "Há flagrante delito, desastre ou pedido de socorro? Então pode entrar, de dia ou de noite.",
          "Há mandado judicial de busca? Então pode entrar, mas somente durante o dia.",
          "Nenhuma das hipóteses ocorre? Não entre: seria violação de domicílio.",
        ],
        alert: "Local de trabalho, consultório e quarto de hotel ocupado também são protegidos como domicílio.",
      },
    ],
  },
  {
    ...ART5,
    id: "pkg-const-art5-checklist",
    kind: "checklist",
    title: "Checklist: Art. 5º que mais cai",
    alt: "Checklist de revisão dos cinco temas do artigo quinto: domicílio, comunicações, reunião, associação e anonimato.",
    caption: "Marque o que já domina e treine questões do restante.",
    order: 18,
    body: [
      {
        h: "Revise nesta ordem",
        check: [
          "Sei as três exceções para entrar na casa sem consentimento",
          "Sei que o mandado de busca só vale durante o dia",
          "Sei a diferença entre quebrar sigilo de dados e interceptar conversa",
          "Sei que reunião exige aviso, não autorização",
          "Sei a diferença entre suspender e dissolver associação",
          "Sei que anonimato é vedado e que há direito de resposta proporcional",
        ],
      },
      { alert: "Feche o checklist resolvendo questões do assunto e anote os erros no caderno." },
    ],
  },
  {
    ...ORG,
    id: "pkg-dadm-org-postit-direta-indireta",
    kind: "postit",
    title: "Pegadinha: autarquia é indireta",
    alt: "Post-it sobre administração direta formada por entes políticos e administração indireta formada por autarquias, fundações, empresas públicas e sociedades de economia mista.",
    caption: "Direta: MEDU. Indireta: FASE.",
    order: 10,
    body: [
      {
        h: "Decorando com os dois mnemônicos",
        items: [
          "Direta, MEDU: Municípios, Estados, Distrito Federal e União.",
          "Indireta, FASE: Fundações públicas, Autarquias, Sociedades de economia mista e Empresas públicas.",
          "A indireta tem personalidade jurídica própria e é criada ou autorizada por lei.",
        ],
        alert: "Tecnicamente, a administração direta é o conjunto de órgãos do ente político. Os órgãos (ministérios, secretarias) não têm personalidade jurídica própria; quem a tem é o ente.",
      },
    ],
  },
  {
    ...ORG,
    id: "pkg-dadm-org-postit-desconcentracao",
    kind: "postit",
    title: "Pegadinha: desconcentração × descentralização",
    alt: "Post-it diferenciando desconcentração, que distribui competências entre órgãos da mesma pessoa jurídica, de descentralização, que transfere para outra pessoa jurídica.",
    caption: "Desconcentração: dentro da mesma pessoa. Descentralização: para outra pessoa.",
    order: 11,
    body: [
      {
        h: "Dois conceitos que a banca troca",
        items: [
          "Desconcentração: distribuição de competências entre órgãos da mesma pessoa jurídica. Há hierarquia.",
          "Descentralização: transferência de competências para outra pessoa jurídica. É o que cria a administração indireta.",
        ],
        alert: "Dica: DesCONcentração é CONcentrar menos dentro da casa. Descentralização sai da casa para outra pessoa.",
      },
    ],
  },
  {
    ...ORG,
    id: "pkg-dadm-org-tabela-indireta",
    kind: "tabela",
    title: "Tabela: as quatro entidades da administração indireta",
    alt: "Tabela comparando fundação pública, autarquia, sociedade de economia mista e empresa pública quanto a natureza, capital e criação.",
    caption: "FASE em quatro linhas: natureza, capital e criação.",
    order: 12,
    body: [
      {
        h: "FASE comparada",
        table: {
          head: ["Entidade", "Natureza e capital", "Criação"],
          rows: [
            ["Fundação pública", "Patrimônio destinado a uma finalidade; pode ter personalidade de direito público ou privado", "Lei autoriza; lei complementar define as áreas de atuação"],
            ["Autarquia", "Pessoa jurídica de direito público", "Criada por lei específica"],
            ["Sociedade de economia mista", "Sociedade anônima, capital público e privado, com maioria votante do poder público", "Lei autoriza a instituição"],
            ["Empresa pública", "Capital exclusivamente público; qualquer forma societária", "Lei autoriza a instituição"],
          ],
        },
      },
      { alert: "Base: CF, art. 37, XIX. A lei específica cria a autarquia; para as demais, ela apenas autoriza a instituição." },
    ],
  },
  {
    ...ORG,
    id: "pkg-dadm-org-fluxograma",
    kind: "fluxograma",
    title: "Fluxograma: direta ou indireta?",
    alt: "Fluxograma de decisão para classificar um órgão ou entidade como administração direta ou indireta, a partir da personalidade jurídica própria.",
    caption: "Pergunte: tem personalidade jurídica própria?",
    order: 13,
    body: [
      {
        h: "Caminho da decisão",
        steps: [
          "É o próprio ente político (União, Estado, DF ou Município) ou um órgão dele, como ministério ou secretaria? Então é administração direta.",
          "É uma entidade com personalidade jurídica própria, criada ou autorizada por lei? Então é administração indireta.",
          "Qual é a entidade? Fundação pública, autarquia, sociedade de economia mista ou empresa pública, a regra FASE.",
          "Outra entidade que não esteja nessas quatro? Não é administração indireta, como uma entidade privada sem vínculo legal ao ente.",
        ],
        alert: "Controle da indireta: é de vinculação (supervisão), não de subordinação hierárquica.",
      },
    ],
  },
  {
    ...ORG,
    id: "pkg-dadm-org-interativo-quiz",
    kind: "interativo",
    title: "Administração direta e indireta: classifique",
    alt: "Cinco perguntas rápidas para classificar entidades como administração direta ou indireta, com a resposta logo abaixo.",
    caption: "Classifique e confira o fundamento.",
    order: 14,
    body: [
      {
        h: "Cinco classificações",
        p: "Decida primeiro e só depois abra a resposta.",
        qa: [
          { q: "Um ministério da União é administração direta ou indireta?", a: "Direta. É órgão do ente político e não tem personalidade jurídica própria." },
          { q: "Uma autarquia federal é direta ou indireta?", a: "Indireta. É pessoa jurídica de direito público, criada por lei específica." },
          { q: "Uma sociedade de economia mista tem capital totalmente público?", a: "Não. O capital é público e privado, com maioria das ações com direito a voto pertencentes ao poder público." },
          { q: "Qual a diferença de capital entre empresa pública e sociedade de economia mista?", a: "Empresa pública: capital exclusivamente público. Sociedade de economia mista: capital misto." },
          { q: "Quem cria uma fundação pública?", a: "A lei autoriza a instituição, e a lei complementar define as áreas de atuação (CF, art. 37, XIX)." },
        ],
      },
    ],
  },
  {
    ...ORG,
    id: "pkg-dadm-org-checklist",
    kind: "checklist",
    title: "Checklist: administração direta e indireta",
    alt: "Checklist de revisão de administração direta e indireta, MEDU, FASE, criação por lei e descentralização.",
    caption: "Marque o que já domina e treine questões.",
    order: 15,
    body: [
      {
        h: "Revise nesta ordem",
        check: [
          "Sei decorar MEDU e FASE e dizer o que cada letra significa",
          "Sei que órgãos da direta não têm personalidade jurídica própria",
          "Sei que a indireta tem personalidade jurídica própria e é criada ou autorizada por lei",
          "Sei a diferença de capital entre empresa pública e sociedade de economia mista",
          "Sei diferenciar desconcentração de descentralização",
          "Sei que autarquia é criada por lei específica",
        ],
      },
      { alert: "Feche o checklist resolvendo questões de organização administrativa." },
    ],
  },
];
