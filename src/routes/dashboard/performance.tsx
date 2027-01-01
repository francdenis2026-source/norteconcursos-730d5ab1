import { ArrowRight } from "lucide-react";
import { disciplinePracticeSearch } from "@/lib/practiceLink";
import { LearningJourney } from "@/components/dashboard/LearningJourney";
import { PlatformActivityHistory } from "@/components/dashboard/PlatformActivityHistory";
import { canonicalSubject } from "@/lib/subjects";
import React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  BookOpenCheck,
  Brain,
  Flame,
  Gauge,
  Lightbulb,
  ListChecks,
  Target,
  Trophy,
} from "lucide-react";
import { useAuthStatus } from "@/hooks/useDashboard";
import { ErrorAnalysis } from "@/components/dashboard/ErrorAnalysis";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LockedState } from "@/components/dashboard/PageHero";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { StudyTimeCard } from "@/components/dashboard/StudyTimeCard";
import { RecentAttempts } from "@/components/dashboard/RecentAttempts";
import { usePerformanceOverview, type SubjectAccuracy } from "@/hooks/usePerformanceOverview";
import { useSlidingTabIndicator } from "@/hooks/useSlidingTabIndicator";
import { MASTERED_ACCURACY_THRESHOLD, MIN_ITEMS_FOR_SIGNAL, WEAK_ACCURACY_THRESHOLD as WEAK_THRESHOLD } from "@/lib/weakPoints";
import { useStudyMaterialList, type StudyMaterialSummary } from "@/lib/studyMaterials";
import { rhythmInsights, type RhythmKind } from "@/lib/rhythmInsights";
import { PerformanceChartsGrid } from "@/components/dashboard/PerformanceCharts";
import { SkippedQuestionsPanel } from "@/components/dashboard/SkippedQuestionsPanel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HistoryContent } from "@/components/dashboard/HistoryContent";
import { StudyEvolutionContent } from "@/components/dashboard/StudyEvolutionContent";


type PerformanceTab = "visao" | "historico" | "evolucao" | "erros";

export const Route = createFileRoute("/dashboard/performance")({
  validateSearch: (search: Record<string, unknown>): { aba?: PerformanceTab | undefined; day?: string | undefined } => ({
    aba: search["aba"] === "historico" || search["aba"] === "evolucao" || search["aba"] === "erros" ? search["aba"] : undefined,
    day: typeof search["day"] === "string" && /^\d{4}-\d{2}-\d{2}$/.test(search["day"]) ? search["day"] : undefined,
  }),
  component: PerformancePage,
  head: () => ({ meta: [{ title: "Desempenho | Norte Concursos" }] }),
});

/** Desempenho: uma página com quatro abas (visão geral, histórico, evolução e análise de erros). */
function PerformancePage() {
  const { aba = "visao", day } = Route.useSearch();
  const navigate = Route.useNavigate();
  const tabsListRef = React.useRef<HTMLDivElement>(null);
  const indicatorStyle = useSlidingTabIndicator(tabsListRef, aba);
  return (
    <Tabs
      value={aba}
      onValueChange={(value) => void navigate({ search: { aba: value as PerformanceTab, day: undefined }, replace: true })}
      className="performance-hub"
    >
      <TabsList className="flex-wrap relative" ref={tabsListRef}>
        <span className="signature-tab-indicator" style={indicatorStyle} aria-hidden="true" />
        <TabsTrigger value="visao">Visão geral</TabsTrigger>
        <TabsTrigger value="historico">Histórico</TabsTrigger>
        <TabsTrigger value="evolucao">Evolução</TabsTrigger>
        <TabsTrigger value="erros">Análise de erros</TabsTrigger>
      </TabsList>
      <TabsContent value="visao"><PerformanceOverview /></TabsContent>
      <TabsContent value="historico"><HistoryContent day={day} /></TabsContent>
      <TabsContent value="evolucao"><StudyEvolutionContent /></TabsContent>
      <TabsContent value="erros"><ErrorAnalysisTab /></TabsContent>
    </Tabs>
  );
}

/** Aba "Análise de erros": só para quem está logado. */
function ErrorAnalysisTab() {
  const { user, isLoading } = useAuthStatus();
  if (isLoading) return null;
  if (!user) return <p className="py-6 text-sm">Entre na sua conta para ver a análise dos seus erros.</p>;
  return <ErrorAnalysis key={user.id} userId={user.id} />;
}

