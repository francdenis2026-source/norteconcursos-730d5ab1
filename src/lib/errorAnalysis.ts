// Análise de erros do aluno: percentual de erro por disciplina e por assunto, pontos mais fracos
// e evolução semanal. Só a PRIMEIRA resposta de cada questão conta (repetir não melhora a amostra),
// no mesmo critério do ranking e do painel "Pontos fortes e fracos".

export type AnswerOrigin = "treino" | "simulado" | "estudo";

export type AnswerRow = {
  /** Identidade da questão (para contar só a primeira resposta). */
  key: string;
  subject: string;
  topic: string | null;
  ok: boolean;
  /** ISO 8601. */
  at: string;
  origin: AnswerOrigin;
};

export type SubjectError = { subject: string; total: number; wrong: number; correct: number; errorPct: number };
export type TopicError = SubjectError & { topic: string };
export type WeekError = { week: string; label: string; total: number; wrong: number; errorPct: number | null };

export const MIN_SUBJECT_SAMPLE = 5;
export const MIN_TOPIC_SAMPLE = 3;
const NO_TOPIC = "Sem assunto registrado";
const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);

/** Une grafias da mesma disciplina (mesma regra do ranking no banco). */
export function normalizeSubject(raw: string | null | undefined): string {
  const s = (raw ?? "").trim();
  const l = s.toLowerCase();
  if (!s) return "";
  if (/^(noções|nocoes)?\s*(de|do|da)?\s*contabilidade/.test(l)) return "Contabilidade";
  if (/inform[aá]tica/.test(l)) return "Informática";
  if (/^(noções|nocoes)?\s*(de|do|da)?\s*direito administrativo/.test(l)) return "Direito Administrativo";
  if (/^(noções|nocoes)?\s*(de|do|da)?\s*direito constitucional/.test(l)) return "Direito Constitucional";
  if (/^(noções|nocoes)?\s*(de|do|da)?\s*direito penal/.test(l)) return "Direito Penal";
  return s.replace(/^(noções|nocoes)\s+(de|do|da)\s+/i, "");
}

/** Mantém a primeira resposta de cada questão e descarta linhas sem disciplina. */
export function firstAnswers(rows: readonly AnswerRow[]): AnswerRow[] {
  const sorted = [...rows].sort((a, b) => Date.parse(a.at) - Date.parse(b.at) || a.key.localeCompare(b.key));
  const seen = new Set<string>();
  const out: AnswerRow[] = [];
  for (const r of sorted) {
    if (!r.subject || r.subject.toLowerCase() === "estudo pc-ac" || seen.has(r.key)) continue;
    seen.add(r.key);
    out.push(r);
  }
  return out;
}

/** Segunda-feira da semana (data civil de Brasília/Acre não importa aqui: usa a data local do aparelho). */
function weekStart(iso: string): string {
  const d = new Date(iso);
  const day = d.getDay();
  const monday = new Date(d.getFullYear(), d.getMonth(), d.getDate() + (day === 0 ? -6 : 1) - day);
  const m = String(monday.getMonth() + 1).padStart(2, "0");
  const dd = String(monday.getDate()).padStart(2, "0");
  return `${monday.getFullYear()}-${m}-${dd}`;
}

export function analyzeErrors(input: readonly AnswerRow[], weeks = 12) {
  const rows = firstAnswers(input);
  const total = rows.length;
  const wrong = rows.filter((r) => !r.ok).length;

  const subj = new Map<string, { total: number; wrong: number }>();
  const topics = new Map<string, { subject: string; topic: string; total: number; wrong: number }>();
  const week = new Map<string, { total: number; wrong: number }>();
  for (const r of rows) {
    const s = subj.get(r.subject) ?? { total: 0, wrong: 0 };
    s.total += 1;
    if (!r.ok) s.wrong += 1;
    subj.set(r.subject, s);

    const topic = (r.topic ?? "").trim();
    if (topic && topic.toLowerCase() !== r.subject.toLowerCase()) {
      const k = `${r.subject}\u0000${topic}`;
      const t = topics.get(k) ?? { subject: r.subject, topic, total: 0, wrong: 0 };
      t.total += 1;
      if (!r.ok) t.wrong += 1;
      topics.set(k, t);
    }

    const w = weekStart(r.at);
    const e = week.get(w) ?? { total: 0, wrong: 0 };
    e.total += 1;
    if (!r.ok) e.wrong += 1;
    week.set(w, e);
  }

  const bySubject: SubjectError[] = [...subj.entries()]
    .map(([subject, v]) => ({ subject, total: v.total, wrong: v.wrong, correct: v.total - v.wrong, errorPct: pct(v.wrong, v.total) }))
    .sort((a, b) => b.errorPct - a.errorPct || b.wrong - a.wrong || a.subject.localeCompare(b.subject, "pt-BR"));

  const byTopic: TopicError[] = [...topics.values()]
    .map((t) => ({ ...t, correct: t.total - t.wrong, errorPct: pct(t.wrong, t.total) }))
    .sort((a, b) => b.errorPct - a.errorPct || b.wrong - a.wrong || b.total - a.total || a.topic.localeCompare(b.topic, "pt-BR"));

  const weekly: WeekError[] = [...week.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-weeks)
    .map(([w, v]) => {
      const [, m, d] = w.split("-");
      return { week: w, label: `${d}/${m}`, total: v.total, wrong: v.wrong, errorPct: v.total ? pct(v.wrong, v.total) : null };
    });

  const reliableSubjects = bySubject.filter((s) => s.total >= MIN_SUBJECT_SAMPLE);
  const reliableTopics = byTopic.filter((t) => t.total >= MIN_TOPIC_SAMPLE && t.wrong > 0);
  const unlabeled = rows.filter((r) => !(r.topic ?? "").trim() || (r.topic ?? "").trim().toLowerCase() === r.subject.toLowerCase()).length;

  return {
    total,
    wrong,
    correct: total - wrong,
    errorPct: pct(wrong, total),
    bySubject,
    byTopic,
    weekly,
    weakestSubjects: reliableSubjects.slice(0, 3),
    weakestTopics: reliableTopics.slice(0, 10),
    unlabeled,
    noTopicLabel: NO_TOPIC,
  };
}

/** Faixa de leitura do percentual de erro: alto >= 50, médio 30 a 49, baixo < 30. */
export const errorTone = (p: number): "hi" | "mid" | "lo" => (p >= 50 ? "hi" : p >= 30 ? "mid" : "lo");
