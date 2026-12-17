# SEAP-MA 2026 (Cebraspe) — Inspetor de Polícia Penal e Monitor de Ressocialização

Situação em 17/12/2026 (provas aplicadas em 13/12/2026):

| Documento | Situação | Onde |
|---|---|---|
| Edital nº 1 (e retificações) | Público, lido | `cdn.cebraspe.org.br/concursos/SEAP_MA_26_INSPETOR_MONITOR/arquivos/F4128FEF…B8742.pdf` |
| Prova discursiva, cargos 1 e 2 | Público, extraída | `seap_ma_2026_discursivas.json` |
| Padrão preliminar de resposta, cargos 1 e 2 | Público, extraído (sujeito a recurso até 17/12) | idem |
| Cadernos das provas objetivas (80 + 60 itens) | **Ainda não públicos**: só na "consulta individual" (exige credenciais do candidato) | divulgação geral prevista para 18/12/2026 |
| Gabaritos preliminares | **Ainda não públicos**: idem | idem |
| Gabaritos definitivos | Previstos com o resultado final, 19/01/2027 | — |
| Assistente Penitenciário e Especialista | Provas em 20/12/2026 (ainda não realizadas) | página `seap_ma_26_especialista_assistente` |

Nada foi importado para o banco: as questões objetivas não estão acessíveis sem contornar a autenticação, o que não foi feito.
Materiais de terceiros (gabarito comentado do Qconcursos, apostilas) são conteúdo protegido de outra empresa e não foram usados.

## O que já está pronto
- `seap_ma_2026_matriz_edital.json`: disciplina → assunto de cada cargo e relevância para a PC-AC (direta, complementar, fora).
- `seap_ma_2026_discursivas.json`: enunciado e padrão preliminar das duas discursivas (guardados à parte das objetivas).
- `scripts/seap-ma-2026-fetch.mjs`: confere a página oficial e baixa os PDFs públicos (cadernos, gabaritos, padrões) quando saírem.

## Quando os cadernos e gabaritos saírem (a partir de 18/12)
1. `NODE_PATH=$(npm root -g) node scripts/seap-ma-2026-fetch.mjs tmp/seap-ma-2026`
2. Extração e SQL: mesmo fluxo da PC-RO 2022 (`scripts/pcro_parse_cebraspe.py`, `scripts/pcro_build_cebraspe_json.py`, `scripts/build-pcro-2022-import.py`), com `board = 'CEBRASPE'`, `contest_name = 'SEAP-MA 2026 (Cebraspe)'`, `exam_year = 2026`, `exam_date = '2026-12-13'`, `state = 'MA'`.
3. Gabarito preliminar entra com `content_status = 'under_review'` e `review_note` dizendo "gabarito preliminar"; só passa a `active` com o definitivo (anuladas ficam fora).
4. Questões com figura, fórmula ou dependentes de norma vigente seguem em revisão (`needs_visual`, `legal_review_required`), como na PC-RO.
5. Ligação à PC-AC só para o que a matriz marca como "direta" ou "complementar"; nenhuma questão CEBRASPE entra com board IDECAN.
