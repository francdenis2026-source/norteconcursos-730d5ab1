/** "2026-12-08" → "08/12/2026" (só o dia, sem fuso nem horário). */
export function formatActivityDate(v?: string | null): string | null {
  const m = typeof v === "string" ? /^(\d{4})-(\d{2})-(\d{2})/.exec(v) : null;
  return m ? `${m[3]}/${m[2]}/${m[1]}` : null;
}

const TZ = "America/Rio_Branco";
const dayKey = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: TZ });

/**
 * Data e hora de atividade em linguagem natural, no horário do Acre:
 * "agora há pouco", "há 12 min", "hoje às 07:42", "ontem às 21:10" ou "16/12/2026 às 09:05".
 * Sem hora conhecida (só a data), devolve a data.
 */
export function formatActivityMoment(at?: string | null, fallbackDate?: string | null, now = new Date()): string | null {
  const t = at ? Date.parse(at) : NaN;
  if (!Number.isFinite(t)) return formatActivityDate(fallbackDate ?? at);
  const d = new Date(t);
  const diff = now.getTime() - t;
  if (diff >= 0 && diff < 5 * 60_000) return "agora há pouco";
  if (diff >= 0 && diff < 60 * 60_000) return `há ${Math.round(diff / 60_000)} min`;
  const hora = d.toLocaleTimeString("pt-BR", { timeZone: TZ, hour: "2-digit", minute: "2-digit" });
  const yesterday = new Date(now.getTime() - 86_400_000);
  if (dayKey(d) === dayKey(now)) return `hoje às ${hora}`;
  if (dayKey(d) === dayKey(yesterday)) return `ontem às ${hora}`;
  return `${d.toLocaleDateString("pt-BR", { timeZone: TZ })} às ${hora}`;
}

/** Data e hora exatas no horário do Acre: "21/12/2026 às 22:41". Sem hora válida, devolve null. */
export function formatActivityExact(at?: string | null): string | null {
  const t = at ? Date.parse(at) : NaN;
  if (!Number.isFinite(t)) return null;
  const d = new Date(t);
  const hora = d.toLocaleTimeString("pt-BR", { timeZone: TZ, hour: "2-digit", minute: "2-digit" });
  return `${d.toLocaleDateString("pt-BR", { timeZone: TZ })} às ${hora}`;
}
