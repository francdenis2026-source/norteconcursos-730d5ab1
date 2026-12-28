-- Lote 03, questão 11: a pergunta é sobre fases da gestão, não sobre métodos de arquivamento.
update public.board_exam_questions
set tested_topic = 'Gestão de documentos: fases corrente, intermediária e permanente'
where contest_name ilike '%reforço autoral%' and contest_name ilike '%lote 03%' and item_number = 11
  and tested_topic = 'Arquivologia: métodos de arquivamento';
