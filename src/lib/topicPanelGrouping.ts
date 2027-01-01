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

/** Só assuntos com pontos cadastrados (ex.: Arquivologia) entram na rodada equilibrada abaixo; os
 * demais continuam com o comportamento de sempre (ordem da consulta), sem risco de regressão. */
export const hasStudyPoints = (topicId: string | undefined): boolean => !!topicId && !!pointsOf(topicId);

/** Intercala os itens pelo grupo que `topicOf` dá a cada um, preservando a ordem dentro de cada
 * grupo: uma rodada de N questões sai equilibrada entre as partes do assunto, conforme o que houver
 * disponível — uma parte com poucas questões não "rouba" espaço das outras, só contribui menos. */
export function interleaveByTopic<T>(items: T[], topicOf: (item: T) => string): T[] {
  const groups = new Map<string, T[]>();
  const order: string[] = [];
  for (const item of items) {
    const key = topicOf(item);
    let group = groups.get(key);
    if (!group) { group = []; groups.set(key, group); order.push(key); }
    group.push(item);
  }
  const out: T[] = [];
  let remaining = items.length;
  while (remaining > 0) {
    for (const key of order) {
      const group = groups.get(key)!;
      const next = group.shift();
      if (next !== undefined) { out.push(next); remaining--; }
    }
  }
  return out;
}
