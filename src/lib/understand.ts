/**
 * Painel "Entender melhor": monta os recursos de cada trecho a partir do que a própria aula já traz.
 * Nada é inventado aqui: definições, tabelas, passos, testes e macetes saem do texto conferido da aula;
 * o significado dos termos sai do dicionário e do botão (i).
 */
import { ANALOGIES } from "@/data/lessonAnalogies";
import { lessonInfos } from "@/data/lessonInfos";
import { annotate, findTerm, normalize } from "@/lib/glossary";
import { decodeEntities } from "@/lib/speechText";
import { terms } from "@/lib/theoryParts";

export type Term = { term: string; text: string; example?: string | undefined };
export type Table = { head: string[]; rows: string[][] };
export type Understand = {
  explain: Term[];
  /** `first`: trecho de abertura, onde a analogia da aula sempre aparece. */
  analogy: { text: string; limit?: string | undefined; first?: boolean } | null;
  compare: Table[];
  steps: { title: string; items: Term[] } | null;
  timeline: { when: string; what: string }[];
  map: Term[];
  cards: Term[];
  mnemonics: { point: string; text: string; trap?: string | undefined }[];
  review: { q: string; a: string }[];
};
export type Tool = "explain" | "analogy" | "compare" | "steps" | "timeline" | "map" | "cards" | "mnemonics" | "review" | "pieces";

/** Ordem de aprendizagem: entender, organizar, memorizar, testar. */
export const TOOL_ORDER: Tool[] = ["explain", "analogy", "steps", "timeline", "compare", "map", "pieces", "mnemonics", "cards", "review"];

export type Source = { label: string; html: string };

const text = (html: string) => decodeEntities(html
  .replace(/<details class="info">[\s\S]*?<\/details>/g, "")
  .replace(/<(svg|style|script)\b[\s\S]*?<\/\1>/gi, " ")
  .replace(/<br\s*\/?>/gi, " ").replace(/<[^>]*>/g, ""))
  .replace(/\s+/g, " ").replace(/\s+([,.;:!?])/g, "$1").trim();
const bolds = (html: string) => html.replace(/<(\/?)strong\b[^>]*>/gi, "<$1b>").replace(/<b\b[^>]+>/gi, "<b>");
const all = (html: string, tag: string) => [...html.matchAll(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, "gi"))].map((m) => m[1] ?? "");
const upper = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);
/** Corta só no fim de uma frase; sem frase inteira que caiba, devolve vazio (melhor nada do que meia regra). */
function whole(value: string, max = 340): string {
  if (value.length <= max) return value;
  const cut = value.slice(0, max);
  const end = Math.max(...[". ", "; ", "! ", "? "].map((mark) => cut.lastIndexOf(mark)));
  return end > 60 ? `${cut.slice(0, end)}.` : "";
}

/** Rótulos do texto que não são conceitos. */
const LABEL = /^(?:ex|exs|exemplos?|ex\. ?\d*|na pr[aá]tica|em uma frase|em resumo|analogia|onde|caso|resolu[cç][aã]o|quest[aã]o.*|aten[cç][aã]o|cuidado|passo.*|objetivo|refer[eê]ncias?.*|resposta.*|gabarito.*|por qu[eê]|como (?:resolver|usar|ler|estudar).*|pegadinhas?|dicas?|macetes?|obs|observa[cç][aã]o|regra|importante|nota|fontes?|resumo|leia.*|quer ir mais fundo.*|item.*|\d+[.)ªº°]?)$/i;

const block = (html: string) => bolds(html).replace(/<(svg|summary|details)\b[\s\S]*?<\/\1>/gi, " ").replace(/<figure\b[\s\S]*?<\/figure>/gi, " ");

