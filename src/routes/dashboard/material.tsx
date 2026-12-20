import { PanelTools } from "@/components/dashboard/PanelTools";
import { PcAcEditalLaws } from "@/components/library/PcAcEditalLaws";
import * as React from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Archive,
  Atom,
  BarChart3,
  BookA,
  BookMarked,
  BookOpen,
  Building2,
  Calculator,
  ClipboardCheck,
  ClipboardList,
  Cpu,
  FlaskConical,
  Landmark,
  Languages,
  Library,
  MapPin,
  PenLine,
  PlayCircle,
  Images,
  Scale,
  ScrollText,
  Search,
  X,
  Sigma,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { useAuthStatus } from "@/hooks/useDashboard";
import { readSlugs, useStudyMaterialList } from "@/lib/studyMaterials";
import { LockedState } from "@/components/dashboard/PageHero";
import { Skeleton } from "@/components/ui/skeleton";
import { hubLaws, type SubjectIcon } from "@/lib/materialHub";
import { disciplineCards, disciplineGroup, type DisciplineCard } from "@/lib/disciplineHub";
import { PCAC_BLOCKS, pcacBlockOf } from "@/lib/pcacEditalMatch";
import { TRACKS } from "@/data/tracks";
import { useMediaCatalog } from "@/lib/mediaStore";
import { pcAcVerticalCargos } from "@/data/pcAcreVerticalizado";
import { PCAC_EXAM_DATE } from "@/lib/pcAcreStudyPlan";
import { LAW_ROWS, searchLaws } from "@/lib/lawFinder";
import { SUBJECT_GUIDES, disciplineBridge } from "@/lib/materialAreas";
import { ESTUDO_PCAC_INDEX } from "@/data/estudoPcAcIndex";
import { normalizeLibrarySearch } from "@/lib/librarySearch";
import { looseMatch } from "@/lib/tolerantWords";
import { canonicalSubject } from "@/lib/subjects";
import { libraryCollection, libraryDiscipline } from "@/lib/libraryOrganization";
import { sameDiscipline } from "@/lib/disciplineHub";
import { AcreHubPanel, ACRE_NEWS_COUNT } from "@/components/dashboard/AcreRealityArea";
import { Check, ChevronDown, ArrowRight, Gavel, Wrench, CarFront, PanelLeftClose,
  PanelRightClose,
  PanelRightOpen, PanelLeftOpen, ListChecks, BookOpenText, Map as MapIcon, Radar, Newspaper } from "lucide-react";
import { AreaHint } from "@/components/ui/area-hint";
import { subjectDescription } from "@/lib/areaDescriptions";
import { examDaysLeft } from "@/lib/examClock";
const DisciplineQuestionsPanel = React.lazy(() => import("@/components/dashboard/DisciplineQuestionsPanel"));

// Aulas e vídeos da disciplina dentro do próprio painel (antes abriam outra página).
const LessonsPanel = React.lazy(() =>
  import("@/components/dashboard/UpdatedStudyCollections").then((m) => ({
    default: ({ name, scope }: { name: string; scope: string }) => {
      const course = m.COURSES.find((c) => canonicalSubject(c.title) === canonicalSubject(name));
      return course ? <m.UpdatedStudyCollections onlyCourseId={course.id} storageScope={scope} /> : <p className="mtx-empty">Esta disciplina ainda não tem roteiro de aulas.</p>;
    },
  })),
);

export const Route = createFileRoute("/dashboard/material")({
  component: MaterialHub,
  head: () => ({ meta: [{ title: "Material didático | Norte Concurso" }] }),
});

const SUBJECT_ICONS: Record<SubjectIcon, LucideIcon> = {
  portugues: PenLine,
  matematica: Calculator,
  logica: Sigma,
  informatica: Cpu,
  quimica: FlaskConical,
  fisica: Atom,
  estatistica: BarChart3,
  contabilidade: Wallet,
  ingles: Languages,
  geral: BookOpen,
};

const OTHER_RESOURCES: {
  to: string;
  search?: Record<string, string>;
  icon: LucideIcon;
  title: string;
  text: string;
}[] = [
  {
    to: "/dashboard/media",
    icon: PlayCircle,
    title: "Videoaulas",
    text: "Videoaulas e podcasts da Central de mídia, por assunto.",
  },
  {
    to: "/dashboard/dicionario",
    icon: BookA,
    title: "Dicionário de estudo",
    text: "Termos das leis e das matérias explicados.",
  },
  {
    to: "/dashboard/flashcards",
    icon: Images,
    title: "Estudo visual",
    text: "Resumos, mapas e flashcards.",
  },
  {
    to: "/dashboard/enem",
    search: { tab: "materiais" },
    icon: BookMarked,
    title: "Materiais do ENEM",
    text: "Área dedicada ao exame.",
  },
];

