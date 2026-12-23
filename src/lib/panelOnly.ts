import type { ArqTopic } from "@/data/arquivologiaCobranca";
import { subjectGuideFor } from "./materialAreas";

/**
 * Disciplinas com uma única fonte de teoria: as aulas do Painel do Investigador.
 * Materiais antigos da mesma disciplina não são listados e os links salvos caem na aula equivalente.
 * Nada é apagado do banco.
 */
export type PanelLesson = { d: "arquivologia"; a?: ArqTopic };

const fold = (v: string) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
/** Do mais específico ao mais geral: vale a primeira regra que combinar. */
const RULES: [RegExp, ArqTopic][] = [
  [/nobrade|descricao|instrumentos? de pesquisa/, "arq_desc"],
  [/especie|genero|suporte|tipologia|principio|proveniencia/, "arq_conc"],
  [/preserva|conserva|microfilm|acondiciona/, "arq_pres"],
  [/digita|sigad|e-arq|metadado|autenticidade/, "arq_dig"],
  [/acesso|sigil|lgpd|privacidade|compartilha|gestao da informacao/, "arq_info"],
  [/idades|ciclo|corrente|intermediari|permanente/, "arq_ciclo"],
  [/protocolo|classifica|ordena|avalia|temporalidade|gestao|metodo|arquivamento|tramita/, "arq_gest"],
  [/conceito|arquivo|natureza|funcoes/, "arq_conc"],
];

/** Aula do painel que substitui o material; null quando a disciplina tem material próprio na Biblioteca. */
export function panelOnlyLink(discipline: string | null | undefined, title = ""): PanelLesson | null {
  if (subjectGuideFor(discipline)?.id !== "arquivologia") return null;
  const text = fold(title);
  const topic = RULES.find(([rule]) => rule.test(text))?.[1];
  return topic ? { d: "arquivologia", a: topic } : { d: "arquivologia" };
}
export const isPanelOnly = (discipline: string | null | undefined) => panelOnlyLink(discipline) !== null;
