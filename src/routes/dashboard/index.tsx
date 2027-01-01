import "@/styles/dashboard-home-polish.css";
import "@/styles/painel-aluno.css";
import { COMPACT_SHORTCUT_QUERY, dashboardShortcuts } from "@/lib/dashboardShortcuts";
import { AnswerJourney } from "@/components/dashboard/AnswerJourney";
import { RhythmFocus } from "@/components/dashboard/RhythmFocus";
import { HeroCountdown } from "@/components/dashboard/HeroCountdown";
import { examDaysLeft } from "@/lib/examClock";
import { PlatformQuestionCounts } from "@/components/dashboard/PlatformQuestionCounts";
import { WeeklyRhythmChart } from "@/components/dashboard/WeeklyRhythmChart";
import {
  shortDuration,
  dailyAnswerSeries,
  dailyStudySeries,
  studyBuckets,
  type ChartRange,
} from "@/lib/dashboardTrends";
import { RhythmInsights } from "@/components/dashboard/RhythmInsights";
import {
  DayFocus,
  EvoAnswers,
  EvoSubjects,
  EvoVideos,
  inRange,
  useFirstAnswers,
  type EvoRange,
} from "@/components/dashboard/EvolutionPanels";
import { useVideoWatchMetrics } from "@/hooks/useVideoWatchMetrics";
import { InvestigatorCall } from "@/components/dashboard/InvestigatorCall";
import { StudyCockpit } from "@/components/dashboard/StudyCockpit";

const EVO_RANGES: ReadonlyArray<readonly [EvoRange, string]> = [
  ["today", "Hoje"],
  ["yesterday", "Ontem"],
  ["7d", "7 dias"],
  ["30d", "30 dias"],
  ["12m", "12 meses"],
];
import type { StudentMetric } from "@/components/dashboard/StudentMetricPanel";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ResumeSessions } from "@/components/dashboard/ResumeSessions";
import { QuestionCodeLookup } from "@/components/questions/QuestionCodeLookup";
import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  BrainCircuit,
  CalendarClock,
  CheckCircle2,
  Clock,
  CalendarDays,
  FileText,
  Film,
  Loader2,
  Medal,
  Images,
  Pin,
  PlayCircle,
  RefreshCw,
  NotebookPen,
  ChevronDown,
  Target,
  TrendingUp,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { useAuthStatus } from "@/hooks/useDashboard";
import { useStudentDashboard } from "@/hooks/useStudentDashboard";
import {
  summarizeTraining,
  summarizeStudyTime,
  validDashboardConfig,
  dashboardSchedule,
  daysToExam,
} from "@/lib/studentDashboard";
import { canonicalDiscipline } from "@/lib/cronograma";
import { canonicalSubject } from "@/lib/subjects";
import { acreDateKey, acreHour, ACRE_TZ } from "@/lib/acreTime";
import { platformDate } from "@/lib/platformClock";
import { hasActiveEdital } from "@/lib/cronogramaGuard";
import { getStudyToday, subscribeStudyClock, fmtHuman } from "@/lib/studyClock";
import { Skeleton } from "@/components/ui/skeleton";
import { LockedState } from "@/components/dashboard/PageHero";
import type { UserProfile } from "@/types";

const StudentMetricPanel = React.lazy(() =>
  import("@/components/dashboard/StudentMetricPanel").then((m) => ({
    default: m.StudentMetricPanel,
  })),
);
const StudyPulseBoard = React.lazy(() =>
  import("@/components/dashboard/StudyPulseBoard").then((m) => ({ default: m.StudyPulseBoard })),
);
const PcprExamSpotlight = React.lazy(() =>
  import("@/components/dashboard/PcprExamSpotlight").then((m) => ({
    default: m.PcprExamSpotlight,
  })),
);

function ExamNotice() {
  const target = React.useRef<HTMLElement>(null);
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    if (!target.current || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { rootMargin: "400px" },
    );
    observer.observe(target.current);
    return () => observer.disconnect();
  }, []);
  return (
    <aside ref={target} aria-label="Provas disponíveis">
      {visible && (
        <React.Suspense fallback={null}>
          <PcprExamSpotlight compact />
        </React.Suspense>
      )}
    </aside>
  );
}