function tables(html: string): Table[] {
  return all(bolds(html), "table").flatMap((table) => {
    if (/rowspan|colspan/i.test(table)) return [];
    const rows = all(table, "tr").map((row) => [...row.matchAll(/<t([dh])\b[^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((c) => ({ head: c[1]?.toLowerCase() === "h", text: text(c[2] ?? "") })));
    const [first, ...rest] = rows;
    if (!first || first.length < 2 || !first.every((c) => c.head) || rest.length < 2 || rest.some((r) => r.length !== first.length || r.some((c) => !c.text))) return [];
    return [{ head: first.map((c) => c.text), rows: rest.map((r) => r.map((c) => c.text)) }];
  });
}

const isMnemonic = (table: Table) => /macete|mnem/i.test(table.head[1] ?? "");
/** Tabela em que a primeira coluna nomeia a coisa e as outras a descrevem. */
const describes = (table: Table) => !isMnemonic(table) && table.rows.every((r) => r[0]!.length <= 70 && !/^\d+([.,]\d+)?%?$/.test(r[0]!)) && new Set(table.rows.map((r) => r[0])).size === table.rows.length;
const rowText = (table: Table, row: string[]) => table.head.length === 2 ? row[1]! : row.slice(1).map((cell, i) => `${table.head[i + 1]!.replace(/[:?]$/, "")}: ${cell}${/[.!?…]$/.test(cell) ? "" : "."}`).join(" ");

/** "<b>Termo:</b> definição", "<b>Termo</b> = definição" e "<b>Termo</b> é…" em listas e parágrafos. */
function definitions(html: string): Term[] {
  const out: Term[] = [];
  const clean = block(html).replace(/<table\b[\s\S]*?<\/table>/gi, " ");
  const chunks = [...all(clean.replace(/<li\b[^>]*>(?=[\s\S]*?<ul)/gi, "<li>"), "li"), ...all(clean, "p")];
  for (const chunk of chunks) {
    const marks = [...chunk.matchAll(/<b>([^<]{2,70}?)<\/b>\s*(\([^)<]{1,60}\))?\s*(:|=|(?=(?:é|são)\s))?/g)]
      .filter((m) => /:\s*$/.test(m[1]!) || m[3] !== undefined)
      .filter((m) => { const before = text(chunk.slice(0, m.index)); return !before || /[.;:!?)]$/.test(before); });
    marks.forEach((m, i) => {
      const term = text(m[1]!).replace(/[:.\s]+$/, "");
      const body = whole(text(chunk.slice(m.index + m[0].length, marks[i + 1]?.index)));
      if (term.length < 2 || LABEL.test(term) || body.length < 12 || /^[,;)]/.test(body)) return;
      out.push({ term: upper(m[2] ? `${term} ${text(m[2])}` : term), text: upper(body) });
    });
  }
  return out;
}

const unique = (list: Term[]) => { const seen = new Set<string>(); return list.filter((x) => { const key = normalize(x.term); return !seen.has(key) && !!seen.add(key); }); };

/** "<b>A</b> (…) x <b>B</b> (…)" das listas "Como diferenciar". */
function versus(html: string): Table[] {
  return all(block(html), "li").flatMap((item) => {
    const sides = item.split(/\s+(?:x|×|versus)\s+(?=<b>)/i).map((side) => /^\s*<b>([^<]+)<\/b>\s*(?:\(([\s\S]+)\)|[:=]\s*([\s\S]+))[.;\s]*$/.exec(side));
    return sides.length > 1 && sides.every(Boolean) ? [{ head: ["", "O que marca"], rows: sides.map((m) => [upper(text(m![1]!)), upper(text(m![2] ?? m![3] ?? "").replace(/[.;]$/, ""))]) }] : [];
  });
}

