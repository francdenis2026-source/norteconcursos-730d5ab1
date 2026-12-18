import "@/styles/pc-exam-library-compact.css";
import React from "react";
import { panoramaOrganization } from "@/lib/panoramaFilters";
import { groupExamPapers, examPaperTrainingSummary } from "@/lib/examPaperScope";
import { examPdfLinks, examPdfLabel } from "@/lib/examPdfLinks";
import { createFileRoute, Link } from "@tanstack/react-router";
import { QuestoesSubnav } from "@/components/dashboard/QuestoesSubnav";
import {
  AlertTriangle,
  ArrowRight,
  BookOpenCheck,
  Building2,
  FileCheck2,
  FileText,
  ExternalLink,
  Layers3,
  LibraryBig,
  Loader2,
  RefreshCw,
  Search,
} from "lucide-react";
import { PlatformQuestionCounts } from "@/components/dashboard/PlatformQuestionCounts";
import { usePlatformQuestionSummary } from "@/hooks/usePlatformQuestionSummary";
import { useQuestionCatalogMetadata } from "@/hooks/useQuestionCatalogMetadata";
import {
  availableQuestionBank,
  publishedQuestionBank,
  searchQuestionCatalog,
  questionBankExams,
  questionBankSearch,
  type BankSource,
  type BankCollection,
} from "@/lib/questionBank";
import { useAuthStatus } from "@/hooks/useDashboard";
import { PageHero, LockedState } from "@/components/dashboard/PageHero";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { catalogGroups } from "@/lib/questionCatalogSummary";
import { dedupeAuditedQuestions } from "@/lib/auditedQuestionEquivalence";
import { cn } from "@/lib/utils";
import {
  QuestionCatalogDetails,
  type CatalogDetail,
} from "@/components/questions/QuestionCatalogDetails";

/**
 * Acervo de questões: página só de consulta. Mostra o que existe na plataforma (por disciplina, banca, prova e origem)
 * e a qualidade do acervo. Resolver questões é no Treinador; aqui não há filtros de treino, para não duplicá-lo.
 */
export const Route = createFileRoute("/dashboard/question-bank")({
  validateSearch: (search: Record<string, unknown>): { area?: "policia-civil" } =>
    search["area"] === "policia-civil" ? { area: "policia-civil" } : {},
  component: QuestionBankPage,
  head: () => ({ meta: [{ title: "Acervo de questões | Norte Concurso" }] }),
});

type SourceKind = "official" | "curated" | "personal";
const SOURCE_LABELS: Record<SourceKind, string> = {
  official: "Provas oficiais",
  curated: "Questões autorais",
  personal: "Meu caderno",
};

function QuestionBankPage() {
  const { area } = Route.useSearch();
  return area === "policia-civil" ? <PoliceExamLibrary /> : <GeneralQuestionBank />;
}

