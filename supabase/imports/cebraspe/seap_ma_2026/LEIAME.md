# SEAP-MA 2026 (Cebraspe) — Inspetor de Polícia Penal e Monitor de Ressocialização

Situação em 19/12/2026 (provas aplicadas em 13/12/2026). Cadernos e gabaritos preliminares ficaram públicos em 18/12 e foram extraídos:

| Documento | Situação | Onde |
|---|---|---|
| Edital nº 1 (e retificações) | Público, lido | `cdn.cebraspe.org.br/concursos/SEAP_MA_26_INSPETOR_MONITOR/arquivos/F4128FEF…B8742.pdf` |
| Prova discursiva, cargos 1 e 2 | Público, extraída | `seap_ma_2026_discursivas.json` |
| Padrão preliminar de resposta, cargos 1 e 2 | Público, extraído (sujeito a recurso até 17/12) | idem |
| Cadernos das provas objetivas (80 + 60 itens) | Público desde 18/12; 140 questões extraídas e conferidas | `seap_ma_2026_questoes.json` |
| Gabaritos preliminares | Público; incorporado (provisório, sujeito a recurso) | idem |
| Gabaritos definitivos | Previstos com o resultado final, 19/01/2027 | — |
| Assistente Penitenciário e Especialista | Provas em 20/12/2026 (ainda não realizadas) | página `seap_ma_26_especialista_assistente` |

SQL pronto, ainda não executado no banco: `seap_ma_2026_parte_1_de_3.sql`, `_2_de_3.sql` e `_3_de_3.sql` (colar nessa ordem no SQL Editor).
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

## Importação (cadernos de 18/12/2026)
- 140 questões: cargo 1 = 80 (30 conhecimentos gerais + 50 específicos), cargo 2 = 60 (30 + 30). Todas entram `under_review`, com gabarito PRELIMINAR.
- 96 questões ficam ligadas ao Anexo III da PC-AC (Português, Raciocínio Lógico, Informática, Direito Administrativo, Constitucional, Penal e Processual Penal); 44 ficam sem vínculo (História e Geografia do Maranhão, Constituição do Maranhão, Direitos Humanos, LEP, Lei Anticorrupção e Lei estadual 11.342/2020).
- 16 questões têm possível figura ou tabela que a extração de texto não recuperou (`needs_visual`): seguem em revisão até a figura ser ligada.
- Liberação (`active`) só depois do gabarito definitivo (previsto para 19/01/2027), excluindo as anuladas.
- Regerar: `scripts/seap_ma_2026_extract.py` → `scripts/seap_ma_2026_build_json.py` → `scripts/build-seap-ma-2026-import.py`.
