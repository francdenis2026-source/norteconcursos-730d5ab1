/**
 * Normaliza títulos de seção gravados "colados" no corpo do material.
 *
 * Parte do acervo antigo foi salva sem as quebras de linha do Markdown:
 * o título aparece no meio do parágrafo anterior e emendado no texto
 * seguinte ("...regional. ## 2. Reservas extrativistas (RESEX) Reserva
 * Extrativista é categoria..."). Sem quebra, o renderizador não reconhece
 * o título e o aluno vê o "##" literal. Aqui o título é separado de volta
 * em linha própria, sem alterar o conteúdo gravado no banco.
 *
 * Só padrões inequívocos são mexidos: marcador #{1,3} de título numerado
 * ou após fim de frase, título em negrito numerado e níveis ####+.
 * Um "#" dentro do texto (código, hashtag, "Lei nº") nunca vira título.
 */

const BODY_VERBS = new Set([
  "é", "são", "foi", "foram", "era", "eram", "está", "estão", "fica", "ficam",
  "tem", "têm", "possui", "possuem", "concentra", "concentram", "apresenta",
  "apresentam", "define", "definem", "estabelece", "estabelecem", "prevê",
  "preveem", "dispõe", "dispõem", "trata", "tratam", "aborda", "abordam",
  "reúne", "reúnem", "ocorre", "ocorrem", "acontece", "significa",
  "corresponde", "abrange", "inclui", "incluem", "permite", "permitem",
  "exige", "exigem", "determina", "determinam", "regula", "organiza",
  "estrutura", "forma", "formam", "compõe", "compõem", "representa",
  "representam", "constitui", "constituem", "caracteriza", "descreve",
  "explica", "mostra", "mostram", "indica", "indicam", "aponta", "destaca",
  "traz", "trazem", "busca", "buscam", "visa", "visam", "deve", "devem",
  "pode", "podem", "surgiu", "nasceu", "viveu", "atuou", "liderou",
  "defendeu", "criou", "fundou", "separa", "separam", "protege", "protegem",
  "garante", "assegura", "reconhece", "considera", "consideram", "resulta",
  "depende", "dependem", "envolve", "envolvem", "articula", "abriga",
  "lista", "listam", "conecta", "conectam", "liga", "ligam",
]);

const BODY_OPENERS = new Set([
  "Este", "Esta", "Estes", "Estas", "Isso", "Ele", "Ela", "Eles", "Elas",
  "Quando", "Segundo", "Conforme", "Para", "Por", "Com", "Sem", "Em",
  "No", "Na", "Nos", "Nas", "Ao", "À", "Aos", "Às", "Entre", "Após",
  "Antes", "Durante", "Assim", "Portanto", "Contudo", "Entretanto",
]);

const ARTICLES = new Set(["A", "O", "As", "Os", "Um", "Uma", "Uns", "Umas"]);
const CONNECTORS = new Set([
  "de", "da", "do", "das", "dos", "e", "em", "a", "o", "à", "ao", "para",
  "por", "com", "sem", "sobre", "entre", "na", "no", "nas", "nos",
]);

