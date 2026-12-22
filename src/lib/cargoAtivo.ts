import type { PcAcVerticalCargoId } from "@/data/pcAcreVerticalizado";

const CARGO_WORDS: [string, PcAcVerticalCargoId][] = [
  ["delegad", "delegado"],
  ["investigador", "investigador"],
  ["papiloscop", "papiloscopista"],
  ["necropsia", "auxiliar-necropsia"],
  ["legista", "perito-medico-legista"],
  ["perito criminal", "perito-criminal"],
];
const fold = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** Cargo da PC-AC que o aluno ativou; sem concurso ativado, ou de outro órgão, devolve null. */
export function cargoAtivo(contest: string | null | undefined, role: string | null | undefined): PcAcVerticalCargoId | null {
  if (!contest || !role || !/\bacre\b|\bpc[-\s/]?ac\b/.test(fold(contest))) return null;
  const name = fold(role);
  return CARGO_WORDS.find(([word]) => name.includes(word))?.[1] ?? null;
}