export const Route = createFileRoute("/dashboard/")({
  head: () => ({
    meta: [
      { title: "Área do aluno | Norte Concursos" },
      {
        name: "description",
        content:
          "Seu próximo passo, cronograma e evolução nos estudos, conectados aos registros da plataforma.",
      },
      { property: "og:title", content: "Área do aluno | Norte Concursos" },
      {
        property: "og:description",
        content: "Seu cronograma, prioridades e evolução nos estudos em um único painel.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DashboardIndex,
});
const liveMinutes = () => Math.floor(getStudyToday() / 60) * 60;
const number = (n: number) => n.toLocaleString("pt-BR");
const duration = (seconds: number) => (seconds > 0 ? fmtHuman(seconds) : "0 min");
const formatExamDate = (value?: string | null) => {
  if (!value) return "";
  const [year, month, day] = value.split("-");
  return year && month && day ? `${day}/${month}/${year}` : value;
};
const destinations = [
  {
    to: "/dashboard/question-trainer",
    title: "Questões",
    text: "Treino por banca e assunto",
    tone: "blue",
    icon: BrainCircuit,
  },
  {
    to: "/dashboard/mock-exams",
    title: "Simulados",
    text: "Prática com tempo de prova",
    tone: "violet",
    icon: Trophy,
  },
  {
    to: "/dashboard/material",
    title: "Materiais",
    text: "Leis e teoria",
    tone: "teal",
    icon: BookOpen,
  },
  {
    to: "/dashboard/media",
    title: "Videoteca",
    text: "Videoaulas por disciplina",
    tone: "teal",
    icon: PlayCircle,
  },
  {
    to: "/dashboard/flashcards",
    title: "Estudo visual",
    text: "Resumos, mapas e flashcards",
    tone: "amber",
    icon: Images,
  },
  {
    to: "/dashboard/errors",
    title: "Caderno de erros",
    text: "Refazer questões",
    tone: "rose",
    icon: NotebookPen,
  },
  {
    to: "/dashboard/ranking",
    title: "Ranking",
    text: "Sua posição geral",
    tone: "amber",
    icon: Medal,
  },
];

const subscribeCompactShortcuts = (notify: () => void) => {
  const media = window.matchMedia(COMPACT_SHORTCUT_QUERY);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};
const isCompactShortcuts = () => window.matchMedia(COMPACT_SHORTCUT_QUERY).matches;

function StudyShortcuts({ userId, rankPosition, rankPoints }: {
  userId: string;
  rankPosition: number | null;
  rankPoints: number | null;
}) {
  const rankText = rankPosition != null && rankPosition > 0 && rankPoints != null
    ? `${rankPosition.toLocaleString("pt-BR")}º lugar · ${rankPoints.toLocaleString("pt-BR")} pts`
    : null;
  const key = `norte:atalho:${userId}`;
  const [favorite, setFavorite] = React.useState(() => {
    try {
      return localStorage.getItem(key) ?? "";
    } catch {
      return "";
    }
  });
  const compact = React.useSyncExternalStore(subscribeCompactShortcuts, isCompactShortcuts, () => false);
  const ordered = dashboardShortcuts(favorite, destinations.map(({ to }) => to), compact)
    .flatMap(({ path, webOnly }) => {
      const destination = destinations.find(({ to }) => to === path);
      return destination ? [{ ...destination, webOnly }] : [];
    });
  return (
    <nav className="ck-links ck-shortcuts pn-shortcuts" aria-label="Acesso rápido">
      {ordered.map(({ to, title, text, tone, icon: Icon, webOnly }) => {
        const pinned = favorite === to;
        return (
          <article key={to} className="ck-shortcut-card" data-tone={tone} data-web-extra={webOnly ? "true" : undefined}>
            <Link
              className="ck-shortcut-link"
              title={to === "/dashboard/ranking" ? (rankText ?? text) : text}
              aria-label={to === "/dashboard/ranking" && rankText ? `${title}: ${rankText}` : title}
              to={to}
              {...(to === "/dashboard/ranking"
                ? {
                    search: {
                      section: "general",
                      period: "all",
                      page: 1,
                      size: 20,
                      q: "",
                    } as never,
                  }
                : {})}
            >
              <Icon aria-hidden="true" size={18} className="ck-shortcut-icon keep-ink" />
              <span className="ck-shortcut-copy">
                <strong>{title}</strong>
                {to === "/dashboard/ranking" && rankText && (
                  <small className="ck-rank-meta" aria-label={rankText}>
                    <span>{rankPosition?.toLocaleString("pt-BR")}º</span>
                    <span>{rankPoints?.toLocaleString("pt-BR")} pts</span>
                  </small>
                )}
              </span>
            </Link>
            <button
              type="button"
              className="ck-shortcut-pin"
              aria-pressed={pinned}
              title={pinned ? "Desafixar" : "Fixar em primeiro"}
              aria-label={pinned ? `Desafixar ${title}` : `Fixar ${title} em primeiro`}
              onClick={() => {
                const next = pinned ? "" : to;
                setFavorite(next);
                try {
                  localStorage.setItem(key, next);
                } catch {
                  /* A escolha continua válida nesta tela. */
                }
              }}
            >
              <Pin aria-hidden="true" size={15} />
            </button>
          </article>
        );
      })}
    </nav>
  );
}

function DashboardIndex() {
  const { user, isLoading } = useAuthStatus();
  if (isLoading) return <DashboardSkeleton />;
  if (!user || user.id === "demo-user")
    return (
      <LockedState
        image="journey"
        title="Área do aluno"
        description="Entre na sua conta para acompanhar sua preparação e seus registros de estudo."
      />
    );
  return <StudentHome key={user.id} user={user} />;
}
function StudentHome({ user }: { user: UserProfile }) {
  const [now, setNow] = React.useState(platformDate);
  const [metric, setMetric] = React.useState<StudentMetric | null>(null);
  const [agendaOpen, setAgendaOpen] = React.useState(true);
  React.useEffect(() => {
    try {
      if (window.localStorage.getItem("norte:agenda-card") === "closed") setAgendaOpen(false);
    } catch {
      /* opcional */
    }
  }, []);
  const toggleAgenda = () =>
    setAgendaOpen((open) => {
      try {
        window.localStorage.setItem("norte:agenda-card", open ? "closed" : "open");
      } catch {
        /* opcional */
      }
      return !open;
    });

  const metricTrigger = React.useRef<HTMLElement | null>(null);
  const [metricDate, setMetricDate] = React.useState<string | null>(null);
  const openMetric = (value: StudentMetric, trigger: HTMLElement, date: string | null = null) => {
    setMetricDate(date);
    metricTrigger.current = trigger;
    setMetric(value);
  };
  const [selectedId, setSelectedId] = React.useState(() => {
    try {
      return localStorage.getItem(`norte:dashboard-plan:${user.id}`) ?? "";
    } catch {
      return "";
    }
  });
  const q = useStudentDashboard(user.id, selectedId || undefined);
  // Posição no ranking geral no atalho (quando o servidor responde); sem ela, o texto padrão.
  const rank = useQuery({
    queryKey: ["home-rank-summary", user.id],
    staleTime: 60_000,
    retry: 0,
    queryFn: async () => {
      const response = (await supabase
        .rpc("my_rank_summary", { _period: "all", _metric: "points" })
        .maybeSingle()) as unknown as {
        data: { rank_position: number | null; total_points: number } | null;
        error: unknown;
      };
      if (response.error) throw response.error;
      return response.data;
    },
  });
  const plan = q.plans.data?.find((p) => p.id === selectedId) ?? q.plans.data?.[0];
  React.useEffect(() => {
    if (q.plans.isSuccess && plan?.id !== selectedId) setSelectedId(plan?.id ?? "");
  }, [q.plans.isSuccess, plan?.id, selectedId]);
  React.useEffect(() => {
    const refresh = () => {
      if (!document.hidden) setNow(platformDate());
    };
    const timer = window.setInterval(refresh, 60_000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  const live = React.useSyncExternalStore(subscribeStudyClock, liveMinutes, () => 0);
  const today = acreDateKey(now);
  const day = new Date(`${today}T12:00:00Z`).getUTCDay();
  const stats = React.useMemo(
    () =>
      q.training.data
        ? summarizeTraining(
            q.training.data,
            q.reinforcement.isSuccess ? q.reinforcement.data : null,
            today,
          )
        : null,
    [q.training.data, q.reinforcement.data, q.reinforcement.isSuccess, today],
  );
  const time = React.useMemo(
    () => (q.activity.data ? summarizeStudyTime(q.activity.data, live, now) : null),
    [q.activity.data, live, now],
  );
  const answerTrend = React.useMemo(
    () => (q.training.data ? dailyAnswerSeries(q.training.data, today, 7) : null),
    [q.training.data, today],
  );
  // Um dia a mais que a semana, para comparar com o dia anterior.
  const answerWeek = React.useMemo(
    () => (q.training.data ? dailyAnswerSeries(q.training.data, today, 8) : null),
    [q.training.data, today],
  );
  const [evoRange, setEvoRange] = React.useState<EvoRange>("7d");
  const dayRange = evoRange === "today" || evoRange === "yesterday";
  const chartRange: ChartRange = dayRange ? "7d" : (evoRange as ChartRange);
  const [chartTab, setChartTab] = React.useState<"rhythm" | "answers" | "subjects">("rhythm");
  const evoAnswers = useFirstAnswers(q.training.data, today);
  // Meta diária real do cronograma (horas semanais ÷ dias de estudo); sem cronograma, sem meta.
  const goalSeconds =
    plan &&
    validDashboardConfig(plan.config) &&
    plan.config.days.length &&
    plan.config.weeklyHours > 0
      ? Math.round((plan.config.weeklyHours * 3600) / plan.config.days.length)
      : null;
  const weekStudy = React.useMemo(
    () => (q.activity.data ? dailyStudySeries(q.activity.data, live, today, 7) : null),
    [q.activity.data, live, today],
  );
  const heatDays = React.useMemo(
    () => (q.activity.data ? dailyStudySeries(q.activity.data, live, today, 84) : null),
    [q.activity.data, live, today],
  );
  const weeklyGoalSeconds =
    plan && validDashboardConfig(plan.config) && plan.config.weeklyHours > 0
      ? Math.round(plan.config.weeklyHours * 3600)
      : null;
  const rangeBuckets = React.useMemo(
    () => (q.activity.data ? studyBuckets(q.activity.data, live, today, chartRange) : null),
    [q.activity.data, live, today, chartRange],
  );
  const videoMetrics = useVideoWatchMetrics(user.id);
  const evoTabValues = React.useMemo(() => {
    const list = inRange(evoAnswers, evoRange, today);
    const ok = list.filter((a) => a.ok).length;
    const seconds = dayRange
      ? ((evoRange === "today" ? heatDays?.at(-1) : heatDays?.at(-2))?.seconds ?? 0)
      : (rangeBuckets ?? []).reduce((sum, b) => sum + b.seconds, 0);
    return {
      rhythm: seconds >= 60 ? shortDuration(seconds) : "0min",
      answers: list.length ? `${Math.round((ok / list.length) * 100)}%` : "—",
      subjects: String(new Set(list.map((a) => a.subject)).size),
    };
  }, [evoAnswers, evoRange, today, dayRange, heatDays, rangeBuckets]);
  const schedule = React.useMemo(
    () =>
      plan && plan.id === selectedId && validDashboardConfig(plan.config) && q.progress.isSuccess
        ? dashboardSchedule(plan.config, q.progress.data, day)
        : null,
    [plan, selectedId, q.progress.data, q.progress.isSuccess, day],
  );
  const adaptiveAgenda = React.useMemo(() => {
    if (!schedule || !stats) return null;
    const subjectStats = new Map(stats.subjects.map((s) => [canonicalDiscipline(s.subject), s]));
    const ranked = schedule.blocks
      .map((block) => ({ block, stat: subjectStats.get(canonicalDiscipline(block.nome)) }))
      .sort((a, b) => (a.stat?.accuracy ?? 101) - (b.stat?.accuracy ?? 101));
    const focus = ranked.find(
      (item) => item.stat && item.stat.total >= 3 && item.stat.accuracy < 70,
    );
    if (focus?.stat) {
      return {
        tone: "focus" as const,
        title: `Priorize ${focus.block.nome}`,
        text: `${focus.stat.accuracy}% de acerto em ${focus.stat.total} questões. Comece por este bloco e revise os erros ao final.`,
      };
    }
    const first = ranked[0];
    return first
      ? {
          tone: "next" as const,
          title: `Comece por ${first.block.nome}`,
          text: "Siga o bloco previsto e registre teoria e questões no painel do dia.",
        }
      : null;
  }, [schedule, stats]);
  const remainingSeconds =
    time && goalSeconds && !q.activity.isError ? Math.max(0, goalSeconds - time.today) : null;
  const pendingReview = q.training.isSuccess && q.reinforcement.isSuccess ? stats?.pending : null;
  const objective = q.objective.data;
  const cronogramaLocked = hasActiveEdital(objective);
  const examDate = objective?.examDate || undefined;
  const isPcAcre = Boolean(
    objective &&
    /acre|pc[-\s]?ac/i.test(`${objective.agency} ${objective.role} ${objective.examBoard}`),
  );
  const days = examDaysLeft(examDate ?? null);
  const examCountdown =
    days === null
      ? null
      : days > 0
        ? "Faltam " + days + " " + (days === 1 ? "dia" : "dias") + " para a prova"
        : days === 0
          ? "Sua prova é hoje. Boa preparação!"
          : "A prova ocorreu há " +
            Math.abs(days) +
            " " +
            (Math.abs(days) === 1 ? "dia." : "dias.");
  const firstName = user.full_name?.trim().split(/\s+/)[0] || "Estudante";
  const hour = acreHour(now),
    hello = hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite";
  const review = stats?.signals[0];
  // Última disciplina em que o aluno respondeu questões, independente de haver rodada em aberto.
  const lastSubject = React.useMemo(() => {
    if (!q.training.data?.length) return null;
    let latest: { subject: string; at: number } | null = null;
    for (const row of q.training.data) {
      const at = Date.parse(row.created_at);
      if (!Number.isFinite(at)) continue;
      if (!latest || at > latest.at) latest = { subject: canonicalSubject(row.subject) || row.subject, at };
    }
    return latest;
  }, [q.training.data]);
  const choosePlan = (id: string) => {
    setSelectedId(id);
    try {
      localStorage.setItem(`norte:dashboard-plan:${user.id}`, id);
    } catch {
      /* Optional navigation preference. */
    }
  };
  return (
    <div className="student-home student-hub student-desk student-overview sh2 dashboard-workspace desk-studio">
      <header className="nc-hero-editorial" aria-labelledby="student-home-title">
        {/* Só entra quando o objetivo já carregou: evita baixar a imagem genérica e trocá-la em seguida. */}
        {!q.objective.isPending && (
          <img
            className="nc-hero-editorial__art"
            src={
              isPcAcre
                ? "/media/hero/landing-pcac.webp"
                : "/media/hero/meu-concurso-seguranca-publica.webp"
            }
            alt=""
            aria-hidden="true"
            decoding="async"
            fetchPriority="high"
          />
        )}
        <div className="nc-hero-editorial__intro">
          <h1 id="student-home-title" className="nc-hero-editorial__title">
            {hello},{" "}
            {firstName.toLocaleUpperCase("pt-BR") === firstName
              ? firstName.slice(0, 1) + firstName.slice(1).toLocaleLowerCase("pt-BR")
              : firstName}
          </h1>
          <span className="nc-hero-editorial__date">
            <CalendarClock aria-hidden="true" />
            {new Intl.DateTimeFormat("pt-BR", {
              day: "2-digit",
              month: "long",
              timeZone: ACRE_TZ,
            }).format(now)}{" "}
            · Acre
          </span>
        </div>
        <section className="nc-hero-editorial__contest" aria-label="Concurso e prova">
          <div className="hx__contest">
            {isPcAcre ? (
              <img
                className="hx__crest"
                src="/media/brasao-acre-oficial.svg"
                alt=""
                aria-hidden="true"
                width={40}
                height={40}
                decoding="async"
              />
            ) : (
              <Trophy className="hx__crest hx__crest--icon" aria-hidden="true" />
            )}
            <div className="hx__who">
              <small>{objective ? "Concurso ativo" : "Meu objetivo"}</small>
              <h2>
                {objective?.agency ??
                  (q.objective.isPending
                    ? "Carregando…"
                    : q.objective.isError
                      ? "Concurso indisponível"
                      : "Qual é seu concurso?")}
              </h2>
              {objective && (
                <p title={[objective.role, objective.examBoard].filter(Boolean).join(" · ")}>{[objective.role, objective.examBoard].filter(Boolean).join(" · ")}</p>
              )}
            </div>
            {q.objective.isError ? (
              <button
                type="button"
                className="hx__swap"
                onClick={() => void q.objective.refetch()}
                disabled={q.objective.isFetching}
              >
                Tentar novamente
              </button>
            ) : (
              <Link to="/dashboard/my-contest" className="hx__swap">
                {objective ? "Trocar" : "Escolher"} <ArrowRight aria-hidden="true" />
              </Link>
            )}
          </div>
          {objective && (
            <div className="hx__exam">
              {examDate && days !== null && days > 0 ? (
                <HeroCountdown examDate={examDate} />
              ) : (
                <div className="hx-cd hx-cd--text">
                  <span className="hx-cd__label">Data da prova</span>
                  {examDate && days !== null ? (
                    <time className="hx-cd__date" dateTime={examDate}>
                      {formatExamDate(examDate)}
                    </time>
                  ) : (
                    <strong className="hx-cd__date">A definir</strong>
                  )}
                  {examCountdown && <p className="hx-cd__note">{examCountdown}</p>}
                </div>
              )}
            </div>
          )}
        </section>
      </header>
      <ResumeSessions userId={user.id} />
      {objective && isPcAcre && <InvestigatorCall />}

      {(plan || (time && goalSeconds)) && (
      <section className="study-today" aria-label="Plano de hoje">
        <article>
          <strong>
            {schedule?.blocks.length
              ? (adaptiveAgenda?.title ?? "Atividades de hoje")
              : plan
                ? "Seu cronograma"
                : "Treino de hoje"}
          </strong>
          {time && goalSeconds && remainingSeconds !== null ? (
            <label>
              {remainingSeconds === 0
                ? "Meta atingida"
                : remainingSeconds < 60
                  ? "Falta menos de 1 min"
                  : `Tempo restante: ${duration(remainingSeconds)}`}
              {" · "}
              {duration(time.today)} de {duration(goalSeconds)}
              <progress
                aria-label="Meta diária de estudo"
                value={Math.min(time.today, goalSeconds)}
                max={goalSeconds}
              />
            </label>
          ) : (
            <p>
              {plan
                ? "Veja as atividades previstas."
                : "Escolha uma disciplina para começar."}
            </p>
          )}
        </article>
        <nav aria-label="Ações de hoje">
          {pendingReview != null && pendingReview > 0 && (
            <Link
              className="study-review"
              to="/dashboard/question-trainer"
              search={{ mode: "reforco" }}
            >
              Revisar {number(pendingReview)} {pendingReview === 1 ? "erro" : "erros"}
            </Link>
          )}
          {plan ? (
            <Link to="/dashboard/cronograma" search={{ plano: plan.id, painel: "1" }}>
              {schedule?.blocks.length ? "Estudar agora" : "Abrir cronograma"}{" "}
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          ) : (
            <Link to="/dashboard/question-trainer">
              Treinar questões <ArrowRight aria-hidden="true" size={16} />
            </Link>
          )}
        </nav>
      </section>
      )}
      <StudyCockpit
        metrics={
          <>
              <Metric
                icon={BrainCircuit}
                label="Questões novas hoje"
                tone="violet"
                onOpen={(event) => openMetric("questions", event.currentTarget)}
                value={q.training.isError ? "Indisponível" : stats ? number(stats.today) : "…"}
                detail={
                  stats
                    ? `${number(stats.total)} ${stats.total === 1 ? "questão" : "questões"} no total`
                    : "Dados do treinador"
                }
                visual={answerTrend && <MiniColumns values={answerTrend.map((d) => d.total)} />}
              />
              <Metric
                icon={CheckCircle2}
                label="Taxa de acerto"
                tone="green"
                onOpen={(event) => openMetric("accuracy", event.currentTarget)}
                value={
                  q.training.isError
                    ? "Indisponível"
                    : stats
                      ? stats.accuracy === null
                        ? "—"
                        : `${stats.accuracy}%`
                      : "…"
                }
                detail={
                  stats?.total
                    ? `${number(stats.correct)} ${stats.correct === 1 ? "acerto" : "acertos"} · ${number(stats.wrong)} ${stats.wrong === 1 ? "erro" : "erros"}`
                    : "Comece pelas questões"
                }
                visual={stats?.accuracy != null && <MiniMeter value={stats.accuracy / 100} />}
              />
              <Metric
                icon={Clock}
                label="Estudo hoje"
                tone="blue"
                onOpen={(event) => openMetric("today", event.currentTarget)}
                value={q.activity.isError ? "Indisponível" : time ? duration(time.today) : "…"}
                detail={time ? `${duration(time.total)} no total` : "Somando suas sessões"}
                visual={time && goalSeconds ? <MiniMeter value={time.today / goalSeconds} /> : weekStudy && <MiniColumns values={weekStudy.map((d) => d.seconds)} />}
              />
              <Metric
                icon={TrendingUp}
                label="Estudo em 7 dias"
                tone="amber"
                onOpen={(event) => openMetric("week", event.currentTarget)}
                value={q.activity.isError ? "Indisponível" : time ? duration(time.week) : "…"}
                detail={
                  time
                    ? `${time.days.filter((d) => d.seconds > 0).length} de 7 dias com estudo`
                    : "Últimos 7 dias"
                }
                visual={weekStudy && <MiniDays days={weekStudy.map((d) => d.seconds > 0)} />}
              />
          </>
        }
        userId={user.id}
        days={heatDays}
        answers={answerWeek}
        goalSeconds={goalSeconds}
        subjects={stats?.subjects ?? null}
        subjectsFailed={q.training.isError}
        onOpenDay={(date, trigger) => openMetric("today", trigger, date)}
      />

      <div className="desk-actions pn-actions">
        <section className="desk-action-pane desk-action-pane--quick" aria-label="Atalhos de estudo">
      <SectionLabel step={2} title="Acesso rápido" />
      <QuestionCodeLookup variant="compact" />
      <StudyShortcuts userId={user.id} rankPosition={rank.data?.rank_position ?? null} rankPoints={rank.data?.total_points ?? null} />
        </section>

        <section className="desk-action-pane" aria-label="Retomar preparação">
      <SectionLabel step={3} title="Continuar de onde parou" />
      <nav className="study-resume-strip pn-resume" aria-label="Retomar estudos">
        {cronogramaLocked && !plan && isPcAcre ? (
          <Link to="/dashboard/plano-estudo-pcac" className="study-resume-strip__item" data-tone="gold">
            <CalendarClock aria-hidden="true" />
            <span><strong>Plano</strong><small>Atividades do dia</small></span>
            <ArrowRight aria-hidden="true" className="pn-go" />
          </Link>
        ) : (
          <Link
            to="/dashboard/cronograma"
            search={{ plano: plan?.id }}
            className="study-resume-strip__item"
            data-tone="gold"
          >
            <CalendarClock aria-hidden="true" />
            <span><strong>Agenda</strong><small>{plan ? plan.name : "Montar cronograma"}</small></span>
            <ArrowRight aria-hidden="true" className="pn-go" />
          </Link>
        )}
        <Link
          to="/dashboard/question-trainer"
          search={review ? { mode: "reforco", subject: review.subject } : { mode: "reforco" }}
          className="study-resume-strip__item"
          data-tone="rose"
        >
          <BrainCircuit aria-hidden="true" />
          <span><strong>Revisão</strong><small>{review ? review.subject : "Pontos fracos"}</small></span>
          <ArrowRight aria-hidden="true" className="pn-go" />
        </Link>
        {q.reading.data ? (
          <Link
            to="/dashboard/legal-course/$slug"
            params={{ slug: q.reading.data.slug }}
            search={{ art: q.reading.data.article }}
            className="study-resume-strip__item"
            data-tone="violet"
          >
            <BookOpen aria-hidden="true" />
            <span><strong>Leitura</strong><small>{q.reading.data.title}</small></span>
            <ArrowRight aria-hidden="true" className="pn-go" />
          </Link>
        ) : (
          <Link to="/dashboard/material" className="study-resume-strip__item" data-tone="violet">
            <BookOpen aria-hidden="true" />
            <span><strong>Leitura</strong><small>Materiais</small></span>
            <ArrowRight aria-hidden="true" className="pn-go" />
          </Link>
        )}
        {lastSubject && (
          <Link
            to="/dashboard/question-trainer"
            search={{ subject: lastSubject.subject }}
            className="study-resume-strip__item"
            data-tone="blue"
          >
            <BookMarked aria-hidden="true" />
            <span><strong>Última disciplina</strong><small>{lastSubject.subject}</small></span>
            <ArrowRight aria-hidden="true" className="pn-go" />
          </Link>
        )}
      </nav>
        </section>
      </div>
      {metric && (
        <React.Suspense fallback={<PanelLoading />}>
          <StudentMetricPanel
            metric={metric}
            userId={user.id}
            selectedDate={metricDate}
            training={q.training.data}
            activity={q.activity.data}
            live={live}
            now={now}
            loading={
              metric === "questions" || metric === "accuracy"
                ? q.training.isPending
                : q.activity.isPending
            }
            error={
              metric === "questions" || metric === "accuracy"
                ? q.training.isError
                : q.activity.isError
            }
            onRetry={() => {
              void (metric === "questions" || metric === "accuracy"
                ? q.training.refetch()
                : q.activity.refetch());
            }}
            onClose={() => setMetric(null)}
            returnFocus={metricTrigger.current}
          />
        </React.Suspense>
      )}

      {cronogramaLocked && !plan ? null : (
      <div className="study-resume dashboard-resume-grid" role="region" aria-label="Agenda e prioridades">
          <section
            className="sh2-card !min-h-0 !h-auto"
            data-tone="gold"
            aria-labelledby="dashboard-schedule-title"
          >
            <SectionTitle
              icon={CalendarClock}
              title="Agenda"
              id="dashboard-schedule-title"
              aside={
                <span className="sh2-review-aside">
                  {plan && (q.plans.data?.length ?? 0) > 1 ? (
                    <select
                      className="sh2-select"
                      aria-label="Cronograma exibido"
                      value={plan.id}
                      onChange={(e) => choosePlan(e.target.value)}
                    >
                      {q.plans.data!.map((p) => (
                        <option value={p.id} key={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  ) : plan ? (
                    <span className="sh2-tag">{plan.name}</span>
                  ) : null}
                  <button
                    type="button"
                    className="sh2-collapse"
                    onClick={toggleAgenda}
                    aria-label={agendaOpen ? "Recolher agenda" : "Expandir agenda"}
                    aria-expanded={agendaOpen}
                    aria-controls="dashboard-agenda-body"
                  >
                    <ChevronDown size={18} aria-hidden="true" />
                  </button>
                </span>
              }
            />
            <div className="sh2-card__body" id="dashboard-agenda-body" hidden={!agendaOpen}>
              {q.plans.isPending ? (
                <PanelLoading />
              ) : q.plans.isError ? (
                <QueryError
                  text="Não foi possível carregar seus cronogramas."
                  retry={() => q.plans.refetch()}
                />
              ) : !plan ? (
                <Link to="/dashboard/cronograma" className="sh2-link">
                  Montar meu cronograma <ArrowRight aria-hidden="true" />
                </Link>
              ) : !validDashboardConfig(plan.config) ? (
                <EmptyPanel
                  title="Este plano precisa de ajustes"
                  text="Abra o cronograma para conferir disciplinas, dias e horários."
                >
                  <Link to="/dashboard/cronograma" search={{ plano: plan.id }} className="sh2-link">
                    Conferir cronograma <ArrowRight aria-hidden="true" />
                  </Link>
                </EmptyPanel>
              ) : q.progress.isError ? (
                <QueryError
                  text="Não conseguimos consultar o progresso deste cronograma."
                  retry={() => q.progress.refetch()}
                />
              ) : !schedule ? (
                <PanelLoading />
              ) : (
                <>
                  <div className="sh2-progress">
                    <span>
                      {new Intl.DateTimeFormat("pt-BR", {
                        weekday: "long",
                        timeZone: ACRE_TZ,
                      }).format(now)}
                    </span>
                    <strong>
                      {schedule.completed} de {schedule.total} conteúdos
                    </strong>
                    <progress
                      value={schedule.completed}
                      max={Math.max(1, schedule.total)}
                      aria-label="Conteúdos com teoria e questões concluídos"
                    />
                  </div>
                  {days !== null && days <= 14 && (
                    <p className="sh2-note sh2-note--alert" role="alert">
                      <Clock aria-hidden="true" />
                      {days < 0
                        ? "A data da prova já passou. Atualize seu objetivo."
                        : days === 0
                          ? "A prova é hoje. Faça uma revisão leve e preserve seu ritmo."
                          : `Faltam ${days} ${days === 1 ? "dia" : "dias"} para a prova. Priorize os blocos sinalizados.`}
                    </p>
                  )}
                  {adaptiveAgenda && (
                    <div className="sh2-next" data-kind={adaptiveAgenda.tone}>
                      <Target aria-hidden="true" />
                      <div>
                        <strong>{adaptiveAgenda.title}</strong>
                        <small>{adaptiveAgenda.text}</small>
                      </div>
                    </div>
                  )}
                  {schedule.blocks.length ? (
                    <ol className="sh2-blocks">
                      {schedule.blocks.slice(0, 4).map((block, i) => (
                        <li key={`${block.discId}:${i}`}>
                          <time>
                            {block.start}
                            <small>{block.end}</small>
                          </time>
                          <div>
                            <strong>{block.nome}</strong>
                            <small>
                              {block.topic ? `${block.topic} · ` : ""}
                              {block.minutes} min
                            </small>
                          </div>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <p className="sh2-note">
                      Hoje não há bloco previsto. Próximo dia de estudo:{" "}
                      {schedule.nextStudyDay === null
                        ? "definido no cronograma"
                        : [
                            "domingo",
                            "segunda-feira",
                            "terça-feira",
                            "quarta-feira",
                            "quinta-feira",
                            "sexta-feira",
                            "sábado",
                          ][schedule.nextStudyDay]}
                      .
                    </p>
                  )}
                  {schedule.blocks.length > 4 && (
                    <p className="sh2-note">
                      Mais {schedule.blocks.length - 4} blocos no cronograma.
                    </p>
                  )}
                  {schedule.next && (
                    <p className="sh2-note">
                      Próximo assunto: <strong>{schedule.next.t.t}</strong> · {schedule.next.d.nome}
                    </p>
                  )}
                </>
              )}
            </div>
            <footer className="sh2-card__foot" hidden={!agendaOpen}>
              {plan && (
                <Link
                  to="/dashboard/cronograma"
                  search={{ plano: plan.id, painel: "1" }}
                  className="sh2-cta"
                >
                  {schedule?.blocks.length ? "Abrir atividades do dia" : "Abrir cronograma"}
                  <ArrowRight aria-hidden="true" />
                </Link>
              )}
              {!cronogramaLocked && (
                <Link to="/dashboard/study-coach" className="sh2-link">
                  {q.strategy.data ? "Rever estratégia" : "Ajustar rotina"}
                </Link>
              )}
            </footer>
          </section>
      </div>
      )}

      <DetailsDeck>
        <DashboardDetails compact title="Evolução dos estudos" icon={TrendingUp} tone="gold" hint="Ritmo, acertos e disciplinas">
          <div className="evo-controls">
            <div className="evo-seg" role="group" aria-label="Período da evolução">
              {EVO_RANGES.map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={evoRange === value}
                  onClick={() => setEvoRange(value)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="evo-tabs" role="tablist" aria-label="O que ver na evolução">
              {(
                [
                  ["rhythm", "Ritmo", Clock, evoTabValues.rhythm],
                  ["answers", "Acertos", CheckCircle2, evoTabValues.answers],
                  ["subjects", "Disciplinas", BookOpen, evoTabValues.subjects],
                ] as const
              ).map(([value, label, Icon, metric]) => (
                <button
                  key={value}
                  type="button"
                  role="tab"
                  aria-selected={chartTab === value}
                  onClick={() => setChartTab(value)}
                >
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                  <b>{metric}</b>
                </button>
              ))}
            </div>
          </div>
          <div className="sh2-pair sh2-pair--single">
            <section
              className="sh2-card sh2-card--wide sh2-card--chart"
              data-tone={chartTab === "rhythm" ? "gold" : chartTab === "answers" ? "green" : "violet"}
              aria-labelledby="dashboard-evo-title"
            >
              <SectionTitle
                icon={chartTab === "rhythm" ? TrendingUp : chartTab === "answers" ? CheckCircle2 : BookOpen}
                title={
                  chartTab === "rhythm"
                    ? dayRange
                      ? `Seu estudo ${evoRange === "today" ? "hoje" : "ontem"}`
                      : "Seu ritmo de estudo"
                    : chartTab === "answers"
                      ? "Acertos e erros"
                      : "Aproveitamento por disciplina"
                }
                id="dashboard-evo-title"
                onOpen={(event: React.MouseEvent<HTMLButtonElement>) =>
                  openMetric(chartTab === "rhythm" ? "week" : "accuracy", event.currentTarget)
                }
              />
              <div className="sh2-card__body">
                {chartTab === "rhythm" ? (
                  q.activity.isError ? (
                    <QueryError
                      text="Não foi possível consultar o tempo de estudo."
                      retry={() => q.activity.refetch()}
                    />
                  ) : !rangeBuckets || !heatDays ? (
                    <PanelLoading />
                  ) : dayRange ? (
                    <DayFocus
                      day={evoRange === "today" ? today : (heatDays.at(-2)?.date ?? today)}
                      label={evoRange === "today" ? "Hoje" : "Ontem"}
                      seconds={(evoRange === "today" ? heatDays.at(-1) : heatDays.at(-2))?.seconds ?? 0}
                      compareSeconds={(evoRange === "today" ? heatDays.at(-2) : heatDays.at(-3))?.seconds ?? 0}
                      compareLabel={evoRange === "today" ? "ontem" : "anteontem"}
                      weekAvgSeconds={
                        (evoRange === "today" ? heatDays.slice(-7) : heatDays.slice(-8, -1)).reduce(
                          (sum, d) => sum + d.seconds,
                          0,
                        ) / 7
                      }
                      goalSeconds={goalSeconds}
                      answers={evoAnswers}
                      onOpenDay={(key, trigger) => openMetric("today", trigger, key)}
                    />
                  ) : (
                    <div className="dashboard-rhythm-grid">
                      <WeeklyRhythmChart
                        buckets={rangeBuckets}
                        goalSeconds={chartRange === "12m" ? null : goalSeconds}
                        unit={chartRange === "12m" ? "mês" : "dia"}
                        formatDuration={shortDuration}
                        fill
                        onSelect={(key, trigger) =>
                          chartRange === "12m"
                            ? openMetric("week", trigger)
                            : openMetric("today", trigger, key)
                        }
                        onOpenHistory={(trigger) => openMetric("week", trigger)}
                      />
                      {heatDays ? (
                        <RhythmInsights
                          days={heatDays}
                          today={today}
                          weeklyGoalSeconds={weeklyGoalSeconds}
                          dailyGoalSeconds={goalSeconds}
                          onOpenDay={(key, trigger) => openMetric("today", trigger, key)}
                          onOpenWeek={(trigger) => openMetric("week", trigger)}
                        />
                      ) : null}
                    </div>
                  )
                ) : q.training.isError ? (
                  <QueryError
                    text="Não conseguimos consultar suas respostas."
                    retry={() => q.training.refetch()}
                  />
                ) : !q.training.data ? (
                  <PanelLoading />
                ) : chartTab === "answers" ? (
                  <EvoAnswers answers={evoAnswers} range={evoRange} today={today} />
                ) : (
                  <EvoSubjects answers={evoAnswers} range={evoRange} today={today} />
                )}
              </div>
            </section>
          </div>

        </DashboardDetails>
        <DashboardDetails title="Videoaulas" icon={Film} tone="blue" hint="Tempo assistido e histórico">
          {videoMetrics.isError ? (
            <QueryError
              text="Não conseguimos consultar os vídeos assistidos."
              retry={() => videoMetrics.refetch()}
            />
          ) : videoMetrics.isLoading ? (
            <PanelLoading />
          ) : (
            <EvoVideos
              userId={user.id}
              metrics={videoMetrics.data ?? null}
              today={today}
              scheduledDaysPerWeek={
                plan && validDashboardConfig(plan.config) ? plan.config.days.length : null
              }
            />
          )}
        </DashboardDetails>
        <DashboardDetails title="Desempenho" icon={Target} tone="violet" hint="Trajetória e comparativos">
          <PerfTabs
            journey={<AnswerJourney userId={user.id} />}
            board={(view) =>
              q.activity.isError ? (
                <QueryError text="Não foi possível montar o painel de desempenho." retry={() => q.activity.refetch()} />
              ) : !heatDays ? (
                <PanelLoading />
              ) : (
                <React.Suspense fallback={<PanelLoading />}>
                  <StudyPulseBoard
                    view={view}
                    days={heatDays}
                    rows={q.training.data}
                    today={today}
                    dailyGoalSeconds={goalSeconds}
                    weeklyGoalSeconds={weeklyGoalSeconds}
                    onOpenDay={(key, trigger) => openMetric("today", trigger, key)}
                  />
                </React.Suspense>
              )
            }
          />
        </DashboardDetails>
        <DashboardDetails title="Concursos e acervo" icon={BookOpen} tone="blue" hint="Questões e avisos de provas">
          <section className="sh2-resources" aria-labelledby="dashboard-resources-title">
            <h2 id="dashboard-resources-title" className="sr-only">Concursos e acervo</h2>
            <PlatformQuestionCounts compact />
            <Link to="/dashboard/question-bank" search={{ area: "policia-civil" }} className="flex items-center gap-2 rounded-lg border bg-card p-3 text-sm font-semibold hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
              <FileText className="h-4 w-4 text-primary" aria-hidden="true" /> Provas da Polícia Civil <ArrowRight className="ml-auto h-4 w-4" aria-hidden="true" />
            </Link>
            <ExamNotice />
          </section>
        </DashboardDetails>
      </DetailsDeck>
      <IndicatorsNote />
    </div>
  );
}

function IndicatorsNote() {
  const [open, setOpen] = React.useState(false);
  const bodyId = React.useId();

  return (
    <section className="pn-note" lang="pt-BR">
      <button
        type="button"
        className="pn-note__summary"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={() => setOpen((value) => !value)}
      >
        <span>Como calculamos os indicadores</span>
        <ChevronDown className="pn-note__chevron" size={14} aria-hidden="true" />
      </button>
      <div className="pn-note__body" id={bodyId} hidden={!open}>
        <dl className="pn-note__list">
          <div className="pn-note__item">
            <dt>Respostas e aproveitamento</dt>
            <dd>só a primeira resposta salva no treinador conta; reforços não pontuam de novo.</dd>
          </div>
          <div className="pn-note__item">
            <dt>Tempo ativo</dt>
            <dd>vem das sessões da plataforma; vale o maior valor entre o registro sincronizado e o relógio ao vivo, sem duplicar minutos.</dd>
          </div>
          <div className="pn-note__item">
            <dt>Dias</dt>
            <dd>seguem o horário do Acre.</dd>
          </div>
          <div className="pn-note__item">
            <dt>Cobertura do cronograma</dt>
            <dd>exige teoria e questões registradas no assunto; não indica aprovação nem domínio da disciplina.</dd>
          </div>
          <div className="pn-note__item">
            <dt>Erros pendentes</dt>
            <dd>erros sem acerto posterior no reforço, entre as questões disponíveis no acervo.</dd>
          </div>
        </dl>
        <Link to="/dashboard/performance" className="pn-note__link">Consultar desempenho detalhado</Link>
      </div>
    </section>
  );
}

const PERF_TABS = [
  ["journey", "Trajetória", Target],
  ["compare", "Hoje × ontem", CalendarDays],
  ["period", "Período", TrendingUp],
  ["weekday", "Dia da semana", Clock],
] as const;
type PerfTab = (typeof PERF_TABS)[number][0];

/** Desempenho em abas: um bloco por vez, sem uma coluna gigante. */
function PerfTabs({ journey, board }: { journey: React.ReactNode; board: (view: Exclude<PerfTab, "journey">) => React.ReactNode }) {
  const [tab, setTab] = React.useState<PerfTab>("journey");
  return (
    <div className="dpx-tabs">
      <div role="tablist" aria-label="Desempenho" className="dpx-tabs__list">
        {PERF_TABS.map(([value, label, Icon]) => (
          <button key={value} type="button" role="tab" aria-selected={tab === value} onClick={() => setTab(value)}>
            <Icon aria-hidden="true" /> {label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="dpx-tabs__panel">{tab === "journey" ? journey : board(tab)}</div>
    </div>
  );
}

const DetailsDeckContext = React.createContext<{ open: string | null; setOpen: (id: string | null) => void }>({ open: null, setOpen: () => {} });

/** Uma faixa de abas: o conteúdo da aba aberta ocupa a largura toda, logo abaixo. */
function DetailsDeck({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState<string | null>(null);
  const value = React.useMemo(() => ({ open, setOpen }), [open]);
  return (
    <DetailsDeckContext.Provider value={value}>
      <section aria-label="Detalhes da preparação" className="desk-details pn-deck" data-open={open ? "" : undefined}>{children}</section>
    </DetailsDeckContext.Provider>
  );
}

function DashboardDetails({
  title,
  icon: Icon,
  tone = "gold",
  hint,
  compact = false,
  children,
}: {
  title: string;
  icon: LucideIcon;
  tone?: "gold" | "green" | "blue" | "violet";
  hint?: string;
  compact?: boolean;
  children: React.ReactNode;
}) {
  // Só monta os gráficos e consultas na primeira abertura, preservando os filtros depois.
  const { open, setOpen } = React.useContext(DetailsDeckContext);
  const id = React.useId();
  const active = open === id;
  const [visited, setVisited] = React.useState(false);
  return (
    <>
      <button
        type="button"
        className="pn-deck__tab"
        data-tone={tone}
        aria-expanded={active}
        aria-controls={`${id}-panel`}
        onClick={() => {
          setVisited(true);
          setOpen(active ? null : id);
        }}
      >
        <Icon aria-hidden="true" />
        <span><b>{title}</b>{hint && <small>{hint}</small>}</span>
        <ChevronDown aria-hidden="true" className="pn-deck__state" />
      </button>
      <section
        id={`${id}-panel`}
        aria-label={title}
        className={`pn-deck__panel dpx-fold__body${compact ? " dpx-fold--evolution" : ""}`}
        hidden={!active}
      >
        {visited && children}
      </section>
    </>
  );
}

function SectionLabel({
  title,
  id,
  children,
}: {
  step?: number;
  title: string;
  text?: string;
  id?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="sh2-label sh2-label--compact">
      <h2 className="sh2-label__title" id={id}>
        {title}
      </h2>
      {children}
    </div>
  );
}

/** Sete dias em colunas; o último é hoje. */
function MiniColumns({ values }: { values: number[] }) {
  const peak = Math.max(1, ...values);
  return <span className="pn-mini pn-mini--cols" aria-hidden="true">{values.map((v, i) => <i key={i} data-on={v > 0 || undefined} style={{ height: `${Math.max(8, (100 * v) / peak)}%` }} />)}</span>;
}
function MiniMeter({ value }: { value: number }) {
  return <span className="pn-mini pn-mini--meter" aria-hidden="true"><i style={{ width: `${Math.min(100, Math.max(0, value * 100))}%` }} /></span>;
}
/** Um dia, uma marcação, como no cartão-resposta. */
function MiniDays({ days }: { days: boolean[] }) {
  return <span className="pn-mini pn-mini--days" aria-hidden="true">{days.map((on, i) => <i key={i} data-on={on || undefined} />)}</span>;
}

function Metric({
  icon: Icon,
  label,
  value,
  detail,
  onOpen,
  tone,
  visual,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  detail: string;
  onOpen: React.MouseEventHandler<HTMLButtonElement>;
  tone: "blue" | "green" | "amber" | "violet";
  visual?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      className="pn-metric"
      data-tone={tone}
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`${label}: ${value}. Ver detalhes`}
    >
      <small><Icon aria-hidden="true" size={16} />{label}</small>
      <strong>{value}</strong>
      {visual || null}
      <em>{detail}</em>
    </button>
  );
}
function SectionTitle({
  icon: Icon,
  title,
  id,
  aside,
  onOpen,
}: {
  icon: LucideIcon;
  title: string;
  id: string;
  aside?: React.ReactNode;
  onOpen?: React.MouseEventHandler<HTMLButtonElement>;
}) {
  return (
    <header className="sh2-card__head">
      <Icon aria-hidden="true" />
      <h2 id={id}>
        {onOpen ? (
          <button type="button" aria-haspopup="dialog" onClick={onOpen}>
            {title}
            <ArrowRight aria-hidden="true" />
          </button>
        ) : (
          title
        )}
      </h2>
      {aside}
    </header>
  );
}
function EmptyPanel({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="student-home__empty">
      <h3>{title}</h3>
      <p>{text}</p>
      {children}
    </div>
  );
}
function PanelLoading() {
  return (
    <div className="student-home__loading" role="status">
      <Loader2 aria-hidden="true" className="animate-spin" />
      Carregando seus registros…
    </div>
  );
}
function QueryError({ text, retry }: { text: string; retry: () => unknown }) {
  return (
    <div className="student-home__error" role="status">
      <p>{text}</p>
      <button type="button" onClick={() => void retry()}>
        <RefreshCw aria-hidden="true" />
        Tentar novamente
      </button>
    </div>
  );
}
function DashboardSkeleton() {
  return (
    <div className="space-y-5" role="status" aria-label="Carregando painel">
      <Skeleton className="h-40 rounded-2xl" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[0, 1, 2, 3].map((n) => (
          <Skeleton key={n} className="h-24 rounded-xl" />
        ))}
      </div>
      <Skeleton className="h-48 rounded-2xl" />
    </div>
  );
}
