import { canonicalSubject } from "@/lib/subjects";
import "@/styles/ranking-strengths.css";

export type Strength = { s: string; pct: number; n: number; c?: number };

/** Aceita só o formato esperado vindo do banco. */
export function parseStrengths(v: unknown): Strength[] {
  if (!Array.isArray(v)) return [];
  return v
    .filter((x): x is Strength => !!x && typeof x.s === "string" && Number.isFinite(x.pct) && Number.isFinite(x.n))
    .map((x) => ({ s: x.s.trim(), pct: Math.max(0, Math.min(100, Math.round(x.pct))), n: Math.max(0, Math.round(x.n)), ...(Number.isFinite(x.c) ? { c: Math.max(0, Math.round(x.c as number)) } : {}) }))
    .filter((x) => x.s);
}

/**
 * O banco agrupa por texto bruto de disciplina; variantes de nome da mesma matéria (ex.: "TI e
 * Segurança da Informação" x "Tecnologia da Informação e Segurança da Informação") chegam como
 * linhas separadas. Junta pelo nome canônico só para exibição (soma acertos/questões e recalcula
 * o %), sem tocar em pontuação nem dados do banco.
 */
export function mergeStrengthsBySubject(items: Strength[]): Strength[] {
  const byName = new Map<string, Strength & { order: number }>();
  items.forEach((x, order) => {
    const name = canonicalSubject(x.s) || x.s;
    const prev = byName.get(name);
    if (!prev) {
      byName.set(name, { ...x, s: name, order });
      return;
    }
    const n = prev.n + x.n;
    const c = prev.c !== undefined || x.c !== undefined ? (prev.c ?? 0) + (x.c ?? 0) : undefined;
    prev.n = n;
    if (c !== undefined) prev.c = c;
    prev.pct = n > 0 && c !== undefined ? Math.round((c / n) * 100) : Math.round((prev.pct + x.pct) / 2);
  });
  return Array.from(byName.values())
    .sort((a, b) => b.pct - a.pct || a.order - b.order)
    .map(({ order: _order, ...rest }) => rest);
}

// Faixas: alto ≥ 70% (verde), regular 50–69% (âmbar), baixo < 50% (vermelho).
const tone = (p: number) => (p >= 70 ? "hi" : p >= 50 ? "mid" : "lo");

/** Pontos fortes: disciplinas com maior aproveitamento, uma linha por disciplina. */
export function StrengthBars({ items, compact = false, title = "Pontos fortes" }: { items: Strength[]; compact?: boolean; title?: string }) {
  if (!items.length) return null;
  return (
    <span className="rks" data-compact={compact || undefined}>
      <span className="rks__title">{title}</span>
      <span className="rks__list">
        {items.map((x) => (
          <span className="rks__row" key={x.s} title={x.c === undefined ? `${x.s}: ${x.pct}% de acerto em ${x.n} questões` : `${x.s}: ${x.c} acertos em ${x.n} questões (${x.pct}%)`} data-tone={tone(x.pct)}>
            <span className="rks__name">{x.s}</span>
            <span className="rks__bar" aria-hidden="true"><i style={{ width: `${x.pct}%` }} /></span>
            <b className="rks__pct">{x.pct}%</b>
            {!compact && <small className="rks__n">{x.c === undefined ? `${x.n} q.` : `${x.c}/${x.n}`}</small>}
          </span>
        ))}
      </span>
    </span>
  );
}
