/** One public entry point for PC-AC; continuous reading remains an explicit alternate view. */
export const INVESTIGATOR_LOCAL_IDS: Record<string, string> = {
  portugues: "port", "raciocinio-logico": "rl", informatica: "info", "realidade-acre": "acre",
  "nocoes-constitucional": "const", "nocoes-administrativo": "dadm", "nocoes-penal-processual": "penal",
  "legislacao-institucional-nocoes": "leginst", "contabilidade-analise-financeira": "contabilidade",
  estatistica: "estatistica", arquivologia: "arquivologia", "tecnologia-informacao-seguranca": "ti",
  "analise-dados": "analise", "nocoes-administracao": "adm",
};

export function investigatorStudyDestination(area: string | undefined, topic: string | undefined, continuous: boolean) {
  if (!area) return { d: undefined };
  if (continuous) return null;
  const discipline = Object.keys(INVESTIGATOR_LOCAL_IDS).find(d => INVESTIGATOR_LOCAL_IDS[d] === area);
  return discipline ? { d: discipline, a: topic } : null;
}