function GeneralQuestionBank() {
  const { user, isLoading: authLoading } = useAuthStatus();
  const canLoad = !authLoading && !!user && user.id !== "demo-user";
  const { catalog, loading, error, reload } = useQuestionCatalogMetadata(user?.id, canLoad);
  const summary = usePlatformQuestionSummary(canLoad);
  const [collection, setCollection] = React.useState<BankCollection>("contests");
  const [search, setSearch] = React.useState("");
  const deferredSearch = React.useDeferredValue(search);
  const [source, setSource] = React.useState<BankSource>("all");
  const [detail, setDetail] = React.useState<CatalogDetail | null>(null);
  const detailTrigger = React.useRef<HTMLButtonElement | null>(null);
  const publicCatalog = React.useMemo(() => publishedQuestionBank(catalog), [catalog]);
  const openDetail = (view: CatalogDetail, trigger: HTMLButtonElement) => {
    detailTrigger.current = trigger;
    setDetail(view);
  };
  const [activeView, setActiveView] = React.useState<"subject" | "board" | "exams" | "year">("subject");
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(8);
  const items = React.useMemo(
    () => availableQuestionBank(catalog, collection),
    [catalog, collection],
  );
  const visible = React.useMemo(
    () =>
      dedupeAuditedQuestions(searchQuestionCatalog(
        items.filter((q) => source === "all" || q.source === source),
        deferredSearch,
      )),
    [items, source, deferredSearch],
  );
  const bySubject = React.useMemo(
    () =>
      catalogGroups(visible, "subject").map((g): [string, number] => [g.name, g.questions.length]),
    [visible],
  );
  const byBoard = React.useMemo(
    () =>
      catalogGroups(visible, "board").map((g): [string, number] => [g.name, g.questions.length]),
    [visible],
  );
  const byYear = React.useMemo(
    () =>
      countBy(
        visible.filter((q) => /^\d{4}$/.test(q.year)),
        (q) => q.year,
      ).sort((a, b) => Number(b[0]) - Number(a[0])),
    [visible],
  );
  const exams = React.useMemo(() => questionBankExams(visible), [visible]);
  const bySource = React.useMemo(() => countBy(items, (i) => i.source), [items]);

  if (authLoading) return <Loading />;
  if (!user || user.id === "demo-user") return <Login />;
  // Do not hide the entire catalog workspace while thousands of question rows load.
  // Filters accept input immediately and the selected criteria apply when data arrives.
  if (loading)
    return (
      <div className="question-workspace question-catalog space-y-5">
        <PageHero
          image="trainer"
          size="sm"
          kicker="Questões"
          icon={LibraryBig}
          title={<>Explorar <em>questões</em></>}
          description="Prepare seus filtros enquanto o acervo é carregado."
        />
        <Card className="question-catalog__filters">
          <CardContent className="space-y-4 p-4">
            <fieldset>
              <legend className="mb-2 text-sm font-semibold">Área de preparação</legend>
              <div className="flex flex-wrap gap-2">
                <Button variant={collection === "contests" ? "default" : "outline"} onClick={() => setCollection("contests")}>Concursos públicos</Button>
                <Button variant={collection === "enem" ? "default" : "outline"} onClick={() => setCollection("enem")}>ENEM</Button>
              </div>
            </fieldset>
            <Input
              aria-label="Buscar no acervo"
              placeholder="Buscar concurso, banca, disciplina, cargo ou ano…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <div className="flex flex-wrap gap-2" role="group" aria-label="Origem das questões">
              {(["all", "official", "curated", "personal"] as const).map((value) => (
                <Button key={value} size="sm" variant={source === value ? "default" : "outline"} onClick={() => setSource(value)}>
                  {value === "all" ? "Todas" : SOURCE_LABELS[value]}
                </Button>
              ))}
            </div>
            <p role="status" className="text-sm text-muted-foreground">Carregando resultados para os filtros selecionados…</p>
          </CardContent>
        </Card>
      </div>
    );
  if (error) return <ErrorState message={error} retry={reload} />;

  const total = visible.length;
  const activeRows = activeView === "subject" ? bySubject : activeView === "board" ? byBoard : activeView === "year" ? byYear : [];
  const resultCount = activeView === "exams" ? exams.length : activeRows.length;
  const pages = Math.max(1, Math.ceil(resultCount / pageSize));
  const currentPage = Math.min(page, pages);
  const first = (currentPage - 1) * pageSize;
  const visibleRows = activeRows.slice(first, first + pageSize);
  const visibleExams = exams.slice(first, first + pageSize);
  const changeView = (next: typeof activeView) => { setActiveView(next); setPage(1); };
  return (
    <div className="question-workspace question-catalog question-catalog--compact">
      <PageHero
        image="trainer"
        size="sm"
        kicker="Questões"
        icon={LibraryBig}
        title={
          <>
            Explorar <em>questões</em>
          </>
        }
        description="Encontre uma disciplina, banca ou prova e abra sua seleção no treinador."
        actions={
          <Button asChild className="hero-btn-primary gap-2">
            <Link
              to="/dashboard/question-trainer"
              search={questionBankSearch(collection, source, search, {})}
            >
              <BookOpenCheck className="h-4 w-4" /> Ir para o Treinador
            </Link>
          </Button>
        }
      />
      <PlatformQuestionCounts
        enabled={canLoad}
        onExplore={(e) => openDetail("platform", e.currentTarget)}
      />
      <QuestionCatalogDetails
        view={detail}
        onClose={() => setDetail(null)}
        restoreFocus={() => detailTrigger.current?.focus()}
        publicCatalog={publicCatalog}
        platformSummary={summary.data}
        reviewedCount={undefined}
        items={visible}
        collection={collection}
        source={source}
        query={search}
      />

      <QuestoesSubnav />
      <Button asChild variant="outline" className="w-full justify-between gap-2 sm:w-auto">
        <Link to="/dashboard/question-bank" search={{ area: "policia-civil" }}><FileCheck2 className="h-4 w-4" /> Provas da Polícia Civil <ArrowRight className="h-4 w-4" /></Link>
      </Button>
      <Card className="question-catalog__filters">
        <CardContent className="flex flex-wrap items-center gap-3 p-4">
          <fieldset className="w-full border-b pb-4">
            <legend className="mb-2 text-sm font-semibold">Área de preparação</legend>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["contests", "Concursos públicos"],
                  ["enem", "ENEM"],
                ] as const
              ).map(([value, label]) => (
                <Button
                  key={value}
                  variant={collection === value ? "default" : "outline"}
                  aria-pressed={collection === value}
                  onClick={() => {
                    if (value === collection) return;
                    setCollection(value);
                    setSource("all");
                    setSearch("");
                    setPage(1);
                  }}
                >
                  {label}
                </Button>
              ))}
            </div>
          </fieldset>
          <div className="relative min-w-0 w-full flex-1 sm:min-w-60">
            <Search
              className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground"
              aria-hidden
            />
            <Input
              className="pl-9"
              placeholder="Buscar concurso, banca, disciplina, cargo ou ano…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Buscar no acervo"
            />
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Origem das questões">
            {(
              [
                ["all", "Todas"],
                ["official", SOURCE_LABELS.official],
                ["curated", SOURCE_LABELS.curated],
                ["personal", SOURCE_LABELS.personal],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={source === id}
                onClick={() => setSource(id)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-sm font-semibold",
                  source === id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "hover:bg-muted",
                )}
              >
                {label}
                {id !== "all" && (
                  <span className="ml-1.5 text-xs opacity-80">
                    {bySource.find(([k]) => k === id)?.[1] ?? 0}
                  </span>
                )}
              </button>
            ))}
          </div>
          <p className="w-full text-sm text-muted-foreground" aria-live="polite">
            {total} registros na prévia dos filtros. A contagem final remove itens duplicados ou sem apoio no Treinador.
          </p>
        </CardContent>
      </Card>

      <div>
        <p className="question-catalog__scope">
          Sua seleção de estudo · {collection === "enem" ? "ENEM" : "Concursos públicos"}
          <span>Os números abaixo respeitam a área, a origem e a busca selecionadas.</span>
        </p>
        <div
          className="catalog-metrics catalog-metrics--selection"
          aria-label="Indicadores da seleção de estudo"
        >
          <Metric
            icon={BookOpenCheck}
            value={visible.length}
            label="Questões da seleção"
            hint={collection === "enem" ? "ENEM · ver questões" : "Concursos · ver questões"}
            onClick={(e) => openDetail("questions", e.currentTarget)}
          />
          <Metric
            icon={FileCheck2}
            value={exams.length}
            label="Provas e concursos"
            hint="Explorar provas"
            onClick={(e) => openDetail("exams", e.currentTarget)}
          />
          <Metric
            icon={Building2}
            value={byBoard.length}
            label="Bancas"
            hint="Conhecer a distribuição"
            onClick={(e) => openDetail("boards", e.currentTarget)}
          />
          <Metric
            icon={Layers3}
            value={bySubject.length}
            label="Disciplinas"
            hint="Encontrar sua matéria"
            onClick={(e) => openDetail("subjects", e.currentTarget)}
          />
        </div>
      </div>

      <Card className="question-catalog__browser">
        <CardHeader className="question-catalog__browser-head">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-lg">Explorar o acervo</CardTitle>
              <CardDescription>Uma categoria por vez, com resultados paginados e acesso direto ao treino.</CardDescription>
            </div>
            <label className="flex items-center gap-2 text-xs text-muted-foreground">
              Exibir
              <select aria-label="Resultados por página" className="rounded-lg border bg-background px-2 py-2 text-foreground" value={pageSize} onChange={e => { setPageSize(Number(e.target.value)); setPage(1); }}>
                <option value={6}>6</option><option value={8}>8</option><option value={10}>10</option>
              </select>
            </label>
          </div>
          <div className="question-catalog__view-tabs" role="tablist" aria-label="Organizar resultados por">
            {([["subject","Disciplinas",bySubject.length],["board","Bancas",byBoard.length],["exams","Provas",exams.length],["year","Anos",byYear.length]] as const).map(([key,label,count]) => (
              <button key={key} type="button" role="tab" aria-selected={activeView === key} onClick={() => changeView(key)} className={cn("rounded-lg px-3 py-2 text-sm font-semibold", activeView === key ? "bg-primary text-primary-foreground" : "bg-muted/50 text-muted-foreground hover:bg-muted")}>
                {label} <span className="ml-1 text-xs opacity-80">{count}</span>
              </button>
            ))}
          </div>
        </CardHeader>
        <CardContent className="question-catalog__browser-body">
          <div role="tabpanel" aria-label={activeView === "subject" ? "Disciplinas" : activeView === "board" ? "Bancas" : activeView === "exams" ? "Provas" : "Anos"} className="question-catalog__result-list">
            {activeView !== "exams" && visibleRows.map(([name, count]) => (
              <Link key={name} to="/dashboard/question-trainer" search={questionBankSearch(collection, source, search, { [activeView === "year" ? "year" : activeView]: name })} className="question-catalog__result-row group">
                <span className="min-w-0 truncate font-semibold">{name}</span>
                <span className="h-1.5 overflow-hidden rounded-full bg-muted"><span className="block h-full rounded-full bg-primary" style={{width: `${Math.max(2, count / Math.max(1, activeRows[0]?.[1] ?? 1) * 100)}%`}} /></span>
                <span className="text-right text-xs tabular-nums text-muted-foreground">{count.toLocaleString("pt-BR")}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              </Link>
            ))}
            {activeView === "exams" && visibleExams.map(e => (
              <Link key={e.key} to="/dashboard/question-trainer" search={questionBankSearch(collection, source, search, { exam: e.question })} className="question-catalog__result-row question-catalog__result-row--exam group">
                <span className="min-w-0"><strong className="block truncate">{e.question.contest} · {e.question.year}</strong><small className="block truncate text-muted-foreground">{e.question.board} · {e.question.career} · {e.subjects.size} disciplinas</small></span>
                <span className="text-right text-xs tabular-nums text-muted-foreground">{e.count} questões</span>
                <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />
              </Link>
            ))}
            {resultCount === 0 && <p className="rounded-xl border p-5 text-sm text-muted-foreground">Nenhum resultado para os filtros selecionados. Experimente limpar a busca ou alterar a origem.</p>}
          </div>
          <footer className="question-catalog__pager">
            <span className="text-xs text-muted-foreground">{resultCount ? `${first + 1}–${Math.min(first + pageSize, resultCount)} de ${resultCount}` : "Nenhum registro"}</span>
            <div className="flex items-center gap-2">
              <Button type="button" size="sm" variant="outline" disabled={currentPage === 1} onClick={() => setPage(p => Math.max(1, p - 1))}>Anterior</Button>
              <span className="min-w-14 text-center text-xs tabular-nums">{currentPage} / {pages}</span>
              <Button type="button" size="sm" variant="outline" disabled={currentPage >= pages} onClick={() => setPage(p => Math.min(pages, p + 1))}>Próxima</Button>
            </div>
          </footer>
          <p className="text-xs text-muted-foreground">Contagens da prévia do acervo. O Treinador verifica textos de apoio, disponibilidade e questões duplicadas antes da sessão.</p>
        </CardContent>
      </Card>
    </div>
  );
}

