import { RailHead, useRail } from "@/components/library/RailHead";
import { INVESTIGATOR_LOCAL_IDS } from "@/lib/investigatorStudyRoutes";
import { lazy, Suspense, useMemo, useState, type ReactNode } from "react";
import { errorsSearch, visualSearch } from "@/lib/lessonSupport";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, BookOpenText, ChevronDown, ChevronRight, CircleCheck, FileText, Layers, ListChecks, Search, X, type LucideIcon } from "lucide-react";
import "@/styles/investigator-desk.css";
import "@/styles/library-explorer.css";

const LessonMedia = lazy(() => import("@/components/dashboard/LessonMedia").then((m) => ({ default: m.LessonMedia })));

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

/** A próxima disciplina: a que mais pesa na prova entre as menos avançadas. */
function nextDiscipline(blocks: DeskBlock[]) {
  const left = blocks.flatMap((b) => b.discs.map((d) => ({ d, worth: (b.points / Math.max(1, b.discs.length)) * (1 - (d.done ?? 0) / Math.max(1, total(d))) }))).filter((x) => x.d.done !== null && total(x.d) > 0);
  return left.sort((a, b) => b.worth - a.worth)[0]?.d ?? null;
}

/** Passo 1: as disciplinas no desenho da prova, com o espaço de cada bloco proporcional ao que ele vale. */
export function InvestigatorDesk({ blocks, originFilter, syncing }: { blocks: DeskBlock[]; originFilter: ReactNode; syncing: boolean }) {
  const [query, setQuery] = useState("");
  const term = fold(query);
  const visible = blocks
    .map((b) => ({ ...b, discs: b.discs.filter((d) => !term || fold(`${b.title} ${d.name}`).includes(term)) }))
    .filter((b) => b.discs.length);
  const next = syncing ? null : nextDiscipline(blocks);
  return (
    <div className="lx iv">
      <div className="lx-bar">
        <div className="lx-find">
          <Search aria-hidden="true" />
          <input type="text" inputMode="search" aria-label="Buscar disciplina" placeholder="Buscar disciplina"
            value={query} onChange={(e) => setQuery(e.target.value)} />
          {query && <button type="button" aria-label="Limpar busca" onClick={() => setQuery("")}><X aria-hidden="true" /></button>}
        </div>
        {originFilter}
      </div>
      {!visible.length && <div className="lx-none" role="status"><h2>Nenhuma disciplina encontrada</h2><p>Tente outro nome ou limpe a busca.</p><button type="button" className="lx-go" onClick={() => setQuery("")}>Limpar busca</button></div>}
      <div className="iv-board" data-found={term ? "" : undefined}>
        {visible.map((b) => (
          <section key={b.key} data-k={b.key} aria-labelledby={`iv-${b.key}`}>
            <h2 id={`iv-${b.key}`}>{b.title} <small>{b.pct}% da prova</small></h2>
            <ul>
              {b.discs.map((d) => {
                const Icon = d.icon;
                return (
                  <li key={d.id}>
                    <Link to="/dashboard/painel-investigador" search={{ d: d.id } as never}>
                      <Icon aria-hidden="true" />
                      <span>
                        <b>{d.name}</b>
                        <small>{syncing ? "Atualizando acervo…" : d.done ? `${num(d.done)} de ${num(total(d))} questões, ${pct(d.right ?? 0, d.done)}% de acerto` : total(d) ? `${d.topicsCount} conteúdos, ${num(total(d))} questões` : `${d.topicsCount} conteúdos`}</small>
                      </span>
                      <Meter value={d.done ?? 0} max={total(d)} />
                    </Link>
                  </li>
                );
              })}
              {b.key === "especificos" && !term && (
                <li className="lx-scene iv-scene">
                  <div>
                    <p>{next ? <>{next.done ? "Continue por" : "Comece por"} {next.name}, que pesa mais na sua nota.</> : "Treine com as provas que a banca já aplicou."}</p>
                    {next && <Link to="/dashboard/painel-investigador" search={{ d: next.id } as never}>Estudar agora <ArrowRight aria-hidden="true" /></Link>}
                    <Link to="/dashboard/question-bank" search={{ area: "policia-civil" }} className="idk-police-exams">
                      <FileText aria-hidden="true" /> Provas da Polícia Civil
                    </Link>
                  </div>
                </li>
              )}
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
  if (!t.questions) return t.hasTheory ? "Só teoria" : "Em preparação";
  const count = `${num(t.questions)} ${t.questions === 1 ? "questão" : "questões"}`;
  return t.done ? `${num(t.done)} de ${count}` : count;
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

export type TopicOutline = { parts: string[]; reason: string };

/** Passo 2: a ordem de estudo à esquerda e, ao lado, o conteúdo escolhido com aula, treino e progresso. */
export function DisciplineContents({ disc, block, originFilter, syncing, outline }: { disc: DeskDiscipline; block: DeskBlock; originFilter: ReactNode; syncing: boolean; outline: (topicId: string) => TopicOutline }) {
  const [picked, setPicked] = useState<string | null>(null);
  const [closed, setClosed] = useState<string[]>([]);
  const [step, setStep] = useState<"rail" | "detail">("rail");
  const rail = useRail("investigador");
  const [why, setWhy] = useState(false);
  const stages = STAGES.map((s) => ({ ...s, topics: disc.topics.filter(s.has) })).filter((s) => s.topics.length);
  const next = syncing || disc.done === null ? null : nextTopic(disc.topics);
  const topic = disc.topics.find((t) => t.id === picked) ?? next ?? stages[0]?.topics[0];
  const plan = useMemo(() => (topic ? outline(topic.id) : { parts: [], reason: "" }), [topic, outline]);
  const link = (extra: Record<string, unknown>) => ({ d: disc.id, a: topic?.id, ...extra }) as never;
  const hit = topic?.done ? pct(topic.right ?? 0, topic.done) : null;
  return (
    <div className="lx iv" data-step={step} data-k={block.key} data-rail={rail.mini ? "mini" : undefined}>
      <div className="lx-bar">
        <p className="iv-note">{block.title}, {block.pct}% da prova{disc.done ? `. ${num(disc.done)} de ${num(total(disc))} questões respondidas, ${pct(disc.right ?? 0, disc.done)}% de acerto` : ""}</p>
        {originFilter}
        <Link className="lx-tool" to="/dashboard/estudo-pc-acre" search={{ area: INVESTIGATOR_LOCAL_IDS[disc.id], topic: undefined, leitura: "continua" }}><BookOpenText aria-hidden="true" /> Leitura contínua</Link>
      </div>
      <div className="lx-body">
        <nav className="lx-rail" aria-label={`Conteúdos de ${disc.name}`}>
          <RailHead title="Conteúdos" mini={rail.mini} onToggle={rail.toggle} />
          <div className="lx-rail__scroll">
            {!stages.length && <p className="iv-note" role="status">{syncing ? "Carregando os conteúdos…" : "Nenhum conteúdo com esta origem."}</p>}
            {stages.map((s) => {
              const open = !closed.includes(s.key);
              return (
                <section key={s.key} aria-label={s.title}>
                  <button type="button" className="lx-rail__fold" aria-expanded={open} onClick={() => setClosed(open ? [...closed, s.key] : closed.filter((k) => k !== s.key))}>
                    {s.title} <ChevronDown aria-hidden="true" />
                  </button>
                  {open && (
                    <ul>
                      {s.topics.map((t) => (
                        <li key={t.id}>
                          <button type="button" title={topicName(t)} aria-current={t.id === topic?.id ? "true" : undefined} onClick={() => { setPicked(t.id); setStep("detail"); }}>
                            {t.questions > 0 && (t.done ?? 0) >= t.questions ? <CircleCheck aria-label="Concluído" /> : t.hasTheory ? <BookOpen aria-hidden="true" /> : isExtra(t) ? <Layers aria-hidden="true" /> : <ListChecks aria-hidden="true" />}
                            <span className="iv-topic"><b>{topicName(t)}</b><small>{syncing ? "Atualizando acervo…" : topicStatus(t)}</small></span>
                            {t.done ? <small>{pct(t.right ?? 0, t.done)}%</small> : null}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              );
            })}
          </div>
        </nav>
        <div className="lx-main">
          <button type="button" className="lx-back" onClick={() => setStep("rail")}><ArrowLeft aria-hidden="true" /> Todos os conteúdos</button>
          {topic && (
            <div className="lx-detail">
              <header className="lx-detail__head mb-head">
                <div>
                  <h2>{topicName(topic)}</h2>
                  <p className="mb-stats">
                    <span><b>{syncing ? "…" : num(topic.questions)}</b> questões</span>
                    <span><b>{topic.done === null ? "…" : num(topic.done)}</b> respondidas</span>
                    {hit !== null && <span data-low={hit < GOAL ? "" : undefined}><b>{hit}%</b> de acerto{hit < GOAL && `, meta ${GOAL}%`}</span>}
                    <span><b>{syncing ? "…" : num(topic.history)}</b> já cobradas em provas</span>
                  </p>
                </div>
              <div className="lx-acts">
                {topic.hasTheory && <Link className="lx-go" to="/dashboard/painel-investigador" search={link({})}>Abrir a aula <ArrowRight aria-hidden="true" /></Link>}
                {topic.questions > 0 && <Link className={topic.hasTheory ? undefined : "lx-go"} to="/dashboard/painel-investigador" search={link({ v: "treino" })}><ListChecks aria-hidden="true" /> {topic.done ? "Continuar o treino" : "Treinar questões"}</Link>}
                <Link to="/dashboard/flashcards" search={visualSearch(INVESTIGATOR_LOCAL_IDS[disc.id], topic.id) as never}><Layers aria-hidden="true" /> Estudo visual</Link>
              </div>
              </header>
              <details className="lx-fold mb-why" open={why} onToggle={(e) => setWhy(e.currentTarget.open)}>
                <summary>{topic.id === next?.id ? "Próximo passo sugerido: " : ""}{topic.tierLabel}<ChevronDown aria-hidden="true" /></summary>
                <p>{plan.reason || (isExtra(topic) ? "Questões da disciplina para revisar depois da teoria." : "Conteúdo do programa do edital.")}</p>
              </details>
              {plan.parts.length > 0 ? (
                <details className="lx-fold" open>
                  <summary>Partes da aula <small>{plan.parts.length}</small><ChevronDown aria-hidden="true" /></summary>
                  <ol className="lx-index">
                    {plan.parts.map((label, i) => (
                      <li key={`${i}-${label}`}><Link to="/dashboard/painel-investigador" search={link({ s: i })}><span>{label}</span><ChevronRight aria-hidden="true" /></Link></li>
                    ))}
                  </ol>
                </details>
              ) : <TheoryShelf disc={disc} except={topic.id} />}
              {!isExtra(topic) && INVESTIGATOR_LOCAL_IDS[disc.id] && <Suspense fallback={null}><LessonMedia key={topic.id} area={INVESTIGATOR_LOCAL_IDS[disc.id]!} topicId={topic.id} variant="desk" /></Suspense>}
              <aside className="lx-scene" aria-label="Próximo passo">
                <div>
                  <p>{topic.questions && !topic.done ? "Leia a aula e resolva as primeiras questões em seguida." : "Erros viram revisão: volte a eles antes do próximo conteúdo."}</p>
                  <Link to="/dashboard/errors" search={errorsSearch(INVESTIGATOR_LOCAL_IDS[disc.id], topic.id)}><ListChecks aria-hidden="true" /> Caderno de erros</Link>
                </div>
              </aside>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Aulas da disciplina para quem abre um conteúdo que ainda só tem questões. */
export function TheoryShelf({ disc, except }: { disc: Pick<DeskDiscipline, "id" | "topics">; except: string }) {
  const lessons = disc.topics.filter((t) => t.hasTheory && t.id !== except);
  if (!lessons.length) return null;
  return (
    <details className="lx-fold" open>
      <summary>Estude a teoria antes de treinar <small>{lessons.length}</small><ChevronDown aria-hidden="true" /></summary>
      <ul className="lx-index">
        {lessons.map((t) => (
          <li key={t.id}><Link to="/dashboard/painel-investigador" search={{ d: disc.id, a: t.id } as never}><span>{topicName(t)}</span><small>{topicStatus(t)}</small></Link></li>
        ))}
      </ul>
    </details>
  );
}
