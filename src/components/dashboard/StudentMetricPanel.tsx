import type * as React from "react";
import "@/styles/student-metric-panel-refined.css";
import "@/styles/student-metric-panel-compact.css";
import "@/styles/student-metric-panel-v3.css";
import { disciplineSetupSearch } from "@/lib/practiceLink";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  STUDY_PERIODS,
  studyPeriodSummary,
  trainingPeriodRows,
  type StudyPeriod,
} from "@/lib/dailyStudyActivity";
import { SubjectInsightsPanel } from "@/components/dashboard/SubjectInsightsPanel";
import { DailyStudyActivity } from "@/components/dashboard/DailyStudyActivity";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ListChecks,
  SkipForward,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { MetricQuestionList } from "@/components/dashboard/MetricQuestionList";
import { buildMetricLists, type MetricListKind } from "@/lib/metricQuestionLists";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { acreDateKey } from "@/lib/acreTime";
import {
  summarizeTraining,
  type TrainingRecord,
  type ActivityRecord,
} from "@/lib/studentDashboard";
import { fmtHuman, getStudyUnsent, subscribeStudyClock } from "@/lib/studyClock";
import { pendingSkipped, useSkippedQuestions } from "@/hooks/useSkippedQuestions";

type MetricPeriod = StudyPeriod | "all";
export type StudentMetric = "questions" | "accuracy" | "today" | "week";
const definitions = {
  questions: {
    title: "Questões resolvidas",
    description: "Seu histórico de primeiras respostas no treinador.",
    icon: ListChecks,
  },
  accuracy: {
    title: "Taxa de acerto",
    description: "Seu aproveitamento nas primeiras respostas, por disciplina.",
    icon: CheckCircle2,
  },
  today: {
    title: "Tempo ativo hoje",
    description:
      "Seu tempo de estudo de hoje, somando as sessões sem duplicar o relógio do aparelho.",
    icon: Clock,
  },
  week: {
    title: "Estudo nesta semana",
    description: "Seu tempo ativo na semana atual, de segunda a domingo.",
    icon: TrendingUp,
  },
};
const duration = (n: number) => (n > 0 ? fmtHuman(n) : "0 min");
const count = (n: number) => n.toLocaleString("pt-BR");
const dateLabel = (date: string) => `${date.slice(8, 10)}/${date.slice(5, 7)}`;
const weekdayLabel = (date: string) => new Intl.DateTimeFormat("pt-BR", { weekday: "long" }).format(new Date(`${date}T12:00:00Z`));
const shiftDate = (date: string, days: number) => {
  const value = new Date(`${date}T12:00:00Z`);
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().slice(0, 10);
};

