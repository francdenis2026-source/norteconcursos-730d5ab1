/** Cronograma do Edital nº 001/2026 SEAD/PCAC (IDECAN), conforme a retificação publicada em 11/12/2026
 * (fonte: ac24horas, com base em comunicado da SEAD e da PCAC). Confira sempre no site da banca. */
export interface PcacMarco {
  id: string;
  label: string;
  /** Data (ou início) em ISO. */
  from: string;
  /** Data final, quando for um período. */
  to?: string;
  note?: string;
  /** Data anterior ao edital retificado, quando mudou. */
  was?: string;
}

export const PCAC_CRONOGRAMA_RETIFICADO_EM = "2026-12-11";
export const PCAC_CRONOGRAMA_FONTE = "https://www.idecan.org.br";

export const PCAC_MARCOS: PcacMarco[] = [
  { id: "insc", label: "Inscrições", from: "2026-11-11", to: "2027-01-14", was: "até 14/12/2026", note: "Prorrogadas em um mês." },
  { id: "iso", label: "Pedido de isenção da taxa (reabertura)", from: "2026-12-15", to: "2026-12-16" },
  { id: "iso-prel", label: "Resultado preliminar da isenção", from: "2026-12-29" },
  { id: "pcd", label: "Prazo final da documentação de candidatos com deficiência", from: "2027-01-14", note: "Atendimento especializado." },
  { id: "iso-def", label: "Resultado definitivo da isenção", from: "2027-01-13" },
  { id: "locais", label: "Divulgação dos locais de prova", from: "2027-02-19" },
  { id: "prova", label: "Provas objetiva e discursiva", from: "2027-02-28", was: "24/01/2027" },
  { id: "gab", label: "Gabarito preliminar da objetiva", from: "2027-03-01" },
  { id: "res-obj", label: "Resultado definitivo da objetiva", from: "2027-03-30" },
  { id: "res-disc", label: "Resultado definitivo da discursiva", from: "2027-04-27" },
];

export function fmtMarco(m: PcacMarco): string {
  const f = (s: string) => s.split("-").reverse().join("/");
  return m.to ? `${f(m.from)} a ${f(m.to)}` : f(m.from);
}
