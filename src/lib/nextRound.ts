import { interleaveByTopic } from "@/lib/topicPanelGrouping";

/** Monta a rodada seguinte: primeiro os assuntos errados, depois questões novas e, no fim, as puladas. */
export type RoundPlan = { ids: string[]; reinforced: number; skipped: number };

export function planNextRound<Q>({ pool, round, answers, skipped, size, idOf, topicOf, balance }: {
  pool: Q[]; round: ReadonlySet<string>; skipped: ReadonlySet<string>; size: number;
  answers: { get(id: string): { isCorrect: boolean } | undefined; has(id: string): boolean };
  idOf: (q: Q) => string; topicOf: (q: Q) => string;
  /** Intercala as questões novas (sem erro recente) pelo assunto antes do sort de reforço, para que
   * uma rodada sem histórico de erro ainda saia equilibrada entre as partes do assunto. */
  balance?: boolean;
}): RoundPlan {
  const misses = new Map<string, number>();
  for (const q of pool) {
    const id = idOf(q), hit = answers.get(id);
    // O erro da rodada que acabou pesa mais que o erro antigo.
    if (hit && !hit.isCorrect) misses.set(topicOf(q), (misses.get(topicOf(q)) ?? 0) + (round.has(id) ? 4 : 1));
  }
  const open = pool.filter((q) => !answers.has(idOf(q)));
  const back = open.filter((q) => skipped.has(idOf(q))).map(idOf).slice(0, size);
  let fresh = open.filter((q) => !skipped.has(idOf(q)) && !round.has(idOf(q)));
  if (balance) fresh = interleaveByTopic(fresh, topicOf);
  const weight = (q: Q) => misses.get(topicOf(q)) ?? 0;
  const first = [...fresh].sort((a, b) => weight(b) - weight(a)).slice(0, size - back.length);
  return { ids: [...first.map(idOf), ...back], reinforced: first.filter((q) => weight(q) > 0).length, skipped: back.length };
}
