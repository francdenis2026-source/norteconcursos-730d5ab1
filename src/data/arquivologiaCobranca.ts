/** Arquivologia: itens contados em provas reais de 2025 e 2026 em que a matéria é uma entre várias
 * (provas para arquivista ficaram de fora). Classificação item a item feita em 23/12/2026.
 * É contagem de prova aplicada, não previsão: quatro cadernos não permitem estimar incidência.
 */
export type ArqTopic = "arq_gest" | "arq_conc" | "arq_ciclo" | "arq_pres" | "arq_dig" | "arq_info" | "arq_desc";

export const ARQ_PROVAS: { prova: string; sigla: string; banca: string; data: string; fonte: string; itens: Partial<Record<ArqTopic, string[]>>; semClassificar?: string[] }[] = [
  {
    prova: "Polícia Federal, Escrivão", sigla: "PF", banca: "Cebraspe", data: "2025",
    fonte: "Caderno e gabarito oficiais, itens 111 a 120 (o 119 foi anulado)",
    itens: { arq_gest: ["111", "113", "116", "118", "120"], arq_conc: ["112", "114"], arq_desc: ["115"], arq_dig: ["117"] },
  },
  {
    prova: "Polícia Civil da Bahia, Escrivão", sigla: "PC-BA", banca: "Instituto AOCP", data: "2026",
    // O caderno oficial não foi localizado: só os enunciados publicados por curso preparatório.
    fonte: "Enunciados das questões 91 a 100 publicados por curso preparatório, sem o caderno oficial",
    itens: { arq_gest: ["91", "92", "100"], arq_pres: ["93", "94", "96"], arq_conc: ["95", "98"], arq_dig: ["99"] },
    semClassificar: ["97"],
  },
  {
    prova: "UNILAB, Assistente em Administração", sigla: "UNILAB", banca: "IDECAN", data: "2026",
    fonte: "Caderno tipo B, questões 46 a 54",
    itens: { arq_conc: ["47", "50", "54"], arq_gest: ["46", "49"], arq_ciclo: ["51", "53"], arq_info: ["48"], arq_desc: ["52"] },
  },
  {
    prova: "Tribunal Regional Federal da 6ª Região", sigla: "TRF-6", banca: "Cebraspe", data: "2025",
    fonte: "Caderno do edital de 2024, itens 111 a 120",
    itens: { arq_gest: ["117", "118", "119", "120"], arq_ciclo: ["111", "113", "114"], arq_conc: ["112", "115"], arq_pres: ["116"] },
  },
];

const ids: ArqTopic[] = ["arq_gest", "arq_conc", "arq_ciclo", "arq_pres", "arq_dig", "arq_info", "arq_desc"];
export const ARQ_TOTAL_ITENS = ARQ_PROVAS.reduce((n, p) => n + Object.values(p.itens).reduce((m, l) => m + l.length, 0), 0);

export const ARQ_COBRANCA = Object.fromEntries(ids.map((id) => [id, {
  itens: ARQ_PROVAS.reduce((n, p) => n + (p.itens[id]?.length ?? 0), 0),
  provas: ARQ_PROVAS.filter((p) => p.itens[id]?.length).length,
}])) as Record<ArqTopic, { itens: number; provas: number }>;

/** Ordem de estudo: a da contagem. Descrição fica por último porque o edital não a nomeia. */
export const ARQ_ORDEM: ArqTopic[] = [...ids].sort((a, b) =>
  Number(a === "arq_desc") - Number(b === "arq_desc") || ARQ_COBRANCA[b].itens - ARQ_COBRANCA[a].itens);

export const ARQ_PRIORIDADE: Record<ArqTopic, "maxima" | "alta" | "media" | "baixa"> = {
  arq_gest: "maxima", arq_conc: "alta", arq_ciclo: "alta", arq_pres: "media", arq_dig: "media", arq_info: "baixa", arq_desc: "baixa",
};
export const ARQ_ROTULO = { maxima: "Prioridade máxima", alta: "Prioridade alta", media: "Prioridade média", baixa: "Prioridade menor" } as const;

/** O que as provas acima cobraram em cada assunto: [ponto, começo do título da parte da aula que o explica]. */
export const ARQ_FOCO: Record<ArqTopic, [ponto: string, parte: string][]> = {
  arq_gest: [["Fases da gestão e tramitação", "1 Produção"], ["Comissão de avaliação e destinação", "5 Avaliação"]],
  arq_conc: [["Proveniência, pertinência e características do documento", "Princípios"], ["Tipologia documental", "Classificação:"]],
  arq_ciclo: [["Passagem entre as idades", "Três idades"], ["Recolhimento e custódia definitiva", "Transferência"]],
  arq_pres: [["Agentes de deterioração", "Agentes"], ["Cuidados de guarda", "Acondicionamento"], ["Microfilmagem", "Reprodução"]],
  arq_dig: [["Papel do SIGAD", "3 Sistemas"], ["Suporte dos documentos digitais", "1 Conceitos"]],
  arq_info: [["Conceito de gestão da informação", "1 Organização"]],
  arq_desc: [["NOBRADE", "NOBRADE"], ["Relação entre arranjo e descrição", "Arranjo"]],
};
/** Provas em que o assunto apareceu, para o aluno saber de onde vem a lista. */
export const arqFonte = (id: ArqTopic) => ARQ_PROVAS.filter((p) => p.itens[id]?.length).map((p) => `${p.sigla}\u00a0${p.data}`).join(" · ");
export function arqMotivo(id: ArqTopic): string {
  const pontos = ARQ_FOCO[id].map(([p]) => (/^[A-Z]{2}/.test(p) ? p : p[0]!.toLowerCase() + p.slice(1)));
  return `Já caiu em prova: ${pontos.join("; ")}.`;
}
export const isArqTopic = (id: string): id is ArqTopic => (ids as string[]).includes(id);

/** Questões reais por assunto do edital em 12 provas de 2009 a 2026: [todas as bancas, só IDECAN].
 * Conferido em 28/12/2026 no banco de questões e nos cadernos de ARQ_PROVAS. Ficam de fora as provas para
 * arquivista e as questões autorais. O total inclui 3 de descrição, que o edital não cita pelo nome. */
export const ARQ_HISTORICO: Record<Exclude<ArqTopic, "arq_desc">, [todas: number, idecan: number]> = {
  arq_gest: [34, 4], arq_conc: [30, 7], arq_ciclo: [14, 2], arq_pres: [11, 3], arq_dig: [10, 1], arq_info: [2, 1],
};
export const ARQ_HISTORICO_TOTAL = { questoes: 104, provas: 12, idecan: 19 } as const;
