import * as React from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, BrainCircuit, ChevronDown, Images, PlayCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { fetchAllRows } from "@/lib/catalog";
import "@/styles/study-cockpit.css";

/** Sem respostas ainda, o espaço do reforço vira ponto de partida. */
const START = [
  ["/dashboard/question-trainer", "Resolver questões", "3 de uma disciplina já mostram onde reforçar", BrainCircuit],
  ["/dashboard/media", "Assistir a uma videoaula", "Por disciplina do seu edital", PlayCircle],
  ["/dashboard/flashcards", "Abrir o estudo visual", "Resumos, mapas e flashcards", Images],
] as const;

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
  const asked = (now?.total ?? 0) - (before?.total ?? 0);
  const changed = (delta: number, amount: string, same: boolean) =>
    !previous ? "" : same ? "igual à véspera" : `${amount} a ${delta > 0 ? "mais" : "menos"}`;
  // O dia repartido: até três disciplinas e o restante, na mesma ordem da barra e da legenda.
  const parts: [string, number][] = studied
    ? [
        ...studied.shown,
        ...(studied.rest >= 60
          ? [[studied.more > 0 ? `Mais ${studied.more} e outras áreas` : "Outras áreas", studied.rest] as [string, number]]
          : []),
      ]
    : [];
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
          <div className="dia-week">
            <header>
              <h2>Semana</h2>
              <Link to="/dashboard/performance">Relatório <ArrowRight aria-hidden="true" /></Link>
            </header>
            <ol
              data-goal={goalSeconds ? "" : undefined}
              style={goalSeconds ? ({ "--goal": goalSeconds / top } as React.CSSProperties) : undefined}
            >
              {week.map((day, i) => {
                const n = week.length - 1 - i;
                return (
                  <li key={day.date}>
                    <button type="button" aria-pressed={back === n} onClick={() => setBack(n)}
                      aria-label={`${name(n)}: ${short(day.seconds)} de estudo, ${answersOf(day)?.total ?? 0} questões novas. Mostrar este dia`}>
                      <b>{day.seconds >= 30 ? short(day.seconds) : "–"}</b>
                      <span><i style={{ height: `${day.seconds >= 30 ? Math.max(6, (day.seconds / top) * 100) : 0}%` }} /></span>
                      <strong>{n === 0 ? "hoje" : weekday(day.date)}</strong>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="dia-day" aria-live="polite">
            <header>
              <h2>{name(back) || "Hoje"}</h2>
              {current && (
                <button type="button" aria-haspopup="dialog" onClick={(e) => onOpenDay(current.date, e.currentTarget)}>
                  Detalhes <ArrowRight aria-hidden="true" />
                </button>
              )}
            </header>
            <dl>
              <div>
                <dt>Tempo</dt>
                <dd>{current ? short(current.seconds) : "…"}</dd>
                <small data-up={diff >= 60 || undefined}>{changed(diff, short(Math.abs(diff)), Math.abs(diff) < 60)}</small>
              </div>
              <div>
                <dt>Questões</dt>
                <dd>{answers ? (now?.total ?? 0) : "…"}</dd>
                <small data-up={asked > 0 || undefined}>{changed(asked, String(Math.abs(asked)), !asked)}</small>
              </div>
              <div>
                <dt>Acerto</dt>
                <dd>{now?.accuracy != null ? `${now.accuracy}%` : "–"}</dd>
                <small>{before?.accuracy != null ? `véspera: ${before.accuracy}%` : "véspera: –"}</small>
              </div>
            </dl>
            {parts.length > 0 ? (
              <>
                <div className="dia-split" aria-hidden="true">
                  {parts.map(([label, seconds], i) => <i key={label} data-part={i < (studied?.shown.length ?? 0) ? i : "rest"} style={{ flexGrow: seconds }} />)}
                </div>
                <ul aria-label={`O que você estudou: ${name(back)}`}>
                  {parts.map(([label, seconds], i) => (
                    <li key={label} data-part={i < (studied?.shown.length ?? 0) ? i : "rest"}><span title={label}>{label}</span> <b>{short(seconds)}</b></li>
                  ))}
                </ul>
              </>
            ) : (
              <p>
                {studied
                  ? back === 0
                    ? "Nada registrado hoje ainda."
                    : "Nenhum estudo registrado neste dia."
                  : sessions.isError
                    ? "Não foi possível carregar o que foi estudado."
                    : "Carregando o que foi estudado…"}
              </p>
            )}
          </div>

          <div className="dia-focus">
            <header>
              <h2>{focus.length ? "Onde reforçar" : "Por onde começar"}</h2>
              {focus.length > 0 && (
                <Link to="/dashboard/question-trainer" search={{ mode: "reforco" } as never}>Revisões <ArrowRight aria-hidden="true" /></Link>
              )}
            </header>
            {focus.length ? (
              <ul>
                {focus.map((s) => (
                  <li key={s.subject}>
                    <Link to="/dashboard/question-trainer" search={{ mode: "reforco", subject: s.subject } as never} data-level={level(s.accuracy)}
                      aria-label={`${s.subject}: ${Math.round(s.accuracy)}% de acerto, ${s.correct} de ${s.total}. Reforçar`}>
                      <span title={s.subject}>{s.subject}</span>
                      <b>{Math.round(s.accuracy)}%</b>
                      <small>{s.correct} de {s.total}</small>
                      <i><em style={{ width: `${s.accuracy}%` }} /></i>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : subjectsFailed || !subjects ? (
              <p>{subjectsFailed ? "Não foi possível carregar suas disciplinas agora." : "Carregando suas disciplinas…"}</p>
            ) : (
              <ul data-start="">
                {START.map(([to, title, text, Icon]) => (
                  <li key={to}>
                    <Link to={to}>
                      <Icon aria-hidden="true" />
                      <span>{title}<small>{text}</small></span>
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
