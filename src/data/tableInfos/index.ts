/**
 * Botão (i) nas tabelas da aula: o que é cada categoria e um exemplo.
 * Chaves: assunto → título da primeira coluna da tabela → texto exato da célula (ou do título da coluna).
 * A chave "Teste rápido" guarda as perguntas dessa seção: pergunta exata → explicação e exemplo.
 * Exemplos fictícios. O artigo de lei citado é o mesmo que a aula já traz.
 */
export type TableInfo = readonly [explanation: string, example: string];
export type TopicInfos = Record<string, Record<string, TableInfo>>;
export type TableInfos = Record<string, TopicInfos>;

/** Um arquivo por área: a aula só baixa o da própria área. */
export const AREAS = {
  arquivologia: () => import("./arquivologia"),
  juridicas: () => import("./juridicas"),
  portugues: () => import("./portugues"),
  informatica: () => import("./informatica"),
  gerais: () => import("./gerais"),
  exatas: () => import("./exatas"),
};

/** A área sai do começo do código do assunto; os de Estatística não têm prefixo e ficam em exatas. */
export function areaOf(topicId: string): keyof typeof AREAS {
  const prefix = /^([a-z]+)_/.exec(topicId)?.[1] ?? "";
  if (prefix === "arq") return "arquivologia";
  if (prefix === "port") return "portugues";
  if (["info", "ti"].includes(prefix)) return "informatica";
  if (["const", "dadm", "penal", "leginst"].includes(prefix)) return "juridicas";
  if (["ana", "adm", "acre"].includes(prefix)) return "gerais";
  return "exatas";
}

export async function loadTableInfos(topicId: string): Promise<TopicInfos | undefined> {
  return (await AREAS[areaOf(topicId)]()).INFOS[topicId];
}
