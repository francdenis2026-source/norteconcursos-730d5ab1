import * as React from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpenCheck,
  CalendarDays,
  ChevronDown,
  Clock3,
  Crosshair,
  Info,
  Sparkles,
  Sun,
} from "lucide-react";
import type { TrainingRecord } from "@/lib/studentDashboard";
import { ACRE_TZ, acreDateKey } from "@/lib/acreTime";
import { shortDuration } from "@/lib/dashboardTrends";
import "@/styles/study-pulse.css";

/**
 * Painel de desempenho: Hoje × Ontem, resumo do período e quatro análises retráteis
 * (tempo por dia, questões e acerto, acerto por disciplina, dia da semana mais produtivo).
 * Gráficos próprios em SVG, ligados aos dados reais do aluno.
 */

type Day = { date: string; seconds: number };
type Period = 7 | 30 | 84;
type Answer = { day: string; hour: number; ok: boolean; subject: string };
type SectionKey = "time" | "answers" | "subjects" | "weekday";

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
const PERIOD_TEXT: Record<Period, string> = { 7: "últimos 7 dias", 30: "últimos 30 dias", 84: "últimas 12 semanas" };
const PREV_TEXT: Record<Period, string> = { 7: "semana anterior", 30: "mês anterior", 84: "" };
const ACTIVE = 60;
const WD = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const WD_LONG = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
const MON = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const STORE = "norte_pulse_open_v1";
const dow = (d: string) => new Date(`${d}T12:00:00Z`).getUTCDay();
const fmtAxis = (d: string) => `${Number(d.slice(8, 10))} ${MON[Number(d.slice(5, 7)) - 1] ?? ""}`;
const fmtLong = (d: string) => `${WD[dow(d)]}, ${fmtAxis(d)}`;
const pct = (ok: number, total: number) => (total ? Math.round((ok / total) * 100) : 0);
const svgId = (raw: string) => raw.replace(/[^a-zA-Z0-9_-]/g, "");
const dur = (s: number) => (s < ACTIVE ? "0min" : shortDuration(s));
/** Assuntos genéricos não indicam uma disciplina a reforçar. */
const generic = (name: string) => /^(geral|estudo\b|outros?$|sem disciplina)/i.test(name.trim());
const anchorFor = (x: number, width: number) => (x > width - 30 ? "end" : x < 50 ? "start" : "middle");

const hourFmt =
  typeof Intl !== "undefined"
    ? new Intl.DateTimeFormat("en-GB", { timeZone: ACRE_TZ, hour: "2-digit", hourCycle: "h23" })
    : null;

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

function useCountUp(target: number, ms = 800) {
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
  const step = h <= 1 ? 0.5 : h <= 4 ? 1 : h <= 8 ? 2 : h <= 16 ? 4 : 6;
  const top = Math.max(step, Math.ceil(h / step) * step);
  const ticks: number[] = [];
  for (let v = 0; v <= top + 1e-9; v += step) ticks.push(v * 3600);
  return { top: top * 3600, ticks };
}
const tickLabel = (s: number) => {
  const h = s / 3600;
  return h < 1 && h > 0 ? `${Math.round(h * 60)}min` : `${Math.round(h)}h`;
};

/* --------------------------------- Board --------------------------------- */

