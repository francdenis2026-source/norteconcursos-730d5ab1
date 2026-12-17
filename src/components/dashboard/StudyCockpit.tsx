import * as React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import "@/styles/study-cockpit.css";

type Day = { date: string; seconds: number };
type Subject = { subject: string; total: number; correct: number; accuracy: number };

const WEEKDAY = new Intl.DateTimeFormat("pt-BR", { weekday: "short", timeZone: "UTC" });
const weekday = (date: string) => WEEKDAY.format(new Date(`${date}T12:00:00Z`)).replace(".", "");

const short = (seconds: number) => {
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min`;
  const rest = minutes % 60;
  return rest ? `${Math.floor(minutes / 60)}h${String(rest).padStart(2, "0")}` : `${Math.floor(minutes / 60)}h`;
};

/** Visão única do estudo: indicadores, semana dia a dia e disciplinas que pedem reforço. */
export function StudyCockpit({
  metrics,
  week,
  answers,
  goalSeconds,
  subjects,
  subjectsFailed,
  onOpenDay,
}: {
  metrics: React.ReactNode;
  week: Day[] | null;
  answers: { date: string; total: number }[] | null;
  goalSeconds: number | null;
  subjects: Subject[] | null;
  subjectsFailed: boolean;
  onOpenDay: (date: string, trigger: HTMLElement) => void;
}) {
  const top = Math.max(goalSeconds ?? 0, 60, ...(week ?? []).map((d) => d.seconds));
  const counts = new Map((answers ?? []).map((a) => [a.date, a.total]));
  const focus = (subjects ?? [])
    .filter((s) => s.total >= 3)
    .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total)
    .slice(0, 5);
  return (
    <section className="ck" aria-label="Acompanhamento dos estudos">
      <div className="ck-metrics" role="group" aria-label="Seu progresso">
        {metrics}
      </div>
      <div className="ck-week">
        <header>
          <h2>Seu progresso na semana</h2>
          <Link to="/dashboard/performance">
            Ver relatório <ArrowRight aria-hidden="true" />
          </Link>
        </header>
        {week ? (
          <ol
            style={goalSeconds ? ({ "--goal": `${(goalSeconds / top) * 100}%` } as React.CSSProperties) : undefined}
            data-goal={goalSeconds ? "" : undefined}
          >
            {week.map((day, i) => {
              const questions = counts.get(day.date) ?? 0;
              const isToday = i === week.length - 1;
              return (
                <li key={day.date}>
                  <button
                    type="button"
                    data-today={isToday || undefined}
                    onClick={(event) => onOpenDay(day.date, event.currentTarget)}
                    aria-label={`${isToday ? "Hoje" : weekday(day.date)}: ${short(day.seconds)} de estudo e ${questions} questões. Ver o dia`}
                  >
                    <b>{day.seconds ? short(day.seconds) : "0"}</b>
                    <span className="ck-bar">
                      <i style={{ height: `${day.seconds ? Math.max(3, (day.seconds / top) * 100) : 0}%` }} />
                    </span>
                    <strong>{isToday ? "hoje" : weekday(day.date)}</strong>
                    <small>{questions} q.</small>
                  </button>
                </li>
              );
            })}
          </ol>
        ) : (
          <p className="ck-empty">Somando suas sessões…</p>
        )}
        <footer>
          {goalSeconds ? `Linha tracejada: meta de ${short(goalSeconds)} por dia. ` : ""}
          Barras mostram o tempo ativo; “q.” são as questões novas respondidas.
        </footer>
      </div>
      <div className="ck-focus">
        <header>
          <h2>Onde reforçar</h2>
          <Link to="/dashboard/question-trainer" search={{ mode: "reforco" } as never}>
            Revisões <ArrowRight aria-hidden="true" />
          </Link>
        </header>
        {focus.length ? (
          <ul>
            {focus.map((s) => (
              <li key={s.subject}>
                <Link
                  to="/dashboard/question-trainer"
                  search={{ mode: "reforco", subject: s.subject } as never}
                  data-level={s.accuracy < 60 ? "low" : s.accuracy < 80 ? "mid" : "high"}
                >
                  <span>{s.subject}</span>
                  <b>{Math.round(s.accuracy)}%</b>
                  <i>
                    <em style={{ width: `${s.accuracy}%` }} />
                  </i>
                  <small>
                    {s.correct} de {s.total}
                  </small>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="ck-empty">
            {subjectsFailed
              ? "Não foi possível carregar suas disciplinas agora."
              : subjects
                ? "Responda ao menos 3 questões de uma disciplina para ver onde reforçar."
                : "Carregando suas disciplinas…"}
          </p>
        )}
      </div>
    </section>
  );
}
