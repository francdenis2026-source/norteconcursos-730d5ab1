import { useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, ChevronDown, NotebookPen, Search, Target, X, type LucideIcon } from "lucide-react";
import "@/styles/investigator-desk.css";

export type DeskTopic = { id: string; text: string; tier: string; tierLabel: string; weight: number; questions: number };
export type DeskDiscipline = {
  id: string; name: string; subject: string; icon: LucideIcon; material: string | undefined;
  exam: number; topicsCount: number; history: number; authored: number; topics: DeskTopic[];
  /** Questões deste catálogo que o aluno já respondeu; null enquanto não se sabe. */
  done: number | null; right: number | null;
};
export type DeskBlock = { key: string; title: string; short: string; points: number; pct: number; weight2: boolean; discs: DeskDiscipline[] };

const TAB_KEY = "norte:painel-bloco";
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
                  <span title={t.text}>{t.text}</span>
                  <small>{t.tierLabel.replace(" incidência", "").replace("Prioridade máxima", "Máxima")}, {num(t.questions)} {t.questions === 1 ? "questão" : "questões"}</small>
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

/** Página inicial do Painel do Investigador: o mapa da prova são as abas; lista e ficha cabem em uma janela. */
export function InvestigatorDesk({ blocks, originFilter, syncing, wide }: {
  blocks: DeskBlock[]; originFilter: ReactNode; syncing: boolean; wide: boolean;
}) {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState(() => {
    try { return localStorage.getItem(TAB_KEY) ?? ""; } catch { return ""; }
  });
  const [picked, setPicked] = useState<string | null>(null);
  const term = fold(query);
  const active = blocks.find((b) => b.key === tab) ?? blocks[0];
  const shown = (term ? blocks : active ? [active] : [])
    .flatMap((b) => b.discs.filter((d) => !term || fold(`${b.title} ${d.name}`).includes(term)).map((d) => ({ d, b })));
  const current = shown.find((x) => x.d.id === picked) ?? shown[0];
  const choose = (key: string) => {
    setQuery("");
    setPicked(null);
    setTab(key);
    try { localStorage.setItem(TAB_KEY, key); } catch { /* preferência opcional */ }
  };

  return (
    <div className="idk">
      <div className="idk-bar">
        <div className="idk-map" role="group" aria-label="Blocos da prova, pelo peso">
          {blocks.map((b) => (
            <button key={b.key} type="button" data-k={b.key} aria-pressed={!term && b === active} style={{ flexGrow: b.pct } as CSSProperties}
              aria-label={`${b.title}: ${b.pct}% da prova, ${b.points} pontos`} onClick={() => choose(b.key)}>
              <b>{b.pct}%</b><span>{b.short}</span><small>{b.points} pontos{b.weight2 ? ", peso 2" : ""}</small>
            </button>
          ))}
        </div>
        <label className="idk-find">
          <Search aria-hidden="true" />
          <input type="text" inputMode="search" aria-label="Buscar disciplina ou bloco" placeholder="Buscar disciplina"
            value={query} onChange={(e) => setQuery(e.target.value)} />
          {query && <button type="button" aria-label="Limpar busca" onClick={() => setQuery("")}><X aria-hidden="true" /></button>}
        </label>
        {originFilter}
      </div>

      <div className="idk-work">
        <ul className="idk-list" aria-label={term ? "Resultado da busca" : active?.title}>
          {!shown.length && <li className="idk-none" role="status">Nenhuma disciplina encontrada. Tente outro nome ou limpe a busca.</li>}
          {shown.map(({ d, b }) => {
            const Icon = d.icon;
            const on = wide ? current?.d.id === d.id : picked === d.id;
            const progress = pct(d.done ?? 0, total(d));
            return (
              <li key={d.id} data-k={b.key} data-on={on || undefined}>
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
        {wide && current && (
          <aside aria-label="Disciplina selecionada" key={current.d.id}>
            <Dossier disc={current.d} block={current.b} syncing={syncing} />
          </aside>
        )}
      </div>
    </div>
  );
}