export function StudyPulseBoard({ days, rows, today, dailyGoalSeconds, weeklyGoalSeconds, onOpenDay }: Props) {
  const [period, setPeriod] = React.useState<Period>(7);
  const [open, setOpen] = React.useState<Record<SectionKey, boolean>>({
    time: true,
    answers: false,
    subjects: false,
    weekday: false,
  });
  React.useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) ?? "null");
      if (saved && typeof saved === "object") setOpen((cur) => ({ ...cur, ...saved }));
    } catch {
      /* preferência opcional */
    }
  }, []);
  const persist = (next: Record<SectionKey, boolean>) => {
    try {
      localStorage.setItem(STORE, JSON.stringify(next));
    } catch {
      /* preferência opcional */
    }
  };
  const toggle = (key: SectionKey) =>
    setOpen((cur) => {
      const next = { ...cur, [key]: !cur[key] };
      persist(next);
      return next;
    });
  const allOpen = Object.values(open).every(Boolean);
  const setAll = (value: boolean) => {
    const next = { time: value, answers: value, subjects: value, weekday: value };
    setOpen(next);
    persist(next);
  };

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
      .map(({ r, time }) => {
        const date = new Date(time);
        return {
          day: acreDateKey(date),
          hour: hourFmt ? Number(hourFmt.format(date)) % 24 : date.getHours(),
          ok: r.is_correct,
          subject: r.subject?.trim() || "Geral",
        };
      })
      .filter((a) => a.day <= today);
  }, [rows, today]);

  const yesterday = days.at(-2)?.date ?? null;
  const dayStats = (date: string | null): DayStat => {
    const list = date ? answers.filter((a) => a.day === date) : [];
    const ok = list.filter((a) => a.ok).length;
    return {
      seconds: date ? (days.find((d) => d.date === date)?.seconds ?? 0) : 0,
      total: list.length,
      ok,
      acc: list.length ? pct(ok, list.length) : null,
      hours: Array.from({ length: 24 }, (_, h) => list.filter((a) => a.hour === h).length),
    };
  };
  const todayStats = dayStats(today);
  const yestStats = dayStats(yesterday);

  const view = React.useMemo(() => {
    const cur = days.slice(-period);
    const prev = days.slice(-2 * period, -period);
    const from = cur[0]?.date ?? today;
    const hasPrev = prev.length === cur.length;
    const prevFrom = hasPrev ? prev[0]!.date : null;
    const curAns = answers.filter((a) => a.day >= from);
    const prevAns = prevFrom ? answers.filter((a) => a.day >= prevFrom && a.day < from) : [];
    const sum = (list: Day[]) => list.reduce((s, d) => s + d.seconds, 0);
    const ok = curAns.filter((a) => a.ok).length;
    const prevOk = prevAns.filter((a) => a.ok).length;
    const activeDays = cur.filter((d) => d.seconds >= ACTIVE).length;
    const prevActive = prev.filter((d) => d.seconds >= ACTIVE).length;
    const curSec = sum(cur);
    const prevSec = sum(prev);
    return {
      cur,
      hasPrev,
      curSec,
      prevSec,
      activeDays,
      avgActive: activeDays ? curSec / activeDays : 0,
      prevAvgActive: prevActive ? prevSec / prevActive : 0,
      curAns,
      ok,
      total: curAns.length,
      acc: pct(ok, curAns.length),
      prevAcc: prevAns.length ? pct(prevOk, prevAns.length) : null,
      prevTotal: prevAns.length,
    };
  }, [days, answers, period, today]);

  const week = days.slice(-7).reduce((s, d) => s + d.seconds, 0);

  const subjects = React.useMemo(() => {
    const source = view.curAns.length >= 6 ? view.curAns : answers;
    const map = new Map<string, { ok: number; total: number }>();
    for (const a of source) {
      if (generic(a.subject)) continue;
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
        .slice(0, 8),
    };
  }, [view.curAns, answers]);

  const weekSpan = Math.max(period, 28);
  const weekdays = React.useMemo(() => {
    const acc = Array.from({ length: 7 }, () => ({ sum: 0, n: 0 }));
    for (const d of days.slice(-weekSpan)) {
      const w = acc[dow(d.date)]!;
      w.sum += d.seconds;
      w.n++;
    }
    return acc.map((w, i) => ({ i, avg: w.n ? w.sum / w.n : 0 }));
  }, [days, weekSpan]);

  const weakest = subjects.list.filter((s) => s.total >= 5).sort((a, b) => a.acc - b.acc)[0] ?? null;
  const bestDay = weekdays.reduce((m, w) => (w.avg > m.avg ? w : m), weekdays[0]!);
  const delta = (a: number, b: number) => (b > 0 ? Math.round(((a - b) / b) * 100) : null);
  const prevLabel = PREV_TEXT[period];

  return (
    <section className="spx" aria-labelledby="spx-title">
      <header className="spx-head">
        <span className="spx-head__txt">
          <h3 id="spx-title">Painel de desempenho</h3>
          <small>Seu tempo de estudo e suas respostas, em números claros</small>
        </span>
        <button type="button" className="spx-linkbtn" onClick={() => setAll(!allOpen)} aria-pressed={allOpen}>
          {allOpen ? "Recolher tudo" : "Expandir tudo"}
        </button>
      </header>

      <DayCompare
        today={todayStats}
        yesterday={yestStats}
        dailyGoal={dailyGoalSeconds}
        onOpen={(which, trigger) => {
          const key = which === "today" ? today : yesterday;
          if (key) onOpenDay(key, trigger);
        }}
      />

      <div className="spx-period">
        <div className="spx-period__top">
          <span className="spx-period__title">
            <CalendarDays aria-hidden="true" />
            Resumo dos {PERIOD_TEXT[period]}
          </span>
          <span className="spx-seg" role="group" aria-label="Período do resumo e das análises">
            {PERIODS.map(([value, label]) => (
              <button key={value} type="button" aria-pressed={period === value} onClick={() => setPeriod(value)}>
                {label}
              </button>
            ))}
          </span>
        </div>
        <div className="spx-period__body">
          <GoalRing
            value={
              weeklyGoalSeconds
                ? Math.min(1, week / weeklyGoalSeconds)
                : view.cur.length
                  ? view.activeDays / view.cur.length
                  : 0
            }
            label={weeklyGoalSeconds ? "da meta semanal" : "dos dias com estudo"}
            detail={
              weeklyGoalSeconds
                ? `${dur(week)} de ${shortDuration(weeklyGoalSeconds)} nos últimos 7 dias`
                : `${view.activeDays} de ${view.cur.length} dias com estudo`
            }
          />
          <div className="spx-kpis">
            <Kpi
              tone="gold"
              label="Tempo total"
              help="Soma do tempo ativo na plataforma"
              value={view.curSec}
              format={(v) => dur(v)}
              delta={view.hasPrev ? delta(view.curSec, view.prevSec) : null}
              deltaUnit="%"
              prevLabel={prevLabel}
            />
            <Kpi
              tone="violet"
              label="Média por dia estudado"
              help="Tempo total ÷ dias com estudo"
              value={view.avgActive}
              format={(v) => dur(v)}
              delta={view.hasPrev ? delta(view.avgActive, view.prevAvgActive) : null}
              deltaUnit="%"
              prevLabel={prevLabel}
            />
            <Kpi
              tone="blue"
              label="Questões respondidas"
              help="Questões diferentes, 1ª tentativa"
              value={view.total}
              format={(v) => Math.round(v).toLocaleString("pt-BR")}
              delta={view.hasPrev ? delta(view.total, view.prevTotal) : null}
              deltaUnit="%"
              prevLabel={prevLabel}
            />
            <Kpi
              tone="green"
              label="Taxa de acerto"
              help="Acertos ÷ questões respondidas"
              value={view.acc}
              format={(v) => (view.total ? `${Math.round(v)}%` : "—")}
              delta={view.hasPrev && view.prevAcc !== null && view.total ? view.acc - view.prevAcc : null}
              deltaUnit=" p.p."
              prevLabel={prevLabel}
            />
          </div>
        </div>
        {weakest || bestDay.avg >= ACTIVE ? (
          <p className="spx-insight">
            <Sparkles aria-hidden="true" />
            <span>
              {bestDay.avg >= ACTIVE ? (
                <>
                  Seu dia mais produtivo é <b>{WD_LONG[bestDay.i]}</b> ({dur(bestDay.avg)} em média).{" "}
                </>
              ) : null}
              {weakest ? (
                <>
                  Prioridade de revisão: <b>{weakest.name}</b> ({weakest.acc}% de acerto).
                </>
              ) : null}
            </span>
            {weakest ? (
              <Link
                to="/dashboard/question-trainer"
                search={{ mode: "reforco", subject: weakest.name }}
                className="spx-insight__go"
              >
                Revisar <ArrowRight aria-hidden="true" />
              </Link>
            ) : null}
          </p>
        ) : null}
      </div>

      <div className="spx-stack">
        <Fold
          id="time"
          open={open.time}
          onToggle={toggle}
          icon={Clock3}
          tone="gold"
          title="Tempo de estudo por dia"
          summary={`${dur(view.curSec)} no total · ${view.activeDays} de ${view.cur.length} dias com estudo`}
          how={
            <>
              Cada ponto é o tempo ativo de um dia. A linha cinza é a <b>média dos últimos 7 dias</b>
              {dailyGoalSeconds ? (
                <>
                  {" "}e o tracejado verde é sua <b>meta diária ({shortDuration(dailyGoalSeconds)})</b>
                </>
              ) : null}
              . Toque num dia para ver o detalhe.
            </>
          }
        >
          <EnergyChart key={`e${period}`} all={days} days={view.cur} goal={dailyGoalSeconds} onOpenDay={onOpenDay} />
        </Fold>

        <Fold
          id="answers"
          open={open.answers}
          onToggle={toggle}
          icon={Crosshair}
          tone="green"
          title="Questões e taxa de acerto"
          summary={view.total ? `${view.total} questões · ${view.acc}% de acerto` : "Nenhuma questão no período"}
          how={
            <>
              A barra mostra quantas questões você respondeu{period === 84 ? " na semana" : " no dia"}:{" "}
              <b className="spx-c-ok">verde = acertos</b>, <b className="spx-c-err">vermelho = erros</b> (escala à
              esquerda). A linha dourada é a <b>taxa de acerto</b> (escala à direita, em %).
            </>
          }
        >
          <AccuracyChart key={`a${period}`} days={view.cur} answers={view.curAns} weekly={period === 84} />
        </Fold>

        <Fold
          id="subjects"
          open={open.subjects}
          onToggle={toggle}
          icon={BookOpenCheck}
          tone="violet"
          title="Taxa de acerto por disciplina"
          summary={
            weakest
              ? `Mais fraca: ${weakest.name} (${weakest.acc}%)`
              : subjects.list.length
                ? `${subjects.list.length} disciplinas`
                : "Sem respostas ainda"
          }
          how={
            <>
              Disciplinas em que você mais respondeu{subjects.allTime ? " (todo o histórico)" : " no período"}.{" "}
              <b className="spx-c-ok">Verde ≥ 70%</b>, <b className="spx-c-mid">âmbar 50–69%</b>,{" "}
              <b className="spx-c-err">vermelho &lt; 50%</b>. A marca fina indica 70%. Toque para treinar.
            </>
          }
        >
          <SubjectList list={subjects.list} />
        </Fold>

        <Fold
          id="weekday"
          open={open.weekday}
          onToggle={toggle}
          icon={Sun}
          tone="blue"
          title="Dia da semana mais produtivo"
          summary={bestDay.avg >= ACTIVE ? `Pico: ${WD_LONG[bestDay.i]} (${dur(bestDay.avg)})` : "Ainda sem padrão"}
          how={
            <>
              Tempo médio de estudo em cada dia da semana, nas últimas {Math.round(weekSpan / 7)} semanas. Use o
              pico para as disciplinas mais difíceis.
            </>
          }
        >
          <WeekdayBars data={weekdays} today={dow(today)} />
        </Fold>
      </div>
    </section>
  );
}

