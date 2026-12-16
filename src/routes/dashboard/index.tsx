import { AnswerJourney } from "@/components/dashboard/AnswerJourney";
import { RhythmFocus } from "@/components/dashboard/RhythmFocus";
import { HeroCountdown } from "@/components/dashboard/HeroCountdown";
import { examDaysLeft } from "@/lib/examClock";
import "@/styles/student-home-lean.css";
import { EditalCommandCenter } from "@/components/dashboard/EditalCommandCenter";
import { WeeklyRhythmChart } from "@/components/dashboard/WeeklyRhythmChart";
import "@/styles/student-desk.css";
import "@/styles/student-home-premium.css";
import "@/styles/student-home-navigation-refinement.css";
import "@/styles/student-dashboard-premium.css";
import "@/styles/student-overview-card-refinement.css";
import "@/styles/student-dashboard-professional-refinement.css";
import "@/styles/student-home-astrix.css";
import "@/styles/student-home-compact.css";
import "@/styles/student-home-polish.css";
import "@/styles/student-home-charts-premium.css";
import { type SparkPoint } from "@/components/dashboard/charts/Sparkline";
import { NvSparkline } from "@/components/dashboard/charts/NvChart";
import "@/styles/nextvita-theme.css";
import "@/styles/student-home-reveal.css";
import "@/styles/student-hero-v3.css";
import "@/styles/student-hero-tech.css";
import "@/styles/student-image-clarity.css";
import "@/styles/student-dash-refine.css";
import "@/styles/student-home-tight.css";
import "@/styles/student-mobile-fix.css";
import "@/styles/student-home-v3.css";
import "@/styles/rhythm-insights.css";
import "@/styles/mobile-polish.css";
import "@/styles/student-hero-editorial.css";
import "@/styles/student-home-mobile-compact.css";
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
  inRange,
  useFirstAnswers,
  type EvoRange,
} from "@/components/dashboard/EvolutionPanels";
import "@/styles/evolution-panels.css";
import "@/styles/student-desktop-workspace.css";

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
  BookOpen,
  BrainCircuit,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileText,
  Loader2,
  Medal,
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
    to: "/dashboard/inteligencia-idecan",
    title: "Provas IDECAN",
    text: "Disciplinas e assuntos",
    tone: "gold",
    icon: FileText,
  },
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
    to: "/dashboard/edital",
    title: "Edital",
    text: "Disciplinas e tópicos",
    tone: "gold",
    icon: FileText,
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
    title: "Videoaulas",
    text: "Aulas por disciplina",
    tone: "rose",
    icon: PlayCircle,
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

