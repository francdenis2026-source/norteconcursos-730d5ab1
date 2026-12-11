# PC-RO 2022 (Cebraspe) — Agente de Polícia

Fonte oficial: cadernos `733_PCROAGENTE_CG1_01` (questões 1 a 30) e `733_PCROAGENTE_001_01` (31 a 100) e gabaritos
definitivos `GAB_DEFINITIVO_733_PCROAGENTE_*` em cdn.cebraspe.org.br (página do concurso: cebraspe.org.br/concursos/pc_ro_22).
O cargo "Agente de Polícia" é o equivalente ao investigador em Rondônia. Medicina Legal (96 a 100) e a questão 33
(alternativas só em figura) ficaram de fora. 94 questões, 6 anuladas pela banca (2, 19, 39, 44, 80, 93).

Ordem no SQL Editor do Supabase:
1. `pcro_agente_2022_parte_1_de_2.sql` e `pcro_agente_2022_parte_2_de_2.sql` (tudo entra `under_review`; idempotentes).
2. `ATIVAR_PCRO_2022_REVISADAS.sql` libera só 35 questões com decisão individual.

Conferência feita: texto das alternativas e dos enunciados comparado com uma segunda cópia da prova; gabarito igual ao oficial.
Seguem em revisão: as que dependem de figura, fórmula ou símbolo (`needs_visual`), as anuladas, as de Direito e normas
contábeis (vigência da norma), e as de Rondônia fora do Anexo III da PC-AC (Complementar, sem vínculo ao edital).

Regerar: `python3 scripts/pcro_build_cebraspe_json.py` (precisa dos PDFs em /tmp/pcro) e `python3 scripts/build-pcro-2022-import.py`.

## Atualização de 11/12/2026
`pcro_2022_LIBERAR_TUDO.sql` (rodar depois das partes 1 e 2): inclui a questão 33, liga as 18 figuras recortadas dos cadernos
(`public/media/pcro2022/`), grava a base legal e a data de conferência de vigência e libera 89 questões. Ficam fora só as 6 anuladas.
Gerado por `scripts/build-pcro-2022-release.py`. Substitui `ATIVAR_PCRO_2022_REVISADAS.sql`.
