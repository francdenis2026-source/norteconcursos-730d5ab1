import * as React from "react";

/**
 * Gráfico próprio em SVG (sem biblioteca), no padrão visual NextVita.
 * - Mede a largura real (ResizeObserver) e desenha em pixels: texto nunca estica.
 * - Barras (simples ou empilhadas) com cantos arredondados no topo, crescendo de baixo para cima.
 * - Linha suave (monotônica) que se desenha ao aparecer, com área em degradê e anel pulsando no fim.
 * - Cruz ao apontar (mouse, dedo ou setas do teclado), pílula de valor no eixo e dica escura.
 * - Um eixo só: medidas de outra escala vão apenas para a dica.
 */

export type NvSeries = { key: string; label: string; color: string };
export type NvPoint = {
  label: string;
  /** Rótulo completo para a dica e leitores de tela. */
  title: string;
  bars?: number[];
  line?: number | null;
  /** Rótulo curto acima da barra (ex.: aproveitamento). */
  tag?: string;
  /** Linhas extras só para a dica (outras escalas), já formatadas. */
  extra?: Array<{ label: string; value: string; color?: string }>;
  /** Marca o período atual (hoje / mês corrente): destaque sutil na barra e no rótulo. */
  today?: boolean;
};

type Props = {
  data: NvPoint[];
  bars?: NvSeries[];
  line?: NvSeries & { area?: boolean };
  height?: number;
  /** Layout amplo: eixos com margem para rótulos de duração e barras proporcionais. */
  expanded?: boolean;
  format: (value: number) => string;
  /** Marcas do eixo y (valores no domínio dos dados). */
  ticks?: number[];
  goal?: { value: number; label: string };
  band?: { from: number; to: number; label?: string };
  ariaLabel: string;
  onSelect?: (index: number) => void;
  /** Mostra 1 rótulo do eixo x a cada N pontos. */
  labelEvery?: number;
  /** Curva suave (padrão) ou segmentos retos, melhor para poucos pontos. */
  smooth?: boolean;
  /** Esconde as barras ou a linha (legenda clicável). */
  hideBars?: boolean;
  hideLine?: boolean;
  /** Rótulo com o valor da barra mais alta (melhor dia). */
  peak?: boolean;
};

const EASE = "cubic-bezier(0.32, 0.72, 0, 1)";

function useWidth<T extends HTMLElement>() {
  const ref = React.useRef<T>(null);
  const [width, setWidth] = React.useState(0);
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    setWidth(el.clientWidth);
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([entry]) => {
      if (entry) setWidth(Math.round(entry.contentRect.width));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

function useInView<T extends Element>(ref: React.RefObject<T | null>) {
  const [seen, setSeen] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
    // Sem lista de dependências: o elemento pode surgir depois da primeira renderização.
  });
  return seen;
}

/** Curva monotônica (Fritsch–Carlson): suave e sem ultrapassar os pontos. */
export function monotonePath(points: Array<[number, number]>) {
  const n = points.length;
  if (!n) return "";
  if (n === 1) return `M${points[0]![0]},${points[0]![1]}`;
  const dx: number[] = [];
  const slope: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    dx[i] = points[i + 1]![0] - points[i]![0];
    slope[i] = (points[i + 1]![1] - points[i]![1]) / (dx[i] || 1);
  }
  const t: number[] = [slope[0]!];
  for (let i = 1; i < n - 1; i++) {
    const a = slope[i - 1]!;
    const b = slope[i]!;
    t[i] = a * b <= 0 ? 0 : (3 * (dx[i - 1]! + dx[i]!)) / ((2 * dx[i]! + dx[i - 1]!) / a + (dx[i]! + 2 * dx[i - 1]!) / b);
  }
  t[n - 1] = slope[n - 2]!;
  let d = `M${points[0]![0]},${points[0]![1]}`;
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = points[i]!;
    const [x1, y1] = points[i + 1]!;
    const h = (x1 - x0) / 3;
    d += `C${x0 + h},${y0 + h * t[i]!},${x1 - h},${y1 - h * t[i + 1]!},${x1},${y1}`;
  }
  return d;
}

