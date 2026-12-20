import type { VisualCard } from "./visualCards";

/**
 * Concordância nominal (Língua Portuguesa, assunto port_conc): peças de texto
 * geradas com Claude a partir do material de estudo enviado pelo dono da
 * plataforma. Exemplos e questão são inéditos; a norma-padrão foi conferida.
 */
const G = "claude" as const;
const base = { area: "port", topic: "port_conc", generatedWith: G } as const;

export const CONCORDANCIA_CARDS: VisualCard[] = [
  {
    ...base,
    id: "pkg-port-conc-postit-meio-bastante",
    kind: "postit",
    title: "Pegadinha: meio × meia, bastante × bastantes",
    alt: "Post-it explicando que meio e bastante não variam quando são advérbios e variam quando acompanham um nome.",
    caption: "Modifica verbo ou adjetivo: não varia. Acompanha nome: concorda.",
    order: 5,
    body: [
      {
        h: "Antes de flexionar, pergunte o que a palavra modifica",
        items: [
          "Ela está meio nervosa. Meio = um pouco (advérbio): não varia.",
          "Esperei meia hora. Meia = metade (numeral): concorda com hora.",
          "Treinamos bastante. Bastante = muito (advérbio): não varia.",
          "Resolvi bastantes questões. Bastantes = muitas: concorda com questões.",
        ],
        alert: "Teste rápido: se cabe “um pouco” ou “muito” no lugar, não varia. Se cabe “metade”, “muitos” ou “muitas”, concorda.",
      },
    ],
  },
  {
    ...base,
    id: "pkg-port-conc-postit-proibido-entrada",
    kind: "postit",
    title: "Pegadinha: proibido entrada × proibida a entrada",
    alt: "Post-it sobre expressões com o verbo ser: sem determinante o adjetivo fica invariável e com artigo ele concorda com o substantivo.",
    caption: "Sem artigo, fica no masculino singular. Com artigo, concorda.",
    order: 6,
    body: [
      {
        h: "O artigo muda a regra",
        items: [
          "É proibido entrada de animais. Sentido geral, sem artigo: forma invariável.",
          "É proibida a entrada de animais. Com artigo, concorda com entrada.",
          "Paciência é necessário. Sem determinante, o adjetivo não varia.",
          "A paciência é necessária. Com artigo, concorda com paciência.",
        ],
        alert: "Se a questão trouxer o artigo antes do nome, a única forma segura é a concordância. Sem artigo, leia as alternativas com cuidado: a banca pode aceitar as duas formas.",
      },
    ],
  },
  {
    ...base,
    id: "pkg-port-conc-postit-menos",
    kind: "postit",
    title: "Pegadinha: menos nunca varia",
    alt: "Post-it: menos é invariável; a forma menas não existe na norma-padrão.",
    caption: "Menos provas, menos horas. Nunca “menas”.",
    order: 7,
    body: [
      {
        h: "Palavra que não muda",
        items: ["Menos provas, menos dúvidas, menos horas.", "Menos é invariável, mesmo diante de nome feminino."],
        alert: "“Menas” não existe na norma-padrão. A banca usa a forma errada como alternativa para derrubar o candidato apressado.",
      },
    ],
  },
  {
    ...base,
    id: "pkg-port-conc-interativo-qual-forma",
    kind: "interativo",
    title: "Concordância nominal: qual forma?",
    alt: "Cinco perguntas rápidas sobre meio e meia, proibido e proibida, setor público e o privado, bastante e menos, com a resposta logo abaixo.",
    caption: "Responda de cabeça, depois confira o motivo.",
    order: 8,
    body: [
      {
        h: "Cinco decisões que a banca repete",
        p: "Para cada frase, decida primeiro e só depois abra a resposta.",
        qa: [
          { q: "“Esperei ___ hora na fila.” Meio ou meia?", a: "Meia. É numeral (metade) e concorda com hora." },
          { q: "“Ela está ___ cansada.” Meio ou meia?", a: "Meio. É advérbio (um pouco) e não varia." },
          { q: "“É ___ a entrada de armas.” Proibido ou proibida?", a: "Proibida. Há o artigo “a”, então o termo concorda com entrada." },
          { q: "Por que se diz “O setor público e o privado formaram parceria”, com setor no singular?", a: "O artigo antes do segundo adjetivo mostra que há um setor de cada tipo, então o nome fica no singular. Sem o segundo artigo, usa-se o plural: os setores público e privado." },
          { q: "“Comprei ___ canetas.” Menos ou menas?", a: "Menos. A palavra é invariável e “menas” não existe na norma-padrão." },
        ],
      },
      { h: "Para fixar", alert: "Palavra que acompanha um nome concorda com ele. Advérbio que modifica verbo ou adjetivo não varia." },
    ],
  },
  {
    ...base,
    id: "pkg-port-conc-fluxograma-adjetivo",
    kind: "fluxograma",
    title: "Fluxograma: como concordar a palavra",
    alt: "Fluxograma de decisão para concordância nominal: advérbio, um nome, dois nomes com a palavra depois ou antes, e o artigo repetido.",
    caption: "Siga a ordem: o que a palavra modifica, quantos nomes e onde ela está.",
    order: 9,
    body: [
      {
        h: "Caminho da decisão",
        steps: [
          "A palavra modifica verbo, adjetivo ou advérbio? Então é advérbio e não varia: Ela está meio nervosa. Treinamos bastante.",
          "Acompanha um só nome? Concorda em gênero e número: as novas fichas.",
          "Há dois ou mais nomes e a palavra vem depois? Concorda com o conjunto (plural, masculino se os gêneros forem diferentes) ou com o mais próximo, conforme o sentido.",
          "A palavra vem antes dos nomes? Em regra, concorda com o mais próximo: as velhas gramáticas e manuais.",
          "Os nomes são de pessoas ou parentes? A palavra vai para o masculino plural: queridos pai e mãe.",
          "Há um artigo antes do segundo adjetivo? O nome fica no singular: o setor público e o privado.",
        ],
        alert: "Dois nomes não obrigam a concordar com o último. Leia o sentido: “frango e carne bovina” qualifica só a carne.",
      },
    ],
  },
  {
    ...base,
    id: "pkg-port-conc-tabela-palavras",
    kind: "tabela",
    title: "Tabela: palavras que confundem",
    alt: "Tabela com meio, bastante, caro, só, anexo, menos, quite e obrigado, indicando quando variam e quando não variam.",
    caption: "Mesma palavra, duas funções: o contexto decide.",
    order: 10,
    body: [
      {
        h: "Varia ou não varia?",
        table: {
          head: ["Palavra", "Varia quando…", "Não varia quando…"],
          rows: [
            ["meio", "É numeral (metade): meia hora", "É advérbio (um pouco): meio nervosa"],
            ["bastante", "Equivale a muito(s): bastantes provas", "É advérbio: estudou bastante"],
            ["caro", "É adjetivo: as peças são caras", "É advérbio: as peças custam caro"],
            ["só", "É adjetivo (sozinho): ficaram sós", "É advérbio (apenas): só elas chegaram"],
            ["anexo", "É adjetivo: seguem anexas as fotos", "Na locução em anexo: seguem em anexo as fotos"],
            ["quite", "Sempre concorda: estamos quites", "—"],
            ["obrigado", "Concorda com quem fala: obrigada", "—"],
            ["menos", "—", "Sempre invariável: menos dúvidas"],
          ],
        },
      },
    ],
  },
  {
    ...base,
    id: "pkg-port-conc-comparativo-posicao",
    kind: "comparativo",
    title: "Comparativo: palavra depois × antes dos nomes",
    alt: "Comparativo entre a concordância de uma palavra que vem depois de dois nomes e a de uma palavra que vem antes deles.",
    caption: "Depois: conjunto ou mais próximo. Antes: em regra, o mais próximo.",
    order: 11,
    body: [
      {
        h: "A posição muda a regra",
        table: {
          head: ["", "Depois dos nomes", "Antes dos nomes"],
          rows: [
            ["Regra", "Com o conjunto ou com o mais próximo", "Em regra, com o mais próximo"],
            ["Exemplo", "Os alunos e as alunas atentos / atentas", "As velhas gramáticas e manuais"],
            ["Gêneros diferentes", "No conjunto, masculino plural", "Segue o mais próximo"],
            ["Exceção", "—", "Pessoas e parentes: queridos pai e mãe"],
          ],
        },
      },
      { h: "Veredito", p: "Se a palavra vem depois, há duas saídas corretas. Se vem antes, concorde com o nome mais próximo, salvo nomes de pessoas e parentes." },
    ],
  },
  {
    ...base,
    id: "pkg-port-conc-checklist-revisao",
    kind: "checklist",
    title: "Checklist: revisão de concordância nominal",
    alt: "Checklist de revisão com advérbios, adjetivos, dois nomes, artigo repetido e expressões com o verbo ser.",
    caption: "Marque o que já domina e treine questões do que faltar.",
    order: 12,
    body: [
      {
        h: "Revise nesta ordem",
        check: [
          "Sei diferenciar meio e meia, bastante e bastantes",
          "Lembro que caro, só e anexo mudam de função conforme o contexto",
          "Sei que quite concorda sempre e que menos nunca varia",
          "Sei concordar a palavra antes e depois de dois nomes",
          "Reconheço nomes de pessoas e parentes (queridos pai e mãe)",
          "Entendo o artigo repetido (o setor público e o privado)",
          "Sei a regra de proibido entrada × proibida a entrada",
        ],
      },
      { alert: "Marcar a lista não prova domínio. Feche o bloco resolvendo questões de concordância nominal e anote os erros no caderno." },
    ],
  },
  {
    ...base,
    id: "pkg-port-conc-exemplo-questao",
    kind: "exemplo",
    title: "Exemplo resolvido: assinale a frase correta",
    alt: "Questão original de concordância nominal com quatro alternativas e resolução comentada, com gabarito C.",
    caption: "Elimine pela função da palavra, não pelo som da frase.",
    order: 13,
    body: [
      {
        h: "Qual frase respeita a norma-padrão?",
        p: "A) As cópias seguem anexo ao ofício. B) Ela está meia nervosa com o resultado. C) Foi proibida a entrada de visitantes. D) Menas provas serão aplicadas hoje.",
        steps: [
          "A: anexo modifica cópias (plural feminino). O correto seria seguem anexas. Errada.",
          "B: meio modifica nervosa e é advérbio (um pouco). O correto é meio nervosa. Errada.",
          "C: com o artigo “a”, proibida concorda com entrada. Certa.",
          "D: “menas” não existe; menos é invariável. Errada.",
          "Gabarito: C.",
        ],
      },
    ],
  },
];
