import conteudo from "@/data/estudoPcAcConteudo.json";
import extras from "@/data/questoesExtrasPcAc.json";

/** Questões da área de estudo que não estão no banco do Treinador; aparecem no fim da aula do assunto. */
export type ExtraQuestion = { u: string; t: string; q: string; ops: string[]; c: number; exp: string; dica?: string; /** Escrita para a aula: não é questão de prova. */ nova?: boolean };
export type ExtraAnswer = { selected: number; ok: boolean };

export const EXTRAS_ID = "questoes-extras";
/** Questões guardadas em "Descrição" que cobram outro assunto: aparecem na aula que as ensina. */
const HOME: Record<string, string> = {
  "6331c17b-afac-5498-91eb-0349c00480c9": "arq_conc", // proveniência
  "3416c243-3414-5e7e-a63d-c20016e45a0c": "arq_conc", // organicidade
  "a121076e-2474-559c-b922-d4c4ff27c024": "arq_gest", // plano de classificação
};
const ids = new Set<string>(extras);
let byTopic: Map<string, ExtraQuestion[]> | null = null;

export function extraQuestions(topicId: string): ExtraQuestion[] {
  if (!byTopic) {
    byTopic = new Map();
    for (const q of (conteudo as unknown as { questions: ExtraQuestion[] }).questions) {
      const topic = HOME[q.u] ?? q.t;
      if (ids.has(q.u)) byTopic.set(topic, [...(byTopic.get(topic) ?? []), q]);
    }
  }
  return byTopic.get(topicId) ?? [];
}

export const extraKey = (q: Pick<ExtraQuestion, "t" | "u">) => `local:${q.t}:${q.u}`.slice(0, 80);

/** Vale a primeira resposta de cada questão; as linhas chegam da mais antiga para a mais nova. */
export function firstAnswers(rows: { question_key: string; selected: string; is_correct: boolean }[]): Map<string, ExtraAnswer> {
  const first = new Map<string, ExtraAnswer>();
  for (const r of rows) {
    const selected = "ABCDE".indexOf(r.selected);
    if (selected >= 0 && !first.has(r.question_key)) first.set(r.question_key, { selected, ok: r.is_correct });
  }
  return first;
}
