-- Conferência das fontes citadas nos comentários autorais (DBTA, Conarq 2005; e-ARQ Brasil, 2011; Lei 8.159/1991).
-- Verbetes que não constam do DBTA deixam de ser citados como verbete; o artigo 17 da Lei 8.159/1991 não trata de comissão.

-- Lote 03
update public.board_exam_questions set explanation = replace(explanation, '(verbete fase corrente)', '(verbete arquivo corrente)')
where contest_name ilike '%reforço autoral%' and contest_name ilike '%lote 03%' and item_number = 11;

update public.board_exam_questions set explanation = replace(explanation, '(Lei 8.159/1991, art. 17)', '(a Lei 8.159/1991, art. 17, atribui a administração da documentação às instituições arquivísticas; a comissão é prevista em norma própria de cada esfera, como o Decreto 10.148/2019 no âmbito federal; conferir)')
where contest_name ilike '%reforço autoral%' and contest_name ilike '%lote 03%' and item_number = 13;

update public.board_exam_questions set explanation = replace(explanation, '(verbetes fase corrente, intermediária e permanente)', '(verbetes arquivo corrente e arquivo permanente)')
where contest_name ilike '%reforço autoral%' and contest_name ilike '%lote 03%' and item_number = 20;

-- Lote 04
update public.board_exam_questions set explanation = replace(explanation, 'Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) e e-ARQ Brasil (Conarq, 2011).', 'Fonte: e-ARQ Brasil (Conarq, 2011).')
where contest_name ilike '%reforço autoral%' and contest_name ilike '%lote 04%' and item_number = 8;

update public.board_exam_questions set explanation = replace(explanation, 'Fonte: documentos digitais, conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005) e e-ARQ Brasil (Conarq, 2011).', 'Fonte: e-ARQ Brasil (Conarq, 2011).')
where contest_name ilike '%reforço autoral%' and contest_name ilike '%lote 04%' and item_number = 9;

update public.board_exam_questions set explanation = replace(explanation, 'Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005); e-ARQ Brasil (Conarq, 2011).', 'Fonte: e-ARQ Brasil (Conarq, 2011).')
where contest_name ilike '%reforço autoral%' and contest_name ilike '%lote 04%' and item_number = 12;

update public.board_exam_questions set explanation = replace(explanation, 'Fonte: Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).', 'Fonte: DBTA (Conarq, 2005), verbete gestão da informação: administração do uso e circulação da informação.')
where contest_name ilike '%reforço autoral%' and contest_name ilike '%lote 04%' and item_number = 23;

update public.board_exam_questions set explanation = replace(explanation, '(verbete autuação)', 'Fonte: termo sem verbete no DBTA (Conarq, 2005); conferir no manual de protocolo do órgão.')
where contest_name ilike '%reforço autoral%' and contest_name ilike '%lote 04%' and item_number = 37;

update public.board_exam_questions set explanation = replace(explanation, '(verbete desentranhamento)', 'Fonte: termo sem verbete no DBTA (Conarq, 2005); conferir no manual de protocolo do órgão.')
where contest_name ilike '%reforço autoral%' and contest_name ilike '%lote 04%' and item_number = 38;

update public.board_exam_questions set explanation = replace(explanation, '(verbete apensação)', '(verbete desapensação)')
where contest_name ilike '%reforço autoral%' and contest_name ilike '%lote 04%' and item_number = 39;

update public.board_exam_questions set explanation = replace(explanation, 'Fonte: métodos e controle do arquivo, conforme Dicionário Brasileiro de Terminologia Arquivística (Conarq, 2005).', 'Fonte: termo sem verbete no DBTA (Conarq, 2005); conferir no manual de arquivo do órgão.')
where contest_name ilike '%reforço autoral%' and contest_name ilike '%lote 04%' and item_number = 40;
