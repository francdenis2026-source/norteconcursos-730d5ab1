import { RailHead, useRail } from "@/components/library/RailHead";
import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Archive, ArrowLeft, ArrowRight, BookOpenText, Brain, Building2, Calculator, Car, Check, ChevronDown, ChevronRight, ExternalLink, FileText,
  Fingerprint, Gavel, GraduationCap, HandHeart, Hand, Landmark, Layers, ListChecks, LockKeyhole, MapPin, Monitor, Route as RouteIcon,
  RotateCcw, Scale, Search, SearchX, ShieldAlert, ShieldCheck, SlidersHorizontal, TrafficCone, Users, X, type LucideIcon,
} from "lucide-react";
import { CONTRAN_GUIDES } from "@/data/contranGuides";
import { contranInScope, currentContranGuides } from "@/lib/contranStudy";
import { topicFilterLabel } from "@/lib/filterTaxonomy";
import { LAW_CHRONOLOGY, lawChronologyLabel } from "@/lib/legalChronology";
import { LIBRARY_AREAS, type LibraryArea } from "@/lib/libraryOrganization";
import { lawNameParts, type LibraryShelf, type ShelfLaw } from "@/lib/libraryShelves";
import { disciplinePracticeSearch } from "@/lib/practiceLink";
import { studyPriorityFor, studyPriorityLabel } from "@/lib/studyPriority";
import type { StudyMaterialSummary } from "@/lib/studyMaterials";
import { LibrarySearchMatch } from "./LibrarySearchMatch";
import "@/styles/library-explorer.css";

const ICONS: [RegExp, LucideIcon][] = [
  [/processual/i, Scale], [/extravagante/i, ShieldAlert], [/violência doméstica|proteção de pessoas/i, Users], [/trânsito/i, Car],
  [/uso da força/i, Hand], [/pensões|previd/i, HandHeart], [/penal/i, Gavel], [/polícia federal/i, ShieldCheck],
  [/dados pessoais|LGPD|digital/i, LockKeyhole], [/criminal[ií]stica|forense|legal/i, Fingerprint], [/constitucional/i, Landmark],
  [/administra/i, Building2], [/inform[aá]tica|tecnologia/i, Monitor], [/l[oó]gico|matem/i, Brain], [/cont[aá]b|estat/i, Calculator],
  [/arquivologia/i, Archive], [/acre|geografia/i, MapPin], [/portugu/i, BookOpenText],
];
const iconFor = (name: string) => ICONS.find(([re]) => re.test(name))?.[1] ?? Layers;
/** Nomes curtos na lista de matérias; o título completo aparece ao abrir. */
const SHORT: Record<string, string> = {
  "Direito Penal — Código Penal": "Direito Penal",
  "Legislação penal extravagante": "Leis penais especiais",
  "Proteção de pessoas e violência doméstica": "Proteção de pessoas",
  "Direitos humanos — uso da força": "Uso da força",
  "Legislação específica da Polícia Federal": "Polícia Federal",
  "Proteção social — pensões": "Pensões",
  "Proteção de Dados Pessoais (LGPD)": "Proteção de dados (LGPD)",
  "Trânsito — CTB": "Trânsito",
};
const shortName = (name: string) => SHORT[name] ?? name.replace(" — ", ": ");
const plural = (n: number, one: string, many: string) => `${n.toLocaleString("pt-BR")} ${n === 1 ? one : many}`;
/** A letra inicial maiúscula dos capítulos vem do texto oficial, todo em maiúsculas. */
const chapterName = (title: string) => (title === title.toUpperCase() ? title.charAt(0) + title.slice(1).toLowerCase() : title);

/** `panel`: as aulas ficam no Painel do Investigador, fonte única da matéria; cada título abre a sua. */
type Lessons = { count: number; titles: string[]; panel?: { d: string; ids: string[] } };
export type LibraryExplorerProps = {
  collection: "laws" | "subjects";
  onCollection: (value: "laws" | "subjects") => void;
  shelves: LibraryShelf[];
  /** Matérias com roteiro de aulas próprio. */
  lessons?: Map<string, Lessons>;
  read: Set<string>;
  loading: boolean;
  total: number;
  readCount: number;
  count: number;
  searching: boolean;
  query: string;
  onQuery: (value: string) => void;
  area: LibraryArea;
  onArea: (value: LibraryArea) => void;
  topic: string;
  topics: string[];
  onTopic: (value: string) => void;
  law: string;
  laws: { slug: string; title: string }[];
  onLaw: (value: string) => void;
  contest: string;
  contests: string[];
  onContest: (value: string) => void;
  onReset: () => void;
  /** Abre a matéria inteira, com roteiro de aulas e busca própria. */
  onSubject: (name: string) => void;
  start?: ReactNode;
  articles?: ReactNode;
  articleCount: number;
  contran?: ReactNode;
  notice?: ReactNode;
};