function PerformanceOverview() {
  const { user, isLoading } = useAuthStatus();
  const real = !!user && user.id !== "demo-user";
  const { data, loading, error, retry } = usePerformanceOverview(user?.id, real);
  const { data: libraryMaterials } = useStudyMaterialList(real);
  if (isLoading)
    return (
      <div role="status" aria-label="Carregando seu desempenho" className="nc-student-workspace performance-page space-y-6">
        <div className="grid gap-4 rounded-2xl border p-5 sm:grid-cols-[minmax(0,1fr)_240px]">
          <div className="space-y-3">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-72" />
            <Skeleton className="h-9 w-56" />
          </div>
          <Skeleton className="h-24 w-full rounded-xl" />
        </div>
        <Skeleton className="h-32 w-full rounded-2xl" />
        <div className="grid gap-4 sm:grid-cols-3">
          <Skeleton className="h-28 w-full rounded-2xl" />
          <Skeleton className="h-28 w-full rounded-2xl" />
          <Skeleton className="h-28 w-full rounded-2xl" />
        </div>
      </div>
    );
  if (!real || !user)
    return (
      <LockedState
        image="dashboard"
        title="Meu desempenho"
        description="Entre para acompanhar seus estudos, questões e simulados na plataforma."
      />
    );
  return (
    <div className="nc-student-workspace performance-page space-y-6">
      <section className="pfx-hero" aria-labelledby="pfx-title">
        <div className="pfx-hero__txt">
          <h1 id="pfx-title">Meu desempenho</h1>
          <p>Tempo de estudo, acertos, ritmo e pontos fracos, em um só lugar.</p>
          <Link className="pfx-hero__link" to="/dashboard/student-exams" search={{ career: undefined }}>
            Provas realizadas e diagnóstico <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <img src="/media/hero/painel-aluno-direcao-estudos.webp" alt="" loading="lazy" decoding="async" />
      </section>
      <StudyTimeCard key={user.id} userId={user.id} />
      <details className="performance-fold" open>
        <summary>Leitura guiada da sua evolução <span>abrir ou recolher</span></summary>
        <div className="performance-fold__content">
          <LearningJourney key={user.id} userId={user.id} overview={data} />
        </div>
      </details>
      {error ? (
        <div role="alert" className="rounded-2xl border p-5">
          <p>Não foi possível carregar os indicadores agora. Tente novamente.</p>
          <button
            type="button"
            className="mt-3 min-h-11 rounded-lg border px-4 font-semibold"
            onClick={retry}
          >
            Tentar novamente
          </button>
        </div>
      ) : (
        <PerformanceOverviewTab
          userId={user.id}
          overview={data}
          loading={loading}
          libraryMaterials={libraryMaterials ?? []}
        />
      )}
      {data && !error && (
        <details className="performance-fold">
          <summary>Histórico detalhado de atividades <span>abrir ou recolher</span></summary>
          <div className="performance-fold__content">
            <PlatformActivityHistory userId={user.id} responses={data.responses} attempts={data.attempts} />
          </div>
        </details>
      )}
    </div>
  );
}

