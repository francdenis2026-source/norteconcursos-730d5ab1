# Incidência histórica no acervo PC-AC

Retrato de 02/01/2027. A consulta em `pcac-incidencia-2022-2026.sql` considera itens ativos de provas policiais identificadas, com gabarito A–E, vínculo explícito de assunto, representante único e sem sinalização de revisão jurídica ou dependência de imagem. Questões autorais e tópicos complementares ficam fora. O JSON contém a saída da consulta.

O número de cadernos usa a combinação de banca, concurso, cargo e ano. A coluna `board_papers` é o total de cadernos elegíveis da banca na amostra. `papers` conta cadernos com o tópico e `items` conta itens. A cobertura do acervo é parcial. Não se trata de probabilidade de cobrança.

A amostra contém 7 cadernos IDECAN, 5 FGV, 4 Cebraspe, 3 AOCP e 1 de cada uma das bancas IBADE, UECE-CEV, Fundatec e Cesgranrio. Entre os tópicos IDECAN, proposições e negação e semântica/ortografia aparecem em 5 dos 7 cadernos cada. Outros tópicos têm amostras menores. Consulte o JSON para os demais valores.

O painel passa a exibir a contagem recente de cadernos policiais e IDECAN quando há evidência. A prioridade usa o indicador histórico ponderado por recência e banca, com limite por caderno. Sem evidência, a orientação editorial permanece identificada. O desempenho individual continua sendo calculado pelas primeiras respostas.

Foram acrescentadas correspondências editoriais exatas para rótulos de Direito Penal e Processual Penal, Português e Direito Administrativo. Elas permitem encontrar as questões nas aulas correspondentes. Rótulos ambíguos permanecem sujeitos a revisão.