const GUIDE_ICONS: Record<string, LucideIcon> = {
  arquivologia: Archive,
  "administracao-geral": ClipboardList,
  "administracao-publica": Building2,
};
// Administração Pública tem materiais próprios: o cartão com contagem substitui o atalho do guia.
const GUIDE_NAMES = new Set(
  SUBJECT_GUIDES.filter((guide) => guide.id !== "administracao-publica").map((guide) =>
    canonicalSubject(guide.name),
  ),
);

const summary = (card: DisciplineCard) =>
  [
    card.materials > 0 && `${card.materials} ${card.materials === 1 ? "material" : "materiais"}`,
    card.lessons > 0 && `${card.lessons} ${card.lessons === 1 ? "aula" : "aulas"}`,
    card.videos > 0 && `${card.videos} ${card.videos === 1 ? "playlist de videoaulas" : "playlists de videoaulas"}`,
  ]
    .filter(Boolean)
    .join(" · ") || "Em preparação";

type Suggestion = { key: string; label: string; hint: string; go: () => void; icon: LucideIcon; kind?: "action" };

const AREA_LABELS: Record<string, string> = {
  port: "Língua Portuguesa", rl: "Raciocínio Lógico", info: "Informática", acre: "Realidade do Acre",
  const: "Direito Constitucional", dadm: "Direito Administrativo", penal: "Direito Penal e Processual Penal",
  leginst: "Legislação Institucional", contabilidade: "Contabilidade", estatistica: "Estatística",
  arquivologia: "Arquivologia", ti: "TI e Segurança da Informação", analise: "Análise de Dados", adm: "Noções de Administração",
};
/** Todos os assuntos do edital, com a disciplina junto, para a busca achar por qualquer termo. */
const TOPIC_INDEX = Object.entries(ESTUDO_PCAC_INDEX).flatMap(([area, list]) =>
  list.map((t) => ({ area, id: t.id, title: t.title, hay: normalizeLibrarySearch(`${t.title} ${AREA_LABELS[area] ?? ""}`) })),
);
const STOP = new Set(["de", "da", "do", "das", "dos", "e", "a", "o", "as", "os", "em", "no", "na", "para", "com"]);
function findTopics(text: string) {
  const words = normalizeLibrarySearch(text).split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w));
  if (!words.length) return [];
  return TOPIC_INDEX.map((t) => ({ t, hits: words.filter((w) => t.hay.includes(w) || looseMatch(t.title, w)).length }))
    .filter((x) => x.hits === words.length)
    .slice(0, 6)
    .map((x) => x.t);
}