/* ------------------------------- Hoje × Ontem ------------------------------ */

type DayStat = { seconds: number; total: number; ok: number; acc: number | null; hours: number[] };

function DayCompare({
  today,
  yesterday,
  dailyGoal,
  onOpen,
}: {
  today: DayStat;
  yesterday: DayStat;
  dailyGoal: number | null;
  onOpen: (which: "today" | "yesterday", trigger: HTMLElement) => void;
}) {
  const rows: Array<{ label: string; t: string; y: string; diff: number | null; unit: string }> = [
    {
      label: "Tempo de estudo",
      t: dur(today.seconds),
      y: dur(yesterday.seconds),
      diff:
        yesterday.seconds >= ACTIVE ? Math.round(((today.seconds - yesterday.seconds) / yesterday.seconds) * 100) : null,
      unit: "%",
    },
    {
      label: "Questões",
      t: String(today.total),
      y: String(yesterday.total),
      diff: yesterday.total || today.total ? today.total - yesterday.total : null,
      unit: "",
    },
    {
      label: "Taxa de acerto",
      t: today.acc === null ? "—" : `${today.acc}%`,
      y: yesterday.acc === null ? "—" : `${yesterday.acc}%`,
      diff: today.acc !== null && yesterday.acc !== null ? today.acc - yesterday.acc : null,
      unit: " p.p.",
    },
  ];
  const goalPct = dailyGoal ? Math.min(100, Math.round((today.seconds / dailyGoal) * 100)) : null;
  const yGoalPct = dailyGoal ? Math.min(100, Math.round((yesterday.seconds / dailyGoal) * 100)) : null;
  const maxH = Math.max(1, ...today.hours, ...yesterday.hours);
  const anyHours = maxH > 1 || today.hours.some(Boolean) || yesterday.hours.some(Boolean);
  const nowHour = hourFmt ? Number(hourFmt.format(new Date())) % 24 : new Date().getHours();

  return (
    <div className="spx-today" aria-label="Comparação entre hoje e ontem">
      <div className="spx-today__cols">
        <button type="button" className="spx-today__day" data-k="today" onClick={(e) => onOpen("today", e.currentTarget)}>
          <small>Hoje</small>
          <strong>{dur(today.seconds)}</strong>
          {goalPct !== null ? (
            <span className="spx-mini-bar" aria-hidden="true">
              <span style={{ width: `${goalPct}%` }} />
            </span>
          ) : null}
          <em>{goalPct !== null ? `${goalPct}% da meta do dia` : "de estudo ativo"}</em>
        </button>
        <button
          type="button"
          className="spx-today__day"
          data-k="yesterday"
          onClick={(e) => onOpen("yesterday", e.currentTarget)}
        >
          <small>Ontem</small>
          <strong>{dur(yesterday.seconds)}</strong>
          {yGoalPct !== null ? (
            <span className="spx-mini-bar" data-muted="1" aria-hidden="true">
              <span style={{ width: `${yGoalPct}%` }} />
            </span>
          ) : null}
          <em>{yGoalPct !== null ? `${yGoalPct}% da meta do dia` : "de estudo ativo"}</em>
        </button>
      </div>
      <table className="spx-today__table">
        <thead>
          <tr>
            <th scope="col">Indicador</th>
            <th scope="col">Hoje</th>
            <th scope="col">Ontem</th>
            <th scope="col">Diferença</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              <td>{r.t}</td>
              <td>{r.y}</td>
              <td>
                {r.diff === null ? (
                  <span className="spx-delta" data-dir="flat">
                    —
                  </span>
                ) : (
                  <span className="spx-delta" data-dir={r.diff > 0 ? "up" : r.diff < 0 ? "down" : "flat"}>
                    {r.diff > 0 ? "▲" : r.diff < 0 ? "▼" : "="} {Math.abs(r.diff)}
                    {r.unit}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {anyHours ? (
        <div className="spx-hours">
          <span className="spx-hours__cap">
            Questões por hora
            <span>
              <i data-c="gold" /> hoje <i data-c="soft" /> ontem
            </span>
          </span>
          <svg viewBox="0 0 240 36" preserveAspectRatio="none" className="spx-hours__svg" role="img" aria-label="Questões respondidas por hora, hoje e ontem">
            {today.hours.map((v, h) => {
              const y = yesterday.hours[h] ?? 0;
              return (
                <g key={h}>
                  {h === nowHour ? <rect x={h * 10} y="0" width="10" height="36" className="spx-hours__now" /> : null}
                  <rect x={h * 10 + 1} width="8" y={36 - (y / maxH) * 34} height={(y / maxH) * 34} className="spx-hours__y" />
                  <rect
                    x={h * 10 + 2.5}
                    width="5"
                    y={36 - (v / maxH) * 34}
                    height={(v / maxH) * 34}
                    className="spx-hours__t"
                    style={{ animationDelay: `${h * 15}ms` }}
                  />
                </g>
              );
            })}
          </svg>
          <span className="spx-hours__axis" aria-hidden="true">
            <span>0h</span>
            <span>6h</span>
            <span>12h</span>
            <span>18h</span>
            <span>24h</span>
          </span>
        </div>
      ) : null}
    </div>
  );
}

/* ---------------------------------- Fold ---------------------------------- */

function Fold({
  id,
  open,
  onToggle,
  icon: Icon,
  tone,
  title,
  summary,
  how,
  children,
}: {
  id: SectionKey;
  open: boolean;
  onToggle: (key: SectionKey) => void;
  icon: typeof Clock3;
  tone: string;
  title: string;
  summary: string;
  how: React.ReactNode;
  children: React.ReactNode;
}) {
  const bodyId = `spx-fold-${id}`;
  return (
    <article className="spx-fold" data-tone={tone} data-open={open ? "1" : undefined}>
      <button
        type="button"
        className="spx-fold__head"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={() => onToggle(id)}
      >
        <span className="spx-fold__icon" aria-hidden="true">
          <Icon />
        </span>
        <span className="spx-fold__txt">
          <strong>{title}</strong>
          <small>{summary}</small>
        </span>
        <ChevronDown className="spx-fold__chev" aria-hidden="true" />
      </button>
      <div className="spx-fold__wrap" id={bodyId}>
        <div className="spx-fold__inner">
          {open ? (
            <>
              <p className="spx-how">
                <Info aria-hidden="true" />
                <span>{how}</span>
              </p>
              {children}
            </>
          ) : null}
        </div>
      </div>
    </article>
  );
}

/* --------------------------------- KPIs ---------------------------------- */

function Kpi({
  tone,
  label,
  help,
  value,
  format,
  delta,
  deltaUnit,
  prevLabel,
}: {
  tone: string;
  label: string;
  help: string;
  value: number;
  format: (v: number) => string;
  delta: number | null;
  deltaUnit: string;
  prevLabel: string;
}) {
  const shown = useCountUp(value);
  return (
    <div className="spx-kpi" data-tone={tone}>
      <span>{label}</span>
      <strong>{format(shown)}</strong>
      <small className="spx-kpi__help">{help}</small>
      {delta !== null && Number.isFinite(delta) ? (
        <em data-dir={delta > 0 ? "up" : delta < 0 ? "down" : "flat"}>
          {delta > 0 ? "▲" : delta < 0 ? "▼" : "="} {Math.abs(delta)}
          {deltaUnit} <small>vs. {prevLabel}</small>
        </em>
      ) : null}
    </div>
  );
}

function GoalRing({ value, label, detail }: { value: number; label: string; detail: string }) {
  const shown = useCountUp(value * 100, 1100);
  const id = svgId(React.useId());
  const r = 38;
  const c = 2 * Math.PI * r;
  return (
    <div className="spx-ring" role="img" aria-label={`${Math.round(value * 100)}% ${label}: ${detail}`}>
      <svg viewBox="0 0 96 96" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" className="spx-stop-gold-a" />
            <stop offset="100%" className="spx-stop-gold-b" />
          </linearGradient>
        </defs>
        <circle cx="48" cy="48" r={r} className="spx-ring__track" />
        <circle
          cx="48"
          cy="48"
          r={r}
          className="spx-ring__bar"
          stroke={`url(#${id}g)`}
          strokeDasharray={`${(c * shown) / 100} ${c}`}
          transform="rotate(-90 48 48)"
        />
        <text x="48" y="54" textAnchor="middle" className="spx-ring__val">
          {Math.round(shown)}%
        </text>
      </svg>
      <span className="spx-ring__txt">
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

/* ------------------------------ Tempo por dia ----------------------------- */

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
  const H = width < 480 ? 150 : 170;
  const L = 36;
  const R = 8;
  const T = 10;
  const B = 20;
  const offset = all.length - days.length;
  const avg = days.map((_, i) => {
    const end = offset + i + 1;
    const win = all.slice(Math.max(0, end - 7), end);
    return win.reduce((s, d) => s + d.seconds, 0) / (win.length || 1);
  });
  const max = Math.max(...days.map((d) => d.seconds), goal ?? 0, 1800);
  const { top, ticks } = hoursTicks(max * 1.05);
  const iw = Math.max(1, width - L - R);
  const ih = H - T - B;
  const step = days.length > 1 ? iw / (days.length - 1) : iw;
  const X = (i: number) => L + (days.length > 1 ? i * step : iw / 2);
  const Y = (s: number) => T + ih - (s / top) * ih;
  const line = smoothPath(days.map((d, i) => [X(i), Y(d.seconds)]));
  const avgLine = smoothPath(avg.map((s, i) => [X(i), Y(s)]));
  const area = line ? `${line}L${X(days.length - 1)},${T + ih}L${X(0)},${T + ih}Z` : "";
  const labelEvery = Math.max(1, Math.ceil(days.length / Math.max(2, Math.floor(iw / (days.length <= 7 ? 36 : 70)))));
  const pick = (clientX: number, el: Element) => {
    const x = clientX - el.getBoundingClientRect().left;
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
          aria-label="Tempo de estudo por dia. Use as setas para navegar e Enter para abrir o dia."
          onPointerMove={(e) => pick(e.clientX, e.currentTarget)}
          onPointerDown={(e) => pick(e.clientX, e.currentTarget)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setHover(null)}
          onClick={(e) => h && onOpenDay(h.date, e.currentTarget as unknown as HTMLElement)}
          onBlur={() => setHover(null)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
              e.preventDefault();
              const dir = e.key === "ArrowRight" ? 1 : -1;
              setHover((v) => Math.max(0, Math.min(days.length - 1, v === null ? days.length - 1 : v + dir)));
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
            (days.length - 1 - i) % labelEvery === 0 ? (
              <text key={d.date} x={X(i)} y={H - 4} className="spx-axis" textAnchor={anchorFor(X(i), width)}>
                {days.length <= 7 ? WD[dow(d.date)] : fmtAxis(d.date)}
              </text>
            ) : null,
          )}
          <path d={area} fill={`url(#${id}a)`} className="spx-area" />
          {goal ? <line x1={L} x2={width - R} y1={Y(goal)} y2={Y(goal)} className="spx-goal" /> : null}
          <path d={avgLine} className="spx-avg" pathLength={1} />
          <path d={line} className="spx-line" pathLength={1} />
          {days.length <= 31
            ? days.map((d, i) => (
                <circle
                  key={d.date}
                  cx={X(i)}
                  cy={Y(d.seconds)}
                  r={d.seconds >= ACTIVE ? 2.8 : 1.8}
                  className="spx-pt"
                  data-zero={d.seconds < ACTIVE ? "1" : undefined}
                />
              ))
            : null}
          {h && hover !== null ? (
            <g className="spx-cursor">
              <line x1={X(hover)} x2={X(hover)} y1={T} y2={T + ih} />
              <circle cx={X(hover)} cy={Y(h.seconds)} r="5" />
            </g>
          ) : null}
        </svg>
      ) : (
        <div style={{ height: H }} />
      )}
      {h && hover !== null ? (
        <Tip x={X(hover)} width={width}>
          <b>{fmtLong(h.date)}</b>
          <span>
            <i data-c="gold" /> Estudou {dur(h.seconds)}
          </span>
          <span>
            <i data-c="soft" /> Média 7 dias: {dur(avg[hover] ?? 0)}
          </span>
          {goal ? <span>{pct(h.seconds, goal)}% da meta diária</span> : null}
        </Tip>
      ) : null}
      <ul className="spx-legend" aria-hidden="true">
        <li data-c="gold">Tempo no dia</li>
        <li data-c="soft">Média de 7 dias</li>
        {goal ? <li data-c="dash">Meta diária</li> : null}
      </ul>
    </div>
  );
}

