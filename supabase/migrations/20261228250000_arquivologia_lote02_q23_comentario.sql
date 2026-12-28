-- Lote 02, questão 23: o comentário atribuía ao e-ARQ Brasil uma definição de "documento acessível" que não foi conferida.
-- O texto passa a dizer o que é seguro afirmar e pede conferência do termo exato.

update public.board_exam_questions
set explanation = 'Gabarito E. Localizar, recuperar, apresentar e interpretar o documento ao longo do tempo corresponde à ideia de acesso. Autenticidade seria outra coisa: a identidade e a integridade do documento.

Questão autoral, não é transcrição de prova. Conferir o termo exato no e-ARQ Brasil (seção de usabilidade) antes de usar.'
where contest_name ilike '%reforço autoral%' and contest_name ilike '%lote 02%' and item_number = 23;
