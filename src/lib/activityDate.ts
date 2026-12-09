/** "2026-12-08" → "08/12/2026" (só o dia, sem fuso nem horário). */
export function formatActivityDate(v?: string | null): string | null {
  const m = typeof v === "string" ? /^(\d{4})-(\d{2})-(\d{2})/.exec(v) : null;
  return m ? `${m[3]}/${m[2]}/${m[1]}` : null;
}
