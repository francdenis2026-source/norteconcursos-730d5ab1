import * as React from "react";
import { Link } from "@tanstack/react-router";
import { Activity, ArrowRight, CalendarRange, Crosshair, Gauge, Sparkles } from "lucide-react";
import type { TrainingRecord } from "@/lib/studentDashboard";
import { acreDateKey } from "@/lib/acreTime";
import { shortDuration } from "@/lib/dashboardTrends";
import "@/styles/study-pulse.css";

/**
 * Painel de desempenho: tempo, precisão, disciplinas e semana-tipo em gráficos
 * próprios (SVG), interativos e ligados aos dados reais do aluno.
 */

type Day = { date: string; seconds: number };
type Period = 7 | 30 | 84;
type Answer = { day: string; ok: boolean; subject: string };

type Props = {
  /** 84 dias em ordem cronológica, o último é hoje. */
  days: Day[];
  rows: TrainingRecord[] | undefined;
  today: string;
  dailyGoalSeconds: number | null;
  weeklyGoalSeconds: number | null;
  onOpenDay: (key: string, trigger: HTMLElement) => void;
};

const PERIODS: ReadonlyArray<readonly [Period, string]> = [
  [7, "7 dias"],
  [30, "30 dias"],
  [84, "12 semanas"],
];
const ACTIVE = 60;
const WD = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const WD_LONG = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
const dow = (d: string) => new Date(`${d}T12:00:00Z`).getUTCDay();
const fmtDay = (d: string) =>
  new Date(`${d}T12:00:00Z`)
    .toLocaleDateString("pt-BR", { day: "2-digit", month: "short", timeZone: "UTC" })
    .replace(".", "");
const MON = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const fmtAxis = (d: string) => `${Number(d.slice(8, 10))} ${MON[Number(d.slice(5, 7)) - 1] ?? ""}`;
const pct = (ok: number, total: number) => (total ? Math.round((ok / total) * 100) : 0);
const svgId = (raw: string) => raw.replace(/[^a-zA-Z0-9_-]/g, "");

const useIsoLayoutEffect = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;

