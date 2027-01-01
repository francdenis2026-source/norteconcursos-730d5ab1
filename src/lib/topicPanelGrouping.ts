import { questionTopic } from "@/lib/filterTaxonomy";
import type { Question } from "@/lib/questionFormat";
import { pointOfQuestion, pointsOf } from "@/lib/studyPoints";

/** Rótulo bruto da questão: o nome que o import deu a ela, sem nenhuma normalização. */
export const rawTopicLabel = (q: Question) => (q.testedTopic || q.subtopic || questionTopic(q) || "Geral").trim();

/** Agrupa pelo ponto de estudo já cadastrado (quando o assunto tem pontos), em vez do rótulo bruto da
 * questão: evita que nomes diferentes do mesmo ponto (ou o mesmo rótulo com variações de import) virem
 * grupos separados em "Assuntos desta rodada". Sem ponto cadastrado, cai no rótulo bruto de sempre. */
export function topicOfQuestionFactory(topicId: string | undefined) {
  if (!topicId || !pointsOf(topicId)) return rawTopicLabel;
  return (q: Question) => {
    const label = q.testedTopic || q.subtopic || "";
    const point = pointOfQuestion(topicId, q.id, label ? [label] : []);
    return point ? point.nome : rawTopicLabel(q);
  };
}
