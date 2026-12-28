-- Correção de fontes do lote 02 (questões autorais de treino).
-- As referências "Base: <prova>, questão N" não foram conferidas em nenhuma prova e são retiradas.
-- A questão 12 (decimal e duplex) recebe enunciado sem ambiguidade e comentário com as alternativas erradas.

update public.board_exam_questions
set explanation = regexp_replace(explanation, 'Base: [^\n]*?(?=Questão autoral)', '', 'g')
where contest_name ilike '%reforço autoral%' and contest_name ilike '%lote 02%' and explanation ilike '%Base:%';

update public.board_exam_questions
set stem = 'Qual par reúne métodos de arquivamento em que os números representam os assuntos?',
    explanation = 'Gabarito B. Decimal e duplex são métodos numéricos em que o número representa o assunto: as classes e subclasses são codificadas em números.

Por que as outras estão erradas: A) alfabético ordena por letras, e geográfico, por lugar. C) no numérico simples, o número só indica a ordem de entrada, sem relação com o assunto; no dígito-terminal, o número é usado para dividir o acervo. D) geográfico ordena por lugar, e cronológico, por data. E) alfabético ordena por letras, e numérico simples, pela sequência de entrada.

Macete: número com assunto = decimal ou duplex.

Questão autoral, não é transcrição de prova.'
where id = 'cfa8849b-abb7-4fa2-a1d9-75c3a4570cc8';
