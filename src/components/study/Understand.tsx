import { lazy, Suspense, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, BookOpenCheck, Check, ChevronDown, Columns2, Footprints, GitBranch, History, Layers, Lightbulb, MessageCircleQuestion, Puzzle, RotateCcw, StickyNote, X, type LucideIcon } from "lucide-react";
import type { VisualCard } from "@/data/visualCards";
import { toolsFor, understand, whichIs, type Table, type Term, type Tool, type Understand } from "@/lib/understand";
import { understandLaw } from "@/lib/understandLaw";
import { findTerm } from "@/lib/glossary";
import "@/styles/understand.css";

export { closest, lessonTerms, markTerms, toolsFor, understand } from "@/lib/understand";
export type { Tool, Understand } from "@/lib/understand";

const TextPiece = lazy(() => import("@/components/flashcards/VisualCardsHub").then((m) => ({ default: m.TextPiece })));

const TOOLS: Record<Tool, { label: string; icon: LucideIcon }> = {
  explain: { label: "Explicar", icon: MessageCircleQuestion },
  analogy: { label: "Analogia", icon: Puzzle },
  steps: { label: "Passos", icon: Footprints },
  timeline: { label: "Linha do tempo", icon: History },
  compare: { label: "Comparar", icon: Columns2 },
  map: { label: "Mapa mental", icon: GitBranch },
  pieces: { label: "Peças visuais", icon: Layers },
  mnemonics: { label: "Macete", icon: StickyNote },
  cards: { label: "Flashcards", icon: Lightbulb },
  review: { label: "Revisar", icon: BookOpenCheck },
};
const isYear = (value: string) => /^\d{4}$/.test(value);
const labelOf = (tool: Tool, u: Understand) => tool === "timeline" && !isYear(u.timeline[0]?.when ?? "") ? "Prazos" : TOOLS[tool].label;

/** Faixa discreta no fim do trecho: só os recursos que combinam com ele. */
export function UnderstandStrip({ data, pieces = 0, active, onPick }: { data: Understand; pieces?: number; active?: Tool | undefined; onPick: (tool: Tool) => void }) {
  const tools = toolsFor(data, pieces);
  if (!tools.length) return null;
  return <div className="un-strip no-print no-tone" role="group" aria-label="Entender melhor este trecho">
    <span>Entender melhor</span>
    {tools.map((tool) => { const { icon: Icon } = TOOLS[tool]; return <button key={tool} type="button" data-tool={tool} aria-pressed={active === tool} onClick={() => onPick(tool)}><Icon aria-hidden="true" />{labelOf(tool, data)}</button>; })}
  </div>;
}

/** Painel do trecho. `term` abre direto a explicação de um termo tocado no texto. */
export function UnderstandPanel({ title, data, pieces = [], tool, term, onTool }: { title: string; data: Understand; pieces?: VisualCard[]; tool?: Tool | undefined; term?: string | undefined; onTool: (tool: Tool) => void }) {
  const base = toolsFor(data, pieces.length);
  const known = term ? data.explain.find((x) => x.term.toLowerCase() === term.toLowerCase()) : undefined;
  const entry = term && !known ? findTerm(term) : undefined;
  const asked: Term | undefined = known ?? (entry && { term: entry.term.charAt(0).toUpperCase() + entry.term.slice(1), text: entry.meaning, example: entry.example });
  const tools = asked && !base.includes("explain") ? ["explain" as const, ...base] : base;
  const active = tool && tools.includes(tool) ? tool : tools[0];
  const id = useId();
  const list = useRef<HTMLDivElement>(null);
  if (!active) return <p className="un-empty">Este trecho não tem recurso extra. Avance para a próxima parte.</p>;
  const onKey = (e: KeyboardEvent) => {
    const at = tools.indexOf(active);
    const to = e.key === "ArrowRight" ? (at + 1) % tools.length : e.key === "ArrowLeft" ? (at + tools.length - 1) % tools.length : -1;
    if (to < 0) return;
    e.preventDefault();
    onTool(tools[to]!);
    list.current?.querySelectorAll<HTMLElement>("[role=tab]")[to]?.focus();
  };
  const explain: Term[] = asked
    ? [asked, ...data.explain.filter((x) => x.term.toLowerCase() !== asked.term.toLowerCase())]
    : data.explain;
  return <section className="un no-tone" data-tool={active} aria-label={`Entender melhor: ${title}`}>
    <p className="un-about">{title}</p>
    <div ref={list} className="un-tools" role="tablist" aria-label="Recursos deste trecho" onKeyDown={onKey}>
      {tools.map((t) => { const { icon: Icon } = TOOLS[t]; return <button key={t} id={`${id}-${t}`} type="button" role="tab" data-tool={t} aria-selected={t === active} aria-controls={`${id}-panel`} tabIndex={t === active ? 0 : -1} onClick={() => onTool(t)}><Icon aria-hidden="true" /><span>{labelOf(t, data)}</span></button>; })}
    </div>
    <div key={`${title}:${active}:${term ?? ""}`} id={`${id}-panel`} className="un-body" role="tabpanel" aria-labelledby={`${id}-${active}`}>
      {active === "explain" && <Explain items={explain} />}
      {active === "analogy" && data.analogy && <Analogy {...data.analogy} />}
      {active === "steps" && data.steps && <Steps {...data.steps} />}
      {active === "timeline" && <Timeline items={data.timeline} />}
      {active === "compare" && <Compare tables={data.compare} />}
      {active === "map" && <MindMap center={title} branches={data.map} />}
      {active === "pieces" && <Pieces items={pieces} />}
      {active === "mnemonics" && data.mnemonics.map((m) => <div key={m.point} className="un-postit"><b>{m.point}</b><p>{m.text}</p>{m.trap && <p className="un-trap"><strong>Pegadinha:</strong> {m.trap}</p>}</div>)}
      {active === "cards" && <Cards items={data.cards} />}
      {active === "review" && <Review items={data.review} />}
    </div>
  </section>;
}

