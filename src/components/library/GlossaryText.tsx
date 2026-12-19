import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { annotate, normalize, type GlossaryEntry } from "@/lib/glossary";
import { SafeBoundary } from "./SafeBoundary";
import { StudyText } from "./StudyText";

function Term({ entry, children }: { entry: GlossaryEntry; children: string }) {
  const [open, setOpen] = useState(false);
  const shownSynonyms = (entry.synonyms ?? []).filter((synonym, index, all) => {
    const key = normalize(synonym).replace(/s(?=\b)/g, "");
    const currentKey = normalize(children).replace(/s(?=\b)/g, "");
    return key !== currentKey && all.findIndex((item) => normalize(item).replace(/s(?=\b)/g, "") === key) === index;
  });
  return (
    <Tooltip open={open} onOpenChange={setOpen} delayDuration={150}>
      <TooltipTrigger asChild>
        <button type="button" onClick={() => setOpen((v) => !v)} className="inline-term cursor-help rounded-sm border-0 bg-transparent p-0 font-inherit text-inherit underline decoration-dotted decoration-primary/70 underline-offset-4 hover:bg-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary" aria-label={`${children}: ver significado`}>
          {children}
        </button>
      </TooltipTrigger>
      <TooltipContent side="top" className="glossary-tip max-w-xs space-y-1.5 border bg-popover p-3 text-left text-popover-foreground shadow-lg">
        <p className="text-sm font-semibold">{entry.term}{entry.area ? <span className="ml-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{entry.area}</span> : null}</p>
        <p className="text-xs leading-5">{entry.meaning}</p>
        {shownSynonyms.length ? <p className="text-xs"><span className="font-semibold">Também: </span>{shownSynonyms.join(", ")}</p> : null}
        {entry.example ? <p className="text-xs italic text-muted-foreground">Ex.: {entry.example}</p> : null}
        <Link to="/dashboard/dicionario" search={{ q: entry.term } as never} className="inline-block text-xs font-medium text-primary underline">Abrir no dicionário</Link>
      </TooltipContent>
    </Tooltip>
  );
}

/** Texto comum com verbetes do dicionário sublinhados; ao passar o mouse (ou tocar) mostra significado, sinônimos e exemplo. */
function Annotated({ text }: { text: string }) {
  const parts = useMemo(() => annotate(text), [text]);
  if (parts.length === 1 && !parts[0]!.entry) return <StudyText text={text} />;
  return (
    <TooltipProvider>
      {parts.map((p, i) => (p.entry ? <Term key={i} entry={p.entry}>{p.text}</Term> : <StudyText key={i} text={p.text} />))}
    </TooltipProvider>
  );
}

export function GlossaryText({ text }: { text: string }) {
  if (typeof text !== "string" || !text) return <>{text ?? null}</>;
  return <SafeBoundary fallback={<>{text}</>}><Annotated text={text} /></SafeBoundary>;
}