const RHYTHM_STYLE: Record<RhythmKind, { label: string; cls: string }> = {
  strong: {
    label: "Ponto forte",
    cls: "bg-emerald-100 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200",
  },
  "strong-slow": {
    label: "Acerta, mas devagar",
    cls: "bg-sky-100 text-sky-900 dark:bg-sky-950/40 dark:text-sky-200",
  },
  neutral: { label: "No esperado", cls: "bg-muted text-foreground" },
  weak: {
    label: "Ponto fraco",
    cls: "bg-rose-100 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200",
  },
  "weak-fast": {
    label: "Erra com pressa",
    cls: "bg-amber-100 text-amber-950 dark:bg-amber-950/40 dark:text-amber-200",
  },
  "weak-slow": {
    label: "Lacuna de conteúdo",
    cls: "bg-rose-200 text-rose-950 dark:bg-rose-950/60 dark:text-rose-100",
  },
};
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** Pontos fortes e fracos por matéria, cruzando acerto com o tempo médio por questão (só a 1ª resposta de cada uma). */
function RhythmCard({
  subjects,
}: {
  subjects: import("@/hooks/usePerformanceOverview").SubjectAccuracy[];
}) {
  const { items, overallSeconds } = rhythmInsights(subjects);
  if (!items.length) return null;
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Seu ritmo por matéria</CardTitle>
        <CardDescription>
          Acerto e tempo médio por questão, comparados com a sua própria média (
          {mmss(overallSeconds)} por questão). Cada questão tem cronômetro próprio, que conta só o
          tempo em que você está com ela aberta e ativo.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        {items.map((i) => (
          <div key={i.subject} className="rounded-xl border p-3">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/dashboard/question-trainer"
                search={disciplinePracticeSearch(i.subject)}
                aria-label={`Treinar ${i.subject} pelo ritmo`}
                className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-primary"
              >
                {i.subject}
              </Link>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${RHYTHM_STYLE[i.kind].cls}`}
              >
                {RHYTHM_STYLE[i.kind].label}
              </span>
              <p className="ml-auto text-xs tabular-nums text-muted-foreground">
                {i.accuracy}% de acerto · {mmss(i.avgSeconds)} por questão · {i.total} questões
              </p>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{i.message}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function PerformanceOverviewTab({
  userId,
  overview,
  loading,
  libraryMaterials,
}: {
  userId: string;
  overview: import("@/hooks/usePerformanceOverview").PerformanceOverview | null;
  loading: boolean;
  libraryMaterials: StudyMaterialSummary[];
}) {
  if (!overview)
    return (
      <div role="status" aria-label="Reunindo tempo de estudo, questões, simulados e revisões" className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-3">
          <Skeleton className="h-28 w-full rounded-2xl" />
          <Skeleton className="h-28 w-full rounded-2xl" />
          <Skeleton className="h-28 w-full rounded-2xl" />
        </div>
        <Skeleton className="h-40 w-full rounded-2xl" />
      </div>
    );

  const { trainer, difficulty, simulators, errors, streak, rank, available } = overview;
  const weakSubjects = trainer.bySubject.filter(
    (s) => s.total >= MIN_ITEMS_FOR_SIGNAL && s.accuracy < WEAK_THRESHOLD,
  );
  const strongSubjects = trainer.bySubject.filter(
    (s) => s.total >= MIN_ITEMS_FOR_SIGNAL && s.accuracy >= MASTERED_ACCURACY_THRESHOLD,
  );
  const libraryByDiscipline = new Map<string, StudyMaterialSummary>();
  for (const item of libraryMaterials) {
    const key = canonicalSubject(item.discipline);
    if (!libraryByDiscipline.has(key)) libraryByDiscipline.set(key, item);
  }

  const suggestions = buildSuggestions({
    weakSubjects,
    errors,
    simulators,
    streak,
    libraryByDiscipline,
    available,
  });

  return (
    <div className="performance-overview space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <p>Atualização automática a cada 30 segundos enquanto esta página estiver visível.</p>
        <span>
          {loading
            ? "Atualizando…"
            : `Última consulta: ${new Date(overview.updatedAt).toLocaleTimeString("pt-BR", { timeZone: "America/Rio_Branco" })} (Acre)`}
        </span>
      </div>
      {!!overview.warnings.length && (
        <div
          role="status"
          className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 text-sm"
        >
          <p className="font-semibold">Alguns indicadores estão indisponíveis</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {overview.warnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
        </div>
      )}
      <h2 className="performance-overview__heading text-lg font-semibold">
        Visão geral do desempenho
      </h2>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          icon={ListChecks}
          label="Questões respondidas"
          value={available.training ? String(trainer.totalAnswered) : "—"}
          detail={
            !available.training
              ? "Consulta indisponível"
              : trainer.totalAnswered
                ? `${trainer.accuracy}% de aproveitamento`
                : "Comece no Treinador"
          }
          tone="navy"
          to="/dashboard/question-trainer"
        />
        <MetricCard
          icon={Brain}
          label="Simulados realizados"
          value={available.simulators ? String(simulators.count) : "—"}
          detail={
            !available.simulators
              ? "Consulta indisponível"
              : simulators.count
                ? `melhor resultado: ${simulators.bestAccuracy}%`
                : "Ainda nenhum simulado"
          }
          tone="amber"
          to="/dashboard/mock-exams"
        />
        <MetricCard
          icon={Flame}
          label="Sequência de estudo"
          value={available.streak ? `${streak.current} dia${streak.current === 1 ? "" : "s"}` : "—"}
          detail={
            available.streak
              ? `recorde: ${streak.longest} dia${streak.longest === 1 ? "" : "s"}`
              : "Consulta indisponível"
          }
          tone={streak.current > 0 ? "emerald" : "rose"}
          to="/dashboard"
        />
        <MetricCard
          icon={Trophy}
          label={rank ? rank.levelName : "Nível"}
          value={rank ? `${rank.totalPoints} pts` : "—"}
          detail={
            rank
              ? `${rank.stars} estrela${rank.stars === 1 ? "" : "s"}`
              : available.rank
                ? "Responda questões para pontuar"
                : "Consulta indisponível"
          }
          tone="navy"
          to="/dashboard/ranking"
        />
      </section>

      <PerformanceChartsGrid overview={overview} />

      <SkippedQuestionsPanel userId={userId} />

      <RecentAttempts />

      <Accordion
        type="single"
        collapsible
        defaultValue="forte-fraco"
        className="performance-detail-accordion"
      >
        <AccordionItem value="forte-fraco" className="performance-detail-accordion__item">
          <AccordionTrigger className="performance-detail-accordion__trigger">
            <span className="flex items-center gap-2">
              <Gauge className="h-4 w-4 text-primary" aria-hidden="true" />
              Pontos fortes e fracos
            </span>
          </AccordionTrigger>
          <AccordionContent className="performance-detail-accordion__content space-y-4">
            <p className="text-sm text-muted-foreground">
              Primeira resposta de cada questão, por disciplina. Repetições não aumentam sua
              amostra.
            </p>
            <div className="space-y-4">
              {!available.training ? (
                <p>As respostas não puderam ser consultadas nesta atualização.</p>
              ) : trainer.bySubject.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Responda questões no Treinador para ver seus pontos fortes e fracos aqui.
                </p>
              ) : (
                <>
                  {strongSubjects.length > 0 && (
                    <div>
                      <p className="mb-1.5 text-xs font-black uppercase tracking-wider text-emerald-700">
                        Pontos fortes
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {strongSubjects.map((s) => (
                          <Link
                            key={s.subject}
                            to="/dashboard/question-trainer"
                            search={disciplinePracticeSearch(s.subject)}
                            aria-label={`Treinar ${s.subject} pelo diagnóstico`}
                            className="inline-flex min-h-11 items-center underline underline-offset-4 hover:opacity-80"
                          >
                            <Badge
                              variant="outline"
                              className="border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300"
                            >
                              {s.subject} · {s.accuracy}%
                            </Badge>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                  {weakSubjects.length > 0 && (
                    <div>
                      <p className="mb-1.5 text-xs font-black uppercase tracking-wider text-rose-700">
                        Precisam de reforço
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {weakSubjects.map((s) => (
                          <Link
                            key={s.subject}
                            to="/dashboard/question-trainer"
                            search={disciplinePracticeSearch(s.subject)}
                            aria-label={`Treinar ${s.subject} pelo diagnóstico`}
                            className="inline-flex min-h-11 items-center underline underline-offset-4 hover:opacity-80"
                          >
                            <Badge
                              variant="outline"
                              className="border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-300"
                            >
                              {s.subject} · {s.accuracy}%
                            </Badge>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                  <SubjectTable subjects={trainer.bySubject} />
                </>
              )}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="ritmo" className="performance-detail-accordion__item">
          <AccordionTrigger className="performance-detail-accordion__trigger">
            <span className="flex items-center gap-2">Ritmo por matéria</span>
          </AccordionTrigger>
          <AccordionContent className="performance-detail-accordion__content">
            <RhythmCard subjects={trainer.bySubject} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="dificuldade" className="performance-detail-accordion__item">
          <AccordionTrigger className="performance-detail-accordion__trigger">
            <span className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-amber-500" aria-hidden="true" />
              Onde focar
            </span>
          </AccordionTrigger>
          <AccordionContent className="performance-detail-accordion__content space-y-4">
            <p className="text-sm text-muted-foreground">
              Cruzamos erros e tempo mediano para orientar o reforço. Sem análise por assunto,
              usamos a disciplina. O índice de atenção é uma heurística de estudo, não uma
              previsão de nota.
            </p>
            <div>
              {difficulty.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  {available.training
                    ? "Responda questões no Treinador para criar seu diagnóstico de dificuldade."
                    : "Diagnóstico indisponível nesta atualização."}
                </p>
              ) : (
                <div className="grid gap-2 sm:grid-cols-2">
                  {difficulty.slice(0, 6).map((item) => (
                    <div
                      key={`${item.subject}-${item.topic}`}
                      className="rounded-xl border bg-muted/20 p-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <Link
                            to="/dashboard/question-trainer"
                            search={disciplinePracticeSearch(item.subject)}
                            aria-label={`Treinar ${item.subject} pela análise de dificuldade`}
                            className="inline-flex min-h-11 items-center break-words text-sm font-bold underline underline-offset-4 hover:text-primary"
                            title={item.subject}
                          >
                            {item.subject}
                          </Link>
                          <p className="truncate text-xs text-muted-foreground" title={item.topic}>
                            {item.topic}
                          </p>
                        </div>
                        <Badge variant="outline" className="shrink-0 text-[11px]">
                          {item.answered < 5
                            ? "Amostra inicial"
                            : `${item.difficultyScore}/100 atenção`}
                        </Badge>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                        <span>
                          {item.accuracy}% de acertos · {item.answered}{" "}
                          {item.answered === 1 ? "questão" : "questões"}
                        </span>
                        <span className="tabular-nums">mediana {item.medianSeconds}s</span>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-amber-500"
                          style={{ width: `${Math.max(4, item.difficultyScore)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="sugestoes" className="performance-detail-accordion__item">
          <AccordionTrigger className="performance-detail-accordion__trigger">
            <span className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-amber-500" aria-hidden="true" />
              Sugestões
            </span>
          </AccordionTrigger>
          <AccordionContent className="performance-detail-accordion__content space-y-3">
            <p className="text-sm text-muted-foreground">
              Geradas a partir do seu desempenho real. Focam no que mais vai pesar na sua nota.
            </p>
            <div className="space-y-3">
              {suggestions.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Continue respondendo questões e fazendo simulados para receber sugestões
                  personalizadas.
                </p>
              ) : (
                suggestions.map((s, i) => (
                  <div key={i} className="flex items-start gap-3 rounded-xl border p-3 text-sm">
                    <s.icon className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <div className="min-w-0">
                      <p>{s.text}</p>
                      {s.link?.kind === "library" && (
                        <Link
                          to="/dashboard/library/$slug"
                          params={{ slug: s.link.slug }}
                          className="mt-1 inline-block text-xs font-bold text-primary hover:underline"
                        >
                          {s.link.label} →
                        </Link>
                      )}
                      {s.link?.kind === "errors" && (
                        <Link
                          to="/dashboard/errors"
                          className="mt-1 inline-block text-xs font-bold text-primary hover:underline"
                        >
                          {s.link.label} →
                        </Link>
                      )}
                      {s.link?.kind === "mock-exams" && (
                        <Link
                          to="/dashboard/mock-exams"
                          className="mt-1 inline-block text-xs font-bold text-primary hover:underline"
                        >
                          {s.link.label} →
                        </Link>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="erros" className="performance-detail-accordion__item">
          <AccordionTrigger className="performance-detail-accordion__trigger">
            <span className="flex items-center gap-2">
              <BookOpenCheck className="h-4 w-4 text-primary" aria-hidden="true" />
              Caderno de erros
            </span>
          </AccordionTrigger>
          <AccordionContent className="performance-detail-accordion__content space-y-3">
            <p className="text-sm text-muted-foreground">
              Erros da primeira resposta no histórico, por status de revisão. Sem classificação, o
              erro é pendente. O caderno exibe apenas questões ainda ativas.
            </p>
            <div className="space-y-3">
              {!available.reviews ? (
                <p>As revisões não puderam ser consultadas nesta atualização.</p>
              ) : errors.total === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Nenhum erro na primeira resposta encontrado no histórico consultado.
                </p>
              ) : (
                <div className="flex flex-wrap gap-3 text-sm">
                  <span className="flex items-center gap-1.5 rounded-full border border-rose-300 bg-rose-50 px-3 py-1 font-semibold text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-300">
                    {errors.pendente} pendentes
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 font-semibold text-amber-700 dark:border-amber-400/40 dark:bg-amber-400/10 dark:text-amber-300">
                    {errors.revisado} revisadas
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 font-semibold text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300">
                    {errors.dominado} dominadas
                  </span>
                </div>
              )}
              <Link
                to="/dashboard/errors"
                className="inline-block text-xs font-bold text-primary hover:underline"
              >
                Abrir o Caderno de erros →
              </Link>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

type SuggestionLink =
  | { kind: "library"; slug: string; label: string }
  | { kind: "errors"; label: string }
  | { kind: "mock-exams"; label: string };

interface Suggestion {
  icon: React.ComponentType<{ className?: string }>;
  text: string;
  link?: SuggestionLink | undefined;
}

function buildSuggestions({
  weakSubjects,
  errors,
  simulators,
  streak,
  libraryByDiscipline,
  available,
}: {
  weakSubjects: SubjectAccuracy[];
  errors: { pendente: number; total: number };
  simulators: { count: number };
  streak: { current: number };
  libraryByDiscipline: Map<string, StudyMaterialSummary>;
  available: import("@/hooks/usePerformanceOverview").PerformanceOverview["available"];
}): Suggestion[] {
  const suggestions: Suggestion[] = [];
  for (const subject of weakSubjects.slice(0, 3)) {
    const material = libraryByDiscipline.get(subject.subject);
    suggestions.push({
      icon: Target,
      text: `${subject.subject} está com ${subject.accuracy}% de acerto, abaixo do ideal. Revise a teoria e volte a praticar.`,
      link: material
        ? {
            kind: "library",
            slug: material.slug,
            label: `Estudar "${material.title}" na Biblioteca`,
          }
        : undefined,
    });
  }
  if (errors.pendente > 0)
    suggestions.push({
      icon: AlertTriangle,
      text: `Você tem ${errors.pendente} erro${errors.pendente === 1 ? "" : "s"} pendente${errors.pendente === 1 ? "" : "s"} de revisão no histórico. Abra o caderno para revisar as questões que continuam ativas.`,
      link: { kind: "errors", label: "Abrir o Caderno de erros" },
    });
  if (available.simulators && simulators.count === 0)
    suggestions.push({
      icon: Brain,
      text: "Não há simulado concluído registrado nesta consulta. Quando estiver preparado, use um simulado para avaliar ritmo e distribuição dos erros. O resultado da plataforma não prevê sua nota em um concurso.",
      link: { kind: "mock-exams", label: "Fazer um simulado" },
    });
  if (available.streak && streak.current === 0)
    suggestions.push({
      icon: Flame,
      text: "Sua sequência de estudo está zerada. Estudar um pouco todo dia rende mais do que maratonas espaçadas. Comece hoje.",
    });
  return suggestions;
}

const TONE_STYLES: Record<string, string> = {
  navy: "bg-ink text-white",
  emerald: "bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200",
  amber: "bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200",
  rose: "bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200",
};

function MetricCard({
  icon: Icon,
  label,
  value,
  detail,
  tone = "navy",
  to,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  detail?: string;
  tone?: keyof typeof TONE_STYLES;
  to?:
    "/dashboard/question-trainer" | "/dashboard/mock-exams" | "/dashboard" | "/dashboard/ranking";
}) {
  const card = (
    <Card className={cn("border-none shadow-sm performance-metric-card", TONE_STYLES[tone])}>
      <CardContent className="flex items-start gap-3 p-4">
        <Icon className="mt-0.5 h-5 w-5 shrink-0 opacity-80" />
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide opacity-90">{label}</p>
          <p className="truncate text-xl font-black tabular-nums">{value}</p>
          {detail && <p className="mt-0.5 truncate text-[11px] opacity-90">{detail}</p>}
        </div>
      </CardContent>
    </Card>
  );
  return to ? (
    <Link to={to} className="performance-metric-link">
      {card}
    </Link>
  ) : (
    card
  );
}

function SubjectTable({
  subjects,
}: {
  subjects: { subject: string; correct: number; total: number; accuracy: number }[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Detalhamento por matéria</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {subjects.map((s) => (
          <div
            key={s.subject}
            className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 text-xs"
          >
            <Link
              to="/dashboard/question-trainer"
              search={disciplinePracticeSearch(s.subject)}
              aria-label={`Treinar ${s.subject} pelo detalhamento`}
              className="col-span-2 inline-flex min-h-11 min-w-0 items-center break-words font-semibold underline underline-offset-4 hover:text-primary sm:col-span-1"
            >
              {s.subject}
            </Link>
            <div className="col-span-2 flex min-w-0 flex-wrap items-center gap-2 sm:col-span-1 sm:justify-end">
              <span className="tabular-nums text-muted-foreground">
                {s.correct}/{s.total} ({s.accuracy}%)
              </span>
              {s.total < MIN_ITEMS_FOR_SIGNAL && (
                <Badge variant="outline" className="text-[11px] text-muted-foreground">
                  amostra pequena
                </Badge>
              )}
            </div>
            <div className="col-span-2 h-2 min-w-0 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className={cn(
                  "h-full rounded-full",
                  s.accuracy < 50
                    ? "bg-rose-500"
                    : s.accuracy < 75
                      ? "bg-amber-500"
                      : "bg-emerald-500",
                )}
                style={{ width: `${s.accuracy}%` }}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
