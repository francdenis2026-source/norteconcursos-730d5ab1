import type { TopicVideo } from "@/data/topicVideos";

/** Curadoria de 25/12/2026 para as aulas que não tinham vídeo: escolhida pela transcrição da fala
 * e com a reprodução incorporada testada. Aulas de outros concursos valem pelos assuntos em comum. */
export const PCAC_VIDEO_LESSON_GAPS: Record<string, Record<string, TopicVideo[]>> = {
  "Legislação Institucional": {
    "Lei Orgânica da Polícia Civil do Acre (LC 129/2004)": [
      {
        "id": "KHAyq7MKTxg",
        "title": "LEGISLAÇÃO INSTITUCIONAL PC-AC - Lei da Policia Civil do Acre (LC 129/2004 e alterações)",
        "channel": "Rafael Rossi"
      },
      {
        "id": "jVwQpOkbkuc",
        "title": "Lei Orgânica da PCAC (LC 129/2004): Funções, Estrutura de 2026, Conselho e Corregedoria | PC-AC",
        "channel": "Kumu"
      },
      {
        "id": "MH_0S_6v60w",
        "title": "Regime Disciplinar da PCAC (LC 129/2004): Deveres, Transgressões, Penas e Prescrição | PC-AC",
        "channel": "Kumu"
      },
      {
        "id": "pAsAlbYUfcI",
        "title": "LC 526/2026 na PCAC: Requisitos, Fases do Concurso, Posse, Curso de Formação e Lotação | PC-AC",
        "channel": "Kumu"
      }
    ]
  },
  "Estatística": {
    "Distribuição de frequências, tabelas e gráficos": [
      {
        "id": "MGXfZiviUmI",
        "title": "Distribuição de Frequência : Frequência, Frequência Relativa e Frequência Acumulada",
        "channel": "Aplicadas Descomplicadas"
      },
      {
        "id": "vqZb_Fqj1C0",
        "title": "Distribuição de frequência com classes",
        "channel": "Matemática no Papel"
      }
    ],
    "Valor esperado": [
      {
        "id": "6Wr9GXpxgew",
        "title": "Valor Esperado de um variável aleatória Discreta",
        "channel": "Aplicadas Descomplicadas"
      }
    ],
    "Distribuição binomial": [
      {
        "id": "VDn6bw7fmI0",
        "title": "Distribuição Binomial : Definição, Fórmula e Exercícios Resolvidos",
        "channel": "Aplicadas Descomplicadas"
      }
    ],
    "Distribuição de Poisson": [
      {
        "id": "OIOtwRW-Mc8",
        "title": "DISTRIBUIÇÃO DE POISSON DE PROBABILIDADE",
        "channel": "Prof. MURAKAMI - MATEMÁTICA RAPIDOLA"
      }
    ],
    "Séries temporais": [
      {
        "id": "aMO2lXXMlqk",
        "title": "ESTATÍSTICA - QUESTÃO DE SÉRIES TEMPORAIS - CONCURSO TCU 2022",
        "channel": "Prof. Sérgio Carvalho - Olá Amigos"
      },
      {
        "id": "cxhrZWAKVRI",
        "title": "Médias Móveis Simples (MMS) - Análise de Séries Temporais [Estatística]",
        "channel": "Estatística para Concurso"
      }
    ]
  },
  "Arquivologia": {
    "Descrição, avaliação e NOBRADE": [
      {
        "id": "wTACbF76_VY",
        "title": "03.02.03. Tabela de Temporalidade de Documentos (Arquivologia) Prof.ª Izabel Ataíde",
        "channel": "TecConcursos"
      },
      {
        "id": "l33HoKtXLCg",
        "title": "06.07. NOBRADE - Norma Brasileira de Descrição Arquivística (Arquivologia) Prof.ª Izabel Ataíde",
        "channel": "TecConcursos"
      }
    ]
  },
  "Análise de Dados e Informações": {
    "Análise temporal e fusos horários": [
      {
        "id": "HkY9SSo7E48",
        "title": "Fusos horários - Aprenda a Calcular AGORA (Com Exercícios)",
        "channel": "geo ilustrada"
      }
    ],
    "Cruzamento e comparação de informações": [
      {
        "id": "-VSCyrRa_n4",
        "title": "Cruzamento de Bases de Dados com PROCV: Aprenda a Encontrar Correspondências Rapidamente",
        "channel": "MPR Informática"
      }
    ],
    "Produção de informações analíticas": [
      {
        "id": "kAQr1qDpCZ8",
        "title": "Aula 14- Doutrina Nacional de Inteligência de Segurança Pública: Produção de conhecimento",
        "channel": "Guia do Concurseiro"
      }
    ],
    "Análise geográfica: coordenadas e escala": [
      {
        "id": "t9cwu1j54DU",
        "title": "Aula 02: Coordenadas Geográficas - Concurso Correios 2024",
        "channel": "Retorno Interno - Com Renan Duarte"
      },
      {
        "id": "pYlqtSNO6x0",
        "title": "Escala Cartográfica - NUNCA MAIS erre no cálculo!!",
        "channel": "geo ilustrada"
      }
    ]
  }
};

/** O que o vídeo simplifica, troca ou deixa de fora, conferido na fala do professor. */
export const VIDEO_NOTES: Record<string, string> = {
  KHAyq7MKTxg: "O professor cita só três carreiras. A lei lista cinco categorias (art. 43): perito criminal, perito médico-legista, oficial investigador, papiloscopista e auxiliar de necropsia.",
  vqZb_Fqj1C0: "Na coluna da frequência relativa acumulada, a última linha tem de dar 100%. O vídeo não trata de gráficos; eles estão no texto da aula.",
  HkY9SSo7E48: "Traga a conta para o Acre: a hora oficial é UTC−5, duas horas a menos que Brasília. A linha do tempo dos fatos está no texto da aula.",
  kAQr1qDpCZ8: "O vídeo trata da doutrina de inteligência. A estrutura do relatório analítico está no texto da aula.",
  t9cwu1j54DU: "O professor se confunde em uma fala: 60 segundos formam 1 minuto, e 60 minutos formam 1 grau.",
  pYlqtSNO6x0: "No exercício dos 270 km, a escala é 1:1.500.000 (1 cm vale 15 km), embora o professor leia “1 para 1.500”.",
};