/** Each paper is scoped by its original contest, year, board and career.
 * Keep shared items in each individual paper; the trainer deduplicates within its selection.
 */
function foldExamSearch(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function PoliceExamLibrary() {
  const { user, isLoading: authLoading } = useAuthStatus();
  const canLoad = !authLoading && !!user && user.id !== "demo-user";
  const { catalog, loading, error, reload } = useQuestionCatalogMetadata(user?.id, canLoad, true);
  const [query, setQuery] = React.useState("");
  const [board, setBoard] = React.useState("");
  const [year, setYear] = React.useState("");
  const [career, setCareer] = React.useState("");
  const [state, setState] = React.useState("");
  const papers = React.useMemo(() => {
    const grouped = groupExamPapers(
    catalog.filter((q) => q.source === "official" && panoramaOrganization(q.contest).family === "Polícia Civil" && !/autoral|norte concursos|exerc[ií]cios interativos/i.test(q.contest))
  ).sort((a, b) => Number(b.question.year) - Number(a.question.year) || a.key.localeCompare(b.key, "pt-BR"));
    const family = ({ question: q }: (typeof grouped)[number]) => JSON.stringify([q.contest, q.career, q.year, q.board]);
    const totals = new Map<string, number>();
    const positions = new Map<string, number>();
    for (const paper of grouped) {
      const key = family(paper);
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return grouped.map(paper => {
      const key = family(paper);
      const position = (positions.get(key) ?? 0) + 1;
      positions.set(key, position);
      const q = paper.question;
      return {
        ...paper,
        searchText: foldExamSearch([q.contest, q.state, q.board, q.career, q.year].join(" ")),
        training: examPaperTrainingSummary(paper.questions),
        documents: examPdfLinks(paper.questions),
        booklet: (totals.get(key) ?? 0) > 1 ? " · Caderno " + position : "",
      };
    });
  }, [catalog]);
  const choices = (key: "board" | "year" | "career" | "state") =>
    [...new Set(papers.map(({ question }) => question[key]).filter(Boolean))].sort((a, b) =>
      key === "year" ? Number(b) - Number(a) : a.localeCompare(b, "pt-BR"));
  const needle = foldExamSearch(query);
  const visible = papers.filter(({ question: q, searchText }) =>
    (!board || q.board === board) && (!year || q.year === year) && (!career || q.career === career) && (!state || q.state === state) &&
    searchText.includes(needle));
  const filters = [
    { label: "Estado / UF", value: state, set: setState, options: choices("state") },
    { label: "Banca", value: board, set: setBoard, options: choices("board") },
    { label: "Ano", value: year, set: setYear, options: choices("year") },
    { label: "Cargo", value: career, set: setCareer, options: choices("career") },
  ];
  if (authLoading) return <Loading />;
  if (!canLoad) return <LockedState image="trainer" title="Provas da Polícia Civil" description="Entre na sua conta para consultar e resolver as provas." />;
  if (error) return <ErrorState message={error} retry={reload} />;

  return (
    <section className="question-workspace pc-exams" aria-busy={loading}>
      <header className="pc-exams__header">
        <div>
          <p className="pc-exams__kicker"><FileCheck2 aria-hidden="true" /> Provas oficiais</p>
          <h1>Provas da Polícia Civil</h1>
        </div>
        <nav aria-label="Áreas de provas" className="pc-exams__nav">
          <Button asChild variant="outline" size="sm"><Link to="/dashboard/painel-investigador" search={{ d: undefined }}>Painel do Investigador</Link></Button>
          <Button asChild variant="outline" size="sm"><Link to="/dashboard/cruzamento-provas-pc-2026">Análise das provas de 2026</Link></Button>
          <Button asChild variant="outline" size="sm"><Link to="/dashboard/question-bank" search={{}}>Acervo geral</Link></Button>
        </nav>
      </header>
      <details className="pc-exams__filters" open>
        <summary>Filtros de provas</summary>
        <div className="pc-exams__fields">
          <label>Buscar prova
            <Input value={query} onChange={(e) => setQuery(e.target.value)} type="search" placeholder="Concurso, UF, banca ou cargo" />
          </label>
          {filters.map(({ label, value, set, options }) => (
            <label key={label}>{label}
              <select value={value} onChange={(e) => set(e.target.value)}>
                <option value="">Todos</option>
                {options.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </label>
          ))}
          <Button variant="outline" size="sm" onClick={() => { setQuery(""); setBoard(""); setYear(""); setCareer(""); setState(""); }}>Limpar</Button>
        </div>
      </details>
      <p className="pc-exams__count" aria-live="polite">
        {loading ? "Carregando provas…" : `${visible.length.toLocaleString("pt-BR")} provas · ${visible.reduce((sum, p) => sum + p.training.eligible, 0).toLocaleString("pt-BR")} disponíveis de ${visible.reduce((sum, p) => sum + p.count, 0).toLocaleString("pt-BR")} itens ativos`}
      </p>
      {loading ? <p role="status" className="rounded-lg border p-4 text-sm text-muted-foreground">Organizando o acervo de provas…</p> :
        visible.length ? (
          <ul className="pc-exams__list" aria-label="Provas cadastradas da Polícia Civil">
            {visible.map((paper) => {
              const q = paper.question;
              const { documents, training, booklet } = paper;
              const start = (subject?: string) => ({ ...questionBankSearch("contests", "official", "", { exam: q, ...(subject ? { subject } : {}) }), paper: paper.key, go: "1" });
              return (
                <li key={paper.key} className="pc-exams__item">
                  <article>
                    <div className="pc-exams__row">
                      <header>
                        <h2>{q.contest} · {q.year}</h2>
                        <p>{q.board} · {q.career}{booklet}</p>
                        <small>{training.eligible} disponíveis de {training.registered} itens ativos · {training.subjects.length} disciplinas para treinar</small>
                      </header>
                      {training.eligible > 0 ? <Button asChild size="sm" className="pc-exams__solve"><Link to="/dashboard/question-trainer" search={start()}>Resolver <ArrowRight aria-hidden="true" /></Link></Button> : <Button size="sm" disabled className="pc-exams__solve">Em revisão</Button>}
                    </div>
                      {(documents.proofs.length > 0 || documents.keys.length > 0) && (
                        <nav aria-label={"PDFs de " + q.contest + " · " + q.career} className="pc-exams__links">
                          {([["PDF da prova", documents.proofs], ["Gabarito PDF", documents.keys]] as const).flatMap(([label, urls]) => urls.map((url, index) => (
                            <a key={label + url} href={url} target="_blank" rel="noopener noreferrer" title={url}>
                              <FileText aria-hidden="true" />{examPdfLabel(label, url)}{urls.length > 1 ? ` ${index + 1}` : ""}<ExternalLink aria-hidden="true" />
                            </a>
                          )))}
                        </nav>
                      )}
                    {training.subjects.length > 0 && <details className="pc-exams__details">
                      <summary>Estudar por disciplina</summary>
                      <ul className="pc-exams__subjects" aria-label="Estudar por disciplina">
                        {[...training.subjects].sort((a, b) => a.localeCompare(b, "pt-BR")).map((subject) => (
                          <li key={subject}><Button asChild size="sm" variant="outline"><Link to="/dashboard/question-trainer" search={start(subject)}>{subject}</Link></Button></li>
                        ))}
                      </ul>
                    </details>}
                  </article>
                </li>
              );
            })}
          </ul>
        ) : <p className="rounded-lg border p-5 text-sm text-muted-foreground">Nenhuma prova encontrada. Experimente limpar os filtros.</p>}
      <p className="pc-exams__note">Os PDFs são independentes do treino. Itens ativos em revisão não entram na resolução; confira eventuais retificações no gabarito original.</p>
    </section>
  );
}

function Distribution({
  title,
  description,
  rows,
  max,
  total,
  linkKey,
  collection,
  source,
  query,
}: {
  title: string;
  description: string;
  rows: Array<[string, number]>;
  max: number;
  total: number;
  linkKey: "subject" | "board";
  collection: BankCollection;
  source: BankSource;
  query: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-1.5">
        {rows.map(([name, n]) => (
          <Link
            key={name}
            to="/dashboard/question-trainer"
            search={questionBankSearch(collection, source, query, { [linkKey]: name })}
            className="group grid grid-cols-[minmax(0,12rem)_1fr_auto] items-center gap-3 min-h-11 rounded-lg px-2 py-2 text-sm transition-[background-color,transform] duration-150 hover:bg-muted/60 active:scale-[0.98] motion-reduce:active:scale-100"
            aria-label={`Treinar ${name}`}
          >
            <span className="truncate font-medium">{name}</span>
            <span className="h-2 overflow-hidden rounded-full bg-muted">
              <span
                className="block h-full rounded-full bg-emerald-500"
                style={{ width: `${Math.max(3, (n / max) * 100)}%` }}
              />
            </span>
            <span className="flex items-center gap-2 tabular-nums text-muted-foreground">
              <span className="font-semibold text-foreground">{n}</span>{" "}
              {total ? `${Math.round((n / total) * 100)}%` : ""}{" "}
              <ArrowRight
                className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100"
                aria-hidden
              />
            </span>
          </Link>
        ))}
        {!rows.length && (
          <p className="text-sm text-muted-foreground">Nada encontrado para esta consulta.</p>
        )}
      </CardContent>
    </Card>
  );
}

function Metric({
  icon: Icon,
  value,
  label,
  hint,
  onClick,
}: {
  icon: React.ElementType;
  value: number;
  label: string;
  hint: string;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}) {
  return (
    <button
      type="button"
      className="question-workspace__metric catalog-metric"
      onClick={onClick}
      aria-haspopup="dialog"
      aria-label={`${label}: ${value.toLocaleString("pt-BR")}. Ver detalhes`}
    >
      <span>
        <Icon aria-hidden="true" />
        {label}
      </span>
      <strong className="tabular">{value.toLocaleString("pt-BR")}</strong>
      <small>
        {hint}
        <ArrowRight aria-hidden="true" />
      </small>
    </button>
  );
}
function Loading() {
  return (
    <div aria-busy="true" className="space-y-5">
      <section className="page-hero page-hero--lg workspace-banner" data-hero="trainer">
        <h1>Explorar questões</h1>
        <p>Consulte e organize suas questões para estudar.</p>
      </section>
      <div role="status" className="flex items-center gap-3 rounded-2xl border bg-card p-5">
        <Loader2 className="h-5 w-5 animate-spin text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm text-muted-foreground">Organizando o acervo…</p>
      </div>
    </div>
  );
}
function Login() {
  return (
    <LockedState
      image="trainer"
      title={
        <>
          Explorar <em>questões</em>
        </>
      }
      description="Entre na sua conta para consultar o acervo de questões."
    />
  );
}
function ErrorState({ message, retry }: { message: string; retry: () => void }) {
  return (
    <Card className="mx-auto mt-10 max-w-xl">
      <CardContent className="flex flex-col items-center p-8 text-center">
        <AlertTriangle className="h-10 w-10 text-red-500 dark:text-red-400" />
        <h2 className="mt-4 text-xl font-black">Falha ao carregar o acervo</h2>
        <p className="mt-2 text-sm text-muted-foreground">{message}</p>
        <Button className="mt-5 gap-2" onClick={retry}>
          <RefreshCw className="h-4 w-4" /> Tentar novamente
        </Button>
      </CardContent>
    </Card>
  );
}
function countBy<T>(items: T[], key: (i: T) => string): Array<[string, number]> {
  return Array.from(
    items.reduce((m, i) => m.set(key(i), (m.get(key(i)) || 0) + 1), new Map<string, number>()),
  ).sort((a, b) => b[1] - a[1]);
}
