import { useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, ChevronDown, ChevronsDownUp, ChevronsUpDown, NotebookPen, Search, Target, X, type LucideIcon } from "lucide-react";
import "@/styles/investigator-desk.css";

export type DeskTopic = { id: string; text: string; tier: string; tierLabel: string; weight: number; questions: number };
export type DeskDiscipline = {
  id: string; name: string; subject: string; icon: LucideIcon; material: string | undefined;
  exam: number; topicsCount: number; history: number; authored: number; topics: DeskTopic[];
  /** Questões deste catálogo que o aluno já respondeu; null enquanto não se sabe. */
  done: number | null; right: number | null;
};
export type DeskBlock = { key: string; title: string; short: string; points: number; pct: number; weight2: boolean; discs: DeskDiscipline[] };

const num = (n: number) => n.toLocaleString("pt-BR");
const pct = (a: number, b: number) => (b ? Math.round((100 * a) / b) : 0);
const fold = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const total = (d: DeskDiscipline) => d.history + d.authored;

/** Ficha da disciplina: seu desempenho, o que mais cai e os atalhos integrados. */
function Dossier({ disc, block, syncing }: { disc: DeskDiscipline; block: DeskBlock; syncing: boolean }) {
  const Icon = disc.icon;
  const answered = disc.done;
  const search = { d: disc.id } as never;
  return (
    <div className="idk-file" data-k={block.key}>
      <header>
        <span className="idk-ico"><Icon aria-hidden="true" /></span>
        <div>
          <h2>{disc.name}</h2>
          <p>{block.title}, cerca de {disc.exam} questões na prova</p>
        </div>
      </header>
      <dl>
        <div><dt>assuntos</dt><dd>{disc.topicsCount}</dd></div>
        <div><dt>de provas</dt><dd>{syncing ? "…" : num(disc.history)}</dd></div>
        <div><dt>autorais</dt><dd>{syncing ? "…" : num(disc.authored)}</dd></div>
        <div><dt>seu acerto</dt><dd>{answered ? `${pct(disc.right ?? 0, answered)}%` : "—"}</dd></div>
      </dl>
      <section aria-label="O que mais cai">
        <h3>O que mais cai</h3>
        {disc.topics.length ? (
          <ol>
            {disc.topics.map((t) => (
              <li key={t.id}>
                <Link to="/dashboard/painel-investigador" search={{ d: disc.id, a: t.id } as never}>
                  <span>{t.text}</span>
                  <small>{t.tierLabel}, {num(t.questions)} {t.questions === 1 ? "questão" : "questões"}</small>
                  <i aria-hidden="true"><em style={{ width: `${t.weight}%` }} /></i>
                </Link>
              </li>
            ))}
          </ol>
        ) : (
          <p className="idk-none">{syncing ? "Conferindo o acervo…" : "Ainda não há questões mapeadas com esta origem."}</p>
        )}
      </section>
      <nav aria-label={`Estudar ${disc.name}`}>
        <Link className="idk-go" to="/dashboard/painel-investigador" search={search}>
          Abrir disciplina <ArrowRight aria-hidden="true" />
        </Link>
        {disc.material && <Link to={disc.material as never}><BookOpen aria-hidden="true" /> Teoria</Link>}
        <Link to="/dashboard/question-trainer" search={{ subject: disc.subject } as never}><Target aria-hidden="true" /> Treinar</Link>
        <Link to="/dashboard/errors" search={{ subject: disc.subject } as never}><NotebookPen aria-hidden="true" /> Erros</Link>
      </nav>
    </div>
  );
}

