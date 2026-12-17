/**
 * Arruma enunciados vindos de PDF: quebras de linha no meio da frase viram espaço,
 * parágrafos (linha em branco) e itens (I., a), 1., -, •) continuam separados.
 */
const ITEM = /^\s*(?:[IVXLC]{1,6}\s*[.)\-–—:]|\(?[a-eA-E1-9]\)|\d{1,2}\s*[.)\-–—]|[-–—•*●▪])\s*\S/;

export function tidyText(value: string | null | undefined): string {
  if (!value) return "";
  const lines = value.replace(/\r\n?/g, "\n").replace(/[\t\u00a0]+/g, " ").split("\n");
  const out: string[] = [];
  let open = false;
  for (const raw of lines) {
    const line = raw.replace(/ {2,}/g, " ").trim();
    if (!line) { open = false; if (out.length && out[out.length - 1] !== "") out.push(""); continue; }
    if (open && !ITEM.test(line)) out[out.length - 1] += ` ${line}`;
    else out.push(line);
    open = true;
  }
  return out.join("\n").replace(/\n{3,}/g, "\n\n").replace(/^\n+|\n+$/g, "").replace(/\s+([,.;:!?])/g, "$1");
}
