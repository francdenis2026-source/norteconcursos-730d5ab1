import { looseMatch } from "@/lib/tolerantWords";
import { useMediaCatalog } from "@/lib/mediaStore";
import { relatedVideos } from "@/lib/relatedVideos";
import { disciplinePracticeSearch } from "@/lib/practiceLink";
import { AreaHint } from "@/components/ui/area-hint";
import { subjectDescription } from "@/lib/areaDescriptions";
import { TRACKS } from "@/data/tracks";
import { tracksOf } from "@/lib/disciplineHub";
import { acreDate } from "@/lib/acreTime";
import { matchesTopicFilter, scopedTopic, topicLabels } from "@/lib/filterTaxonomy";
import { useEffect, useMemo, useRef, useState } from "react";
import { disciplineTheme, themeStyle } from "@/lib/disciplineTheme";
import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { panelOnlyLink } from "@/lib/panelOnly";
import { ESTUDO_PCAC_INDEX } from "@/data/estudoPcAcIndex";
import {
  ArrowRight,
  BookMarked,
  Check,
  ChevronDown,
  Library,
  MapPin,
  PlayCircle,
  SearchX,
} from "lucide-react";
import { useAuthStatus } from "@/hooks/useDashboard";
import { LockedState, PageHero, HeroStat } from "@/components/dashboard/PageHero";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { compareMaterialRevision } from "@/lib/legalChronology";
import { materialLawSlug } from "@/lib/legalLibrary";
import {
  librarySearchText,
  identifyingLibraryLaws,
  libraryLawResultTitle,
} from "@/lib/librarySearch";
import { useContentSearch } from "@/lib/contentSearch";
import { scopeLibraryMaterials, matchingLibraryMaterials } from "@/lib/librarySearchScope";
import { LibrarySearchMatch } from "@/components/library/LibrarySearchMatch";
import { StudyPriorityBadges } from "@/components/library/StudyPriorityBadges";
import { LibraryNavigation } from "@/components/library/LibraryNavigation";
import { ContentSearchResults } from "@/components/library/ContentSearchResults";
import { BackToPlan } from "@/components/cronograma/BackToPlan";
import { BackToEdital } from "@/components/pcAcreVerticalizado/BackToEdital";
import {
  UpdatedStudyCollections,
  COURSES,
  COURSE_ICONS,
  type Course,
} from "@/components/dashboard/UpdatedStudyCollections";
import { canonicalSubject } from "@/lib/subjects";
import { StartHere } from "@/components/library/StartHere";
import {
  libraryArea,
  libraryCollection,
  libraryDiscipline,
  libraryDisciplines,
  libraryTopic,
  libraryTone,
  type LibraryArea,
} from "@/lib/libraryOrganization";
import { LibraryExplorer } from "@/components/library/LibraryExplorer";
import { libraryShelves } from "@/lib/libraryShelves";
import { useLegalCourses } from "@/lib/legalCourses";
import { ContranLibraryLink } from "@/components/library/ContranLibraryLink";
import {
  readSlugs,
  useStudyMaterialList,
  useLibrarySearchContent,
  type StudyMaterialSummary,
} from "@/lib/studyMaterials";

const TRILHA_BY_DISCIPLINE = new Map<string, Course>(
  COURSES.map((course) => [canonicalSubject(course.title), course]),
);

function guiaDisciplineName(guia?: string): string | undefined {
  if (!guia) return undefined;
  const course = COURSES.find((c) => c.id === guia);
  return course ? canonicalSubject(course.title) : undefined;
}