/** Página inicial do Painel do Investigador: mapa da prova, blocos retráteis e ficha da disciplina. */
export function InvestigatorDesk({ blocks, originFilter, syncing, wide, openMap, onOpen }: {
  blocks: DeskBlock[]; originFilter: ReactNode; syncing: boolean; wide: boolean;
  openMap: Record<string, boolean>; onOpen: (next: Record<string, boolean>) => void;
}) {
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<string | null>(null);
  const term = fold(query);
  const isOpen = (key: string) => !!term || (openMap[key] ?? true);
  const visible = blocks
    .map((b) => ({ ...b, discs: b.discs.filter((d) => fold(`${b.title} ${d.name}`).includes(term)) }))
    .filter((b) => b.discs.length);
  const all = blocks.flatMap((b) => b.discs.map((d) => ({ d, b })));
  const shown = visible.flatMap((b) => b.discs.map((d) => ({ d, b })));
  const current = shown.find((x) => x.d.id === picked) ?? shown[0];
  const anyOpen = blocks.some((b) => isOpen(b.key));
  const known = all.every((x) => x.d.done !== null);
  const done = all.reduce((n, x) => n + (x.d.done ?? 0), 0);
  const right = all.reduce((n, x) => n + (x.d.right ?? 0), 0);
  const catalog = all.reduce((n, x) => n + total(x.d), 0);
  const points = blocks.reduce((n, b) => n + b.points, 0);

  const jump = (key: string) => {
    setQuery("");
    onOpen(Object.fromEntries(blocks.map((b) => [b.key, b.key === key])));
    setPicked(blocks.find((b) => b.key === key)?.discs[0]?.id ?? null);
  };

  return (
    <div className="idk">
      <section className="idk-hero" aria-label="Mapa da prova">
        <img src="/media/hero/pcpr-investigacao.webp" alt="" aria-hidden="true" decoding="async" />
        <div className="idk-hero__text">
          <h1>Oficial Investigador</h1>
          <p>Polícia Civil do Acre, banca IDECAN. {points} pontos em {blocks.length} blocos.</p>
        </div>
        <dl>
          <div><dt>questões no painel</dt><dd>{syncing ? "…" : num(catalog)}</dd></div>
          <div><dt>respondidas por você</dt><dd>{known && !syncing ? num(done) : "…"}</dd></div>
          <div><dt>seu acerto aqui</dt><dd>{known && !syncing ? (done ? `${pct(right, done)}%` : "—") : "…"}</dd></div>
        </dl>
        <div className="idk-map" role="group" aria-label="Peso de cada bloco na prova">
          {blocks.map((b) => (
            <button key={b.key} type="button" data-k={b.key} style={{ flexGrow: b.pct } as CSSProperties}
              aria-label={`${b.title}: ${b.pct}% da prova, ${b.points} pontos. Mostrar só este bloco`} onClick={() => jump(b.key)}>
              <b>{b.pct}%</b><span>{b.short}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="idk-bar">
        <label className="idk-find">
          <Search aria-hidden="true" />
          <input type="text" inputMode="search" aria-label="Buscar disciplina ou bloco" placeholder="Buscar disciplina ou bloco"
            value={query} onChange={(e) => setQuery(e.target.value)} />
          {query && <button type="button" aria-label="Limpar busca" onClick={() => setQuery("")}><X aria-hidden="true" /></button>}
        </label>
        {originFilter}
        <button type="button" className="idk-fold" disabled={!!term} aria-label={anyOpen ? "Recolher todos os blocos" : "Expandir todos os blocos"}
          onClick={() => onOpen(Object.fromEntries(blocks.map((b) => [b.key, !anyOpen])))}>
          {anyOpen ? <ChevronsDownUp aria-hidden="true" /> : <ChevronsUpDown aria-hidden="true" />}
          <span>{anyOpen ? "Recolher" : "Expandir"}</span>
        </button>
      </div>

      <div className="idk-work">
        <div className="idk-list">
          {!visible.length && <p className="idk-none" role="status">Nenhuma disciplina encontrada. Tente outro nome ou limpe a busca.</p>}
          {visible.map((b) => {
            const open = isOpen(b.key);
            return (
              <section key={b.key} data-k={b.key} data-open={open}>
                <h2>
                  <button type="button" aria-expanded={open} aria-controls={`idk-${b.key}`} disabled={!!term}
                    onClick={() => onOpen({ ...openMap, [b.key]: !open })}>
                    <b>{b.title}</b>
                    <span>{b.points} pontos{b.weight2 ? ", peso 2" : ""}</span>
                    <ChevronDown aria-hidden="true" />
                  </button>
                </h2>
                <div className="idk-fold-body" id={`idk-${b.key}`} inert={!open}>
                  <ul>
                    {b.discs.map((d) => {
                      const Icon = d.icon;
                      const on = wide ? current?.d.id === d.id : picked === d.id;
                      const progress = pct(d.done ?? 0, total(d));
                      return (
                        <li key={d.id} data-on={on || undefined}>
                          <button type="button" aria-pressed={wide ? on : undefined} aria-expanded={wide ? undefined : on}
                            onClick={() => setPicked(!wide && on ? null : d.id)}>
                            <span className="idk-ico"><Icon aria-hidden="true" /></span>
                            <span className="idk-name">
                              <b>{d.name}</b>
                              <small>{syncing ? "Atualizando acervo…" : d.done ? `${num(d.done)} de ${num(total(d))} respondidas, ${pct(d.right ?? 0, d.done)}% de acerto` : `${num(total(d))} questões, ${d.topicsCount} assuntos`}</small>
                              <i aria-hidden="true"><em style={{ width: `${d.done ? Math.max(2, progress) : 0}%` }} /></i>
                            </span>
                            <span className="idk-exam"><b>≈ {d.exam}</b><small>na prova</small></span>
                            <ChevronDown aria-hidden="true" />
                          </button>
                          {!wide && on && <Dossier disc={d} block={b} syncing={syncing} />}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </section>
            );
          })}
        </div>
        {wide && current && (
          <aside aria-label="Disciplina selecionada" key={current.d.id}>
            <Dossier disc={current.d} block={current.b} syncing={syncing} />
          </aside>
        )}
      </div>
    </div>
  );
}