export function StudentMetricPanel({
  metric,
  selectedDate,
  userName,
  userId,
  training,
  activity,
  live,
  now,
  loading,
  error,
  onRetry,
  onClose,
  returnFocus,
}: {
  metric: StudentMetric | null;
  selectedDate: string | null;
  userName: string;
  userId: string;
  training: TrainingRecord[] | undefined;
  activity: ActivityRecord[] | undefined;
  live: number;
  now: Date;
  loading: boolean;
  error: boolean;
  onRetry: () => void;
  onClose: () => void;
  returnFocus: HTMLElement | null;
}) {
  const [selection, setSelection] = useState<{
    key: string;
    period: MetricPeriod;
    day: string;
  } | null>(null);
  const today = acreDateKey(now);
  const selectionKey = `${userId}:${metric}:${selectedDate}`;
  const active =
    selection?.key === selectionKey
      ? selection
      : {
          key: selectionKey,
          period:
            metric === "questions" || metric === "accuracy"
              ? ("all" as const)
              : metric === "week"
                ? ("week" as const)
                : ("day" as const),
          day: selectedDate ?? today,
        };
  useEffect(() => {
    if (!metric) return;
    const previousOverflow = document.body.style.overflow;
    const previousOverscroll = document.body.style.overscrollBehavior;
    document.body.style.overflow = "hidden";
    document.body.style.overscrollBehavior = "none";
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.overscrollBehavior = previousOverscroll;
    };
  }, [metric]);
  const setPeriod = (period: MetricPeriod) => setSelection({ ...active, period });
  const setDay = (day: string) => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(day) && day <= today) setSelection({ ...active, day });
  };
  const timeMetric = metric === "today" || metric === "week";
  const definition = timeMetric
    ? active.period === "day"
      ? {
          ...definitions.today,
          title:
            active.day === today
              ? "Tempo ativo hoje"
              : `Tempo ativo em ${active.day.split("-").reverse().join("/")}`,
          description: "Seu tempo e suas atividades na data selecionada, no horário do Acre.",
        }
      : active.period === "week" && active.day === today
        ? definitions.week
        : {
            ...definitions.week,
            title: `Histórico de estudo · ${STUDY_PERIODS.find((p) => p.value === active.period)?.label}`,
            description: "Tempo ativo e atividades no período selecionado, no horário do Acre.",
          }
    : metric
      ? definitions[metric]
      : null;
  return (
    <Dialog
      open={!!metric}
      onOpenChange={(open) => {
        if (!open) {
          setSelection(null);
          onClose();
        }
      }}
    >
      {definition && (
        <DialogContent
          className="student-metric-panel !overflow-hidden"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            returnFocus?.focus();
          }}
        >
          <header className="student-metric-panel__header">
            <span className="student-metric-panel__icon">
              <definition.icon aria-hidden="true" />
            </span>
            <div>
              <p className="student-metric-panel__owner">{userName} · Minha preparação</p>
              <DialogTitle>{definition.title}</DialogTitle>
              <DialogDescription>{definition.description}</DialogDescription>
            </div>
            {metric === "questions" && (
              <Link to="/dashboard/performance" className="smp-action">
                <TrendingUp aria-hidden="true" />
                Análise detalhada
                <ArrowRight aria-hidden="true" />
              </Link>
            )}
          </header>
          {error ? (
            <div role="alert" className="student-metric-panel__state">
              <p>
                Não foi possível conferir esta métrica. Os dados indisponíveis não foram tratados
                como zero.
              </p>
              <button type="button" onClick={onRetry}>
                Tentar novamente
              </button>
            </div>
          ) : loading ? (
            <p role="status" className="student-metric-panel__state">
              Conferindo seus registros…
            </p>
          ) : (
            metric && (
              <StudentMetricDetails
                metric={metric}
                userId={userId}
                selectedDate={active.day}
                period={active.period}
                onPeriodChange={setPeriod}
                onDayChange={setDay}
                training={training ?? []}
                activity={activity ?? []}
                live={live}
                now={now}
              />
            )
          )}
        </DialogContent>
      )}
    </Dialog>
  );
}

