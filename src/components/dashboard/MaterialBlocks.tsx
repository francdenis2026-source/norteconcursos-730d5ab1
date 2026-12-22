import * as React from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenText,
  Check,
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
import { investigadorBlockMeta, investigadorPlace } from "@/lib/investigadorSyllabus";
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
  cards: BlockCard[];
  read: Set<string>;
  loading: boolean;
  onQuestions: (name: string) => void;
  renderLessons: (name: string) => React.ReactNode;
  renderAcre: (tab: AcreTab) => React.ReactNode;
  acreNewsCount: number;
  tools: { to: string; search?: Record<string, string> | undefined; icon: LucideIcon; title: string }[];
};

type Row = BlockCard & { place: ReturnType<typeof investigadorPlace>; total: number; seen: number };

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
 * Disciplinas na ordem do edital de Oficial Investigador (PC-AC 001/2026): blocos retráteis à esquerda e,
 * ao lado, a disciplina escolhida com assuntos, programa do edital e aulas.
 */
export function MaterialBlocks({ cards, read, loading, onQuestions, renderLessons, renderAcre, acreNewsCount, tools }: Props) {
  const rows = React.useMemo<Row[]>(
    () =>
      cards.map((card) => {
        const total = card.topics.reduce((n, t) => n + t.slugs.length, 0);
        const seen = card.topics.reduce((n, t) => n + t.slugs.filter((x) => read.has(x)).length, 0);
        return { ...card, place: investigadorPlace(card.name), total, seen };
      }),
    [cards, read],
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
                    <button type="button" title={row.total ? `${row.name}: ${row.seen} de ${row.total} materiais lidos` : row.name}
                      aria-current={row.key === current?.key ? "true" : undefined}
                      onClick={() => { if (row.direct) { row.open(); return; } save({ ...state, disc: row.key }); setStep("detail"); }}>
                      <row.icon aria-hidden="true" />
                      <span>{row.name}</span>
                      {row.direct ? <ArrowRight aria-hidden="true" /> : <small>{row.total ? `${row.seen}/${row.total}` : row.topics.length || ""}</small>}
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
          <footer><span><b>{fmt(seen)}</b> de <b>{fmt(total)}</b> materiais lidos</span></footer>
        </nav>
        <div className="lx-main">
          <button type="button" className="lx-back" onClick={() => setStep("rail")}><ArrowLeft aria-hidden="true" /> Todas as disciplinas</button>
          {!loading && current && (
            <DisciplineItem key={current.key} row={current} read={read} onQuestions={onQuestions} renderLessons={renderLessons} renderAcre={renderAcre} acreNewsCount={acreNewsCount} />
          )}
        </div>
      </div>
    </div>
  );
}

type Section = "assuntos" | "edital" | "aulas" | AcreTab;

function DisciplineItem({
  row,
  read,
  onQuestions,
  renderLessons,
  renderAcre,
  acreNewsCount,
}: {
  row: Row;
  read: Set<string>;
  onQuestions: (name: string) => void;
  renderLessons: (name: string) => React.ReactNode;
  renderAcre: (tab: AcreTab) => React.ReactNode;
  acreNewsCount: number;
}) {
  const isAcre = row.key === "realidade-acre";
  const bloco = investigadorBlockMeta(row.place?.block ?? 3);
  const [section, setSection] = React.useState<Section>("assuntos");
  const [filter, setFilter] = React.useState("");
  const pct = row.total ? Math.round((100 * row.seen) / row.total) : 0;
  const next = row.topics.flatMap((t) => t.slugs).find((x) => !read.has(x));
  const editalCount = row.place?.topics.length ?? 0;
  const shown = row.topics.filter((t) => !filter || normalizeLibrarySearch(t.label).includes(normalizeLibrarySearch(filter)));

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
      : row.direct
        ? []
        : [{ id: "aulas" as Section, label: "Aulas", icon: PlayCircle }]),
  ];

  return (
    <div className="lx-detail" data-section={section} data-bloco={bloco.id}>
          <header className="lx-detail__head mb-head">
            <div>
              <h2>{row.name} <small className="mb-bloco">{bloco.title}</small></h2>
              <p>
                {row.topics.length} assuntos{editalCount > 0 && ` · ${editalCount} itens no edital`} · {row.summary}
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
                {row.seen ? "Continuar de onde parei" : "Começar pelo primeiro assunto"} <ArrowRight aria-hidden="true" />
              </Link>
            ) : row.total > 0 ? null : (
              <button type="button" className="lx-go" onClick={row.open}>
                Abrir disciplina <ArrowRight aria-hidden="true" />
              </button>
            )}
            <button type="button" onClick={() => onQuestions(row.name)}>
              <ListChecks aria-hidden="true" /> Questões
            </button>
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
            {section === "assuntos" && (
                <ol className="lx-index lx-topics">
                  {shown.map((topic) => {
                    const done = topic.slugs.filter((x) => read.has(x)).length;
                    const inner = (
                      <>
                        {done && done === topic.slugs.length ? <Check aria-label="Lido" /> : <BookOpenText aria-hidden="true" />}
                        <span>{topic.label}</span>
                        {topic.count > 1 ? <small>{done ? `${done} de ${topic.count}` : `${topic.count} materiais`}</small> : <ArrowRight aria-hidden="true" />}
                      </>
                    );
                    return (
                      <li key={topic.label}>
                        {topic.estudo ? (
                          <Link to="/dashboard/estudo-pc-acre" search={{ area: topic.estudo.area, topic: topic.estudo.topic }}>{inner}</Link>
                        ) : topic.slug ? (
                          <Link to="/dashboard/library/$slug" params={{ slug: topic.slug }}>{inner}</Link>
                        ) : (
                          <Link to="/dashboard/library" search={{ collection: "subjects", discipline: row.name, q: topic.label }}>{inner}</Link>
                        )}
                      </li>
                    );
                  })}
                  {!shown.length && <li className="lx-empty">{row.topics.length ? `Nenhum assunto com “${filter}”.` : "Os guias desta disciplina estão em preparação. Veja o programa do edital e as aulas nas abas acima."}</li>}
                </ol>
            )}
            {section === "edital" && (
              <ol className="lx-index lx-topics">
                {row.place?.topics.map((t, i) => (
                  <li key={i}><span><b>{i + 1}</b>{t}</span></li>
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