export const Route = createFileRoute("/dashboard/library/")({
  component: LibraryIndex,
  beforeLoad: ({ search }) => {
    const panel = panelOnlyLink(search.guia, search.q) ?? panelOnlyLink(search.discipline, search.q);
    if (panel) throw redirect({ to: "/dashboard/painel-investigador", search: panel as never, replace: true });
  },
  validateSearch: (
    s: Record<string, unknown>,
  ): {
    q?: string | undefined;
    back?: string | undefined;
    collection?: "laws" | "subjects";
    guia?: string | undefined;
    discipline?: string | undefined;
  } => ({
    collection: s["collection"] === "subjects" ? "subjects" : "laws",
    guia: typeof s["guia"] === "string" ? s["guia"] : undefined,
    q: typeof s["q"] === "string" || typeof s["q"] === "number" ? String(s["q"]) : undefined,
    back: typeof s["back"] === "string" ? s["back"] : undefined,
    discipline: typeof s["discipline"] === "string" ? s["discipline"] : undefined,
  }),
  head: () => ({ meta: [{ title: "Biblioteca | Norte Concurso" }] }),
});

/** Arquivologia não tem material próprio aqui: aparece na lista e abre as aulas do Painel do Investigador. */
const PANEL_SUBJECT = "Arquivologia";
const PANEL_LESSONS = ESTUDO_PCAC_INDEX["arquivologia"] ?? [];
const plain = (v: string) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const PANEL_TEXT = plain([PANEL_SUBJECT, ...PANEL_LESSONS.map((l) => l.title)].join(" "));

