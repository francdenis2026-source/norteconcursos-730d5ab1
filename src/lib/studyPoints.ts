import { ARQ_SUBTEMAS, arqSubtema, type Subtema } from "@/data/arqSubtemas";
import { isArqTopic } from "@/data/arquivologiaCobranca";
import { CONT_SUBTEMAS, contSubtema } from "@/data/contSubtemas";
import acre from "@/data/pontos/acre";
import adm from "@/data/pontos/adm";
import analise from "@/data/pontos/analise";
import constitucional from "@/data/pontos/const";
import estatistica from "@/data/pontos/estatistica";
import info from "@/data/pontos/info";
import leginst from "@/data/pontos/leginst";
import rl from "@/data/pontos/rl";
import ti from "@/data/pontos/ti";
import { disciplina, lugarDe, pontoDe, type Disciplina, type Pontos } from "@/lib/pontos";

/** Disciplinas divididas em pontos pelo modelo comum; Arquivologia e Contabilidade têm arquivo próprio. */
export const PONTOS: Record<string, Pontos> = { acre, adm, analise, const: constitucional, estatistica, info, leginst, rl, ti };
const DISCIPLINAS = new Map<string, Disciplina>(Object.entries(PONTOS).map(([lid, d]) => [lid, disciplina(d)]));
const DONA = new Map([...DISCIPLINAS.values()].flatMap((d) => Object.keys(d.subtemas).map((assunto) => [assunto, d] as const)));
const normalizePointName = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const EXACT_TOPICS = new Map([...DISCIPLINAS.entries()].map(([lid, d]) => {
  const names = new Map<string, string>();
  for (const [topic, points] of Object.entries(d.subtemas)) {
    for (const point of points) {
      const name = normalizePointName(point.nome);
      if (!names.has(name)) names.set(name, topic);
    }
  }
  return [lid, names] as const;
}));

/** Assunto da questão nas disciplinas do modelo comum; undefined nas outras e quando nada o diz. */
export const topicOfQuestion = (lid: string, questionId: string, labels: string[], panelTopic?: string | null): string | undefined => {
  const d = DISCIPLINAS.get(lid);
  if (!d) return undefined;
  const normalized = normalizePointName;
  if (!panelTopic && !d.lidas.has(questionId.slice(0, 8))) {
    for (const label of labels) {
      const exact = EXACT_TOPICS.get(lid)?.get(normalized(label));
      if (exact) return exact;
    }
  }
  return lugarDe(d, questionId, labels, panelTopic);
};

/** Pontos do assunto, na ordem da aula; undefined nas disciplinas que ainda usam o tema escrito em cada questão. */
export const pointsOf = (topicId: string): Subtema[] | undefined =>
  isArqTopic(topicId) ? ARQ_SUBTEMAS[topicId] : CONT_SUBTEMAS[topicId] ?? DONA.get(topicId)?.subtemas[topicId];

/** Ponto que a questão cobra; undefined quando nem a leitura nem o nome dizem. */
export const pointOfQuestion = (topicId: string, questionId: string, labels: string[]): Subtema | undefined => {
  const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const pontos = pointsOf(topicId);
  const explicit = pontos?.find((p) => labels.some((label) => normalize(label) === normalize(p.nome)));
  const d = DONA.get(topicId);
  if (d?.lidas.has(questionId.slice(0, 8))) return pontoDe(d, topicId, questionId, labels);
  if (explicit) return explicit;
  if (d) return pontoDe(d, topicId, questionId, labels);
  const label = labels[0] ?? "";
  return isArqTopic(topicId) ? arqSubtema(topicId, questionId, label) : contSubtema(topicId, questionId, label);
};

/** Ponto que uma parte da aula ensina, pelo título da parte. */
export const pointOfPart = (topicId: string, label: string): Subtema | undefined =>
  pointsOf(topicId)?.find((p) => p.partes.some((inicio) => label.startsWith(inicio)));