export function NvChart({
  data,
  bars = [],
  line,
  height = 220,
  expanded = false,
  format,
  ticks,
  goal,
  band,
  ariaLabel,
  onSelect,
  labelEvery = 1,
  smooth = true,
  hideBars = false,
  hideLine = false,
  peak = false,
}: Props) {
  const [wrapRef, width] = useWidth<HTMLDivElement>();
  const seen = useInView(wrapRef);
  const [active, setActive] = React.useState<number | null>(null);
  // Toque: o primeiro toque só mostra a data; abre o dia só no segundo toque, no mesmo ponto.
  const lastPointer = React.useRef<string>("mouse");
  const tapPrev = React.useRef<number | null>(null);
  const uid = React.useId().replace(/:/g, "");

  const n = data.length;

  const maxData = Math.max(
    1,
    ...data.map((d) => (d.bars ?? []).reduce((s, v) => s + Math.max(0, v), 0)),
    ...data.map((d) => d.line ?? 0),
    goal?.value ?? 0,
    band?.to ?? 0,
  );
  const yTicks = ticks?.length ? ticks : niceTicks(maxData);
  const yMax = Math.max(maxData, yTicks.at(-1) ?? maxData);
  const maxTickLength = Math.max(1, ...yTicks.map((t) => format(t).length));
  const padL = expanded ? Math.max(48, maxTickLength * 7 + 16) : 44;
  const padR = expanded ? 18 : 12;
  const padT = expanded ? 25 : 24;
  const padB = labelEvery > 0 ? (expanded ? 31 : 26) : 6;
  const innerW = Math.max(0, width - padL - padR);
  const innerH = Math.max(0, height - padT - padB);
  const y = (v: number) => padT + innerH - (Math.max(0, v) / yMax) * innerH;
  const step = n ? innerW / n : 0;
  const cx = (i: number) => padL + step * i + step / 2;
  const barW = expanded ? Math.max(1, Math.min(54, step * 0.57)) : Math.max(4, Math.min(34, step * 0.56));
  // Rótulos do eixo x nunca se encostam: afina conforme a largura real.
  const labelWidth = expanded ? Math.max(46, ...data.map((d) => d.label.length * 6.5 + 12)) : 46;
  const every = labelEvery > 0 ? Math.max(labelEvery, Math.ceil(labelWidth / Math.max(1, step))) : 0;

  const peakIdx = peak && !hideBars && bars.length === 1
    ? data.reduce((best, d, i) => ((d.bars?.[0] ?? 0) > (data[best]?.bars?.[0] ?? 0) ? i : best), 0)
    : -1;
  const linePts = line && !hideLine
    ? data
        .map((d, i) => (d.line === null || d.line === undefined ? null : ([cx(i), y(d.line)] as [number, number])))
        .filter((p): p is [number, number] => !!p)
    : [];
  const linePath = smooth
    ? monotonePath(linePts)
    : linePts.map(([px, py], k) => `${k ? "L" : "M"}${px},${py}`).join("");
  const last = linePts.at(-1);
  const areaPath =
    line?.area && !hideLine && linePts.length > 1
      ? `${linePath}L${last![0]},${padT + innerH}L${linePts[0]![0]},${padT + innerH}Z`
      : "";

  const pick = (clientX: number) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect || !n) return;
    const i = Math.floor((clientX - rect.left - padL) / (step || 1));
    setActive(Math.min(n - 1, Math.max(0, i)));
  };
  const point = active === null ? null : data[active];

  // A dica mede a própria largura e fica sempre dentro do gráfico (nunca sai pela borda da tela).
  const tipRef = React.useRef<HTMLDivElement>(null);
  const [tipW, setTipW] = React.useState(0);
  React.useLayoutEffect(() => {
    const w = tipRef.current?.offsetWidth ?? 0;
    if (w && Math.abs(w - tipW) > 1) setTipW(w);
  }, [active, width, tipW]);
  const tipHalf = Math.min((tipW || 180) / 2, width / 2);
  const tipLeft = active === null ? 0 : Math.min(Math.max(cx(active), tipHalf), width - tipHalf);

  // No toque, a dica fecha ao tocar fora do gráfico (o mouse já fecha ao sair).
  React.useEffect(() => {
    if (active === null) return;
    const close = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setActive(null);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [active, wrapRef]);
  const activeValue =
    point && (line && !hideLine ? point.line : hideBars ? null : (point.bars ?? []).reduce((s, v) => s + v, 0));

  return (
    <div
      ref={wrapRef}
      className="nv-chart"
      data-seen={seen || undefined}
      style={{ height, cursor: onSelect ? "pointer" : "default" }}
      tabIndex={0}
      role="group"
      aria-label={`${ariaLabel}. Use as setas para percorrer os períodos.`}
      onPointerMove={(e) => pick(e.clientX)}
      onPointerDown={(e) => {
        lastPointer.current = e.pointerType;
        tapPrev.current = active;
        pick(e.clientX);
      }}
      onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
      onClick={() => {
        if (active === null) return;
        // No toque, o gesto de deslizar ou o primeiro toque nunca abre o dia.
        if (lastPointer.current === "touch" && tapPrev.current !== active) return;
        onSelect?.(active);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          setActive((a) => {
            const base = a ?? (e.key === "ArrowRight" ? -1 : n);
            return Math.min(n - 1, Math.max(0, base + (e.key === "ArrowRight" ? 1 : -1)));
          });
        } else if (e.key === "Enter" && active !== null) onSelect?.(active);
        else if (e.key === "Escape") setActive(null);
      }}
      onBlur={() => setActive(null)}
    >
      {width > 0 && (
        <svg width={width} height={height} aria-hidden="true">
          <defs>
            {bars.length === 1 && bars[0] && (
              <linearGradient id={`bar-${uid}`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#fff" stopOpacity={0.32} />
                <stop offset="14%" stopColor={bars[0].color} stopOpacity={1} />
                <stop offset="100%" stopColor={bars[0].color} stopOpacity={0.62} />
              </linearGradient>
            )}
            {bars.length === 1 && bars[0] && (
              <linearGradient id={`bar-peak-${uid}`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#fff" stopOpacity={0.55} />
                <stop offset="16%" stopColor={bars[0].color} stopOpacity={1} />
                <stop offset="100%" stopColor={bars[0].color} stopOpacity={0.7} />
              </linearGradient>
            )}
            {line?.area && (
              <linearGradient id={`area-${uid}`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor={line.color} stopOpacity={0.28} />
                <stop offset="100%" stopColor={line.color} stopOpacity={0} />
              </linearGradient>
            )}
          </defs>
          {/* grade */}
          {yTicks.map((t) => (
            <g key={t}>
              <line x1={padL} x2={width - padR} y1={y(t)} y2={y(t)} className="nv-grid" />
              <text x={padL - 8} y={y(t)} dy="0.32em" textAnchor="end" className="nv-axis">
                {format(t)}
              </text>
            </g>
          ))}
          {band && (
            <g>
              <rect x={padL} width={innerW} y={y(band.to)} height={Math.max(0, y(band.from) - y(band.to))} className="nv-band" />
              {band.label && (
                <text x={padL + 6} y={y(band.to) + 12} className="nv-axis">
                  {band.label}
                </text>
              )}
            </g>
          )}
          {active !== null && (
            <rect x={cx(active) - step / 2 + 2} y={padT - 4} width={Math.max(0, step - 4)} height={innerH + 8} rx={10} className="nv-hover" />
          )}
          {/* barras */}
          {!hideBars && data.map((d, i) => {
            let acc = 0;
            const parts = d.bars ?? [];
            const top = parts.reduce((s, v) => s + Math.max(0, v), 0);
            const isPeak = i === peakIdx;
            return (
              <g
                key={i}
                className="nv-bars"
                data-today={d.today || undefined}
                data-peak={isPeak || undefined}
                data-empty={top <= 0 || undefined}
                style={{ transitionDelay: `${Math.min(i * 12, 120)}ms`, transformOrigin: `${cx(i)}px ${padT + innerH}px` }}
                opacity={active === null || active === i ? 1 : 0.72}
              >
                <rect x={cx(i) - barW / 2} y={padT} width={barW} height={innerH} rx={Math.min(6, barW / 2)} className="nv-slot" />
                {parts.map((v, k) => {
                  if (v <= 0) return null;
                  const y0 = y(acc);
                  acc += v;
                  const y1 = y(acc);
                  const h = Math.max(0, y0 - y1);
                  const isTop = acc === top;
                  const r = isTop ? Math.min(6, barW / 2, h) : 0;
                  const x = cx(i) - barW / 2;
                  const gap = k > 0 ? 1 : 0;
                  return (
                    <path
                      key={k}
                      fill={bars.length === 1 ? `url(#bar-${isPeak ? "peak-" : ""}${uid})` : bars[k]?.color}
                      d={roundedTop(x, y1, barW, Math.max(0, h - gap), r)}
                    />
                  );
                })}
                {top <= 0 && (
                  <path
                    className="nv-zero"
                    d={roundedTop(
                      cx(i) - barW / 2,
                      padT + innerH - Math.max(5, innerH * 0.035),
                      barW,
                      Math.max(5, innerH * 0.035),
                      Math.min(4, barW / 2),
                    )}
                  />
                )}
              </g>
            );
          })}
          {peakIdx >= 0 && (data[peakIdx]?.bars?.[0] ?? 0) > 0 && active !== peakIdx && (
            <text x={cx(peakIdx)} y={y(data[peakIdx]!.bars![0]!) - 7} textAnchor="middle" className="nv-peak">
              {format(data[peakIdx]!.bars![0]!)}
            </text>
          )}
          {!hideBars && step >= 26 &&
            data.map((d, i) => {
              if (!d.tag) return null;
              const top = (d.bars ?? []).reduce((sum, v) => sum + Math.max(0, v), 0);
              return (
                <text key={`tag${i}`} x={cx(i)} y={y(top) - 6} textAnchor="middle" className="nv-tag">
                  {d.tag}
                </text>
              );
            })}
          {goal && (
            <g>
              <line x1={padL} x2={width - padR} y1={y(goal.value)} y2={y(goal.value)} className="nv-goal" />
              <text x={width - padR} y={y(goal.value) - 6} textAnchor="end" className="nv-axis">
                {goal.label}
              </text>
            </g>
          )}
          {/* linha */}
          {line && !hideLine && linePts.length > 0 && (
            <g>
              {areaPath && <path d={areaPath} fill={`url(#area-${uid})`} className="nv-area" />}
              <path d={linePath} fill="none" stroke={line.color} strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="nv-line nv-line-main" />
              {n <= 31 && (
                <g className="nv-dots">
                  {data.map((d, i) =>
                    d.line === null || d.line === undefined ? null : (
                      <circle
                        key={i}
                        cx={cx(i)}
                        cy={y(d.line)}
                        r={active === i ? 5 : 2.75}
                        fill={active === i ? line.color : "var(--nv-card)"}
                        stroke={line.color}
                        strokeWidth={1.75}
                        className="nv-dot"
                      />
                    ),
                  )}
                </g>
              )}
            </g>
          )}
          {/* eixo x */}
          {data.map((d, i) =>
            every > 0 && ((n - 1 - i) % every === 0) ? (
              <text
                key={i}
                x={cx(i)}
                y={height - (expanded ? 10 : 8)}
                textAnchor="middle"
                className="nv-axis"
                data-active={active === i || undefined}
                data-today={d.today || undefined}
              >
                {d.label}
              </text>
            ) : null,
          )}
          {/* cruz */}
          {active !== null && point && (
            <g className="nv-cross">
              <line x1={cx(active)} x2={cx(active)} y1={padT} y2={padT + innerH} />
              {activeValue !== null && activeValue !== undefined && (
                <>
                  <line x1={padL} x2={width - padR} y1={y(activeValue)} y2={y(activeValue)} />
                  <g transform={`translate(${padL - 4}, ${y(activeValue)})`}>
                    <rect x={expanded ? -(padL - 5) : -40} y={-10} width={expanded ? padL - 5 : 40} height={20} rx={10} className="nv-pill" />
                    <text x={expanded ? -(padL - 5) / 2 : -20} dy="0.32em" textAnchor="middle" className="nv-pill-text">
                      {format(activeValue)}
                    </text>
                  </g>
                </>
              )}
            </g>
          )}
        </svg>
      )}
      {active !== null && point && width > 0 && (
        <div
          ref={tipRef}
          className="nv-tip"
          role="status"
          style={{
            left: tipLeft,
            top: 8,
          }}
        >
          <p>{point.title}</p>
          <ul>
            {!hideBars && (point.bars ?? []).map((v, k) => (
              <li key={k}>
                <i style={{ background: bars[k]?.color }} />
                <span>{bars[k]?.label}</span>
                <b>{format(v)}</b>
              </li>
            ))}
            {line && !hideLine && point.line !== null && point.line !== undefined && (
              <li>
                <i data-line style={{ background: line.color }} />
                <span>{line.label}</span>
                <b>{format(point.line)}</b>
              </li>
            )}
            {point.extra?.map((x) => (
              <li key={x.label}>
                <i data-line style={{ background: x.color ?? "transparent" }} />
                <span>{x.label}</span>
                <b>{x.value}</b>
              </li>
            ))}
          </ul>
        </div>
      )}
      <span className="sr-only" aria-live="polite">
        {point
          ? `${point.title}: ${[
              ...(point.bars ?? []).map((v, k) => `${bars[k]?.label} ${format(v)}`),
              ...(line && point.line != null ? [`${line.label} ${format(point.line)}`] : []),
              ...(point.extra ?? []).map((x) => `${x.label} ${x.value}`),
            ].join(", ")}`
          : ""}
      </span>
      <style>{`.nv-chart{--nv-ease:${EASE}}`}</style>
    </div>
  );
}

function roundedTop(x: number, yTop: number, w: number, h: number, r: number) {
  if (h <= 0) return "";
  const rr = Math.min(r, h);
  return `M${x},${yTop + h}V${yTop + rr}Q${x},${yTop} ${x + rr},${yTop}H${x + w - rr}Q${x + w},${yTop} ${x + w},${yTop + rr}V${yTop + h}Z`;
}

export function niceTicks(max: number, count = 4) {
  const raw = max / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw || 1)));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? raw;
  return Array.from({ length: Math.ceil(max / step) + 1 }, (_, i) => +(i * step).toFixed(6));
}

