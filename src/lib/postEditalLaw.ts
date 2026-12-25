/**
 * Trechos da Constituição que não caem na prova da PC-AC 2026.
 * Edital nº 001 SEAD/PCAC, de 05/11/2026, item 11.5.5: não se cobra o que entrou em vigor depois dele.
 * EC 142: publicada em 03/12/2026. EC 143: de 11/12/2026, publicada em 13/12/2026.
 * EC 141: publicada em 16/10/2026, então cai; a exceção é o inciso XV do art. 7º, com vigência dois meses depois.
 */
const CONSTITUTION = "direito-constitucional-cf";
const LATE = /\((Inclu|Reda)[^()]*Emenda Constitucional nº (?:142|143), de 2026\)/i;
const LATE_XV = /^\s*XV\s*[-–—][\s\S]*Emenda Constitucional nº 141, de 2026\)/;

export type PostEdital = "novo" | "mudou";
export const POST_EDITAL_LABEL: Record<PostEdital, string> = {
  novo: "Não cai na PC-AC",
  mudou: "Não cai: vale a redação anterior",
};

export function postEdital(law: string, key: string, text: string): PostEdital | undefined {
  if (law !== CONSTITUTION) return undefined;
  const note = LATE.exec(text);
  if (note) return note[1]!.toLowerCase() === "inclu" ? "novo" : "mudou";
  return key === "art-7" && LATE_XV.test(text) ? "mudou" : undefined;
}

/** Resumo do artigo: nada, alguns trechos ou o artigo inteiro. */
export function postEditalSummary(law: string, key: string, body: string) {
  const found = body.split("\n").filter((line) => line.trim()).map((line) => postEdital(law, key, line));
  const late = found.filter(Boolean);
  return late.length ? { count: late.length, whole: found.every((kind) => kind === "novo"), changed: late.includes("mudou") } : null;
}
