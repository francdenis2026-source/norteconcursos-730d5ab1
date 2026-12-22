import type { CSSProperties, ReactNode } from "react";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { STUDY_PERIODS, type StudyPeriod } from "@/lib/dailyStudyActivity";
import { PERIOD_STEP, rulerMarks } from "@/lib/metricSeries";
import { dataBR, lerData, mascararData } from "@/lib/planoCampos";

export type MetricPeriod = StudyPeriod | "all";
export type Column = {
  key: string;
  tick: string;
  /** Frase mostrada acima do gráfico ao passar, focar ou tocar. */
  reading: string;
  parts: { value: number; tone: "gold" | "ok" | "bad" }[];
  disabled?: boolean;
};

const shift = (date: string, days: number) => {
  const value = new Date(`${date}T12:00:00Z`);
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().slice(0, 10);
};

/** Colunas interativas: passar mostra a leitura, tocar escolhe o dia. */
export function ColumnChart({ title, columns, selected, average, legend, onSelect }: {
  title: string;
  columns: Column[];
  selected?: string | undefined;
  average?: { value: number; label: string } | undefined;
  legend?: ReactNode;
  onSelect?: ((key: string) => void) | undefined;
}) {
  const [hover, setHover] = useState<string | null>(null);
  const sum = (c: Column) => c.parts.reduce((n, p) => n + p.value, 0);
  const peak = Math.max(1, ...columns.map(sum));
  const shown = columns.find((c) => c.key === hover) ?? columns.find((c) => c.key === selected);
  const every = columns.length > 16 ? 5 : 1;
  return (
    <section className="mw-chart" aria-label={title}>
      <header>
        <h3>{title}</h3>
        <p aria-live="polite">{shown?.reading ?? average?.label}</p>
      </header>
      <ol style={{ "--n": columns.length } as CSSProperties} onMouseLeave={() => setHover(null)}>
        {average && average.value > 0 && <li className="mw-chart__avg" aria-hidden="true" style={{ "--at": average.value / peak } as CSSProperties} />}
        {columns.map((c, i) => (
          <li key={c.key}>
            <button
              type="button"
              disabled={c.disabled || !onSelect}
              aria-pressed={onSelect ? c.key === selected : undefined}
              aria-label={c.reading}
              onMouseEnter={() => setHover(c.key)}
              onFocus={() => setHover(c.key)}
              onBlur={() => setHover(null)}
              onClick={() => onSelect?.(c.key)}
            >
              <span className="mw-chart__bar" aria-hidden="true">
                {c.parts.map((p) => p.value > 0 && <i key={p.tone} data-tone={p.tone} style={{ height: `${Math.max(3, (100 * p.value) / peak)}%` }} />)}
              </span>
              <span className="mw-chart__tick" aria-hidden="true">{(columns.length - 1 - i) % every === 0 ? c.tick : ""}</span>
            </button>
          </li>
        ))}
      </ol>
      {legend}
    </section>
  );
}

/** Régua de 0 a 100%: cada disciplina é uma marcação; a linha é o aproveitamento geral. */
export function AccuracyRuler({ subjects, overall, active, onActive, onOpen }: {
  subjects: { subject: string; accuracy: number; total: number }[];
  overall: number;
  active: string | null;
  onActive: (subject: string | null) => void;
  onOpen: (subject: string) => void;
}) {
  const marks = rulerMarks(subjects);
  const rows = Math.max(1, ...marks.map((m) => m.row + 1));
  const shown = marks.find((m) => m.subject === active);
  return (
    <section className="mw-ruler" aria-label="Disciplinas na régua de acerto">
      <header>
        <h3>Onde cada disciplina está</h3>
        <p aria-live="polite">{shown ? <><b>{shown.subject}</b> {shown.accuracy}%</> : `A linha marca seu geral, ${overall}%`}</p>
      </header>
      <div className="mw-ruler__plot" style={{ "--rows": rows } as CSSProperties} onMouseLeave={() => onActive(null)}>
        <span className="mw-ruler__overall" aria-hidden="true" style={{ "--at": overall } as CSSProperties} />
        {marks.map((m) => (
          <button
            key={m.subject}
            type="button"
            style={{ "--at": m.accuracy, "--row": m.row } as CSSProperties}
            data-active={m.subject === active || undefined}
            aria-label={`${m.subject}: ${m.accuracy}% de acerto. Ver análise`}
            onMouseEnter={() => onActive(m.subject)}
            onFocus={() => onActive(m.subject)}
            onBlur={() => onActive(null)}
            onClick={() => onOpen(m.subject)}
          />
        ))}
      </div>
      <div className="mw-ruler__scale" aria-hidden="true">{[0, 25, 50, 75, 100].map((n) => <span key={n} style={{ "--at": n } as CSSProperties}>{n}%</span>)}</div>
    </section>
  );
}

/** Período e data final. A data aceita digitação direta e só vale quando está completa. */
export function PeriodBar({ period, day, today, includeAll = false, onPeriodChange, onDayChange }: {
  period: MetricPeriod;
  day: string;
  today: string;
  includeAll?: boolean;
  onPeriodChange: (period: MetricPeriod) => void;
  onDayChange: (day: string) => void;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const step = period === "all" ? 0 : PERIOD_STEP[period];
  const next = shift(day, step) > today ? today : shift(day, step);
  const typed = draft === null ? day : lerData(draft);
  const invalid = draft !== null && draft.length >= 10 && (!typed || typed > today);
  const options = [...(includeAll ? [{ value: "all" as const, label: "Tudo" }] : []), ...STUDY_PERIODS.map((p) => (p.value === "week" ? { ...p, label: "Semana" } : p))];
  return (
    <div className="mw-period">
      <div role="group" aria-label="Período do histórico" className="mw-period__tabs">
        {options.map((p) => (
          <button key={p.value} type="button" aria-pressed={period === p.value} onClick={() => onPeriodChange(p.value)}>{p.label}</button>
        ))}
      </div>
      {period !== "all" && (
        <div className="mw-period__date" data-invalid={invalid || undefined}>
          <button type="button" aria-label="Período anterior" onClick={() => { setDraft(null); onDayChange(shift(day, -step)); }}><ChevronLeft aria-hidden="true" /></button>
          <input
            type="text"
            inputMode="numeric"
            autoComplete="off"
            aria-label={period === "day" ? "Data" : "Até a data"}
            aria-invalid={invalid}
            title={invalid ? "Digite uma data válida, até hoje." : undefined}
            value={draft ?? dataBR(day)}
            onFocus={(e) => { setDraft(dataBR(day)); e.currentTarget.select(); }}
            onChange={(e) => {
              const raw = e.target.value;
              const text = raw.length > (draft ?? "").length && e.target.selectionStart === raw.length ? mascararData(raw) : raw;
              setDraft(text);
              const date = lerData(text);
              if (date && date <= today) onDayChange(date);
            }}
            onBlur={() => setDraft(null)}
          />
          <button type="button" aria-label="Próximo período" disabled={day >= today} onClick={() => { setDraft(null); onDayChange(next); }}><ChevronRight aria-hidden="true" /></button>
        </div>
      )}
    </div>
  );
}
