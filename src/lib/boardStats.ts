import { dedupeQuestions, examKey, subjectProfile, type BancaQuestion, type SubjectShare } from "./bancaProfile";
import { topicIdentity } from "./subjects";

/** Contas do histórico de uma banca. Só usa questões oficiais; nada aqui é previsão. */

export interface HistoryRow extends BancaQuestion {
  /** Assunto vinculado ao edital da PC-AC. */
  edital: boolean;
  /** [erradas com termo absoluto, erradas, correta com termo absoluto, enunciado negativo]; null sem alternativas. */
  traps: [number, number, number, number] | null;
}

const plain = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();

/** Exercício escrito pela plataforma não conta como histórico de banca. */
export const isAuthored = (value: string) => /autora(l|is)\b|norte concurso|exercicios interativos|nao e transcricao de prova/.test(plain(value));

/** Impressão digital de 53 bits: identifica o texto sem guardá-lo. */
export function hashText(value: string): string {
  let a = 0xdeadbeef;
  let b = 0x41c6ce57;
  for (let i = 0; i < value.length; i++) {
    const c = value.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}

const ABSOLUTE = /\b(sempre|nunca|apenas|somente|exclusivamente|tod[oa]s|nenhuma?|jamais|obrigatoriamente)\b/i;
const NEGATIVE = /(\bexceto\b|\bincorret[oa]s?\b|\bnão (é|são|se)\b|alternativa falsa)/i;

export function countTraps(stem: string, options: Record<string, string>, answer: string): HistoryRow["traps"] {
  const entries = Object.entries(options ?? {});
  if (entries.length < 2 || !entries.some(([letter]) => letter === answer)) return null;
  const wrong = entries.filter(([letter]) => letter !== answer);
  return [
    wrong.filter(([, value]) => ABSOLUTE.test(value)).length,
    wrong.length,
    entries.some(([letter, value]) => letter === answer && ABSOLUTE.test(value)) ? 1 : 0,
    NEGATIVE.test(stem) ? 1 : 0,
  ];
}

export function trapSummary(rows: HistoryRow[]) {
  const used = rows.filter((r) => r.traps);
  if (used.length < 20) return null;
  const sum = (i: number) => used.reduce((total, r) => total + (r.traps?.[i] ?? 0), 0);
  return { questions: used.length, wrong: sum(0) / Math.max(1, sum(1)), right: sum(2) / used.length, negative: sum(3) / used.length };
}

export interface BoardExam {
  key: string;
  contest: string;
  year: number;
  items: number;
  subjects: Map<string, number>;
}

export function boardView(rows: HistoryRow[]) {
  const unique = dedupeQuestions(rows) as HistoryRow[];
  const exams = new Map<string, BoardExam>();
  const edital = new Set<string>();
  for (const r of unique) {
    const key = examKey(r);
    const exam = exams.get(key) ?? { key, contest: r.contest, year: r.year, items: 0, subjects: new Map<string, number>() };
    exam.items += 1;
    exam.subjects.set(r.subject, (exam.subjects.get(r.subject) ?? 0) + 1);
    exams.set(key, exam);
    if (r.edital) edital.add(r.subject);
  }
  return {
    rows: unique,
    exams: [...exams.values()].sort((a, b) => a.year - b.year || a.contest.localeCompare(b.contest, "pt-BR")),
    subjects: subjectProfile(unique).subjects as SubjectShare[],
    edital,
  };
}

export interface TopicStat {
  label: string | null;
  items: number;
  exams: Set<string>;
  edital: boolean;
}

/** Assuntos da disciplina, dos que apareceram em mais provas para os menos; os sem classificação ficam no fim. */
export function subjectTopics(rows: HistoryRow[], subject: string): TopicStat[] {
  const topics = new Map<string, TopicStat>();
  for (const r of rows) {
    if (r.subject !== subject) continue;
    const id = r.topic ? topicIdentity(r.topic) : "";
    const topic = topics.get(id) ?? { label: r.topic, items: 0, exams: new Set<string>(), edital: false };
    topic.items += 1;
    topic.exams.add(examKey(r));
    topic.edital ||= r.edital;
    topics.set(id, topic);
  }
  return [...topics.values()].sort(
    (a, b) => Number(!a.label) - Number(!b.label) || b.exams.size - a.exams.size || b.items - a.items || (a.label ?? "").localeCompare(b.label ?? "", "pt-BR"),
  );
}

const UF: [RegExp, string][] = [
  [/rio grande do sul/, "RS"], [/rio grande do norte/, "RN"], [/rio de janeiro/, "RJ"], [/mato grosso do sul/, "MS"], [/mato grosso/, "MT"],
  [/santa catarina/, "SC"], [/sao paulo/, "SP"], [/minas gerais/, "MG"], [/espirito santo/, "ES"], [/distrito federal/, "DF"], [/pernambuco/, "PE"],
  [/paraiba/, "PB"], [/parana/, "PR"], [/para\b/, "PA"], [/piaui/, "PI"], [/amazonas/, "AM"], [/amapa/, "AP"], [/acre\b/, "AC"], [/alagoas/, "AL"],
  [/bahia/, "BA"], [/ceara/, "CE"], [/goias/, "GO"], [/maranhao/, "MA"], [/rondonia/, "RO"], [/roraima/, "RR"], [/sergipe/, "SE"], [/tocantins/, "TO"],
];

/** Nome curto da prova para caber embaixo da coluna do gráfico. */
export function shortContest(contest: string): string {
  const name = plain(contest);
  const uf = UF.find(([pattern]) => pattern.test(name))?.[1] ?? contest.match(/\b[A-Z]{2,4}[-/ ]([A-Z]{2})\b/)?.[1];
  const kind =
    /policia civil|\bpc\b/.test(name) ? "PC" : /policia federal|\bpf\b/.test(name) ? "PF" : /rodoviaria|\bprf\b/.test(name) ? "PRF"
    : /policia penal|penitenciari/.test(name) ? "PP" : /policia militar|\bpm\b/.test(name) ? "PM" : /bombeiro/.test(name) ? "CBM" : /cientifica|pericia/.test(name) ? "PCi" : "";
  if (kind) return uf && kind !== "PF" && kind !== "PRF" ? `${kind} ${uf}` : kind;
  return contest.replace(/\s*[-–(].*$/, "").replace(/\s*\d{4}.*$/, "").trim() || contest;
}