function steps(html: string): Understand["steps"] {
  const flow = /<ul class="viz-flow[^"]*">([\s\S]*?)<\/ul>/.exec(html);
  if (flow) {
    const items = all(flow[1]!, "li").map((li) => ({ term: text(/<b>([\s\S]*?)<\/b>/.exec(li)?.[1] ?? li), text: text(/<span[^>]*>([\s\S]*?)<\/span>/.exec(li)?.[1] ?? "") }));
    if (items.length > 2) return { title: text(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/.exec(html)?.[1] ?? "") || "Percurso", items };
  }
  const clean = block(html);
  for (const list of all(clean, "ol")) {
    const items = all(list, "li").map((li) => {
      const m = /^\s*<b>([^<]{2,80}?):?<\/b>:?\s*([\s\S]+)$/.exec(li);
      return m && text(m[2]!) ? { term: text(m[1]!).replace(/:$/, ""), text: text(m[2]!) } : { term: "", text: text(li) };
    }).filter((x) => x.text);
    if (items.length > 2) return { title: "Item por item", items };
  }
  const flat = text(clean);
  const numbered = flat.slice(Math.max(0, flat.indexOf("(1)"))).split(/\s*\((\d)\)\s*/);
  if (flat.includes("(1)")) {
    const items = numbered.flatMap((piece, i) => i % 2 && Number(piece) === (i + 1) / 2 ? [{ term: "", text: upper((numbered[i + 1] ?? "").trim()) }] : []).filter((x) => x.text);
    if (items.length > 2 && items.every((x) => x.text.length < 400)) return { title: "Como resolver", items };
  }
  return null;
}

/** Ano escrito como data: número de lei ("8.159/1991") não conta. */
const YEAR = /(?<![\d/.,])(1[5-9]\d\d|20[0-4]\d)(?![\d/.,]\d|\d)/;
const DEADLINE = /\b\d+(?: a \d+)? (?:horas?|dias?(?: úteis)?|m[eê]s(?:es)?|anos?)\b/i;
function timeline(defs: Term[]): Understand["timeline"] {
  const dated = defs.flatMap((d) => { const inTerm = YEAR.exec(d.term); return inTerm ? [{ when: inTerm[1]!, what: normalize(d.term) === inTerm[1] ? d.text : `${d.term}: ${d.text}` }] : []; });
  if (new Set(dated.map((x) => x.when)).size > 2) return dated.sort((a, b) => Number(a.when) - Number(b.when));
  const due = defs.flatMap((d) => { const m = DEADLINE.exec(d.text) ?? DEADLINE.exec(d.term); return m && d.text.length < 220 ? [{ when: m[0], what: `${d.term}: ${d.text}` }] : []; });
  return due.length > 2 && new Set(due.map((x) => x.when)).size > 1 ? due : [];
}

function quiz(html: string): { q: string; a: string }[] {
  return [...html.matchAll(/<details(?! class="info")[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi)]
    .map((m) => ({ q: text(m[1]!).replace(/^\d+[.)]\s*/, ""), a: text(m[2]!) }))
    .filter((x) => x.a && x.q.length > 12 && !/^(?:ver|mostrar|abrir|conferir|resposta)\b/i.test(x.q));
}

/** Quanto o texto fala do trecho: termos em comum, com peso para os do título. */
function affinity(value: string, body: Set<string>, title: Set<string>) {
  const own = new Set(terms(value));
  let score = 0;
  for (const w of own) score += title.has(w) ? 3 : body.has(w) ? 1 : 0;
  return score / Math.sqrt(Math.max(4, own.size));
}
/** Itens da lista que mais falam do trecho; sem nenhum próximo, os primeiros. */
export function closest<T>(list: T[], value: (x: T) => string, part: Source, n: number): T[] {
  const found = best(list, value, new Set(terms(text(part.html))), new Set(terms(part.label)), 0.9, n);
  return found.length ? found : list.slice(0, n);
}
const best = <T,>(list: T[], value: (x: T) => string, body: Set<string>, title: Set<string>, min: number, n: number) =>
  list.map((x) => ({ x, s: affinity(value(x), body, title) })).filter((r) => r.s >= min).sort((a, b) => b.s - a.s).slice(0, n).map((r) => r.x);

const analogyIn = (html: string) => { const m = /<b>\s*Analogia[^<]*<\/b>:?([\s\S]*?)(?:<\/p>|<\/div>|<\/li>)/i.exec(bolds(html)); return m ? upper(text(m[1]!).replace(/^:\s*/, "")) : ""; };