/* ---------------------------- Questões e acerto --------------------------- */

function AccuracyChart({ days, answers, weekly }: { days: Day[]; answers: Answer[]; weekly: boolean }) {
  const [ref, width] = useWidth<HTMLDivElement>();
  const [hover, setHover] = React.useState<number | null>(null);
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
      out.push({ key: first, label: weekly ? `${fmtAxis(first)} a ${fmtAxis(last)}` : fmtLong(first), ok, err });
    }
    return out;
  }, [days, answers, weekly]);

  const H = width < 480 ? 150 : 170;
  const L = 30;
  const R = 34;
  const T = 10;
  const B = 20;
  const iw = Math.max(1, width - L - R);
  const ih = H - T - B;
  const maxQ = Math.max(4, ...buckets.map((b) => b.ok + b.err));
  const slot = iw / buckets.length;
  const bw = Math.max(3, Math.min(22, slot * 0.6));
  const X = (i: number) => L + slot * i + slot / 2;
  const Yq = (q: number) => T + ih - (q / maxQ) * ih;
  const Yp = (p: number) => T + ih - (p / 100) * ih;
  const withAcc = buckets
    .map((b, i) => ({ i, p: b.ok + b.err ? (b.ok / (b.ok + b.err)) * 100 : null }))
    .filter((v): v is { i: number; p: number } => v.p !== null);
  const accLine = smoothPath(withAcc.map((v) => [X(v.i), Yp(v.p)]));
  const labelEvery = Math.max(
    1,
    Math.ceil(buckets.length / Math.max(2, Math.floor(iw / (buckets.length <= 7 ? 36 : 70)))),
  );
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
          aria-label="Questões respondidas e taxa de acerto. Use as setas para navegar."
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
          {[0, 50, 100].map((p) => (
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
                style={{ animationDelay: `${Math.min(i * 20, 500)}ms` }}
                data-dim={hover !== null && hover !== i ? "1" : undefined}
              >
                <rect x={X(i) - bw / 2} y={yOk} width={bw} height={T + ih - yOk} className="spx-bar__ok" rx={Math.min(3, bw / 3)} />
                {b.err ? (
                  <rect
                    x={X(i) - bw / 2}
                    y={yAll}
                    width={bw}
                    height={Math.max(1, yOk - yAll - 1.5)}
                    className="spx-bar__err"
                    rx={Math.min(3, bw / 3)}
                  />
                ) : null}
              </g>
            );
          })}
          <path d={accLine} className="spx-acc-line" pathLength={1} />
          {withAcc.map((v) => (
            <circle key={v.i} cx={X(v.i)} cy={Yp(v.p)} r={hover === v.i ? 5 : 2.8} className="spx-acc-dot" />
          ))}
          {buckets.map((b, i) =>
            (buckets.length - 1 - i) % labelEvery === 0 ? (
              <text key={b.key} x={X(i)} y={H - 4} className="spx-axis" textAnchor={anchorFor(X(i), width - R + 20)}>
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
                <i data-c="gold" /> {pct(h.ok, h.ok + h.err)}% de acerto
              </span>
            </>
          ) : (
            <span>Nenhuma questão</span>
          )}
        </Tip>
      ) : null}
      <ul className="spx-legend" aria-hidden="true">
        <li data-c="ok">Acertos</li>
        <li data-c="err">Erros</li>
        <li data-c="gold">Taxa de acerto</li>
      </ul>
    </div>
  );
}

