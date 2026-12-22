import { COMPETENCIAS, ENEM_AREAS } from "@/data/enem";
import type { TopicVideo } from "@/data/topicVideos";
import { enemVideoSelection } from "@/lib/enemScope";

/** Área ENEM em torno da disciplina: assuntos, aulas, guias e questões no mesmo lugar. */

export interface DeskTopic {
  /** Chave gravada no aparelho; a dos assuntos é a mesma da versão anterior da tela. */
  key: string;
  name: string;
  tips?: string[];
}
export interface DeskSubject {
  name: string;
  topics: DeskTopic[];
}
export interface DeskGroup {
  id: string;
  title: string;
  note: string;
  subjects: DeskSubject[];
}

export const ESSAY = "Redação";
export const HOW_TO = "Como estudar";

export const DESK_GROUPS: DeskGroup[] = [
  ...ENEM_AREAS.map((area) => ({
    id: area.id,
    title: area.short,
    note: `${area.day}º dia`,
    subjects: area.subjects.map((s) => ({ name: s.name, topics: s.topics.map((t) => ({ key: `${s.name}|${t}`, name: t })) })),
  })),
  {
    id: "redacao",
    title: "Redação e método",
    note: "1º dia",
    subjects: [
      { name: ESSAY, topics: COMPETENCIAS.map((c) => ({ key: `${ESSAY}|C${c.n}`, name: c.title, tips: c.tips })) },
      { name: HOW_TO, topics: [] },
    ],
  },
];
export const DESK_SUBJECTS = DESK_GROUPS.flatMap((g) => g.subjects);
export const groupOf = (subject: string) => DESK_GROUPS.find((g) => g.subjects.some((s) => s.name === subject))!;

const fold = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const ALIAS: [RegExp, string][] = [
  [/ingles|espanhol|estrangeira/, "Línguas Estrangeiras"],
  [/filosofia|sociologia/, "Filosofia e Sociologia"],
  [/^artes?\b|educacao fisica/, "Artes, Educação Física e Tecnologias"],
  [/^matematica/, "Matemática"],
  [/^portugues$/, "Língua Portuguesa"],
];

/** Guias e questões usam nomes separados (Inglês, Filosofia); na prova eles formam uma disciplina só. */
export function deskSubject(name: string): string | null {
  const plain = fold(name);
  return DESK_SUBJECTS.find((s) => fold(s.name) === plain)?.name ?? ALIAS.find(([pattern]) => pattern.test(plain))?.[1] ?? null;
}

/** Aulas de cada assunto da lista e, à parte, as que cobrem a disciplina inteira. */
export function deskVideos(catalog: Record<string, Record<string, TopicVideo[]>>, subject: DeskSubject) {
  const all = enemVideoSelection(catalog, subject.name).videos;
  const byTopic = new Map(subject.topics.map((t) => [t.key, enemVideoSelection(catalog, subject.name, t.name).videos]));
  // Os temas de Artes foram cadastrados junto com Língua Portuguesa.
  if (/^Artes/.test(subject.name))
    for (const t of subject.topics) if (!byTopic.get(t.key)!.length) byTopic.set(t.key, enemVideoSelection(catalog, "Língua Portuguesa", t.name).videos);
  const used = new Set([...byTopic.values()].flat().map((v) => v.id));
  const general = all.filter((v) => !used.has(v.id));
  return { byTopic, general, total: used.size + general.length };
}

export const matches = (text: string, search: string) => {
  const hay = fold(text);
  return fold(search).split(/\s+/).every((word) => hay.includes(word));
};
