/** Assuntos que se completam, com o motivo da ligação. Onde não há ligação escrita, vale a ordem de estudo. */
const LINKS: Record<string, [string, string][]> = {
  arq_gest: [["arq_ciclo", "A tabela de temporalidade decide quando o documento muda de fase"], ["arq_conc", "Classificar exige reconhecer a origem do documento"], ["arq_dig", "O SIGAD aplica a gestão documental no computador"]],
  arq_conc: [["arq_gest", "Os princípios viram rotina: protocolo, classificação e guarda"], ["arq_info", "Ostensivo ou sigiloso: aqui estão os graus e os prazos"], ["arq_desc", "Fundo e série reaparecem nos níveis de descrição"]],
  arq_ciclo: [["arq_gest", "Quem define prazo e destino é a avaliação"], ["arq_pres", "O que é permanente precisa durar"], ["arq_desc", "No permanente, o documento é descrito para ser achado"]],
  arq_pres: [["arq_ciclo", "A fase mostra o que será guardado para sempre"], ["arq_dig", "Arquivo digital também envelhece: migração e formatos"], ["arq_gest", "A avaliação vem antes de gastar com conservação"]],
  arq_dig: [["arq_gest", "O sistema segue o plano e a tabela estudados aqui"], ["arq_info", "Perfis de acesso e registro de quem consultou"], ["arq_pres", "Digitalizar poupa o original, mas não o substitui"]],
  arq_info: [["arq_desc", "Guia, inventário, catálogo e índice: como achar"], ["arq_conc", "A natureza do assunto define se há sigilo"], ["arq_dig", "Autenticidade e integridade também estão na LAI"]],
  arq_desc: [["arq_info", "Descrever serve para recuperar a informação"], ["arq_conc", "Fundo, série e item nascem dos princípios"], ["arq_ciclo", "A descrição é mais usada na fase permanente"]],
};
export type RelatedTopic = { id: string; why: string };

export function relatedTopics(id: string, order: string[]): RelatedTopic[] {
  const written = (LINKS[id] ?? []).filter(([to]) => order.includes(to)).map(([to, why]) => ({ id: to, why }));
  if (written.length) return written;
  const at = order.indexOf(id);
  return [{ id: order[at - 1], why: "Vem antes na ordem de estudo" }, { id: order[at + 1], why: "Continue por este depois" }].filter((r): r is RelatedTopic => at >= 0 && !!r.id);
}
