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
  contabilidade: ["Contabilidade", "Contabilidade Geral"],
  rl: ["Matemática e Raciocínio Lógico"],
  adm: ["Administração", "Administração Geral"],
  ti: ["Tecnologia da Informação", "Tecnologia da Informação, Segurança Cibernética e Crimes Digitais"],
};
export type InvestigatorItem = { question_id: string; representative_id: string; topic_key: string };
export type MappedQuestion = Question & { panelTopic?: string };

export const pcacSyllabusSubjects: Record<string, string> = {
  "0163395d-da55-4084-bcab-5943d43165b6": "analise",
  "2d81efdc-c368-4a26-a615-e667f7e9f453": "arquivologia",
  "9a3535c6-f720-472a-9138-8acf5f212b31": "contabilidade",
  "dcf59d51-2edf-4244-afc3-9cc5c43b17ba": "estatistica",
  "d204d14f-8aa6-4c57-92ad-3fb3c3e901f1": "leginst",
  "4a545820-c8db-449d-b9d2-29009a5f32de": "port",
  "adf60b0e-ca40-4c72-94aa-df69eab4afb1": "adm",
  "ec1c0da0-edef-4e18-b70a-ad0bc4a88aea": "dadm",
  "f03fb59a-4ba9-483b-9d33-673fed427a26": "const",
  "e5ccace6-4479-4921-adf0-4ed63aa607a8": "penal",
  "a68a3fad-2af6-4739-9920-3a83c117f224": "info",
  "92f3abc8-e74d-4eb2-9263-23e16e39d1d5": "rl",
  "2e09c840-dc34-4ce5-9ce4-fde39a62ce61": "acre",
  "d692262e-e7fc-4472-a41c-6e2918c70ccc": "ti",
};
const mappedPrefixes: Record<string, string> = {
  adm: "adm", arq: "arquivologia", const: "const", cont: "contabilidade",
  dadm: "dadm", info: "info", leginst: "leginst", penal: "penal",
  port: "port", rl: "rl", ti: "ti", dispersao: "estatistica", probabilidade: "estatistica",
  con: "estatistica", fre: "estatistica", ten: "estatistica", dis: "estatistica", pos: "estatistica", pro: "estatistica",
  cor: "estatistica", bin: "estatistica", poi: "estatistica", ve: "estatistica",
  conceitos: "estatistica", frequencias: "estatistica", tendencia: "estatistica",
  posicao: "estatistica", correlacao: "estatistica", binomial: "estatistica", poisson: "estatistica", valor: "estatistica", series: "estatistica",
};


// O vínculo é exclusivo do painel. O treinador por prova mantém o caderno e o histórico de cada cargo.
export function indexCatalog(catalog: Question[], subjects: Record<string, string>, items: InvestigatorItem[] = []) {
  const mappings = new Map(items.map(item => [item.question_id, item]));
  const available = new Set(catalog.filter(q => {
    if (q.table !== "board_exam_questions" || q.source === "personal") return false;
    const mapping = mappings.get(q.id);
    if (mapping?.topic_key.startsWith("!")) return false;
    return !/\bidecan\b/i.test(q.board) || !!mapping || !!(q.syllabusTopicId && pcacSyllabusSubjects[q.syllabusTopicId]);
  }).map(q => q.id));
  const ids = new Map<string, string>();
  const groups = new Map<string, { q: MappedQuestion; origin: Bucket }[]>();
  for (const [id, name] of Object.entries(subjects)) {
    for (const s of [name, ...(aliases[id] ?? [])]) ids.set(fold(canonicalSubject(s)), id);
    groups.set(id, []);
  }
  const seen = new Set<string>();
  for (const q of catalog) {
    if (q.source === "personal") continue;
    const mapping = q.table === "board_exam_questions" ? mappings.get(q.id) : undefined;
    if (mapping?.topic_key.startsWith("!")) continue;
    const primary = q.syllabusTopicId ? pcacSyllabusSubjects[q.syllabusTopicId] : undefined;
    // The audited historical cohort only enters the investigator panel with an explicit
    // cross-map or current PC-AC syllabus link. Preserve the original exam elsewhere.
    const auditedCohort = q.table === "board_exam_questions" && /\bidecan\b/i.test(q.board);
    if (auditedCohort && !mapping && !primary) continue;
    const mappedDiscipline = mapping && !mapping.topic_key.startsWith("+")
      ? mappedPrefixes[mapping.topic_key.split("_")[0] ?? ""] : undefined;
    const id = primary ?? mappedDiscipline ?? ids.get(fold(canonicalSubject(q.subject)));
    const rep = mapping?.representative_id;
    if (rep && rep !== q.id && available.has(rep)) continue;
    const key = rep ? "board_exam_questions:" + rep : questionIdentity(q);
    if (!id || !groups.has(id) || seen.has(key)) continue;
    seen.add(key);
    groups.get(id)!.push({ q: mapping ? { ...q, panelTopic: mapping.topic_key } : q, origin: originOf(q) });
  }
  return groups;
}
