import type { ArqTopic } from "./arquivologiaCobranca";

/** Aula do painel → temas da Videoteca que tratam dela (nomes de PCAC_EDITAL_VIDEOS.Arquivologia).
 * Descrição não tem videoaula própria conferida; a lista vazia faz a tela dizer isso.
 */
export const ARQ_VIDEO_TEMAS: Record<ArqTopic, string[]> = {
  arq_gest: ["Gestão documental: protocolo, classificação, avaliação e temporalidade", "Métodos de arquivamento"],
  arq_conc: ["Conceitos fundamentais: natureza, finalidade e funções dos arquivos", "Princípios arquivísticos", "Classificação dos documentos: natureza, espécie, gênero e suporte"],
  arq_ciclo: ["Ciclo de vida dos documentos (teoria das três idades)"],
  arq_pres: ["Preservação e conservação de documentos"],
  arq_dig: ["Documentos digitais, digitalização e SIGAD"],
  arq_info: ["Gestão da informação: acesso, sigilo e proteção de documentos"],
  arq_desc: [],
};
