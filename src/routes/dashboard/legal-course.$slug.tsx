import { MaterialSignature } from "@/components/brand/MaterialSignature";
import { materialPracticeSearch } from "@/lib/materialPractice";
import { MaterialPractice } from "@/components/library/MaterialPractice";
import { LibraryDailyGate } from "@/components/dashboard/LibraryDailyGate";
import { acreDate } from "@/lib/acreTime";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { disciplineTheme, themeStyle } from "@/lib/disciplineTheme";
import { createFileRoute, Link, useNavigate, useParams } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { BookOpen, ChevronRight, ExternalLink, Flame, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useAuthStatus } from "@/hooks/useDashboard";
import { useFocusMode } from "@/hooks/useFocusMode";
import { CobrancaBadge, CobrancaCard, CargoSelect } from "@/components/library/Cobranca";
import { cobrancaOf, topArticles } from "@/lib/cobrancaData";
import { pcacEditalMatch } from "@/lib/pcacEditalMatch";
import { CARGO_GROUPS, CARGO_LABEL, countFor, heatOf, type CargoGroup } from "@/lib/cobrancas";
import { toolsAreaFor } from "@/components/study/StudyTools";
import { LockedState } from "@/components/dashboard/PageHero";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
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
import "@/styles/legal-course-v2.css";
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
    if (course) window.dispatchEvent(new CustomEvent("norte:study-context", { detail: { discipline: "Direito Constitucional", topic: course.title } }));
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
  const [navOpen, setNavOpenState] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      const saved = localStorage.getItem("lcx-nav-open");
      return saved ? saved === "1" : !window.matchMedia("(max-width: 900px)").matches;
    } catch { return true; }
  });
  const setNavOpen = (v: boolean | ((x: boolean) => boolean)) =>
    setNavOpenState((prev) => {
      const next = typeof v === "function" ? v(prev) : v;
      try { localStorage.setItem("lcx-nav-open", next ? "1" : "0"); } catch { /* armazenamento indisponível */ }
      return next;
    });
  const { catalog } = useMediaCatalog();
  const videos = useMemo(() => lawVideos(catalog, slug), [catalog, slug]);
  const rows = units.data ?? [];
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
  if (isLoading || courses.isPending || (course && units.isPending))
    return <Skeleton className="h-80 rounded-2xl" />;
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
  const heat = hits >= 12 ? ["alta", "Cai muito"] : hits >= 4 ? ["media", "Cai com frequência"] : hits > 0 ? ["baixa", "Já caiu"] : null;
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
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 900px)").matches) setNavOpen(false);
  };
  return (
    <LegalRefProvider value={{ slug: course.slug, index: refIndex }}>
      <div className={`legal-course-page lcx2 ${navOpen ? "" : "lcx2--closed"} ${fm.containerClass}`} style={themeStyle(disciplineTheme(course.title))}>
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
          <header className="lcx2-bar">
            <button
              type="button"
              className="lcx2-navbtn"
              aria-expanded={navOpen}
              aria-controls="lcx2-nav"
              onClick={() => setNavOpen((v) => !v)}
              title={navOpen ? "Recolher o menu da lei" : "Abrir o menu da lei"}
            >
              {navOpen ? <PanelLeftClose aria-hidden /> : <PanelLeftOpen aria-hidden />}
            </button>
            <div className="lcx2-title">
              <Link to="/dashboard/material" className="lcx2-crumb">Legislação</Link>
              <h1>{course.title}</h1>
            </div>
            <div className="lcx2-chips">
              {heat && (
                <span className="lcx2-chip" data-heat={heat[0]} title={`${hits} questões das provas da plataforma citam artigos desta lei`}>
                  <Flame aria-hidden /> {heat[1]} · {hits}
                </span>
              )}
              {edital && (
                <span className="lcx2-chip" data-tone="edital" title={`${edital.text}\nCargos: ${edital.cargos.join(", ")}`}>
                  Edital · item {edital.item}
                </span>
              )}
              <span className="lcx2-chip" data-tone="prog" title={`${summary.read} de ${current.length} artigos lidos · ${summary.due} revisões pendentes`}>
                {pct}% lido
              </span>
            </div>
            <nav className="lcx2-tabs" aria-label="Modo de estudo">
              <button type="button" aria-pressed={tab === "learn"} onClick={() => setTab("learn")}>Artigos</button>
              <button type="button" aria-pressed={tab === "application"} onClick={() => setTab("application")}>Revisão</button>
              {videos.length > 0 && (
                <button type="button" aria-pressed={tab === "videos"} onClick={() => setTab("videos")}>Vídeos · {videos.length}</button>
              )}
              <button type="button" aria-pressed={tab === "about"} onClick={() => setTab("about")}>Sobre</button>
            </nav>
            <div className="lcx2-actions">
              {fm.button}
              {integral ? (
                <a href={integral} target="_blank" rel="noopener noreferrer" className="lcx2-full">
                  <ExternalLink aria-hidden /> Lei na íntegra
                </a>
              ) : (
                <Link to="/dashboard/library/$slug" params={{ slug: course.material_slug }} className="lcx2-full">
                  <BookOpen aria-hidden /> Lei na íntegra
                </Link>
              )}
            </div>
          </header>
        )}
        {progress.isError && (
          <p role="alert" className="rounded-xl border p-3 text-sm">
            Não foi possível carregar o progresso.{" "}
            <button className="underline" onClick={() => void progress.refetch()}>
              Tentar novamente
            </button>
          </p>
        )}
        <div className={fm.focus ? "block" : "lcx2-body"}>
          {!fm.focus && (
            <aside id="lcx2-nav" className="lcx2-nav" aria-label="Navegação da lei" hidden={!navOpen}>
              <header className="lcx2-navhead">
                <strong>Artigos</strong>
                <button type="button" onClick={() => setNavOpen(false)} aria-label="Recolher a lista de artigos" title="Recolher">
                  <PanelLeftClose aria-hidden />
                </button>
              </header>
              <input
                className="lcx2-search"
                type="search"
                placeholder="Buscar artigo ou expressão"
                aria-label="Buscar artigo ou expressão"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="lcx2-progress" aria-label="Seu progresso nesta lei">
                <span style={{ "--p": `${pct}%` } as CSSProperties} />
                <small>{summary.read}/{current.length} lidos · {summary.practiced} fixados · {summary.due} revisões</small>
              </div>
              {suggested && (
                <button type="button" className="lcx2-resume" onClick={() => { clearFilters(); goTo(suggested.id); }}>
                  Continuar: {suggested.label} <ChevronRight aria-hidden />
                </button>
              )}
              {hot.length > 0 && (
                <details className="lcx2-fold" open>
                  <summary><Flame aria-hidden /> Mais cobrados{cargo !== "all" ? ` · ${CARGO_LABEL[cargo]}` : ""}</summary>
                  <div className="lcx2-hot">
                    {hot.map(({ art, n }) => {
                      const u = rows.find((r) => r.unit_key === art);
                      return u ? (
                        <button key={art} type="button" data-heat={heatOf(n)} aria-current={selected?.id === u.id ? "true" : undefined} onClick={() => { clearFilters(); goTo(u.id); }} title={`${n} questões das provas citam este artigo`}>
                          {u.label} <small>{n}</small>
                        </button>
                      ) : null;
                    })}
                  </div>
                </details>
              )}
              <details className="lcx2-fold">
                <summary>Filtros{filtering ? " · ativos" : ""} <span>{visible.length}</span></summary>
                <div className="lcx2-filters">
                  <label>
                    Capítulo ou seção
                    <select value={chapter} onChange={(e) => setChapter(e.target.value)}>
                      <option value="all">Todos os blocos</option>
                      {Array.from(new Set(rows.map((row) => row.chapter))).map((name) => (
                        <option key={name} value={name}>{name}</option>
                      ))}
                    </select>
                  </label>
                  <CargoSelect value={cargo} onChange={setCargo} />
                  <label className="lcx2-cb"><input type="checkbox" checked={hotOnly} onChange={(e) => setHotOnly(e.target.checked)} /> Só os que caem em provas</label>
                  <label className="lcx2-cb"><input type="checkbox" checked={dueOnly} onChange={(e) => setDueOnly(e.target.checked)} /> Só revisões pendentes</label>
                  <label className="lcx2-cb"><input type="checkbox" checked={showExcluded} onChange={(e) => setShowExcluded(e.target.checked)} /> Mostrar revogados e vetados</label>
                  {filtering && <button type="button" onClick={clearFilters} className="lcx2-link">Limpar busca e filtros</button>}
                </div>
              </details>
              <nav className="lcx2-list" aria-label="Dispositivos da lei">
                {groups.map((g, gi) => (
                  <details key={`${g.name}-${gi}`} className="lcx2-group" open={groups.length <= 3 || hasSearch || g.items.some((r) => r.id === selected?.id)}>
                    <summary>
                      <span>{g.name}</span>
                      <small>{g.items.filter((r) => statusOf(r) === "read").length}/{g.items.length}</small>
                    </summary>
                    {g.items.map((row) => (
                      <button
                        type="button"
                        key={row.id}
                        data-s={statusOf(row)}
                        aria-current={selected?.id === row.id ? "true" : undefined}
                        onClick={() => goTo(row.id)}
                      >
                        <i aria-hidden />
                        <span className="lcx2-item">
                          <b>{row.label}</b>
                          {hasSearch && (
                            <small>
                              <LibrarySearchMatch text={legalSearchExcerpt(row.body_text, search) || row.chapter} query={search} />
                            </small>
                          )}
                        </span>
                        <CobrancaBadge stat={cobrancaOf(course.slug, row.unit_key)} group={cargo} />
                      </button>
                    ))}
                  </details>
                ))}
                {!visible.length && <p className="lcx2-empty">Nenhum dispositivo neste filtro.</p>}
              </nav>
            </aside>
          )}
          <main className="lcx2-main">
            {tab === "videos" ? (
              <LibraryVideos videos={videos} law={{ slug: course.slug, materialSlug: course.material_slug }} />
            ) : tab === "about" ? (
              <section aria-label="Sobre esta lei" className="lcx2-about">
                <LegalUpdateNotice
                  review={course.legal_review ? { ...course.legal_review, course_slug: undefined } : null}
                  slug={course.material_slug}
                />
                <p>{course.overview.intro}</p>
                <p>
                  <strong>Edital de referência:</strong> {course.overview.contest}. A leitura integral pode ir além do programa do cargo; confira seu edital.
                </p>
                <p className="lcx2-links">
                  {integral && (
                    <a href={integral} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden /> Texto oficial compilado</a>
                  )}
                  <Link to="/dashboard/library/$slug" params={{ slug: course.material_slug }}><BookOpen aria-hidden /> Material completo na Biblioteca</Link>
                </p>
                {userId && <LegalCoverage course={course} units={rows} userId={userId} />}
                <details className="lcx2-fold" open>
                  <summary>Objetivos, atualizações e jurisprudência</summary>
                  <ul>
                    {course.overview.objectives.map((goal) => <li key={goal}>{goal}</li>)}
                  </ul>
                  {course.overview.alerts && <p className="lcx2-alert">{course.overview.alerts}</p>}
                  {course.overview.jurisprudence.map((ref) => (
                    <div key={ref.url} className="lcx2-ref">
                      <strong>{ref.title}</strong>
                      <p>{ref.explanation}</p>
                      {isStudySourceUrl(ref.url) && <a href={ref.url} target="_blank" rel="noopener noreferrer">Conferir no tribunal</a>}
                    </div>
                  ))}
                  <p className="lcx2-muted">{course.overview.editorial_scope}</p>
                </details>
              </section>
            ) : tab === "application" ? (
              <section className="lcx2-review" aria-label="Revisão geral da lei">
                <p className="lcx2-muted">Responda, confira os erros e volte aos artigos em que teve dificuldade.</p>
                {material.isPending ? (
                  <Skeleton className="h-64" />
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
            ) : progress.isPending ? (
              <Skeleton className="h-80 rounded-xl" />
            ) : selected && userId && !progress.isError ? (
              <UnitLesson
                cargo={cargo}
                key={`${userId}:${selected.id}`}
                unit={selected}
                law={course.slug}
                materialSlug={course.material_slug}
                practiceMaterial={material.data ?? undefined}
                references={course.overview.jurisprudence.filter((ref) => ref.articles.includes(selected.label))}
                progress={byId.get(selected.id)}
                userId={userId}
                highlightPar={selected.unit_key === art ? par : undefined}
                searchQuery={hasSearch ? search : selected.unit_key === art ? find : undefined}
                onPrev={() => {
                  const index = navigationRows.findIndex((row) => row.id === selected.id);
                  if (navigationRows[index - 1]) setSelectedId(navigationRows[index - 1]!.id);
                }}
                onNext={() => {
                  const index = navigationRows.findIndex((row) => row.id === selected.id);
                  if (navigationRows[index + 1]) setSelectedId(navigationRows[index + 1]!.id);
                }}
              />
            ) : (
              !selected && (
                <div role="status" className="surface-card p-6">
                  <p>Nenhum artigo corresponde à busca e aos filtros nesta lei.</p>
                  <button type="button" className="mt-3 underline" onClick={clearFilters}>Limpar busca e filtros</button>
                </div>
              )
            )}
          </main>
        </div>
      </div>
    </LegalRefProvider>
  );
}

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
  onNext,
  onPrev,
}: {
  searchQuery?: string | undefined;
  highlightPar?: string | undefined;
  unit: LegalUnit;
  law: string;
  materialSlug: string;
  practiceMaterial?: StudyMaterial | undefined;
  references: LegalCourse["overview"]["jurisprudence"];
  progress: LegalProgress | undefined;
  userId: string;
  onNext: () => void;
  onPrev?: () => void;
  cargo: CargoGroup | "all";
}) {
  const caveat = legalStudyCaveat(law, unit.unit_key);
  const queryClient = useQueryClient();
  // o texto oficial vem primeiro: o aluno lê a norma, depois a explicação, depois pratica
  const [step, setStep] = useState<"entender" | "texto" | "fixar">("texto");
  const [practiceOpened, setPracticeOpened] = useState(false);
  useEffect(() => {
    if (step === "fixar") setPracticeOpened(true);
  }, [step]);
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
  return (
    <article id="dispositivo-aberto" className="surface-card scroll-mt-4 space-y-5 p-5 sm:p-7">
      <header className="border-b pb-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {unit.chapter}
        </p>
        <h2 className="mt-1 text-2xl font-bold sm:text-3xl">{unit.label}</h2>
      </header>
      {searchQuery && (
        <aside
          className="rounded-xl border border-sky-300 bg-sky-50 p-4 text-sm dark:bg-sky-950/30"
          aria-label="Trecho encontrado na busca"
        >
          <p className="font-semibold">Resultado nesta matéria · {unit.label}</p>
          <p className="mt-2 whitespace-pre-wrap leading-7">
            <LibrarySearchMatch
              text={bodyExcerpt || explanationExcerpt || `${unit.label} · ${unit.chapter}`}
              query={searchQuery}
            />
          </p>
          <Button
            variant="outline"
            className="mt-3"
            onClick={() => setStep(bodyMatch ? "texto" : "entender")}
          >
            {bodyMatch ? "Ver no texto oficial" : "Ver a explicação"}
          </Button>
        </aside>
      )}
      {unit.content_status !== "excluded" && (
        <CobrancaCard stat={cobrancaOf(law, unit.unit_key)} group={cargo} />
      )}
      {unit.content_status === "excluded" ? (
        <p className="rounded-xl border border-amber-500 p-4 text-sm">
          Este dispositivo está vetado, revogado ou sem redação ativa no texto compilado. Não
          integra o progresso de estudo das regras vigentes. Consulte o ato modificador na fonte
          oficial.
        </p>
      ) : (
        <>
          <nav
              className="grid grid-cols-1 gap-1 rounded-xl border bg-card p-1 sm:grid-cols-3"
            aria-label="Passos de estudo deste artigo"
          >
            {(
              [
                [
                  "texto",
                  "1",
                  "Texto oficial",
                  "Com grifos e dicas dos termos",
                  "from-emerald-500 to-teal-600",
                ],
                [
                  "entender",
                  "2",
                  "Explicação didática",
                  "Entenda a regra e os exemplos",
                  "from-sky-500 to-amber-600",
                ],
                [
                  "fixar",
                  "3",
                  "Praticar",
                  "Até 20 questões deste artigo",
                  "from-amber-500 to-orange-600",
                ],
              ] as const
            ).map(([id, n, title, sub, grad]) => (
              <button
                key={id}
                type="button"
                aria-current={step === id ? "step" : undefined}
                onClick={() => {
                  setStep(id);
                }}
                className={`flex min-h-11 items-center gap-2 rounded-lg p-2 text-left text-xs sm:p-3 ${step === id ? "bg-primary text-primary-foreground shadow-sm" : "hover:bg-card"}`}
              >
                <span
                  className={`hidden h-7 w-7 shrink-0 sm:grid place-items-center rounded-full text-xs font-bold ${step === id ? "bg-white/25" : "bg-muted"}`}
                >
                  {n}
                </span>
                <span>
                  <span className="block text-xs font-bold sm:text-sm">{title}</span>
                  <span
                    className={`hidden text-xs sm:block ${step === id ? "text-primary-foreground/80" : "text-muted-foreground"}`}
                  >
                    {sub}
                  </span>
                </span>
              </button>
            ))}
          </nav>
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
                <p className="rounded-xl border border-dashed p-4 text-sm text-muted-foreground">
                  A explicação deste artigo ainda está em preparação. Releia o texto oficial no
                  passo 1.
                </p>
              )}
              <MaterialSignature />
              <div className="flex justify-between gap-2">
                <Button variant="outline" onClick={() => setStep("texto")}>
                  ← Texto oficial
                </Button>
                <Button
                  onClick={() => setStep("fixar")}
                >
                  Praticar →
                </Button>
              </div>
            </>
          )}
          {step === "texto" && (
            <>
              <div
                className={
                  unit.unit_key.startsWith("anexo-") ? "library-body overflow-x-auto" : undefined
                }
              >
                <LegalStudyReading
                  source={unit.body_text}
                  markdown={unit.unit_key.startsWith("anexo-")}
                  highlightPar={highlightPar}
                  searchQuery={searchQuery}
                />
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
              <MaterialSignature />
              {step === "texto" && (
                <div className="flex justify-end">
                  <Button onClick={() => setStep("entender")}>Entender →</Button>
                </div>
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
            </div>
          )}
          {step === "fixar" && (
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
          )}
          <details className="rounded-lg border px-3 py-2 text-sm" open={!!notes}>
            <summary className="cursor-pointer font-medium">Minhas anotações</summary>
            <textarea
              aria-label="Minhas anotações"
              maxLength={4000}
              className="mt-2 min-h-20 w-full rounded-lg border bg-background p-2 text-sm"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </details>
          <div className="flex flex-wrap items-center gap-2 border-t pt-4">
            <Button disabled={busy} onClick={() => void save("read")}>
              Marcar como lido e salvar
            </Button>
            {onPrev && (
              <Button variant="outline" onClick={onPrev}>
                ← Artigo anterior
              </Button>
            )}
            <Button variant="outline" onClick={onNext}>
              Próximo artigo →
            </Button>
          </div>
          {progress?.due_at && (
            <p className="text-xs text-muted-foreground">
              Próxima revisão:{" "}
              {acreDate(progress.due_at).toLocaleString("pt-BR", {
                timeZone: "America/Rio_Branco",
              })}
            </p>
          )}
        </>
      )}
    </article>
  );
}
