/** "Entender melhor" para um dispositivo de lei. Só reorganiza o texto oficial; o significado dos termos vem do dicionário. */
import { annotate } from "@/lib/glossary";
import { legalTextParts } from "@/lib/legalHighlights";
import { LEGAL_NOTE } from "@/lib/legalRubric";
import type { Term, Understand } from "@/lib/understand";

type Piece = { mark: string; text: string; level: 0 | 1 | 2 };
const SPLIT = /\n{2,}|\n(?=\s*(?:[IVXLCDM]+\s*[-–—.]|Art\.\s*\d|§\s*\d|Parágrafo único\b|Pena\s*[-–—]|[a-z]\)\s))/i;
const MARK = /^(Art\.\s*\d[\d.]*[ºo°]?(?:-[A-Z]+)?|§\s*\d+[ºo°]?(?:-[A-Z]+)?|Parágrafo único|[IVXLCDM]+(?:-[A-Z]+)?(?=\s*[-–—.])|[a-z]\)|Pena(?=\s*[-–—:]))[\s.\-–—:]*/;
const DEAD = /^\(?(?:revogad|vetad|suprimid)/i;

/** Dispositivos vigentes, sem as notas de redação. `level`: artigo ou parágrafo, inciso, alínea ou pena. */
function pieces(body: string): Piece[] {
  return body.split(SPLIT).flatMap((raw) => {
    const dead = /^\W*(?:[^\s]+\s+){0,3}\(?(?:revogad|vetad)[oa]\)?/i.test(raw.trim());
    const line = raw.replace(LEGAL_NOTE, " ").replace(/\s+/g, " ").replace(/\s+([,.;:])/g, "$1").replace(/([.;:])\s*[.;]+/g, "$1").trim();
    const m = MARK.exec(line);
    const text = m ? line.slice(m[0].length).trim() : line;
    if (!m || dead || DEAD.test(text) || text.length < 8) return [];
    const mark = m[1]!.replace(/\s+/g, " ").replace(/(\d)[o°]/, "$1º");
    return [{ mark: /^Art/.test(mark) ? "Caput" : mark, text, level: /^(?:Art|§|Par)/.test(mark) ? 0 : /^[IVXLCDM]+(?:-|$)/.test(mark) ? 1 : 2 } as Piece];
  });
}

const opening = (text: string) => { const words = text.split(" "); return words.length > 6 ? `${words.slice(0, 5).join(" ").replace(/[,.;:]$/, "")}…` : text.replace(/[.;:]$/, ""); };
/** Ramos: caput e parágrafos; num artigo só com incisos, os incisos. */
function branches(list: Piece[]): Term[] {
  const joined: Piece[] = [];
  for (const p of list) {
    const last = joined.at(-1);
    if (p.level === 0 || !last) joined.push({ ...p }); else last.text += ` ${p.mark}${p.mark.endsWith(")") ? "" : " –"} ${p.text}`;
  }
  const items = list.filter((p) => p.level === 1);
  const nodes = joined.length > 2 ? joined : items.length > 2 && joined.length === 1 ? items : [];
  // Lista enorme (como a do art. 5º da Constituição) não cabe em um mapa, e cortar passaria a ideia de que acabou.
  return nodes.length > 2 && nodes.length <= 16 ? nodes.map((p) => ({ term: `${p.mark}: ${opening(p.text)}`, text: p.text })) : [];
}

const PERIOD = /(?:\d+(?:\s*\([^()]{1,40}\))?|\b(?:um|uma|dois|duas|três|quatro|cinco|seis|sete|oito|nove|dez|quinze|vinte|trinta|quarenta|sessenta|noventa|cento e vinte))(?:\s*\([^()]{1,40}\))?\s+(?:horas?|dias?(?!-multa)|m[eê]s(?:es)?|anos?)(?![\p{L}-])(?!\s+de\s+idade)/giu;
const NOT_DEADLINE = /reclusão|detenção|dias?-multa|prisão simples|idade|menor(?:es)? de|maior(?:es)? de|\bpena\b/i;

export function understandLaw(body: string): Understand {
  const list = pieces(body);
  const due = list.flatMap((p) => { const found = p.mark === "Pena" || NOT_DEADLINE.test(p.text) || p.text.length > 420 ? [] : [...new Set([...p.text.matchAll(PERIOD)].map((m) => m[0]))]; return found.length ? [{ when: found.join(" e "), what: `${p.mark}: ${p.text}` }] : []; });
  // Complete a lei: some um número, prazo ou pena do próprio texto.
  const cards = list.flatMap((p): Term[] => {
    if (p.text.length > 320) return [];
    const parts = legalTextParts(p.text);
    // O inciso sozinho não diz do que trata: leva junto o começo do artigo, quando é curto.
    const lead = p.level === 1 && list[0]!.level === 0 && list[0]!.text.length <= 160 ? `${list[0]!.text} ` : "";
    return parts.flatMap((x, at) => {
      if (x.kind !== "quantity" || /^no\s/i.test(x.text)) return [];
      const spelled = /^\s*\([^()]{1,60}\)/.exec(parts[at + 1]?.text ?? "")?.[0] ?? "";
      const rest = parts.map((y, i) => i === at ? "____" : i === at + 1 ? y.text.slice(spelled.length) : y.text).join("");
      return [{ term: `${lead}${p.mark}: ${rest}`, text: x.text + spelled }];
    }).slice(0, 3);
  });
  const terms = annotate(list.map((p) => p.text).join(" "), { discipline: "Direito" }).flatMap((s) => s.entry ? [s.entry] : []);
  return {
    explain: terms.map((e) => ({ term: e.term.charAt(0).toUpperCase() + e.term.slice(1), text: e.meaning, example: e.example })).slice(0, 8),
    analogy: null, compare: [], steps: null, mnemonics: [], review: [],
    timeline: new Set(due.flatMap((x) => x.when.toLowerCase().split(" e "))).size > 1 ? due : [],
    map: branches(list),
    cards: cards.slice(0, 12),
  };
}