/** Busca única do material: leis (por número, nome, sigla ou tema) e disciplinas, com resposta ao digitar. */
function HubSearch({ subjects }: { subjects: DisciplineCard[] }) {
  const navigate = useNavigate();
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState(0);
  const text = query.trim();
  const suggestions = React.useMemo<Suggestion[]>(() => {
    if (!text) return [];
    const normalized = normalizeLibrarySearch(text);
    const list: Suggestion[] = [];
    for (const subject of subjects) {
      if (
        !(normalizeLibrarySearch(subject.name).includes(normalized) || looseMatch(subject.name, text)) ||
        !subject.hasContent
      )
        continue;
      list.push({
        key: `d:${subject.name}`,
        label: subject.name,
        hint: `Disciplina · ${summary(subject)}`,
        icon: SUBJECT_ICONS[subject.icon],
        go: () =>
          void navigate({
            to: "/dashboard/disciplinas",
            search: { d: subject.name },
          }),
      });
    }
    for (const topic of findTopics(text))
      list.push({
        key: `t:${topic.id}`,
        label: topic.title,
        hint: `Assunto · ${AREA_LABELS[topic.area] ?? ""}`,
        icon: BookOpen,
        go: () => void navigate({ to: "/dashboard/estudo-pc-acre", search: { area: topic.area, topic: topic.id } as never }),
      });
    for (const { row } of searchLaws(text).slice(0, 6))
      list.push({
        key: `l:${row.slug}`,
        label: row.nickname,
        hint: `${row.kind !== "Outro" && row.numberLabel ? `${row.kind} ${row.numberLabel}` : row.group} · lei`,
        icon: Scale,
        go: () =>
          void navigate({ to: "/dashboard/legal-course/$slug", params: { slug: row.slug } }),
      });
    if (list.length)
    list.push({
      key: "all-laws",
      label: `Ver todas as leis para “${text}”`,
      hint: "Localizador de leis",
      icon: Search,
      go: () => void navigate({ to: "/dashboard/leis", search: { q: text } }),
    });
    list.push({
      key: "texts",
      label: `Pesquisar “${text}” nos textos`,
      hint: "Dentro dos guias e artigos",
      icon: Library,
      kind: "action",
      go: () =>
        void navigate({ to: "/dashboard/library", search: { collection: "laws", q: text } }),
    });
    return list;
  }, [text, subjects, navigate]);
  React.useEffect(() => setActive(0), [text]);
  const onKey = (event: React.KeyboardEvent) => {
    if (!suggestions.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((value) => (value + 1) % suggestions.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((value) => (value - 1 + suggestions.length) % suggestions.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      suggestions[active]?.go();
    } else if (event.key === "Escape") setQuery("");
  };
  return (
    <section className="hub-search" aria-label="Buscar no material didático">
      <label htmlFor="hub-search-input" className="hub-search__label">
        O que você quer estudar? Digite o número da lei, o nome ou a disciplina.
      </label>
      <div className="hub-search__box">
        <Search aria-hidden="true" size={22} />
        <input
          id="hub-search-input"
          type="search"
          role="combobox"
          aria-expanded={suggestions.length > 0}
          aria-controls="hub-search-list"
          aria-activedescendant={suggestions.length ? `hub-opt-${active}` : undefined}
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={onKey}
          placeholder="Ex.: 11.343 · Maria da Penha · armas · português · química"
        />
        {query && (
          <button type="button" onClick={() => setQuery("")} aria-label="Limpar a busca">
            <X aria-hidden="true" size={18} />
          </button>
        )}
      </div>
      {suggestions.length > 0 && (
        <ul className="hub-search__list" id="hub-search-list" role="listbox">
          {!suggestions.some((item) => item.kind !== "action") && (
            <li className="hub-search__none" role="presentation" aria-live="polite">
              Nenhum assunto encontrado para “{text}”. Tente outro termo ou pesquise nos textos.
            </li>
          )}
          {suggestions.map((item, index) => {
            const Icon = item.icon;
            return (
              <li
                key={item.key}
                id={`hub-opt-${index}`}
                role="option"
                aria-selected={index === active}
                data-active={index === active}
                onMouseEnter={() => setActive(index)}
                onMouseDown={(event) => {
                  event.preventDefault();
                  item.go();
                }}
              >
                <Icon aria-hidden="true" size={18} />
                <span>
                  <strong>{item.label}</strong>
                  <small>{item.hint}</small>
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

const TILE_TONES = ["gold", "teal", "green", "violet", "rose", "blue", "amber"] as const;

function MaterialHub() {
  const navigate = useNavigate();
  const { user, isLoading } = useAuthStatus();
  const signedIn = !!user && user.id !== "demo-user";
  const { data, isPending } = useStudyMaterialList(signedIn);
  const items = data ?? [];
  const laws = hubLaws(items);
  const { catalog } = useMediaCatalog();
  const subjects = disciplineCards(items, TRACKS, catalog.playlists);
  const availableSubjects = subjects.filter(
    (entry) => entry.hasContent && !GUIDE_NAMES.has(entry.name),
  );
  const lawTotal = laws.reduce((sum, entry) => sum + entry.count, 0);
  let tone = 0;
  const nextTone = () => tone++ % TILE_TONES.length;
  const subjectTotal = availableSubjects.length;

  if (!isLoading && !signedIn)
    return (
      <LockedState
        image="study-desk"
        title={
          <>
            Material <em>didático</em>
          </>
        }
        description="Entre na sua conta para acessar a legislação e os materiais por disciplina."
      />
    );

  const cards: SubjectCardData[] = [
    {
      key: "realidade-acre",
      name: "Realidade do Acre",
      icon: Landmark,
      summary: "História, geografia, economia e atualidades",
      block: 0,
      open: () => void navigate({ to: "/dashboard/disciplinas", search: { d: "Realidade do Acre" } }),
      topics: topicsOf(items, "Realidade do Acre"),
    },
    ...SUBJECT_GUIDES.filter(
      (guide) => guide.id !== "administracao-publica" || !availableSubjects.some((entry) => entry.name === "Administração Pública"),
    ).map((guide) => ({
      key: `g:${guide.id}`,
      name: guide.name,
      icon: GUIDE_ICONS[guide.id] ?? BookOpen,
      summary: guide.text,
      block: pcacBlockOf(guide.name),
      open: () =>
        void navigate({
          to: "/dashboard/library",
          search: { collection: "subjects", guia: guide.id } as never,
          hash: "materiais-atualizados-pcac",
        }),
      topics: estudoTopics(guide.name),
    })),
    {
      key: "ctb",
      name: "Código de Trânsito (CTB)",
      icon: CarFront,
      summary: "Lei 9.503/1997: multas, pontos, prazos e crimes de trânsito",
      block: 1,
      open: () => void navigate({ to: "/dashboard/ctb" }),
      topics: [] as TopicChip[],
      direct: true,
    },
    ...availableSubjects
      .filter((entry) => disciplineGroup(entry.name) !== "Realidade do Acre")
      .map((entry) => ({
        key: `d:${entry.name}`,
        name: entry.name,
        icon: SUBJECT_ICONS[entry.icon],
        summary: summary(entry),
        block: pcacBlockOf(entry.name),
        open: () => void navigate({ to: "/dashboard/disciplinas", search: { d: entry.name } }),
        topics: topicsOf(items, entry.name).length ? topicsOf(items, entry.name) : estudoTopics(entry.name),
      })),
  ];

  return (
    <MaterialPanel
      cards={cards}
      laws={laws}
      lawTotal={lawTotal}
      loading={isPending && signedIn}
      search={<HubSearch subjects={subjects} />}
      subjectTotal={subjectTotal}
    />
  );
}

type PanelView = "home" | "leis" | "leitura";

function MaterialPanel({
  cards, laws, lawTotal, loading, search, subjectTotal,
}: {
  cards: SubjectCardData[]; laws: LawEntry[]; lawTotal: number; loading: boolean; search: React.ReactNode; subjectTotal: number;
}) {
  const [view, setView] = React.useState<PanelView>("home");
  const [openKey, setOpenKey] = React.useState<string | null>(null);
  const [hubTab, setHubTab] = React.useState<"aulas" | "areas" | "radar" | "atual" | "videos">("aulas");
  const [navOpen, setNavOpenState] = React.useState(() => {
    if (typeof window === "undefined") return true;
    try {
      const saved = localStorage.getItem("mtx-nav-open");
      return saved ? saved === "1" : !window.matchMedia("(max-width: 600px)").matches;
    } catch { return true; }
  });
  const setNavOpen = (v: boolean) => {
    setNavOpenState(v);
    try { localStorage.setItem("mtx-nav-open", v ? "1" : "0"); } catch { /* armazenamento indisponível */ }
  };
  const [sideOpen, setSideOpenState] = React.useState(() => {
    if (typeof window === "undefined") return true;
    try { return localStorage.getItem("mtx-side-open") !== "0"; } catch { return true; }
  });
  const setSideOpen = (v: boolean) => {
    setSideOpenState(v);
    try { localStorage.setItem("mtx-side-open", v ? "1" : "0"); } catch { /* armazenamento indisponível */ }
  };
  const navigate = useNavigate();
  React.useEffect(() => {
    document.documentElement.classList.add("pnl-lock");
    return () => document.documentElement.classList.remove("pnl-lock");
  }, []);
  const [filter, setFilter] = React.useState("");
  const [lessonsOpen, setLessonsOpen] = React.useState(false);
  const { user: authUser } = useAuthStatus();
  const [read] = React.useState(() => readSlugs());
  const [qPanel, setQPanel] = React.useState<string | null>(null);
  const current = cards.find((card) => card.key === openKey) ?? cards.find((card) => card.topics.length > 0) ?? null;
  React.useEffect(() => { setFilter(""); setLessonsOpen(false); }, [openKey]);
  const blocks = PCAC_BLOCKS.map((title, index) => ({ title, index, cards: cards.filter((card) => card.block === index) })).filter((block) => block.cards.length > 0);
  const tones = ["gold", "copper", "wine", "plum", "sand", "bronze", "steel"];
  const tools: { to: string; search?: Record<string, string> | undefined; icon: LucideIcon; title: string; text: string }[] = [
    { to: "/dashboard/leis", icon: Scale, title: "Localizador de leis", text: `${LAW_ROWS.length} leis de A a Z` },
    { to: "/dashboard/library", search: { collection: "laws", q: "súmula" }, icon: Gavel, title: "Súmulas", text: "Jurisprudência citada" },
    { to: "/dashboard/calculadora-penal", icon: Calculator, title: "Calculadora penal", text: "Dosimetria e prazos" },
    ...OTHER_RESOURCES.map(({ to, search: sch, icon, title, text }) => ({ to, search: sch, icon, title, text })),
    { to: "/dashboard/question-trainer", icon: ClipboardCheck, title: "Praticar com questões", text: "Fixe no Treinador" },
  ];
  const groups = LAW_FAMILIES.map((family) => ({ ...family, entries: laws.filter((entry) => lawFamily(entry.name) === family.id) })).filter((group) => group.entries.length > 0);

  return (
    <div className="mtp">
      <header className="mtp-bar">
        <Link to="/dashboard" className="mtp-home"><ArrowRight style={{ transform: "rotate(180deg)" }} aria-hidden="true" /> Início</Link>
        <h1><BookOpen aria-hidden="true" /> Material didático</h1>
        <nav className="mtp-tabs mtp-tabs--visual" aria-label="Seções de estudo">
          <button type="button" data-on={view === "home" || undefined} onClick={() => setView("home")}>Disciplinas <b>{loading ? "—" : subjectTotal}</b></button>
          <Link to="/dashboard/flashcards" search={{}} className="mtp-visual-entry"><Images aria-hidden="true" /><span>Estudo visual</span></Link>
          <button type="button" data-on={view === "leis" || undefined} onClick={() => setView("leis")}>Legislação <b>{loading ? "—" : lawTotal}</b></button>
          <button type="button" data-on={view === "leitura" || undefined} onClick={() => setView("leitura")}>Leitura jurídica</button>
        </nav>
        <div className="mtp-search">{search}</div>
        <PanelTools />
      </header>

      {view === "home" && (
        <div className={`mtx${navOpen ? "" : " mtx--closed"}${sideOpen ? "" : " mtx--noside"}`}>
          <nav className="mtx-nav" aria-label="Disciplinas" hidden={!navOpen}>
            <header className="mtx-railhead">
              <strong>Disciplinas</strong>
              <button type="button" className="mtx-railbtn" onClick={() => setNavOpen(false)} aria-label="Recolher a lista de disciplinas" title="Recolher">
                <PanelLeftClose aria-hidden="true" />
              </button>
            </header>
            {loading
              ? [0, 1, 2, 3, 4, 5].map((n) => <Skeleton key={n} className="h-11 rounded-lg" />)
              : blocks.map((block) => (
                  <section key={block.title} data-group={block.index} aria-label={GROUP_NAMES[block.index] ?? block.title}>
                    <h2>{GROUP_NAMES[block.index] ?? block.title}</h2>
                    <ul>
                      {block.cards.map((card) => {
                        const Icon = card.icon;
                        const total = card.topics.reduce((n, t) => n + t.slugs.length, 0);
                        const seen = card.topics.reduce((n, t) => n + t.slugs.filter((x) => read.has(x)).length, 0);
                        return (
                          <li key={card.key}>
                            <button type="button" className="mtx-disc" aria-current={current?.key === card.key || undefined} data-tone={tones[cards.indexOf(card) % tones.length]} onClick={() => (card.direct ? card.open() : setOpenKey(card.key))}>
                              <span className="mtx-ico"><Icon aria-hidden="true" /></span>
                              <span className="mtx-name">{card.name}</span>
                              {total > 0 && <span className="mtx-count" title={`${seen.toLocaleString("pt-BR")} de ${total.toLocaleString("pt-BR")} lidos`}>{seen.toLocaleString("pt-BR")}/{total.toLocaleString("pt-BR")}</span>}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ))}
          </nav>

          <section className="mtx-main" aria-live="polite">
            {current ? (() => {
              const total = current.topics.reduce((n, t) => n + t.slugs.length, 0);
              const seen = current.topics.reduce((n, t) => n + t.slugs.filter((x) => read.has(x)).length, 0);
              const pct = total ? Math.round((100 * seen) / total) : 0;
              const next = current.topics.flatMap((t) => t.slugs).find((x) => !read.has(x));
              const shown = current.topics.filter((t) => !filter || normalizeLibrarySearch(t.label).includes(normalizeLibrarySearch(filter)));
              return (
                <>
                  <header className="mtx-head">
                    <button type="button" className="mtx-navbtn" aria-expanded={navOpen} onClick={() => setNavOpen(!navOpen)} title={navOpen ? "Recolher a lista de disciplinas" : "Mostrar a lista de disciplinas"}>
                      {navOpen ? <PanelLeftClose aria-hidden="true" /> : <PanelLeftOpen aria-hidden="true" />}
                    </button>
                    <div className="mtx-title">
                      <h2><current.icon aria-hidden="true" /> {current.name}</h2>
                      <p>{current.topics.length} {current.topics.length === 1 ? "assunto" : "assuntos"} · {current.summary}</p>
                    </div>
                    {total > 0 && (
                      <div className="mtx-prog" aria-label={`${seen.toLocaleString("pt-BR")} de ${total.toLocaleString("pt-BR")} materiais lidos`}>
                        <i><em style={{ width: `${pct}%` }} /></i><span><b>{pct}%</b> lido · {seen.toLocaleString("pt-BR")} de {total.toLocaleString("pt-BR")}</span>
                      </div>
                    )}
                    <div className="mtx-acts">
                      {next ? <Link to="/dashboard/library/$slug" params={{ slug: next }} className="mtx-cta">{seen ? "Continuar de onde parei" : "Começar pelo primeiro assunto"} <ArrowRight aria-hidden="true" /></Link>
                        : total > 0 && <span className="mtx-done">Todos os materiais lidos ✓</span>}
                      {current.key !== "realidade-acre" && <button type="button" className="mtx-ghost" aria-pressed={lessonsOpen} onClick={() => setLessonsOpen(!lessonsOpen)}>{lessonsOpen ? "Ver assuntos" : "Ver aulas e vídeos"}</button>}
                      <button type="button" className="mtx-qbtn" onClick={() => setQPanel(current.name)} title="Todas as questões da disciplina, em rodadas de 50">
                        <ListChecks aria-hidden="true" /><span><b>Painel de questões</b><small>Toda a disciplina</small></span>
                      </button>
                    </div>
                  </header>
                  {qPanel && (
                    <React.Suspense fallback={null}>
                      <DisciplineQuestionsPanel subject={qPanel} title={current.name} onClose={() => setQPanel(null)} />
                    </React.Suspense>
                  )}
                  {current.key === "realidade-acre" && (
                    <div className="mtx-hubtabs" role="tablist" aria-label="Realidade do Acre">
                      {([["aulas", "Aulas", total, BookOpenText, "Aulas"], ["areas", "Áreas e mapas", 0, MapIcon, "Mapas"], ["radar", "Radar de provas", 0, Radar, "Radar"], ["atual", "Atualidades", ACRE_NEWS_COUNT, Newspaper, "Atualidades"], ["videos", "Vídeos", 0, PlayCircle, "Vídeos"]] as const).map(([k, label, n, Icon, short]) => (
                        <button key={k} type="button" role="tab" data-tab={k} aria-selected={hubTab === k} aria-label={label} title={label} onClick={() => setHubTab(k)}>
                          <Icon aria-hidden="true" /><span>{short}</span>{n > 0 && <em>{n}</em>}
                        </button>
                      ))}
                    </div>
                  )}
                  {current.key === "realidade-acre" && hubTab !== "aulas" ? (
                    <div className="mtx-hubbody">
                      <AcreHubPanel tab={hubTab} onAxis={(eixo) => void navigate({ to: "/dashboard/disciplinas", search: { d: "Realidade do Acre", eixo } as never })} />
                    </div>
                  ) : lessonsOpen ? (
                    <div className="mtx-hubbody mtx-lessons">
                      <React.Suspense fallback={<Skeleton className="h-40 rounded-xl" />}>
                        <LessonsPanel name={current.name} scope={authUser?.id ?? "anonymous"} />
                      </React.Suspense>
                    </div>
                  ) : <>
                  {current.topics.length > 8 && (
                    <label className="mtx-filter"><Search aria-hidden="true" /><input type="search" value={filter} onChange={(e) => setFilter(e.target.value)} placeholder={`Filtrar assuntos de ${current.name}`} /></label>
                  )}
                  <ol className="mtx-topics">
                    {shown.map((topic, i) => {
                      const done = topic.slugs.filter((x) => read.has(x)).length;
                      const state = done === 0 ? "novo" : done === topic.slugs.length ? "lido" : "andamento";
                      const inner = (
                        <>
                          <b className="mtx-n" aria-hidden="true">{state === "lido" ? <Check /> : String(current.topics.indexOf(topic) + 1).padStart(2, "0")}</b>
                          <span className="mtx-t">{topic.label}<small>{topic.estudo ? "Aula com teoria, exemplos e questões" : topic.count > 1 ? `${topic.count} materiais${done ? ` · ${done} lidos` : ""}` : state === "lido" ? "Lido" : "1 material"}</small></span>
                          <ArrowRight className="mtx-go" aria-hidden="true" />
                        </>
                      );
                      return (
                        <li key={topic.label} data-state={state} style={{ "--i": i } as React.CSSProperties}>
                          {topic.estudo
                            ? <Link to="/dashboard/estudo-pc-acre" search={{ area: topic.estudo.area, topic: topic.estudo.topic }} className="mtx-topic">{inner}</Link>
                            : topic.slug
                            ? <Link to="/dashboard/library/$slug" params={{ slug: topic.slug }} className="mtx-topic">{inner}</Link>
                            : <Link to="/dashboard/library" search={{ collection: "subjects", discipline: current.name, q: topic.label }} className="mtx-topic">{inner}</Link>}
                        </li>
                      );
                    })}
                    {!shown.length && <li className="mtx-empty">Nenhum assunto com “{filter}”.</li>}
                  </ol>
                  </>}
                </>
              );
            })() : !loading && <p className="mtx-empty">Escolha uma disciplina à esquerda.</p>}
          </section>

          <aside className="mtx-side" aria-label="Ferramentas de estudo">
            <header className="mtx-railhead">
              {sideOpen && <strong>Ferramentas</strong>}
              <button type="button" className="mtx-railbtn" onClick={() => setSideOpen(!sideOpen)} aria-expanded={sideOpen} aria-label={sideOpen ? "Recolher ferramentas" : "Expandir ferramentas"} title={sideOpen ? "Recolher" : "Expandir"}>
                {sideOpen ? <PanelRightClose aria-hidden="true" /> : <PanelRightOpen aria-hidden="true" />}
              </button>
            </header>
            <ul className="mtp-tools">
              {tools.map(({ to, search: sch, icon: Icon, title, text }) => (
                <li key={title}>
                  <Link to={to} search={(sch ?? {}) as never} className="mtp-tool" title={sideOpen ? undefined : title} aria-label={sideOpen ? undefined : title}>
                    <Icon aria-hidden="true" />
                    <span><b>{title}</b><small>{text}</small></span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      )}

      {view === "leis" && (
        <div className="mtl">
          <aside className="mtl-hero" aria-label="Resumo da legislação">
            <img src="/media/hero/faq-preparacao-operacional.webp" alt="" aria-hidden="true" loading="eager" decoding="async" />
            <div className="mtl-hero__txt">
              <p>Legislação para a prova</p>
              <h2>{lawTotal.toLocaleString("pt-BR")} materiais</h2>
              <span>{laws.length} temas em {groups.length} grupos, com explicação, exemplos e pontos de atenção.</span>
            </div>
            <nav className="mtl-hero__links" aria-label="Atalhos da legislação">
              <button type="button" onClick={() => setView("leitura")}>Leitura jurídica orientada</button>
              <Link to="/dashboard/ctb">Painel do CTB</Link>
              <Link to="/dashboard/question-trainer">Treinar questões de lei</Link>
            </nav>
          </aside>
          <div className="mtp-lawgrid">
            {!loading && !groups.length && (
              <p className="mtx-empty" role="status">
                Nenhum material de legislação cadastrado ainda. Volte mais tarde.
              </p>
            )}
            {groups.map(({ id, title, text, entries }) => (
              <section key={id} className="mtp-block" data-family={id} aria-label={title}>
                <h2>{title}<em>{entries.reduce((sum, entry) => sum + entry.count, 0).toLocaleString("pt-BR")} materiais</em></h2>
                <p className="mtp-sub-t">{text}</p>
                <ul className="mtp-topics mtp-topics--tight">
                  {entries.map((entry) => (
                    <li key={entry.name}>
                      {entry.lawSlug ? (
                        <Link to="/dashboard/legal-course/$slug" params={{ slug: entry.lawSlug }} className="mtp-topic"><b>{entry.name}</b><small>{entry.count.toLocaleString("pt-BR")} {entry.count === 1 ? "material" : "materiais"}</small></Link>
                      ) : (
                        <Link to="/dashboard/library" search={{ collection: "laws", discipline: entry.name }} className="mtp-topic"><b>{entry.name}</b><small>{entry.count.toLocaleString("pt-BR")} {entry.count === 1 ? "material" : "materiais"}</small></Link>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      )}

      {view === "leitura" && (
        <div className="mtj"><PcAcEditalLaws /></div>
      )}
    </div>
  );
}

type TopicChip = { label: string; count: number; slug: string | null; slugs: string[]; estudo?: { area: string; topic: string } };

/** Assuntos do Estudo PC-AC para disciplinas sem material na Biblioteca (ex.: Arquivologia). */
function estudoTopics(name: string): TopicChip[] {
  const area = disciplineBridge(name)?.estudoArea;
  return area ? (ESTUDO_PCAC_INDEX[area] ?? []).map((t) => ({ label: t.title, count: 1, slug: null, slugs: [], estudo: { area, topic: t.id } })) : [];
}

/** Assuntos de uma disciplina (rótulo do material), na ordem do acervo, com a contagem de materiais. */
function topicsOf(items: ReturnType<typeof useStudyMaterialList>["data"] & object, name: string): TopicChip[] {
  const map = new Map<string, TopicChip>();
  for (const item of items ?? []) {
    if (libraryCollection(item) !== "subjects" || !sameDiscipline(libraryDiscipline(item), name)) continue;
    const label = item.topic_label || "Assunto não classificado";
    const entry = map.get(label);
    if (entry) {
      entry.count += 1;
      entry.slug = null;
      entry.slugs.push(item.slug);
    } else map.set(label, { label, count: 1, slug: item.slug, slugs: [item.slug] });
  }
  return [...map.values()];
}

type SubjectCardData = {
  key: string;
  name: string;
  icon: LucideIcon;
  summary: string;
  block: number;
  open: () => void;
  topics: TopicChip[];
  /** Abre direto a área própria (sem lista de assuntos no painel). */
  direct?: boolean;
};

const GROUP_NAMES = ["Matérias básicas", "Direito", "Matérias técnicas", "Outras matérias"];
const CARD_TONES = ["gold", "copper", "wine", "plum", "sand", "bronze", "steel"] as const;

/** Disciplinas em cartões grandes; tocar abre os assuntos em micro cartões (sem sair da página). */
function SubjectGrid({ cards }: { cards: SubjectCardData[] }) {
  const [openKey, setOpenKey] = React.useState<string | null>(null);
  const blocks = PCAC_BLOCKS.map((title, index) => ({
    title,
    index,
    cards: cards.filter((card) => card.block === index),
  })).filter((block) => block.cards.length > 0);
  let tone = 0;
  return (
    <div className="mh4-blocks">
      {blocks.map((block) => (
        <section key={block.title} className="mh4-block" aria-label={block.title}>
          <h3 className="mh4-block__title">
            <span>{block.title}</span>
            {block.index < 3 && <></>}
          </h3>
          <ul className="mh4-grid">
            {block.cards.map((card) => {
              const Icon = card.icon;
              const expandable = card.topics.length > 1;
              const isOpen = openKey === card.key;
              const cardTone = CARD_TONES[tone++ % CARD_TONES.length];
              return (
                <li key={card.key} className="mh4-item" data-open={isOpen || undefined}>
                  <button
                    type="button"
                    className="mh4-card"
                    data-tone={cardTone}
                    aria-expanded={expandable ? isOpen : undefined}
                    onClick={() => (expandable ? setOpenKey(isOpen ? null : card.key) : card.open())}
                  >
                    <span className="mh4-icon" data-tone={cardTone}>
                      <Icon aria-hidden="true" />
                    </span>
                    <span className="mh4-card__text">
                      <strong>{card.name}</strong>
                      <span>
                        {expandable ? `${card.topics.length} assuntos · ` : ""}
                        {card.summary}
                      </span>
                    </span>
                    {expandable ? (
                      <ChevronDown className="mh4-card__chev" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="mh4-card__chev" aria-hidden="true" />
                    )}
                  </button>
                  {expandable && isOpen && (
                    <div className="mh4-panel" data-tone={cardTone}>
                      <ul className="mh4-chips" aria-label={`Assuntos de ${card.name}`}>
                        {card.topics.map((topic) => (
                          <li key={topic.label}>
                            {topic.slug ? (
                              <Link to="/dashboard/library/$slug" params={{ slug: topic.slug }} className="mh4-chip">
                                <strong>{topic.label}</strong>
                                <span>1 material</span>
                              </Link>
                            ) : (
                              <Link
                                to="/dashboard/library"
                                search={{ collection: "subjects", discipline: card.name, q: topic.label }}
                                className="mh4-chip"
                              >
                                <strong>{topic.label}</strong>
                                <span>{topic.count} materiais</span>
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                      <button type="button" className="mh4-panel__all" onClick={card.open}>
                        Abrir a disciplina completa <ArrowRight aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

type LawEntry = ReturnType<typeof hubLaws>[number];

/** Classifica cada área de legislação em uma família, para mostrar grupos em vez de uma lista longa. */
function lawFamily(name: string): "direito" | "legislacao" | "outros" {
  if (/^direitos?\b/i.test(name)) return "direito";
  if (/^legisla|^leis?\b|estatuto|c[oó]digo/i.test(name)) return "legislacao";
  return "outros";
}

const LAW_FAMILIES = [
  { id: "direito", title: "Ramos do Direito", text: "Constitucional, administrativo, penal e processo.", icon: Scale, tone: "gold" },
  { id: "legislacao", title: "Legislação especial e institucional", text: "Leis penais especiais, carreira e polícia.", icon: Gavel, tone: "wine" },
  { id: "outros", title: "Outros temas", text: "Demais assuntos jurídicos do acervo.", icon: BookOpen, tone: "plum" },
] as const;

function LawGroups({ laws }: { laws: LawEntry[] }) {
  const groups = LAW_FAMILIES.map((family) => ({
    ...family,
    entries: laws.filter((entry) => lawFamily(entry.name) === family.id),
  })).filter((group) => group.entries.length > 0);
  return (
    <div className="mh4-laws">
      {groups.map(({ id, title, text, icon: Icon, tone, entries }) => (
        <section key={id} className="mh4-lawgroup" aria-label={title}>
          <header className="mh4-lawgroup__head">
            <span className="mh4-icon" data-tone={tone}>
              <Icon aria-hidden="true" />
            </span>
            <span>
              <strong>{title}</strong>
              <span>
                {entries.reduce((sum, entry) => sum + entry.count, 0)} materiais · {text}
              </span>
            </span>
          </header>
          <ul className="mh4-chips">
            {entries.map((entry) => (
              <li key={entry.name}>
                {entry.lawSlug ? (
                  <Link to="/dashboard/legal-course/$slug" params={{ slug: entry.lawSlug }} className="mh4-chip">
                    <strong>{entry.name}</strong>
                    <span>{entry.count} {entry.count === 1 ? "material" : "materiais"}</span>
                  </Link>
                ) : (
                  <Link to="/dashboard/library" search={{ collection: "laws", discipline: entry.name }} className="mh4-chip">
                    <strong>{entry.name}</strong>
                    <span>{entry.count} {entry.count === 1 ? "material" : "materiais"}</span>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="mh4-lawgroup" aria-label="Ferramentas jurídicas">
        <header className="mh4-lawgroup__head">
          <span className="mh4-icon" data-tone="gold">
            <Wrench aria-hidden="true" />
          </span>
          <span>
            <strong>Ferramentas jurídicas</strong>
            <span>Localizar leis, súmulas, trânsito e cálculo de pena.</span>
          </span>
        </header>
        <ul className="mh4-chips">
          <li>
            <Link to="/dashboard/leis" className="mh4-chip">
              <strong>Localizador de leis</strong>
              <span>{LAW_ROWS.length} leis, de A a Z</span>
            </Link>
          </li>
          <li>
            <Link to="/dashboard/library" search={{ collection: "laws", q: "súmula" }} className="mh4-chip">
              <strong>Súmulas e jurisprudência</strong>
              <span>Citadas nos guias</span>
            </Link>
          </li>
          <li>
            <Link to="/dashboard/ctb" className="mh4-chip">
              <strong>Painel do CTB</strong>
              <span>Multas, pontos e prazos</span>
            </Link>
          </li>
          <li>
            <Link to="/dashboard/calculadora-penal" className="mh4-chip">
              <strong>Calculadora penal</strong>
              <span>Dosimetria e prazos</span>
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