/** Item que abre e fecha; um aberto não fecha os outros, para dar para comparar. */
function Fold({ title, start, children }: { title: ReactNode; start?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(!!start);
  const id = useId();
  return <li data-open={open || undefined}>
    <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}><b>{title}</b><ChevronDown aria-hidden="true" /></button>
    <div id={id} hidden={!open}>{children}</div>
  </li>;
}

function Explain({ items }: { items: Term[] }) {
  return <ul className="un-folds">{items.map((x, i) => <Fold key={x.term} title={x.term} start={i === 0}><p>{x.text}</p>{x.example && <p className="un-example"><strong>Na prática:</strong> {x.example}</p>}</Fold>)}</ul>;
}

function Analogy({ text, limit }: { text: string; limit?: string | undefined }) {
  const [open, setOpen] = useState(false);
  return <div className="un-analogy">
    <p>{text}</p>
    {limit && (open
      ? <p className="un-limit"><strong>Onde a comparação falha:</strong> {limit}</p>
      : <button type="button" className="un-act" onClick={() => setOpen(true)}>Onde essa comparação falha?</button>)}
  </div>;
}

function Steps({ title, items }: { title: string; items: Term[] }) {
  const [shown, setShown] = useState(1);
  const done = shown >= items.length;
  return <>
    <h4>{title}</h4>
    <ol className="un-steps">{items.slice(0, shown).map((x, i) => <li key={i}><i aria-hidden="true">{i + 1}</i><div>{x.term && <b>{x.term}</b>}{x.text && <p>{x.text}</p>}</div></li>)}</ol>
    <div className="un-row">
      <button type="button" className="un-act" data-main={!done || undefined} onClick={() => setShown(done ? 1 : shown + 1)}>{done ? <><RotateCcw aria-hidden="true" /> Recomeçar</> : <>O que vem depois? <ArrowRight aria-hidden="true" /></>}</button>
      {!done && <button type="button" className="un-act" onClick={() => setShown(items.length)}>Ver todos</button>}
      <small role="status">{shown} de {items.length}</small>
    </div>
  </>;
}

function Timeline({ items }: { items: Understand["timeline"] }) {
  return <ol className="un-time">{items.map((x, i) => <li key={i}><b>{x.when}</b><p>{x.what}</p></li>)}</ol>;
}

function Compare({ tables }: { tables: Table[] }) {
  const [at, setAt] = useState(0);
  const table = tables[Math.min(at, tables.length - 1)]!;
  const [mode, setMode] = useState<"side" | "game">("side");
  const game = whichIs(table, 0);
  return <>
    <div className="un-row">
      {game && <div className="un-switch" role="group" aria-label="Modo"><button type="button" aria-pressed={mode === "side"} onClick={() => setMode("side")}>Lado a lado</button><button type="button" aria-pressed={mode === "game"} onClick={() => setMode("game")}>Qual é qual?</button></div>}
      {tables.length > 1 && <button type="button" className="un-act" onClick={() => setAt((at + 1) % tables.length)}>Outra comparação <small>{at + 1}/{tables.length}</small></button>}
    </div>
    {mode === "game" && game ? <WhichIs key={at} table={table} /> : <div className="un-sides">{table.rows.map((row) => <article key={row[0]}><h4>{row[0]}</h4>{row.slice(1).map((cell, c) => <p key={c}>{table.head.length > 2 && <small>{table.head[c + 1]}</small>}{cell}</p>)}</article>)}</div>}
  </>;
}

