-- Revisão editorial de seis autorais do PC-AC. Não altera respostas, opções, IDs nem histórico.
do $review$
declare
  item record;
  total integer := 0;
begin
  for item in
    select * from (values
      ('10413067-6300-4c23-8223-b42116b76785'::uuid, 'A', $stem$Em 12 operações policiais, o número de veículos apreendidos por operação foi distribuído assim: 9 veículos em 5 operaçãoões; 5 veículos em 4 operaçãoões; 2 veículos em 3 operaçãoões. A média de veículos apreendidos por operação é igual a, aproximadamente:

A) 5,92
B) 23,67
C) 5
D) 9
E) 5,33$stem$),
      ('1c9db4c7-6384-4a3b-80f5-4650daaf7b57'::uuid, 'D', $stem$Em 9 operações policiais, o número de veículos apreendidos por operação foi distribuído assim: 9 veículos em 4 operaçãoões; 4 veículos em 2 operaçãoões; 7 veículos em 3 operaçãoões. A média de veículos apreendidos por operação é igual a, aproximadamente:

A) 9
B) 21,67
C) 7
D) 7,22
E) 6,67$stem$),
      ('42a06959-0740-4c50-8299-723df921b535'::uuid, 'D', $stem$Em 8 operações policiais, o número de veículos apreendidos por operação foi distribuído assim: 9 veículos em 5 operaçãoões; 7 veículos em 2 operaçãoões; 2 veículos em 1 operação. A média de veículos apreendidos por operação é igual a, aproximadamente:

A) 20,33
B) 6
C) 9
D) 7,63
E) 7$stem$),
      ('7060d7e6-e7e8-4b4c-bd6d-22f7327f8bfe'::uuid, 'C', $stem$Em 12 operações policiais, o número de veículos apreendidos por operação foi distribuído assim: 9 veículos em 5 operaçãoões; 6 veículos em 4 operaçãoões; 8 veículos em 3 operaçãoões. A média de veículos apreendidos por operação é igual a, aproximadamente:

A) 31
B) 8
C) 7,75
D) 9
E) 7,67$stem$),
      ('70cf2b22-266b-41e9-b9d1-1ee07eefaaa3'::uuid, 'B', $stem$Em 9 operações policiais, o número de veículos apreendidos por operação foi distribuído assim: 8 veículos em 2 operaçãoões; 9 veículos em 4 operaçãoões; 4 veículos em 3 operaçãoões. A média de veículos apreendidos por operação é igual a, aproximadamente:

A) 7
B) 7,11
C) 8
D) 21,33
E) 9$stem$),
      ('e66f9e56-1b10-4613-8b4d-313924d73c29'::uuid, 'E', $stem$Em 11 operações policiais, o número de veículos apreendidos por operação foi distribuído assim: 2 veículos em 5 operaçãoões; 7 veículos em 4 operaçãoões; 10 veículos em 2 operaçãoões. A média de veículos apreendidos por operação é igual a, aproximadamente:

A) 6,33
B) 19,33
C) 2
D) 7
E) 5,27$stem$)
    ) as reviewed(id, answer, original_text)
  loop
    update public.curated_question_catalog
      set question_text = replace(question_text, 'operaçãoões', 'operações'),
          subtopic = 'Medidas de tendência central', tested_topic = 'Média ponderada'
      where id = item.id and official_answer = item.answer
        and is_original and exam_board = 'AUTORAL' and content_status = 'active'
        and syllabus_topic_id = 'dcf59d51-2edf-4244-afc3-9cc5c43b17ba'
        and subject = 'Estatística' and subtopic = 'Organização e apresentação de dados'
        and tested_topic = 'Organização e apresentação de dados'
        and replace(question_text, chr(13), '') = item.original_text;
    if found then total := total + 1; end if;
    if not exists (
      select 1 from public.curated_question_catalog where id = item.id and official_answer = item.answer
        and subtopic = 'Medidas de tendência central' and tested_topic = 'Média ponderada'
        and replace(question_text, chr(13), '') = replace(item.original_text, 'operaçãoões', 'operações')
    ) then raise exception 'Questão alterada ou indisponível: %', item.id; end if;
  end loop;
  raise notice 'Itens atualizados: %', total;
end $review$;
