import { Link } from "@tanstack/react-router";
import { ArrowRight, Target } from "lucide-react";
import { shortDuration } from "@/lib/dashboardTrends";
import type { RhythmDay } from "@/components/dashboard/RhythmInsights";

const WD = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
const dayOf = (d: string) => WD[new Date(`${d}T12:00:00Z`).getUTCDay()];

/** Painel "Foco da semana": preenche a faixa do ritmo com meta, hoje e os últimos 7 dias. */
export function RhythmFocus({
  days,
  today,
  weeklyGoalSeconds,
  dailyGoalSeconds,
}: {
  days: RhythmDay[];
  today: string;
  weeklyGoalSeconds: number | null;
  dailyGoalSeconds: number | null;
}) {
  const last7 = days.slice(-7);
  const week = last7.reduce((s, d) => s + d.seconds, 0);
  const todaySec = days.find((d) => d.date === today)?.seconds ?? 0;
  const activeDays = last7.filter((d) => d.seconds >= 60).length;
  const goal = weeklyGoalSeconds ?? (dailyGoalSeconds ? dailyGoalSeconds * 7 : null);
  const pct = goal ? Math.min(100, Math.round((week / goal) * 100)) : Math.round((activeDays / 7) * 100);
  const peak = Math.max(1, ...last7.map((d) => d.seconds));
  const C = 2 * Math.PI * 36;
  const label = goal ? "da meta semanal" : "dos dias ativos";
  const tip =
    activeDays >= 5
      ? "Constância forte. Mantenha o ritmo e revise os erros."
      : todaySec >= 60
        ? "Hoje já contou. Mais uma sessão curta reforça o hábito."
        : "Comece com uma sessão curta hoje para não quebrar a sequência.";
  return (
    <section className="rhf" aria-label="Foco da semana">
      <header>
        <Target aria-hidden="true" />
        <strong>Foco da semana</strong>
      </header>
      <div className="rhf-main">
        <svg viewBox="0 0 90 90" width="96" height="96" aria-hidden="true">
          <circle cx="45" cy="45" r="36" className="rhf-bg" />
          <circle cx="45" cy="45" r="36" className="rhf-fg" strokeDasharray={C.toFixed(1)} strokeDashoffset={(C * (1 - pct / 100)).toFixed(1)} transform="rotate(-90 45 45)" />
          <text x="45" y="51" textAnchor="middle" className="rhf-n">{pct}%</text>
        </svg>
        <dl>
          <div><dt>Hoje</dt><dd>{shortDuration(todaySec)}</dd></div>
          <div><dt>7 dias</dt><dd>{shortDuration(week)}</dd></div>
          <div><dt>Ativos</dt><dd>{activeDays}/7</dd></div>
        </dl>
      </div>
      <p className="rhf-cap">{pct}% {label}</p>
      <div className="rhf-bars" role="img" aria-label="Tempo estudado nos últimos 7 dias">
        {last7.map((d) => (
          <span key={d.date} data-today={d.date === today}>
            <i style={{ height: `${Math.max(6, Math.round((d.seconds / peak) * 100))}%` }} />
            <small>{dayOf(d.date)}</small>
          </span>
        ))}
      </div>
      <p className="rhf-tip">{tip}</p>
      <Link to="/dashboard/question-trainer" className="rhf-cta">
        Iniciar sessão <ArrowRight aria-hidden="true" />
      </Link>
    </section>
  );
}
