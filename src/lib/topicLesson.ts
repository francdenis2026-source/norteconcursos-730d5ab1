/**
 * Assunto da Sala de estudo → aula do Painel do Investigador.
 * Só entram assuntos que a aula cobre de fato; os outros continuam com o aviso de que não há material.
 * O mapa é escrito à mão e fica fora de `panelLink.ts`, que carrega o conteúdo inteiro das aulas.
 */
const DISCIPLINE_OF: Record<string, string> = {
  port: "portugues", rl: "raciocinio-logico", info: "informatica", const: "nocoes-constitucional", dadm: "nocoes-administrativo",
  penal: "nocoes-penal-processual", cont: "contabilidade-analise-financeira", ti: "tecnologia-informacao-seguranca",
};

export const TOPIC_LESSONS: Record<string, string> = {
  // Português
  "Interpretação e compreensão de texto": "port_interp",
  "Tipologia e gêneros textuais": "port_interp",
  "Ortografia e acentuação gráfica": "port_sem",
  "Significação das palavras": "port_sem",
  "Concordância verbal e nominal": "port_conc",
  "Regência verbal e nominal": "port_reg",
  "Crase": "port_reg",
  "Pontuação": "port_pont",
  "Coesão e coerência textual": "port_coesao",
  "Colocação pronominal": "port_coloc",
  "Redação oficial": "port_red",
  "Manual de Redação da Presidência da República": "port_red",
  "Sintaxe: termos da oração e orações": "port_sint",
  // Raciocínio lógico e matemática
  "Proposições e conectivos lógicos": "rl_prop",
  "Negação de proposições": "rl_prop",
  "Tabela-verdade e equivalências": "rl_cond",
  "Argumentação e diagramas lógicos": "rl_conj",
  "Conjuntos": "rl_conj",
  "Razão, proporção e regra de três": "rl_pct",
  "Porcentagem": "rl_pct",
  "Sequências e padrões": "rl_seq",
  "Análise combinatória": "rl_comb",
  "Juros": "cont_mf",
  "Juros simples e compostos": "cont_mf",
  "Descontos": "cont_mf",
  // Constitucional
  "Princípios fundamentais": "const_pf",
  "Direitos e garantias individuais (art. 5º)": "const_dir",
  "Remédios constitucionais": "const_dir",
  "Direitos políticos": "const_dp",
  "Segurança pública (art. 144)": "const_seg",
  // Administrativo
  "Princípios da Administração Pública": "dadm_princ",
  "Poderes administrativos": "dadm_pod",
  "Atos administrativos": "dadm_atos",
  "Organização administrativa": "dadm_org",
  "Agentes públicos e Lei 8.112/1990": "dadm_ag",
  "Responsabilidade civil do Estado": "dadm_resp",
  // Penal e processo penal
  "Princípios e aplicação da lei penal": "penal_crime",
  "Teoria do crime: fato típico": "penal_crime",
  "Ilicitude e excludentes": "penal_crime",
  "Culpabilidade": "penal_crime",
  "Tentativa, desistência voluntária e arrependimento eficaz": "penal_crime",
  "Dolo, culpa e erro": "penal_crime",
  "Crimes contra a pessoa": "penal_esp",
  "Crimes contra o patrimônio": "penal_esp",
  "Crimes contra a dignidade sexual": "penal_esp",
  "Crimes contra a administração pública": "penal_func",
  "Crimes contra a fé pública": "penal_func",
  "Peculato": "penal_func",
  "Abuso de autoridade (Lei 13.869/2019)": "penal_leis",
  "Inquérito policial": "penal_ip",
  "Provas": "penal_prova",
  "Identificação criminal": "penal_prova",
  "Exame de corpo de delito": "penal_prova",
  "Cadeia de custódia": "penal_prova",
  "Prisões e medidas cautelares": "penal_pris",
  "Prisão em flagrante": "penal_pris",
  "Prisão temporária": "penal_pris",
  "Fiança e liberdade provisória": "penal_pris",
  // Informática e tecnologia
  "Hardware e software": "ti_conc",
  "Sistemas operacionais (Windows e Linux)": "ti_so",
  "Redes e internet": "info_net",
  "Navegadores e correio eletrônico": "info_net",
  "Computação em nuvem": "info_net",
  "Segurança da informação": "info_seg",
  "Malwares e ataques": "info_seg",
  "Backup e armazenamento": "ti_seg",
  "Editores de texto e planilhas": "info_word",
  "Crimes cibernéticos e segurança cibernética": "ti_leis",
  "Redes: modelo OSI e TCP/IP": "ti_redes",
  "Banco de dados e SQL": "ti_bd",
  "Criptografia, hash e assinatura digital": "ti_cripto",
  // Contabilidade
  "Conceitos e finalidades": "cont_conc",
  "Patrimônio e equação fundamental": "cont_conc",
  "Atos e fatos contábeis": "cont_conc",
  "Contas e plano de contas": "cont_contas",
  "Escrituração e partidas dobradas": "cont_escrit",
  "Balancete de verificação": "cont_escrit",
  "Regimes de caixa e competência": "cont_dem",
  "Balanço patrimonial": "cont_dem",
  "DRE e demais demonstrações": "cont_dem",
  // Estatística: as aulas não têm prefixo
  "Medidas de posição": "posicao",
  "Medidas de dispersão": "dispersao",
  "Distribuição de frequências": "frequencias",
  "Probabilidade": "probabilidade",
  "Detecção de outliers": "posicao",
  "Distribuição binomial": "binomial",
  "Correlação e regressão": "correlacao",
  "Correlação de Pearson e regressão linear": "correlacao",
};

export type LessonLink = { d: string; a: string };
export function lessonForTopic(topic: string): LessonLink | null {
  const a = Object.hasOwn(TOPIC_LESSONS, topic) ? TOPIC_LESSONS[topic] : undefined;
  if (!a) return null;
  const prefix = /^([a-z]+)_/.exec(a)?.[1];
  return { d: prefix ? DISCIPLINE_OF[prefix]! : "estatistica", a };
}
