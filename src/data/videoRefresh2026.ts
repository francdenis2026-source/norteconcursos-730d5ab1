import type { TopicVideo } from "@/data/topicVideos";

/** Videoaulas recentes (2025–2026) conferidas no YouTube em 19/12/2026: título e canal pelo
 * oEmbed (HTTP 200 = disponível e incorporável), ano verificado na página/busca do vídeo.
 * Entram como vídeos gerais da disciplina ("*"), sem duplicar IDs já existentes nas listas. */
export const VIDEO_REFRESH_2026: Record<string, Record<string, TopicVideo[]>> = {
  "Língua Portuguesa": {
    "*": [
      { id: "GsqyMIBi3qo", title: "LIVE #348 - QUESTÕES QUE PEGAM ATÉ OS BONS - Resolução de questões da IDECAN", channel: "Professora Grasiela Cabral" },
      { id: "1kPiasRxMWk", title: "Português para Concursos | Tipos e Gêneros Textuais | FGV, Idecan, Cebraspe | SuperAula #64", channel: "Português com Letícia" },
    ],
  },
  "Raciocínio Lógico": {
    "*": [
      { id: "cxjKppT4qw8", title: "Concurso PCAC: Questões da Banca IDECAN Escolhidas a Dedo (Raciocínio Lógico)", channel: "Exatas pra Gabaritar" },
      { id: "D5opdgcsQyw", title: "Concurso PC PE | Passo a Passo para Gabaritar Raciocínio Lógico", channel: "Gran Cursos Online" },
    ],
  },
  "Informática": {
    "*": [
      { id: "jyGzyZPW1X0", title: "Operação pós-edital PCAC: Informática | Ricardo Beck", channel: "DSO Concursos" },
      { id: "dbUotenL9Pk", title: "QUESTÕES DE INFORMÁTICA – BANCA IDECAN", channel: "Meu Preparatório" },
    ],
  },
  "Estatística": {
    "*": [
      { id: "Qv_x7k2in0k", title: "Estatística na Mira | Teoria em Exercícios com Josimar Padilha", channel: "Gran Cursos Online" },
      { id: "K7NMbmRbW7M", title: "PC AC - Estatística 4#", channel: "Thiago Oliveira" },
    ],
  },
  "Contabilidade": {
    "Contas e plano de contas": [
      { id: "vT9tLOl1U78", title: "Contas contábeis, parte 1 (Prof. Gilmar Possati)", channel: "Contabilizando" },
      { id: "UmuRQSz4NDM", title: "Classificação de contas: todas as contas do balanço", channel: "Contabilidade Facilitada" },
    ],
    "*": [
      { id: "PZC0yNP8zZ4", title: "PRESENCIAL EM CASA - EDITAL ABERTO PC SC - CONTABILIDADE ADAM FELIPE", channel: "AlfaCon" },
      { id: "BMI_VEPB-Dw", title: "Contabilidade PC-PE 2026: Edital, Prova e Conceitos Fundamentais | Prof. Gabriel Roldão", channel: "AlfaCon" },
    ],
  },
  "Arquivologia": {
    "Conceitos fundamentais: natureza, finalidade e funções dos arquivos": [
      { id: "0aZhWhBpFpc", title: "Aulão de Arquivologia para concursos", channel: "Carranza Cursos" },
    ],
    "Princípios arquivísticos": [
      { id: "q0Jb4ceTOKk", title: "PC-AC 2026: princípios da Arquivologia, questões comentadas da IDECAN", channel: "Concurso na Mira - Carreiras Policiais" },
    ],
    "*": [
      { id: "8L0DuDpQvIk", title: "PC-AC 2026: questões de Arquivologia da IDECAN, parte 1", channel: "Concurso na Mira - Carreiras Policiais" },
      { id: "6ygKn8toSL4", title: "PC-AC 2026: questões de Arquivologia da IDECAN, parte 2", channel: "Concurso na Mira - Carreiras Policiais" },
      { id: "1oeQiQ2Lrag", title: "PC-AC 2026: mais questões de Arquivologia da IDECAN", channel: "Concurso na Mira - Carreiras Policiais" },
      { id: "B5boEvIImEQ", title: "PC-AC 2026: gabaritando Arquivologia, banca IDECAN", channel: "Concurso na Mira - Carreiras Policiais" },
      { id: "IcTkNm2p3LM", title: "Arquivologia | PF e PRF Administrativo - Classificação dos Documentos - Gênero", channel: "Professora Katia Quadros" },
    ],
  },
  "Direito Constitucional": {
    "*": [
      { id: "1ZMIAVX-abI", title: "Curso Completo de Direito Constitucional - Direto ao Ponto - Prof. Adriane Fauth", channel: "Estratégia Concursos" },
      { id: "yhuGoVVDRjw", title: "OPERAÇÃO PCSC - IDECAN na prática - Direito Constitucional em questões - Professor Franco", channel: "JUS POLIS" },
    ],
  },
  "Direito Administrativo": {
    "*": [
      { id: "TtqkJapj20U", title: "Concurso PC SC Agente e Escrivão | Tiro Final em Direito Administrativo com Ricardo Blanco", channel: "Gran Cursos Online" },
      { id: "z7e5sLoJ-zE", title: "Curso Completo de Direito Administrativo - Prof. Herbert Almeida", channel: "Estratégia Concursos" },
    ],
  },
  "Direito Penal": {
    "*": [
      { id: "StK8_lX3dfA", title: "QUESTÕES DE DIREITO PENAL - CONHECIMENTOS ESPECIFICO - BANCA IDECAN PM E CIVIL DO ACRE", channel: "Concurso na Mira - Carreiras Policiais" },
      { id: "Wn11tsMm4_Y", title: "Intensivo de Questões IDECAN | Direito Penal – Parte 01 | Método RAIZ", channel: "Edinael Santos · Método Raiz" },
    ],
  },
  "Direito Processual Penal": {
    "*": [
      { id: "sVF4VyJwK6I", title: "QUESTÕES DE DIREITO PENAL E PROCESSUAL PENAL BANCA IDECAN SIMULADO PÓS EDITAL POLICIA CIVIL DO ACRE", channel: "Concurso na Mira - Carreiras Policiais" },
    ],
  },
  "Legislação Especial e Direitos Humanos": {
    "*": [
      { id: "U_n7qRkJo74", title: "Legislação Penal Especial: as 5 leis que mais REPROVAM em Concursos Policiais", channel: "Gran Cursos Online" },
      { id: "wOPOfMrdWIU", title: "Legislação Penal Especial: Vai cair na sua prova em 2026 - Nunca mais seja demitido", channel: "Estratégia Concursos" },
    ],
  },
  "Realidade do Acre": {
    "*": [
      { id: "1BGH_SfIuRI", title: "PC AC | Realidade Ética, Social, Geografia, Cultural, Política e Econômica do Acre com Thiago Araújo", channel: "Gran Cursos Online" },
      { id: "6pMDXirvxNI", title: "Operação pós-edital PCAC: Geografia| Davi Costa", channel: "DSO Concursos" },
    ],
  },
  "Análise de Dados e Informações": {
    "*": [
      { id: "hUroQwxV2zQ", title: "Hora da Verdade PC AP: Noções de Estatística e Análise de Dados - Prof. Jhoni Zini", channel: "Estratégia Concursos" },
      { id: "L9xDV6E7U28", title: "TI Para Concursos | Introdução a Análise de Dados", channel: "Prof. Ramon Souza" },
    ],
  },
  "Noções de Administração": {
    "*": [
      { id: "ntR4UNDv0d0", title: "Administração Geral para Concursos: Resumo em UMA AULA", channel: "Estratégia Concursos" },
      { id: "OFiElh3s3Uc", title: "Hora da Verdade IBGE: Noções de Administração/Situações Gerenciais - Prof. Douglas Schneider", channel: "Estratégia Concursos" },
    ],
  },
  "Legislação Institucional": {
    "*": [
      { id: "KHAyq7MKTxg", title: "LEGISLAÇÃO INSTITUCIONAL PC-AC - Lei da Policia Civil do Acre (LC 129/2004 e alterações)", channel: "Rafael Rossi" },
      { id: "8Yc3WfgkyaQ", title: "LEGISLAÇÃO INSTITUCIONAL PC-AC - Lei Orgânica das Policias Civis", channel: "Rafael Rossi" },
    ],
  },
  "Medicina Legal e Criminalística": {
    "*": [
      { id: "-XSRdCrsnrc", title: "Concurso Policia Civil Bahia | Medicina Legal: Questões Comentadas com Francisco Helmer", channel: "Gran Cursos Online" },
      { id: "89cz4J41FAU", title: "PC PR Pós-Edital: Curso de Criminalística do Zero - Prof. Juliana Sganzerla", channel: "Estratégia Concursos" },
    ],
  },
  "Criminologia": {
    "*": [
      { id: "VIBLyqksDH0", title: "PC PR Pós-Edital: Criminologia - Prof. Murilo Marques", channel: "Estratégia Concursos" },
      { id: "vQ1vMXWjLyI", title: "Criminologia do Zero para a POLÍCIA CIVIL - A aula que eu queria ter visto quando estava começando", channel: "Prof. Diego Pureza" },
    ],
  },
  "Ética no Serviço Público": {
    "*": [
      { id: "gt9hpRIPBl0", title: "Ética no Serviço Público em uma aula: Maratona de questões saindo do zero", channel: "Estratégia Concursos" },
      { id: "7rNy8ua-JLY", title: "Aula de Ética no Serviço Público professor Tiago Vidal | Concurso PRF Agente Administrativo-AlfaCon", channel: "AlfaCon" },
    ],
  },
  "Legislação de Trânsito": {
    "*": [
      { id: "LX0rc3kEULM", title: "Legislação de Trânsito do ZERO para a PRF - Nunca mais seja demitido", channel: "Estratégia Concursos" },
      { id: "t0cLB3DBysA", title: "Legislação de Trânsito CTB com Paulo Sérgio", channel: "Gran Cursos Online" },
    ],
  },
};
