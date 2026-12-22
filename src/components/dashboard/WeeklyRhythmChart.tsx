import * as React from "react";
import { ArrowRight } from "lucide-react";
import "@/styles/rhythm-chart.css";
import { ChartTable } from "@/components/dashboard/charts/ChartTable";
import { minuteTicks, shortDuration, type StudyBucket } from "@/lib/dashboardTrends";

type WeeklyRhythmChartProps = {
  buckets: StudyBucket[];
  /** Meta diária do cronograma, em segundos (só por dia). */
  goalSeconds?: number | null;
  unit: "dia" | "mês";
  onSelect: (key: string, trigger: HTMLElement) => void;
  onOpenHistory: (trigger: HTMLButtonElement) => void;
  formatDuration: (seconds: number) => string;
  /** Altura fixa do gráfico (painéis compactos da Área do aluno). */
  chartHeight?: number;
  /** Em telas largas o gráfico cresce para acompanhar a coluna ao lado. */
  fill?: boolean;
};

export function useChartHeight(panelRef?: React.RefObject<HTMLElement | null>, compact = false) {
  const base = compact ? 140 : 170;
  const [h, setH] = React.useState(base);
  // Ocupa o espaço vazio do cartão: altura do gráfico = altura atual + folga entre o painel e o corpo.
  React.useEffect(() => {
    const panel = panelRef?.current;
    const body = panel?.parentElement;
    if (compact || !panel || !body || typeof ResizeObserver === "undefined") return;
    let raf = 0;
    const fit = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const cs = getComputedStyle(body);
        const inner = body.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
        setH((cur) => {
          const next = Math.round(Math.min(window.matchMedia("(max-width: 640px)").matches ? base : 340, Math.max(base, cur + (inner - panel.offsetHeight))));
          return Math.abs(next - cur) >= 4 ? next : cur;
        });
      });
    };
    const ro = new ResizeObserver(fit);
    ro.observe(body);
    fit();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [panelRef, base, compact]);
  return compact || !panelRef ? base : h;
}

/** Mede apenas o espaço reservado ao gráfico, sem redimensionar o próprio painel.
 * O SVG não participa do cálculo da altura do slot; evita ciclos de ResizeObserver. */
function useRhythmPlotHeight(ref: React.RefObject<HTMLDivElement | null>, enabled: boolean, visible: boolean) {
  const [height, setHeight] = React.useState(186);
  React.useEffect(() => {
    const el = ref.current;
    if (!enabled || !visible || !el) return;
    const fit = () => {
      const next = Math.round(el.clientHeight);
      if (next >= 100) setHeight((prev) => prev === next ? prev : next);
    };
    fit();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", fit);
      return () => window.removeEventListener("resize", fit);
    }
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, enabled, visible]);
  return height;
}

/** Largura real do gráfico: o SVG é desenhado em pixels, sem distorcer texto nem traço. */
function usePlotWidth(ref: React.RefObject<HTMLDivElement | null>, visible: boolean) {
  const [width, setWidth] = React.useState(560);
  React.useEffect(() => {
    const el = ref.current;
    if (!visible || !el) return;
    const fit = () => setWidth((w) => (el.clientWidth > 0 && el.clientWidth !== w ? el.clientWidth : w));
    fit();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, visible]);
  return width;
}

const PAD = { top: 20, right: 6, bottom: 24, left: 38 };
const signed = (seconds: number) => `${seconds < 0 ? "−" : "+"}${shortDuration(Math.abs(seconds))}`;

