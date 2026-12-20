import * as React from "react";
import { ArrowRight } from "lucide-react";
import { NvChart } from "@/components/dashboard/charts/NvChart";
import "@/styles/rhythm-plot-fill.css";
import { ChartTable, ViewToggle } from "@/components/dashboard/charts/ChartTable";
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

/** Horas de estudo: barras por período, média móvel e meta tracejada. */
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
  const [showBars, setShowBars] = React.useState(true);
  const [showLine, setShowLine] = React.useState(true);
  const plotRef = React.useRef<HTMLElement>(null);
  const plotSlotRef = React.useRef<HTMLDivElement>(null);
  const measuredHeight = useRhythmPlotHeight(plotSlotRef, fill, view === "chart");
  const height = chartHeight ?? (fill ? measuredHeight : 170);
  const total = buckets.reduce((sum, b) => sum + b.seconds, 0);
  const active = buckets.filter((b) => b.seconds >= 60);
  const average = active.length ? Math.round(total / active.length) : 0;
  const win = buckets.length > 14 ? 7 : 3;
  const data = buckets.map((b, i) => {
    const slice = buckets.slice(Math.max(0, i - win + 1), i + 1);
    const avg = slice.reduce((s, x) => s + x.seconds, 0) / slice.length;
    return {
      label: b.label,
      title: b.fullLabel,
      bars: [Math.round(b.seconds / 60)],
      line: avg > 0 ? Math.round(avg / 60) : null,
      today: b.current,
    };
  });
  const goalMin = goalSeconds ? Math.round(goalSeconds / 60) : null;
  const ticks = minuteTicks(Math.max(...data.map((d) => d.bars[0] ?? 0), goalMin ?? 0, 30));

  return (
    <div className="ncx-panel ncx-panel--rhythm" data-rhythm-fill={fill || undefined} data-rhythm-view={view}>
      <dl className="nv-summary">
        <div>
          <dt>Total</dt>
          <dd>{formatDuration(total)}</dd>
        </div>
        <div>
          <dt>{unit === "dia" ? "Dias ativos" : "Meses ativos"}</dt>
          <dd>
            {active.length}
            <span> de {buckets.length}</span>
          </dd>
        </div>
        <div>
          <dt>Média/{unit}</dt>
          <dd>{formatDuration(average)}</dd>
        </div>
      </dl>

      {view === "chart" ? (
        <figure className="nv-figure" ref={plotRef}>
          <figcaption className="nv-legend" role="group" aria-label="Séries do gráfico (clique para ocultar ou mostrar)">
            <button
              type="button"
              className="nv-legend-btn"
              aria-pressed={showBars}
              onClick={() => setShowBars((v) => (showLine ? !v : true))}
            >
              <i style={{ background: "var(--rhythm-bars, #38bdf8)" }} /> Tempo ativo
            </button>
            <button
              type="button"
              className="nv-legend-btn"
              aria-pressed={showLine}
              onClick={() => setShowLine((v) => (showBars ? !v : true))}
            >
              <i data-line style={{ background: "var(--rhythm-line, #fbbf24)" }} /> Média ({win} {unit === "dia" ? "dias" : "meses"})
            </button>
            {goalMin && (
              <span>
                <i data-dash /> Meta do cronograma
              </span>
            )}
          </figcaption>
          <div className="nv-plot-slot" ref={plotSlotRef}>
            <NvChart
              data={data}
              bars={[{ key: "t", label: "Tempo ativo", color: "var(--rhythm-bars, #38bdf8)" }]}
              line={{ key: "m", label: "Média", color: "var(--rhythm-line, #fbbf24)", area: true }}
              height={height}
              expanded={fill}
              ticks={ticks}
              hideBars={!showBars}
              hideLine={!showLine}
              peak
              {...(goalMin ? { goal: { value: goalMin, label: `meta ${shortDuration(goalMin * 60)}` } } : {})}
              format={(v) => shortDuration(v * 60)}
              labelEvery={buckets.length > 14 ? 5 : 1}
              ariaLabel={`Horas de estudo por ${unit}, últimos ${buckets.length}`}
              onSelect={(i) => {
                const b = buckets[i];
                if (b && plotRef.current) onSelect(b.key, plotRef.current);
              }}
            />
          </div>
        </figure>
      ) : (
        <ChartTable
          caption={`Tempo ativo por ${unit}`}
          columns={[unit === "dia" ? "Dia" : "Mês", "Tempo ativo"]}
          rows={[...buckets].reverse().map((b) => [b.fullLabel, b.seconds ? formatDuration(b.seconds) : "—"])}
        />
      )}

      <footer className="ncx-footer">
        <ViewToggle view={view} onChange={setView} />
        <button type="button" className="ncx-link" onClick={(e) => onOpenHistory(e.currentTarget)}>
          Histórico completo <ArrowRight aria-hidden="true" />
        </button>
      </footer>
    </div>
  );
}
