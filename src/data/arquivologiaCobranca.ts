/** Arquivologia: itens contados em provas reais de 2025 e 2026 em que a matéria é uma entre várias
 * (provas para arquivista ficaram de fora). Classificação item a item feita em 23/12/2026.
 * É contagem de prova aplicada, não previsão: quatro cadernos não permitem estimar incidência.
 */
export type ArqTopic = "arq_gest" | "arq_conc" | "arq_ciclo" | "arq_pres" | "arq_dig" | "arq_info" | "arq_desc";

export const ARQ_PROVAS: { prova: string; banca: string; data: string; fonte: string; itens: Partial<Record<ArqTopic, string[]>>; semClassificar?: string[] }[] = [
  {
    prova: "Polícia Federal, Escrivão", banca: "Cebraspe", data: "2025",
    fonte: "Caderno e gabarito oficiais, itens 111 a 120 (o 119 foi anulado)",
    itens: { arq_gest: ["111", "113", "116", "118", "120"], arq_conc: ["112", "114"], arq_desc: ["115"], arq_dig: ["117"] },
  },
  {
    prova: "Polícia Civil da Bahia, Escrivão", banca: "Instituto AOCP", data: "2026",
    // O caderno oficial não foi localizado: só os enunciados publicados por curso preparatório.
    fonte: "Enunciados das questões 91 a 100 publicados por curso preparatório, sem o caderno oficial",
    itens: { arq_gest: ["91", "92", "100"], arq_pres: ["93", "94", "96"], arq_conc: ["95", "98"], arq_dig: ["99"] },
    semClassificar: ["97"],
  },
  {
    prova: "UNILAB, Assistente em Administração", banca: "IDECAN", data: "2026",
    fonte: "Caderno tipo B, questões 46 a 54",
    itens: { arq_conc: ["47", "50", "54"], arq_gest: ["46", "49"], arq_ciclo: ["51", "53"], arq_info: ["48"], arq_desc: ["52"] },
  },
  {
    prova: "Tribunal Regional Federal da 6ª Região", banca: "Cebraspe", data: "2025",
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

const FOCO: Record<ArqTopic, string> = {
  arq_gest: "Cobraram as fases da gestão, a tramitação, o papel da comissão de avaliação e a destinação.",
  arq_conc: "Cobraram proveniência, pertinência, tipologia documental e características do documento de arquivo.",
  arq_ciclo: "Cobraram a passagem entre as idades, o recolhimento e a custódia definitiva.",
  arq_pres: "Cobraram agentes de deterioração, cuidados de guarda e microfilmagem.",
  arq_dig: "Cobraram o papel do SIGAD e o suporte dos documentos digitais.",
  arq_info: "Apareceu o conceito de gestão da informação. O edital ainda pede controle de acesso e sigilo.",
  arq_desc: "Cobraram a NOBRADE e a relação entre arranjo e descrição. É apoio ao item 6.2: o edital não cita a NOBRADE.",
};
export function arqMotivo(id: ArqTopic): string {
  const { itens, provas } = ARQ_COBRANCA[id];
  return `${itens} de ${ARQ_TOTAL_ITENS} itens contados, em ${provas} de ${ARQ_PROVAS.length} provas de 2025 e 2026 (PF, PC-BA, UNILAB pela IDECAN e TRF-6). ${FOCO[id]} É contagem dessas provas, não previsão.`;
}
export const isArqTopic = (id: string): id is ArqTopic => (ids as string[]).includes(id);
