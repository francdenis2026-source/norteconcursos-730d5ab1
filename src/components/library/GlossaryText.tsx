import { createContext, useContext, useEffect, useMemo, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import * as Popover from "@radix-ui/react-popover";
import { annotate, findTerm, normalize, type GlossaryEntry } from "@/lib/glossary";
import { SafeBoundary } from "./SafeBoundary";
import { StudyText } from "./StudyText";

/** Contexto do material (disciplina + verbetes já grifados) para trechos aninhados herdarem o filtro. */
const GlossaryScope = createContext<{ discipline?: string | null | undefined; seen: Set<GlossaryEntry> } | null>(null);
export function GlossaryScopeProvider({ discipline, seen: shared, children }: { discipline?: string | null | undefined; seen?: Set<GlossaryEntry> | undefined; children: ReactNode }) {
  const own = useMemo(() => new Set<GlossaryEntry>(), []);
  return <GlossaryScope.Provider value={{ discipline: discipline ?? null, seen: shared ?? own }}>{children}</GlossaryScope.Provider>;
}

/** Termo com balão: abre ao apontar o mouse ou ao tocar, fica aberto enquanto se lê e fecha com Esc, com outro toque ou ao sair. */
function Term({ entry, children, className }: { entry: GlossaryEntry; children: ReactNode; className?: string | undefined }) {
  const [open, setOpen] = useState(false);
  const pinned = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const later = (next: boolean, wait: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(next), wait);
  };
  const enter = (event: PointerEvent) => { if (event.pointerType === "mouse") later(true, 150); };
  const leave = (event: PointerEvent) => { if (event.pointerType === "mouse" && !pinned.current) later(false, 220); };
  const change = (next: boolean) => {
    window.clearTimeout(timer.current);
    pinned.current = next;
    setOpen(next);
  };
  const shown = typeof children === "string" ? children : entry.term;
  const stem = (value: string) => normalize(value).replace(/s(?=\b)/g, "");
  const synonyms = (entry.synonyms ?? []).filter((synonym, index, all) => ![stem(shown), stem(entry.term)].includes(stem(synonym)) && all.findIndex((item) => stem(item) === stem(synonym)) === index);
  return (
    <Popover.Root open={open} onOpenChange={change}>
      <Popover.Trigger asChild>
        <button type="button" onPointerEnter={enter} onPointerLeave={leave}
          onClick={(event) => { event.stopPropagation(); event.preventDefault(); change(!(open && pinned.current)); }}
          className={className ?? "inline-term cursor-help rounded-sm border-0 bg-transparent p-0 font-inherit text-inherit underline decoration-dotted decoration-primary/70 underline-offset-4 hover:bg-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"}
          aria-label={`${shown}: ver significado`}>
          {children}
        </button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content side="top" sideOffset={6} collisionPadding={12} onPointerEnter={enter} onPointerLeave={leave} onClick={(event) => event.stopPropagation()}
          onOpenAutoFocus={(event) => event.preventDefault()} onCloseAutoFocus={(event) => event.preventDefault()} aria-label={`Significado de ${entry.term}`}
          className="glossary-tip z-[120] w-[min(330px,calc(100vw-24px))] space-y-1.5 rounded-xl border bg-popover p-4 text-left text-popover-foreground shadow-xl" style={{ outline: "1.5px solid #dcb566", outlineOffset: -1 }}>
          <p className="text-[15px] font-semibold leading-snug first-letter:uppercase">{entry.term}</p>
          <p className="text-sm leading-6">{entry.meaning}</p>
          {entry.example ? <p className="text-sm leading-6 text-muted-foreground"><b className="font-semibold">Exemplo:</b> {entry.example}</p> : null}
          {synonyms.length ? <p className="text-[13px] text-muted-foreground"><b className="font-semibold">Também se diz:</b> {synonyms.join(", ")}</p> : null}
          <Link to="/dashboard/dicionario" search={{ q: entry.term } as never} style={{ minHeight: 0 }} className="inline-block py-1 text-[13px] font-semibold text-primary underline-offset-4 hover:underline">Abrir no dicionário</Link>
          <Popover.Arrow width={14} height={7} style={{ fill: "#dcb566" }} />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

/** Rótulo de tela que explica um termo do dicionário; sem verbete, fica como texto comum. */
export function TermTip({ term, children, className }: { term?: string | undefined; children: string; className?: string | undefined }) {
  const entry = useMemo(() => findTerm(term ?? children), [term, children]);
  return entry ? <SafeBoundary fallback={<>{children}</>}><Term entry={entry} className={className}>{children}</Term></SafeBoundary> : <>{children}</>;
}

/** Texto comum com verbetes do dicionário relacionados à disciplina sublinhados; ao passar o mouse (ou tocar) mostra significado, sinônimos e exemplo. */
function Annotated({ text, discipline, seen }: { text: string; discipline?: string | null | undefined; seen?: Set<GlossaryEntry> | undefined }) {
  const parts = useMemo(() => annotate(text, { discipline, seen }), [text, discipline, seen]);
  if (parts.length === 1 && !parts[0]!.entry) return <StudyText text={text} />;
  return (
    <>
      {parts.map((p, i) => (p.entry ? <Term key={i} entry={p.entry}>{p.text}</Term> : <StudyText key={i} text={p.text} />))}
    </>
  );
}

export function GlossaryText({ text, discipline, seen }: { text: string; discipline?: string | null | undefined; seen?: Set<GlossaryEntry> | undefined }) {
  const scope = useContext(GlossaryScope);
  if (typeof text !== "string" || !text) return <>{text ?? null}</>;
  return <SafeBoundary fallback={<>{text}</>}><Annotated text={text} discipline={discipline ?? scope?.discipline} seen={seen} /></SafeBoundary>;
}
