-- Comentário da questão de protocolo (Polícia Civil de Pernambuco, Escrivão, 2024), com o raciocínio de cada alternativa.
-- Definições conferidas no DBTA (Conarq, 2005): protocolo e avaliação.
update public.board_exam_questions
set explanation = 'Gabarito D. Reconstituição, juntada, tramitação e expedição são rotinas de protocolo. A alternativa E erra ao incluir avaliação: avaliar define prazos de guarda e destinação e cabe ao arquivo e à comissão de avaliação, não ao protocolo. A alternativa A traz descarte, que é eliminação, destinação final do arquivo. B e C trazem produção, que é da unidade que cria o documento. Como lembrar: o protocolo controla a entrada, a movimentação e a saída do documento; avaliar, eliminar e produzir ficam fora desse controle.'
where id = 'f30bb996-2d4b-41a7-a2be-795c2dd8e945'
  and explanation = 'Gabarito D. Reconstituição, juntada, tramitação e expedição são rotinas de protocolo. As outras alternativas incluem algo que não é dele: descarte (A), produção (B e C) e avaliação (E). Procure a palavra intrusa.';
