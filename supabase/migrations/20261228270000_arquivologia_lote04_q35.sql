-- Lote 04, questão 35: o item III ("organiza por assunto") é discutível, porque o plano parte das funções e atividades.
-- O item III passa a dizer o que é seguro afirmar; o gabarito (I e III) continua o mesmo.
update public.board_exam_questions
set stem = replace(stem, 'III. O plano de classificação organiza os documentos por assunto.', 'III. O plano de classificação organiza os documentos a partir das funções e atividades que os geraram.'),
    explanation = 'Gabarito C (I e III).

I) Correto: são instrumentos diferentes.
II) Errado: é o contrário. A tabela define prazos e destino; o plano organiza pelas funções e atividades.
III) Correto: o plano parte das funções e atividades que geraram os documentos.

Macete: plano = função e atividade; tabela = prazo e destino.

Questão autoral, não é transcrição de prova. Conferir a definição de plano de classificação no e-ARQ Brasil antes de usar.'
where contest_name ilike '%reforço autoral%' and contest_name ilike '%lote 04%' and item_number = 35;