function StudyShortcuts({ userId, rankText }: { userId: string; rankText: string | null }) {
  const key = `norte:atalho:${userId}`;
  const [favorite, setFavorite] = React.useState(() => {
    try {
      return localStorage.getItem(key) ?? "";
    } catch {
      return "";
    }
  });
  const ordered = [...destinations].sort(
    (a, b) => Number(b.to === favorite) - Number(a.to === favorite),
  );
  return (
    <nav className="grid grid-cols-2 gap-2 lg:grid-cols-4" aria-label="Acesso rápido">
      {ordered.map(({ to, title, text, tone, icon: Icon }) => {
        const pinned = favorite === to;
        return (
          <article key={to} className="flex items-center rounded-lg border border-border bg-card hover:bg-muted" data-tone={tone}>
            <Link
              className="flex min-h-12 min-w-0 flex-1 items-center gap-2 py-2 pl-2 text-sm font-semibold leading-tight text-card-foreground wrap-anywhere sm:pl-3"
              title={to === "/dashboard/ranking" ? (rankText ?? text) : text}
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
              <Icon aria-hidden="true" size={17} className="text-(--tn) max-sm:hidden" />
              <strong className="min-w-0 font-semibold">
                {title}
                {to === "/dashboard/ranking" && rankText && (
                  <small className="block text-xs font-normal text-muted-foreground">{rankText}</small>
                )}
              </strong>
            </Link>
            <button
              type="button"
              className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-lg text-muted-foreground hover:text-foreground aria-pressed:text-primary aria-pressed:[&>svg]:fill-current"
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
  const rankText = rank.data?.rank_position
    ? `${rank.data.rank_position}º lugar · ${rank.data.total_points} pts`
    : null;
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
  // Semana acumulada dia a dia, para mostrar a construção do total semanal.
  const weekRunning = weekStudy
    ? weekStudy.reduce<SparkPoint[]>((acc, d) => {
        acc.push({ date: d.date, value: (acc.at(-1)?.value ?? 0) + d.seconds });
        return acc;
      }, [])
    : null;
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
  const choosePlan = (id: string) => {
    setSelectedId(id);
    try {
      localStorage.setItem(`norte:dashboard-plan:${user.id}`, id);
    } catch {
      /* Optional navigation preference. */
    }
  };
  return (
    <div className="student-home student-hub student-desk student-overview sh2 dashboard-workspace">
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
                <p>{[objective.role, objective.examBoard].filter(Boolean).join(" · ")}</p>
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
          {objective && isPcAcre && (
            <Link
              to="/dashboard/inteligencia-idecan"
              hash="mapeamento-policial"
              className="group mx-2 mb-2 flex min-h-11 min-w-0 items-center gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-2 text-foreground transition-colors hover:border-amber-500 hover:bg-amber-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
              aria-label="Estude pelo edital: abrir Inteligência IDECAN e mapa das provas policiais"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-300">
                <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
                  <path d="M5 4h15l5 5v7M20 4v5h5M5 4v24h10M9 10h6M9 15h5M9 20h4M9 24h4"/>
                  <circle cx="23" cy="22" r="7"/><circle cx="23" cy="22" r="3.5"/><path d="M23 13v4M23 27v4M14 22h4M28 22h4"/>
                  <circle cx="23" cy="22" r="1.2" fill="#22c55e" stroke="none"/>
                </svg>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold leading-tight">Estude pelo edital</span>
                <span className="block text-[11px] leading-tight text-muted-foreground">Inteligência IDECAN · Questões mapeadas</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-amber-600 transition-transform group-hover:translate-x-0.5 dark:text-amber-300" aria-hidden="true" />
            </Link>
          )}
        </section>
      </header>

      <section className="study-today" aria-label="Plano de hoje">
        <article>
          <strong>
            {schedule?.blocks.length
              ? (adaptiveAgenda?.title ?? "Atividades de hoje")
              : plan
                ? "Seu cronograma"
                : "Treino de hoje"}
          </strong>
          {time && goalSeconds ? (
            <label>
              {duration(time.today)} de {duration(goalSeconds)} ·{" "}
              {time.today >= goalSeconds ? "Meta atingida" : "Meta diária"}
              <progress value={Math.min(time.today, goalSeconds)} max={goalSeconds} />
            </label>
          ) : (
            <p>
              {plan
                ? "Veja as atividades previstas."
                : "Escolha uma disciplina para começar."}
            </p>
          )}
        </article>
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
      </section>
      <SectionLabel step={1} title="Seu progresso">
        <Link to="/dashboard/performance" className="study-report">
          Ver relatório <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </SectionLabel>
      <section className="grid grid-cols-2 gap-2 lg:grid-cols-4" aria-label="Seu progresso">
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
          trend={answerTrend?.map((d) => ({ date: d.date, value: d.total }))}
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
          trend={answerTrend?.map((d) => ({ date: d.date, value: d.accuracy }))}
        />
        <Metric
          icon={Clock}
          label="Estudo hoje"
          tone="blue"
          onOpen={(event) => openMetric("today", event.currentTarget)}
          value={q.activity.isError ? "Indisponível" : time ? duration(time.today) : "…"}
          detail={time ? `${duration(time.total)} no total` : "Somando suas sessões"}
          trend={weekStudy?.map((d) => ({ date: d.date, value: d.seconds }))}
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
          trend={weekRunning ?? undefined}
        />
      </section>

      <SectionLabel step={2} title="Acesso rápido">
        <QuestionCodeLookup variant="compact" />
      </SectionLabel>
      <StudyShortcuts userId={user.id} rankText={rankText} />

      {metric && (
        <React.Suspense fallback={<PanelLoading />}>
          <StudentMetricPanel
            metric={metric}
            userId={user.id}
            selectedDate={metricDate}
            userName={user.full_name?.trim() || "Estudante"}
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

      <nav className="study-resume-strip" aria-label="Retomar estudos">
        {cronogramaLocked && !plan && isPcAcre ? (
          <Link to="/dashboard/plano-estudo-pcac" className="study-resume-strip__item" data-tone="gold">
            <CalendarClock aria-hidden="true" />
            <span><strong>Plano</strong><small>Atividades do dia</small></span>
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
          </Link>
        ) : (
          <Link to="/dashboard/material" className="study-resume-strip__item" data-tone="violet">
            <BookOpen aria-hidden="true" />
            <span><strong>Leitura</strong><small>Materiais</small></span>
          </Link>
        )}
      </nav>
      <SectionLabel step={3} title="Retomar estudos" />
      <div className="study-resume dashboard-resume-grid" role="region" aria-label="Agenda e prioridades">
        {cronogramaLocked && !plan ? (
          isPcAcre ? (
            <Link
              to="/dashboard/plano-estudo-pcac"
              className="rounded-xl border border-border bg-card p-4 text-sm"
            >
              <strong className="block">Planejamento</strong>
              <span className="mt-1 block text-muted-foreground">Consultar atividades do dia</span>
              <span className="mt-2 block font-semibold text-primary">Abrir plano →</span>
            </Link>
          ) : null
        ) : (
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
        )}

        <section
          className="study-review min-w-0 rounded-xl border border-border bg-card p-4"
          aria-label="Prioridades de revisão"
        >
          <div className="flex items-center gap-2 text-sm font-semibold">
            <BrainCircuit className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" /> Revisão
            prioritária
          </div>
          {q.training.isError ? (
            <button
              type="button"
              className="mt-2 text-xs text-primary"
              onClick={() => void q.training.refetch()}
            >
              Tentar carregar novamente
            </button>
          ) : !stats ? (
            <p className="mt-2 text-xs text-muted-foreground">Carregando revisão…</p>
          ) : review ? (
            <Link
              to="/dashboard/question-trainer"
              search={{ mode: "reforco", subject: review.subject }}
              className="mt-2 flex min-w-0 items-center gap-2 text-sm"
            >
              <span className="min-w-0 flex-1">
                <strong className="block whitespace-normal break-words">{review.subject}</strong>
                <small className="block text-muted-foreground">
                  {review.correct} de {review.total} acertos
                </small>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            </Link>
          ) : (
            <p className="mt-2 text-xs text-muted-foreground">Nenhuma prioridade identificada.</p>
          )}
          <Link
            to="/dashboard/question-trainer"
            search={{ mode: "reforco" }}
            className="mt-2 inline-flex text-xs font-semibold text-primary"
          >
            Ver todas as revisões →
          </Link>
        </section>

        <div className="dashboard-resume-stack flex flex-col gap-2">
          {(q.reading.isPending || q.reading.isError || q.reading.data) && (
            <section
              className="sh2-card !min-h-0 !h-auto"
              data-tone="violet"
              aria-labelledby="dashboard-reading-title"
            >
              <SectionTitle icon={BookOpen} title="Retomar leitura" id="dashboard-reading-title" />
              <div className="sh2-card__body">
                {q.reading.isPending ? (
                  <PanelLoading />
                ) : q.reading.isError ? (
                  <QueryError
                    text="Não conseguimos recuperar sua última leitura."
                    retry={() => q.reading.refetch()}
                  />
                ) : (
                  q.reading.data && (
                    <Link
                      to="/dashboard/legal-course/$slug"
                      params={{ slug: q.reading.data.slug }}
                      search={{ art: q.reading.data.article }}
                      className="sh2-row-link"
                    >
                      <div>
                        <strong>{q.reading.data.title}</strong>
                        <small>{q.reading.data.label}</small>
                      </div>
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  )
                )}
              </div>
            </section>
          )}
          <ResumeSessions userId={user.id} compact className="student-desk__sessions" />
        </div>
      </div>

      <section aria-label="Detalhes da preparação" className="divide-y divide-border rounded-xl border border-border bg-card text-card-foreground">
        <DashboardDetails title="Evolução dos estudos" icon={TrendingUp}>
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
                onOpen={(event) =>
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
                      <div className="dashboard-rhythm-focus">
                      {heatDays ? (
                        <RhythmFocus
                          days={heatDays}
                          today={today}
                          weeklyGoalSeconds={weeklyGoalSeconds}
                          dailyGoalSeconds={goalSeconds}
                        />
                      ) : null}
                      <Link
                        to="/dashboard/question-trainer"
                        className="dashboard-rhythm-cta"
                        aria-label="Treinar questões agora"
                      >
                        <img
                          src="/media/hero/painel-ritmo-agentes.webp"
                          alt=""
                          loading="lazy"
                          decoding="async"
                        />
                        <span className="dashboard-rhythm-cta__txt">
                          <small>Próximo passo</small>
                          <strong>Transforme ritmo em acertos</strong>
                          <em>Treinar agora →</em>
                        </span>
                      </Link>
                      </div>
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
        <DashboardDetails title="Desempenho e histórico de respostas" icon={Target}>
          <AnswerJourney userId={user.id} />
          {q.activity.isError ? (
            <QueryError
              text="Não foi possível montar o painel de desempenho."
              retry={() => q.activity.refetch()}
            />
          ) : !heatDays ? (
            <PanelLoading />
          ) : (
            <React.Suspense fallback={<PanelLoading />}>
              <StudyPulseBoard
                days={heatDays}
                rows={q.training.data}
                today={today}
                dailyGoalSeconds={goalSeconds}
                weeklyGoalSeconds={weeklyGoalSeconds}
                onOpenDay={(key, trigger) => openMetric("today", trigger, key)}
              />
            </React.Suspense>
          )}

        </DashboardDetails>
        <DashboardDetails title="Concursos e acervo" icon={BookOpen}>
          <section className="sh2-resources" aria-labelledby="dashboard-resources-title">
            <h2 id="dashboard-resources-title" className="sr-only">Concursos e acervo</h2>
            <EditalCommandCenter />
            <ExamNotice />
          </section>
        </DashboardDetails>
      </section>
      <details className="student-home__data-note">
        <summary>Como calculamos os indicadores</summary>
        <p>
          Respostas e aproveitamento vêm das primeiras respostas salvas no treinador. Reforços não
          pontuam novamente. Tempo ativo vem das sessões da plataforma; hoje usa o maior valor entre
          o registro sincronizado e o relógio ao vivo, sem duplicar minutos. Dias seguem o horário
          do Acre. A cobertura do cronograma exige teoria e questões registradas no assunto; não
          representa aprovação nem domínio da disciplina. Erros pendentes são erros sem acerto
          posterior registrado no reforço, considerando as questões disponíveis no acervo.
        </p>
        <Link to="/dashboard/performance">Consultar desempenho detalhado</Link>
      </details>
    </div>
  );
}

function DashboardDetails({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: LucideIcon;
  children: React.ReactNode;
}) {
  // Só monta os gráficos e consultas na primeira abertura, preservando os filtros depois.
  const [visited, setVisited] = React.useState(false);
  return (
    <details
      className="group/panel min-w-0"
      onToggle={(event) => {
        if (event.currentTarget.open) setVisited(true);
      }}
    >
      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 rounded-xl px-4 py-2 text-sm font-semibold hover:bg-muted [&::-webkit-details-marker]:hidden">
        <Icon size={17} className="text-primary" aria-hidden="true" />
        {title}
        <ChevronDown size={16} className="ml-auto text-muted-foreground group-open/panel:rotate-180" aria-hidden="true" />
      </summary>
      {visited && <section className="grid min-w-0 grid-cols-1 gap-3 p-2 sm:p-3">{children}</section>}
    </details>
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

function Metric({
  icon: Icon,
  label,
  value,
  detail,
  onOpen,
  tone,
  trend,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  detail: string;
  onOpen: React.MouseEventHandler<HTMLButtonElement>;
  tone: "blue" | "green" | "amber" | "violet";
  trend?: SparkPoint[] | undefined;
}) {
  return (
    <button
      type="button"
      className="grid min-w-0 cursor-pointer content-start gap-1 rounded-xl border border-border bg-card p-3 text-left text-card-foreground tabular-nums transition-colors hover:border-primary/50 focus-visible:border-primary"
      data-tone={tone}
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`${label}: ${value}. Ver detalhes`}
    >
      <small className="flex items-center gap-2 text-xs font-medium">
        <Icon aria-hidden="true" size={16} className="text-(--tn)" />
        {label}
      </small>
      <strong className="flex min-w-0 flex-wrap items-center justify-between gap-1 [&>.nv-spark]:w-14! max-sm:[&>.nv-spark]:hidden! text-xl font-bold tracking-tight wrap-anywhere sm:text-2xl">
        {value}
        {trend?.some((point) => point.value) && (
          <NvSparkline values={trend.map((p) => p.value ?? 0)} color="var(--tn)" height={20} />
        )}
      </strong>
      <em className="text-xs text-muted-foreground not-italic">{detail}</em>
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
