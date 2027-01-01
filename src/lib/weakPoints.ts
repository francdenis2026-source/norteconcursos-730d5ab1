/**
 * Regra única de "ponto fraco": antes, cada tela (usePerformanceOverview, performance.tsx,
 * studentDashboard.ts, cronograma.ts) repetia os mesmos números (5 questões, 60% de acerto)
 * em constantes separadas. Usar esta fonte evita que uma mudança futura desalinhe as telas.
 */
export const MIN_ITEMS_FOR_SIGNAL = 5;
export const WEAK_ACCURACY_THRESHOLD = 60;
export const MASTERED_ACCURACY_THRESHOLD = 80;

export type SubjectCoverage = "nunca-respondida" | "amostra-inicial" | "atencao" | "dominada";

/** Amostra insuficiente não conta como "fraca" nem "dominada": é cedo para dizer. */
export function isWeakSignal(total: number, accuracy: number): boolean {
  return total >= MIN_ITEMS_FOR_SIGNAL && accuracy < WEAK_ACCURACY_THRESHOLD;
}

/** Estado de cobertura por disciplina/assunto: nunca respondida, amostra ainda pequena, precisa de atenção ou dominada. */
export function subjectCoverage(total: number, accuracy: number): SubjectCoverage {
  if (total <= 0) return "nunca-respondida";
  if (total < MIN_ITEMS_FOR_SIGNAL) return "amostra-inicial";
  return accuracy < WEAK_ACCURACY_THRESHOLD ? "atencao" : "dominada";
}