const cleanWord = (word: string) => word.replace(/^[("“”'«]+|[)"“”'».,;:!?]+$/g, "");
const isCapitalized = (word: string) => /^[A-ZÀ-ÖØ-Þ]/.test(cleanWord(word));
const isLowercase = (word: string) => /^[a-zà-öø-ÿ]/.test(cleanWord(word));

/**
 * Separa "Título Texto do corpo..." quando os dois vieram na mesma linha.
 * Devolve [título, corpo] ou null quando não há fronteira segura — nesse
 * caso a linha fica como está, para nunca cortar um título legítimo.
 */
function splitGluedHeading(segment: string): [string, string] | null {
  const text = segment.trim();
  if (text.length < 45) return null;

  // Lista colada no título: "6. Pegadinhas de prova - O edital lista..."
  const dash = text.search(/\s[-–]\s+(?=[A-ZÀ-ÖØ-Þ])/);
  if (dash >= 10 && dash <= 85 && text.length - dash >= 25) {
    return [text.slice(0, dash).trim(), text.slice(dash + 1).trim()];
  }

  const words = [...text.matchAll(/\S+/g)].map((m) => ({
    word: m[0],
    index: m.index ?? 0,
  }));

  for (let i = 3; i < words.length; i++) {
    const start = words[i]!.index;
    if (start > 92) break;
    const rest = text.slice(start);
    if (rest.length < 30) break;
    const current = cleanWord(words[i]!.word);
    const previous = words[i - 1]!.word;
    const next = words[i + 1] ? cleanWord(words[i + 1]!.word) : "";
    const afterNext = words[i + 2] ? cleanWord(words[i + 2]!.word).toLowerCase() : "";
    const titleBefore = text.slice(0, start).trim();
    if (CONNECTORS.has(cleanWord(previous).toLowerCase())) continue;

    // "2. Reservas extrativistas (RESEX) Reserva Extrativista é..."
    if (previous.endsWith(")") && (isCapitalized(current) || ARTICLES.has(current))) {
      return [titleBefore, rest];
    }
    // "1. Movimento dos seringueiros e Chico Mendes A economia da borracha..."
    if (
      ARTICLES.has(current) &&
      next &&
      isLowercase(next) &&
      (BODY_VERBS.has(afterNext) || CONNECTORS.has(afterNext) || isLowercase(afterNext))
    ) {
      return [titleBefore, rest];
    }
    // Corpo começando com conectivo de frase: "Título Em prova, identifique..."
    if (BODY_OPENERS.has(current) && next && (isLowercase(next) || isCapitalized(next))) {
      return [titleBefore, rest];
    }
    // Sujeito próprio + verbo: "Centros regionais e integração Rio Branco concentra..."
    // ou "Revisão aplicada: fronteira e regionalização Fronteira internacional separa..."
    if (
      isCapitalized(current) &&
      ((next && BODY_VERBS.has(next.toLowerCase())) ||
        (next && isCapitalized(next) && BODY_VERBS.has(afterNext)) ||
        (next && isLowercase(next) && BODY_VERBS.has(afterNext)))
    ) {
      return [titleBefore, rest];
    }
    // Título fechado por ponto e corpo em seguida: "Introdução. O texto trata..."
    if (previous.endsWith(".") && !/^\d+\.$/.test(previous) && isCapitalized(current)) {
      return [titleBefore.replace(/\.$/, ""), rest];
    }
  }
  return null;
}

export function normalizeInlineStudyHeadings(markdown: string): string {
  let text = markdown
    .replace(/\r\n/g, "\n")
    // Formatos que escapavam do marcador: entidade HTML, largura cheia,
    // espaço inquebrável/zero-width e <br> gravado no corpo do material.
    .replace(/&#0*35;|&#x0*23;/gi, "#")
    .replace(/\uFF03/g, "#")
    .replace(/[\u00A0\u2007\u202F]/g, " ")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/<br\s*\/?>/gi, "\n");

  // Níveis profundos viram o menor título que o leitor desenha.
  text = text.replace(/^[ \t]*#{4,6}[ \t]+/gm, "### ");
  // Título sem espaço depois do marcador: "##1. Título" (só numerado).
  text = text.replace(/^[ \t]*(#{1,3})(?=\d+(?:\.\d+)*[.)]?\s)/gm, "$1 ");
  // Título dentro de citação ou item de lista vira título da seção.
  text = text.replace(/^[ \t]*(?:>[ \t]*)+(#{1,3}[ \t]+)/gm, "$1");
  // Título em negrito com marcador dentro: "**## 1. Título** texto..."
  text = text.replace(/\*\*[ \t]*(#{1,3}[ \t]+)/g, "$1");
  text = text.replace(/^[ \t]*[-*][ \t]+(#{1,3}[ \t]+)/gm, "$1");
  // Recuo antes do marcador não pode esconder o título do renderizador.
  text = text.replace(/^[ \t]+(#{1,3}[ \t]+)/gm, "$1");

  // Título numerado colado no parágrafo anterior, com ou sem ponto final.
  text = text.replace(
    /([.!?:;)\]])[ \t]*(#{1,3})[ \t]+(?=\d+(?:\.\d+)*[.)]?\s+\S)/g,
    "$1\n\n$2 ",
  );
  text = text.replace(
    /(\S)[ \t]+(#{2,3})[ \t]+(?=\d+(?:\.\d+)*[.)]?\s+\S)/g,
    "$1\n\n$2 ",
  );
  // Título sem número colado após fim de frase: "...anterior. ## Revisão aplicada ..."
  text = text.replace(/([.!?])[ \t]+(#{1,3})[ \t]+(?=[A-ZÀ-ÖØ-Þ])/g, "$1\n\n$2 ");

  // Título numerado em negrito, sozinho na linha ou colado no corpo.
  text = text.replace(
    /^[ \t]*\*\*(\d+(?:\.\d+)*[.)]?\s+[^*\n]{3,85})\*\*:?[ \t]*$/gm,
    "## $1",
  );
  text = text.replace(
    /([.!?])[ \t]+\*\*(\d+(?:\.\d+)*[.)]?\s+[^*\n]{3,85})\*\*[ \t]+(?=\S)/g,
    "$1\n\n## $2\n\n",
  );

  // Título e corpo na mesma linha: separa na fronteira segura do título.
  text = text
    .split("\n")
    .map((line) => {
      const match = /^(#{1,3})[ \t]+(.+)$/.exec(line);
      if (!match) return line;
      const segment = match[2]!.trim();
      if (segment.length <= 70) return line;
      const split = splitGluedHeading(segment);
      if (!split) return line;
      return `${match[1]} ${split[0]}\n\n${split[1]}`;
    })
    .join("\n");

  return text;
}