/** Minilinha dos cartões: mesma cor da categoria, desenho animado e ponto final pulsando. */
export function NvSparkline({ values, color, height = 40 }: { values: number[]; color: string; height?: number }) {
  const [ref, width] = useWidth<HTMLSpanElement>();
  const seen = useInView(ref);
  const uid = React.useId().replace(/:/g, "");
  const max = Math.max(1, ...values);
  const pts = values.map(
    (v, i) =>
      [
        3 + (i * Math.max(0, width - 6)) / Math.max(1, values.length - 1),
        4 + (height - 8) * (1 - Math.max(0, v) / max),
      ] as [number, number],
  );
  const d = monotonePath(pts);
  const last = pts.at(-1);
  return (
    <span ref={ref} className="nv-spark" data-seen={seen || undefined} style={{ height }} aria-hidden="true">
      {width > 0 && pts.length > 1 && (
        <svg width={width} height={height}>
          <defs>
            <linearGradient id={`sp-${uid}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.3} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <path d={`${d}L${last![0]},${height}L${pts[0]![0]},${height}Z`} fill={`url(#sp-${uid})`} className="nv-area" />
          <path d={d} fill="none" stroke={color} strokeWidth={1.75} strokeLinecap="round" pathLength={1} className="nv-line" />
          <circle cx={last![0]} cy={last![1]} r={3} fill={color} className="nv-pulse" style={{ transformOrigin: `${last![0]}px ${last![1]}px` }} />
          <circle cx={last![0]} cy={last![1]} r={3} fill={color} />
        </svg>
      )}
    </span>
  );
}