/** Recursos do trecho `at`. `topicId` e `discipline` ligam a aula às explicações do (i), às analogias e ao dicionário. */
export function understand(parts: Source[], at: number, topicId: string, discipline?: string | null): Understand {
  const part = parts[at]!;
  const flat = text(part.html);
  const body = new Set(terms(flat)), title = new Set(terms(part.label));
  const own = tables(part.html);
  const tableDefs = own.filter(describes).flatMap((t) => t.rows.map((r) => ({ term: r[0]!, text: rowText(t, r) }))).filter((d) => d.text.length <= 420);
  const defs = unique([...tableDefs, ...definitions(part.html)]);

  const infos = Object.entries(lessonInfos[topicId] ?? {}).filter(([term]) => normalize(flat).includes(normalize(term))).map(([term, info]) => ({ term, text: info.simple, example: info.example }));
  const glossary = annotate(flat, { discipline }).flatMap((s) => s.entry ? [{ term: upper(s.entry.term), text: s.entry.meaning, example: s.entry.example }] : []);

  const lessonAnalogy = ANALOGIES[topicId];
  // A analogia que já está escrita no trecho não se repete no painel dele.
  const written = analogyIn(part.html) ? "" : parts.map((p) => analogyIn(p.html)).find(Boolean) ?? "";
  const mnemonics = parts.flatMap((p) => tables(p.html).filter(isMnemonic)).flatMap((t) => t.rows.map((r) => ({ point: r[0]!, text: r[1]!.replace(/\s*Macete:\s*/i, " ").trim(), trap: /pegadinha|erro|cuidado/i.test(t.head[2] ?? "") ? r[2] : undefined })));
  const showsMnemonics = own.some(isMnemonic);
  const confusing = parts.filter((p) => /diferenciar|compara|confus/i.test(p.label)).flatMap((p) => [...versus(p.html), ...tables(p.html).filter(describes)]);
  const compare = [...own.filter(describes), ...versus(part.html)];
  const related = compare.length ? [] : best(confusing, (t) => t.rows.map((r) => r[0]).join(" "), body, title, 1.4, 2);
  const questions = parts.flatMap((p, i) => i === at ? [] : quiz(p.html));

  const out: Understand = {
    explain: unique([...infos, ...glossary]).slice(0, 8),
    analogy: lessonAnalogy ? { text: lessonAnalogy[0], limit: lessonAnalogy[1], first: at === 0 } : written ? { text: written } : null,
    compare: (compare.length ? compare : related).slice(0, 3),
    steps: steps(part.html),
    timeline: timeline(defs),
    map: defs.length > 2 ? defs.slice(0, 8) : [],
    cards: defs.length > 1 ? defs.slice(0, 12) : [],
    mnemonics: showsMnemonics ? [] : best(mnemonics, (m) => m.point, body, title, 0.9, 2),
    review: best(questions.filter((x, i) => questions.findIndex((y) => y.q === x.q) === i), (x) => `${x.q} ${x.a}`, body, title, 0.9, 3),
  };
  // Trecho curto, sem recursos próprios (abertura, revisão): usa os cartões e as perguntas da aula que mais combinam com ele.
  if (toolsFor(out).filter((tool) => tool !== "analogy").length < 2) {
    if (!out.cards.length) out.cards = best(unique(parts.flatMap((p, i) => i === at ? [] : [...tables(p.html).filter(describes).flatMap((t) => t.rows.map((r) => ({ term: r[0]!, text: rowText(t, r) }))), ...definitions(p.html)])).filter((d) => d.text.length <= 300), (d) => `${d.term} ${d.text}`, body, title, 1, 6);
    if (out.cards.length < 2) out.cards = [];
    if (!out.review.length) out.review = questions.slice(0, 3);
  }
  return out;
}

