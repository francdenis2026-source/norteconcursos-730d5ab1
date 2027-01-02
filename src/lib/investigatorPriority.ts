import type { Question } from "./questionFormat";
import { originOf } from "./investigatorCatalog";

const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();

/** Indicador de incidência no acervo, sem interpretação como probabilidade de prova.
 * Limita a contribuição de cada caderno para reduzir o efeito de provas extensas.
 * Questões autorais não representam incidência histórica.
 */
export function historicalIncidence(questions: Question[], referenceYear = new Date().getFullYear()) {
  const papers = new Map<string, { count: number; weight: number }>();
  for (const q of questions) {
    const origin = originOf(q);
    if (origin === "authored" || q.source !== "official") continue;
    const year = Number(q.year);
    const age = Number.isInteger(year) && year >= 1900 && year <= referenceYear ? referenceYear - year : 10;
    const board = fold(q.board);
    const police = origin === "pc" || origin === "police";
    const weight = Math.pow(0.5, age / 5) * (board.includes("idecan") ? 2 : 1) * (police ? 1.5 : 1);
    const key = [board, fold(q.contest), fold(q.career), q.year].join("|");
    const entry = papers.get(key) ?? { count: 0, weight };
    entry.count++;
    papers.set(key, entry);
  }
  return { papers: papers.size, score: [...papers.values()].reduce((sum, p) => sum + Math.min(3, p.count) * p.weight, 0) };
}

/** Cadernos policiais recentes identificados na amostra. */
export function recentPoliceEvidence(questions: Question[], referenceYear = new Date().getFullYear()) {
  const police = new Set<string>(), idecan = new Set<string>();
  for (const q of questions) {
    const origin = originOf(q), year = Number(q.year);
    if (q.source !== "official" || (origin !== "pc" && origin !== "police") ||
        !Number.isInteger(year) || year < referenceYear - 5 || year > referenceYear) continue;
    const key = [fold(q.board), fold(q.contest), fold(q.career), year].join("|");
    police.add(key);
    if (/\bidecan\b/i.test(q.board)) idecan.add(key);
  }
  return { police: police.size, idecan: idecan.size };
}

/** Prioridade de revisão combina importância disponível e erro observado.
 * Sem respostas, não presume dificuldade individual.
 */
export function reviewNeed(done: number | null, right: number | null) {
  if (!done || right === null) return 0;
  const errors = Math.max(0, done - right);
  return (errors / done) * Math.min(1, done / 10);
}