function WhichIs({ table }: { table: Table }) {
  const [turn, setTurn] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const game = whichIs(table, turn)!;
  const pick = (option: string) => { setPicked(option); setScore((s) => ({ right: s.right + Number(option === game.answer), total: s.total + 1 })); };
  return <div className="un-game">
    <p className="un-clue"><small>{game.about}</small>{game.clue}</p>
    <div className="un-options">{game.options.map((o) => <button key={o} type="button" disabled={picked !== null} data-s={picked === null ? undefined : o === game.answer ? "ok" : o === picked ? "erro" : "out"} onClick={() => pick(o)}>{o}{picked !== null && o === game.answer && <Check aria-label="certa" />}{picked === o && o !== game.answer && <X aria-label="sua resposta" />}</button>)}</div>
    <div className="un-row"><small role="status">{picked === null ? "A qual se refere?" : picked === game.answer ? "Isso mesmo." : `É ${game.answer}.`}{score.total > 0 && ` ${score.right} de ${score.total} certas.`}</small>
      {picked !== null && <button type="button" className="un-act" data-main onClick={() => { setTurn(turn + 1); setPicked(null); }}>Próxima <ArrowRight aria-hidden="true" /></button>}</div>
  </div>;
}

function MindMap({ center, branches }: { center: string; branches: Term[] }) {
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set());
  const toggle = (i: number) => setOpen((now) => { const next = new Set(now); if (!next.delete(i)) next.add(i); return next; });
  const every = open.size === branches.length;
  return <div className="un-map">
    <strong>{center}</strong>
    <ul>{branches.map((b, i) => <li key={b.term} data-b={i % 6} data-open={open.has(i) || undefined}><button type="button" aria-expanded={open.has(i)} onClick={() => toggle(i)}>{b.term}</button>{open.has(i) && <p>{b.text}</p>}</li>)}</ul>
    <div className="un-row"><small>Tente lembrar antes de abrir cada ramo.</small><button type="button" className="un-act" onClick={() => setOpen(every ? new Set() : new Set(branches.map((_, i) => i)))}>{every ? "Fechar ramos" : "Abrir todos"}</button></div>
  </div>;
}

/** O cartão que a pessoa não lembrou volta para o fim da fila. */
function Cards({ items }: { items: Term[] }) {
  const [queue, setQueue] = useState(() => items.map((_, i) => i));
  const [turned, setTurned] = useState(false);
  const card = items[queue[0] ?? -1];
  if (!card) return <div className="un-done" role="status"><Check aria-hidden="true" /><p>Você lembrou os {items.length} cartões deste trecho.</p><button type="button" className="un-act" onClick={() => setQueue(items.map((_, i) => i))}><RotateCcw aria-hidden="true" /> Repetir</button></div>;
  const answer = (known: boolean) => { setTurned(false); setQueue((q) => known ? q.slice(1) : [...q.slice(1), q[0]!]); };
  return <>
    <button type="button" className="un-card" data-cloze={card.term.includes("____") || undefined} data-turned={turned || undefined} aria-expanded={turned} onClick={() => setTurned(!turned)}><b>{card.term}</b>{turned ? <span>{card.text}</span> : <small>{card.term.includes("____") ? "Complete o texto da lei e toque para conferir" : "Explique em voz alta e toque para conferir"}</small>}</button>
    <div className="un-row"><small role="status">{queue.length === 1 ? "Último cartão" : `Faltam ${queue.length} cartões`}</small>{turned && <><button type="button" className="un-act" onClick={() => answer(false)}>Rever depois</button><button type="button" className="un-act" data-main onClick={() => answer(true)}>Lembrei</button></>}</div>
  </>;
}

function Review({ items }: { items: Understand["review"] }) {
  return <><h4>Responda de memória, depois confira</h4><ul className="un-folds">{items.map((x) => <Fold key={x.q} title={x.q}><p>{x.a}</p></Fold>)}</ul></>;
}

function Pieces({ items }: { items: VisualCard[] }) {
  const [open, setOpen] = useState<VisualCard | null>(null);
  return <>
    <ul className="un-pieces">{items.map((c) => <li key={c.id}><button type="button" onClick={() => setOpen(c)}><Layers aria-hidden="true" /><b>{c.title}</b><ArrowRight aria-hidden="true" /></button></li>)}</ul>
    {open && <Sheet title={open.title} wide onClose={() => setOpen(null)}>{open.image ? <figure className="un-figure"><img src={open.image} alt={open.alt} />{open.caption && <figcaption>{open.caption}</figcaption>}</figure> : <Suspense fallback={<p>Carregando a peça…</p>}><TextPiece card={open} /></Suspense>}</Sheet>}
  </>;
}

