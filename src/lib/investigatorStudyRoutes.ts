import { lessonSection } from "@/data/lessonDrawings";
import type { VisualCard } from "@/data/visualCards";

/** Entrada única do estudo PC-AC: todo link antigo abre a aula ou a disciplina no Painel do Investigador. */
export const INVESTIGATOR_LOCAL_IDS: Record<string, string> = {
  portugues: "port", "raciocinio-logico": "rl", informatica: "info", "realidade-acre": "acre",
  "nocoes-constitucional": "const", "nocoes-administrativo": "dadm", "nocoes-penal-processual": "penal",
  "legislacao-institucional-nocoes": "leginst", "contabilidade-analise-financeira": "contabilidade",
  estatistica: "estatistica", arquivologia: "arquivologia", "tecnologia-informacao-seguranca": "ti",
  "analise-dados": "analise", "nocoes-administracao": "adm",
};

export function investigatorStudyDestination(area: string | undefined, topic: string | undefined) {
  if (!area) return { d: undefined };
  const discipline = Object.keys(INVESTIGATOR_LOCAL_IDS).find(d => INVESTIGATOR_LOCAL_IDS[d] === area);
  return discipline ? { d: discipline, a: topic } : { d: undefined };
}

/** O leitor resolve a parte pelo título, sem fixar uma posição que pode mudar com a revisão da aula. */
export function visualStudyDestination(card: VisualCard) {
  const lesson = investigatorStudyDestination(card.area, card.topic);
  return lessonSection(card.id) ? { ...lesson, peca: card.id } : lesson;
}
