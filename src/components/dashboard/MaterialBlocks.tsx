import * as React from "react";
import { Link } from "@tanstack/react-router";
import {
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
import { investigadorBlockMeta, investigadorPlace } from "@/lib/investigadorSyllabus";
import { normalizeLibrarySearch } from "@/lib/librarySearch";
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
};

type Row = BlockCard & { place: ReturnType<typeof investigadorPlace>; total: number; seen: number };

const STORE = "mbk-open-v1";
const fmt = (n: number) => n.toLocaleString("pt-BR");

function loadOpen(): { blocks: string[]; disc: string | null } {
  try {
    const raw = localStorage.getItem(STORE);
    if (raw) return JSON.parse(raw) as { blocks: string[]; disc: string | null };
  } catch {
    /* armazenamento indisponível */
  }
  return { blocks: ["basicos"], disc: null };
}

/**
 * Disciplinas agrupadas como o edital de Oficial Investigador (PC-AC 001/2026): blocos retráteis,
 * disciplinas retráteis e, dentro de cada uma, assuntos, programa do edital e aulas também retráteis.
 */
export function MaterialBlocks({ cards, read, loading, onQuestions, renderLessons, renderAcre, acreNewsCount }: Props) {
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

  const [state, setState] = React.useState<{ blocks: string[]; disc: string | null }>({ blocks: ["basicos"], disc: null });
  React.useEffect(() => setState(loadOpen()), []);
  const save = (next: { blocks: string[]; disc: string | null }) => {
    setState(next);
    try {
      localStorage.setItem(STORE, JSON.stringify(next));
    } catch {
      /* armazenamento indisponível */
    }
  };
  const toggleBlock = (id: string) =>
    save({ ...state, blocks: state.blocks.includes(id) ? state.blocks.filter((b) => b !== id) : [...state.blocks, id] });
  const allOpen = blocks.every((b) => state.blocks.includes(b.meta.id));
  const collapsed = blocks.filter((b) => !state.blocks.includes(b.meta.id));
  const grandTotal = rows.reduce((n, r) => n + r.total, 0);
  const grandSeen = rows.reduce((n, r) => n + r.seen, 0);
  const pct = grandTotal ? Math.round((100 * grandSeen) / grandTotal) : 0;

  if (loading)
    return (
      <div className="mbk" aria-busy="true">
        {[0, 1, 2].map((n) => (
          <div key={n} className="mbk-skel" />
        ))}
      </div>
    );

  return (
    <div className="mbk">
      <header className="mbk-top">
        <div>
          <strong>Oficial Investigador de Polícia</strong>
          <span>
            {rows.length} disciplinas · {pct}% lido ({fmt(grandSeen)} de {fmt(grandTotal)} materiais)
          </span>
        </div>
        <button
          type="button"
          className="mbk-all"
          onClick={() => save({ disc: allOpen ? null : state.disc, blocks: allOpen ? [] : blocks.map((b) => b.meta.id) })}
        >
          {allOpen ? "Recolher blocos" : "Expandir blocos"}
        </button>
      </header>

      {blocks.map((block) => {
        const id = block.meta.id;
        const open = state.blocks.includes(id);
        const total = block.rows.reduce((n, r) => n + r.total, 0);
        const seen = block.rows.reduce((n, r) => n + r.seen, 0);
        const bp = total ? Math.round((100 * seen) / total) : 0;
        const subjects = block.rows.reduce((n, r) => n + r.topics.length, 0);
        return (
          <section key={id} className="mbk-block" data-block={id} data-open={open || undefined} aria-label={block.meta.title}>
            <button
              type="button"
              className="mbk-block__head"
              aria-expanded={open}
              aria-controls={`mbk-b-${id}`}
              onClick={() => toggleBlock(id)}
            >
              <span className="mbk-block__tag" aria-hidden="true">
                {block.index < 3 ? block.index + 1 : "+"}
              </span>
              <span className="mbk-block__txt">
                <b>{block.meta.title}</b>
                <small>
                  {block.rows.length} {block.rows.length === 1 ? "disciplina" : "disciplinas"} · {fmt(subjects)} assuntos
                  {total ? ` · ${bp}% lido` : ""}
                </small>
              </span>
              <i className="mbk-bar" aria-hidden="true">
                <em style={{ width: `${bp}%` }} />
              </i>
              <ChevronDown className="mbk-chev" aria-hidden="true" />
            </button>
            {open && (
              <div id={`mbk-b-${id}`} className="mbk-block__body">
                <p className="mbk-hint">{block.meta.hint}</p>
                <ul className="mbk-list">
                  {block.rows.map((row, i) => (
                    <DisciplineItem
                      key={row.key}
                      row={row}
                      n={i + 1}
                      read={read}
                      open={state.disc === row.key}
                      onToggle={() => save({ ...state, disc: state.disc === row.key ? null : row.key })}
                      onQuestions={onQuestions}
                      renderLessons={renderLessons}
                      renderAcre={renderAcre}
                      acreNewsCount={acreNewsCount}
                    />
                  ))}
                </ul>
              </div>
            )}
          </section>
        );
      })}

      {collapsed.length > 0 && (
        <section className="mbk-overview" aria-label="Blocos recolhidos do edital">
          <header className="mbk-overview__head">
            <strong>Visão geral do edital</strong>
            <span>Blocos recolhidos ficam resumidos aqui: progresso, disciplinas e um toque para abrir.</span>
          </header>
          <div className="mbk-overview__grid">
            {collapsed.map((block) => {
              const total = block.rows.reduce((n, r) => n + r.total, 0);
              const seen = block.rows.reduce((n, r) => n + r.seen, 0);
              const bp = total ? Math.round((100 * seen) / total) : 0;
              const subjects = block.rows.reduce((n, r) => n + r.topics.length, 0);
              return (
                <article key={block.meta.id} className="mbk-ovcard" data-block={block.meta.id}>
                  <button
                    type="button"
                    className="mbk-ovcard__head"
                    aria-expanded="false"
                    aria-controls={`mbk-b-${block.meta.id}`}
                    onClick={() => toggleBlock(block.meta.id)}
                    title={block.meta.hint}
                  >
                    <span className="mbk-ovcard__tag" aria-hidden="true">
                      {block.index < 3 ? block.index + 1 : "+"}
                    </span>
                    <span className="mbk-ovcard__txt">
                      <b>{block.meta.title}</b>
                      <small>
                        {block.rows.length} {block.rows.length === 1 ? "disciplina" : "disciplinas"} · {fmt(subjects)} assuntos
                        {total ? ` · ${bp}% lido` : ""}
                      </small>
                    </span>
                    <i className="mbk-bar" aria-hidden="true">
                      <em style={{ width: `${bp}%` }} />
                    </i>
                    <ArrowRight className="mbk-ovcard__chev" aria-hidden="true" />
                  </button>
                  <ul className="mbk-ovcard__list">
                    {block.rows.slice(0, 5).map((r) => {
                      const p = r.total ? Math.round((100 * r.seen) / r.total) : null;
                      return (
                        <li key={r.key}>
                          <span>{r.name}</span>
                          <b>{p === null ? "—" : `${p}%`}</b>
                        </li>
                      );
                    })}
                    {block.rows.length > 5 && <li className="mbk-ovcard__more">+ {block.rows.length - 5} disciplinas</li>}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

type Section = "assuntos" | "edital" | "aulas" | AcreTab;

function DisciplineItem({
  row,
  n,
  read,
  open,
  onToggle,
  onQuestions,
  renderLessons,
  renderAcre,
  acreNewsCount,
}: {
  row: Row;
  n: number;
  read: Set<string>;
  open: boolean;
  onToggle: () => void;
  onQuestions: (name: string) => void;
  renderLessons: (name: string) => React.ReactNode;
  renderAcre: (tab: AcreTab) => React.ReactNode;
  acreNewsCount: number;
}) {
  const Icon = row.icon;
  const isAcre = row.key === "realidade-acre";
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
    <li className="mbk-disc" data-open={open || undefined}>
      <button type="button" className="mbk-disc__head" aria-expanded={open} onClick={() => (row.direct ? row.open() : onToggle())}>
        <span className="mbk-disc__n" aria-hidden="true">
          {pct === 100 ? <Check /> : String(n).padStart(2, "0")}
        </span>
        <span className="mbk-disc__ico" aria-hidden="true">
          <Icon />
        </span>
        <span className="mbk-disc__txt">
          <b>{row.name}</b>
          <small>
            {row.direct ? row.summary : `${row.topics.length} assuntos${editalCount ? ` · ${editalCount} itens no edital` : ""}`}
          </small>
        </span>
        {row.total > 0 && (
          <span className="mbk-disc__pct" title={`${fmt(row.seen)} de ${fmt(row.total)} lidos`}>
            {pct}%
          </span>
        )}
        {row.direct ? <ArrowRight className="mbk-chev" aria-hidden="true" /> : <ChevronDown className="mbk-chev" aria-hidden="true" />}
      </button>

      {open && !row.direct && (
        <div className="mbk-disc__body">
          <p className="mbk-sum">{row.summary}</p>
          {row.total > 0 && (
            <div className="mbk-prog" aria-label={`${fmt(row.seen)} de ${fmt(row.total)} materiais lidos`}>
              <i>
                <em style={{ width: `${pct}%` }} />
              </i>
              <span>
                <b>{pct}%</b> lido · {fmt(row.seen)} de {fmt(row.total)}
              </span>
            </div>
          )}
          <div className="mbk-acts">
            {next ? (
              <Link to="/dashboard/library/$slug" params={{ slug: next }} className="mbk-cta">
                {row.seen ? "Continuar de onde parei" : "Começar pelo primeiro assunto"} <ArrowRight aria-hidden="true" />
              </Link>
            ) : row.total > 0 ? (
              <span className="mbk-done">
                <Check aria-hidden="true" /> Todos os materiais lidos
              </span>
            ) : (
              <button type="button" className="mbk-cta" onClick={row.open}>
                Abrir disciplina <ArrowRight aria-hidden="true" />
              </button>
            )}
            <button type="button" className="mbk-ghost" onClick={() => onQuestions(row.name)}>
              <ListChecks aria-hidden="true" /> Questões
            </button>
            {row.total > 0 && (
              <button type="button" className="mbk-ghost" onClick={row.open}>
                <BookOpen aria-hidden="true" /> Disciplina completa
              </button>
            )}
          </div>

          <div className="mbk-tabs" role="tablist" aria-label={`Conteúdo de ${row.name}`}>
            {tabs.map((t) => {
              const TabIcon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={section === t.id}
                  onClick={() => setSection(t.id)}
                >
                  <TabIcon aria-hidden="true" />
                  <span>{t.label}</span>
                  {t.n ? <em>{t.n}</em> : null}
                </button>
              );
            })}
          </div>

          <div className="mbk-pane" role="tabpanel">
            {section === "assuntos" && (
              <>
                {row.topics.length > 8 && (
                  <label className="mbk-filter">
                    <Search aria-hidden="true" />
                    <input
                      type="search"
                      value={filter}
                      onChange={(e) => setFilter(e.target.value)}
                      placeholder={`Filtrar assuntos de ${row.name}`}
                    />
                  </label>
                )}
                <ol className="mbk-topics">
                  {shown.map((topic) => {
                    const done = topic.slugs.filter((x) => read.has(x)).length;
                    const state = done === 0 ? "novo" : done === topic.slugs.length ? "lido" : "andamento";
                    const idx = row.topics.indexOf(topic) + 1;
                    const inner = (
                      <>
                        <b className="mbk-topic__n" aria-hidden="true">
                          {state === "lido" ? <Check /> : String(idx).padStart(2, "0")}
                        </b>
                        <span className="mbk-topic__t">
                          {topic.label}
                          <small>
                            {topic.estudo
                              ? "Aula com teoria, exemplos e questões"
                              : topic.count > 1
                                ? `${topic.count} materiais${done ? ` · ${done} lidos` : ""}`
                                : state === "lido"
                                  ? "Lido"
                                  : "1 material"}
                          </small>
                        </span>
                        <ArrowRight className="mbk-topic__go" aria-hidden="true" />
                      </>
                    );
                    return (
                      <li key={topic.label} data-state={state}>
                        {topic.estudo ? (
                          <Link to="/dashboard/estudo-pc-acre" search={{ area: topic.estudo.area, topic: topic.estudo.topic }} className="mbk-topic">
                            {inner}
                          </Link>
                        ) : topic.slug ? (
                          <Link to="/dashboard/library/$slug" params={{ slug: topic.slug }} className="mbk-topic">
                            {inner}
                          </Link>
                        ) : (
                          <Link to="/dashboard/library" search={{ collection: "subjects", discipline: row.name, q: topic.label }} className="mbk-topic">
                            {inner}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                  {!shown.length && <li className="mbk-empty">{row.topics.length ? `Nenhum assunto com “${filter}”.` : "Material em preparação."}</li>}
                </ol>
              </>
            )}
            {section === "edital" && (
              <div className="mbk-edital">
                <p className="mbk-edital__lead">
                  Conteúdo programático oficial do cargo (edital PC-AC 001/2026): {row.place?.label}.
                </p>
                <ol>
                  {row.place?.topics.map((t, i) => (
                    <li key={i}>
                      <b>{String(i + 1).padStart(2, "0")}</b>
                      <span>{t}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {section === "aulas" && <div className="mbk-lessons">{renderLessons(row.name)}</div>}
            {(section === "areas" || section === "radar" || section === "atual" || section === "videos") && (
              <div className="mbk-acre">{renderAcre(section)}</div>
            )}
          </div>
        </div>
      )}
    </li>
  );
}