/* ---------------------------- Acerto por disciplina ----------------------- */

function SubjectList({ list }: { list: Array<{ name: string; ok: number; total: number; acc: number }> }) {
  if (!list.length) return <p className="spx-note">Responda questões para ver sua taxa de acerto por disciplina.</p>;
  const tone = (acc: number) => (acc >= 70 ? "ok" : acc >= 50 ? "mid" : "err");
  return (
    <ol className="spx-subjects">
      {list.map((s, i) => (
        <li key={s.name}>
          <Link to="/dashboard/question-trainer" search={{ mode: "reforco", subject: s.name }} title={`Treinar ${s.name}`}>
            <span className="spx-subjects__name">{s.name}</span>
            <span className="spx-subjects__val" data-tone={tone(s.acc)}>
              {s.acc}% <small>· {s.ok} de {s.total}</small>
            </span>
            <span className="spx-subjects__bar" aria-hidden="true">
              <span data-tone={tone(s.acc)} style={{ width: `${Math.max(3, s.acc)}%`, animationDelay: `${i * 60}ms` }} />
              <i />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

/* ---------------------------- Dia da semana ------------------------------- */

function WeekdayBars({ data, today }: { data: Array<{ i: number; avg: number }>; today: number }) {
  const order = [1, 2, 3, 4, 5, 6, 0];
  const best = data.reduce((m, d) => (d.avg > m.avg ? d : m), data[0]!);
  const max = Math.max(best.avg, 1);
  return (
    <ol className="spx-week">
      {order.map((wd, k) => {
        const d = data[wd]!;
        const h = Math.max(3, Math.round((d.avg / max) * 100));
        const isBest = wd === best.i && best.avg >= ACTIVE;
        return (
          <li
            key={wd}
            data-best={isBest ? "1" : undefined}
            data-today={wd === today ? "1" : undefined}
            aria-label={`${WD_LONG[wd]}: ${shortDuration(d.avg)} em média`}
          >
            <span className="spx-week__val">{d.avg >= ACTIVE ? shortDuration(d.avg) : "—"}</span>
            <span className="spx-week__track" aria-hidden="true">
              <span style={{ height: `${h}%`, animationDelay: `${k * 50}ms` }} />
            </span>
            <span className="spx-week__lbl" aria-hidden="true">
              {WD[wd]}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
