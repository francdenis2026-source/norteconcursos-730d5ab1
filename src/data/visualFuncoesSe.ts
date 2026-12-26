import type { VisualCard } from "./visualCards";

const base = { area: "port", generatedWith: "gpt", sub: "Funções do se" } as const;
const sintaxe = { ...base, topic: "port_sint" } as const;
const concordancia = { ...base, topic: "port_conc" } as const;
const arte = { signedImage: true } as const;

export const FUNCOES_SE: VisualCard[] = [
  {
    ...sintaxe,
    ...arte,
    id: "nc-mapa-port-funcoes-se",
    kind: "esquema",
    title: "Funções do “se”: nove usos em contexto",
    image: "/media/visuais/port/funcoes-se-mapa.webp",
    order: 1,
    alt: "Mapa com nove usos. Índice de indeterminação: Precisa-se de ajuda. Apassivador: Vendem-se livros. Reflexivo: Ana se penteou. Recíproco: Os irmãos se abraçaram. Condicional: Se chover, fico em casa. Integrante: Não sei se ele vem. Causal: Se já sabia, por que não avisou? Parte integrante do verbo: Ela se arrependeu. Realce: Ele foi-se embora.",
    caption: "Leia a frase inteira. O “se” pode ligar orações, acompanhar um verbo ou indicar quem recebe a ação. Compare as funções nos post-its e teste sua resposta na ficha.",
  },
  {
    ...sintaxe,
    ...arte,
    id: "nc-postit-port-se-conjuncoes",
    kind: "postit",
    title: "O “se” indica condição ou introduz uma dúvida?",
    image: "/media/visuais/port/funcoes-se-conjuncoes.webp",
    order: 2,
    alt: "Não sei se ele vem: a oração se ele vem completa o verbo saber. Se chover, fico em casa: a chuva é a condição. Substitua a oração inteira por isso ou reformule com caso.",
    caption: "Em “Não sei se ele vem”, a pergunta indireta é o objeto direto de “sei”. Em “Se chover, fico em casa”, a oração exprime uma condição. Ao usar “caso”, ajuste o verbo: caso chova.",
  },
  {
    ...sintaxe,
    ...arte,
    id: "nc-postit-port-se-pronomes",
    kind: "postit",
    title: "Reflexivo, recíproco ou parte do verbo?",
    image: "/media/visuais/port/funcoes-se-pronomes.webp",
    order: 3,
    alt: "Espelho: Ana se penteou, ação reflexiva. Setas opostas: os colegas se cumprimentaram, ação recíproca. Dicionário: Ana se arrependeu, o se integra o verbo arrepender-se.",
    caption: "Experimente “a si mesmo” ou “um ao outro”. Em “Ana se arrependeu”, nenhuma troca funciona: o verbo é arrepender-se. O plural sozinho não prova reciprocidade.",
  },
  {
    ...sintaxe,
    id: "nc-ficha-port-funcoes-se",
    kind: "ficha",
    title: "Funções do “se”: 9 exemplos comentados",
    order: 5,
    alt: "Ficha de revisão com nove frases inéditas e respostas que explicam como reconhecer cada função do se.",
    body: [
      {
        h: "O verbo concorda com quem?",
        qa: [
          { q: "“Divulgaram-se as notas.” A troca por “Divulgou-se as notas” mantém a correção?", a: "Não. O “se” é pronome apassivador. Na voz passiva analítica, “As notas foram divulgadas”. As notas são o sujeito paciente, por isso o verbo fica no plural." },
          { q: "“Precisa-se de peritos.” Por que “peritos” não põe o verbo no plural?", a: "Quem precisa, precisa de algo ou de alguém. “De peritos” é objeto indireto, não sujeito. O “se” é índice de indeterminação do sujeito (IIS). O verbo fica na 3ª pessoa do singular. Compare com o verbo intransitivo em “Trabalha-se muito”." },
        ],
      },
      {
        h: "O que liga as duas orações?",
        qa: [
          { q: "“A comissão perguntou se houve recurso.” O “se” indica condição?", a: "Não. É conjunção integrante. A comissão perguntou o quê? Isso. A oração inteira “se houve recurso” completa o verbo e funciona como objeto direto." },
          { q: "“Se houver recurso, a comissão o analisará.” Qual é a relação?", a: "Condição. A análise depende da existência de recurso. A conjunção é condicional: “Caso haja recurso, a comissão o analisará.”" },
          { q: "“Se o prazo já terminou, por que ainda aceitam inscrições?” O contexto confirma que o prazo terminou. Qual é o sentido?", a: "Causa ou justificativa. O fato já confirmado motiva a pergunta: “Já que o prazo terminou, por que ainda aceitam inscrições?” Sem esse contexto, também caberia uma leitura condicional." },
        ],
      },
      {
        h: "Ação, verbo ou ênfase?",
        qa: [
          { q: "“O atleta se feriu no treino.” A ação recai sobre quem?", a: "Sobre o próprio atleta. O pronome é reflexivo: ele feriu a si mesmo. Na frase, o “se” funciona como objeto direto." },
          { q: "“Os dois finalistas se abraçaram.” Qual é o sentido da ação?", a: "Recíproco. Cada finalista abraçou o outro. A expressão “um ao outro” explicita a troca de ações." },
          { q: "“A candidata se queixou do atraso.” É possível retirar o “se” e manter a construção?", a: "Não. O verbo é queixar-se de algo. O “se” é parte integrante do verbo, não equivale a “a si mesma”." },
          { q: "“O visitante foi-se embora.” O que muda em “O visitante foi embora”?", a: "O fato permanece: o visitante saiu. Nesse uso, o “se” é partícula de realce ou expletiva. Compare com “queixou-se”, em que a retirada prejudica a construção." },
        ],
      },
    ],
  },
  {
    ...sintaxe,
    id: "nc-comparativo-port-funcoes-se",
    kind: "comparativo",
    title: "Funções do “se”: regras, exemplos e testes",
    order: 4,
    alt: "Quadro de revisão das nove funções do se. Compara a concordância, o sentido das conjunções, a direção da ação e o efeito de retirar o pronome.",
    body: [
      {
        h: "O verbo concorda com um sujeito?",
        table: {
          head: ["Critério", "Índice de indeterminação do sujeito (IIS)", "Pronome apassivador (PA)"],
          rows: [
            ["Função", "Não identifica quem pratica a ação ou apresenta a característica.", "Forma a voz passiva sintética. O sujeito recebe a ação."],
            ["Verbo", "Intransitivo (VI), transitivo indireto (VTI) ou de ligação (VL).", "Transitivo direto (VTD) ou transitivo direto e indireto (VTDI)."],
            ["Concordância", "3ª pessoa do singular: precisa-se de soldados.", "Acompanha o sujeito paciente: aluga-se uma casa; alugam-se casas."],
            ["Teste", "“De soldados” é objeto indireto. Não se pode transformar esse termo em sujeito da passiva.", "“Casas são alugadas.” A transformação em passiva analítica revela o sujeito."],
            ["Outros exemplos", "VI: Trabalha-se muito aqui. VL: É-se mais cauteloso à noite.", "VTDI: Entregam-se os crachás aos candidatos. O sujeito é “os crachás”."],
          ],
        },
      },
      {
        h: "O “se” liga duas orações?",
        table: {
          head: ["Critério", "Conjunção subordinativa integrante", "Conjunção subordinativa condicional"],
          rows: [
            ["Função", "Introduz uma oração subordinada substantiva. Aqui, ela completa o verbo saber.", "Introduz a condição para que o fato da outra oração aconteça."],
            ["Exemplo", "Não sei se ele vem.", "Se você estudar, será aprovado."],
            ["Teste", "Não sei o quê? Isso. Substitua a oração “se ele vem” inteira.", "Caso você estude, será aprovado. Ajuste a forma verbal ao usar “caso”."],
          ],
        },
        alert: "Conjunção subordinativa causal: “Se você já sabia, por que não avisou?” Se o fato é dado como certo, o “se” apresenta uma justificativa. Leia como “já que” ou “uma vez que”. Se for hipótese, reavalie a leitura condicional.",
      },
      {
        h: "Quem recebe a ação?",
        table: {
          head: ["Critério", "Pronome reflexivo", "Pronome recíproco"],
          rows: [
            ["Função", "A ação recai sobre quem a pratica.", "Os participantes agem uns sobre os outros."],
            ["Exemplo", "Ele se feriu no treino.", "Os amigos se ajudaram."],
            ["Teste", "Ele feriu a si mesmo.", "Um ajudou o outro."],
          ],
        },
      },
      {
        h: "O que acontece ao retirar o “se”?",
        table: {
          head: ["Critério", "Parte integrante do verbo", "Partícula expletiva ou de realce"],
          rows: [
            ["Função", "Integra um verbo pronominal, como arrepender-se, queixar-se ou orgulhar-se.", "Dá ênfase à expressão."],
            ["Exemplo", "Ela se arrependeu da decisão.", "Ele foi-se embora."],
            ["Teste", "A retirada compromete a construção ou muda o sentido do verbo.", "Ele foi embora. A retirada preserva o sentido essencial."],
          ],
        },
      },
    ],
  },
  {
    ...concordancia,
    id: "nc-exemplo-port-se-concordancia",
    kind: "exemplo",
    title: "Passo a passo: entregam-se ou entrega-se?",
    order: 3,
    alt: "Exemplo resolvido de concordância com o se. A frase com crachás vai ao plural, enquanto a frase com precisar de permanece no singular.",
    body: [
      {
        h: "A preposição decide a concordância?",
        p: "Compare “Entregam-se os crachás aos candidatos” e “Precisa-se de soldados”. Nos dois casos há preposição. Por que o verbo só vai ao plural no primeiro?",
        steps: [
          "Identifique os complementos na voz ativa: alguém entrega os crachás aos candidatos. Entrega o quê? Os crachás. A quem? Aos candidatos.",
          "Passe para a voz passiva: os crachás são entregues aos candidatos. O sujeito paciente é “os crachás”. O “se” é apassivador (PA).",
          "Confira a concordância: entrega-se um crachá, entregam-se dois crachás. “Aos candidatos” continua sendo objeto indireto.",
          "Agora observe “precisar de”. Na frase “Precisa-se de soldados”, o verbo é transitivo indireto. “De soldados” não vira sujeito na passiva.",
          "Conclua: o “se” indetermina o sujeito (IIS). O verbo permanece na 3ª pessoa do singular: precisa-se de um soldado ou de vários soldados.",
        ],
        qa: [
          { q: "Julgue: em “Distribuíram-se as provas aos candidatos”, a troca por “Distribuiu-se” preserva a concordância.", a: "Errado. As provas foram distribuídas aos candidatos. “As provas” é sujeito paciente no plural. O verbo deve ficar em “distribuíram-se”." },
        ],
      },
    ],
  },
  {
    ...concordancia,
    ...arte,
    id: "nc-postit-port-se-concordancia",
    kind: "postit",
    title: "Alugam-se casas ou precisa-se de servidores?",
    image: "/media/visuais/port/funcoes-se-concordancia.webp",
    order: 1,
    alt: "Alugam-se casas equivale a casas são alugadas. O verbo concorda com casas. Em precisa-se de servidores, o sujeito é indeterminado e o verbo fica no singular.",
    caption: "Alugar algo: “casas” é o sujeito da passiva. Precisar de alguém: “de servidores” é objeto indireto. No segundo exemplo, o verbo não concorda com esse complemento.",
  },
  {
    ...concordancia,
    ...arte,
    id: "nc-postit-port-se-passiva",
    kind: "postit",
    title: "Entregam-se os crachás: quem é o sujeito?",
    image: "/media/visuais/port/funcoes-se-passiva.webp",
    order: 2,
    alt: "Entregam-se os crachás aos candidatos. Os crachás são entregues aos candidatos. O sujeito é os crachás. Aos candidatos indica o destinatário.",
    caption: "Entregar algo a alguém tem dois complementos na voz ativa. Na passiva, o objeto direto vira sujeito e o indireto continua com preposição. Compare: entrega-se um crachá e entregam-se dois crachás.",
  },
];
