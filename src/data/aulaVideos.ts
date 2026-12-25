/**
 * Aula do Painel do Investigador → temas da Videoteca que tratam dela: [matéria, tema],
 * com os nomes do catálogo. Só entra tema que é mesmo do conteúdo; lista vazia faz a tela
 * dizer que ainda não há vídeo dele, em vez de oferecer o de outro assunto.
 */
export type TemaVideo = readonly [materia: string, tema: string];
const de = (materia: string, ...temas: string[]): TemaVideo[] => temas.map((tema) => [materia, tema]);
const PORT = "Língua Portuguesa", RL = "Raciocínio Lógico", INFO = "Informática", ACRE = "Realidade do Acre";
const CONST = "Direito Constitucional", DADM = "Direito Administrativo", PENAL = "Direito Penal", CPP = "Direito Processual Penal";
const LEG = "Legislação Institucional", CONT = "Contabilidade", EST = "Estatística", ARQ = "Arquivologia";
const DADOS = "Análise de Dados e Informações", ADM = "Noções de Administração";
const FUNCOES = de(ADM, "Funções administrativas: planejamento, organização, direção e controle");
const NADA: TemaVideo[] = [];

export const AULA_VIDEOS: Record<string, Record<string, TemaVideo[]>> = {
  port: {
    port_conc: de(PORT, "Concordância verbal e nominal"),
    port_reg: de(PORT, "Crase", "Regência verbal e nominal"),
    port_pont: de(PORT, "Pontuação"),
    port_interp: de(PORT, "Interpretação e compreensão de texto", "Tipologia e gêneros textuais"),
    port_sem: de(PORT, "Ortografia e acentuação gráfica"),
    port_red: de(PORT, "Redação oficial"),
    port_sint: NADA,
    port_coesao: de(PORT, "Coesão e coerência textual"),
    port_coloc: de(PORT, "Colocação pronominal"),
    port_figuras: NADA,
    port_tempos: NADA,
  },
  rl: {
    rl_prop: de(RL, "Proposições e conectivos lógicos", "Negação de proposições"),
    rl_cond: de(RL, "Tabela-verdade e equivalências"),
    rl_conj: de(RL, "Conjuntos", "Argumentação e diagramas lógicos"),
    rl_comb: de(RL, "Análise combinatória", "Probabilidade"),
    rl_seq: NADA,
    rl_pct: de(RL, "Razão, proporção e regra de três", "Porcentagem"),
  },
  info: {
    info_win: de(INFO, "Sistemas operacionais (Windows e Linux)"),
    info_word: de(INFO, "Editores de texto e planilhas"),
    info_excel: de(INFO, "Editores de texto e planilhas"),
    info_net: de(INFO, "Navegadores e correio eletrônico", "Redes e internet"),
    info_seg: de(INFO, "Segurança da informação", "Malwares e ataques"),
  },
  acre: {
    acre_hist: de(ACRE, "Formação histórica e ciclos da borracha", "Revolução Acreana e anexação ao Brasil"),
    acre_geo: de(ACRE, "Geografia, limites, fronteiras e hidrografia"),
    acre_soc: de(ACRE, "Aspectos étnicos, culturais e populações tradicionais"),
    acre_eco: de(ACRE, "Aspectos sociais e econômicos"),
  },
  const: {
    const_dir: de(CONST, "Direitos e garantias individuais (art. 5º)", "Direitos sociais e nacionalidade"),
    const_seg: de(CONST, "Segurança pública (art. 144)"),
    const_adm: de(CONST, "Administração pública (arts. 37 a 41)"),
    const_pf: de(CONST, "Princípios fundamentais"),
    const_ac: de(ACRE, "Constituição do Estado do Acre"),
    const_dp: de(CONST, "Direitos políticos"),
    const_os: NADA,
  },
  dadm: {
    dadm_pod: de(DADM, "Poderes administrativos"),
    dadm_atos: de(DADM, "Atos administrativos"),
    dadm_imp: de(DADM, "Improbidade administrativa (Lei 8.429/1992)"),
    dadm_resp: de(DADM, "Responsabilidade civil do Estado"),
    dadm_princ: de(DADM, "Princípios da Administração Pública"),
    dadm_org: de(DADM, "Organização administrativa"),
    dadm_ag: de(DADM, "Agentes públicos e Lei 8.112/1990"),
  },
  penal: {
    penal_crime: de(PENAL, "Teoria do crime: fato típico", "Ilicitude e excludentes", "Princípios e aplicação da lei penal", "Culpabilidade"),
    penal_esp: de(PENAL, "Crimes contra a pessoa", "Crimes contra o patrimônio"),
    penal_func: de(PENAL, "Crimes contra a fé pública", "Crimes contra a administração pública"),
    penal_leis: de("Legislação Especial e Direitos Humanos", "Tortura (Lei 9.455/1997)", "Abuso de autoridade (Lei 13.869/2019)"),
    penal_ip: de(CPP, "Inquérito policial"),
    penal_prova: de(CPP, "Provas", "Identificação criminal"),
    penal_pris: de(CPP, "Prisões e medidas cautelares"),
  },
  leginst: {
    leginst_est: de(LEG, "Estatuto dos Servidores Públicos Civis do Acre (LC 39/1993)"),
    leginst_lon: de(LEG, "Lei Orgânica Nacional das Polícias Civis (Lei 14.735/2023)"),
    leginst_lc: de(LEG, "Lei Orgânica da Polícia Civil do Acre (LC 129/2004)"),
    leginst_pccr: NADA,
  },
  contabilidade: {
    cont_pericia: NADA,
    cont_mf: de(CONT, "Matemática financeira: juros, taxas e descontos"),
    cont_dem: de(CONT, "Balanço patrimonial", "DRE e demais demonstrações", "Regimes de caixa e competência"),
    cont_conc: de(CONT, "Patrimônio e equação fundamental", "Conceitos e finalidades"),
    cont_escrit: de(CONT, "Escrituração e partidas dobradas", "Atos e fatos contábeis"),
    cont_contas: de(CONT, "Contas e plano de contas", "Balancete de verificação"),
    cont_mov: de(CONT, "Análise de movimentações financeiras e lavagem de dinheiro"),
    cont_banco: NADA,
  },
  estatistica: {
    conceitos: de(EST, "Amostragem e inferência"),
    frequencias: de(EST, "Distribuição de frequências, tabelas e gráficos"),
    tendencia: de(EST, "Medidas de posição"),
    dispersao: de(EST, "Medidas de dispersão"),
    posicao: de(EST, "Medidas separatrizes: quartis, decis e percentis"),
    probabilidade: de(EST, "Probabilidade"),
    valor_esperado: de(EST, "Valor esperado"),
    binomial: de(EST, "Distribuição binomial"),
    poisson: de(EST, "Distribuição de Poisson"),
    correlacao: de(EST, "Correlação e regressão"),
    series: de(EST, "Séries temporais"),
    comb: de(RL, "Análise combinatória"),
  },
  arquivologia: {
    arq_gest: de(ARQ, "Gestão documental: protocolo, classificação, avaliação e temporalidade", "Métodos de arquivamento"),
    arq_conc: de(ARQ, "Conceitos fundamentais: natureza, finalidade e funções dos arquivos", "Princípios arquivísticos", "Classificação dos documentos: natureza, espécie, gênero e suporte"),
    arq_ciclo: de(ARQ, "Ciclo de vida dos documentos (teoria das três idades)"),
    arq_pres: de(ARQ, "Preservação e conservação de documentos"),
    arq_dig: de(ARQ, "Documentos digitais, digitalização e SIGAD"),
    arq_info: de(ARQ, "Gestão da informação: acesso, sigilo e proteção de documentos"),
    arq_desc: de(ARQ, "Descrição, avaliação e NOBRADE"),
  },
  ti: {
    ti_cripto: de(INFO, "Criptografia, hash e assinatura digital"),
    ti_leis: de("Legislação Penal Extravagante", "Crimes cibernéticos"),
    ti_ia: NADA,
    ti_seg: de(INFO, "Segurança da informação", "Malwares e ataques"),
    ti_redes: de(INFO, "Redes: modelo OSI e TCP/IP", "Redes e internet"),
    ti_meta: de(INFO, "Metadados de arquivos digitais"),
    ti_bd: de(INFO, "Banco de dados e SQL"),
    ti_plan: de(DADOS, "Organização e tratamento de dados em planilhas"),
    ti_org: de(INFO, "Computação em nuvem", "Backup e armazenamento"),
    ti_conc: de(INFO, "Hardware e software"),
    ti_so: de(INFO, "Sistemas operacionais (Windows e Linux)"),
  },
  analise: {
    ana_met: NADA,
    ana_vinc: de(DADOS, "Análise de vínculos e diagramas de relacionamento"),
    ana_tempo: de(DADOS, "Análise temporal e fusos horários"),
    ana_com: NADA,
    ana_cruz: de(DADOS, "Cruzamento e comparação de informações"),
    ana_org: de(DADOS, "Organização e tratamento de dados em planilhas"),
    ana_prod: de(DADOS, "Produção de informações analíticas"),
    ana_geo: de(DADOS, "Análise geográfica: coordenadas e escala"),
    ana_prot: NADA,
    ana_conc: NADA,
  },
  adm: {
    adm_funcoes: FUNCOES,
    adm_plan: FUNCOES,
    adm_org: FUNCOES,
    adm_dir: FUNCOES,
    adm_ctrl: FUNCOES,
    adm_qual: de(ADM, "Qualidade no atendimento ao público", "Gestão de processos"),
  },
};
