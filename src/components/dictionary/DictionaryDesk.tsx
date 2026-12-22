import * as React from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft, ArrowRight, BookA, BookOpenText, Calculator, Check, ChartColumn, ChevronRight, Eye, FileText, Gavel, Monitor, PanelRightClose, PanelRightOpen,
  PenLine, RotateCcw, Scale, SearchX, Shapes, Shuffle,
} from "lucide-react";
import { RailHead, useRail } from "@/components/library/RailHead";
import { LibrarySearchMatch } from "@/components/library/LibrarySearchMatch";
import { Finder } from "@/components/exam-board/ExamParts";
import { GLOSSARY, type GlossaryEntry } from "@/lib/glossary";
import { GLOSSARY_AREAS, LAW_TERMS, areaOf, blocoOf, findTerms, lawLabel, letterOf, practiceQueue, relatedTerms, type Mark } from "@/lib/glossaryDesk";
import { userStorageKey } from "@/lib/userStorage";
import "@/styles/exam-desk.css";
import "@/styles/exam-board.css";
import "@/styles/dictionary-desk.css";

const ICONS: Record<string, typeof Scale> = {
  Direito: Scale, [LAW_TERMS]: Gavel, Português: PenLine, "Raciocínio lógico": Shapes, Informática: Monitor, Contabilidade: Calculator, Estatística: ChartColumn,
};
const GROUPS = [
  { bloco: "juridicos", title: "Conhecimentos jurídicos" },
  { bloco: "basicos", title: "Conhecimentos básicos" },
  { bloco: "especificos", title: "Conhecimentos específicos" },
] as const;
const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

function useMarks() {
  const key = userStorageKey("norte_dicionario");
  const [marks, setMarks] = React.useState<Record<string, Mark>>({});
  React.useEffect(() => {
    try {
      setMarks(JSON.parse(localStorage.getItem(key) ?? "{}") as Record<string, Mark>);
    } catch {
      setMarks({});
    }
  }, [key]);
  const mark = (term: string, value: Mark | null) => {
    const next = { ...marks };
    if (value) next[term] = value;
    else delete next[term];
    setMarks(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* sem armazenamento */
    }
  };
  return { marks, mark };
}

