import { canonicalSubject } from "./subjects";

/**
 * Atalhos de apoio de uma aula: cada categoria abre a própria área já na disciplina
 * (e no conteúdo, quando a área separa por conteúdo), nunca a página geral.
 * `area` é o código da disciplina no Estudo PC-AC, igual ao do Estudo visual.
 */
const AREA: Record<string, { nome: string; materias: string[]; videos: string }> = {
  port: { nome: "Língua Portuguesa", materias: ["Língua Portuguesa"], videos: "Língua Portuguesa" },
  rl: { nome: "Raciocínio Lógico", materias: ["Raciocínio Lógico"], videos: "Raciocínio Lógico" },
  info: { nome: "Informática", materias: ["Informática"], videos: "Informática" },
  acre: { nome: "Realidade do Acre", materias: ["Realidade do Acre"], videos: "Realidade do Acre" },
  const: { nome: "Direito Constitucional", materias: ["Direito Constitucional"], videos: "Direito Constitucional" },
  dadm: { nome: "Direito Administrativo", materias: ["Direito Administrativo"], videos: "Direito Administrativo" },
  penal: { nome: "Direito Penal e Processual Penal", materias: ["Direito Penal", "Direito Processual Penal"], videos: "Direito Penal" },
  leginst: { nome: "Legislação Institucional", materias: ["Legislação Institucional"], videos: "Legislação Institucional" },
  contabilidade: { nome: "Contabilidade", materias: ["Contabilidade Geral e Análise Financeira", "Contabilidade Geral"], videos: "Contabilidade" },
  estatistica: { nome: "Estatística", materias: ["Estatística"], videos: "Estatística" },
  arquivologia: { nome: "Arquivologia", materias: ["Arquivologia"], videos: "Arquivologia" },
  ti: { nome: "Tecnologia da Informação", materias: ["Tecnologia da Informação e Segurança da Informação"], videos: "Informática" },
  analise: { nome: "Análise de Dados", materias: ["Análise de Dados e Informações"], videos: "Análise de Dados e Informações" },
  adm: { nome: "Administração", materias: ["Noções de Administração"], videos: "Noções de Administração" },
};
const PROCESSO_PENAL = new Set(["penal_ip", "penal_prova", "penal_pris"]);

export const supportArea = (area: string | undefined) => (area ? AREA[area] : undefined);

/** Matérias do banco que pertencem à aula; em Penal, o conteúdo separa Direito Penal de Processo Penal. */
export function supportSubjects(area: string | undefined, topic?: string): string[] {
  const list = (supportArea(area)?.materias ?? []).map((name) => canonicalSubject(name));
  if (area !== "penal" || !topic?.startsWith("penal_")) return list;
  return [list[PROCESSO_PENAL.has(topic) ? 1 : 0]!];
}
export const isSupportSubject = (area: string | undefined, discipline: string | null | undefined, topic?: string) =>
  !!discipline && supportSubjects(area, topic).includes(canonicalSubject(discipline));

/** Estudo visual na disciplina e, quando houver peças dele, no conteúdo. */
export const visualSearch = (area: string | undefined, topic?: string) =>
  supportArea(area) ? { area, ...(topic && !topic.startsWith("+") && !topic.startsWith("_") ? { assunto: topic } : {}) } : {};
/** Caderno de erros só com a matéria da aula. */
export const errorsSearch = (area: string | undefined, topic?: string) => {
  const subject = supportSubjects(area, topic)[0];
  return subject ? { subject } : {};
};
/** Videoteca na matéria e, quando houver, no tema. */
export const videosSearch = (area: string | undefined, theme?: readonly [string, string]) => ({
  tab: "assuntos",
  ...(theme ? { subject: theme[0], topic: theme[1] } : supportArea(area) ? { subject: supportArea(area)!.videos } : {}),
});