/** A biblioteca em uma janela: matérias à esquerda, conteúdo da escolhida à direita. */
export function LibraryExplorer(p: LibraryExplorerProps) {
  const lawsOnly = p.collection === "laws";
  const [picked, setPicked] = useState<string | null>(null);
  const [item, setItem] = useState<string | null>(null);
  const [filters, setFilters] = useState(false);
  const [closed, setClosed] = useState<string[]>([]);
  // No celular, uma etapa por vez: matérias, lista e conteúdo.
  const rail = useRail("biblioteca");
  const [step, setStep] = useState<"rail" | "list" | "detail">("rail");

  const active = [p.area !== "all", p.topic !== "all", p.law !== "all", p.contest !== "all"].filter(Boolean).length;
  const term = p.query.trim();
  const filtered = term !== "" || active > 0;
  const guides = p.contran && contranInScope({ area: p.area, discipline: "all", contest: p.contest, topic: p.topic }) && p.law === "all"
    ? currentContranGuides(CONTRAN_GUIDES, p.query).length : 0;

  const lawShelves = p.shelves.filter((s) => s.laws.length);
  const others = p.shelves.filter((s) => !s.laws.length);
  const sections = [
    { id: "leis", title: "Leis por área", rows: lawShelves },
    { id: "fundamentos", title: lawsOnly ? "Fundamentos e guias" : "Disciplinas", rows: others },
  ].filter((s) => s.rows.length || (s.id === "leis" && guides));

  const keys = [
    ...(p.articles && p.articleCount ? ["#artigos"] : []),
    ...(p.start && !filtered ? ["#roteiro"] : []),
    ...p.shelves.map((s) => s.name),
    ...(guides ? ["#contran"] : []),
  ];
  const at = picked && keys.includes(picked) ? picked : keys[0];
  const shelf = p.shelves.find((s) => s.name === at);
  const entries = shelf ? [...shelf.laws.map((l) => l.course.slug), ...shelf.materials.map((m) => m.slug)] : [];
  const current = item && entries.includes(item) ? item : entries[0];
  const law = shelf?.laws.find((l) => l.course.slug === current);
  const material = shelf?.materials.find((m) => m.slug === current);
  const lesson = shelf ? p.lessons?.get(shelf.name) : undefined;

  const pick = (key: string) => {
    setPicked(key);
    setItem(null);
    const target = p.shelves.find((s) => s.name === key);
    setStep(target && target.laws.length + target.materials.length === 1 ? "detail" : "list");
  };
  const choose = (slug: string) => {
    setItem(slug);
    setStep("detail");
  };
  const search = (value: string) => {
    setPicked(null);
    setItem(null);
    setStep("rail");
    p.onQuery(value);
  };
  const row = (key: string, label: string, count: number, Icon: LucideIcon) => (
    <li key={key}>
      <button type="button" aria-current={at === key ? "true" : undefined} onClick={() => pick(key)} title={label}>
        <Icon aria-hidden="true" />
        <span>{label}</span>
        <small>{count || ""}</small>
      </button>
    </li>
  );

  return (
    <div className="lx" data-step={step} data-rail={rail.mini ? "mini" : undefined} data-empty={!p.loading && !keys.length ? "" : undefined}>
      <header className="lx-bar">
        <h1>{lawsOnly ? "Legislação e súmulas" : "Materiais por disciplina"}</h1>
        <nav aria-label="Coleções de estudo" className="lx-tabs">
          <button type="button" aria-current={lawsOnly ? "page" : undefined} onClick={() => { setPicked(null); setStep("rail"); p.onCollection("laws"); }}>Leis e Direito</button>
          <button type="button" aria-current={!lawsOnly ? "page" : undefined} onClick={() => { setPicked(null); setStep("rail"); p.onCollection("subjects"); }}>Disciplinas</button>
          <Link to="/dashboard/enem" search={{ tab: "materiais" }}>Enem</Link>
        </nav>
        <div className="lx-find">
          <Search aria-hidden="true" />
          <label className="sr-only" htmlFor="library-search">Pesquisar conteúdo, assunto ou lei</label>
          <input id="library-search" type="search" value={p.query} onChange={(e) => search(e.target.value)}
            placeholder={lawsOnly ? "Buscar lei, artigo ou assunto" : "Buscar disciplina ou assunto"} />
          {p.query && <button type="button" onClick={() => search("")} aria-label="Limpar busca"><X aria-hidden="true" /></button>}
        </div>
        <button type="button" className="lx-tool" aria-expanded={filters} aria-controls="lx-filters" onClick={() => setFilters(!filters)}>
          <SlidersHorizontal aria-hidden="true" /> Filtros {active > 0 && <b>{active}</b>}
        </button>
        <Link to="/dashboard/edital" className="lx-tool"><ListChecks aria-hidden="true" /> Meu edital</Link>
      </header>

      {filters && (
        <div id="lx-filters" className="lx-filters">
          {lawsOnly && (
            <label>Área
              <select value={p.area} onChange={(e) => p.onArea(e.target.value as LibraryArea)}>
                {LIBRARY_AREAS.filter((a) => a.id !== "general").map((a) => <option key={a.id} value={a.id}>{a.title}</option>)}
              </select>
            </label>
          )}
          <label>Assunto
            <select value={p.topic} onChange={(e) => p.onTopic(e.target.value)}>
              <option value="all">Todos os assuntos</option>
              {p.topics.map((name) => <option key={name} value={name}>{topicFilterLabel(name)}</option>)}
            </select>
          </label>
          {lawsOnly && (
            <label>Lei
              <select value={p.law} onChange={(e) => p.onLaw(e.target.value)}>
                <option value="all">Todas as leis da seleção</option>
                {p.laws.map((l) => <option key={l.slug} value={l.slug}>{l.title}</option>)}
              </select>
            </label>
          )}
          {p.contests.length > 1 && (
            <label>Concurso
              <select value={p.contest} onChange={(e) => p.onContest(e.target.value)}>
                <option value="all">Todos os concursos</option>
                {p.contests.map((name) => <option key={name} value={name}>{name}</option>)}
              </select>
            </label>
          )}
        </div>
      )}
      {p.notice}

      <div className="lx-body">
        <nav className="lx-rail" aria-label="Matérias da biblioteca">
          <RailHead title="Matérias" mini={rail.mini} onToggle={rail.toggle} />
          <div className="lx-rail__scroll">
            {p.loading ? <div className="lx-wait" role="status"><span className="sr-only">Carregando a biblioteca</span>{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</div> : <>
              {(keys.includes("#artigos") || keys.includes("#roteiro")) && (
                <ul>
                  {keys.includes("#artigos") && row("#artigos", "Trechos nos artigos", p.articleCount, FileText)}
                  {keys.includes("#roteiro") && row("#roteiro", "O que estudar agora", 0, RouteIcon)}
                </ul>
              )}
              {sections.map((s) => {
                const open = !closed.includes(s.id);
                return (
                  <section key={s.id}>
                    <button type="button" className="lx-rail__fold" aria-expanded={open}
                      onClick={() => setClosed(open ? [...closed, s.id] : closed.filter((x) => x !== s.id))}>
                      {s.title} <ChevronDown aria-hidden="true" />
                    </button>
                    {open && (
                      <ul>
                        {s.rows.map((r) => row(r.name, shortName(r.name), r.laws.length + r.materials.length || (p.lessons?.get(r.name)?.count ?? 0), iconFor(r.name)))}
                        {s.id === "leis" && guides > 0 && row("#contran", "Resoluções do CONTRAN", guides, TrafficCone)}
                      </ul>
                    )}
                  </section>
                );
              })}
            </>}
          </div>
          <footer role="status" aria-live="polite">
            {filtered ? (
              <>
                <span><b>{p.count}</b> {p.count === 1 ? "material encontrado" : "materiais encontrados"}{p.searching ? ", buscando nos textos…" : ""}</span>
                <button type="button" onClick={() => { setPicked(null); p.onReset(); }}>Limpar filtros</button>
              </>
            ) : <span><b>{p.total}</b> materiais, <b>{p.readCount}</b> {p.readCount === 1 ? "lido" : "lidos"}</span>}
          </footer>
        </nav>

        <div className="lx-main">
          <button type="button" className="lx-back" onClick={() => setStep(step === "detail" && entries.length > 1 ? "list" : "rail")}>
            <ArrowLeft aria-hidden="true" /> {step === "detail" && entries.length > 1 ? shelf?.name : "Todas as matérias"}
          </button>
          {p.loading ? <div className="lx-wait" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <i key={i} />)}</div>
            : at === "#artigos" ? <div className="lx-panel lx-articles">{p.articles}</div>
            : at === "#roteiro" ? p.start
            : at === "#contran" ? p.contran
            : !shelf ? (
              <div className="lx-none">
                <SearchX aria-hidden="true" />
                <h2>{p.searching ? "Pesquisando o conteúdo…" : "Nada encontrado"}</h2>
                <p>{p.searching ? "Aguarde a busca nos textos das leis e dos guias publicados." : "Tente outro termo, o número da lei ou limpe os filtros."}</p>
                {!p.searching && <button type="button" className="lx-go" onClick={p.onReset}>Limpar filtros</button>}
              </div>
            ) : (
              <div className="lx-shelf" data-size={entries.length > 12 ? "many" : entries.length > 1 ? "few" : "one"}>
                {entries.length > 1 && (
                  <section className="lx-list" aria-label={shelf.name}>
                    <header>
                      <h2>{shelf.name.replace(" — ", ": ")}</h2>
                      <p>{[shelf.laws.length && plural(shelf.laws.length, "lei", "leis"), shelf.materials.length && plural(shelf.materials.length, "guia", "guias")].filter(Boolean).join(" e ")}{shelf.laws.length > 1 ? ", da mais recente à mais antiga" : ""}</p>
                    </header>
                    <ol>
                      {shelf.laws.map(({ course }) => {
                        const { name, act } = lawNameParts(course.title);
                        return (
                          <li key={course.slug}>
                            <button type="button" aria-current={current === course.slug ? "true" : undefined} onClick={() => choose(course.slug)}>
                              <Scale aria-hidden="true" />
                              <span><b><LibrarySearchMatch text={name} query={p.query} /></b><small><LibrarySearchMatch text={act || lawChronologyLabel(course.slug)} query={p.query} /></small></span>
                              <ChevronRight aria-hidden="true" />
                            </button>
                          </li>
                        );
                      })}
                      {shelf.materials.map((m) => (
                        <li key={m.slug}>
                          <button type="button" aria-current={current === m.slug ? "true" : undefined} onClick={() => choose(m.slug)}>
                            {p.read.has(m.slug) ? <Check aria-label="Já lido" /> : <BookOpenText aria-hidden="true" />}
                            <span><b><LibrarySearchMatch text={m.title} query={p.query} /></b>{m.topic_label !== m.title && <small><LibrarySearchMatch text={m.topic_label} query={p.query} /></small>}</span>
                            <ChevronRight aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}
                <div className="lx-detail">
                  {law && <LawDetail law={law} query={p.query} />}
                  {material && <MaterialDetail item={material} isRead={p.read.has(material.slug)} query={p.query} />}
                  {!entries.length && (
                    <header className="lx-detail__head"><h2>{shelf.name}</h2><p>Esta disciplina é estudada pelo roteiro de aulas, com teoria, aplicação e verificação.</p></header>
                  )}
                  {!law && (
                    <section className="lx-more">
                      {lesson && (
                        <>
                          <h3>Roteiro de aulas</h3>
                          <ol className="lx-index">
                            {lesson.titles.map((title, i) => (
                              <li key={title}>{lesson.panel
                                ? <Link to="/dashboard/painel-investigador" search={{ d: lesson.panel.d, a: lesson.panel.ids[i] } as never}><span>{title}</span><ChevronRight aria-hidden="true" /></Link>
                                : <button type="button" onClick={() => p.onSubject(shelf.name)}><span>{title.replace(/^\d+\s*[·.-]\s*/, "")}</span><ChevronRight aria-hidden="true" /></button>}</li>
                            ))}
                          </ol>
                        </>
                      )}
                      <div className="lx-acts">
                        {lesson?.panel
                          ? <Link to="/dashboard/painel-investigador" search={{ d: lesson.panel.d } as never} className="lx-go"><GraduationCap aria-hidden="true" /> Abrir a disciplina</Link>
                          : <button type="button" onClick={() => p.onSubject(shelf.name)}><GraduationCap aria-hidden="true" /> {lesson ? "Abrir o roteiro" : "Ver a matéria completa"}</button>}
                        <Link to="/dashboard/errors"><RotateCcw aria-hidden="true" /> Rever meus erros</Link>
                      </div>
                    </section>
                  )}
                  <aside className="lx-scene" aria-label="Próximo passo">
                    <div>
                      <p>{law ? "Leu um bloco? Confirme com questões desta lei." : "Terminou a leitura? Confirme com questões da matéria."}</p>
                      <Link to="/dashboard/question-trainer" search={(law ? { law: law.course.slug, go: "1", reinforce: "1" } : disciplinePracticeSearch(shelf.name)) as never}><ListChecks aria-hidden="true" /> Treinar questões</Link>
                    </div>
                  </aside>
                </div>
              </div>
            )}
        </div>
      </div>
    </div>
  );
}

/** A lei escolhida: por onde estudar, o índice dos blocos e os guias de aprofundamento. */
export function LawDetail({ law: { course, related }, query = "" }: { law: ShelfLaw; query?: string }) {
  const { name, act } = lawNameParts(course.title);
  const { chapters, current_units: units } = course.overview;
  const source = LAW_CHRONOLOGY[course.slug]?.source_url ?? course.source_url;
  return (
    <>
      <header className="lx-detail__head">
        <h2><LibrarySearchMatch text={name} query={query} /></h2>
        <p>{act && <><LibrarySearchMatch text={act} query={query} />. </>}{lawChronologyLabel(course.slug)}.</p>
        <p>{plural(units, "dispositivo vigente", "dispositivos vigentes")} em {plural(chapters.length, "bloco", "blocos")}.</p>
      </header>
      <div className="lx-acts">
        <Link to="/dashboard/legal-course/$slug" params={{ slug: course.slug }} className="lx-go">Estudar artigo por artigo <ArrowRight aria-hidden="true" /></Link>
        <Link to="/dashboard/library/$slug" params={{ slug: course.material_slug }}><BookOpenText aria-hidden="true" /> Resumo, exemplos e flashcards</Link>
        <Link to="/dashboard/question-trainer" search={{ law: course.slug, go: "1", reinforce: "1" }}><ListChecks aria-hidden="true" /> Questões</Link>
        {source && <a href={source} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden="true" /> Texto oficial</a>}
      </div>
      {related.length > 0 && (
        <details className="lx-fold" open={related.length < 4}>
          <summary>Aprofundamentos <small>{related.length}</small><ChevronDown aria-hidden="true" /></summary>
          <ul className="lx-index">
            {related.map((m) => (
              <li key={m.slug}><Link to="/dashboard/library/$slug" params={{ slug: m.slug }}><span><LibrarySearchMatch text={m.title} query={query} /></span><ChevronRight aria-hidden="true" /></Link></li>
            ))}
          </ul>
        </details>
      )}
      {chapters.length > 0 && (
        <details className="lx-fold" open>
          <summary>Índice da lei <small>{chapters.length}</small><ChevronDown aria-hidden="true" /></summary>
          <ol className="lx-index">
            {chapters.map((c, i) => (
              <li key={`${i}-${c.title}`}><Link to="/dashboard/legal-course/$slug" params={{ slug: course.slug }} search={{ bloco: c.title }}><span title={c.title}>{chapterName(c.title)}</span><small>{plural(c.count, "artigo", "artigos")}</small></Link></li>
            ))}
          </ol>
        </details>
      )}
    </>
  );
}

function MaterialDetail({ item, isRead, query }: { item: StudyMaterialSummary; isRead: boolean; query: string }) {
  const priority = studyPriorityFor(item.contest_name, item.discipline, `${item.topic_label} ${item.title}`);
  return (
    <>
      <header className="lx-detail__head">
        <h2><LibrarySearchMatch text={item.title} query={query} /></h2>
        <p><LibrarySearchMatch text={item.topic_label} query={query} />{isRead ? ". Já lido." : ""}</p>
        {priority && <p className="lx-prio">{studyPriorityLabel(priority)}</p>}
      </header>
      {item.summary && <p className="lx-text"><LibrarySearchMatch text={item.summary} query={query} /></p>}
      <div className="lx-acts">
        <Link to="/dashboard/library/$slug" params={{ slug: item.slug }} className="lx-go">{isRead ? "Ler de novo" : "Abrir leitura"} <ArrowRight aria-hidden="true" /></Link>
      </div>
    </>
  );
}