/** Dicionário em janela única: áreas à esquerda, termos no centro e o significado ao lado. */
export function DictionaryDesk({ initialQuery }: { initialQuery: string }) {
  const rail = useRail("dicionario");
  const side = useRail("dicionario-termo");
  const { marks, mark } = useMarks();
  const [mode, setMode] = React.useState<"consultar" | "praticar">("consultar");
  const [query, setQuery] = React.useState(initialQuery);
  const [area, setArea] = React.useState("");
  const [picked, setPicked] = React.useState("");
  const [step, setStep] = React.useState<"rail" | "list" | "detail">("list");
  const list = React.useRef<HTMLDivElement>(null);

  const term = query.trim();
  const items = React.useMemo(() => findTerms(term, area), [term, area]);
  const entry = items.find((e) => e.term === picked) ?? items[0];
  const letters = React.useMemo(() => new Set(items.map(letterOf)), [items]);
  const known = (list: GlossaryEntry[]) => list.filter((e) => marks[e.term] === "sei").length;
  const review = Object.values(marks).filter((m) => m === "rever").length;

  React.useEffect(() => { list.current?.scrollTo({ top: 0 }); }, [area, term]);
  const jump = (letter: string) => {
    const box = list.current;
    const head = box?.querySelector<HTMLElement>(`[data-letra="${letter}"]`);
    if (box && head) box.scrollTo({ top: head.offsetTop - box.offsetTop, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const pickArea = (id: string) => { setArea(id); setPicked(""); setStep("list"); };
  const pick = (e: GlossaryEntry) => { setPicked(e.term); setStep("detail"); if (side.mini) side.toggle(); };
  const goTo = (e: GlossaryEntry) => { setQuery(""); setArea(""); pick(e); window.setTimeout(() => list.current?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: "center" })); };
  const at = entry ? items.indexOf(entry) : -1;

  const areaRow = (id: string, label: string, Icon: typeof Scale) => {
    const pool = id ? GLOSSARY.filter((e) => areaOf(e) === id) : GLOSSARY;
    return (
      <li key={id || "todas"}>
        <button type="button" aria-current={area === id ? "true" : undefined} title={`${label}: ${known(pool)} de ${pool.length} termos que você já sabe`} onClick={() => pickArea(id)}>
          <Icon aria-hidden="true" /><span>{label}</span><small>{pool.length}</small>
          <i aria-hidden="true"><u style={{ width: `${(known(pool) / pool.length) * 100}%` }} /></i>
        </button>
      </li>
    );
  };
  const fold = (
    <button type="button" className="eb-fold" aria-expanded={!side.mini} aria-label={side.mini ? "Abrir painel: significado" : "Recolher painel: significado"} title={side.mini ? "Abrir painel" : "Recolher painel"} onClick={side.toggle}>
      {side.mini ? <PanelRightOpen aria-hidden="true" /> : <PanelRightClose aria-hidden="true" />}
    </button>
  );

  return (
    <section className="lx sd eb dc" data-step={step} data-mode={mode} data-rail={rail.mini ? "mini" : undefined} aria-label="Dicionário de estudo">
      <header className="lx-bar">
        <h1>Dicionário de estudo</h1>
        <nav className="lx-tabs" aria-label="Modos do dicionário">
          <button type="button" aria-current={mode === "consultar" ? "page" : undefined} onClick={() => setMode("consultar")}>Consultar</button>
          <button type="button" aria-current={mode === "praticar" ? "page" : undefined} onClick={() => { setMode("praticar"); setStep("list"); }}>Praticar</button>
        </nav>
        <Finder value={query} onChange={(v) => { setQuery(v); setPicked(""); setMode("consultar"); setStep("list"); }} placeholder="Buscar termo, sinônimo ou significado" />
      </header>

      <div className="lx-body">
        <nav className="lx-rail" aria-label="Áreas do dicionário">
          <RailHead title="Áreas" mini={rail.mini} onToggle={rail.toggle} />
          <div className="lx-rail__scroll">
            <ul>{areaRow("", "Todos os termos", BookA)}</ul>
            {GROUPS.map((g) => (
              <section key={g.bloco} data-bloco={g.bloco}>
                <h3 className="eb-group"><span>{g.title}</span></h3>
                <ul>{GLOSSARY_AREAS.filter((a) => a.bloco === g.bloco).map((a) => areaRow(a.id, a.id, ICONS[a.id] ?? FileText))}</ul>
              </section>
            ))}
          </div>
          <footer><span>Você já sabe <b>{known(GLOSSARY)}</b>{review > 0 && <>, <b>{review}</b> para rever</>}</span></footer>
        </nav>

        <div className="lx-main">
          <button type="button" className="lx-back" onClick={() => setStep(step === "detail" ? "list" : "rail")}>
            <ArrowLeft aria-hidden="true" /> {step === "detail" ? "Voltar aos termos" : `Áreas: ${area || "todos os termos"}`}
          </button>
          {mode === "praticar" ? <Practice key={area} pool={area ? GLOSSARY.filter((e) => areaOf(e) === area) : GLOSSARY} area={area} marks={marks} onMark={mark} onOpen={(e) => { setMode("consultar"); goTo(e); }} />
            : !entry ? (
              <div className="lx-none">
                <SearchX aria-hidden="true" />
                <h2>Nenhum termo com “{term}”</h2>
                <p>{area ? `A busca está só em ${area}. Procure em todas as áreas ou nos materiais.` : "Tente uma palavra mais curta ou procure nos materiais de estudo."}</p>
                <div className="lx-acts">
                  {area && <button type="button" className="lx-go" onClick={() => setArea("")}>Buscar em todas as áreas</button>}
                  <Link to="/dashboard/library" search={{ collection: "subjects", q: term }}><BookOpenText aria-hidden="true" /> Procurar nos materiais</Link>
                </div>
              </div>
            ) : (
              <div className="dc-split" data-side={side.mini ? "shut" : undefined}>
                <section className="dc-list" aria-label="Termos">
                  <header className="eb-head">
                    <div><h2>{term ? `Resultados para “${term}”` : area || "Todos os termos"}</h2><p aria-live="polite">{count(items.length, "termo", "termos")}{term && area ? ` em ${area}` : ""}. Escolha um para ler o significado.</p></div>
                    {side.mini && fold}
                  </header>
                  {!term && (
                    <nav className="dc-letters" aria-label="Ir para a letra">
                      {[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((l) => <button key={l} type="button" disabled={!letters.has(l)} onClick={() => jump(l)}>{l}</button>)}
                    </nav>
                  )}
                  <div className="dc-scroll" ref={list}>
                    <ol>
                      {items.map((e, i) => {
                        const letter = letterOf(e);
                        const head = !term && (i === 0 || letterOf(items[i - 1]!) !== letter);
                        return (
                          <React.Fragment key={e.term}>
                            {head && <li className="dc-letter" data-letra={letter}><h3>{letter}</h3></li>}
                            <li data-bloco={blocoOf(e)}>
                              <button type="button" aria-current={e === entry ? "true" : undefined} onClick={() => pick(e)}>
                                <span><b><LibrarySearchMatch text={e.term} query={term} /></b><small><LibrarySearchMatch text={e.meaning} query={term} /></small></span>
                                {marks[e.term] === "sei" ? <Check aria-label="Já sei" /> : marks[e.term] === "rever" ? <RotateCcw aria-label="Para rever" /> : <ChevronRight aria-hidden="true" />}
                              </button>
                            </li>
                          </React.Fragment>
                        );
                      })}
                    </ol>
                  </div>
                </section>
                {!side.mini && (
                  <article className="lx-detail" data-bloco={blocoOf(entry)} aria-label="Significado" key={entry.term}>
                    <Meaning entry={entry} mark={marks[entry.term]} onMark={(v) => mark(entry.term, v)} onOpen={goTo} onPractice={() => setMode("praticar")} fold={fold} />
                    <footer className="dc-turn">
                      <button type="button" disabled={at <= 0} onClick={() => pick(items[at - 1]!)}><ArrowLeft aria-hidden="true" /> Anterior</button>
                      <span>{at + 1} de {items.length}</span>
                      <button type="button" disabled={at >= items.length - 1} onClick={() => pick(items[at + 1]!)}>Próximo <ArrowRight aria-hidden="true" /></button>
                    </footer>
                  </article>
                )}
              </div>
            )}
        </div>
      </div>
    </section>
  );
}

function Marks({ value, onMark }: { value: Mark | undefined; onMark: (v: Mark | null) => void }) {
  return (
    <div className="dc-marks" role="group" aria-label="Seu domínio deste termo">
      <button type="button" aria-pressed={value === "sei"} onClick={() => onMark(value === "sei" ? null : "sei")}><Check aria-hidden="true" /> Já sei</button>
      <button type="button" data-k="rever" aria-pressed={value === "rever"} onClick={() => onMark(value === "rever" ? null : "rever")}><RotateCcw aria-hidden="true" /> Rever depois</button>
    </div>
  );
}

function Meaning({ entry, mark, onMark, onOpen, onPractice, fold }: { entry: GlossaryEntry; mark: Mark | undefined; onMark: (v: Mark | null) => void; onOpen: (e: GlossaryEntry) => void; onPractice: () => void; fold: React.ReactNode }) {
  const laws = (entry.laws ?? []).flatMap((slug) => { const name = lawLabel(slug); return name ? [{ slug, name }] : []; });
  const near = React.useMemo(() => relatedTerms(entry), [entry]);
  return (
    <div className="dc-meaning">
      <header><div><h2>{entry.term}</h2><p>{areaOf(entry)}</p></div>{fold}</header>
      <p className="dc-text">{entry.meaning}</p>
      {entry.example && <blockquote><b>Exemplo</b> {entry.example}</blockquote>}
      <Marks value={mark} onMark={onMark} />
      {!!entry.synonyms?.length && <section><h3>Também aparece como</h3><p>{entry.synonyms.join(", ")}</p></section>}
      {laws.length > 0 && (
        <section>
          <h3>Leia na lei</h3>
          <ul className="dc-links">{laws.map((l) => <li key={l.slug}><Link to="/dashboard/legal-course/$slug" params={{ slug: l.slug }} search={{ find: entry.term } as never}><Gavel aria-hidden="true" /><span>{l.name}</span><ChevronRight aria-hidden="true" /></Link></li>)}</ul>
        </section>
      )}
      {near.length > 0 && <section><h3>Termos próximos</h3><div className="dc-near">{near.map((e) => <button key={e.term} type="button" title={e.meaning} onClick={() => onOpen(e)}>{e.term}</button>)}</div></section>}
      <section>
        <h3>Continue estudando</h3>
        <ul className="dc-links"><li><Link to="/dashboard/library" search={{ collection: areaOf(entry) === LAW_TERMS || entry.area === "Direito" ? "laws" : "subjects", q: entry.term }}><BookOpenText aria-hidden="true" /><span>Ver nos materiais</span><ChevronRight aria-hidden="true" /></Link></li></ul>
      </section>
      <aside className="lx-scene" aria-label="Próximo passo"><div><p>Leia, feche os olhos e explique em voz alta. Depois confira na prática.</p><button type="button" onClick={onPractice}><Eye aria-hidden="true" /> Praticar</button></div></aside>
    </div>
  );
}

/** Um termo por vez: tente lembrar, confira e diga se sabia. O que pediu revisão volta primeiro. */
function Practice({ pool, area, marks, onMark, onOpen }: { pool: GlossaryEntry[]; area: string; marks: Record<string, Mark>; onMark: (term: string, v: Mark) => void; onOpen: (e: GlossaryEntry) => void }) {
  const [seed, setSeed] = React.useState(() => Date.now() % 9973);
  // A fila só muda ao embaralhar: marcar um termo não pode trocar a carta na mão do aluno.
  const queue = React.useMemo(() => practiceQueue(pool, marks, seed), [pool, seed]); // eslint-disable-line react-hooks/exhaustive-deps
  const [at, setAt] = React.useState(0);
  const [open, setOpen] = React.useState(false);
  const [round, setRound] = React.useState<Record<Mark, number>>({ sei: 0, rever: 0 });
  const entry = queue[at];
  const restart = () => { setSeed((s) => s + 101); setAt(0); setOpen(false); setRound({ sei: 0, rever: 0 }); };
  const answer = (v: Mark) => { onMark(entry!.term, v); setRound({ ...round, [v]: round[v] + 1 }); setAt(at + 1); setOpen(false); };
  const known = pool.filter((e) => marks[e.term] === "sei").length;
  return (
    <div className="dc-practice">
      <header className="eb-head">
        <div><h2>Praticar {area ? `${area}` : "todos os termos"}</h2><p>Tente explicar o termo com suas palavras antes de ver o significado.</p></div>
        <dl className="sd-facts dc-score">
          <div><dt>Eu sabia</dt><dd>{round.sei}</dd></div>
          <div><dt>Para rever</dt><dd>{round.rever}</dd></div>
          <div><dt>Já domina</dt><dd>{known}/{pool.length}</dd></div>
        </dl>
        <span className="lx-acts"><button type="button" onClick={restart}><Shuffle aria-hidden="true" /> Embaralhar</button></span>
      </header>
      <i className="dc-line" aria-hidden="true"><u style={{ width: `${(at / Math.max(1, queue.length)) * 100}%` }} /></i>
      {entry ? (
        <div className="dc-card" data-bloco={blocoOf(entry)} data-open={open || undefined}>
          <p>{areaOf(entry)}, termo {at + 1} de {queue.length}</p>
          <h3>{entry.term}</h3>
          <div aria-live="polite">
            {open && <><p className="dc-text">{entry.meaning}</p>{entry.example && <blockquote><b>Exemplo</b> {entry.example}</blockquote>}</>}
          </div>
          {open ? (
            <div className="lx-acts">
              <button type="button" onClick={() => answer("rever")}><RotateCcw aria-hidden="true" /> Preciso rever</button>
              <button type="button" className="lx-go" autoFocus onClick={() => answer("sei")}><Check aria-hidden="true" /> Eu sabia</button>
              <button type="button" onClick={() => onOpen(entry)}><BookA aria-hidden="true" /> Abrir o verbete</button>
            </div>
          ) : (
            <div className="lx-acts">
              <button type="button" className="lx-go" autoFocus onClick={() => setOpen(true)}><Eye aria-hidden="true" /> Ver significado</button>
              <button type="button" onClick={() => { setAt(at + 1); }}>Pular <ArrowRight aria-hidden="true" /></button>
            </div>
          )}
        </div>
      ) : (
        <div className="lx-none"><Check aria-hidden="true" /><h2>Você passou por todos os termos</h2><p>Sabia {round.sei} e marcou {round.rever} para rever. Os marcados voltam primeiro na próxima rodada.</p><button type="button" className="lx-go" onClick={restart}>Praticar de novo</button></div>
      )}
    </div>
  );
}
