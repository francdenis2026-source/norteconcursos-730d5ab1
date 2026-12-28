-- Português, lote 01: comentário em 5 questões oficiais que estavam sem explicação.
-- Só preenche onde o comentário está vazio. Gabaritos não mudam.
update public.board_exam_questions q set explanation = v.txt
from (values
  ('8e40de1a', 'Gabarito C.

O texto diz que a visão de que os jovens não querem trabalhar ignora as transformações econômicas, tecnológicas e culturais que moldaram essa geração. Valorizar os jovens, portanto, exige reconhecer essas transformações, que influenciaram seus comportamentos e expectativas. É a ideia da alternativa C.

Por que as outras estão erradas:
A) O texto não propõe trocar critérios de avaliação por resultados. Diz apenas que muitos jovens se medem pela qualidade dos resultados.
B) É o contrário do texto: a falta de comprometimento é uma interpretação preconceituosa, não a causa dos conflitos.
D) Também é o contrário: o texto critica julgar os jovens só pelos parâmetros das gerações anteriores.
E) O texto fala em competências valorizadas, não em jovens mais preparados que os das outras gerações. É uma afirmação exagerada.

Macete: quando a alternativa exagera (“mais preparados”, “principalmente”), desconfie.'),
  ('319873be', 'Gabarito E.

A questão pede o trecho em que os dois personagens pensam de forma diferente. O parágrafo 6 mostra isso: ela só falava a língua da floresta, e ele só sabia ouvir a língua do palácio.

Por que as outras não servem:
A) Mostra a corça sendo surpreendida pelos caçadores. Não há diferença de mundo entre os dois.
B) Mostra o conflito do príncipe, que quer amar e matar a mesma mulher-corça. É contraditório, mas não mostra os dois entendimentos de mundo.
C) Mostra a corça alerta ao barulho, uma ação dela, sem contrastar com o príncipe.
D) Mostra a caçada e a tentativa de segurar a corça ferida. São ações, não diferenças de entendimento.

Macete: procure o trecho em que os dois não se entendem, não o trecho em que se apaixonam.'),
  ('94605983', 'Gabarito E: concepção – dimensão – caos.

Linha 03: “uma concepção abrangente de bem comum”. Concepção se escreve com ç e s: con-ce-p-ção.
Linha 04: “dimensão de desenvolvimento humano e social”. Dimensão se escreve com s: di-men-são.
Linha 23: “no caos normativo e institucional”. Caos se escreve com o s final, sem u.

As outras trocam ç por s (A, B e C), ou usam “caus” ou “dimenção”, que não existem na ortografia oficial. Confira as grafias no Vocabulário Ortográfico da Língua Portuguesa (VOLP), da Academia Brasileira de Letras.'),
  ('2da4967b', 'Gabarito C.

Em “indevida”, o prefixo in- exprime negação: in- + devida = não devida. Essa é a única alternativa em que a palavra tem prefixo de negação.

Por que as outras não servem:
A) “verificação” não tem prefixo de negação.
B) em “instrumentos”, o in- não nega nada. A palavra é instrumento com o s do plural. É a pegadinha mais comum.
D) em “exploração”, o ex- indica movimento para fora, não negação.
E) em “retirada”, o re- indica movimento ou repetição, não negação.

Macete: se você tira o prefixo e a palavra continua com sentido oposto, ele é de negação (in- em “indevida”, a- em “amoral”).'),
  ('b11cf21d', 'Gabarito B.

Na frase dada, “que” é conjunção integrante: liga a oração “parecia perigoso” ao verbo “respondeu”, completando o sentido dele.

Em B, “que falaram à CNN” é pronome relativo: retoma “especialistas jurídicos” e exerce a função de sujeito de “falaram”. Por isso é a resposta.

Nas outras alternativas, “que” também é conjunção integrante, como na frase do enunciado (A, C, D e E).

Macete: se dá para trocar por “o qual” ou “a qual” e o “que” retoma um termo anterior, é pronome relativo. Se ele só liga uma oração que completa o verbo, é conjunção integrante.')
) as v(pid, txt)
where left(q.id::text, 8) = v.pid and q.subject ilike '%portugu%' and coalesce(btrim(q.explanation), '') = '';
