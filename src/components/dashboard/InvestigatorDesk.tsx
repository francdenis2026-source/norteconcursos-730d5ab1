import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight, Search, X, type LucideIcon } from "lucide-react";
import "@/styles/investigator-desk.css";

export type DeskTopic = { id: string; text: string; tier: string; tierLabel: string; weight: number; questions: number; history: number; hasTheory: boolean; done: number | null; right: number | null };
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

/** Passo 1: só as disciplinas, separadas pelos blocos da prova. */
export function InvestigatorDesk({ blocks, originFilter, syncing }: { blocks: DeskBlock[]; originFilter: ReactNode; syncing: boolean }) {
  const [query, setQuery] = useState("");
  const term = fold(query);
  const visible = blocks
    .map((b) => ({ ...b, discs: b.discs.filter((d) => !term || fold(`${b.title} ${d.name}`).includes(term)) }))
    .filter((b) => b.discs.length);
  return (
    <div className="idk">
      <div className="idk-bar">
        <label className="idk-find">
          <Search aria-hidden="true" />
          <input type="text" inputMode="search" aria-label="Buscar disciplina" placeholder="Buscar disciplina"
            value={query} onChange={(e) => setQuery(e.target.value)} />
          {query && <button type="button" aria-label="Limpar busca" onClick={() => setQuery("")}><X aria-hidden="true" /></button>}
        </label>
        {originFilter}
      </div>
      {!visible.length && <p className="idk-none" role="status">Nenhuma disciplina encontrada. Tente outro nome ou limpe a busca.</p>}
      <div className="idk-blocks">
        {visible.map((b) => (
          <section key={b.key} data-k={b.key} aria-labelledby={`idk-${b.key}`}>
            <h2 id={`idk-${b.key}`}>
              {b.title} <span>{b.pct}% da prova</span>
            </h2>
            <ul>
              {b.discs.map((d) => {
                const Icon = d.icon;
                return (
                  <li key={d.id}>
                    <Link to="/dashboard/painel-investigador" search={{ d: d.id } as never}>
                      <span className="idk-ico"><Icon aria-hidden="true" /></span>
                      <span className="idk-name">
                        <b>{d.name}</b>
                        <small>{syncing ? "Atualizando acervo…" : d.done ? `${num(d.done)} de ${num(total(d))} respondidas, ${pct(d.right ?? 0, d.done)}% de acerto` : `${d.topicsCount} conteúdos, ${num(total(d))} questões`}</small>
                        <Meter value={d.done ?? 0} max={total(d)} />
                      </span>
                      <ChevronRight aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

function Meter({ value, max }: { value: number; max: number }) {
  return <i aria-hidden="true"><em style={{ width: `${value ? Math.max(2, pct(value, max)) : 0}%` }} /></i>;
}

/** Passo 2: os conteúdos da disciplina, do que mais cai para o que menos cai. */
export function DisciplineContents({ disc, block, originFilter, syncing }: { disc: DeskDiscipline; block: DeskBlock; originFilter: ReactNode; syncing: boolean }) {
  const [tier, setTier] = useState("");
  const tiers = [...new Map(disc.topics.map((t) => [t.tier, t.tierLabel])).entries()];
  const shown = disc.topics.filter((t) => !tier || t.tier === tier);
  return (
    <div className="idk" data-k={block.key}>
      <div className="idk-bar">
        <div className="idk-tiers" role="group" aria-label="Filtrar por incidência">
          <button type="button" aria-pressed={!tier} onClick={() => setTier("")}>Todos <span>{disc.topics.length}</span></button>
          {tiers.map(([key, label]) => (
            <button key={key} type="button" data-tier={key} aria-pressed={tier === key} onClick={() => setTier(tier === key ? "" : key)}>
              {label} <span>{disc.topics.filter((t) => t.tier === key).length}</span>
            </button>
          ))}
        </div>
        {originFilter}
      </div>
      <ol className="idk-topics">
        {shown.map((t) => (
          <li key={t.id} data-tier={t.tier}>
            <Link to="/dashboard/painel-investigador" search={{ d: disc.id, a: t.id } as never}>
              <span className="idk-name">
                <b>{t.text}</b>
                <small>{syncing ? "Atualizando acervo…" : t.done ? `${num(t.done)} de ${num(t.questions)} respondidas, ${pct(t.right ?? 0, t.done)}% de acerto` : t.questions ? `${num(t.questions)} questões${t.history ? `, ${num(t.history)} de provas` : ""}` : t.hasTheory ? "Só teoria por enquanto" : "Em preparação"}</small>
                <Meter value={t.done ?? 0} max={t.questions} />
              </span>
              <span className="idk-tier">{t.tierLabel}</span>
              <ChevronRight aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ol>
      {!shown.length && <p className="idk-none">{syncing ? "Carregando os conteúdos…" : "Nenhum conteúdo com esta origem."}</p>}
    </div>
  );
}
