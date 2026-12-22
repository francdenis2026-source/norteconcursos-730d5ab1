import raw from "@/data/cruzamentoProvasPc2026.json";
import studyTopics from "@/data/estudoPcAcAssuntos.json";
import type { IdecanGroup } from "./topicIncidence";

/** Provas de Polícia Civil aplicadas em 2026: só contagens por disciplina e assunto, sem texto de prova. */

export interface Exam2026 {
  id: string;
  banca: string;
  uf: string;
  cargo: string;
  /** A = agentes e investigadores; D = delegados. */
  g: "A" | "D";
  data: string;
  fmt: string;
  n: number;
}

const DATA = raw as unknown as { provas: Exam2026[]; q: [string, string, string, string][]; pcac: Record<string, "sim" | "parcial" | "nao"> };
const STUDY = studyTopics as unknown as Record<string, [string, string][]>;

export const exams2026 = DATA.provas;
export const boards2026 = [...new Set(DATA.provas.map((p) => p.banca))].sort();
export const questions2026 = DATA.q.length;
export const inEdital = (subject: string) => DATA.pcac[subject] !== "nao";
export const examName = (p: Exam2026) => `PC ${p.uf}, ${p.cargo}`;

/** Áreas da Área de estudo e nome da disciplina no Treinador. */
const LINKS: Record<string, { areas: string[]; subject?: string }> = {
  "Língua Portuguesa": { areas: ["port"], subject: "Língua Portuguesa" },
  "Raciocínio Lógico-Matemático": { areas: ["rl"], subject: "Raciocínio Lógico" },
  "Informática e TI": { areas: ["info", "ti"], subject: "Informática" },
  "Conhecimentos Regionais e Atualidades": { areas: ["acre"], subject: "Realidade do Acre" },
  "Direito Constitucional": { areas: ["const"], subject: "Direito Constitucional" },
  "Direito Administrativo": { areas: ["dadm"], subject: "Direito Administrativo" },
  "Direito Penal": { areas: ["penal"], subject: "Direito Penal" },
  "Direito Processual Penal": { areas: ["penal"], subject: "Direito Processual Penal" },
  "Legislação Penal Especial": { areas: ["penal"], subject: "Legislação Penal Extravagante" },
  "Legislação Institucional e Estatutos": { areas: ["leginst"], subject: "Legislação Institucional" },
  "Contabilidade e Análise Financeira": { areas: ["contabilidade"], subject: "Contabilidade" },
  Estatística: { areas: ["estatistica"], subject: "Estatística" },
  Arquivologia: { areas: ["arquivologia"] },
  "Administração Geral e Pública": { areas: ["adm"] },
};
export const linksOf = (subject: string) => LINKS[subject];

const IGNORED = new Set(["conce", "gerai", "funda", "teori", "outro", "basic", "nocoe", "forma"]);
const stems = (text: string) =>
  new Set(
    text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .split(/[^a-z]+/)
      .filter((w) => w.length >= 4)
      .map((w) => w.slice(0, 5))
      .filter((w) => !IGNORED.has(w)),
  );

/** Assunto da Área de estudo mais parecido com o cobrado; sem parecido, a área da disciplina. */
export function studyTarget(subject: string, topic?: string): { area: string; topic: string | undefined } | null {
  const areas = LINKS[subject]?.areas;
  if (!areas?.length) return null;
  const wanted = stems(topic ?? "");
  let best: { area: string; topic: string; points: number } | null = null;
  for (const area of areas)
    for (const [id, name] of STUDY[area] ?? []) {
      let points = 0;
      for (const stem of stems(name)) if (wanted.has(stem)) points += 1;
      if (points > 0 && points > (best?.points ?? 0)) best = { area, topic: id, points };
    }
  return best ? { area: best.area, topic: best.topic } : { area: areas[0]!, topic: undefined };
}

export const selectExams = (group: string, board = "") => DATA.provas.filter((p) => (group === "*" || p.g === group) && (!board || p.banca === board));

export interface Topic2026 {
  subject: string;
  name: string;
  weight: number;
  questions: number;
  where: Map<string, string[]>;
}

/** Cada prova pesa igual, e cada questão vale 1/n da sua prova. */
export function crossExams(exams: Exam2026[]) {
  const byId = new Map(exams.map((p) => [p.id, p]));
  const subjects = new Map<string, number>();
  const counts = new Map<string, number>();
  const topics = new Map<string, Topic2026>();
  for (const [id, number, subject, name] of DATA.q) {
    const exam = byId.get(id);
    if (!exam) continue;
    const weight = 1 / exam.n / exams.length;
    subjects.set(subject, (subjects.get(subject) ?? 0) + weight);
    counts.set(`${id}|${subject}`, (counts.get(`${id}|${subject}`) ?? 0) + 1);
    const key = `${subject}|${name}`;
    const topic = topics.get(key) ?? { subject, name, weight: 0, questions: 0, where: new Map<string, string[]>() };
    topic.weight += weight;
    topic.questions += 1;
    topic.where.set(id, [...(topic.where.get(id) ?? []), number.replace(/^P\d+-/, "")]);
    topics.set(key, topic);
  }
  return {
    subjects: [...subjects].map(([name, share]) => ({ name, share })).sort((a, b) => b.share - a.share),
    topics: [...topics.values()].sort((a, b) => b.weight - a.weight),
    count: (exam: string, subject: string) => counts.get(`${exam}|${subject}`) ?? 0,
  };
}

/** As mesmas provas no formato das estatísticas de assunto: uma linha por prova, disciplina e assunto. */
export function topicCounts2026(group: "A" | "D"): IdecanGroup[] {
  const exams = new Map(DATA.provas.filter((p) => p.g === group).map((p) => [p.id, p]));
  const out = new Map<string, IdecanGroup>();
  for (const [id, , subject, topic] of DATA.q) {
    const exam = exams.get(id);
    if (!exam) continue;
    const key = `${id}|${subject}|${topic}`;
    const row = out.get(key) ?? { contest: `Polícia Civil ${exam.uf}`, career: exam.cargo, year: 2026, subject, topic, n: 0 };
    row.n += 1;
    out.set(key, row);
  }
  return [...out.values()];
}