/** All views share the exact summary functions used by the dashboard cards. */
export function StudentMetricDetails({
  metric,
  userId,
  selectedDate,
  period,
  onPeriodChange,
  onDayChange,
  training,
  activity,
  live,
  now,
}: {
  metric: StudentMetric;
  userId: string;
  selectedDate: string | null;
  period: MetricPeriod;
  onPeriodChange: (period: MetricPeriod) => void;
  onDayChange: (day: string) => void;
  training: TrainingRecord[];
  activity: ActivityRecord[];
  live: number;
  now: Date;
}) {
  const today = acreDateKey(now);
  const [setupFresh] = useState(() => String(Date.now()));
  const unsentSeconds = useSyncExternalStore(subscribeStudyClock, getStudyUnsent, () => 0);
  const skippedQuery = useSkippedQuestions(userId);
  const [openList, setOpenList] = useState<MetricListKind | null>(null);
  const [subjectOpen, setSubjectOpen] = useState<string | null>(null);
  const [folds, setFolds] = useState({ subjects: true, history: false });
  const toggleFold = (k: "subjects" | "history") => setFolds((f) => ({ ...f, [k]: !f[k] }));
  if (subjectOpen && (metric === "questions" || metric === "accuracy"))
    return (
      <SubjectInsightsPanel
        userId={userId}
        subject={subjectOpen}
        period={period}
        day={selectedDate ?? today}
        setupFresh={setupFresh}
        onBack={() => setSubjectOpen(null)}
      />
    );
  if (metric === "questions" || metric === "accuracy") {
    const day = selectedDate ?? today;
    const filtered = trainingPeriodRows(training, period, day);
    const stats = summarizeTraining(filtered, null, today);
    const recent = [...filtered]
      .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
      .slice(0, 10);
    const range = period === "all" ? null : studyPeriodSummary([], 0, today, day, period).range;
    // Puladas: do treino, ainda sem resposta. No período escolhido valem as puladas salvas nele.
    const answeredIds = new Set(training.map((r) => r.question_id));
    const skippedPending = pendingSkipped(skippedQuery.data?.items ?? [], answeredIds).filter(
      (item) => {
        if (period === "all") return true;
        const date = acreDateKey(new Date(item.saved_at));
        return date <= day && (!range || date >= range.start.slice(0, 10));
      },
    );
    const answered = stats.correct + stats.wrong;
    const lists = buildMetricLists(filtered, skippedPending);
    return (
      <div className="student-metric-panel__body" data-metric={metric}>
        <StudyPeriodControls
          period={period}
          day={day}
          today={today}
          onPeriodChange={onPeriodChange}
          onDayChange={onDayChange}
          includeAll
        />
        <p className="student-metric-panel__range" role="status">
          {range
            ? `${range.start.slice(0, 10).split("-").reverse().join("/")} a ${day.split("-").reverse().join("/")} · Acre`
            : "Todo o histórico registrado"}
        </p>

        <div className="student-metric-panel__summary">
          <div>
            <span>
              {metric === "questions" ? "Questões distintas resolvidas" : "Aproveitamento geral"}
            </span>
            <strong>
              {metric === "questions"
                ? count(stats.total)
                : stats.accuracy === null
                  ? "—"
                  : `${stats.accuracy}%`}
            </strong>
            <p>
              {metric === "questions"
                ? period === "all"
                  ? `${count(stats.today)} respondidas hoje`
                  : `${count(stats.total)} primeiras respostas no período`
                : `${count(stats.correct)} acertos em ${count(stats.total)} questões`}
            </p>
          </div>
          <div
            className="student-metric-panel__chips"
            role="group"
            aria-label="Detalhar por resultado"
          >
            {(
              [
                ["correct", "Acertos", stats.correct, CheckCircle2, "ok"],
                ["wrong", "Erros", stats.wrong, XCircle, "bad"],
                ...(metric === "accuracy" ? [] : [["answered", "Respondidas", answered, ListChecks, "info"] as const]),
                ...(metric === "accuracy" ? [] : [[
                  "skipped",
                  "Puladas",
                  skippedQuery.isError
                    ? null
                    : skippedQuery.isPending
                      ? undefined
                      : skippedPending.length,
                  SkipForward,
                  "warn",
                ] as const]),
              ] as const
            ).map(([kind, label, value, Icon, tone]) => (
              <button
                key={kind}
                type="button"
                data-tone={tone}
                disabled={!value}
                onClick={() => setOpenList(kind)}
                aria-label={
                  value
                    ? `${label}: ${count(value)}. Abrir a lista de questões`
                    : `${label}: ${value === undefined ? "carregando" : value === null ? "indisponível" : "nenhuma"}`
                }
              >
                <span className="student-metric-panel__chip-icon">
                  <Icon aria-hidden="true" />
                </span>
                <span className="student-metric-panel__chip-text">
                  <small>{label}</small>
                  <strong>{value === undefined ? "…" : value === null ? "—" : count(value)}</strong>
                </span>
                {!!value && (
                  <ChevronRight className="student-metric-panel__chip-go" aria-hidden="true" />
                )}
              </button>
            ))}
          </div>
        </div>
        <MetricQuestionList
          kind={openList}
          items={openList ? lists[openList] : []}
          userId={userId}
          onClose={() => setOpenList(null)}
        />
        {!stats.total ? (
          <p className="student-metric-panel__empty">
            {training.length
              ? "Nenhuma primeira resposta registrada neste período. Escolha outro intervalo para consultar seu histórico."
              : "Você ainda não tem respostas registradas no treinador. Resolva sua primeira questão para acompanhar esta métrica."}
          </p>
        ) : (
          <>
            <section
              className="smp-fold"
              data-open={folds.subjects}
              aria-label={
                metric === "accuracy" ? "Acertos por disciplina" : "Questões por disciplina"
              }
            >
              <h3>
                <button
                  type="button"
                  className="smp-fold__btn"
                  aria-expanded={folds.subjects}
                  onClick={() => toggleFold("subjects")}
                >
                  <span>
                    {metric === "accuracy" ? "Do ponto mais fraco ao mais forte" : "Questões por disciplina"}
                  </span>
                  <em>{stats.subjects.length}</em>
                  <ChevronRight aria-hidden="true" />
                </button>
              </h3>
              <div className="student-metric-panel__subjects">
                {(metric === "accuracy" ? [...stats.subjects].sort((a, b) => a.accuracy - b.accuracy || b.total - a.total) : [...stats.subjects].sort((a, b) => b.total - a.total)).map((s) => (
                  <button
                    type="button"
                    key={s.subject}
                    onClick={() => setSubjectOpen(s.subject)}
                    className="student-metric-panel__discipline"
                    data-band={s.accuracy < 60 ? "low" : s.accuracy < 75 ? "mid" : "high"}
                    aria-label={`Ver análise de ${s.subject}: ${s.accuracy}% de acertos, ${count(s.correct)} acertos e ${count(s.total - s.correct)} erros em ${count(s.total)} questões`}
                  >
                    <strong title={s.subject}>{s.subject}</strong>
                    <span className="smp-meter" aria-hidden="true">
                      <i style={{ width: `${s.accuracy}%` }} />
                    </span>
                    <span className="smp-figure">
                      <b>{metric === "accuracy" ? `${s.accuracy}%` : count(s.total)}</b>
                      <small>
                        {count(s.correct)} ✓ · {count(s.total - s.correct)} ✗
                      </small>
                    </span>
                    <ArrowRight className="smp-go" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </section>
            {metric === "questions" && (
              <section
                className="smp-fold"
                data-open={folds.history}
                aria-label="Últimas questões respondidas"
              >
                <h3>
                  <button
                    type="button"
                    className="smp-fold__btn"
                    aria-expanded={folds.history}
                    onClick={() => toggleFold("history")}
                  >
                    <span>Últimas questões respondidas</span>
                    <em>{recent.length}</em>
                    <ChevronRight aria-hidden="true" />
                  </button>
                </h3>
                <ul className="student-metric-panel__history">
                  {recent.map((r) => (
                    <li key={JSON.stringify([r.question_source, r.question_id])}>
                      <div>
                        {r.subject ? (
                          <button
                            type="button"
                            className="student-metric-panel__history-discipline"
                            onClick={() => setSubjectOpen(r.subject)}
                          >
                            {r.subject}
                            <ArrowRight aria-hidden="true" />
                          </button>
                        ) : (
                          <strong>Sem disciplina identificada</strong>
                        )}
                        <span>
                          {new Intl.DateTimeFormat("pt-BR", {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                            timeZone: "America/Rio_Branco",
                          }).format(new Date(r.created_at))}{" "}
                          · Acre
                        </span>
                      </div>
                      <span data-correct={r.is_correct}>{r.is_correct ? "Acertou" : "Errou"}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        )}
        <footer>
          <p>
            O reforço não altera sua primeira resposta. Resultados de simulados ficam na área de
            simulados.
          </p>
          <Link to="/dashboard/question-trainer">
            {metric === "accuracy" ? "Praticar questões" : "Abrir treinador"}
            <ArrowRight aria-hidden="true" />
          </Link>
        </footer>
      </div>
    );
  }
  const day = selectedDate ?? today;
  const isToday = day === today;
  const timePeriod = period === "all" ? "7d" : period;
  const time = studyPeriodSummary(activity, live, today, day, timePeriod);
  const peak = Math.max(1, ...time.buckets.map((d) => d.seconds));
  const week = studyPeriodSummary(activity, live, today, day, "7d");
  const weekPeak = Math.max(1, ...week.buckets.map((d) => d.seconds));
  const dayRows = activity.filter(
    (r) => r.study_date === day && Number.isFinite(r.active_seconds) && r.active_seconds > 0,
  );
  const savedDay = dayRows.reduce((sum, r) => sum + r.active_seconds, 0);
  const fullDate = (date: string) => date.split("-").reverse().join("/");
  return (
    <div className="student-metric-panel__body student-metric-panel__body--time" data-metric={metric}>
      <StudyPeriodControls
        period={timePeriod}
        day={day}
        today={today}
        onPeriodChange={onPeriodChange}
        onDayChange={onDayChange}
      />
      <div className="student-metric-panel__time-grid">
        <div className="student-metric-panel__time-main">
          <div className="student-metric-panel__summary">
            <div>
              <span>
                {period === "day"
                  ? `${isToday ? "Hoje, " : ""}${fullDate(day)} · Acre`
                  : `${fullDate(time.days[0]?.date ?? day)} a ${fullDate(period === "week" ? time.days[time.days.length - 1]?.date ?? day : day)} · Acre`}
              </span>
              <strong>{duration(time.total)}</strong>
              <p>Tempo ativo de estudo</p>
            </div>
            <Clock aria-hidden="true" />
          </div>
          {period === "day" ? (
            <dl className="student-metric-panel__facts">
              <div>
                <dt>Tempo sincronizado do dia</dt>
                <dd>{duration(savedDay)}</dd>
              </div>
              <div>
                <dt>Sessões com atividade no dia</dt>
                <dd>{count(dayRows.length)}</dd>
              </div>
              {isToday && unsentSeconds >= 60 && (
                <div role="status">
                  <dt>Aguardando envio ao servidor</dt>
                  <dd>{duration(unsentSeconds)}</dd>
                </div>
              )}
            </dl>
          ) : (
            <dl className="student-metric-panel__facts">
              <div>
                <dt>Dias com atividade</dt>
                <dd>
                  {time.activeDays} de {time.days.length}
                </dd>
              </div>
              <div>
                <dt>Média por dia no período</dt>
                <dd>{duration(time.average)}</dd>
              </div>
            </dl>
          )}
        </div>
        <div className="student-metric-panel__time-side">
          {period === "day" ? (
            <section aria-label="Últimos 7 dias">
              <h3>Últimos 7 dias</h3>
              <ol className="smp-chart" data-count={week.buckets.length} style={{ "--n": week.buckets.length } as React.CSSProperties}>
                {week.buckets.map((d) => (
                  <li key={d.date} data-today={d.date === day || undefined}>
                    <strong>{d.seconds ? duration(d.seconds) : ""}</strong>
                    <i aria-hidden="true"><em style={{ height: `${Math.max(d.seconds ? 4 : 0, (100 * d.seconds) / weekPeak)}%` }} /></i>
                    <span>{`${weekdayLabel(d.date).slice(0, 3)} ${d.date.slice(8, 10)}`}</span>
                    <span className="sr-only">{duration(d.seconds)}</span>
                  </li>
                ))}
              </ol>
              <p className="smp-note">O tempo conta sua atividade na plataforma e o dia renova à meia-noite do Acre.</p>
            </section>
          ) : (
            <section aria-label={time.monthly ? "Tempo por mês" : "Tempo por dia"}>
              <h3>{time.monthly ? "Tempo por mês" : "Tempo por dia"}</h3>
              <ol className="smp-chart" data-count={time.buckets.length} style={{ "--n": time.buckets.length } as React.CSSProperties}>
                {time.buckets.map((d) => (
                  <li key={d.date} data-today={d.date === today || undefined} data-empty={!d.seconds || undefined}
                    title={`${time.monthly ? `${d.date.slice(5, 7)}/${d.date.slice(0, 4)}` : `${weekdayLabel(d.date)} · ${dateLabel(d.date)}`}: ${duration(d.seconds)}`}>
                    <strong>{d.seconds ? duration(d.seconds) : ""}</strong>
                    <i aria-hidden="true"><em style={{ height: `${Math.max(d.seconds ? 4 : 0, (100 * d.seconds) / peak)}%` }} /></i>
                    <span>{time.monthly ? `${d.date.slice(5, 7)}/${d.date.slice(2, 4)}` : time.buckets.length > 15 ? d.date.slice(8, 10) : `${weekdayLabel(d.date).slice(0, 3)} ${d.date.slice(8, 10)}`}</span>
                    <span className="sr-only">{duration(d.seconds)}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>
      </div>
      {!time.total && (
        <p className="student-metric-panel__empty">
          Não há tempo ativo registrado {period === "day" ? "neste dia" : "neste período"}.
        </p>
      )}
      <details className="student-metric-panel__activities">
        <summary>Ver atividades detalhadas {period === "day" ? "do dia" : "do período"}</summary>
        <DailyStudyActivity
          key={`${userId}:${period}:${day}`}
          userId={userId}
          day={day}
          period={timePeriod}
        />
      </details>
    </div>
  );
}

function StudyPeriodControls({
  period,
  day,
  today,
  onPeriodChange,
  onDayChange,
  includeAll = false,
}: {
  period: MetricPeriod;
  day: string;
  today: string;
  onPeriodChange: (period: MetricPeriod) => void;
  onDayChange: (day: string) => void;
  includeAll?: boolean;
}) {
  const options = [
    ...(includeAll ? [{ value: "all" as const, label: "Todo histórico" }] : []),
    ...STUDY_PERIODS.map((p) => ({
      ...p,
      label: includeAll && p.value === "1y" ? "12 meses" : p.label,
    })),
  ];
  return (
    <div className="study-period-controls">
      <div
        role="group"
        aria-label="Período do histórico"
        className="study-period-controls__options"
      >
        {options.map((p) => (
          <button
            key={p.value}
            type="button"
            data-period={p.value}
            aria-pressed={period === p.value}
            onClick={() => onPeriodChange(p.value)}
          >
            {p.label}
          </button>
        ))}
      </div>
      {period !== "all" && (
        <div className="study-period-controls__date">
          {period === "week" && (
            <button type="button" onClick={() => onDayChange(shiftDate(day, -7))} aria-label="Semana anterior">
              <ChevronLeft aria-hidden="true" /> Semana anterior
            </button>
          )}
          <label>
            {period === "day" ? "Data" : period === "week" ? "Semana de referência" : "Até a data"}
            <input
              aria-label="Data final do histórico"
              type="date"
              value={day}
              max={today}
              onChange={(event) => onDayChange(event.target.value)}
            />
          </label>
          {period === "week" && shiftDate(day, 7) <= today && (
            <button type="button" onClick={() => onDayChange(shiftDate(day, 7))} aria-label="Próxima semana">
              Próxima semana <ChevronRight aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
