import * as React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, CalendarDays, Flame, ListChecks, Target, Trophy } from "lucide-react";
import { shortDuration } from "@/lib/dashboardTrends";
import "@/styles/consistency-map.css";

export type RhythmDay = { date: string; seconds: number };

type Props = {
  /** Dias em ordem cronológica, o último é hoje (12 semanas). */
  days: RhythmDay[];
  today: string;
  /** Meta semanal do cronograma, em segundos (null sem cronograma). */
  weeklyGoalSeconds: number | null;
  /** Meta diária, usada para escalar a intensidade do mapa. */
  dailyGoalSeconds: number | null;
  onOpenDay: (key: string, trigger: HTMLElement) => void;
  onOpenWeek: (trigger: HTMLElement) => void;
};

const ACTIVE = 60;
const dayOf = (d: string) => new Date(`${d}T12:00:00Z`).getUTCDay();
const fmt = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", timeZone: "UTC" }).replace(".", "");

function level(seconds: number, ref: number) {
  if (seconds < ACTIVE) return 0;
  const r = seconds / ref;
  return r < 0.25 ? 1 : r < 0.6 ? 2 : r < 1 ? 3 : 4;
}

/** Constância, sequência, meta e atalhos: preenche a faixa do ritmo com dados clicáveis. */
export function RhythmInsights({ days, today, weeklyGoalSeconds, dailyGoalSeconds, onOpenDay, onOpenWeek }: Props) {
  const stats = React.useMemo(() => {
    const active = (s: number) => s >= ACTIVE;
    let streak = 0;
    for (let i = days.length - 1; i >= 0; i--) {
      const d = days[i]!;
      if (active(d.seconds)) streak++;
      else if (d.date === today) continue;
      else break;
    }
    let best = 0;
    let run = 0;
    for (const d of days) {
      run = active(d.seconds) ? run + 1 : 0;
      if (run > best) best = run;
    }
    const sum = (list: RhythmDay[]) => list.reduce((s, d) => s + d.seconds, 0);
    const week = sum(days.slice(-7));
    const prev = sum(days.slice(-14, -7));
    const top = days.reduce<RhythmDay | null>((m, d) => (!m || d.seconds > m.seconds ? d : m), null);
    const activeDays = days.filter((d) => active(d.seconds)).length;
    const max = Math.max(...days.map((d) => d.seconds), 0);
    return { streak, best, week, prev, top, activeDays, max };
  }, [days, today]);

  const ref = Math.max(dailyGoalSeconds ?? 0, Math.min(stats.max, 7200), 1800);
  const goalPct = weeklyGoalSeconds ? Math.min(100, Math.round((stats.week / weeklyGoalSeconds) * 100)) : null;
  const delta = stats.prev > 0 ? Math.round(((stats.week - stats.prev) / stats.prev) * 100) : null;

  return (
    <div className="rhy" aria-label="Constância e atalhos de estudo">
      <div className="rhy-kpis">
        <button type="button" className="rhy-kpi" data-k="streak" onClick={(e) => onOpenWeek(e.currentTarget)}>
          <Flame aria-hidden="true" />
          <span title="Dias seguidos com pelo menos 1 min de estudo">Sequência</span>
          <strong>
            {stats.streak} <small>{stats.streak === 1 ? "dia" : "dias"}</small>
          </strong>
          <em>Recorde: {stats.best}</em>
        </button>
        <button type="button" className="rhy-kpi" data-k="goal" onClick={(e) => onOpenWeek(e.currentTarget)}>
          <Target aria-hidden="true" />
          <span>{goalPct !== null ? "Meta semanal" : "Em 7 dias"}</span>
          <strong>
            {shortDuration(stats.week)}
            {weeklyGoalSeconds ? <small> de {shortDuration(weeklyGoalSeconds)}</small> : null}
          </strong>
          {goalPct !== null ? (
            <i className="rhy-bar" aria-hidden="true">
              <b style={{ width: `${goalPct}%` }} />
            </i>
          ) : (
            <em>{delta === null ? "Sem comparação" : `${delta >= 0 ? "+" : ""}${delta}% vs. anterior`}</em>
          )}
        </button>
        <button
          type="button"
          className="rhy-kpi"
          data-k="best"
          disabled={!stats.top || stats.top.seconds < ACTIVE}
          onClick={(e) => stats.top && onOpenDay(stats.top.date, e.currentTarget)}
        >
          <Trophy aria-hidden="true" />
          <span>Melhor dia</span>
          <strong>{stats.top && stats.top.seconds >= ACTIVE ? shortDuration(stats.top.seconds) : "—"}</strong>
          <em>{stats.top && stats.top.seconds >= ACTIVE ? fmt(stats.top.date) : "12 semanas"}</em>
        </button>
      </div>

      <ConsistencyMap days={days} today={today} refSeconds={ref} activeDays={stats.activeDays} onOpenDay={onOpenDay} />

      <nav className="rhy-links" aria-label="Atalhos de estudo">
        <Link to="/dashboard/question-trainer">
          <ListChecks aria-hidden="true" /> Treinar agora <ArrowRight aria-hidden="true" />
        </Link>
        <Link to="/dashboard/cronograma">
          <CalendarDays aria-hidden="true" /> Cronograma <ArrowRight aria-hidden="true" />
        </Link>
        <Link to="/dashboard/performance">
          <BarChart3 aria-hidden="true" /> Desempenho <ArrowRight aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}

const WD_SHORT = ["D", "S", "T", "Q", "Q", "S", "S"];
const WD_LONG = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

/** Mapa de constância: semanas em colunas, dias em linhas, toque num dia para ver o resumo. */
function ConsistencyMap({
  days,
  today,
  refSeconds,
  activeDays,
  onOpenDay,
}: {
  days: RhythmDay[];
  today: string;
  refSeconds: number;
  activeDays: number;
  onOpenDay: (key: string, trigger: HTMLElement) => void;
}) {
  const [picked, setPicked] = React.useState<string>(today);
  const pad = days.length ? (dayOf(days[0]!.date) + 6) % 7 : 0;
  const cells: Array<RhythmDay | null> = [...Array.from({ length: pad }, () => null), ...days];
  const weeks: Array<Array<RhythmDay | null>> = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  const weekTotals = weeks.map((w) => w.reduce((t, d) => t + (d?.seconds ?? 0), 0));
  const maxWeek = Math.max(...weekTotals, 1);
  const pct = days.length ? Math.round((activeDays / days.length) * 100) : 0;
  const pickedDay = days.find((d) => d.date === picked) ?? days[days.length - 1];

  const firstOfMonth = (w: Array<RhythmDay | null>) => w.find((d) => d && d.date.slice(8, 10) === "01") ?? null;
  const monthLabel = (w: Array<RhythmDay | null>, i: number) => {
    const first = firstOfMonth(w);
    if (first) return MONTHS[Number(first.date.slice(5, 7)) - 1];
    if (i === 0 && !(weeks[1] && firstOfMonth(weeks[1]))) {
      const d = w.find((x): x is RhythmDay => !!x);
      return d ? MONTHS[Number(d.date.slice(5, 7)) - 1] : "";
    }
    return "";
  };

  const ranges = [
    { l: 0, t: "Sem estudo" },
    { l: 1, t: `até ${shortDuration(refSeconds * 0.25)}` },
    { l: 2, t: `até ${shortDuration(refSeconds * 0.6)}` },
    { l: 3, t: `até ${shortDuration(refSeconds)}` },
    { l: 4, t: `${shortDuration(refSeconds)}+` },
  ];
  const pickedLevel = pickedDay ? level(pickedDay.seconds, refSeconds) : 0;
  const pickedPct = pickedDay ? Math.min(999, Math.round((pickedDay.seconds / refSeconds) * 100)) : 0;

  return (
    <section className="cst" aria-label="Mapa de constância das últimas 12 semanas">
      <header className="cst__head">
        <div>
          <h4 className="cst__title">Constância</h4>
          <div className="cst__sub">Últimos {days.length} dias</div>
        </div>
        <div className="cst__score" aria-label={`${activeDays} de ${days.length} dias com estudo`}>
          <strong>{activeDays}</strong>
          <span>
            de {days.length} dias
            <i className="cst__meter" aria-hidden="true">
              <span style={{ width: `${pct}%` }} />
            </i>
          </span>
        </div>
      </header>

      <div className="cst__map" style={{ "--weeks": weeks.length } as React.CSSProperties}>
        <div className="cst__months" aria-hidden="true">
          <span />
          {weeks.map((w, i) => (
            <span key={i}>{monthLabel(w, i)}</span>
          ))}
        </div>
        <div className="cst__body">
          <div className="cst__wd" aria-hidden="true">
            {[1, 2, 3, 4, 5, 6, 0].map((d, i) => (
              <span key={i}>{i % 2 === 0 ? WD_SHORT[d] : ""}</span>
            ))}
            <span className="cst__wd-total" />
          </div>
          {weeks.map((w, wi) => (
            <div key={wi} className="cst__week" role="group" aria-label={`Semana ${wi + 1}`}>
              {Array.from({ length: 7 }, (_, di) => {
                const d = w[di];
                if (!d) return <span key={di} className="cst__cell cst__cell--void" aria-hidden="true" />;
                const l = level(d.seconds, refSeconds);
                const label = `${WD_LONG[dayOf(d.date)]}, ${fmt(d.date)}: ${d.seconds >= ACTIVE ? shortDuration(d.seconds) : "sem estudo"}`;
                return (
                  <button
                    key={d.date}
                    type="button"
                    className="cst__cell"
                    data-l={l}
                    data-today={d.date === today ? "" : undefined}
                    aria-pressed={d.date === picked}
                    aria-label={label}
                    title={label}
                    onMouseEnter={() => setPicked(d.date)}
                    onFocus={() => setPicked(d.date)}
                    onClick={() => setPicked(d.date)}
                  />
                );
              })}
              <span className="cst__wbar" aria-hidden="true" title={`Semana: ${shortDuration(weekTotals[wi] ?? 0)}`}>
                <span style={{ height: `${Math.round(((weekTotals[wi] ?? 0) / maxWeek) * 100)}%` }} />
              </span>
            </div>
          ))}
        </div>
      </div>

      {pickedDay && (
        <div className="cst__detail">
          <span className="cst__dot" data-l={pickedLevel} aria-hidden="true" />
          <div className="cst__detail-text" aria-live="polite">
            <strong>
              {pickedDay.date === today ? "Hoje" : WD_LONG[dayOf(pickedDay.date)]}, {fmt(pickedDay.date)}
            </strong>
            <span>
              {pickedDay.seconds >= ACTIVE
                ? `${shortDuration(pickedDay.seconds)} · ${pickedPct}% da meta`
                : "Nenhum estudo registrado"}
            </span>
          </div>
          {pickedDay.seconds >= ACTIVE && (
            <button type="button" className="cst__open" onClick={(e) => onOpenDay(pickedDay.date, e.currentTarget)}>
              Detalhes <ArrowRight aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      <div className="cst__bottom"><ul className="cst__legend" aria-label="Legenda">
        {ranges.map((r) => (
          <li key={r.l}>
            <span className="cst__sw" data-l={r.l} aria-hidden="true" />
            {r.t}
          </li>
        ))}
      </ul><select className="cst__date" aria-label="Selecionar dia no mapa" value={pickedDay?.date ?? ""} onChange={(e) => setPicked(e.target.value)}>
        {[...days].reverse().map((d) => <option key={d.date} value={d.date}>{d.date === today ? "Hoje" : fmt(d.date)}</option>)}
      </select></div>
    </section>
  );
}
