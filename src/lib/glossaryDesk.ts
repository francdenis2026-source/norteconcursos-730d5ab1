import { GLOSSARY, normalize, type GlossaryEntry } from "@/lib/glossary";
import { legalLibraryEntry } from "@/lib/legalLibrary";
import { lawNameParts } from "@/lib/libraryShelves";

export const LAW_TERMS = "Termos das leis";
/** Áreas do dicionário; a cor é a mesma do bloco da matéria no edital. */
export const GLOSSARY_AREAS = [
  { id: "Direito", bloco: "juridicos" },
  { id: LAW_TERMS, bloco: "juridicos" },
  { id: "Português", bloco: "basicos" },
  { id: "Raciocínio lógico", bloco: "basicos" },
  { id: "Informática", bloco: "basicos" },
  { id: "Contabilidade", bloco: "especificos" },
  { id: "Estatística", bloco: "especificos" },
] as const;
export const areaOf = (e: GlossaryEntry): string => e.area ?? LAW_TERMS;
export const blocoOf = (e: GlossaryEntry) => GLOSSARY_AREAS.find((a) => a.id === areaOf(e))?.bloco ?? "juridicos";
export const letterOf = (e: GlossaryEntry) => normalize(e.term)[0]!.toUpperCase();
export const lawLabel = (slug: string) => {
  const entry = legalLibraryEntry(slug);
  return entry ? lawNameParts(entry.title).name : null;
};

/** Termos da busca: o nome vem antes do sinônimo, e o sinônimo antes do significado. */
export function findTerms(query: string, area: string): GlossaryEntry[] {
  const q = normalize(query.trim());
  const pool = area ? GLOSSARY.filter((e) => areaOf(e) === area) : GLOSSARY;
  if (!q) return pool;
  const score = (e: GlossaryEntry) => {
    const term = normalize(e.term);
    if (term.startsWith(q)) return 0;
    if (term.includes(q)) return 1;
    if ((e.synonyms ?? []).some((s) => normalize(s).includes(q))) return 2;
    return normalize(e.meaning).includes(q) ? 3 : 9;
  };
  return pool.map((e) => ({ e, s: score(e) })).filter((x) => x.s < 9).sort((a, b) => a.s - b.s).map((x) => x.e);
}

/** Termos próximos: citados no significado, ou que citam este termo. */
export function relatedTerms(entry: GlossaryEntry, limit = 6): GlossaryEntry[] {
  const word = (text: string, term: string) => new RegExp(`(^|[^a-z0-9])${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z0-9]|$)`).test(text);
  const own = normalize(entry.term);
  const text = normalize(entry.meaning);
  const first = own.split(" ")[0]!;
  const ranked = GLOSSARY.filter((e) => e !== entry).map((e) => {
    const term = normalize(e.term);
    return { e, s: word(text, term) ? 0 : word(normalize(e.meaning), own) ? 1 : first.length > 4 && word(term, first) ? 2 : 9 };
  });
  return ranked.filter((x) => x.s < 9).sort((a, b) => a.s - b.s).slice(0, limit).map((x) => x.e);
}

export type Mark = "sei" | "rever";
/** Fila da prática: primeiro o que pediu revisão, depois o que ainda não viu; o que já sabe volta só no fim. */
export function practiceQueue(entries: GlossaryEntry[], marks: Record<string, Mark>, seed = 0): GlossaryEntry[] {
  const mix = (e: GlossaryEntry) => [...e.term].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, seed + 7);
  const rank = (e: GlossaryEntry) => (marks[e.term] === "rever" ? 0 : marks[e.term] === "sei" ? 2 : 1);
  return [...entries].sort((a, b) => rank(a) - rank(b) || mix(a) - mix(b));
}
