import type { TopicVideo } from "@/data/topicVideos";

/** Curadoria de 20/12/2026: títulos, canais e datas encontrados na busca do YouTube.
 * Reprodução incorporada ainda não auditada; preservar o fallback para o YouTube.
 * Aulas de outros concursos são complementares aos assuntos em comum. */
export const PCAC_VIDEO_REFRESH_DEC20: Record<string, Record<string, TopicVideo[]>> = {
  "Língua Portuguesa": {
    "Concordância verbal e nominal": [
      {
        "id": "_K1up6Hsgvk",
        "title": "É assim que as bancas cobram CONCORDÂNCIA verbal e nominal...",
        "channel": "Prof. Álvaro Ferreira"
      }
    ]
  },
  "Arquivologia": {
    "Conceitos fundamentais: natureza, finalidade e funções dos arquivos": [
      {
        "id": "4HzYmwUv744",
        "title": "CONCURSO IFG (GO): ARQUIVOLOGIA | FUNDAMENTOS DE ARQUIVOLOGIA",
        "channel": "Carranza Cursos"
      }
    ]
  },
  "Contabilidade": {
    "DRE e demais demonstrações": [
      {
        "id": "yCxNERnPxWw",
        "title": "TCE-PE 2026: revisão de Contabilidade Geral para Auditor e Analista de Controle Externo",
        "channel": "7Fontes Concursos"
      }
    ]
  },
  "Estatística": {
    "Probabilidade": [
      {
        "id": "cvqo7uG72nQ",
        "title": "AS 5 QUESTÕES DE PROBABILIDADE QUE SEMPRE CAEM EM CONCURSOS",
        "channel": "Matemática com Douglas de Souza"
      }
    ]
  },
  "Análise de Dados e Informações": {
    "*": [
      {
        "id": "NzJqB-w2Nzc",
        "title": "Reta Final PC AL Pós Edital - Agente e Escrivão: Análise de dados - Prof. Lucas Ianni",
        "channel": "Estratégia Concursos"
      },
      {
        "id": "lQO7EzAY6Y0",
        "title": "Análise de Dados e Sistemas de Informação para concursos SEFAZ",
        "channel": "Qconcursos"
      }
    ]
  },
  "Informática": {
    "Banco de dados e SQL": [
      {
        "id": "9EYaDyv95Zs",
        "title": "Banco de Dados e SQL para Concursos | Modelagem, Consultas, Transações e Índices | Parte 1",
        "channel": "Markos Alves"
      }
    ],
    "Segurança da informação": [
      {
        "id": "9-vBec_KJfM",
        "title": "Informática para Concursos: Segurança da informação",
        "channel": "Professor Marcos Gouvea"
      }
    ]
  },
  "Noções de Administração": {
    "Funções administrativas: planejamento, organização, direção e controle": [
      {
        "id": "EZv4uvZRWVU",
        "title": "Planejamento Organizacional - Administração Geral em Questões - Prof. Victor Peixoto",
        "channel": "Estratégia Concursos"
      }
    ]
  }
};
