-- Lote 02, questão 23: o e-ARQ Brasil (2011), em "documento arquivístico acessível", traz a definição usada na questão.
update public.board_exam_questions
set explanation = 'Gabarito E. Pelo e-ARQ Brasil, um documento arquivístico acessível é aquele que pode ser localizado, recuperado, apresentado e interpretado. Autenticidade seria outra coisa: a identidade e a integridade do documento.

Questão autoral, não é transcrição de prova. Fonte: e-ARQ Brasil (Conarq, 2011).'
where contest_name ilike '%reforço autoral%' and contest_name ilike '%lote 02%' and item_number = 23;
