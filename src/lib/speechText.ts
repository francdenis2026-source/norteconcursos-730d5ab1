/**
 * Texto falado dos materiais: limpa markdown/HTML/entidades e divide em
 * frases curtas. O Chrome interrompe utterances longas, então cada trecho
 * fica abaixo de ~180 caracteres e é enfileirado um a um.
 * Questões não são lidas: linhas de alternativas (A) … E)) e o gabarito
 * isolado saem do texto falado.
 */

const ENTITIES: Record<string, string> = {
  "&nbsp;": " ",
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&apos;": "'",
  "&hellip;": "…",
  "&mdash;": "—",
  "&ndash;": "–",
  "&laquo;": "«",
  "&raquo;": "»",
};

export function decodeEntities(text: string): string {
  return text
    .replace(/&#(\d+);/g, (_, code: string) => {
      const n = Number(code);
      return Number.isFinite(n) && n > 0 && n < 0x110000 ? String.fromCodePoint(n) : " ";
    })
    .replace(/&[a-z]+;|&#39;/gi, (entity) => ENTITIES[entity.toLowerCase()] ?? " ");
}

/** Remove marcação e devolve só o texto do material, parágrafo a parágrafo. */
export function plainSpeechText(source: string): string {
  const lines = decodeEntities(source.replace(/\\+n/g, "\n").replace(/\r\n?/g, "\n"))
    // HTML: quebras de bloco viram linha nova; o resto das tags sai.
    .replace(/<\s*(?:br|\/p|\/li|\/h[1-6]|\/tr|\/blockquote|\/div)\s*\/?>/gi, "\n")
    .replace(/<[^>]*>/g, " ")
    .split("\n");

  const kept: string[] = [];
  for (const raw of lines) {
    let line = raw.trim();
    if (!line) continue;
    // Separadores e cercas de código não se lêem.
    if (/^(-{3,}|\*{3,}|_{3,}|```)/.test(line)) continue;
    // Alternativas de questão e gabarito isolado ficam fora do áudio.
    if (/^[A-Ea-e]\)\s/.test(line)) continue;
    if (/^gabarito\s*[:—-]\s*[A-Ea-e]\b\.?$/i.test(line)) continue;
    // Tabela markdown: lê as células separadas por vírgula; a linha de traços sai.
    if (line.startsWith("|")) {
      if (/^\|[\s:|-]+\|$/.test(line)) continue;
      line = line.replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim()).filter(Boolean).join(", ");
      if (!line) continue;
    }
    line = line
      .replace(/^#{1,6}\s+/, "") // título
      .replace(/^>\s?/, "") // citação
      .replace(/^[-*+]\s+/, "") // item de lista
      .replace(/^\d+[.)]\s+/, "") // item numerado
      .replace(/!\[[^\]]*\]\([^)]*\)/g, " ") // imagem: não lê o endereço
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1") // link: lê o texto, não a URL
      .replace(/https?:\/\/\S+/g, " ") // URL solta
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\*([^*\n]+)\*/g, "$1")
      .replace(/__([^_]+)__/g, "$1")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\s+/g, " ")
      .trim();
    if (line) kept.push(line);
  }
  return kept.join("\n");
}

const MAX_CHUNK = 180;

/** Divide o texto limpo em frases curtas, prontas para enfileirar na fala. */
export function speechChunks(source: string): string[] {
  const text = plainSpeechText(source);
  if (!text) return [];
  const sentences = text
    .split("\n")
    .flatMap((paragraph) => paragraph.match(/[^.!?…]+[.!?…]+["”»)]*\s*|[^.!?…]+$/g) ?? [])
    .map((sentence) => sentence.trim())
    .filter(Boolean);

  const chunks: string[] = [];
  for (const sentence of sentences) {
    if (sentence.length <= MAX_CHUNK) {
      chunks.push(sentence);
      continue;
    }
    // Frase longa: corta nas vírgulas/ponto e vírgula, depois nos espaços.
    let rest = sentence;
    while (rest.length > MAX_CHUNK) {
      const window = rest.slice(0, MAX_CHUNK);
      const cut = Math.max(window.lastIndexOf(", "), window.lastIndexOf("; "), window.lastIndexOf(" — "), window.lastIndexOf(" "));
      const at = cut > 40 ? cut + 1 : MAX_CHUNK;
      chunks.push(rest.slice(0, at).trim());
      rest = rest.slice(at).trim();
    }
    if (rest) chunks.push(rest);
  }
  return chunks.filter(Boolean);
}
