import "@/styles/metric-window.css";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { AccuracyRuler, ColumnChart, PeriodBar, type Column, type MetricPeriod } from "@/components/dashboard/MetricParts";
import { DailyStudyActivity } from "@/components/dashboard/DailyStudyActivity";
import { MetricQuestionList } from "@/components/dashboard/MetricQuestionList";
import { SubjectInsightsPanel } from "@/components/dashboard/SubjectInsightsPanel";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { pendingSkipped, useSkippedQuestions } from "@/hooks/useSkippedQuestions";
import { acreDateKey } from "@/lib/acreTime";
import { studyPeriodSummary, trainingPeriodRows } from "@/lib/dailyStudyActivity";
import { buildMetricLists, type MetricListKind } from "@/lib/metricQuestionLists";
import { answerColumns, chartPeriodOf } from "@/lib/metricSeries";
import { summarizeTraining, type ActivityRecord, type TrainingRecord } from "@/lib/studentDashboard";
import { fmtHuman, getStudyUnsent, subscribeStudyClock } from "@/lib/studyClock";

export type StudentMetric = "questions" | "accuracy" | "today" | "week";
const duration = (n: number) => (n > 0 ? fmtHuman(n) : "0 min");
const count = (n: number) => n.toLocaleString("pt-BR");
const plural = (n: number, one: string, many: string) => `${count(n)} ${n === 1 ? one : many}`;
const fullDate = (date: string) => date.split("-").reverse().join("/");
const dayName = (date: string) =>
  new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "2-digit", month: "2-digit", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
