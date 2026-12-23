import type { ArqTopic } from "@/data/arquivologiaCobranca";

const fold = (v: string) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/^\s*(?:\d+\s*·\s*)?(?:arquivologia:\s*)?/, "");
/** Do mais específico ao mais geral: vale a primeira regra que combinar. */
const RULES: [RegExp, ArqTopic][] = [
  // Rótulo antigo que junta três assuntos: fica onde está até a questão receber o próprio.
  [/^descricao, classificacao e avaliacao|nobrade|descricao arquivistica|instrumentos? de pesquisa/, "arq_desc"],
  [/preservacao digital|digitalizacao/, "arq_dig"],
  [/preserva|conserva|restaura|acondiciona|higieniza|degrada|microfilm/, "arq_pres"],
  [/digita|sigad|informatizad|e-arq|metadado|autenticidade/, "arq_dig"],
  [/protocolo|temporalidade|destinacao/, "arq_gest"],
  [/\bidades?\b|\bciclo|corrente|intermediari|valor(?:es)? (?:primario|secundario)|recolhimento|transferencia/, "arq_ciclo"],
  [/avalia/, "arq_gest"],
  [/guarda permanente/, "arq_ciclo"],
  [/acesso|sigil|privacidade|seguranca da informacao|gestao da informacao/, "arq_info"],
  [/especie|genero|suporte|tipologia|principio|proveniencia|organicidade|acervo|tradicoes|funcoes arquivisticas de|8\.159|conceitos fundamentais|documento arquivistico/, "arq_conc"],
  [/classifica|gestao|metodo|arquivamento|tramita|\bsiga\b/, "arq_gest"],
];

/** Aula que ensina o que a questão cobra, pelo nome do tema; null quando o nome não diz. */
export const arqQuestionTopic = (label: string): ArqTopic | null => RULES.find(([rule]) => rule.test(fold(label)))?.[1] ?? null;
