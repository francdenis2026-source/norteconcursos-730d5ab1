import { materialPracticeSearch } from "@/lib/materialPractice";
import { MaterialPractice } from "@/components/library/MaterialPractice";
import { LibraryDailyGate } from "@/components/dashboard/LibraryDailyGate";
import { acreDate } from "@/lib/acreTime";
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, Link, useNavigate, useParams } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, ExternalLink, ListTree, PanelRightClose, PanelRightOpen, Search, SlidersHorizontal, X } from "lucide-react";
import { useAuthStatus } from "@/hooks/useDashboard";
import { useFocusMode } from "@/hooks/useFocusMode";
import { CobrancaCard, CargoSelect } from "@/components/library/Cobranca";
import { cobrancaOf, topArticles } from "@/lib/cobrancaData";
import { pcacEditalMatch } from "@/lib/pcacEditalMatch";
import { CARGO_GROUPS, CARGO_LABEL, countFor, heatOf, type CargoGroup } from "@/lib/cobrancas";
import { toolsAreaFor } from "@/components/study/StudyTools";
import { LockedState } from "@/components/dashboard/PageHero";
import { Button } from "@/components/ui/button";
import { LegalCoursePractice } from "@/components/library/LegalCoursePractice";
import { LegalUpdateNotice } from "@/components/library/LegalUpdateNotice";
import { LegalStudyReading } from "@/components/library/LegalStudyReading";
import { SafeBoundary } from "@/components/library/SafeBoundary";
import { LibraryVideos } from "@/components/library/LibraryVideos";
import { useMediaCatalog } from "@/lib/mediaStore";
import { lawVideos } from "@/lib/relatedVideos";
import { UnitTrueFalse } from "@/components/library/UnitTrueFalse";
import { LegalCoverage } from "@/components/library/LegalCoverage";
import { useStudyMaterial, type StudyMaterial } from "@/lib/studyMaterials";
import { UnitExplanation } from "@/components/library/UnitExplanation";
import { LegalRefProvider } from "@/components/library/LegalRefText";
import { rememberLegal } from "@/components/library/StartHere";
import {
  useLegalCourses,
  useLegalProgress,
  useLegalUnits,
  useLegalExplanationCoverage,
  useLegalRefIndex,
  useLegalExplanation,
  type LegalUnit,
  type LegalCourse,
} from "@/lib/legalCourses";
import {
  legalProgressSummary,
  selectNextLegalUnit,
  type LegalProgress,
  type ReviewRating,
} from "@/lib/legalLearning";
import { LawOpening, lawName, lawSubject, PaperPicker, ReadingLines, usePaper, type Paper } from "@/components/library/LawWindow";
import { RailHead, useRail } from "@/components/library/RailHead";
import { legalRubrics } from "@/lib/legalRubric";
import { supabase } from "@/integrations/supabase/client";
import { isStudySourceUrl } from "@/lib/studySourceUrl";
import { LibrarySearchMatch } from "@/components/library/LibrarySearchMatch";
import {
  legalSearchExcerpt,
  matchesLegalUnit,
  selectVisibleLegalUnit,
} from "@/lib/legalCourseSearch";
import { normalizeLibrarySearch } from "@/lib/librarySearch";
import { legalStudyCaveat } from "@/lib/legalStudyCaveats";
import { POST_EDITAL_LABEL, postEdital, postEditalSummary } from "@/lib/postEditalLaw";

const UnderstandLaw = lazy(() => import("@/components/study/Understand").then((m) => ({ default: m.UnderstandLaw })));

export const Route = createFileRoute("/dashboard/legal-course/$slug")({
  component: LegalCoursePageGated,
  head: () => ({ meta: [{ title: "Percurso de legislação | Norte Concursos" }] }),
  validateSearch: (
    s: Record<string, unknown>,
  ): { art?: string | undefined; par?: string | undefined; find?: string | undefined; bloco?: string | undefined } => ({
    bloco: typeof s["bloco"] === "string" ? s["bloco"].slice(0, 300) : undefined,
    find: typeof s["find"] === "string" ? s["find"].slice(0, 300) : undefined,
    art: typeof s["art"] === "string" ? s["art"] : undefined,
    par:
      typeof s["par"] === "string" || typeof s["par"] === "number" ? String(s["par"]) : undefined,
  }),
});

function LegalCoursePageGated() {
  const { slug } = useParams({ from: "/dashboard/legal-course/$slug" });
  return (
    <LibraryDailyGate slug={slug}>
      <LegalCoursePage />
    </LibraryDailyGate>
  );
}