const bucketName = (date: string) =>
  date.length === 7
    ? new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}-15T12:00:00Z`))
    : dayName(date);
const tick = (date: string, total: number) =>
  date.length === 7
    ? new Intl.DateTimeFormat("pt-BR", { month: "short", timeZone: "UTC" }).format(new Date(`${date}-15T12:00:00Z`)).replace(".", "")
    : total > 7
      ? date.slice(8)
      : `${dayName(date).slice(0, 3)} ${date.slice(8)}`;

export function StudentMetricPanel({
  metric,
  selectedDate,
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
  const openDay = (day: string) => setSelection({ ...active, day, period: "day" });
  const timeMetric = metric === "today" || metric === "week";
  const title = !metric
    ? null
    : metric === "questions"
      ? "Questões resolvidas"
      : metric === "accuracy"
        ? "Taxa de acerto"
        : "Tempo de estudo";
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
      {metric && title && (
        <DialogContent
          className="mw"
          data-metric={metric}
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            returnFocus?.focus();
          }}
        >
          <header className="mw-head">
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>
              {timeMetric ? "Seu tempo ativo na plataforma, pelo dia do Acre." : "Vale a primeira resposta de cada questão no treinador."}
            </DialogDescription>
          </header>
          {error ? (
            <div role="alert" className="mw-state">
              <p>
                Não foi possível conferir esta métrica. Os dados indisponíveis não foram tratados
                como zero.
              </p>
              <button type="button" onClick={onRetry}>
                Tentar novamente
              </button>
            </div>
          ) : loading ? (
            <p role="status" className="mw-state">
              Conferindo seus registros…
            </p>
          ) : (
            (
              <StudentMetricDetails
                metric={metric}
                userId={userId}
                selectedDate={active.day}
                period={active.period}
                onPeriodChange={setPeriod}
                onDayChange={setDay}
                onOpenDay={openDay}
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
  onOpenDay: openDay,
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
  onOpenDay: (day: string) => void;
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
  const [hovered, setHovered] = useState<string | null>(null);
  const [view, setView] = useState<"subjects" | "recent">("subjects");
  const [allSubjects, setAllSubjects] = useState(false);
  const day = selectedDate ?? today;

  if (metric === "questions" || metric === "accuracy") {
    if (subjectOpen)
      return (
        <SubjectInsightsPanel
          userId={userId}
          subject={subjectOpen}
          period={period}
          day={day}
          setupFresh={setupFresh}
          onBack={() => setSubjectOpen(null)}
        />
      );
    const answeredIds = new Set(training.map((r) => r.question_id));
    const range = period === "all" ? null : studyPeriodSummary([], 0, today, day, period).range;
    // Puladas: do treino, ainda sem resposta. No período escolhido valem as puladas salvas nele.
    const skipped = pendingSkipped(skippedQuery.data?.items ?? [], answeredIds).filter((item) => {
      if (!range) return true;
      const date = acreDateKey(new Date(item.saved_at));
      return date <= day && date >= range.start.slice(0, 10);
    });
    if (!training.length)
      return (
        <div className="mw-body">
          <div className="mw-blank">
            <span className="mw-blank__sheet" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <i key={i} />)}</span>
            <p>
              <b>Nenhuma questão respondida ainda</b>
              {metric === "accuracy" ? "Sua taxa aparece aqui a partir da primeira resposta no treinador." : "Suas respostas aparecem aqui, dia a dia e por disciplina."}
            </p>
            <Link to="/dashboard/question-trainer" className="mw-primary">Resolver a primeira questão</Link>
            {skipped.length > 0 && (
              <button type="button" className="mw-link" onClick={() => setOpenList("skipped")}>Ver {plural(skipped.length, "questão pulada", "questões puladas")}</button>
            )}
          </div>
          <MetricQuestionList kind={openList} items={openList ? buildMetricLists([], skipped)[openList] : []} userId={userId} onClose={() => setOpenList(null)} />
        </div>
      );
    const filtered = trainingPeriodRows(training, period, day);
    const stats = summarizeTraining(filtered, null, today);
    const lists = buildMetricLists(filtered, skipped);
    const chartPeriod = chartPeriodOf(period);
    const answers = answerColumns(trainingPeriodRows(training, chartPeriod, day), chartPeriod, day, today);
    const columns: Column[] = answers.map((c) => ({
      key: c.date,
      tick: tick(c.date, answers.length),
      reading: `${bucketName(c.date)}: ${c.correct + c.wrong ? `${plural(c.correct, "acerto", "acertos")} e ${plural(c.wrong, "erro", "erros")}` : "nenhuma resposta"}`,
      parts: [{ value: c.wrong, tone: "bad" }, { value: c.correct, tone: "ok" }],
      disabled: c.date > today,
    }));
    const recent = [...filtered].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at)).slice(0, 10);
    const ordered = [...stats.subjects].sort((a, b) =>
      metric === "accuracy" ? a.accuracy - b.accuracy || b.total - a.total : b.total - a.total,
    );
    const shownSubjects = allSubjects ? ordered : ordered.slice(0, 6);
    const largest = Math.max(1, ...ordered.map((s) => s.total));
    const results: [MetricListKind, string, number][] = [
      ["correct", stats.correct === 1 ? "acerto" : "acertos", stats.correct],
      ["wrong", stats.wrong === 1 ? "erro" : "erros", stats.wrong],
      ...(metric === "questions" && skipped.length ? [["skipped", skipped.length === 1 ? "pulada" : "puladas", skipped.length] as [MetricListKind, string, number]] : []),
    ];
    return (
      <div className="mw-body">
        <PeriodBar period={period} day={day} today={today} onPeriodChange={onPeriodChange} onDayChange={onDayChange} includeAll />
        <div className="mw-lead">
          <p className="mw-figure">
            <strong>{metric === "questions" ? count(stats.total) : stats.accuracy === null ? "—" : `${stats.accuracy}%`}</strong>
            <span>
              {metric === "questions"
                ? `${stats.total === 1 ? "questão respondida" : "questões respondidas"}${period === "all" ? `, ${count(stats.today)} hoje` : ""}`
                : stats.total
                  ? `de acerto em ${plural(stats.total, "questão", "questões")}`
                  : "sem respostas neste período"}
            </span>
          </p>
          <div className="mw-results" role="group" aria-label="Ver as questões por resultado">
            {stats.total > 0 && (
              <span className="mw-split" aria-hidden="true">
                {stats.correct > 0 && <i data-tone="ok" style={{ flexGrow: stats.correct }} />}
                {stats.wrong > 0 && <i data-tone="bad" style={{ flexGrow: stats.wrong }} />}
              </span>
            )}
            <div>
              {results.map(([kind, label, value]) => (
                <button key={kind} type="button" data-kind={kind} disabled={!value} onClick={() => setOpenList(kind)} aria-label={`${count(value)} ${label}. Abrir a lista`}>
                  <b>{count(value)}</b> {label} <ChevronRight aria-hidden="true" />
                </button>
              ))}
            </div>
            {skippedQuery.isError && metric === "questions" && <small>Questões puladas indisponíveis agora.</small>}
          </div>
        </div>
        <MetricQuestionList kind={openList} items={openList ? lists[openList] : []} userId={userId} onClose={() => setOpenList(null)} />

        {metric === "accuracy" && stats.accuracy !== null ? (
          <AccuracyRuler subjects={stats.subjects} overall={stats.accuracy} active={hovered} onActive={setHovered} onOpen={setSubjectOpen} />
        ) : (
          <ColumnChart
            title={period === "all" ? "Últimos 30 dias" : period === "day" ? "Semana até esta data" : columns[0]?.key.length === 7 ? "Mês a mês" : "Dia a dia"}
            columns={columns}
            selected={period === "day" ? day : undefined}
            onSelect={columns[0]?.key.length === 7 ? undefined : openDay}
            legend={<p className="mw-legend"><span data-tone="ok">Acertos</span><span data-tone="bad">Erros</span></p>}
          />
        )}

        {stats.total > 0 && (
          <section className="mw-list" aria-label={view === "subjects" ? "Por disciplina" : "Últimas respostas"}>
            {metric === "questions" ? (
              <div className="mw-switch" role="group" aria-label="O que listar">
                <button type="button" aria-pressed={view === "subjects"} onClick={() => setView("subjects")}>Disciplinas</button>
                <button type="button" aria-pressed={view === "recent"} onClick={() => setView("recent")}>Últimas respostas</button>
              </div>
            ) : (
              <h3>Da mais fraca à mais forte</h3>
            )}
            {metric === "questions" && view === "recent" ? (
              <ul className="mw-recent">
                {recent.map((r) => (
                  <li key={JSON.stringify([r.question_source, r.question_id])}>
                    <button type="button" disabled={!r.subject} onClick={() => setSubjectOpen(r.subject)}>
                      <span>{r.subject || "Sem disciplina identificada"}</span>
                      <time dateTime={r.created_at}>
                        {new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", timeZone: "America/Rio_Branco" }).format(new Date(r.created_at))}
                      </time>
                      <b data-tone={r.is_correct ? "ok" : "bad"}>{r.is_correct ? "Acertou" : "Errou"}</b>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="mw-subjects">
                {shownSubjects.map((s) => (
                  <li key={s.subject}>
                    <button
                      type="button"
                      data-active={s.subject === hovered || undefined}
                      onMouseEnter={() => setHovered(s.subject)}
                      onMouseLeave={() => setHovered(null)}
                      onClick={() => setSubjectOpen(s.subject)}
                      aria-label={`${s.subject}: ${s.accuracy}% de acerto, ${plural(s.correct, "acerto", "acertos")} e ${plural(s.total - s.correct, "erro", "erros")}. Ver análise`}
                    >
                      <span title={s.subject}>{s.subject}</span>
                      <span className="mw-split" aria-hidden="true" style={{ width: metric === "accuracy" ? "100%" : `${Math.max(6, (100 * s.total) / largest)}%` }}>
                        {s.correct > 0 && <i data-tone="ok" style={{ flexGrow: s.correct }} />}
                        {s.total > s.correct && <i data-tone={metric === "accuracy" ? "rest" : "bad"} style={{ flexGrow: s.total - s.correct }} />}
                      </span>
                      <b>{metric === "accuracy" ? `${s.accuracy}%` : count(s.total)}</b>
                      <small>{metric === "accuracy" ? `${count(s.correct)} de ${count(s.total)}` : `${s.accuracy}% certas`}</small>
                      <ChevronRight aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {(metric === "accuracy" || view === "subjects") && ordered.length > 6 && (
              <button type="button" className="mw-link" aria-expanded={allSubjects} onClick={() => setAllSubjects((v) => !v)}>
                {allSubjects ? "Mostrar menos" : `Mostrar as ${ordered.length} disciplinas`}
              </button>
            )}
          </section>
        )}
        <footer className="mw-foot">
          <Link to="/dashboard/performance" className="mw-link">Abrir desempenho completo</Link>
          <Link to="/dashboard/question-trainer" className="mw-primary">Praticar questões</Link>
        </footer>
      </div>
    );
  }

  const timePeriod = period === "all" ? "7d" : period;
  const time = studyPeriodSummary(activity, live, today, day, timePeriod);
  const chart = period === "day" ? studyPeriodSummary(activity, live, today, day, "7d") : time;
  const previous = period === "day" ? chart.buckets.at(-2) : undefined;
  const difference = previous ? time.total - previous.seconds : 0;
  const sessions = activity.filter((r) => r.study_date === day && Number.isFinite(r.active_seconds) && r.active_seconds > 0).length;
  const past = chart.days.filter((d) => d.date <= today);
  const average = past.length ? chart.total / past.length : 0;
  const columns: Column[] = chart.buckets.map((b) => ({
    key: b.date,
    tick: tick(b.date, chart.buckets.length),
    reading: `${bucketName(b.date)}: ${duration(b.seconds)}`,
    parts: [{ value: b.seconds, tone: "gold" }],
    disabled: b.date > today,
  }));
  return (
    <div className="mw-body">
      <PeriodBar period={timePeriod} day={day} today={today} onPeriodChange={onPeriodChange} onDayChange={onDayChange} />
      <div className="mw-lead">
        <p className="mw-figure">
          <strong>{duration(time.total)}</strong>
          <span>
            {period === "day"
              ? day === today ? "de estudo hoje" : `de estudo em ${fullDate(day)}`
              : `de estudo, de ${fullDate(time.days[0]?.date ?? day)} a ${fullDate(time.days.at(-1)?.date ?? day)}`}
          </span>
        </p>
        <dl className="mw-facts">
          {period === "day" ? (
            <>
              <div>
                <dt>Comparado à véspera</dt>
                <dd>{Math.abs(difference) < 60 ? "igual" : `${duration(Math.abs(difference))} ${difference > 0 ? "a mais" : "a menos"}`}</dd>
              </div>
              <div><dt>Sessões</dt><dd>{count(sessions)}</dd></div>
              {day === today && unsentSeconds >= 60 && <div role="status"><dt>Aguardando envio</dt><dd>{duration(unsentSeconds)}</dd></div>}
            </>
          ) : (
            <>
              <div><dt>Dias com estudo</dt><dd>{time.activeDays} de {past.length}</dd></div>
              <div><dt>Média por dia</dt><dd>{duration(average)}</dd></div>
            </>
          )}
        </dl>
      </div>
      <ColumnChart
        title={period === "day" ? "Semana até esta data" : time.monthly ? "Mês a mês" : "Dia a dia"}
        columns={columns}
        selected={period === "day" ? day : undefined}
        average={time.monthly ? undefined : { value: average, label: `A linha marca a média, ${duration(average)} por dia` }}
        onSelect={time.monthly ? undefined : openDay}
      />
      <details className="mw-more">
        <summary>O que foi estudado {period === "day" ? "neste dia" : "no período"}</summary>
        <DailyStudyActivity key={`${userId}:${period}:${day}`} userId={userId} day={day} period={timePeriod} />
      </details>
    </div>
  );
}
