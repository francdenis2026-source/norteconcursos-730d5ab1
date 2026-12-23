import { INVESTIGATOR_LOCAL_IDS } from "@/lib/investigatorStudyRoutes";
import { videosSearch, visualSearch } from "@/lib/lessonSupport";
import { isPanelOnly } from "@/lib/panelOnly";
import { ARQ_PROVAS } from "@/data/arquivologiaCobranca";
import * as React from "react";
import { Link } from "@tanstack/react-router";
import {
  Images,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenText,
  ChevronDown,
  FileText,
  ListChecks,
  Map as MapIcon,
  Newspaper,
  PlayCircle,
  Radar,
  Search,
  type LucideIcon,
} from "lucide-react";
import { RailHead, useRail } from "@/components/library/RailHead";
import { byCharge, ChargeMeter, chargeText, TopicList, type ChargedTopic } from "@/components/dashboard/TopicList";
import { useMaterialFocus } from "@/hooks/useMaterialFocus";
import { percent } from "@/lib/examFocus";
import type { MaterialFocus } from "@/lib/materialFocus";
import { studyOrder } from "@/lib/topicOrder";
import { editalPlace, investigadorBlockMeta } from "@/lib/investigadorSyllabus";
import { readingFor } from "@/lib/editalReading";
import { pcAcItemHref } from "@/lib/pcAcOverview";
import { topicTitle } from "@/lib/topicOrder";
import { disciplinePracticeSearch } from "@/lib/practiceLink";
import { normalizeLibrarySearch } from "@/lib/librarySearch";
import "@/styles/library-explorer.css";
import "@/styles/material-blocos.css";
import "@/styles/material-blocos-v2.css";

export type BlockTopic = {
  label: string;
  count: number;
  slug: string | null;
  slugs: string[];
  estudo?: { area: string; topic: string };
};

export type BlockCard = {
  key: string;
  name: string;
  icon: LucideIcon;
  summary: string;
  open: () => void;
  topics: BlockTopic[];
  direct?: boolean;
};

export type AcreTab = "areas" | "radar" | "atual" | "videos";

type Props = {
  userId: string | undefined;
  cards: BlockCard[];
  read: Set<string>;
  loading: boolean;
  onQuestions: (name: string) => void;
  renderLessons: (name: string) => React.ReactNode;
  renderAcre: (tab: AcreTab) => React.ReactNode;
  acreNewsCount: number;
  tools: { to: string; search?: Record<string, string> | undefined; icon: LucideIcon; title: string }[];
};

type Row = BlockCard & { place: ReturnType<typeof editalPlace>; total: number; seen: number };

const STORE = "mbk-open-v3";
const fmt = (n: number) => n.toLocaleString("pt-BR");

function loadState(): { closed: string[]; disc: string | null } {
  try {
    const raw = localStorage.getItem(STORE);
    if (raw) return JSON.parse(raw) as { closed: string[]; disc: string | null };
  } catch {
    /* armazenamento indisponível */
  }
  return { closed: ["ferramentas"], disc: null };
}

/**
 * Disciplinas na ordem do edital do cargo ativado (PC-AC 001/2026): blocos retráteis à esquerda e, ao lado,
 * a disciplina escolhida. Com cargo ativado, os assuntos vêm dos mais cobrados para os menos; sem cargo, em ordem de estudo.
 */
