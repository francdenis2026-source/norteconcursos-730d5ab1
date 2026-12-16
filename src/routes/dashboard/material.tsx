import { PcAcLegalReader } from "@/components/library/PcAcLegalReader";
import { StudyHubNav } from "@/components/dashboard/StudyHubNav";
import "@/styles/material-hub-tones.css";
import "@/styles/student-library-media-workspaces.css";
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
  Scale,
  ScrollText,
  Search,
  X,
  Sigma,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { useAuthStatus } from "@/hooks/useDashboard";
import { useStudyMaterialList } from "@/lib/studyMaterials";
import { LockedState } from "@/components/dashboard/PageHero";
import { Skeleton } from "@/components/ui/skeleton";
import { hubLaws, type SubjectIcon } from "@/lib/materialHub";
import { disciplineCards, disciplineGroup, type DisciplineCard } from "@/lib/disciplineHub";
import { PCAC_BLOCKS, pcacBlockOf } from "@/lib/pcacEditalMatch";
import "@/styles/material-blocks.css";
import { TRACKS } from "@/data/tracks";
import { useMediaCatalog } from "@/lib/mediaStore";
import { pcAcVerticalCargos } from "@/data/pcAcreVerticalizado";
import { PCAC_EXAM_DATE } from "@/lib/pcAcreStudyPlan";
import { LAW_ROWS, searchLaws } from "@/lib/lawFinder";
import { SUBJECT_GUIDES } from "@/lib/materialAreas";
import { normalizeLibrarySearch } from "@/lib/librarySearch";
import { looseMatch } from "@/lib/tolerantWords";
import { canonicalSubject } from "@/lib/subjects";
import { libraryCollection, libraryDiscipline } from "@/lib/libraryOrganization";
import { sameDiscipline } from "@/lib/disciplineHub";
import { ChevronDown, ArrowRight, Gavel, Wrench } from "lucide-react";
import "@/styles/material-hub-v4.css";
import { AreaHint } from "@/components/ui/area-hint";
import { subjectDescription } from "@/lib/areaDescriptions";
import "@/styles/study-area-compact.css";
import "@/styles/student-area-kit.css";
import "@/styles/material-hub-v2.css";
import "@/styles/material-hub-pro.css";
import "@/styles/material-hub-compact.css";
import "@/styles/material-hub-final.css";
import "@/styles/material-hub-v3.css";
import { examDaysLeft } from "@/lib/examClock";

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
    to: "/dashboard/essays",
    icon: PenLine,
    title: "Redação para concursos",
    text: "Modelos e prática de escrita.",
  },
  {
    to: "/dashboard/enem",
    search: { tab: "materiais" },
    icon: BookMarked,
    title: "Materiais do ENEM",
    text: "Área dedicada ao exame.",
  },
  {
    to: "/dashboard/edital",
    icon: MapPin,
    title: "Meu edital",
    text: "Estude seguindo o que será cobrado.",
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

type Suggestion = { key: string; label: string; hint: string; go: () => void; icon: LucideIcon };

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
    for (const { row } of searchLaws(text).slice(0, 6))
      list.push({
        key: `l:${row.slug}`,
        label: row.nickname,
        hint: `${row.kind !== "Outro" && row.numberLabel ? `${row.kind} ${row.numberLabel}` : row.group} · lei`,
        icon: Scale,
        go: () =>
          void navigate({ to: "/dashboard/legal-course/$slug", params: { slug: row.slug } }),
      });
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

  return (
    <div className="nc-learning-workspace material-hub mh2 space-y-4 pb-8">
      <StudyHubNav />
      <header className="ak-hero">
        <img src="/media/hero/painel-aluno-estudo.webp" alt="" aria-hidden="true" decoding="async" />
        <div className="ak-hero__copy">
          <small>Material didático</small>
          <h1>Material didático</h1>
          <p>Estude por legislação, disciplina ou formato.</p>
          <HubSearch subjects={subjects} />
        </div>
        <nav className="ak-quick" aria-label="Acesso rápido">
          <Link to="/dashboard/material" hash="hub-laws" style={{ "--ak-tone": "oklch(0.76 0.16 150)" } as React.CSSProperties}>
            <Scale aria-hidden="true" /> Legislação e súmulas · materiais <strong>{isPending ? "—" : lawTotal}</strong>
          </Link>
          <Link to="/dashboard/material" hash="hub-subjects" style={{ "--ak-tone": "oklch(0.74 0.16 300)" } as React.CSSProperties}>
            <BookOpen aria-hidden="true" /> Disciplinas <strong>{isPending ? "—" : subjectTotal}</strong>
          </Link>
          <Link to="/dashboard/pc-acre-edital" search={{ cargo: "investigador" }} style={{ "--ak-tone": "oklch(0.82 0.14 82)" } as React.CSSProperties}>
            <Library aria-hidden="true" /> Edital PC-AC
          </Link>
          <Link to="/dashboard/exercicios" style={{ "--ak-tone": "oklch(0.78 0.14 195)" } as React.CSSProperties}>
            <ClipboardCheck aria-hidden="true" /> Exercícios dos materiais
          </Link>
          <Link to="/dashboard/question-trainer" style={{ "--ak-tone": "oklch(0.72 0.15 255)" } as React.CSSProperties}>
            <ClipboardCheck aria-hidden="true" /> Treinar questões
          </Link>
        </nav>
      </header>

      <section className="ak-strip" aria-labelledby="hub-subjects">
        <header>
          <h2 id="hub-subjects">Disciplinas</h2>
        </header>
        {isPending && signedIn ? (
          <div className="ak-tiles">
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <Skeleton key={n} className="h-[7.5rem] rounded-2xl" />
            ))}
          </div>
        ) : (
          <SubjectGrid
            cards={[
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
                topics: [] as TopicChip[],
              })),
              ...availableSubjects
                .filter((entry) => disciplineGroup(entry.name) !== "Realidade do Acre")
                .map((entry) => ({
                  key: `d:${entry.name}`,
                  name: entry.name,
                  icon: SUBJECT_ICONS[entry.icon],
                  summary: summary(entry),
                  block: pcacBlockOf(entry.name),
                  open: () => void navigate({ to: "/dashboard/disciplinas", search: { d: entry.name } }),
                  topics: topicsOf(items, entry.name),
                })),
            ]}
          />
        )}
      </section>

      <section className="pcac-material-focus" aria-labelledby="pcac-material-focus-title">
        <div className="pcac-material-focus__glow" aria-hidden="true" />
        <div className="pcac-material-focus__body">
          <p className="pcac-material-focus__eyebrow">Rota recomendada · Edital nº 001/2026 SEAD/PCAC</p>
          <h2 id="pcac-material-focus-title">Prepare-se para a PC-AC 2026</h2>
          <p className="pcac-material-focus__description">
            Acesse o edital verticalizado, organize sua semana e estude cada disciplina com os materiais já disponíveis na plataforma.
          </p>
          <div className="pcac-material-focus__meta">
            <span>{pcAcVerticalCargos.find((cargo) => cargo.id === "investigador")?.label ?? "Oficial Investigador"}</span>
            <span>Prova objetiva: {PCAC_EXAM_DATE.split("-").reverse().join("/")}</span>
            <span className="pcac-material-focus__days"><b>{examDaysLeft(PCAC_EXAM_DATE) ?? 0}</b> dias para a prova</span>
          </div>
        </div>
        <div className="pcac-material-focus__actions">
          <Link to="/dashboard/pc-acre-edital" search={{ cargo: "investigador" }} className="pcac-material-focus__primary">Abrir edital verticalizado →</Link>
          <Link to="/dashboard/pc-acre-edital" search={{ cargo: "investigador", view: "plan" }} className="pcac-material-focus__secondary">Ver plano de estudos</Link>
        </div>
      </section>

      <PcAcLegalReader />

      <section aria-labelledby="hub-laws" className="space-y-3">
        <header className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="hub-laws" className="text-xl font-bold">
              Legislação e súmulas
            </h2>
            <p className="text-sm text-muted-foreground">
              Textos oficiais, explicações e exercícios por lei e por assunto.
            </p>
          </div>
          <Link
            to="/dashboard/library"
            search={{ collection: "laws" }}
            className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            Abrir Legislação e súmulas →
          </Link>
        </header>
        {isPending && signedIn ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((n) => (
              <Skeleton key={n} className="h-24 rounded-2xl" />
            ))}
          </div>
        ) : (
          <LawGroups laws={laws} />
        )}
      </section>

      <section aria-labelledby="hub-more" className="space-y-3">
        <header>
          <h2 id="hub-more" className="text-xl font-bold">
            Mais para estudar
          </h2>
          <p className="text-sm text-muted-foreground">Cursos, vídeos, dicionário e prática.</p>
        </header>
        <ul className="mh4-tools">
          {[...OTHER_RESOURCES, { to: "/dashboard/question-trainer", icon: ClipboardCheck, title: "Praticar com questões", text: "Fixe o que estudou no Treinador." }].map(({ to, search, icon: Icon, title, text }: (typeof OTHER_RESOURCES)[number]) => (
            <li key={title}>
              <Link to={to} search={(search ?? {}) as never} className="mh4-tool">
                <span className="mh4-icon" data-tone="copper">
                  <Icon aria-hidden="true" />
                </span>
                <strong>{title}</strong>
                <span>{text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

type TopicChip = { label: string; count: number; slug: string | null };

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
    } else map.set(label, { label, count: 1, slug: item.slug });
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
};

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
            {block.index < 3 && <em>Edital PC-AC</em>}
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
