import { INVESTIGATOR_LOCAL_IDS } from "@/lib/investigatorStudyRoutes";
import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight, FileText, Search, Target, X, type LucideIcon } from "lucide-react";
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
        <Link to="/dashboard/question-bank" search={{ area: "policia-civil" }} className="idk-police-exams">
          <FileText aria-hidden="true" /> Provas da Polícia Civil <ChevronRight aria-hidden="true" />
        </Link>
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

const isExtra = (t: DeskTopic) => t.id.startsWith("+") || t.id.endsWith("_pending");
const STAGES = [
  { key: "base", title: "Estude primeiro", hint: "O que mais cai", has: (t: DeskTopic) => !isExtra(t) && (t.tier === "maxima" || t.tier === "alta") },
  { key: "next", title: "Depois, aprofunde", hint: "Cai com menos frequência", has: (t: DeskTopic) => !isExtra(t) && t.tier !== "maxima" && t.tier !== "alta" },
  { key: "extra", title: "Revise e complemente", hint: "Questões avulsas", has: isExtra },
] as const;
const GOAL = 70;

/** Nome limpo: a coluna já diz que é revisão ou complemento. */
function topicName(t: DeskTopic) {
  if (t.id.endsWith("_pending")) return "Revisão geral da disciplina";
  return t.text.replace(/^Complementar · /, "");
}
/** Onde o aluno está no conteúdo, em palavras. */
function topicStatus(t: DeskTopic) {
  const count = `${num(t.questions)} ${t.questions === 1 ? "questão" : "questões"}`;
  if (!t.questions) return `${count} · ${t.hasTheory ? "Só teoria" : "Em preparação"}`;
  if (t.done === null) return `${count} · progresso carregando`;
  return `${count} · ${num(t.done)} respondidas · ${num(Math.max(0, t.questions - t.done))} restantes`;
}
/** Próximo passo: primeiro o que não começou, depois acerto abaixo da meta, depois o menos avançado. */
function nextTopic(topics: DeskTopic[]) {
  for (const stage of STAGES) {
    const open = topics.filter((t) => stage.has(t) && t.questions && (t.done ?? 0) < t.questions);
    const pick = open.find((t) => !t.done)
      ?? open.filter((t) => pct(t.right ?? 0, t.done ?? 0) < GOAL).sort((a, b) => pct(a.right ?? 0, a.done ?? 0) - pct(b.right ?? 0, b.done ?? 0))[0]
      ?? [...open].sort((a, b) => (a.done ?? 0) / a.questions - (b.done ?? 0) / b.questions)[0];
    if (pick) return pick;
  }
  return null;
}

/** Passo 2: os conteúdos em ordem de estudo, com o próximo passo do aluno em destaque. */
export function DisciplineContents({ disc, block, originFilter, syncing }: { disc: DeskDiscipline; block: DeskBlock; originFilter: ReactNode; syncing: boolean }) {
  const stages = STAGES.map((s) => ({ ...s, topics: disc.topics.filter(s.has) })).filter((s) => s.topics.length);
  const next = syncing || disc.done === null ? null : nextTopic(disc.topics);
  const nextPct = next?.done ? pct(next.right ?? 0, next.done) : null;
  return (
    <div className="idk" data-k={block.key}>
      <div className="idk-bar">
        {next ? (
          <Link className="idk-next" to="/dashboard/painel-investigador" search={{ d: disc.id, a: next.id } as never}>
            <Target aria-hidden="true" />
            <span><b>{next.done ? "Continue por" : "Comece por"} {topicName(next)}</b>
              <small>{nextPct === null ? "Você ainda não respondeu questões deste conteúdo" : nextPct < GOAL ? `Seu acerto está em ${nextPct}%, abaixo da meta de ${GOAL}%` : `Faltam ${num(next.questions - (next.done ?? 0))} questões neste conteúdo`}</small></span>
            <ChevronRight aria-hidden="true" />
          </Link>
        ) : <p className="idk-next" role="status">{syncing ? "Carregando os conteúdos…" : disc.topics.length ? "Escolha um conteúdo para estudar" : "Nenhum conteúdo com esta origem."}</p>}
        {originFilter}
        <Link className="idk-police-exams" to="/dashboard/estudo-pc-acre" search={{ area: INVESTIGATOR_LOCAL_IDS[disc.id], topic: undefined, leitura: "continua" }}>Leitura contínua</Link>
      </div>
      <div className="idk-blocks idk-stages" data-n={stages.length}>
        {stages.map((s) => (
          <section key={s.key} data-stage={s.key} aria-labelledby={`idk-${s.key}`}>
            <h2 id={`idk-${s.key}`}>
              <i className="idk-step" aria-hidden="true">{s.key === "base" ? "1" : s.key === "extra" ? "3" : "2"}</i>
              <span className="idk-st"><b>{s.title}</b><small>{s.hint}</small></span>
              <em className="idk-count" title="Quantidade de assuntos nesta etapa">{s.topics.length} {s.topics.length === 1 ? "assunto" : "assuntos"}</em>
            </h2>
            <ul>
              {s.topics.map((t) => {
                const hit = t.done ? pct(t.right ?? 0, t.done) : null;
                return (
                  <li key={t.id} data-next={t.id === next?.id || undefined}>
                    <Link to="/dashboard/painel-investigador" search={{ d: disc.id, a: t.id } as never}>
                      <span className="idk-name">
                        <b>{topicName(t)}</b>
                        <small>{syncing ? "Atualizando acervo…" : topicStatus(t)}</small>
                        {t.questions > 0 && <Meter value={t.done ?? 0} max={t.questions} />}
                      </span>
                      {hit !== null && !syncing && <span className="idk-hit" data-low={hit < GOAL || undefined}><b>{hit}%</b><small>acerto</small></span>}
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