export function MaterialBlocks({ userId, cards, read, loading, onQuestions, renderLessons, renderAcre, acreNewsCount, tools }: Props) {
  const { cargoId, focus, checking } = useMaterialFocus(userId);
  const [order, setOrder] = React.useState<Order>("cobrados");
  const rows = React.useMemo<Row[]>(
    () =>
      cards.map((card) => {
        const total = card.topics.reduce((n, t) => n + t.slugs.length, 0);
        const seen = card.topics.reduce((n, t) => n + t.slugs.filter((x) => read.has(x)).length, 0);
        return { ...card, place: editalPlace(card.name, cargoId ?? undefined), total, seen };
      }),
    [cards, read, cargoId],
  );

  const blocks = React.useMemo(() => {
    const out = [0, 1, 2, 3].map((index) => {
      const list = rows
        .filter((r) => (r.place ? r.place.block : 3) === index)
        .sort((a, b) => (a.place?.order ?? 99) - (b.place?.order ?? 99) || a.name.localeCompare(b.name, "pt-BR"));
      return { index, meta: investigadorBlockMeta(index), rows: list };
    });
    return out.filter((b) => b.rows.length > 0);
  }, [rows]);

  const [state, setState] = React.useState<{ closed: string[]; disc: string | null }>({ closed: ["ferramentas"], disc: null });
  const rail = useRail("materiais");
  const [step, setStep] = React.useState<"rail" | "detail">("rail");
  React.useEffect(() => setState(loadState()), []);
  const save = (next: { closed: string[]; disc: string | null }) => {
    setState(next);
    try {
      localStorage.setItem(STORE, JSON.stringify(next));
    } catch {
      /* armazenamento indisponível */
    }
  };
  const weightOf = (row: Row) => {
    const weight = row.place && focus?.weights.get(row.place.id);
    return weight ? percent(weight) : null;
  };
  // Penal e Processual, por exemplo, são uma disciplina só no edital: o peso é dos dois juntos.
  const partner = (row: Row) => rows.find((other) => other !== row && row.place && other.place?.id === row.place.id)?.name;
  const total = rows.reduce((n, r) => n + r.total, 0);
  const seen = rows.reduce((n, r) => n + r.seen, 0);
  const ordered = blocks.flatMap((b) => b.rows).filter((r) => !r.direct);
  const current = ordered.find((r) => r.key === state.disc) ?? ordered.find((r) => r.seen < r.total) ?? ordered[0];
  const list = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    list.current?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: "nearest" });
  }, [current?.key, loading]);
  // Grupo fechado continua mostrando a disciplina aberta; no painel só de ícones nada fica escondido.
  const fold = (id: string, title: string, items: { key: string; node: React.ReactNode }[], done = 0) => {
    const open = !state.closed.includes(id);
    const shown = open || rail.mini ? items : items.filter((item) => item.key === current?.key);
    return (
      <section key={id} data-bloco={id}>
        <button type="button" className="lx-rail__fold" aria-expanded={open}
          onClick={() => save({ ...state, closed: open ? [...state.closed, id] : state.closed.filter((x) => x !== id) })}>
          <span>{title} <small>{done ? `${done} de ${items.length} em estudo` : items.length}</small></span> <ChevronDown aria-hidden="true" />
        </button>
        {shown.length > 0 && <ul>{shown.map((item) => item.node)}</ul>}
      </section>
    );
  };

  return (
    <div className="lx" data-step={step} data-rail={rail.mini ? "mini" : undefined} aria-busy={loading || undefined}>
      <div className="lx-body">
        <nav className="lx-rail" aria-label="Disciplinas do edital">
          <RailHead title="Disciplinas" mini={rail.mini} onToggle={rail.toggle} />
          <div className="lx-rail__scroll mb-rail" ref={list}>
            {loading ? <div className="lx-wait">{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</div> : <>
              {blocks.map((block) => fold(block.meta.id, block.meta.title, block.rows.map((row) => ({
                key: row.key,
                node: (
                  <li key={row.key}>
                    <button type="button" title={[row.name, weightOf(row) && `${weightOf(row)} da prova${partner(row) ? `, junto com ${partner(row)}` : ""}`, row.total > 0 && `${row.seen} de ${row.total} materiais lidos`].filter(Boolean).join(", ")}
                      aria-current={row.key === current?.key ? "true" : undefined}
                      onClick={() => { if (row.direct) { row.open(); return; } save({ ...state, disc: row.key }); setStep("detail"); }}>
                      <row.icon aria-hidden="true" />
                      <span>{row.name}</span>
                      {row.direct ? <ArrowRight aria-hidden="true" /> : <small>{weightOf(row) ?? (row.total ? `${row.seen}/${row.total}` : row.topics.length || "")}</small>}
                      {row.total > 0 && <i aria-hidden="true"><u style={{ width: `${(100 * row.seen) / row.total}%` }} /></i>}
                    </button>
                  </li>
                ),
              })), block.rows.filter((row) => row.seen > 0).length))}
              {fold("ferramentas", "Ferramentas de estudo", tools.map(({ to, search, icon: Icon, title }) => ({
                key: title,
                node: (
                  <li key={title}>
                    <Link to={to} search={(search ?? {}) as never} title={title}><Icon aria-hidden="true" /><span>{title}</span></Link>
                  </li>
                ),
              })))}
            </>}
          </div>
          <footer><span><b>{fmt(seen)}</b> de <b>{fmt(total)}</b> materiais lidos{focus && ". A porcentagem é o peso na sua prova."}</span></footer>
        </nav>
        <div className="lx-main">
          <button type="button" className="lx-back" onClick={() => setStep("rail")}><ArrowLeft aria-hidden="true" /> Todas as disciplinas</button>
          {!loading && current && (
            <DisciplineItem key={current.key} row={current} read={read} onQuestions={onQuestions} renderLessons={renderLessons} renderAcre={renderAcre} acreNewsCount={acreNewsCount} focus={focus} checking={checking} order={order} onOrder={setOrder} />
          )}
        </div>
      </div>
    </div>
  );
}

