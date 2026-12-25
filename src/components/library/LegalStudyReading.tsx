import { useEffect, useRef, useState, type ReactNode } from "react";
import { LEGAL_NOTE } from "@/lib/legalRubric";
import "@/styles/reading-typography.css";
import { legalTextParts, LEGAL_HIGHLIGHT_LABELS, type LegalHighlightKind } from "@/lib/legalHighlights";
import { Markdown } from "./Markdown";
import { LegalRefText } from "./LegalRefText";
import { GlossaryScopeProvider } from "./GlossaryText";
import { paragraphMatches } from "@/lib/legalRefs";
import { libraryMatchParts } from "@/lib/librarySearch";

export function LegalStudyText({text}: {text:string}) {
  return <>{legalTextParts(text).map((part,index)=>part.kind
    ? <mark key={index} className={`legal-highlight legal-highlight-${part.kind}`} title={LEGAL_HIGHLIGHT_LABELS[part.kind]}>{part.text}</mark>
    : <LegalRefText key={index} text={part.text}/>)}</>;
}

export function LegalSearchText({text, query, highlighted}: {text: string; query?: string | undefined; highlighted: boolean}) {
  const read = (value: string) => highlighted ? <LegalStudyText text={value} /> : <LegalRefText text={value} />;
  return query ? <>{libraryMatchParts(text, query).map((part, i) => part.match
    ? <mark key={i} data-search-hit="true" className="library-search-match">{part.text}</mark>
    : <span key={i}>{read(part.text)}</span>)}</> : read(text);
}

/** Shared by every legal course, annex and legal guide; source stays untouched. */
export function LegalStudyReading({source,markdown=false,highlightPar,searchQuery,discipline,contestName,tools,flag}: {tools?:ReactNode;/** Aviso curto ao fim de um trecho (ex.: não cai na prova). */flag?:(text:string)=>string|undefined;source:string;markdown?:boolean;highlightPar?:string|undefined;searchQuery?:string|undefined;discipline?:string;contestName?:string|null}) {
  const [highlighted,setHighlighted]=useState(true);
  const reading = useRef<HTMLElement>(null);
  // link com ?par=16: leva o olho direto ao parágrafo citado
  useEffect(()=>{ if(highlightPar) document.querySelector('[data-par-hit]')?.scrollIntoView({block:'center',behavior:'smooth'}); },[highlightPar,source]);
  useEffect(() => { if (searchQuery && !highlightPar) reading.current?.querySelector('[data-search-hit]')?.scrollIntoView({block:'center',behavior:'smooth'}); }, [searchQuery, source, highlightPar]);
  return <GlossaryScopeProvider discipline={discipline ?? "Direito"}><section ref={reading} className="legal-reading-surface space-y-3" aria-label="Leitura com grifos de estudo">
    <div className="legal-highlight-controls no-print">
      <button type="button" aria-pressed={highlighted} className="cursor-pointer rounded-lg border px-3 py-2 text-sm font-semibold" onClick={()=>setHighlighted(value=>!value)}>{highlighted?"Ocultar grifos":"Mostrar grifos"}</button>
      {highlighted&&<ul className="flex flex-wrap gap-2 text-xs" aria-label="Legenda dos grifos">{(Object.keys(LEGAL_HIGHLIGHT_LABELS) as LegalHighlightKind[]).map(kind=><li key={kind}><span className={`legal-highlight legal-highlight-${kind}`}>{LEGAL_HIGHLIGHT_LABELS[kind]}</span></li>)}</ul>}
      <p className="text-xs text-muted-foreground">Grifos automáticos de apoio à leitura. Leia o contexto inteiro e tente explicar a regra sem consultar.</p>
      {tools}
    </div>
    {markdown?<Markdown source={source} {...(discipline ? { discipline } : {})} {...(contestName ? { contestName } : {})} renderText={text=><LegalSearchText text={text} query={searchQuery} highlighted={highlighted}/>} />:<div className="reading-text legal-reading-prose break-words">{source.split(/\n{2,}|\n(?=\s*(?:[IVXLCDM]+\s*[-–—.]|Art\.\s*\d|§\s*\d|Parágrafo único\b|Pena\s*[-–—]|[a-z]\)\s))/i).filter(para=>para.trim()).map((para,i)=>{const enumeration=/^\s*(?:[IVXLCDM]+\s*[-–—.]|[a-z]\)\s)/i.test(para);const hit=!!highlightPar&&paragraphMatches(para,highlightPar);const warning=flag?.(para);return <p key={i} data-late={warning ? "true" : undefined} data-legal-enumeration={enumeration ? "true" : undefined} {...(hit?{"data-par-hit":"true"}:{})} className={`legal-reading-paragraph ${hit?"-mx-2 rounded-xl bg-amber-100 px-2 py-1 ring-2 ring-amber-400 dark:bg-amber-500/20":""}`}>{para.split(LEGAL_NOTE).map((piece,j)=>j%2?<span key={j} className="legal-note"><LegalSearchText text={piece} query={searchQuery} highlighted={false}/></span>:<LegalSearchText key={j} text={piece} query={searchQuery} highlighted={highlighted}/>)}{warning&&<> <span className="legal-late">{warning}</span></>}</p>;})}</div>}
  </section></GlossaryScopeProvider>;
}
