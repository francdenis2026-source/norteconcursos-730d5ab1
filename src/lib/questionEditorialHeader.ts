/**
 * Remove cabeçalhos editoriais de importação do início do enunciado.
 * Os campos de classificação permanecem disponíveis no catálogo.
 */
export function stripQuestionEditorialHeader(raw: string): string {
  const lines = raw.replace(/\r\n?/g, "\n").split("\n");
  let start = 0;
  while (start < lines.length && !lines[start]!.trim()) start++;
  let end = start;
  const labels = new Set<string>();
  const header = /^\s*(?:\*\*)?(Edital|Subassunto|Dificuldade|Prioridade)(?:\*\*\s*:|:\s*\*\*|:)\s*\S.*$/i;
  while (end < lines.length) {
    const match = header.exec(lines[end]!);
    if (!match) break;
    labels.add(match[1]!.toLowerCase());
    end++;
  }
  // Uma linha isolada pode fazer parte do enunciado.
  if (labels.size < 2 || (!labels.has("edital") && !labels.has("subassunto"))) return raw;
  while (end < lines.length && !lines[end]!.trim()) end++;
  return lines.slice(end).join("\n");
}
