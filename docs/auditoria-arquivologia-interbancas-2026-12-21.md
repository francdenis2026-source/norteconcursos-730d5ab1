# Arquivologia — ampliação interbancas e verificação do painel (21/12/2026)

Cargo: Oficial Investigador de Polícia — PC-AC. Vínculo: `2d81efdc-c368-4a26-a615-e667f7e9f453`.

## Lote cadastrado no Supabase

- 44 itens históricos CEBRASPE em `board_exam_questions` (ativos, gabaritos C/E, comentário e links).
- 12 exercícios originais A–E em `curated_question_catalog`, identificados como AUTORAL — estilo IDECAN. Não são itens oficiais IDECAN.
- Identificadores do lote: review_note começa com `LOTE ARQ-PCAC 2026-12-21`; external_item_key começa com `pcac-arq-interbancas-20261221-`.
- Cruzamento de duplicidade exata normalizada e identidade concurso/ano/item nos catálogos existentes antes da gravação.

| Origem | Quantidade | Itens |
|---|---:|---|
| PF 2009 | 13 | 54, 55, 56, 57, 58, 59, 61, 62, 63, 65, 66, 68, 69 |
| PF 2018 | 11 | 109–117, 119, 120 |
| PCDF 2025 — Gestor de Apoio, Arquivista | 20 | 51, 53, 55, 63, 68, 75, 76, 78–81, 83–88, 92, 100, 101 |
| Autorais | 12 | dois por assunto abaixo |

## Verificação do treino interno

Consulta com papel authenticated: 44 históricos + 12 autorais ativos, vinculados e elegíveis. Teste local com os 56 registros efetivamente retornados do banco, usando indexCatalog, materialPracticePool, materialTopic e questionAnswers: 56 indexados, 56 aptos ao treino, gabaritos entre as alternativas (duas C/E ou cinco A–E). Correspondência com assuntos editoriais:

| Assunto | Novos itens |
|---|---:|
| Conceitos fundamentais | 20 |
| Gestão documental | 17 |
| Ciclo de vida dos documentos | 6 |
| Documentos digitais | 5 |
| Preservação e conservação | 4 |
| Gestão da informação arquivística (acesso, sigilo) | 4 |

Origens do painel: 24 Outros concursos · outras bancas; 20 Polícia Civil · outras bancas; 12 Autorais. Todas as origens reúne os 56 novos itens. Não se trata de contagem total do acervo nem de probabilidade de incidência IDECAN. Não houve teste visual com login real; validação do banco e das funções do painel. Sem alteração de interface ou esquema.

## Fontes e ressalvas

- Polícia Federal, 2018: [caderno](https://www.gov.br/pf/pt-br/acesso-a-informacao/servidores/concursos/provas-e-gabaritos-de-concursos-anteriores/concurso-carreira-policial-2018/escrivao/matriz_408_dgppf013__pag_8.pdf), [gabarito](https://www.gov.br/pf/pt-br/acesso-a-informacao/servidores/concursos/provas-e-gabaritos-de-concursos-anteriores/concurso-carreira-policial-2018/escrivao/gabarito-objetiva.pdf). Caderno matriz 408 e gabarito definitivo disponibilizados pela Polícia Federal. Revisão técnica de aderência ao edital PC-AC; sem questão de vigência legal específica.
- Polícia Federal, 2009: [caderno](https://cdn.cebraspe.org.br/concursos/DPFESCRIVAO2009/arquivos/DPF09ESCRIVAO_001_1_prova.pdf), [gabarito](https://cdn.cebraspe.org.br/concursos/DPFESCRIVAO2009/arquivos/DPF09ESCRIVAO_Gab_Definitivo_001_1.PDF). Caderno oficial tipo I e gabarito definitivo CESPE. Revisão técnica; excluídos itens de vigência jurídica ou interpretação controversa.
- Polícia Civil do Distrito Federal - Apoio - Arquivista, 2025: [caderno](https://cdn.cebraspe.org.br/concursos/PC_DF_24_ADM/arquivos/021_PCDF_004_01.PDF), [gabarito](https://arquivos.qconcursos.com/prova/arquivo_gabarito/126018/cespe-cebraspe-2025-pc-df-gestor-de-apoio-as-atividades-policiais-civis-especialidade-arquivista-gabarito.pdf). Caderno oficial com justificativas CESPE/Cebraspe 021_PCDF_004_01; gabarito definitivo da banca consultado em cópia pública, e alterações oficiais consultadas. Seleção apenas de itens concordantes e pertinentes.
- VUNESP PC-RR 2022: não importada nesta rodada por divergência entre caderno e gabarito localizados; requer conferência da versão. Itens anulados e itens com vigência legal específica não foram incluídos.
