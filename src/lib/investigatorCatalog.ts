import type { Question } from "./questionFormat";
import { questionIdentity } from "./questionIdentity";
import { canonicalSubject } from "./subjects";

export const origins = {
  all: "Todas as origens",
  pc: "Polícia Civil · IDECAN",
  idecan: "Outros concursos · IDECAN",
  police: "Polícia Civil · outras bancas",
  authored: "Autorais",
  rest: "Outros concursos · outras bancas",
} as const;
export type Origin = keyof typeof origins;
export type Bucket = Exclude<Origin, "all">;
export const originKeys = Object.keys(origins) as Origin[];
const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const police = /\bpolicia\s+civil\b|\bpc[\s./-]*(?:ac|al|ap|am|ba|ce|df|es|go|ma|mt|ms|mg|pa|pb|pr|pe|pi|rj|rn|rs|ro|rr|sc|sp|se|to)\b/;
export function originOf(q: Question): Bucket {
  const contest = fold(q.contest);
  if (q.source === "curated" || /^autoral$/i.test(q.board) ||
      /\b(?:autoral|autorais|exercicios interativos|norte concursos)\b/.test(contest)) return "authored";
  const pc = police.test(contest);
  return /\bidecan\b/i.test(q.board) ? (pc ? "pc" : "idecan") : (pc ? "police" : "rest");
}

const aliases: Record<string, string[]> = {
  penal: ["Direito Penal", "Direito Processual Penal", "Noções de Direito Penal e Processual Penal"],
  contabilidade: ["Contabilidade Geral"],
  adm: ["Administração", "Administração Geral"],
  ti: ["Tecnologia da Informação", "Tecnologia da Informação, Segurança Cibernética e Crimes Digitais"],
};
export type InvestigatorItem = { question_id: string; representative_id: string; topic_key: string };
export type MappedQuestion = Question & { panelTopic?: string };

// O vínculo é exclusivo do painel. O treinador por prova mantém o caderno e o histórico de cada cargo.
export function indexCatalog(catalog: Question[], subjects: Record<string, string>, items: InvestigatorItem[] = []) {
  const mappings = new Map(items.map(item => [item.question_id, item]));
  const available = new Set(catalog.filter(q => q.table === "board_exam_questions").map(q => q.id));
  const ids = new Map<string, string>();
  const groups = new Map<string, { q: MappedQuestion; origin: Bucket }[]>();
  for (const [id, name] of Object.entries(subjects)) {
    for (const s of [name, ...(aliases[id] ?? [])]) ids.set(fold(canonicalSubject(s)), id);
    groups.set(id, []);
  }
  const seen = new Set<string>();
  for (const q of catalog) {
    if (q.source === "personal") continue;
    const id = ids.get(fold(canonicalSubject(q.subject)));
    const mapping = q.table === "board_exam_questions" ? mappings.get(q.id) : undefined;
    if (mapping?.topic_key.startsWith("!")) continue;
    const rep = mapping?.representative_id;
    if (rep && rep !== q.id && available.has(rep)) continue;
    const key = rep ? "board_exam_questions:" + rep : questionIdentity(q);
    if (!id || seen.has(key)) continue;
    seen.add(key);
    groups.get(id)!.push({ q: mapping ? { ...q, panelTopic: mapping.topic_key } : q, origin: originOf(q) });
  }
  return groups;
}