/** Nestas disciplinas cada estado cobra a sua história e as suas leis. */
const LOCAL = /acre|institucional/i;
type Order = "cobrados" | "estudo";
type Section = "assuntos" | "edital" | "aulas" | AcreTab;

function DisciplineItem({
  row,
  read,
  onQuestions,
  renderLessons,
  renderAcre,
  acreNewsCount,
  focus,
  checking,
  order,
  onOrder,
}: {
  row: Row;
  read: Set<string>;
  onQuestions: (name: string) => void;
  renderLessons: (name: string) => React.ReactNode;
  renderAcre: (tab: AcreTab) => React.ReactNode;
  acreNewsCount: number;
  focus: MaterialFocus | null;
  checking: boolean;
  order: Order;
  onOrder: (order: Order) => void;
}) {
  const isAcre = row.key === "realidade-acre";
  /** Fonte única: as aulas ficam no Painel do Investigador, já em ordem de cobrança. */
  const inPanel = isPanelOnly(row.name);
  const area = row.place ? INVESTIGATOR_LOCAL_IDS[row.place.id] : undefined;
  const bloco = investigadorBlockMeta(row.place?.block ?? 3);
  const [section, setSection] = React.useState<Section>("assuntos");
  const [filter, setFilter] = React.useState("");
  const pct = row.total ? Math.round((100 * row.seen) / row.total) : 0;
  const charged = React.useMemo<ChargedTopic[] | null>(() => {
    if (!focus || !row.place || inPanel) return null;
    const charges = focus.rank(row.name, row.topics.map((t) => t.label));
    return charges.some((c) => c.level || c.priority) ? row.topics.map((t, i) => ({ ...t, charge: charges[i] })) : null;
  }, [focus, row, inPanel]);
  const editalCharges = React.useMemo(() => (focus && row.place ? focus.rank(row.name, row.place.topics) : null), [focus, row]);
  const grouped = !!charged && order === "cobrados";
  const topics = React.useMemo<ChargedTopic[]>(() => (grouped ? byCharge(charged) : inPanel ? row.topics : studyOrder(charged ?? row.topics)), [grouped, charged, row, inPanel]);
  const pool = charged?.find((t) => t.charge)?.charge?.pool ?? 0;
  const next = topics.flatMap((t) => t.slugs).find((x) => !read.has(x));
  const weight = row.place && focus?.weights.get(row.place.id);
  const editalCount = row.place?.topics.length ?? 0;
  const shown = topics.filter((t) => !filter || normalizeLibrarySearch(t.label).includes(normalizeLibrarySearch(filter)));

  const tabs: { id: Section; label: string; icon: LucideIcon; n?: number }[] = [
    { id: "assuntos", label: "Assuntos", icon: BookOpenText, n: row.topics.length },
    ...(editalCount ? [{ id: "edital" as Section, label: "Edital", icon: FileText, n: editalCount }] : []),
    ...(isAcre
      ? [
          { id: "areas" as Section, label: "Mapas", icon: MapIcon },
          { id: "radar" as Section, label: "Radar", icon: Radar },
          { id: "atual" as Section, label: "Atualidades", icon: Newspaper, n: acreNewsCount },
          { id: "videos" as Section, label: "Vídeos", icon: PlayCircle },
        ]
      : row.direct || inPanel
        ? []
        : [{ id: "aulas" as Section, label: "Aulas", icon: PlayCircle }]),
  ];

  return (
    <div className="lx-detail" data-section={section} data-bloco={bloco.id}>
          <header className="lx-detail__head mb-head">
            <div>
              <h2>{row.name} <small className="mb-bloco">{bloco.title}</small></h2>
              <p>
                {row.topics.length} assuntos{editalCount > 0 && ` · ${editalCount} itens no edital`} · {row.summary}{weight ? ` · ${percent(weight)} da prova` : ""}
              </p>
              {row.total > 0 && (
                <span className="mb-read">
                  <i aria-hidden="true"><u style={{ width: `${pct}%` }} /></i> {pct}% lido
                </span>
              )}
            </div>
          <div className="lx-acts">
            {next ? (
              <Link to="/dashboard/library/$slug" params={{ slug: next }} className="lx-go">
                {grouped ? (row.seen ? "Seguir pelo mais cobrado" : "Começar pelo mais cobrado") : row.seen ? "Continuar de onde parei" : "Começar pelo primeiro assunto"} <ArrowRight aria-hidden="true" />
              </Link>
            ) : row.total > 0 ? null : (
              <button type="button" className="lx-go" onClick={row.open}>
                {inPanel ? "Abrir as aulas" : "Abrir disciplina"} <ArrowRight aria-hidden="true" />
              </button>
            )}
            <button type="button" onClick={() => onQuestions(row.name)}>
              <ListChecks aria-hidden="true" /> Questões
            </button>
            {area && <Link to="/dashboard/flashcards" search={visualSearch(area) as never}><Images aria-hidden="true" /> Estudo visual</Link>}
            {area && inPanel && <Link to="/dashboard/media" search={videosSearch(area) as never}><PlayCircle aria-hidden="true" /> Videoaulas</Link>}
            {row.total > 0 && (
              <button type="button" onClick={row.open}>
                <BookOpen aria-hidden="true" /> Disciplina completa
              </button>
            )}
          </div>
          </header>

          <div className="mb-tabs">
          <div className="lx-sections" role="tablist" aria-label={`Conteúdo de ${row.name}`}>
            {tabs.map((t) => {
              const TabIcon = t.icon;
              return (
                <button key={t.id} type="button" role="tab" aria-selected={section === t.id} onClick={() => setSection(t.id)}>
                  <TabIcon aria-hidden="true" /> {t.label} {t.n ? <small>{t.n}</small> : null}
                </button>
              );
            })}
          </div>
            {section === "assuntos" && row.topics.length > 8 && (
              <label className="lx-filter">
                <Search aria-hidden="true" />
                <input
                  type="search"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  placeholder="Filtrar assuntos"
                  aria-label={`Filtrar assuntos de ${row.name}`}
                />
              </label>
            )}
          </div>

          <div className="lx-pane" role="tabpanel">
            {section === "assuntos" && checking && <div className="lx-wait">{Array.from({ length: 8 }, (_, i) => <i key={i} />)}</div>}
            {section === "assuntos" && !checking && (
              <>
                {row.place && row.topics.length > 1 && (
                  <div className="mb-focus">
                    {inPanel ? (
                      <p><b>Ordem de cobrança</b>: do assunto com mais itens ao de menos, em {ARQ_PROVAS.length} provas de 2025 e 2026. Cada assunto abre a aula do Painel do Investigador.</p>
                    ) : charged && focus ? (
                      <>
                        <p>
                          <b>{focus.cargo}</b>
                          {pool > 1 ? `: o que caiu em ${pool} provas do mesmo tipo de cargo${LOCAL.test(row.name) ? ", com o tema equivalente em outros estados" : ""}.` : ": prioridades do edital. Há poucas provas desta disciplina para comparar."}
                        </p>
                        <span className="mb-seg" role="group" aria-label="Ordem dos assuntos">
                          <button type="button" aria-pressed={order === "cobrados"} onClick={() => onOrder("cobrados")}>Mais cobrados</button>
                          <button type="button" aria-pressed={order === "estudo"} onClick={() => onOrder("estudo")}>Ordem de estudo</button>
                        </span>
                      </>
                    ) : focus ? (
                      <p>Em ordem de estudo. Há poucas provas desta disciplina para o seu cargo, então ainda não dá para comparar os assuntos.</p>
                    ) : (
                      <>
                        <p><b>Ordem de estudo</b>: comece pelos conceitos e avance pela numeração.</p>
                        <Link to="/dashboard/edital">Ativar meu edital e ver os mais cobrados <ArrowRight aria-hidden="true" /></Link>
                      </>
                    )}
                  </div>
                )}
                <TopicList topics={shown} read={read} discipline={row.name} grouped={grouped}
                  empty={row.topics.length ? `Nenhum assunto com “${filter}”.` : "Os guias desta disciplina estão em preparação. Veja o programa do edital e as aulas nas abas acima."} />
              </>
            )}
            {section === "edital" && (
              <ol className="mb-edital">
                {row.place?.topics.map((t, i) => (
                  <EditalItem key={i} number={i + 1} text={t} charge={editalCharges?.[i]} discipline={row.name} topics={row.topics} read={read} lesson={pcAcItemHref(row.place!.id, i)} onDiscipline={row.open} />
                ))}
              </ol>
            )}
            {section === "aulas" && <div className="mbk-lessons">{renderLessons(row.name)}</div>}
            {(section === "areas" || section === "radar" || section === "atual" || section === "videos") && (
              <div className="mbk-acre">{renderAcre(section)}</div>
            )}
          </div>
          <aside className="lx-scene" aria-label="Próximo passo">
            <div>
              <p>Terminou um assunto? Confirme com questões da disciplina.</p>
              <Link to="/dashboard/question-trainer" search={disciplinePracticeSearch(row.name) as never}><ListChecks aria-hidden="true" /> Treinar questões</Link>
            </div>
          </aside>
    </div>
  );
}