/** Janela sobre a aula: fecha com Esc, com o X ou com um toque fora, e a leitura continua no mesmo ponto. */
export function Sheet({ title, wide, onClose, children }: { title: string; wide?: boolean; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const el = ref.current; if (el && !el.open) el.showModal(); }, []);
  // Fora do texto, para não herdar o estilo do leitor; dentro do app, para manter tema e cores.
  return createPortal(<dialog ref={ref} className="un-sheet no-tone" data-wide={wide || undefined} aria-label={title} onClose={onClose} onKeyDown={(e) => e.stopPropagation()} onClick={(e) => { if (e.target === e.currentTarget) ref.current?.close(); }}>
    <div><header><h2>{title}</h2><button type="button" onClick={() => ref.current?.close()} aria-label="Fechar"><X aria-hidden="true" /></button></header><div className="un-sheet-body">{children}</div></div>
  </dialog>, document.querySelector(".app-shell") ?? document.body);
}

/** Texto do material sem questões nem respostas escondidas: o painel não pode entregar o gabarito. */
function clean(nodes: Iterable<Element>): string {
  const box = document.createElement("div");
  for (const node of nodes) box.append(node.cloneNode(true));
  box.querySelectorAll(".study-interactive-question, .study-answer-reveal, .study-q-item, button:not([class*='term']), .no-print, .un-slot").forEach((el) => el.remove());
  return box.innerHTML;
}

type Slot = { title: string; html: string; host: HTMLElement };
/** Material didático: acrescenta a faixa no fim de cada seção do texto já desenhado, seja qual for o leitor. */
export function UnderstandMaterial({ root, watch, discipline }: { root: RefObject<HTMLElement | null>; watch: string; discipline: string }) {
  const [slots, setSlots] = useState<Slot[]>([]);
  useEffect(() => {
    let made: Slot[] = [];
    // Depois da pintura: o texto abre primeiro, os recursos chegam em seguida.
    const timer = window.setTimeout(() => {
      const sheet = root.current;
      if (!sheet) return;
      const slot = (title: string, nodes: Element[], after: Element): Slot[] => {
        const html = clean(nodes);
        if (html.replace(/<[^>]*>/g, "").trim().length < 90) return [];
        const host = document.createElement("div");
        host.className = "un-slot no-print";
        after.after(host);
        return [{ title, html, host }];
      };
      const topics = [...sheet.querySelectorAll<HTMLElement>(".portuguese-reader__topic")];
      made = topics.length
        ? topics.flatMap((topic) => { const body = topic.querySelector(".portuguese-reader__body"); return body ? slot(topic.querySelector("h2, summary")?.textContent?.trim().replace(/^\d+\s*(?=\p{L})/u, "") || "Seção", [body], body) : []; })
        : [...sheet.querySelectorAll("h2")].filter((h) => !h.closest(".study-example, .study-interactive-question, .study-answer-reveal, dialog")).flatMap((h) => {
          const nodes: Element[] = [];
          for (let el = h.nextElementSibling; el && el.tagName !== "H2" && !el.querySelector("h2") && !el.matches("footer, .un-slot, [class*='signature']"); el = el.nextElementSibling) nodes.push(el);
          return nodes.length ? slot(h.textContent?.trim() || "Seção", nodes, nodes.at(-1)!) : [];
        });
      setSlots(made);
    }, 300);
    return () => { window.clearTimeout(timer); setSlots([]); made.forEach((s) => s.host.remove()); };
  }, [root, watch]);
  return <>{slots.map((s, i) => createPortal(<UnderstandSection slots={slots} at={i} discipline={discipline} />, s.host, `${i}`))}</>;
}

function UnderstandSection({ slots, at, discipline }: { slots: Slot[]; at: number; discipline: string }) {
  const title = slots[at]!.title;
  const data = useMemo(() => understand(slots.map((s) => ({ label: s.title, html: s.html })), at, "", discipline), [slots, at, discipline]);
  return <StripWithSheet title={title} data={data} />;
}

/** Artigo de lei: recursos montados com o próprio texto oficial. */
export function UnderstandLaw({ title, body }: { title: string; body: string }) {
  const data = useMemo(() => understandLaw(body), [body]);
  return <div className="un-slot no-print"><StripWithSheet title={title} data={data} /></div>;
}

function StripWithSheet({ title, data }: { title: string; data: Understand }) {
  const [tool, setTool] = useState<Tool | null>(null);
  return <>
    <UnderstandStrip data={data} onPick={setTool} />
    {tool && <Sheet title="Entender melhor" onClose={() => setTool(null)}><UnderstandPanel title={title} data={data} tool={tool} onTool={setTool} /></Sheet>}
  </>;
}
