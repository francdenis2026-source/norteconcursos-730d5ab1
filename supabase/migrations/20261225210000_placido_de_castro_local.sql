-- Questão autoral sobre a morte de Plácido de Castro: a explicação situava o Seringal Capatará em Sena Madureira,
-- sem fonte, e a alternativa dava o Capatará como local da emboscada; há fontes que citam o Seringal Benfica, em Rio Branco.
-- O gabarito (C, 1908) não muda. Autorizado pelo responsável em 25/12/2026.
update public.board_exam_questions
set options = jsonb_set(options, '{C}', to_jsonb('1908, em uma emboscada, no Acre'::text)),
    explanation = 'Passo 1: Plácido de Castro foi morto em agosto de 1908, em emboscada, poucos anos após comandar a Revolução Acreana. O Capatará era o seringal dele; há fontes que situam a emboscada no Seringal Benfica, em Rio Branco. Resposta: C.' || E'\r\n\r\n' || 'Macete: Plácido de Castro: morto em agosto de 1908, em emboscada.'
where id = 'd235972c-4854-fcb2-be9e-e4bfb0bd238e'
  and official_answer = 'C'
  and options ->> 'C' = '1908, em emboscada no Seringal Capatará'
returning id, options, official_answer, explanation;
