/** Edital 002 SEAD/PCAC, 10/12/2026, publicado em 11/12/2026.
 * O alvo é o começo do DIA da prova no Acre, não o horário de abertura dos portões.
 * Os turnos variam por cargo. Atualizar esta constante se houver nova retificação.
 */
export const PCAC_EXAM_DATE = "2027-02-28";
export const PCAC_EXAM_DAY_START = Date.parse(PCAC_EXAM_DATE + "T00:00:00-05:00");
export function pcacCountdown(now: number) {
  if (!Number.isFinite(now)) return null;
  const total = Math.max(0, Math.ceil((PCAC_EXAM_DAY_START - now) / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor(total / 3600) % 24,
    minutes: Math.floor(total / 60) % 60,
    seconds: total % 60,
    reached: now >= PCAC_EXAM_DAY_START,
    today: now >= PCAC_EXAM_DAY_START && now < PCAC_EXAM_DAY_START + 86400000,
  };
}
