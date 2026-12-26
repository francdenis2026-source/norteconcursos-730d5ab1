UPDATE study_materials SET body_md=body_md || '

## O que é equivalência lógica, em miúdos

Duas frases são **equivalentes** quando têm sempre o mesmo valor (as duas V ou as duas F) em toda situação possível — dizem a mesma coisa com outras palavras. A **negação** é o oposto: os valores são sempre contrários, nunca iguais. Confirme sempre pela tabela-verdade, linha por linha; não basta "parecer" a mesma frase.

**Vera Fischer (V, F):** jeito de lembrar que ''se p, então q'' só é falsa num único caso — a primeira parte acontece (V) e a segunda não acontece (F). Todo o resto desta seção é testado contra essa única linha falsa.

### MANÉ e NEYMAR: os dois macetes da condicional

- **MANÉ** (MAntém a 1ª E NEga a 2ª): é a **negação** de ''se p, então q''. Exemplo: negar ''Se estudo, então passo'' dá ''Estudo e não passo'' (p ∧ ¬q).
- **NEYMAR** (NEga a 1ª OU MAntém a 2ª): é uma **equivalência**, não a negação — diz a mesma coisa que a frase original com outras palavras. Exemplo: ''Se estudo, então passo'' equivale a ''Não estudo ou passo'' (¬p ∨ q).

### Armadilha de prova: recíproca e inversa

A partir de ''Se estudo, então passo'' (p → q), a banca costuma oferecer duas fórmulas parecidas que **não são nem equivalentes, nem a negação**:

- **Recíproca** (q → p): só inverte a ordem, sem negar nada — ''Se passo, então estudei''. Parece razoável, mas não decorre logicamente da frase original.
- **Inversa** (¬p → ¬q): só nega as duas partes, sem inverter a ordem — ''Se não estudo, então não passo''. Mesmo problema.

A única reescrita que de fato equivale à original, além do NEYMAR, é a **contrapositiva** (¬q → ¬p, nega e inverte as duas ao mesmo tempo): ''Se não passo, então não estudei''.

**Como cai em prova:** a banca troca p → q por uma dessas quatro fórmulas e pergunta se "equivale" ou "é a negação". Risque mentalmente "se... então", separe as duas partes e aplique a receita certa antes de responder — nunca decore a aparência da frase.

**Pratique com o interruptor:** no Estudo visual, em Laboratório de lógica e matemática, as áreas "Negação" e "Fórmulas equivalentes" deixam ligar e desligar p e q e ver a tabela comparando cada uma dessas fórmulas ao vivo.
',quiz=quiz || '[{"q":"A partir de “Se estudo, então passo”, a frase “Se passo, então estudei” (a recíproca) é logicamente equivalente à original.","a":false,"why":"Errado. A recíproca só inverte a ordem, sem negar nada, e não decorre logicamente da condicional original — é uma armadilha clássica de prova."},{"q":"A negação de “Se estudo, então passo” é “Estudo e não passo” (mantém a primeira e nega a segunda).","a":true,"why":"Certo. É o macete MANÉ: a condicional só é falsa quando a primeira parte é verdadeira e a segunda é falsa, então a negação descreve exatamente essa situação."}]'::jsonb,updated_at=now() WHERE slug='rlm-acervo-logica-proposicional' AND content_status='active' AND body_md NOT LIKE '%## O que é equivalência lógica, em miúdos%';
