import { ARQ_SUBTEMAS, arqSubtema, type Subtema } from "@/data/arqSubtemas";
import { isArqTopic } from "@/data/arquivologiaCobranca";
import { CONT_SUBTEMAS, contSubtema } from "@/data/contSubtemas";

/** Pontos do assunto, na ordem da aula; undefined nas disciplinas que ainda usam o tema escrito em cada questão. */
export const pointsOf = (topicId: string): Subtema[] | undefined => (isArqTopic(topicId) ? ARQ_SUBTEMAS[topicId] : CONT_SUBTEMAS[topicId]);

/** Ponto que a questão cobra; undefined quando nem a leitura nem o nome dizem. */
export const pointOfQuestion = (topicId: string, questionId: string, label: string): Subtema | undefined =>
  isArqTopic(topicId) ? arqSubtema(topicId, questionId, label) : contSubtema(topicId, questionId, label);

/** Ponto que uma parte da aula ensina, pelo título da parte. */
export const pointOfPart = (topicId: string, label: string): Subtema | undefined =>
  pointsOf(topicId)?.find((p) => p.partes.some((inicio) => label.startsWith(inicio)));