function useWidth<T extends HTMLElement>() {
  const ref = React.useRef<T>(null);
  const [width, setWidth] = React.useState(0);
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    setWidth(Math.round(el.getBoundingClientRect().width));
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width;
      if (w) setWidth(Math.round(w));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

function reducedMotion() {
  return typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

function useCountUp(target: number, ms = 900) {
  const [value, setValue] = React.useState(target);
  const from = React.useRef(0);
  React.useEffect(() => {
    const start = from.current;
    if (reducedMotion() || start === target) {
      from.current = target;
      setValue(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / ms);
      const cur = start + (target - start) * (1 - Math.pow(1 - p, 3));
      from.current = cur;
      setValue(cur);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return value;
}

/** Curva monotônica (Fritsch–Carlson): suave, sem "passar" dos valores reais. */
function smoothPath(pts: Array<[number, number]>) {
  const n = pts.length;
  if (!n) return "";
  if (n === 1) return `M${pts[0]![0]},${pts[0]![1]}`;
  const m: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    const dx = pts[i + 1]![0] - pts[i]![0] || 1;
    m.push((pts[i + 1]![1] - pts[i]![1]) / dx);
  }
  const t: number[] = pts.map((_, i) =>
    i === 0 ? m[0]! : i === n - 1 ? m[n - 2]! : m[i - 1]! * m[i]! <= 0 ? 0 : (m[i - 1]! + m[i]!) / 2,
  );
  for (let i = 0; i < n - 1; i++) {
    if (m[i] === 0) {
      t[i] = 0;
      t[i + 1] = 0;
      continue;
    }
    const a = t[i]! / m[i]!;
    const b = t[i + 1]! / m[i]!;
    const s = a * a + b * b;
    if (s > 9) {
      const k = 3 / Math.sqrt(s);
      t[i] = k * a * m[i]!;
      t[i + 1] = k * b * m[i]!;
    }
  }
  let d = `M${pts[0]![0].toFixed(1)},${pts[0]![1].toFixed(1)}`;
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = pts[i]!;
    const [x1, y1] = pts[i + 1]!;
    const h = (x1 - x0) / 3;
    d += `C${(x0 + h).toFixed(1)},${(y0 + t[i]! * h).toFixed(1)},${(x1 - h).toFixed(1)},${(y1 - t[i + 1]! * h).toFixed(1)},${x1.toFixed(1)},${y1.toFixed(1)}`;
  }
  return d;
}

function hoursTicks(maxSeconds: number) {
  const h = maxSeconds / 3600;
  const step = h <= 1 ? 0.25 : h <= 3 ? 1 : h <= 8 ? 2 : h <= 16 ? 4 : 6;
  const top = Math.max(step, Math.ceil(h / step) * step);
  const ticks: number[] = [];
  for (let v = 0; v <= top + 1e-9; v += step) ticks.push(v * 3600);
  return { top: top * 3600, ticks };
}
const tickLabel = (s: number) => {
  const h = s / 3600;
  return h < 1 && h > 0 ? `${Math.round(h * 60)}min` : `${Math.round(h)}h`;
};

const anchorFor = (x: number, width: number) => (x > width - 30 ? "end" : x < 50 ? "start" : "middle");

/* --------------------------------- Board --------------------------------- */

export function StudyPulseBoard({ days, rows, today, dailyGoalSeconds, weeklyGoalSeconds, onOpenDay }: Props) {
  const [period, setPeriod] = React.useState<Period>(30);

  // Vale a primeira resposta de cada questão, como no restante do painel.
  const answers = React.useMemo<Answer[]>(() => {
    if (!rows) return [];
    const seen = new Set<string>();
    return rows
      .map((r) => ({ r, time: Date.parse(r.created_at) }))
      .filter(({ r, time }) => Number.isFinite(time) && typeof r.is_correct === "boolean" && !!r.question_id)
      .sort((a, b) => a.time - b.time || a.r.id.localeCompare(b.r.id))
      .filter(({ r }) => {
        const k = `${r.question_source}|${r.question_id}`;
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .map(({ r, time }) => ({ day: acreDateKey(new Date(time)), ok: r.is_correct, subject: r.subject?.trim() || "Geral" }))
      .filter((a) => a.day <= today);
  }, [rows, today]);

  const view = React.useMemo(() => {
    const cur = days.slice(-period);
    const prev = days.slice(-2 * period, -period);
    const from = cur[0]?.date ?? today;
    const prevFrom = prev[0]?.date ?? null;
    const curAns = answers.filter((a) => a.day >= from);
    const prevAns = prevFrom ? answers.filter((a) => a.day >= prevFrom && a.day < from) : [];
    const sum = (list: Day[]) => list.reduce((s, d) => s + d.seconds, 0);
    const curSec = sum(cur);
    const prevSec = prev.length === cur.length ? sum(prev) : null;
    const ok = curAns.filter((a) => a.ok).length;
    const prevOk = prevAns.filter((a) => a.ok).length;
    const activeDays = cur.filter((d) => d.seconds >= ACTIVE).length;
    return {
      cur,
      curSec,
      prevSec,
      activeDays,
      curAns,
      ok,
      total: curAns.length,
      acc: pct(ok, curAns.length),
      prevAcc: prevAns.length ? pct(prevOk, prevAns.length) : null,
      prevTotal: prevFrom ? prevAns.length : null,
    };
  }, [days, answers, period, today]);

  const week = days.slice(-7).reduce((s, d) => s + d.seconds, 0);
  const ringValue = weeklyGoalSeconds
    ? Math.min(1, week / weeklyGoalSeconds)
    : view.cur.length
      ? view.activeDays / view.cur.length
      : 0;

  const subjects = React.useMemo(() => {
    const source = view.curAns.length >= 6 ? view.curAns : answers;
    const map = new Map<string, { ok: number; total: number }>();
    for (const a of source) {
      const s = map.get(a.subject) ?? { ok: 0, total: 0 };
      s.total++;
      if (a.ok) s.ok++;
      map.set(a.subject, s);
    }
    return {
      allTime: source !== view.curAns,
      list: [...map.entries()]
        .map(([name, s]) => ({ name, ...s, acc: pct(s.ok, s.total) }))
        .sort((a, b) => b.total - a.total)
        .slice(0, 6),
    };
  }, [view.curAns, answers]);

  const weekdays = React.useMemo(() => {
    const base = days.slice(-Math.max(period, 28));
    const acc = Array.from({ length: 7 }, () => ({ sum: 0, n: 0 }));
    for (const d of base) {
      const w = acc[dow(d.date)]!;
      w.sum += d.seconds;
      w.n++;
    }
    return acc.map((w, i) => ({ i, avg: w.n ? w.sum / w.n : 0 }));
  }, [days, period]);

  const weakest = subjects.list.filter((s) => s.total >= 3).sort((a, b) => a.acc - b.acc)[0] ?? null;
  const bestDay = weekdays.reduce((m, w) => (w.avg > m.avg ? w : m), weekdays[0]!);
  const empty = view.curSec < ACTIVE && view.total === 0;

  return (
    <section className="spx" aria-labelledby="spx-title">
      <header className="spx-head">
        <span className="spx-head__icon" aria-hidden="true">
          <Sparkles />
        </span>
        <span className="spx-head__txt">
          <h3 id="spx-title">Painel de desempenho</h3>
          <small>Tempo, precisão e padrões do seu estudo</small>
        </span>
        <span className="spx-seg" role="group" aria-label="Período do painel">
          {PERIODS.map(([value, label]) => (
            <button key={value} type="button" aria-pressed={period === value} onClick={() => setPeriod(value)}>
              {label}
            </button>
          ))}
        </span>
      </header>

      <div className="spx-pulse">
        <GoalRing
          value={ringValue}
          label={weeklyGoalSeconds ? "Meta da semana" : "Dias ativos"}
          detail={
            weeklyGoalSeconds
              ? `${shortDuration(week)} de ${shortDuration(weeklyGoalSeconds)}`
              : `${view.activeDays} de ${view.cur.length} dias`
          }
        />
        <div className="spx-kpis">
          <Kpi
            tone="gold"
            label="Tempo no período"
            value={view.curSec}
            format={(v) => shortDuration(v)}
            delta={view.prevSec !== null && view.prevSec > 0 ? Math.round(((view.curSec - view.prevSec) / view.prevSec) * 100) : null}
            unit="%"
          />
          <Kpi
            tone="green"
            label="Precisão"
            value={view.acc}
            format={(v) => (view.total ? `${Math.round(v)}%` : "—")}
            delta={view.prevAcc !== null && view.total ? view.acc - view.prevAcc : null}
            unit=" p.p."
          />
          <Kpi
            tone="blue"
            label="Questões"
            value={view.total}
            format={(v) => Math.round(v).toLocaleString("pt-BR")}
            delta={view.prevTotal ? Math.round(((view.total - view.prevTotal) / view.prevTotal) * 100) : null}
            unit="%"
          />
          <Kpi
            tone="violet"
            label="Média por dia ativo"
            value={view.activeDays ? view.curSec / view.activeDays : 0}
            format={(v) => shortDuration(v)}
            delta={null}
            unit=""
          />
        </div>
      </div>

      {empty ? (
        <div className="spx-empty">
          <p>Sem estudo registrado neste período. Responda algumas questões para acender o painel.</p>
          <Link to="/dashboard/question-trainer" className="spx-cta">
            Treinar agora <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <>
          <p className="spx-insight">
            <Sparkles aria-hidden="true" />
            <span>
              {bestDay.avg >= ACTIVE ? (
                <>
                  Você rende mais na <b>{WD_LONG[bestDay.i]}</b> ({shortDuration(bestDay.avg)} em média)
                </>
              ) : (
                <>Registre mais dias para descobrir seu melhor dia da semana</>
              )}
              {weakest ? (
                <>
                  {" · "}reforce <b>{weakest.name}</b> ({weakest.acc}% de acerto).
                </>
              ) : (
                "."
              )}
            </span>
            {weakest ? (
              <Link
                to="/dashboard/question-trainer"
                search={{ mode: "reforco", subject: weakest.name }}
                className="spx-insight__go"
              >
                Reforçar <ArrowRight aria-hidden="true" />
              </Link>
            ) : null}
          </p>

          <div className="spx-grid">
            <article className="spx-card spx-card--wide" data-tone="gold">
              <CardHead icon={Activity} title="Curva de energia" hint="Toque para detalhar" />
              <EnergyChart
                key={`e${period}`}
                all={days}
                days={view.cur}
                goal={dailyGoalSeconds}
                onOpenDay={onOpenDay}
              />
            </article>

            <article className="spx-card spx-card--wide" data-tone="green">
              <CardHead
                icon={Crosshair}
                title="Acertos e precisão"
                hint={period === 84 ? "Agrupado por semana" : "Por dia"}
              />
              <AccuracyChart key={`a${period}`} days={view.cur} answers={view.curAns} weekly={period === 84} />
            </article>

            <article className="spx-card" data-tone="violet">
              <CardHead
                icon={Gauge}
                title="Radar das disciplinas"
                hint={subjects.allTime ? "Todo o histórico" : "No período"}
              />
              <SubjectRadar key={`s${period}`} list={subjects.list} />
            </article>

            <article className="spx-card" data-tone="blue">
              <CardHead icon={CalendarRange} title="Sua semana-tipo" hint="Média por dia" />
              <WeekRose key={`w${period}`} data={weekdays} />
            </article>
          </div>
        </>
      )}
    </section>
  );
}

function CardHead({ icon: Icon, title, hint }: { icon: typeof Activity; title: string; hint: string }) {
  return (
    <header className="spx-card__head">
      <span className="spx-card__icon" aria-hidden="true">
        <Icon />
      </span>
      <h4>{title}</h4>
      <small>{hint}</small>
    </header>
  );
}

/* --------------------------------- KPIs ---------------------------------- */

function Kpi({
  tone,
  label,
  value,
  format,
  delta,
  unit,
}: {
  tone: string;
  label: string;
  value: number;
  format: (v: number) => string;
  delta: number | null;
  unit: string;
}) {
  const shown = useCountUp(value);
  return (
    <div className="spx-kpi" data-tone={tone}>
      <span>{label}</span>
      <strong>{format(shown)}</strong>
      {delta !== null && Number.isFinite(delta) ? (
        <em data-dir={delta > 0 ? "up" : delta < 0 ? "down" : "flat"}>
          {delta > 0 ? "▲" : delta < 0 ? "▼" : "•"} {Math.abs(delta)}
          {unit} <small>vs. anterior</small>
        </em>
      ) : (
        <em data-dir="flat">
          <small>sem comparação</small>
        </em>
      )}
    </div>
  );
}

function GoalRing({ value, label, detail }: { value: number; label: string; detail: string }) {
  const shown = useCountUp(value * 100, 1200);
  const id = svgId(React.useId());
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div className="spx-ring" role="img" aria-label={`${label}: ${Math.round(value * 100)}%, ${detail}`}>
      <svg viewBox="0 0 132 132" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" className="spx-stop-gold-a" />
            <stop offset="100%" className="spx-stop-gold-b" />
          </linearGradient>
          <filter id={`${id}f`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.2" />
          </filter>
        </defs>
        <circle cx="66" cy="66" r={r} className="spx-ring__track" />
        {Array.from({ length: 40 }, (_, i) => {
          const a = (i / 40) * Math.PI * 2 - Math.PI / 2;
          return (
            <line
              key={i}
              x1={66 + Math.cos(a) * 62}
              y1={66 + Math.sin(a) * 62}
              x2={66 + Math.cos(a) * (i % 5 ? 60 : 58)}
              y2={66 + Math.sin(a) * (i % 5 ? 60 : 58)}
              className="spx-ring__tick"
            />
          );
        })}
        <circle
          cx="66"
          cy="66"
          r={r}
          className="spx-ring__glow"
          stroke={`url(#${id}g)`}
          filter={`url(#${id}f)`}
          strokeDasharray={`${(c * shown) / 100} ${c}`}
          transform="rotate(-90 66 66)"
        />
        <circle
          cx="66"
          cy="66"
          r={r}
          className="spx-ring__bar"
          stroke={`url(#${id}g)`}
          strokeDasharray={`${(c * shown) / 100} ${c}`}
          transform="rotate(-90 66 66)"
        />
      </svg>
      <span className="spx-ring__center">
        <strong>{Math.round(shown)}%</strong>
        <small>{label}</small>
        <em>{detail}</em>
      </span>
    </div>
  );
}

/* ------------------------------ Tooltip util ----------------------------- */

function Tip({ x, width, children }: { x: number; width: number; children: React.ReactNode }) {
  const left = Math.max(70, Math.min(width - 70, x));
  return (
    <div className="spx-tip" style={{ left }} role="status">
      {children}
    </div>
  );
}

/* ------------------------------ Energy chart ----------------------------- */

function EnergyChart({
  all,
  days,
  goal,
  onOpenDay,
}: {
  all: Day[];
  days: Day[];
  goal: number | null;
  onOpenDay: (key: string, trigger: HTMLElement) => void;
}) {
  const [ref, width] = useWidth<HTMLDivElement>();
  const [hover, setHover] = React.useState<number | null>(null);
  const id = svgId(React.useId());
  const H = width < 480 ? 190 : 230;
  const L = 38;
  const R = 10;
  const T = 14;
  const B = 24;
  const offset = all.length - days.length;
  // Média móvel de 7 dias (usa os dias anteriores ao período quando existem).
  const avg = days.map((_, i) => {
    const end = offset + i + 1;
    const win = all.slice(Math.max(0, end - 7), end);
    return win.reduce((s, d) => s + d.seconds, 0) / (win.length || 1);
  });
  const max = Math.max(...days.map((d) => d.seconds), goal ?? 0, 1800);
  const { top, ticks } = hoursTicks(max * 1.08);
  const iw = Math.max(1, width - L - R);
  const ih = H - T - B;
  const step = days.length > 1 ? iw / (days.length - 1) : iw;
  const X = (i: number) => L + (days.length > 1 ? i * step : iw / 2);
  const Y = (s: number) => T + ih - (s / top) * ih;
  const line = smoothPath(days.map((d, i) => [X(i), Y(d.seconds)]));
  const avgLine = smoothPath(avg.map((s, i) => [X(i), Y(s)]));
  const area = line ? `${line}L${X(days.length - 1)},${T + ih}L${X(0)},${T + ih}Z` : "";
  const labelEvery = Math.max(1, Math.ceil(days.length / Math.max(2, Math.floor(iw / (days.length <= 7 ? 36 : 70)))));
  const peak = days.reduce((m, d, i) => (d.seconds > (days[m]?.seconds ?? 0) ? i : m), 0);

  const pick = (clientX: number, el: Element) => {
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const i = days.length > 1 ? Math.round((x - L) / step) : 0;
    setHover(Math.max(0, Math.min(days.length - 1, i)));
  };
  const h = hover !== null ? days[hover] : null;

  return (
    <div className="spx-chart" ref={ref}>
      {width > 0 ? (
        <svg
          width={width}
          height={H}
          className="spx-svg"
          tabIndex={0}
          role="img"
          aria-label="Tempo de estudo por dia no período. Use as setas para navegar e Enter para abrir o dia."
          onPointerMove={(e) => pick(e.clientX, e.currentTarget)}
          onPointerDown={(e) => pick(e.clientX, e.currentTarget)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setHover(null)}
          onClick={(e) => h && onOpenDay(h.date, e.currentTarget as unknown as HTMLElement)}
          onBlur={() => setHover(null)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
              e.preventDefault();
              const dir = e.key === "ArrowRight" ? 1 : -1;
              setHover((v) => Math.max(0, Math.min(days.length - 1, (v ?? days.length - 1) + (v === null ? 0 : dir))));
            } else if (e.key === "Enter" && h) {
              onOpenDay(h.date, e.currentTarget as unknown as HTMLElement);
            }
          }}
        >
          <defs>
            <linearGradient id={`${id}a`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" className="spx-stop-area-a" />
              <stop offset="100%" className="spx-stop-area-b" />
            </linearGradient>
            <linearGradient id={`${id}l`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" className="spx-stop-gold-b" />
              <stop offset="100%" className="spx-stop-gold-a" />
            </linearGradient>
            <filter id={`${id}glow`} x="-10%" y="-40%" width="120%" height="180%">
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={L} x2={width - R} y1={Y(t)} y2={Y(t)} className="spx-grid-line" />
              <text x={L - 6} y={Y(t) + 4} className="spx-axis" textAnchor="end">
                {tickLabel(t)}
              </text>
            </g>
          ))}
          {days.map((d, i) =>
            i % labelEvery === (days.length - 1) % labelEvery ? (
              <text key={d.date} x={X(i)} y={H - 6} className="spx-axis" textAnchor={anchorFor(X(i), width)}>
                {days.length <= 7 ? WD[dow(d.date)] : fmtAxis(d.date)}
              </text>
            ) : null,
          )}
          <path d={area} fill={`url(#${id}a)`} className="spx-area" />
          {goal ? (
            <g className="spx-goal">
              <line x1={L} x2={width - R} y1={Y(goal)} y2={Y(goal)} />
              <text x={width - R} y={Y(goal) - 6} textAnchor="end">
                meta {shortDuration(goal)}
              </text>
            </g>
          ) : null}
          <path d={avgLine} className="spx-avg" pathLength={1} />
          <path d={line} className="spx-line-glow" stroke={`url(#${id}l)`} filter={`url(#${id}glow)`} />
          <path d={line} className="spx-line" stroke={`url(#${id}l)`} pathLength={1} />
          {days[peak] && days[peak]!.seconds >= ACTIVE ? (
            <g className="spx-peak" transform={`translate(${X(peak)},${Y(days[peak]!.seconds)})`}>
              <circle r="9" className="spx-peak__halo" />
              <circle r="4.5" />
            </g>
          ) : null}
          {h && hover !== null ? (
            <g className="spx-cursor">
              <line x1={X(hover)} x2={X(hover)} y1={T} y2={T + ih} />
              <circle cx={X(hover)} cy={Y(h.seconds)} r="6" />
              <circle cx={X(hover)} cy={Y(avg[hover] ?? 0)} r="3.5" className="spx-cursor__avg" />
            </g>
          ) : null}
        </svg>
      ) : (
        <div style={{ height: H }} />
      )}
      {h && hover !== null ? (
        <Tip x={X(hover)} width={width}>
          <b>
            {WD[dow(h.date)]}, {fmtDay(h.date)}
          </b>
          <span>
            <i data-c="gold" /> {shortDuration(h.seconds)}
          </span>
          <span>
            <i data-c="soft" /> média 7d {shortDuration(avg[hover] ?? 0)}
          </span>
          {goal ? <span>{pct(h.seconds, goal)}% da meta</span> : null}
        </Tip>
      ) : null}
      <ul className="spx-legend" aria-hidden="true">
        <li data-c="gold">Tempo ativo</li>
        <li data-c="soft">Média de 7 dias</li>
        {goal ? <li data-c="dash">Meta diária</li> : null}
      </ul>
    </div>
  );
}

/* ----------------------------- Accuracy chart ---------------------------- */

function AccuracyChart({ days, answers, weekly }: { days: Day[]; answers: Answer[]; weekly: boolean }) {
  const [ref, width] = useWidth<HTMLDivElement>();
  const [hover, setHover] = React.useState<number | null>(null);
  const id = svgId(React.useId());
  const buckets = React.useMemo(() => {
    const byDay = new Map<string, { ok: number; err: number }>();
    for (const a of answers) {
      const b = byDay.get(a.day) ?? { ok: 0, err: 0 };
      if (a.ok) b.ok++;
      else b.err++;
      byDay.set(a.day, b);
    }
    const size = weekly ? 7 : 1;
    const out: Array<{ key: string; label: string; ok: number; err: number }> = [];
    for (let i = 0; i < days.length; i += size) {
      const chunk = days.slice(i, i + size);
      let ok = 0;
      let err = 0;
      for (const d of chunk) {
        const b = byDay.get(d.date);
        if (b) {
          ok += b.ok;
          err += b.err;
        }
      }
      const first = chunk[0]!.date;
      const last = chunk.at(-1)!.date;
      out.push({
        key: first,
        label: weekly ? `${fmtDay(first)} – ${fmtDay(last)}` : `${WD[dow(first)]}, ${fmtDay(first)}`,
        ok,
        err,
      });
    }
    return out;
  }, [days, answers, weekly]);

  const H = width < 480 ? 190 : 220;
  const L = 34;
  const R = 34;
  const T = 14;
  const B = 24;
  const iw = Math.max(1, width - L - R);
  const ih = H - T - B;
  const maxQ = Math.max(4, ...buckets.map((b) => b.ok + b.err));
  const slot = iw / buckets.length;
  const bw = Math.max(3, Math.min(26, slot * 0.62));
  const X = (i: number) => L + slot * i + slot / 2;
  const Yq = (q: number) => T + ih - (q / maxQ) * ih;
  const Yp = (p: number) => T + ih - (p / 100) * ih;
  const withAcc = buckets
    .map((b, i) => ({ i, p: b.ok + b.err ? (b.ok / (b.ok + b.err)) * 100 : null }))
    .filter((v): v is { i: number; p: number } => v.p !== null);
  const accLine = smoothPath(withAcc.map((v) => [X(v.i), Yp(v.p)]));
  const labelEvery = Math.max(1, Math.ceil(buckets.length / Math.max(2, Math.floor(iw / (buckets.length <= 7 ? 36 : 70)))));
  const h = hover !== null ? buckets[hover] : null;

  return (
    <div className="spx-chart" ref={ref}>
      {width > 0 ? (
        <svg
          width={width}
          height={H}
          className="spx-svg"
          role="img"
          tabIndex={0}
          aria-label="Acertos, erros e precisão no período. Use as setas para navegar."
          onPointerMove={(e) => {
            const x = e.clientX - e.currentTarget.getBoundingClientRect().left;
            setHover(Math.max(0, Math.min(buckets.length - 1, Math.floor((x - L) / slot))));
          }}
          onPointerLeave={(e) => e.pointerType === "mouse" && setHover(null)}
          onBlur={() => setHover(null)}
          onKeyDown={(e) => {
            if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
            e.preventDefault();
            const dir = e.key === "ArrowRight" ? 1 : -1;
            setHover((v) => Math.max(0, Math.min(buckets.length - 1, v === null ? buckets.length - 1 : v + dir)));
          }}
        >
          <defs>
            <linearGradient id={`${id}ok`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" className="spx-stop-ok-a" />
              <stop offset="100%" className="spx-stop-ok-b" />
            </linearGradient>
            <linearGradient id={`${id}er`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" className="spx-stop-err-a" />
              <stop offset="100%" className="spx-stop-err-b" />
            </linearGradient>
          </defs>
          {[0, 25, 50, 75, 100].map((p) => (
            <g key={p}>
              <line x1={L} x2={width - R} y1={Yp(p)} y2={Yp(p)} className="spx-grid-line" />
              <text x={width - R + 6} y={Yp(p) + 4} className="spx-axis spx-axis--acc">
                {p}%
              </text>
              <text x={L - 6} y={Yp(p) + 4} className="spx-axis" textAnchor="end">
                {Math.round((maxQ * p) / 100)}
              </text>
            </g>
          ))}
          {hover !== null ? (
            <rect x={X(hover) - slot / 2} y={T} width={slot} height={ih} className="spx-band" />
          ) : null}
          {buckets.map((b, i) => {
            const total = b.ok + b.err;
            if (!total) return null;
            const yOk = Yq(b.ok);
            const yAll = Yq(total);
            return (
              <g
                key={b.key}
                className="spx-bar"
                style={{ animationDelay: `${Math.min(i * 22, 600)}ms` }}
                data-dim={hover !== null && hover !== i ? "1" : undefined}
              >
                <rect x={X(i) - bw / 2} y={yOk} width={bw} height={T + ih - yOk} fill={`url(#${id}ok)`} rx={Math.min(4, bw / 3)} />
                {b.err ? (
                  <rect x={X(i) - bw / 2} y={yAll} width={bw} height={Math.max(1, yOk - yAll - 1.5)} fill={`url(#${id}er)`} rx={Math.min(4, bw / 3)} />
                ) : null}
              </g>
            );
          })}
          <path d={accLine} className="spx-acc-line" pathLength={1} />
          {withAcc.map((v) => (
            <circle key={v.i} cx={X(v.i)} cy={Yp(v.p)} r={hover === v.i ? 5.5 : 3} className="spx-acc-dot" />
          ))}
          {buckets.map((b, i) =>
            i % labelEvery === (buckets.length - 1) % labelEvery ? (
              <text key={b.key} x={X(i)} y={H - 6} className="spx-axis" textAnchor={anchorFor(X(i), width - R + 20)}>
                {buckets.length <= 7 ? WD[dow(b.key)] : fmtAxis(b.key)}
              </text>
            ) : null,
          )}
        </svg>
      ) : (
        <div style={{ height: H }} />
      )}
      {h && hover !== null ? (
        <Tip x={X(hover)} width={width}>
          <b>{h.label}</b>
          {h.ok + h.err ? (
            <>
              <span>
                <i data-c="ok" /> {h.ok} acertos
              </span>
              <span>
                <i data-c="err" /> {h.err} erros
              </span>
              <span>
                <i data-c="gold" /> {pct(h.ok, h.ok + h.err)}% de precisão
              </span>
            </>
          ) : (
            <span>Sem questões</span>
          )}
        </Tip>
      ) : null}
      <ul className="spx-legend" aria-hidden="true">
        <li data-c="ok">Acertos</li>
        <li data-c="err">Erros</li>
        <li data-c="gold">Precisão (%)</li>
      </ul>
    </div>
  );
}

/* ------------------------------ Subject radar ---------------------------- */

function SubjectRadar({ list }: { list: Array<{ name: string; ok: number; total: number; acc: number }> }) {
  const [active, setActive] = React.useState<number | null>(null);
  const id = svgId(React.useId());
  if (!list.length) {
    return <p className="spx-note">Responda questões para ver sua precisão por disciplina.</p>;
  }
  const n = list.length;
  const S = 240;
  const c = S / 2;
  const r = 84;
  const ang = (i: number) => (i / n) * Math.PI * 2 - Math.PI / 2;
  const pt = (i: number, v: number) => [c + Math.cos(ang(i)) * r * v, c + Math.sin(ang(i)) * r * v] as const;
  const poly = list.map((s, i) => pt(i, Math.max(0.04, s.acc / 100)).join(",")).join(" ");
  const tone = (acc: number) => (acc >= 70 ? "ok" : acc >= 50 ? "mid" : "err");

  return (
    <div className="spx-radar">
      {n >= 3 ? (
        <svg viewBox={`0 0 ${S} ${S}`} className="spx-radar__svg" role="img" aria-label="Precisão por disciplina em radar">
          <defs>
            <radialGradient id={`${id}r`}>
              <stop offset="0%" className="spx-stop-violet-a" />
              <stop offset="100%" className="spx-stop-violet-b" />
            </radialGradient>
          </defs>
          {[0.25, 0.5, 0.75, 1].map((k) => (
            <polygon
              key={k}
              points={list.map((_, i) => pt(i, k).join(",")).join(" ")}
              className="spx-radar__ring"
            />
          ))}
          {list.map((_, i) => {
            const [x, y] = pt(i, 1);
            return <line key={i} x1={c} y1={c} x2={x} y2={y} className="spx-radar__spoke" />;
          })}
          <g className="spx-radar__shape">
            <polygon points={poly} fill={`url(#${id}r)`} />
          </g>
          {list.map((s, i) => {
            const [x, y] = pt(i, Math.max(0.04, s.acc / 100));
            const [lx, ly] = pt(i, 1.2);
            return (
              <g key={s.name} onPointerEnter={() => setActive(i)} onPointerLeave={() => setActive(null)}>
                <circle cx={x} cy={y} r={active === i ? 6 : 4} className="spx-radar__dot" data-tone={tone(s.acc)} />
                <text
                  x={lx}
                  y={ly + 3}
                  textAnchor={Math.abs(lx - c) < 8 ? "middle" : lx > c ? "start" : "end"}
                  className="spx-radar__label"
                  data-active={active === i ? "1" : undefined}
                >
                  {s.acc}%
                </text>
              </g>
            );
          })}
        </svg>
      ) : null}
      <ol className="spx-subjects">
        {list.map((s, i) => (
          <li key={s.name} data-active={active === i ? "1" : undefined}>
            <Link
              to="/dashboard/question-trainer"
              search={{ mode: "reforco", subject: s.name }}
              onPointerEnter={() => setActive(i)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              title={`Treinar ${s.name}`}
            >
              <span className="spx-subjects__name">{s.name}</span>
              <span className="spx-subjects__val" data-tone={tone(s.acc)}>
                {s.acc}% <small>{s.ok}/{s.total}</small>
              </span>
              <span className="spx-subjects__bar" aria-hidden="true">
                <span data-tone={tone(s.acc)} style={{ width: `${Math.max(3, s.acc)}%`, animationDelay: `${i * 70}ms` }} />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* -------------------------------- Week rose ------------------------------ */

function WeekRose({ data }: { data: Array<{ i: number; avg: number }> }) {
  const best = data.reduce((m, d) => (d.avg > m.avg ? d : m), data[0]!);
  const [sel, setSel] = React.useState<number | null>(null);
  const id = svgId(React.useId());
  const max = Math.max(best.avg, 1);
  const S = 240;
  const c = S / 2;
  const R0 = 26;
  const R = 96;
  const shown = data[sel ?? best.i]!;
  // Começa na segunda-feira, como a semana de estudo.
  const order = [1, 2, 3, 4, 5, 6, 0];
  const wedge = (k: number, rr: number) => {
    const gap = 0.05;
    const a0 = (k / 7) * Math.PI * 2 - Math.PI / 2 - Math.PI / 7 + gap;
    const a1 = ((k + 1) / 7) * Math.PI * 2 - Math.PI / 2 - Math.PI / 7 - gap;
    const p = (a: number, rad: number) => `${(c + Math.cos(a) * rad).toFixed(1)},${(c + Math.sin(a) * rad).toFixed(1)}`;
    return `M${p(a0, R0)}L${p(a0, rr)}A${rr},${rr} 0 0 1 ${p(a1, rr)}L${p(a1, R0)}A${R0},${R0} 0 0 0 ${p(a0, R0)}Z`;
  };

  return (
    <div className="spx-rose">
      <svg viewBox={`0 0 ${S} ${S}`} className="spx-rose__svg" role="group" aria-label="Média de estudo por dia da semana">
        <defs>
          <radialGradient id={`${id}b`} cx="50%" cy="50%" r="50%">
            <stop offset="20%" className="spx-stop-blue-b" />
            <stop offset="100%" className="spx-stop-blue-a" />
          </radialGradient>
          <radialGradient id={`${id}g`} cx="50%" cy="50%" r="50%">
            <stop offset="20%" className="spx-stop-gold-b" />
            <stop offset="100%" className="spx-stop-gold-a" />
          </radialGradient>
        </defs>
        {[0.33, 0.66, 1].map((k) => (
          <circle key={k} cx={c} cy={c} r={R0 + (R - R0) * k} className="spx-rose__ring" />
        ))}
        {order.map((wd, k) => {
          const d = data[wd]!;
          const rr = R0 + (R - R0) * Math.sqrt(d.avg / max);
          const mid = (k / 7) * Math.PI * 2 - Math.PI / 2;
          const isBest = wd === best.i && best.avg >= ACTIVE;
          return (
            <g key={wd}>
              <path
                d={wedge(k, Math.max(R0 + 3, rr))}
                className="spx-rose__petal"
                fill={`url(#${id}${isBest ? "g" : "b"})`}
                data-sel={(sel ?? best.i) === wd ? "1" : undefined}
                style={{ animationDelay: `${k * 60}ms` }}
                tabIndex={0}
                role="button"
                aria-label={`${WD_LONG[wd]}: ${shortDuration(d.avg)} em média`}
                onPointerEnter={() => setSel(wd)}
                onPointerLeave={() => setSel(null)}
                onFocus={() => setSel(wd)}
                onBlur={() => setSel(null)}
                onClick={() => setSel(wd)}
              />
              <text
                x={c + Math.cos(mid) * (R + 13)}
                y={c + Math.sin(mid) * (R + 13) + 4}
                textAnchor="middle"
                className="spx-rose__label"
                data-sel={(sel ?? best.i) === wd ? "1" : undefined}
              >
                {WD[wd]}
              </text>
            </g>
          );
        })}
        <text x={c} y={c - 2} textAnchor="middle" className="spx-rose__val">
          {shortDuration(shown.avg)}
        </text>
        <text x={c} y={c + 13} textAnchor="middle" className="spx-rose__day">
          {WD[shown.i]}
        </text>
      </svg>
      <p className="spx-note">
        {best.avg >= ACTIVE ? (
          <>
            Pico na <b>{WD_LONG[best.i]}</b>. Agende as disciplinas mais difíceis nesse dia.
          </>
        ) : (
          <>Ainda sem padrão semanal: estude alguns dias para formar o desenho.</>
        )}
      </p>
    </div>
  );
}