function LibraryIndex() {
  const { user, isLoading: authLoading } = useAuthStatus();
  const signedIn = !!user && user.id !== "demo-user";
  const { data, isPending, isError, refetch } = useStudyMaterialList(signedIn);
  // Os parâmetros do link são lidos e depois apagados da barra de endereço. Sem guardar o que chegou,
  // a limpeza da URL reiniciava os filtros e a matéria aberta por um link (ex.: do Mapa IDECAN) sumia.
  const linkSearch = Route.useSearch();
  const seed = useRef(linkSearch);
  if (
    linkSearch.collection === "subjects" ||
    linkSearch.q ||
    linkSearch.back ||
    linkSearch.guia ||
    linkSearch.discipline
  )
    seed.current = linkSearch;
  const {
    q: initialQuery,
    back,
    collection: initialCollection = "laws",
    guia,
    discipline: initialDiscipline,
  } = seed.current;
  const navigate = Route.useNavigate();
  // Matéria aberta por um link (ex.: um cartão da área Material): "voltar" retorna àquela tela.
  // Matéria escolhida aqui mesmo: "voltar" retorna à lista de matérias desta página.
  const enteredFocused = useRef(!!(initialDiscipline || guia));
  const [query, setQuery] = useState(initialQuery ?? "");
  const [area, setArea] = useState<LibraryArea>("all");
  const [discipline, setDiscipline] = useState<string>(
    initialDiscipline ?? guiaDisciplineName(guia) ?? "all",
  );
  const [contest, setContest] = useState<string>("all");
  const [topic, setTopic] = useState("all");
  const [law, setLaw] = useState("all");
  const [collection, setCollection] = useState(initialCollection);
  // Trocar de coleção (Leis / Demais disciplinas) não deve escrever na URL;
  // os parâmetros iniciais (vindos de um link) são lidos uma vez e removidos
  // da barra de endereço.
  useEffect(() => {
    if (initialCollection !== "laws" || initialQuery || back || guia || initialDiscipline)
      void navigate({ search: {}, replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só na montagem
  }, []);
  const lawsOnly = collection === "laws";
  const restoredFilters = useRef(false);
  const filterKey = `library-filters:v3:${collection}:${user?.id}:${initialQuery ?? ""}:${back ?? ""}:${initialDiscipline ?? ""}`;
  useEffect(() => {
    restoredFilters.current = false;
    try {
      const raw = sessionStorage.getItem(filterKey);
      const saved = raw ? JSON.parse(raw) : null;
      if (
        saved &&
        [saved.query, saved.area, saved.discipline, saved.contest, saved.topic].every(
          (v) => typeof v === "string",
        )
      ) {
        setQuery(saved.query);
        setArea(
          initialDiscipline
            ? "all"
            : lawsOnly
              ? ["all", "law", "legislation"].includes(saved.area)
                ? saved.area
                : "all"
              : ["all", "general"].includes(saved.area)
                ? saved.area
                : "all",
        );
        setDiscipline(initialDiscipline ?? guiaDisciplineName(guia) ?? saved.discipline);
        setContest(saved.contest);
        setTopic(saved.topic);
        setLaw(typeof saved.law === "string" ? saved.law : "all");
      } else {
        setQuery(initialQuery ?? "");
        setArea("all");
        setDiscipline(initialDiscipline ?? guiaDisciplineName(guia) ?? "all");
        setContest("all");
        setTopic("all");
        setLaw("all");
      }
    } catch {
      /* Session storage is optional. */
    }
    restoredFilters.current = true;
  }, [filterKey, initialQuery, initialDiscipline, lawsOnly, guia]);
  useEffect(() => {
    if (!restoredFilters.current) return;
    try {
      sessionStorage.setItem(
        filterKey,
        JSON.stringify({ query, area, discipline, contest, topic, law }),
      );
    } catch {
      /* Session storage is optional. */
    }
  }, [filterKey, query, area, discipline, contest, topic, law]);
  const lawMatches = useMemo(() => identifyingLibraryLaws(query), [query]);
  const content = useLibrarySearchContent(
    signedIn && query.trim().length >= 2 && !lawMatches.length,
    user?.id,
  );
  const [read, setRead] = useState<Set<string>>(new Set());

  useEffect(() => setRead(readSlugs()), []);

  const items = useMemo(
    () => (data ?? []).filter((item) => libraryCollection(item) === collection),
    [data, collection],
  );
  const unifiedSubjects = useMemo(() => {
    if (lawsOnly) return [];
    const map = new Map<string, { name: string; materialsCount: number; course?: Course }>();
    for (const [name, list] of libraryDisciplines(items)) {
      const course = TRILHA_BY_DISCIPLINE.get(name);
      map.set(name, course ? { name, materialsCount: list.length, course } : { name, materialsCount: list.length });
    }
    for (const course of COURSES) {
      const name = canonicalSubject(course.title);
      if (!map.has(name)) map.set(name, { name, materialsCount: 0, course });
    }
    return [...map.values()].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }, [items, lawsOnly]);
  const matchedCourse = !lawsOnly ? TRILHA_BY_DISCIPLINE.get(discipline) : undefined;
  const areaItems = useMemo(
    () => items.filter((item) => area === "all" || libraryArea(item) === area),
    [items, area],
  );
  const disciplines = useMemo(() => libraryDisciplines(areaItems), [areaItems]);
  const topics = useMemo(
    () =>
      topicLabels(
        areaItems
          .filter(
            (item) =>
              (discipline === "all" || libraryDiscipline(item) === discipline) &&
              (contest === "all" || item.contest_name === contest),
          )
          .map((item) => scopedTopic(libraryDiscipline(item), libraryTopic(item))),
      ).sort((a, b) => a.localeCompare(b, "pt-BR")),
    [areaItems, discipline, contest],
  );
  const searchIndex = useMemo(() => {
    const byId = new Map(content.data?.map((row) => [row.id, row]));
    return new Map(items.map((item) => [item.id, librarySearchText(item, byId.get(item.id))]));
  }, [items, content.data]);
  const contests = useMemo(
    () =>
      Array.from(
        new Set(items.map((item) => item.contest_name).filter((n): n is string => !!n)),
      ).sort((a, b) => a.localeCompare(b, "pt-BR")),
    [items],
  );

  const lawOptions = useMemo(() => {
    const scoped = scopeLibraryMaterials(items, { area, discipline, contest, topic, law: "all" });
    return [...new Set(scoped.map(materialLawSlug).filter((slug): slug is string => !!slug))]
      .map((slug) => ({ slug, title: libraryLawResultTitle(slug) }))
      .sort((a, b) => a.title.localeCompare(b.title, "pt-BR"));
  }, [items, area, discipline, contest, topic]);
  const scopedItems = useMemo(
    () => scopeLibraryMaterials(items, { area, discipline, contest, topic, law }),
    [items, area, discipline, contest, topic, law],
  );
  const allowedLaws = useMemo(
    () =>
      [
        ...new Set(scopedItems.map(materialLawSlug).filter((slug): slug is string => !!slug)),
      ].sort(),
    [scopedItems],
  );
  const articleSearch = useContentSearch(
    query,
    signedIn ? user?.id : undefined,
    allowedLaws,
    !lawMatches.length,
  );
  const visible = useMemo(
    () => matchingLibraryMaterials(scopedItems, query, searchIndex, articleSearch.data ?? []),
    [scopedItems, query, searchIndex, articleSearch.data],
  );

  const visibleGroups = useMemo(
    () =>
      libraryDisciplines(visible)
        .map(
          ([name, list]) =>
            [name, [...list].sort(compareMaterialRevision)] as [string, StudyMaterialSummary[]],
        )
        .sort((a, b) => compareMaterialRevision(a[1][0]!, b[1][0]!)),
    [visible],
  );
  const focused = discipline !== "all";
  const courses = useLegalCourses(signedIn && lawsOnly ? user?.id : undefined);
  const shelves = useMemo(() => {
    const list = libraryShelves(visible, courses.data ?? []);
    // Matérias que só têm roteiro de aulas também aparecem, desde que nada esteja filtrado.
    const known = new Set(list.map((shelf) => shelf.name));
    const untouched = !query.trim() && topic === "all" && contest === "all";
    const inPanel = !lawsOnly && area === "all" && law === "all" && topic === "all" && contest === "all" && PANEL_TEXT.includes(plain(query))
      ? [{ name: PANEL_SUBJECT, laws: [], materials: [] }] : [];
    if (!untouched) return [...inPanel, ...list];
    return [...list, ...inPanel, ...unifiedSubjects.filter((s) => !known.has(s.name)).map((s) => ({ name: s.name, laws: [], materials: [] }))]
          .sort((a, b) => (lawsOnly ? 0 : a.name.localeCompare(b.name, "pt-BR")));
  }, [visible, courses.data, unifiedSubjects, query, topic, contest, law, area, lawsOnly]);
  const lessons = useMemo(
    () =>
      new Map<string, { count: number; titles: string[]; panel?: { d: string; ids: string[] } }>([
        [PANEL_SUBJECT, { count: PANEL_LESSONS.length, titles: PANEL_LESSONS.map((l) => l.title), panel: { d: "arquivologia", ids: PANEL_LESSONS.map((l) => l.id) } }],
        ...unifiedSubjects.flatMap(({ name, course }) =>
          course ? [[name, { count: course.lessons.length, titles: course.lessons.map((l) => l.title) }] as [string, { count: number; titles: string[] }]] : [],
        ),
      ]),
    [unifiedSubjects],
  );
  const subjectItems = items.filter((item) => !focused || libraryDiscipline(item) === discipline);
  const { catalog: mediaCatalog } = useMediaCatalog();
  // Para cada aula: materiais, videoaulas e prática do mesmo assunto, dentro da própria aula.
  const lessonExtras = useMemo(
    () => (lessonTitle: string) => {
      const subject = lessonTitle.replace(/^\d+\s*[·.-]\s*/, "");
      return {
        materials: subjectItems
          .filter((m) => looseMatch(`${m.title} ${m.topic_label} ${m.summary ?? ""}`, subject))
          .slice(0, 4)
          .map((m) => ({ slug: m.slug, title: m.title })),
        videos: relatedVideos(mediaCatalog, discipline, subject, 3),
        practice: disciplinePracticeSearch(discipline) as Record<string, unknown>,
      };
    },
    [subjectItems, mediaCatalog, discipline],
  );
  const searching =
    focused ||
    area !== "all" ||
    query.trim() !== "" ||
    contest !== "all" ||
    topic !== "all" ||
    law !== "all";
  const resetFilters = () => {
    setQuery("");
    setArea("all");
    setContest("all");
    setTopic("all");
    setLaw("all");
  };
  const leaveSubject = () => {
    try {
      sessionStorage.removeItem(filterKey);
    } catch {
      /* Session storage is optional. */
    }
    resetFilters();
    setDiscipline("all");
    if (enteredFocused.current) {
      enteredFocused.current = false;
      // Índice da entrada no histórico do roteador: maior que zero = há uma tela anterior no app.
      const index = (window.history.state as { __TSR_index?: number } | null)?.__TSR_index ?? 0;
      if (index <= 0) return false; // sem tela anterior no app: o link segue para Material
      window.history.back();
      return true;
    }
    document.getElementById("dashboard-content")?.scrollTo({ top: 0 });
    window.scrollTo({ top: 0 });
    return true;
  };
  const readCount = subjectItems.filter((item) => read.has(item.slug)).length;

  if (!authLoading && !signedIn) {
    return (
      <LockedState
        image="study-desk"
        title={
          <>
            {lawsOnly ? (
              <>
                Legislação e <em>súmulas</em>
              </>
            ) : (
              <>
                Materiais por <em>disciplina</em>
              </>
            )}
          </>
        }
        description="Entre na sua conta para ler os resumos por matéria, ligados ao edital do seu concurso."
      />
    );
  }

  if (!focused && !isError && (isPending || items.length > 0))
    return (
      <div className="nc-learning-workspace material-library">
        <BackToPlan back={back} topic={initialQuery} />
        <BackToEdital back={back} />
        <LibraryExplorer
          key={collection}
          collection={collection}
          onCollection={(value) => {
            resetFilters();
            setCollection(value);
          }}
          shelves={shelves}
          lessons={lessons}
          read={read}
          loading={isPending || (lawsOnly && courses.isLoading)}
          total={items.length}
          readCount={readCount}
          count={visible.length}
          searching={!lawMatches.length && ((query.trim().length >= 2 && content.isPending) || articleSearch.isFetching)}
          query={query}
          onQuery={setQuery}
          area={area}
          onArea={(value) => {
            setArea(value);
            setTopic("all");
            setLaw("all");
          }}
          topic={topic}
          topics={topics}
          onTopic={(value) => {
            setTopic(value);
            setLaw("all");
          }}
          law={law}
          laws={lawOptions}
          onLaw={setLaw}
          contest={contest}
          contests={contests}
          onContest={(value) => {
            setContest(value);
            setTopic("all");
            setLaw("all");
          }}
          onReset={resetFilters}
          onSubject={(name) => {
            resetFilters();
            setDiscipline(name);
          }}
          start={lawsOnly && user ? <StartHere userId={user.id} /> : undefined}
          articleCount={articleSearch.data?.length ?? 0}
          articles={
            user && allowedLaws.length > 0 && !lawMatches.length ? (
              <ContentSearchResults query={query} userId={user.id} result={articleSearch} />
            ) : undefined
          }
          contran={
            lawsOnly ? <ContranLibraryLink area={area} discipline="all" contest={contest} topic={topic} query={query} /> : undefined
          }
          notice={
            content.isError || courses.isError ? (
              <p role="alert" className="lx-alert">
                {courses.isError ? "As leis artigo por artigo não carregaram." : "A busca nos textos não carregou; títulos e assuntos continuam disponíveis."}{" "}
                <button type="button" onClick={() => void (courses.isError ? courses.refetch() : content.refetch())}>
                  Tentar novamente
                </button>
              </p>
            ) : undefined
          }
        />
      </div>
    );

  return (
    <div
      className={`nc-learning-workspace material-library space-y-4 pb-8 ${focused ? "ak-themed" : ""}`}
      style={focused ? themeStyle(disciplineTheme(discipline)) : undefined}
    >
      <BackToPlan back={back} topic={initialQuery} />
      <BackToEdital back={back} />
      {focused ? (
        <header className={`library-focus ak-themed-head library-tone-${libraryTone(discipline)}`}>
          {enteredFocused.current ? (
            <Link
              to="/dashboard/material"
              className="library-focus__back"
              onClick={(event) => {
                if (leaveSubject()) event.preventDefault();
              }}
            >
              ← Voltar
            </Link>
          ) : (
            <button type="button" className="library-focus__back" onClick={() => leaveSubject()}>
              ← Todas as matérias
            </button>
          )}
          <div className="library-focus__identity">
            <div>
              <p className="library-eyebrow">Biblioteca · Material didático</p>
              <h1>{discipline}</h1>
              <p>
                Escolha um assunto para abrir a leitura, as explicações e os exercícios disponíveis.
              </p>
            </div>
            <div className="library-focus__counts" aria-label="Resumo da disciplina">
              <span>
                <strong>{isPending ? "—" : subjectItems.length}</strong> materiais
              </span>
              <span>
                <strong>{readCount}</strong> lidos
              </span>
            </div>
          </div>
        </header>
      ) : null}
      {discipline !== "all" &&
        tracksOf(discipline, TRACKS).map((track) => (
          <Link
            key={track.slug}
            to="/dashboard/trilhas"
            search={{ t: track.slug }}
            className="flex min-h-12 flex-wrap items-center justify-between gap-2 rounded-xl border bg-card px-4 py-3 text-sm"
          >
            <span>
              <strong>Roteiro de {track.title}</strong>
              <span className="ml-2 text-muted-foreground">Materiais na sequência de estudo</span>
            </span>
            <span className="font-semibold text-primary">Abrir roteiro →</span>
          </Link>
        ))}

      <div id="library-tabpanel" className="library-tabpanel">
      {!lawsOnly && focused && matchedCourse && (
        <section aria-labelledby="library-roteiro" className="library-roteiro">
          <header className="library-section-head">
            <h2 id="library-roteiro">Roteiro de aulas</h2>
            <p>Estude em ordem: cada aula traz teoria, aplicação e verificação, com materiais, videoaulas e questões do assunto ao final.</p>
          </header>
          <UpdatedStudyCollections
            onlyCourseId={matchedCourse.id}
            storageScope={user?.id ?? "anonymous"}
            lessonExtras={lessonExtras}
          />
        </section>
      )}
      <div className="space-y-4">
      {!lawsOnly && focused && matchedCourse && !isPending && items.length > 0 && (
        <header className="library-section-head">
          <h2 id="library-materiais">Todos os materiais da disciplina</h2>
          <p>Guias, resumos e leituras publicados. Use a busca para ir direto a um assunto.</p>
        </header>
      )}
      {isPending && signedIn ? (
        <div className="space-y-3">
          {[0, 1, 2, 3, 4].map((n) => (
            <Skeleton key={n} className="h-20 rounded-2xl" />
          ))}
        </div>
      ) : isError ? (
        <Empty
          title="Não foi possível carregar a biblioteca"
          text="Tente novamente em instantes."
          action={
            <Button variant="outline" onClick={() => refetch()}>
              Tentar novamente
            </Button>
          }
        />
      ) : items.length === 0 ? (
        <Empty
          title="A biblioteca está sendo montada"
          text="Os primeiros materiais estão em revisão e aparecem aqui assim que forem publicados. Enquanto isso, estude pelo edital eletrônico."
          action={
            <Button asChild>
              <Link to="/dashboard/edital">Abrir o edital eletrônico</Link>
            </Button>
          }
        />
      ) : (
        <>
          <LibraryNavigation
            items={subjectItems}
            query={query}
            onQuery={setQuery}
            discipline={discipline}
            topic={topic}
            onTopic={(value) => {
              setTopic(value);
              setLaw("all");
            }}
            law={law}
            onLaw={lawsOnly ? setLaw : undefined}
            laws={lawOptions}
            topics={topics}
            count={visible.length}
            searchingContent={
              !lawMatches.length &&
              ((query.trim().length >= 2 && content.isPending) || articleSearch.isFetching)
            }
            onReset={resetFilters}
          />
          {signedIn && user && allowedLaws.length > 0 && !lawMatches.length && (
            <ContentSearchResults query={query} userId={user.id} result={articleSearch} />
          )}
          {content.isError && query.trim().length >= 2 && (
            <p role="alert" className="rounded-xl border p-4 text-sm">
              A busca nos textos não carregou; títulos e assuntos continuam disponíveis.{" "}
              <button className="cursor-pointer underline" onClick={() => void content.refetch()}>
                Tentar novamente
              </button>
            </p>
          )}

          {visible.length === 0 ? (
            <Empty
              icon={SearchX}
              title={
                !lawMatches.length &&
                ((query.trim().length >= 2 && content.isPending) || articleSearch.isFetching)
                  ? "Pesquisando o conteúdo…"
                  : "Nada encontrado"
              }
              text={
                !lawMatches.length &&
                ((query.trim().length >= 2 && content.isPending) || articleSearch.isFetching)
                  ? "Aguarde a busca nos textos das leis e dos guias publicados."
                  : "Nenhum material combina com essa busca. Tente outro termo ou limpe o filtro."
              }
              action={
                <Button variant="outline" onClick={resetFilters}>
                  Limpar filtros
                </Button>
              }
            />
          ) : (
            visibleGroups.map(([name, list], index) => (
              <DisciplineSection
                key={name}
                name={name}
                list={list}
                read={read}
                query={query}
                defaultOpen={
                  discipline !== "all" || searching || index === 0 || visible.length <= 12
                }
              />
            ))
          )}
        </>
      )}
      </div>
      </div>
    </div>
  );
}

function DisciplineSection({
  name,
  list,
  read,
  defaultOpen,
  query,
}: {
  name: string;
  list: StudyMaterialSummary[];
  read: Set<string>;
  defaultOpen: boolean;
  query: string;
}) {
  const ordered = useMemo(
    () =>
      [...list].sort(
        (a, b) =>
          (a.sort_order ?? 0) - (b.sort_order ?? 0) || a.title.localeCompare(b.title, "pt-BR"),
      ),
    [list],
  );
  const position = new Map(ordered.map((item, index) => [item.slug, index + 1]));
  const groups = useMemo(() => {
    const byTopic = new Map<string, StudyMaterialSummary[]>();
    for (const item of ordered) {
      const label = libraryTopic(item) || "Fundamentos e revisão";
      const list = byTopic.get(label) ?? [];
      list.push(item);
      byTopic.set(label, list);
    }
    return [...byTopic].map(([label, items]) => ({ label, items }));
  }, [ordered]);
  const done = ordered.filter((item) => read.has(item.slug)).length;
  const next = ordered.find((item) => !read.has(item.slug));
  const percent = ordered.length ? Math.round((done / ordered.length) * 100) : 0;

  return (
    <details
      open={defaultOpen}
      className={`group library-subject library-tone-${libraryTone(name)}`}
    >
      <summary className="library-subject__heading">
        <div className="min-w-0 flex-1">
          <AreaHint side="top" align="start" description={subjectDescription(name)}>
            <h2 className="library-discipline-title">{name}</h2>
          </AreaHint>
          <p className="text-xs text-muted-foreground">
            {ordered.length} {ordered.length === 1 ? "material" : "materiais"} · {done} lido
            {done === 1 ? "" : "s"}
          </p>
        </div>
        <div className="flex w-full items-center gap-3 sm:w-64">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div className="h-full rounded-full bg-emerald-500" style={{ width: `${percent}%` }} />
          </div>
          <span className="w-9 text-right text-xs font-bold text-muted-foreground">{percent}%</span>
        </div>
        <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
      </summary>
      <div className="space-y-5 border-t px-5 pb-5 pt-4">
        {next && ordered.length > 1 && (
          <Link
            to="/dashboard/library/$slug"
            params={{ slug: next.slug }}
            className="flex items-center gap-3 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-800 transition hover:bg-emerald-100 dark:bg-emerald-950/30 dark:text-emerald-200"
          >
            <PlayCircle className="h-5 w-5 shrink-0" />
            <span className="min-w-0">
              {done ? "Continuar de onde parou" : "Começar por aqui"}:{" "}
              <span className="font-semibold">{next.title}</span>
            </span>
            <ArrowRight className="ml-auto h-4 w-4 shrink-0" />
          </Link>
        )}
        {groups.map((group) => (
          <div key={group.label} className="space-y-2">
            <h3 className="library-topic-heading">
              <AreaHint
                side="top"
                align="start"
                title={group.label}
                description={`${group.items.filter((item) => read.has(item.slug)).length} de ${group.items.length} lidos.`}
              >
                <span>{group.label}</span>
              </AreaHint>
              <span>
                {group.items.length} {group.items.length === 1 ? "material" : "materiais"}
              </span>
            </h3>
            <ol className="library-topic-list">
              {group.items.map((item) => (
                <MaterialRow
                  key={item.id}
                  item={item}
                  number={position.get(item.slug) ?? 0}
                  isRead={read.has(item.slug)}
                  query={query}
                />
              ))}
            </ol>
          </div>
        ))}
      </div>
    </details>
  );
}

function MaterialRow({
  item,
  number,
  isRead,
  query,
}: {
  item: StudyMaterialSummary;
  number: number;
  isRead: boolean;
  query: string;
}) {
  return (
    <li>
      <Link
        to="/dashboard/library/$slug"
        params={{ slug: item.slug }}
        className="group/row library-material-row"
      >
        <span
          className={cn(
            "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-black",
            isRead
              ? "bg-emerald-500 text-white"
              : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
          )}
          aria-label={isRead ? "Já lido" : `Passo ${number}`}
        >
          {isRead ? <Check className="h-4 w-4" /> : number}
        </span>
        <span className="min-w-0 flex-1">
          <span className="library-material-topic">
            <LibrarySearchMatch text={item.topic_label} query={query} />
          </span>
          <StudyPriorityBadges
            contestName={item.contest_name}
            discipline={item.discipline}
            topic={`${item.topic_label} ${item.title}`}
            className="mt-1"
          />
          <strong className="block text-sm leading-snug">
            <LibrarySearchMatch text={item.title} query={query} />
          </strong>
          {item.summary && (
            <span className="mt-0.5 line-clamp-1 block text-xs text-muted-foreground" title={item.updated_at ? `Atualizado em ${acreDate(item.updated_at).toLocaleDateString("pt-BR", { timeZone: "America/Rio_Branco" })}` : undefined}>
              <LibrarySearchMatch text={item.summary} query={query} />
            </span>
          )}
        </span>
        <ArrowRight className="library-material-arrow mt-1 h-4 w-4 shrink-0 transition group-hover/row:translate-x-0.5" />
      </Link>
    </li>
  );
}

function Empty({
  icon: Icon = Library,
  title,
  text,
  action,
}: {
  icon?: typeof Library;
  title: string;
  text: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="surface-card library-empty">
      <span className="metric-tile__icon h-12 w-12 rounded-2xl">
        <Icon />
      </span>
      <div>
        <p className="font-semibold">{title}</p>
        <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">{text}</p>
      </div>
      {action}
    </div>
  );
}
