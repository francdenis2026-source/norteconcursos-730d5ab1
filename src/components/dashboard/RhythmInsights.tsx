import * as React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, CalendarDays, Flame, ListChecks, Target, Trophy } from "lucide-react";
import { shortDuration } from "@/lib/dashboardTrends";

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
const WD = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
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
  const pad = days.length ? (dayOf(days[0]!.date) + 6) % 7 : 0;
  const cells: Array<RhythmDay | null> = [...Array.from({ length: pad }, () => null), ...days];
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
          <span>{goalPct !== null ? "Meta da semana" : "Últimos 7 dias"}</span>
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

      <section className="rhy-heat" aria-label="Mapa de constância das últimas 12 semanas">
        <header>
          <h4>Constância · 12 semanas</h4>
          <span>
            {stats.activeDays} {stats.activeDays === 1 ? "dia ativo" : "dias ativos"}
            <span className="rhy-scale" aria-hidden="true">
              menos <i data-l="0" /> <i data-l="1" /> <i data-l="2" /> <i data-l="3" /> <i data-l="4" /> mais
            </span>
          </span>
        </header>
        <div className="rhy-grid" role="group">
          {cells.map((d, i) =>
            d ? (
              <button
                key={d.date}
                type="button"
                data-l={level(d.seconds, ref)}
                data-today={d.date === today ? "" : undefined}
                data-tip={`${WD[dayOf(d.date)]}, ${fmt(d.date)} · ${d.seconds >= ACTIVE ? shortDuration(d.seconds) : "sem estudo"}`}
                data-edge={Math.floor(i / 7) < 2 ? "start" : Math.floor(i / 7) >= Math.ceil(cells.length / 7) - 2 ? "end" : undefined}
                aria-label={`${WD[dayOf(d.date)]}, ${fmt(d.date)}: ${d.seconds >= ACTIVE ? shortDuration(d.seconds) : "sem estudo"}. Abrir detalhes.`}
                onClick={(e) => onOpenDay(d.date, e.currentTarget)}
              />
            ) : (
              <span key={`p${i}`} aria-hidden="true" />
            ),
          )}
        </div>
      </section>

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