function LegalCoursePage() {
  const fm = useFocusMode();
  const { slug } = useParams({ from: "/dashboard/legal-course/$slug" });
  const { user, isLoading } = useAuthStatus();
  const userId = user?.id !== "demo-user" ? user?.id : undefined;
  const courses = useLegalCourses(userId);
  const course = courses.data?.find((row) => row.slug === slug);
  useEffect(() => {
    if (course) window.dispatchEvent(new CustomEvent("norte:study-context", { detail: { discipline: lawSubject(course.slug), topic: lawName(course.title) } }));
  }, [course]);
  const units = useLegalUnits(course?.id, userId);
  const progress = useLegalProgress(userId);
  const coverage = useLegalExplanationCoverage(userId).data?.find(
    (row) => row.course_slug === slug,
  );
  const material = useStudyMaterial(course?.material_slug ?? "", !!course && !!userId);
  const { art, par, find, bloco } = Route.useSearch();
  const navigate = useNavigate({ from: "/dashboard/legal-course/$slug" });
  const refIndex = useLegalRefIndex(courses.data, userId).data ?? null;
  const [selectedId, setSelectedIdState] = useState<string>();
  const [search, setSearch] = useState("");
  const [chosenChapter, setChapter] = useState(bloco ?? "all");
  const [dueOnly, setDueOnly] = useState(false);
  // destaque do que cai em provas, conforme o cargo do aluno (lembrado neste aparelho)
  const [cargo, setCargoState] = useState<CargoGroup | "all">(() => {
    try {
      const v = localStorage.getItem("norte_cargo_destaque");
      return (CARGO_GROUPS as readonly string[]).includes(v ?? "") ? (v as CargoGroup) : "all";
    } catch {
      return "all";
    }
  });
  const setCargo = (v: CargoGroup | "all") => {
    setCargoState(v);
    try {
      localStorage.setItem("norte_cargo_destaque", v);
    } catch {
      /* sem armazenamento */
    }
  };
  const [hotOnly, setHotOnly] = useState(false);
  const [showExcluded, setShowExcluded] = useState(false);
  const [tab, setTab] = useState<"learn" | "application" | "videos" | "about">("learn");
  const rail = useRail("lei");
  const side = useRail("lei-apoio");
  const { paper, choose: choosePaper } = usePaper();
  // no celular a lista de artigos e o artigo ocupam a tela um por vez
  const [step, setStep] = useState<"rail" | "detail">("detail");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [pane, setPane] = useState<Pane>("texto");
  const { catalog } = useMediaCatalog();
  const videos = useMemo(() => lawVideos(catalog, slug), [catalog, slug]);
  const rows = useMemo(() => units.data ?? [], [units.data]);
  const { titles, bodies } = useMemo(() => legalRubrics(rows), [rows]);
  // O índice da biblioteca abre direto em um bloco; se ele não existe mais, a lei aparece inteira.
  const chapter = rows.some((row) => row.chapter === chosenChapter) ? chosenChapter : "all";
  const states = progress.data ?? [];
  const current = rows.filter((row) => row.content_status === "current");
  const suggested = selectNextLegalUnit(rows, states);
  const fromUrl = art ? rows.find((row) => row.unit_key === art) : undefined;
  const preferred = rows.find((row) => row.id === selectedId) ?? fromUrl ?? suggested ?? current[0];
  const byId = useMemo(() => new Map(states.map((row) => [row.unit_id, row])), [states]);
  const hasSearch = !!normalizeLibrarySearch(search);
  const filtering = hasSearch || chapter !== "all" || dueOnly || hotOnly || showExcluded;
  const visible = rows.filter(
    (row) =>
      (showExcluded || row.content_status === "current") &&
      (chapter === "all" || row.chapter === chapter) &&
      matchesLegalUnit(row, search) &&
      (!dueOnly ||
        (byId.get(row.id)?.due_at && Date.parse(byId.get(row.id)!.due_at!) <= Date.now())) &&
      (!hotOnly || countFor(cobrancaOf(slug, row.unit_key), cargo) > 0),
  );
  const selected = filtering ? selectVisibleLegalUnit(visible, preferred) : preferred;
  const navigationRows = filtering ? visible : current;
  const clearFilters = () => {
    setSearch("");
    setChapter("all");
    setDueOnly(false);
    setHotOnly(false);
    setShowExcluded(false);
  };
  useEffect(() => {
    setSelectedIdState(undefined);
    clearFilters();
    setTab("learn");
  }, [slug]); // eslint-disable-line react-hooks/exhaustive-deps
  // escolher um dispositivo atualiza o endereço (compartilhável e com o botão Voltar funcionando)
  // Internal article changes preserve the reading position; deep links still reveal the article.
  const internalNav = useRef(false);
  const setSelectedId = (id: string) => {
    internalNav.current = true;
    setSelectedIdState(id);
    const unit = rows.find((row) => row.id === id);
    if (unit) void navigate({ search: { art: unit.unit_key }, replace: true });
  };
  // link novo (?art=…&par=…) enquanto a página já está aberta: troca o dispositivo escolhido
  useEffect(() => {
    if (art) setSelectedIdState(undefined);
  }, [art, par]);
  useEffect(() => {
    if (course && selected && userId)
      rememberLegal(userId, {
        slug: course.slug,
        art: selected.unit_key,
        label: selected.label,
        title: course.title.replace(/ — leitura atualizada$/, ""),
      });
  }, [course?.slug, selected?.unit_key]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!art || !selected) return;
    if (internalNav.current) { internalNav.current = false; return; }
    const t = setTimeout(
      () =>
        document
          .getElementById("dispositivo-aberto")
          ?.scrollIntoView({ block: "start", behavior: "instant" }),
      250,
    );
    return () => clearTimeout(t);
  }, [art, par, selected?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const listRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = listRef.current;
    const item = box?.querySelector<HTMLElement>('li [aria-current="true"]');
    if (!box || !item) return;
    const top = item.getBoundingClientRect().top - box.getBoundingClientRect().top;
    if (top < 40 || top > box.clientHeight - 60) box.scrollTop += top - box.clientHeight / 3;
  }, [selected?.id, step, rail.mini]);
  const summary = legalProgressSummary(
    current.map((row) => row.id),
    states,
  );
  if (!isLoading && !userId)
    return (
      <LockedState
        image="study-desk"
        title="Percurso de legislação"
        description="Entre para estudar e guardar seu progresso e suas revisões."
      />
    );
  if (isLoading || (userId && courses.isPending) || (course && units.isPending))
    return <LawOpening slug={slug} />;
  if (courses.isError || units.isError || !course)
    return (
      <div className="surface-card p-6">
        <p>Não foi possível abrir este percurso.</p>
        <Button
          onClick={() => {
            void courses.refetch();
            void units.refetch();
          }}
        >
          Tentar novamente
        </Button>
        <Link to="/dashboard/library" className="ml-4 underline">
          Biblioteca
        </Link>
      </div>
    );
  const edital = pcacEditalMatch(course.title);
  const hits = topArticles(course.slug, "all", 999).reduce((t, x) => t + x.n, 0);
  const pct = Math.round((100 * summary.read) / Math.max(current.length, 1));
  const hot = topArticles(course.slug, cargo, 8);
  const integral = isStudySourceUrl(course.source_url) ? course.source_url : null;
  const groups = visible.reduce<{ name: string; items: typeof visible }[]>((acc, row) => {
    const last = acc[acc.length - 1];
    if (last && last.name === row.chapter) last.items.push(row);
    else acc.push({ name: row.chapter || "Dispositivos", items: [row] });
    return acc;
  }, []);
  const statusOf = (row: (typeof rows)[number]) =>
    row.content_status === "excluded"
      ? "off"
      : byId.get(row.id)?.last_rating === "again"
        ? "again"
        : byId.get(row.id)?.read_at
          ? "read"
          : "todo";
  const goTo = (id: string) => {
    setSelectedId(id);
    setTab("learn");
    setStep("detail");
    // em tela estreita o próximo artigo abre pelo texto, não pela aba em que o anterior ficou
    if (window.matchMedia("(max-width: 63.99rem)").matches) setPane("texto");
  };
  const position = selected ? navigationRows.findIndex((row) => row.id === selected.id) : -1;
  const before = position > 0 ? navigationRows[position - 1] : undefined;
  const after = position >= 0 ? navigationRows[position + 1] : undefined;
  // sem artigo no endereço, o ponto de partida depende do progresso do aluno
  const waiting = progress.isPending && !art && !selectedId;
  const activeFilters = [chapter !== "all", cargo !== "all", dueOnly, hotOnly, showExcluded].filter(Boolean).length;
  return (
    <LegalRefProvider value={{ slug: course.slug, index: refIndex }}>
      <div className={`lx lw ${fm.containerClass}`} data-step={step} data-rail={rail.mini ? "mini" : undefined}>
        {fm.bar({
          kicker: course.title,
          title: "Estudo cronometrado",
          position: selected
            ? `${Math.max(1, navigationRows.findIndex((r) => r.id === selected.id) + 1)} de ${navigationRows.length}`
            : "",
          progress: current.length ? (summary.read / current.length) * 100 : 0,
          onPrev:
            selected && navigationRows.findIndex((r) => r.id === selected.id) > 0
              ? () => {
                  const i = navigationRows.findIndex((r) => r.id === selected.id);
                  setSelectedId(navigationRows[i - 1]!.id);
                }
              : undefined,
          onNext:
            selected &&
            navigationRows.findIndex((r) => r.id === selected.id) < navigationRows.length - 1
              ? () => {
                  const i = navigationRows.findIndex((r) => r.id === selected.id);
                  setSelectedId(navigationRows[i + 1]!.id);
                }
              : undefined,
          prevLabel: "Artigo anterior",
          nextLabel: "Próximo artigo",
          tools: toolsAreaFor(`${course.title} ${course.slug}`),
          notesKey: `lei:${course.slug}`,
          extra: (
            <Link
              to="/dashboard/question-trainer"
              search={materialPracticeSearch({
                law: course.slug,
                ...(selected ? { article: selected.label } : {}),
              })}
              className="flex items-center gap-1 rounded-lg bg-emerald-400 px-3 py-2 text-sm font-bold text-emerald-950 hover:bg-emerald-300"
            >
              Questões
            </Link>
          ),
        })}
        {!fm.focus && (
          <header className="lx-bar">
            <h1 title={course.title}>{lawName(course.title)}</h1>
            <nav className="lx-tabs" aria-label="Modo de estudo">
              {(
                [
                  ["learn", "Artigos"],
                  ["application", "Revisão"],
                  ...(videos.length ? [["videos", `Vídeos (${videos.length})`] as const] : []),
                  ["about", "Sobre"],
                ] as const
              ).map(([id, label]) => (
                <button key={id} type="button" aria-current={tab === id ? "page" : undefined} onClick={() => { setTab(id); setStep("detail"); }}>
                  {label}
                </button>
              ))}
            </nav>
            <button type="button" className="lx-tool lw-index" aria-expanded={step === "rail"} onClick={() => setStep(step === "rail" ? "detail" : "rail")}>
              <ListTree aria-hidden="true" /> {step === "rail" ? "Ver artigo" : "Artigos"}
            </button>
            <label className="lx-find">
              <Search aria-hidden="true" />
              <input
                type="search"
                placeholder="Buscar artigo, palavra ou expressão"
                aria-label="Buscar artigo ou expressão"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setTab("learn"); }}
              />
              {search && (
                <button type="button" aria-label="Limpar a busca" onClick={() => setSearch("")}>
                  <X aria-hidden="true" />
                </button>
              )}
            </label>
            <button type="button" className="lx-tool" aria-expanded={filtersOpen} onClick={() => setFiltersOpen((open) => !open)}>
              <SlidersHorizontal aria-hidden="true" /> Filtros {activeFilters > 0 && <b>{activeFilters}</b>}
            </button>
            {fm.compactButton}
            {integral ? (
              <a href={integral} target="_blank" rel="noopener noreferrer" className="lx-tool">
                <ExternalLink aria-hidden="true" /> Lei na íntegra
              </a>
            ) : (
              <Link to="/dashboard/library/$slug" params={{ slug: course.material_slug }} className="lx-tool">
                <BookOpen aria-hidden="true" /> Lei na íntegra
              </Link>
            )}
          </header>
        )}
        {!fm.focus && filtersOpen && (
          <div className="lx-filters lw-filters">
            <label>
              Capítulo ou seção
              <select value={chapter} onChange={(e) => setChapter(e.target.value)}>
                <option value="all">Toda a lei</option>
                {Array.from(new Set(rows.map((row) => row.chapter))).map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </label>
            <CargoSelect value={cargo} onChange={setCargo} />
            <div className="lw-checks">
              <label><input type="checkbox" checked={hotOnly} onChange={(e) => setHotOnly(e.target.checked)} /> Cobrados em provas</label>
              <label><input type="checkbox" checked={dueOnly} onChange={(e) => setDueOnly(e.target.checked)} /> Revisão pendente</label>
              <label><input type="checkbox" checked={showExcluded} onChange={(e) => setShowExcluded(e.target.checked)} /> Revogados e vetados</label>
              {filtering && <button type="button" onClick={clearFilters}>Limpar busca e filtros</button>}
            </div>
          </div>
        )}
        {progress.isError && (
          <p role="alert" className="lx-alert">
            Não foi possível carregar o progresso.{" "}
            <button className="underline" onClick={() => void progress.refetch()}>
              Tentar novamente
            </button>
          </p>
        )}
        <div className="lx-body">
          {!fm.focus && (
            <aside className="lx-rail" aria-label="Navegação da lei">
              <RailHead title="Artigos" mini={rail.mini} onToggle={rail.toggle} />
              <div className="lx-rail__scroll" ref={listRef}>
                {suggested && !rail.mini && suggested.id !== selected?.id && !filtering && (
                  <button type="button" className="lw-resume" onClick={() => goTo(suggested.id)}>
                    <span>
                      <b>Continuar em {suggested.label}</b>
                      {titles.get(suggested.id) && <small>{titles.get(suggested.id)}</small>}
                    </span>
                    <ArrowRight aria-hidden="true" />
                  </button>
                )}
                {hot.length > 0 && !filtering && !rail.mini && (
                  <details className="lw-group">
                    <summary className="lx-rail__fold">
                      <span>Mais cobrados{cargo !== "all" ? `, ${CARGO_LABEL[cargo]}` : ""}</span>
                      <ChevronDown aria-hidden="true" />
                    </summary>
                    <div className="lw-hot">
                      {hot.map(({ art, n }) => {
                        const u = rows.find((r) => r.unit_key === art);
                        return u ? (
                          <button key={art} type="button" data-heat={heatOf(n)} aria-current={selected?.id === u.id ? "true" : undefined} onClick={() => goTo(u.id)} title={`${n} questões das provas citam este artigo`}>
                            {u.label} <small>{n}</small>
                          </button>
                        ) : null;
                      })}
                    </div>
                  </details>
                )}
                <nav aria-label="Dispositivos da lei">
                  {groups.map((g, gi) => (
                    <details key={`${g.name}-${gi}`} className="lw-group" open={groups.length <= 3 || hasSearch || g.items.some((r) => r.id === selected?.id)}>
                      <summary className="lx-rail__fold" title={g.name}>
                        <span>{g.name}</span>
                        <small>{g.items.filter((r) => statusOf(r) === "read").length}/{g.items.length}</small>
                        <ChevronDown aria-hidden="true" />
                      </summary>
                      <ul>
                        {g.items.map((row) => {
                          const n = countFor(cobrancaOf(course.slug, row.unit_key), cargo);
                          return (
                            <li key={row.id}>
                              <button
                                type="button"
                                data-s={statusOf(row)}
                                aria-current={selected?.id === row.id ? "true" : undefined}
                                title={[row.label, titles.get(row.id)].filter(Boolean).join(": ")}
                                onClick={() => goTo(row.id)}
                              >
                                <i aria-hidden="true" />
                                <span>
                                  <b>{row.label.replace(/^Art\.\s*/, "")}</b> {titles.get(row.id)}
                                  {hasSearch && (
                                    <small>
                                      <LibrarySearchMatch text={legalSearchExcerpt(row.body_text, search) || row.chapter} query={search} />
                                    </small>
                                  )}
                                </span>
                                {n > 0 && <em data-heat={heatOf(n)} title={`${n} ${n === 1 ? "questão cita" : "questões citam"} este artigo`}>{n}</em>}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </details>
                  ))}
                  {!visible.length && <p className="lw-empty">Nenhum artigo neste filtro.</p>}
                </nav>
              </div>
              <footer>
                <span><b>{summary.read}</b> de {current.length} lidos</span>
                <span>{summary.due > 0 ? `${summary.due} para revisar` : `${pct}%`}</span>
                <i aria-hidden="true"><u style={{ width: `${pct}%` }} /></i>
              </footer>
            </aside>
          )}
          <main className="lx-main" data-tab={tab}>
            {tab === "videos" ? (
              <LibraryVideos videos={videos} law={{ slug: course.slug, materialSlug: course.material_slug }} />
            ) : tab === "about" ? (
              <section aria-label="Sobre esta lei" className="lw-about">
                <LegalUpdateNotice
                  review={course.legal_review ? { ...course.legal_review, course_slug: undefined } : null}
                  slug={course.material_slug}
                />
                <p>{course.overview.intro}</p>
                {(hits > 0 || edital) && (
                  <p>
                    {hits > 0 && `${hits} questões das provas da plataforma citam artigos desta lei. `}
                    {edital && `No edital da Polícia Civil do Acre, é o item ${edital.item}: ${edital.text}`}
                  </p>
                )}
                <p>
                  <strong>Edital de referência:</strong> {course.overview.contest}. A leitura integral pode ir além do programa do cargo; confira seu edital.
                </p>
                <p className="lw-links">
                  {integral && (
                    <a href={integral} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden /> Texto oficial compilado</a>
                  )}
                  <Link to="/dashboard/library/$slug" params={{ slug: course.material_slug }}><BookOpen aria-hidden /> Material completo na Biblioteca</Link>
                </p>
                {userId && <LegalCoverage course={course} units={rows} userId={userId} />}
                <details open>
                  <summary>Objetivos, atualizações e jurisprudência</summary>
                  <ul>
                    {course.overview.objectives.map((goal) => <li key={goal}>{goal}</li>)}
                  </ul>
                  {course.overview.alerts && <p className="lw-alert">{course.overview.alerts}</p>}
                  {course.overview.jurisprudence.map((ref) => (
                    <div key={ref.url} className="lw-ref">
                      <strong>{ref.title}</strong>
                      <p>{ref.explanation}</p>
                      {isStudySourceUrl(ref.url) && <a href={ref.url} target="_blank" rel="noopener noreferrer">Conferir no tribunal</a>}
                    </div>
                  ))}
                  <p className="lw-muted">{course.overview.editorial_scope}</p>
                </details>
              </section>
            ) : tab === "application" ? (
              <section className="lw-about" aria-label="Revisão geral da lei">
                <p className="lw-muted">Responda, confira os erros e volte aos artigos em que teve dificuldade.</p>
                {material.isPending ? (
                  <ReadingLines />
                ) : material.data ? (
                  userId && (
                    <LegalCoursePractice key={`${userId}:${material.data.slug}`} courseId={course.id} userId={userId} material={material.data} />
                  )
                ) : (
                  <p role="alert" className="rounded-xl border p-4 text-sm">
                    Não foi possível carregar a revisão.{" "}
                    <button onClick={() => void material.refetch()} className="underline">Tentar novamente</button>
                  </p>
                )}
              </section>
            ) : waiting ? (
              <ReadingLines />
            ) : selected && userId && !progress.isError ? (
              <UnitLesson
                cargo={cargo}
                key={`${userId}:${selected.id}`}
                unit={selected}
                rubric={titles.get(selected.id)}
                body={bodies.get(selected.id) ?? selected.body_text}
                law={course.slug}
                materialSlug={course.material_slug}
                practiceMaterial={material.data ?? undefined}
                references={course.overview.jurisprudence.filter((ref) => ref.articles.includes(selected.label))}
                progress={byId.get(selected.id)}
                userId={userId}
                highlightPar={selected.unit_key === art ? par : undefined}
                searchQuery={hasSearch ? search : selected.unit_key === art ? find : undefined}
                pane={pane}
                onPane={setPane}
                sideClosed={side.mini}
                onSide={side.toggle}
                paper={paper}
                onPaper={choosePaper}
                before={before}
                after={after}
                onOpen={goTo}
              />
            ) : (
              !selected && (
                <div role="status" className="lx-none">
                  <p>Nenhum artigo corresponde à busca e aos filtros nesta lei.</p>
                  <button type="button" className="lx-tool" onClick={clearFilters}>Limpar busca e filtros</button>
                </div>
              )
            )}
          </main>
        </div>
      </div>
    </LegalRefProvider>
  );
}

type Pane = "texto" | "entender" | "fixar" | "provas" | "notas";

function UnitLesson({
  cargo,
  unit,
  law,
  materialSlug,
  practiceMaterial,
  references,
  progress,
  userId,
  highlightPar,
  searchQuery,
  rubric,
  body,
  pane,
  onPane,
  sideClosed,
  onSide,
  paper,
  onPaper,
  before,
  after,
  onOpen,
}: {
  /** Título do artigo no texto compilado, quando existe. */
  rubric?: string | undefined;
  body: string;
  pane: Pane;
  onPane: (pane: Pane) => void;
  sideClosed: boolean;
  onSide: () => void;
  paper: Paper | null;
  onPaper: (paper: Paper) => void;
  before?: LegalUnit | undefined;
  after?: LegalUnit | undefined;
  onOpen: (id: string) => void;
  searchQuery?: string | undefined;
  highlightPar?: string | undefined;
  unit: LegalUnit;
  law: string;
  materialSlug: string;
  practiceMaterial?: StudyMaterial | undefined;
  references: LegalCourse["overview"]["jurisprudence"];
  progress: LegalProgress | undefined;
  userId: string;
  cargo: CargoGroup | "all";
}) {
  const caveat = legalStudyCaveat(law, unit.unit_key);
  const late = postEditalSummary(law, unit.unit_key, body);
  const lateFlag = (text: string) => {
    const kind = postEdital(law, unit.unit_key, text);
    return kind && POST_EDITAL_LABEL[kind];
  };
  const queryClient = useQueryClient();
  // em tela larga o texto fica sempre à vista e o apoio abre ao lado; em tela estreita, um por vez
  const step = pane === "texto" ? "entender" : pane;
  const [practiceOpened, setPracticeOpened] = useState(false);
  useEffect(() => {
    if (step === "fixar") setPracticeOpened(true);
  }, [step]);
  const openPane = (next: Pane) => {
    onPane(next);
    if (next !== "texto" && sideClosed) onSide();
  };
  const explanation = useLegalExplanation(unit.id, userId);
  const bodyMatch = !!searchQuery && matchesLegalUnit(unit, searchQuery);
  const bodyExcerpt = bodyMatch ? legalSearchExcerpt(unit.body_text, searchQuery!, 520) : "";
  const explanationExcerpt =
    searchQuery && !bodyExcerpt && explanation.data
      ? legalSearchExcerpt(
          [
            explanation.data.simples,
            ...explanation.data.pontos,
            ...explanation.data.atencao,
            explanation.data.exemplo,
            ...explanation.data.prova,
          ].join(" "),
          searchQuery,
          520,
        )
      : "";
  const [notes, setNotes] = useState(progress?.notes ?? "");
  const notesTouched = useRef(false);
  const savedNotes = progress?.notes ?? "";
  // o progresso pode chegar depois do texto: só preenche se o aluno ainda não escreveu
  useEffect(() => {
    if (!notesTouched.current) setNotes(savedNotes);
  }, [savedNotes]);
  const stat = cobrancaOf(law, unit.unit_key);
  const [busy, setBusy] = useState(false);
  const pendingRequest = useRef<{
    rating: ReviewRating | "read";
    notes: string;
    id: string;
  } | null>(null);
  async function save(rating: ReviewRating | "read") {
    setBusy(true);
    try {
      if (pendingRequest.current?.rating !== rating || pendingRequest.current.notes !== notes)
        pendingRequest.current = { rating, notes, id: crypto.randomUUID() };
      const { error } = await supabase.rpc("record_legal_review_for_user", {
        p_unit_id: unit.id,
        p_rating: rating,
        p_notes: notes,
        p_request_id: pendingRequest.current.id,
        p_expected_user_id: userId,
      });
      if (error) throw error;
      pendingRequest.current = null;
      await queryClient.invalidateQueries({ queryKey: ["legal-progress", userId] });
      toast.success(
        rating === "read"
          ? "Leitura e anotações salvas."
          : "Revisão programada. Seu progresso foi salvo.",
      );
    } catch {
      toast.error("Não foi possível salvar. Suas anotações continuam nesta tela; tente novamente.");
    } finally {
      setBusy(false);
    }
  }
  const excluded = unit.content_status === "excluded";
  const panes: [Pane, string][] = [
    ["texto", "Texto da lei"],
    ["entender", "Explicação"],
    ["fixar", "Praticar"],
    ["provas", stat ? `Nas provas (${stat.n})` : "Nas provas"],
    ["notas", "Anotações"],
  ];
  const read = !!progress?.read_at;
  return (
    <article id="dispositivo-aberto" className="lw-art" data-pane={pane} data-side={excluded || sideClosed ? "shut" : undefined}>
      <header className="lw-head">
        <div>
          <h2>{unit.label}</h2>
          <p>{rubric ? <><b>{rubric}</b> <span>{unit.chapter}</span></> : <span>{unit.chapter}</span>}</p>
        </div>
        {!excluded && (
          <nav className="lx-tabs lw-panes" aria-label="Passos de estudo deste artigo">
            {panes.map(([id, label]) => (
              <button
                key={id}
                type="button"
                data-p={id}
                data-on={(!sideClosed && step === id) || undefined}
                aria-current={pane === id ? "step" : undefined}
                onClick={() => openPane(id)}
              >
                {label}
              </button>
            ))}
          </nav>
        )}
        {!excluded && (
          <button type="button" className="lw-fold" aria-expanded={!sideClosed} aria-label={sideClosed ? "Abrir o painel de apoio" : "Recolher o painel de apoio"} title={sideClosed ? "Abrir o painel de apoio" : "Recolher o painel de apoio"} onClick={onSide}>
            {sideClosed ? <PanelRightOpen aria-hidden="true" /> : <PanelRightClose aria-hidden="true" />}
          </button>
        )}
      </header>
      {searchQuery && (
        <aside className="lw-found" aria-label="Trecho encontrado na busca">
          <p>
            <LibrarySearchMatch
              text={bodyExcerpt || explanationExcerpt || `${unit.label}, ${unit.chapter}`}
              query={searchQuery}
            />
          </p>
          <button type="button" onClick={() => openPane(bodyMatch ? "texto" : "entender")}>
            {bodyMatch ? "Ver no texto oficial" : "Ver a explicação"}
          </button>
        </aside>
      )}
      <div className="lw-cols">
        <section className="lw-read" data-paper={paper ?? undefined} aria-label="Texto oficial" tabIndex={0}>
          {excluded && (
            <p className="lw-off">
              Dispositivo vetado, revogado ou sem redação ativa no texto compilado. Não conta no progresso.
              Consulte o ato modificador na fonte oficial.
            </p>
          )}
          {late && (
            <p className="lw-late" role="note">
              <strong>{late.whole ? "Este artigo não cai na PC-AC 2026." : `${late.count === 1 ? "Um trecho deste artigo não cai" : `${late.count} trechos deste artigo não caem`} na PC-AC 2026.`}</strong>{" "}
              {late.whole ? "Ele entrou" : late.count === 1 ? "Ele entrou" : "Eles entraram"} em vigor depois do edital, de 05/11/2026 (item 11.5.5).
              {late.changed && <> Onde a redação mudou, estude a anterior, riscada na <a href="https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm" target="_blank" rel="noopener noreferrer">página do Planalto</a>.</>}
              {law === "direito-constitucional-cf" && unit.unit_key === "art-144" && <> A <Link to="/dashboard/painel-investigador" search={{ d: "const", a: "const_seg" } as never}>aula de Segurança pública</Link> já segue o texto que vale na prova.</>}
            </p>
          )}
          <div className={unit.unit_key.startsWith("anexo-") ? "library-body overflow-x-auto" : undefined}>
            <LegalStudyReading
              source={body}
              flag={lateFlag}
              markdown={unit.unit_key.startsWith("anexo-")}
              highlightPar={highlightPar}
              searchQuery={searchQuery}
              tools={<PaperPicker paper={paper} onChoose={onPaper} />}
            />
            {!excluded && !unit.unit_key.startsWith("anexo-") && <SafeBoundary><Suspense fallback={null}><UnderstandLaw key={unit.id} title={rubric ? `${unit.label}: ${rubric}` : unit.label} body={body} /></Suspense></SafeBoundary>}
          </div>
          {unit.recall.figures
            ?.filter((figure) => isStudySourceUrl(figure.url))
            .map((figure) => (
              <figure key={figure.url} className="rounded-xl border p-3">
                <img
                  src={figure.url}
                  alt={figure.title}
                  className="h-auto max-w-full"
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.hidden = true;
                  }}
                />
                <figcaption className="mt-2 text-xs">
                  <a
                    href={figure.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    {figure.title}
                  </a>
                </figcaption>
              </figure>
            ))}
        </section>
        {!excluded && (
          <section className="lw-side" aria-label="Apoio ao estudo do artigo">
            {step === "entender" && (
              <>
              {caveat && (
                <aside className="rounded-xl border border-amber-500/50 bg-amber-500/10 p-4 text-sm">
                  <strong>{caveat.title}</strong>
                  <p className="mt-2 leading-7">{caveat.explanation}</p>
                  <a
                    href={caveat.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block underline"
                  >
                    Conferir a fonte oficial
                  </a>
                </aside>
              )}
              {references.map((ref) => (
                <aside key={ref.url} className="rounded-xl border border-amber-500/50 p-4 text-sm">
                  <strong>{ref.title}</strong>
                  <p className="mt-2">{ref.explanation}</p>
                  {isStudySourceUrl(ref.url) && (
                    <a
                      className="mt-2 inline-block underline"
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Fonte do tribunal
                    </a>
                  )}
                </aside>
              ))}
              <UnitExplanation unit={unit} userId={userId} />
              {explanation.isSuccess && !explanation.data && (
                <p className="lw-muted">
                  A explicação deste artigo ainda está em preparação. Enquanto isso, pratique com as questões e registre suas anotações.
                </p>
              )}
              </>
            )}
            {(step === "fixar" || practiceOpened) && (
            <div hidden={step !== "fixar"} className="space-y-4">
              {caveat?.literalPractice !== false && (
                <SafeBoundary>
                  <UnitTrueFalse key={unit.id} unit={unit} userId={userId} />
                </SafeBoundary>
              )}
              <MaterialPractice
                key={`${law}:${unit.unit_key}`}
                userId={userId}
                materialId={practiceMaterial?.id}
                scope={{ law, article: unit.label }}
                authoredQuiz={practiceMaterial?.quiz ?? []}
                authoredReview={practiceMaterial?.practice_review}
                authoredKey={materialSlug}
                label={unit.label}
              />
            <section className="space-y-3 rounded-lg border px-3 py-3">
              <h3 className="text-sm font-semibold">Como foi sua prática?</h3>
              <p className="text-xs text-muted-foreground">
                Depois de responder às questões, registre como foi sua lembrança para programar a próxima revisão deste artigo.
              </p>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ["again", "Não lembrei · 10 min"],
                    ["hard", "Com dificuldade · 1 dia"],
                    ["good", "Lembrei"],
                    ["easy", "Lembrei com facilidade"],
                  ] as const
                ).map(([rating, label]) => (
                  <Button
                    disabled={busy}
                    key={rating}
                    variant="outline"
                    onClick={() => void save(rating)}
                  >
                    {label}
                  </Button>
                ))}
              </div>
            </section>
            </div>
            )}
            {step === "provas" && <CobrancaCard stat={stat} group={cargo} />}
            {step === "notas" && (
              <div className="lw-notes">
                <textarea
                  aria-label="Minhas anotações"
                  placeholder="Explique a regra com suas palavras, anote uma exceção ou um macete."
                  maxLength={4000}
                  value={notes}
                  onChange={(e) => { notesTouched.current = true; setNotes(e.target.value); }}
                />
                <p>
                  <small>{notes.length} de 4.000 caracteres</small>
                  <button type="button" className="lx-tool" disabled={busy || notes === savedNotes} onClick={() => void save("read")}>
                    Salvar e marcar como lido
                  </button>
                </p>
              </div>
            )}
          </section>
        )}
      </div>
      <footer className="lw-foot">
        <button type="button" className="lx-tool" disabled={!before} onClick={() => before && onOpen(before.id)}>
          <ArrowLeft aria-hidden="true" /> <span>{before?.label ?? "Início"}</span>
        </button>
        <p>
          {progress?.due_at
            ? `Próxima revisão em ${acreDate(progress.due_at).toLocaleString("pt-BR", { timeZone: "America/Rio_Branco", dateStyle: "short", timeStyle: "short" })}`
            : ""}
        </p>
        {!excluded && (
          <button type="button" className="lx-tool lw-done" data-read={read || undefined} disabled={busy || (read && notes === savedNotes)} onClick={() => void save("read")}>
            <Check aria-hidden="true" /> {read ? "Lido" : "Marcar como lido"}
          </button>
        )}
        <button type="button" className="lx-go" disabled={!after} onClick={() => after && onOpen(after.id)}>
          <span>{after ? `Próximo: ${after.label}` : "Fim da lista"}</span> <ArrowRight aria-hidden="true" />
        </button>
      </footer>
    </article>
  );
}