const filled = (u: Understand, tool: Tool, pieces: number) => {
  if (tool === "pieces") return pieces > 0;
  const value = u[tool];
  return Array.isArray(value) ? value.length > 0 : !!value;
};
/** Só os recursos que combinam com o trecho: no máximo seis, para o painel continuar discreto. */
export function toolsFor(u: Understand, pieces = 0): Tool[] {
  const has = TOOL_ORDER.filter((tool) => filled(u, tool, pieces));
  // A analogia é da aula inteira: só aparece no trecho que tem poucos recursos próprios.
  if (has.length > 4 && has.includes("analogy") && !u.analogy?.first) has.splice(has.indexOf("analogy"), 1);
  for (const tool of ["map", "pieces"] as Tool[]) if (has.length > 6 && has.includes(tool)) has.splice(has.indexOf(tool), 1);
  return has.slice(0, 6);
}

/** Desafio "Qual é qual?": uma descrição da tabela e até quatro nomes para escolher. */
export function whichIs(table: Table, turn: number): { clue: string; about: string; options: string[]; answer: string } | null {
  const clues = table.rows.flatMap((row, r) => row.slice(1).flatMap((cell, c) => {
    const repeated = table.rows.some((other, o) => o !== r && normalize(other[c + 1]!) === normalize(cell));
    const gives = terms(row[0]!).some((w) => terms(cell).includes(w));
    return repeated || gives || cell.length < 8 ? [] : [{ clue: cell, about: table.head[c + 1]!, answer: row[0]! }];
  }));
  if (!clues.length || table.rows.length < 2) return null;
  // Passo primo com a quantidade: passa por todas sem repetir e sem seguir a ordem da tabela.
  const stride = [7, 5, 3, 2, 1].find((n) => n < clues.length && clues.length % n !== 0) ?? 1;
  const pick = clues[(turn * stride) % clues.length]!;
  const names = table.rows.map((r) => r[0]!);
  const from = names.indexOf(pick.answer);
  const others = names.filter((n) => n !== pick.answer);
  const chosen = others.length <= 3 ? others : [0, 1, 2].map((i) => others[(from + turn + i) % others.length]!);
  const options = names.filter((n) => n === pick.answer || chosen.includes(n));
  return { ...pick, options };
}

/** Explicações escritas para esta aula (as mesmas do botão (i)). */
export const lessonTerms = (topicId: string) => Object.keys(lessonInfos[topicId] ?? {});
const WORD = "[\\p{L}\\p{N}]";
/** Sublinha os termos do dicionário e os da aula na primeira vez em que aparecem no trecho; o toque abre a explicação. */
export function markTerms(html: string, discipline?: string | null, own: string[] = []): string {
  const left = new Set(own);
  const mark = (term: string, shown: string) => `<span class="un-term" role="button" tabindex="0" title="Entender este termo" data-term="${term.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}">${shown}</span>`;
  /** Termos da própria aula, no texto em que o dicionário não achou nada. */
  const plain = (value: string): string => {
    for (const term of left) {
      const m = new RegExp(`(?<!${WORD})${term}(?!${WORD})`, "iu").exec(value);
      if (!m) continue;
      left.delete(term);
      return plain(value.slice(0, m.index)) + mark(term, m[0]) + plain(value.slice(m.index + m[0].length));
    }
    return value;
  };
  const seen = new Set<NonNullable<ReturnType<typeof findTerm>>>();
  let skip = "";
  return html.split(/(<[^>]+>)/).map((piece) => {
    if (piece.startsWith("<")) {
      const m = /^<(\/?)([a-z0-9]+)/i.exec(piece), tag = m?.[2]?.toLowerCase() ?? "";
      if (!skip && !m?.[1] && !piece.endsWith("/>") && /^(?:svg|h[1-6]|th|summary|a|button|figcaption|style)$/.test(tag)) skip = tag;
      else if (skip === tag && m?.[1]) skip = "";
      return piece;
    }
    if (skip || !piece.trim()) return piece;
    return annotate(piece, { discipline, seen }).map((s) => s.entry ? mark(s.entry.term, s.text) : plain(s.text)).join("");
  }).join("");
}
