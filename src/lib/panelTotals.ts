/** Totais por disciplina guardados na conta: o Painel abre com eles enquanto a lista de questões carrega. */
export type DisciplineTotals = { /** Questões. */ t: number; /** Das quais já caíram em prova. */ h: number; /** Respondidas e certas; null quando não se sabe. */ d: number | null; r: number | null };
export type PanelTotals = { own: boolean; data: Record<string, DisciplineTotals> };

const count = (v: unknown): number | null => (typeof v === "number" && Number.isInteger(v) && v >= 0 ? v : null);

/** O que veio do banco, conferido: disciplina com número impossível fica de fora. */
export function readPanelTotals(raw: unknown): PanelTotals | null {
  const box = raw as { own?: unknown; data?: unknown } | null;
  if (!box || typeof box !== "object" || !box.data || typeof box.data !== "object") return null;
  const data: PanelTotals["data"] = {};
  for (const [id, value] of Object.entries(box.data as Record<string, Record<string, unknown> | null>)) {
    const t = count(value?.["t"]), h = count(value?.["h"]), d = count(value?.["d"]), r = count(value?.["r"]);
    if (!t || h === null || h > t) continue;
    const known = box.own === true && d !== null && r !== null && r <= d && d <= t;
    data[id] = { t, h, d: known ? d : null, r: known ? r : null };
  }
  return Object.keys(data).length ? { own: box.own === true, data } : null;
}

export function samePanelTotals(a: PanelTotals["data"], b: PanelTotals["data"]): boolean {
  const ids = Object.keys(a);
  return ids.length === Object.keys(b).length && ids.every((id) => {
    const x = a[id]!, y = b[id];
    return !!y && x.t === y.t && x.h === y.h && x.d === y.d && x.r === y.r;
  });
}
