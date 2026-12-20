import * as React from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ChevronDown } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { fetchAllRows } from "@/lib/catalog";
import "@/styles/study-cockpit.css";

type Day = { date: string; seconds: number };
type Answers = { date: string; total: number; correct: number; accuracy: number | null };
type Subject = { subject: string; total: number; correct: number; accuracy: number };
type Session = { study_date: string; discipline: string | null; active_seconds: number };

const OPEN_KEY = "norte:painel-dia";
const WEEKDAY = new Intl.DateTimeFormat("pt-BR", { weekday: "short", timeZone: "UTC" });
const weekday = (date: string) => WEEKDAY.format(new Date(`${date}T12:00:00Z`)).replace(".", "");

const short = (seconds: number) => {
  const minutes = Math.round(seconds / 60);
  if (!minutes) return "0 min";
  if (minutes < 60) return `${minutes} min`;
  const rest = minutes % 60;
  return rest ? `${Math.floor(minutes / 60)}h${String(rest).padStart(2, "0")}` : `${Math.floor(minutes / 60)}h`;
};

/** Acompanhamento: indicadores sempre à vista e, abaixo, o dia escolhido comparado ao anterior. */
export function StudyCockpit({
  userId,
  metrics,
  days,
  answers,
  goalSeconds,
  subjects,
  subjectsFailed,
  onOpenDay,
}: {
  userId: string;
  metrics: React.ReactNode;
  /** Do mais antigo para hoje; precisa de um dia além da semana para a comparação. */
  days: Day[] | null;
  answers: Answers[] | null;
  goalSeconds: number | null;
  subjects: Subject[] | null;
  subjectsFailed: boolean;
  onOpenDay: (date: string, trigger: HTMLElement) => void;
}) {
  const [open, setOpen] = React.useState(() => {
    try {
      const stored = localStorage.getItem(OPEN_KEY);
      if (stored) return stored !== "closed";
    } catch {
      /* preferência opcional */
    }
    // Sem preferência salva: recolhido em celular e tablet para ganhar espaço de tela;
    // os indicadores essenciais continuam visíveis em ck-metrics, fora do recolhível.
    return typeof window === "undefined" || window.matchMedia("(min-width: 64rem)").matches;
  });
  const [back, setBack] = React.useState(0);
  const series = days?.slice(-8) ?? [];
  const week = series.slice(-7);
  const today = week.at(-1)?.date;
  const from = series[0]?.date;
  const sessions = useQuery({
    queryKey: ["student-home", "day-detail", userId, from, today],
    enabled: open && !!from,
    staleTime: 60_000,
    queryFn: () =>
      fetchAllRows<Session>((a, b) =>
        supabase
          .from("study_sessions")
          .select("study_date,discipline,active_seconds")
          .eq("user_id", userId)
          .gte("study_date", from!)
          .order("id")
          .range(a, b),
      ),
  });

  const toggle = () => {
    setOpen(!open);
    try {
      localStorage.setItem(OPEN_KEY, open ? "closed" : "open");
    } catch {
      /* preferência opcional */
    }
  };
  const name = (n: number) => {
    const day = series.at(-1 - n);
    return n === 0 ? "Hoje" : n === 1 ? "Ontem" : day ? `${weekday(day.date)}, ${day.date.slice(8, 10)}/${day.date.slice(5, 7)}` : "";
  };
  const current = series.at(-1 - back);
  const previous = series.at(-2 - back);
  const answersOf = (day: Day | undefined) => answers?.find((a) => a.date === day?.date);
  const now = answersOf(current);
  const before = answersOf(previous);
  const diff = (current?.seconds ?? 0) - (previous?.seconds ?? 0);

  const studied = React.useMemo(() => {
    if (!sessions.data || !current) return null;
    const map = new Map<string, number>();
    for (const s of sessions.data)
      if (s.study_date === current.date && s.discipline) map.set(s.discipline, (map.get(s.discipline) ?? 0) + Math.max(0, s.active_seconds));
    const list = [...map].filter(([, seconds]) => seconds >= 30).sort((a, b) => b[1] - a[1]);
    const shown = list.slice(0, 3);
    const rest = Math.max(0, current.seconds - shown.reduce((sum, [, seconds]) => sum + seconds, 0));
    return { shown, rest, more: list.length - shown.length };
  }, [sessions.data, current]);

  const top = Math.max(goalSeconds ?? 0, 60, ...week.map((d) => d.seconds));
  const focus = (subjects ?? [])
    .filter((s) => s.total >= 3)
    .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total)
    .slice(0, 3);
  const level = (accuracy: number) => (accuracy < 60 ? "low" : accuracy < 80 ? "mid" : "high");

  return (
    <section className="ck" aria-label="Acompanhamento dos estudos" data-open={open}>
      <div className="ck-top">
        <div className="ck-metrics" role="group" aria-label="Seu progresso">
          {metrics}
        </div>
        <button type="button" className="ck-toggle" aria-expanded={open} aria-controls="ck-body" onClick={toggle}>
          <span>{open ? "Recolher" : "Ver o dia"}</span>
          <ChevronDown aria-hidden="true" />
        </button>
      </div>
      <div className="ck-fold" id="ck-body" inert={!open}>
        <div className="ck-body">
          <div className="ck-day">
            <img src="/media/hero/study-desk.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
            <header>
              <div role="group" aria-label="Dia exibido">
                <button type="button" aria-pressed={back === 0} onClick={() => setBack(0)}>Hoje</button>
                <button type="button" aria-pressed={back === 1} onClick={() => setBack(1)}>Ontem</button>
                {back > 1 && <button type="button" aria-pressed="true">{name(back)}</button>}
              </div>
              {current && (
                <button type="button" className="ck-link" aria-haspopup="dialog" onClick={(e) => onOpenDay(current.date, e.currentTarget)}>
                  Detalhes <ArrowRight aria-hidden="true" />
                </button>
              )}
            </header>
            {back === 0 ? (
              <p className="ck-compare">
                Ontem: {previous ? short(previous.seconds) : "—"} de estudo · {answers ? (before?.total ?? 0) : "—"} {before?.total === 1 ? "questão" : "questões"}
                {before?.accuracy != null ? ` · ${before.accuracy}% de acerto` : ""}
              </p>
            ) : (
              <dl>
                <div>
                  <dt>Tempo</dt>
                  <dd>{current ? short(current.seconds) : "…"}</dd>
                  <small data-up={diff >= 60 || undefined}>{name(back + 1) || "dia anterior"}: {previous ? short(previous.seconds) : "—"}</small>
                </div>
                <div>
                  <dt>Questões novas</dt>
                  <dd>{answers ? (now?.total ?? 0) : "…"}</dd>
                  <small data-up={(now?.total ?? 0) > (before?.total ?? 0) || undefined}>{name(back + 1) || "dia anterior"}: {answers ? (before?.total ?? 0) : "—"}</small>
                </div>
                <div>
                  <dt>Acerto</dt>
                  <dd>{now?.accuracy != null ? `${now.accuracy}%` : "—"}</dd>
                  <small>{name(back + 1) || "dia anterior"}: {before?.accuracy != null ? `${before.accuracy}%` : "—"}</small>
                </div>
              </dl>
            )}
            <ul aria-label={`O que você estudou: ${name(back)}`}>
              {studied?.shown.map(([discipline, seconds]) => (
                <li key={discipline}>
                  <span>{discipline}</span>
                  <b>{short(seconds)}</b>
                </li>
              ))}
              {studied && studied.rest >= 60 && (
                <li data-rest="">
                  <span>{studied.more > 0 ? `Mais ${studied.more} ${studied.more === 1 ? "disciplina" : "disciplinas"} e outras áreas` : "Outras áreas da plataforma"}</span>
                  <b>{short(studied.rest)}</b>
                </li>
              )}
              {studied && !studied.shown.length && studied.rest < 60 && <li data-rest=""><span>Nenhum estudo registrado neste dia.</span></li>}
              {!studied && <li data-rest=""><span>{sessions.isError ? "Não foi possível carregar o que foi estudado." : "Carregando o que foi estudado…"}</span></li>}
            </ul>
          </div>

          <div className="ck-week">
            <header>
              <h2>Semana</h2>
              <Link to="/dashboard/performance">Ver relatório <ArrowRight aria-hidden="true" /></Link>
            </header>
            <ol style={goalSeconds ? ({ "--goal": `${(goalSeconds / top) * 100}%` } as React.CSSProperties) : undefined} data-goal={goalSeconds ? "" : undefined}>
              {week.map((day, i) => {
                const n = week.length - 1 - i;
                return (
                  <li key={day.date}>
                    <button type="button" aria-pressed={back === n} onClick={() => setBack(n)}
                      aria-label={`${name(n)}: ${short(day.seconds)} de estudo, ${answersOf(day)?.total ?? 0} questões novas. Mostrar este dia`}>
                      <b>{day.seconds >= 30 ? short(day.seconds) : "0"}</b>
                      <span className="ck-bar"><i style={{ height: `${day.seconds ? Math.max(4, (day.seconds / top) * 100) : 0}%` }} /></span>
                      <strong>{n === 0 ? "hoje" : weekday(day.date)}</strong>
                    </button>
                  </li>
                );
              })}
            </ol>
            {goalSeconds && <footer>Tracejado: meta de {short(goalSeconds)} por dia.</footer>}
          </div>

          <div className="ck-focus">
            <header>
              <h2>Onde reforçar</h2>
              <Link to="/dashboard/question-trainer" search={{ mode: "reforco" } as never}>Revisões <ArrowRight aria-hidden="true" /></Link>
            </header>
            {focus.length ? (
              <ul>
                {focus.map((s) => (
                  <li key={s.subject}>
                    <Link to="/dashboard/question-trainer" search={{ mode: "reforco", subject: s.subject } as never} data-level={level(s.accuracy)}>
                      <span title={s.subject}>{s.subject}</span>
                      <b>{Math.round(s.accuracy)}%</b>
                      <small>{s.correct} de {s.total}</small>
                      <i><em style={{ width: `${s.accuracy}%` }} /></i>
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
                {subjects && !subjectsFailed && (
                  <>
                    {" "}
                    <Link className="ck-empty__go" to="/dashboard/question-trainer">Resolver questões <ArrowRight aria-hidden="true" /></Link>
                  </>
                )}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