/** Horas de estudo: por dia ou acumulado, com o detalhe do dia tocado no topo. */
export function WeeklyRhythmChart({
  buckets,
  goalSeconds,
  unit,
  onSelect,
  onOpenHistory,
  formatDuration,
  fill = false,
  chartHeight,
}: WeeklyRhythmChartProps) {
  const [view, setView] = React.useState<"chart" | "table">("chart");
  const [mode, setMode] = React.useState<"period" | "sum">("period");
  const [showLine, setShowLine] = React.useState(true);
  const [pinned, setPinned] = React.useState<string | null>(null);
  const [hover, setHover] = React.useState<string | null>(null);
  const plotSlotRef = React.useRef<HTMLDivElement>(null);
  const measuredHeight = useRhythmPlotHeight(plotSlotRef, fill, view === "chart");
  const height = chartHeight ?? (fill ? measuredHeight : 170);
  const width = usePlotWidth(plotSlotRef, view === "chart");

  const n = Math.max(1, buckets.length);
  const total = buckets.reduce((sum, b) => sum + b.seconds, 0);
  const active = buckets.filter((b) => b.seconds >= 60);
  const average = active.length ? Math.round(total / active.length) : 0;
  const goal = goalSeconds && goalSeconds > 0 ? goalSeconds : null;
  const reached = goal ? buckets.filter((b) => b.seconds >= goal).length : 0;
  const best = buckets.reduce<StudyBucket | null>((m, b) => (b.seconds > (m?.seconds ?? 0) ? b : m), null);
  const win = buckets.length > 14 ? 7 : 3;
  const moving = buckets.map((_, i) => {
    const slice = buckets.slice(Math.max(0, i - win + 1), i + 1);
    return slice.reduce((s, x) => s + x.seconds, 0) / slice.length;
  });
  let acc = 0;
  const sums = buckets.map((b) => (acc += b.seconds));

  const current = buckets.findIndex((b) => b.key === (hover ?? pinned));
  const focused = buckets[current] ?? null;
  const top = mode === "sum" ? Math.max(total, goal ? goal * n : 0) : Math.max(...buckets.map((b) => b.seconds), goal ?? 0);
  const ticks = minuteTicks(Math.max(top / 60, 30));
  const max = ticks[ticks.length - 1]! * 60;
  const band = (width - PAD.left - PAD.right) / n;
  const floor = height - PAD.bottom;
  const x = (i: number) => PAD.left + band * (i + 0.5);
  const y = (seconds: number) => floor - (seconds / max) * (floor - PAD.top);
  const bar = Math.max(4, Math.min(38, band * 0.56));
  const every = Math.max(1, Math.ceil(46 / band));
  const line = (values: number[]) => values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join("");

  const pick = (key: string) => setPinned((k) => (k === key ? null : key));
  const step = (event: React.KeyboardEvent<SVGRectElement>, i: number) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      pick(buckets[i]!.key);
      return;
    }
    const to = event.key === "ArrowRight" ? i + 1 : event.key === "ArrowLeft" ? i - 1 : event.key === "Home" ? 0 : event.key === "End" ? n - 1 : -1;
    if (to < 0 || to >= buckets.length) return;
    event.preventDefault();
    event.currentTarget.ownerSVGElement?.querySelectorAll<SVGRectElement>(".rc-hit")[to]?.focus();
  };

  const pace = focused && goal ? sums[current]! - goal * (current + 1) : 0;
  const views = [
    ["period", unit === "dia" ? "Por dia" : "Por mês"],
    ["sum", "Acumulado"],
    ["table", "Tabela"],
  ] as const;

  return (
    <div className="rc" data-rhythm-fill={fill || undefined} data-rhythm-view={view}>
      <header className="rc-head">
        <div className="rc-read">
          <strong>{formatDuration(focused ? (mode === "sum" && view === "chart" ? sums[current]! : focused.seconds) : total)}</strong>
          <p>
            {focused ? (
              <>
                <b>{focused.fullLabel}</b>
                {mode === "sum" && view === "chart" ? (
                  <span>{goal ? (pace >= 0 ? `${shortDuration(pace)} à frente da meta` : `${shortDuration(-pace)} atrás da meta`) : `Somado desde ${buckets[0]!.label}`}</span>
                ) : (
                  <span>
                    {goal ? `${Math.round((focused.seconds / goal) * 100)}% da meta, ` : ""}
                    {focused.seconds ? `${signed(focused.seconds - average)} em relação à média` : "sem estudo registrado"}
                  </span>
                )}
              </>
            ) : (
              <>
                <b>{unit === "dia" ? `estudados em ${n} dias` : `estudados em ${n} meses`}</b>
                <span>
                  {active.length} de {n} {unit === "dia" ? "dias" : "meses"} com estudo, média de {formatDuration(average)}
                </span>
              </>
            )}
          </p>
          {pinned && (
            <button
              type="button"
              className="rc-open"
              onClick={(e) => onSelect(pinned, e.currentTarget)}
            >
              {unit === "dia" ? "Abrir este dia" : "Abrir histórico"}
            </button>
          )}
        </div>
        <div className="rc-views" role="group" aria-label="Como ver o tempo de estudo">
          {views.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === "table" ? view === "table" : view === "chart" && mode === id}
              onClick={() => {
                setView(id === "table" ? "table" : "chart");
                if (id !== "table") setMode(id);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      {view === "chart" ? (
        <div className="rc-plot" ref={plotSlotRef} onPointerLeave={() => setHover(null)}>
          <svg
            key={mode}
            width={width}
            height={height}
            role="group"
            aria-label={`Tempo de estudo por ${unit}, últimos ${n}. Use as setas para percorrer.`}
            data-picked={focused ? "" : undefined}
          >
            {ticks.map((m) => (
              <g key={m} className="rc-tick">
                <line x1={PAD.left} x2={width - PAD.right} y1={y(m * 60)} y2={y(m * 60)} data-zero={m === 0 || undefined} />
                <text x={PAD.left - 8} y={y(m * 60)} dy="0.34em" textAnchor="end">
                  {shortDuration(m * 60)}
                </text>
              </g>
            ))}
            {focused && <rect className="rc-column" x={x(current) - band / 2} y={PAD.top - 8} width={band} height={floor - PAD.top + 8} rx={6} />}
            {mode === "period" ? (
              <>
                {buckets.map((b, i) => {
                  const h = b.seconds > 0 ? Math.max(3, floor - y(b.seconds)) : 0;
                  const r = Math.min(4, bar / 2, h);
                  const met = !!goal && b.seconds >= goal;
                  const l = x(i) - bar / 2;
                  return (
                    <g key={b.key} className="rc-bar" data-met={met || undefined} data-on={i === current || undefined}>
                      {h > 0 ? (
                        <path
                          d={`M${l} ${floor}V${floor - h + r}q0 ${-r} ${r} ${-r}h${bar - 2 * r}q${r} 0 ${r} ${r}V${floor}Z`}
                          style={{ animationDelay: `${Math.round((i / n) * 160)}ms` }}
                        />
                      ) : (
                        <circle cx={x(i)} cy={floor - 5} r={2.5} />
                      )}
                      {((b === best && !focused) || i === current) && h > 0 && (
                        <text x={Math.max(PAD.left + 14, Math.min(width - 24, x(i)))} y={floor - h - 6} textAnchor="middle">
                          {shortDuration(b.seconds)}
                        </text>
                      )}
                    </g>
                  );
                })}
                {showLine && total > 0 && <path className="rc-mean" d={line(moving)} />}
              </>
            ) : (
              <>
                <path className="rc-area" d={`${line(sums)}L${x(n - 1)} ${floor}L${x(0)} ${floor}Z`} />
                <path className="rc-sum" d={line(sums)} />
                <circle className="rc-dot" cx={x(focused ? current : n - 1)} cy={y(sums[focused ? current : n - 1] ?? 0)} r={5} />
              </>
            )}
            {goal && (
              <path
                className="rc-goal"
                d={mode === "sum" ? `M${x(0)} ${y(goal)}L${x(n - 1)} ${y(goal * n)}` : `M${PAD.left} ${y(goal)}H${width - PAD.right}`}
              />
            )}
            {buckets.map((b, i) =>
              (n - 1 - i) % every === 0 || i === current ? (
                (n - 1 - i) % every !== 0 || !focused || i === current || Math.abs(i - current) >= every ? (
                  <text key={b.key} className="rc-day" data-now={b.current || undefined} data-on={i === current || undefined} x={Math.min(width - 18, x(i))} y={height - 6} textAnchor="middle">
                    {b.label}
                  </text>
                ) : null
              ) : null,
            )}
            {buckets.map((b, i) => (
              <rect
                key={b.key}
                className="rc-hit"
                x={x(i) - band / 2}
                y={0}
                width={band}
                height={height}
                role="button"
                tabIndex={i === (current >= 0 ? current : n - 1) ? 0 : -1}
                aria-pressed={pinned === b.key}
                aria-label={`${b.fullLabel}: ${b.seconds ? formatDuration(b.seconds) : "sem estudo"}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHover(b.key)}
                onFocus={() => setHover(b.key)}
                onBlur={() => setHover(null)}
                onClick={() => pick(b.key)}
                onKeyDown={(e) => step(e, i)}
              />
            ))}
          </svg>
        </div>
      ) : (
        <ChartTable
          caption={`Tempo ativo por ${unit}`}
          columns={[unit === "dia" ? "Dia" : "Mês", "Tempo ativo"]}
          rows={[...buckets].reverse().map((b) => [b.fullLabel, b.seconds ? formatDuration(b.seconds) : "—"])}
        />
      )}

      <footer className="rc-foot">
        {view === "chart" && (
          <ul className="rc-legend">
            {mode === "period" ? (
              <>
                {goal ? (
                  <>
                    <li><i data-k="met" /> Meta batida em {reached}</li>
                    <li><i data-k="bar" /> Abaixo da meta</li>
                  </>
                ) : (
                  <li><i data-k="bar" /> Tempo de estudo</li>
                )}
                <li>
                  <button type="button" aria-pressed={showLine} onClick={() => setShowLine((v) => !v)}>
                    <i data-k="mean" /> Média de {win} {unit === "dia" ? "dias" : "meses"}
                  </button>
                </li>
              </>
            ) : (
              <li><i data-k="sum" /> Tempo somado</li>
            )}
            {goal && <li><i data-k="goal" /> {mode === "sum" ? "Ritmo da meta" : `Meta de ${shortDuration(goal)}`}</li>}
          </ul>
        )}
        <button type="button" className="rc-more" onClick={(e) => onOpenHistory(e.currentTarget)}>
          Histórico completo <ArrowRight aria-hidden="true" />
        </button>
      </footer>
    </div>
  );
}