/** Item do edital: o texto abre a leitura mais próxima e, embaixo, ficam as outras leituras do mesmo item. */
function EditalItem({ number, text, charge, discipline, topics, read, lesson, onDiscipline }: {
  number: number;
  text: string;
  charge: ChargedTopic["charge"];
  discipline: string;
  topics: BlockTopic[];
  read: Set<string>;
  lesson: string | null;
  onDiscipline: () => void;
}) {
  const found = React.useMemo(() => {
    const seen = new Set<string>();
    return readingFor(text, topics.map((t) => t.label)).map((i) => topics[i]!).filter((t) => {
      const key = topicTitle(t.label);
      return seen.has(key) ? false : !!seen.add(key);
    });
  }, [text, topics]);
  const hrefOf = (t: BlockTopic) =>
    t.estudo ? `/dashboard/estudo-pc-acre?area=${t.estudo.area}&topic=${t.estudo.topic}`
      : t.slug ? `/dashboard/library/${t.slug}`
        : `/dashboard/library?collection=subjects&discipline=${encodeURIComponent(discipline)}&q=${encodeURIComponent(t.label)}`;
  const links = found.map((t) => ({ href: hrefOf(t), label: topicTitle(t.label), done: t.slugs.length > 0 && t.slugs.every((x) => read.has(x)) }));
  if (lesson && !links.some((l) => l.href === lesson)) links.push({ href: lesson, label: "Aula do item", done: false });
  const body = <><b>{number}</b><span>{text}</span>{charge && <ChargeMeter level={charge.level} />}</>;
  const title = [links[0] ? `Ler: ${links[0].label}` : "Abrir os materiais da disciplina", charge && chargeText(charge)].filter(Boolean).join(". ");
  return (
    <li>
      {links[0] ? <Link to={links[0].href as never} title={title}>{body}</Link> : <button type="button" title={title} onClick={onDiscipline}>{body}</button>}
      <p>
        <BookOpenText aria-hidden="true" />
        {links.length ? links.map((l) => <Link key={l.href} to={l.href as never}>{l.label}{l.done && <small> lido</small>}</Link>) : <button type="button" onClick={onDiscipline}>Materiais de {discipline}</button>}
      </p>
    </li>
  );
}
