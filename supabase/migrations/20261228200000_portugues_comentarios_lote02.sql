-- Português, lote 02: comentário em questões oficiais que estavam sem explicação (provas sem texto de apoio).
-- Só preenche onde o comentário está vazio. Gabaritos não mudam.
update public.board_exam_questions q set explanation = v.txt
from (values
  ('049461b9', 'Gabarito C (2 – 1 – 2 – 1).

Pelo Manual de Redação da Presidência da República, o fecho "Respeitosamente" vai para o Presidente e para autoridades de hierarquia superior. "Atenciosamente" vai para autoridades de hierarquia inferior ou de mesmo nível.

Ordem da coluna B: Presidente (2); hierarquia inferior (1); hierarquia superior (2); mesma hierarquia (1).

Macete: quem está acima do remetente recebe "Respeitosamente"; quem está abaixo ou no mesmo nível recebe "Atenciosamente".'),
  ('05730167', 'Gabarito C.

"Se tivesse que fazê-lo, uma vez mais eu o faria" está com a pontuação correta: a oração condicional deslocada vem isolada por vírgula.

Por que as outras estão erradas:
B) A vírgula separa sujeito e verbo ("Pessoas felizes, não acreditam"), o que não se faz.
D) A vírgula antes de "e mais" separa termos ligados pela conjunção, sem necessidade.

Macete: não se separa sujeito do verbo com vírgula.'),
  ('1c0a824d', 'Gabarito E.

"Vossa Excelência" é o tratamento para altas autoridades, como presidentes, governadores e ministros.

Erros nas outras: A) Vossa Santidade é usada para o papa, não para santos. B) Vossa Reverência é usada para religiosos, não para ministros. C) Vossa Alteza é usada para príncipes. D) Vossa Senhoria é de uso geral para autoridades e pessoas em geral, não para pessoas íntimas.

Macete: quanto maior o cargo, mais solene o tratamento.'),
  ('1ff937fd', 'Gabarito C.

A inferência é inadequada porque o texto diz só que muitas pessoas vivem nas favelas. Não dá para deduzir que as favelas sejam lugares aprazíveis: isso é uma opinião sem base na primeira frase.

Macete: inferência correta é a que a frase permite concluir. Se for preciso acrescentar um juízo de valor, a dedução está errada.'),
  ('26d02fd6', 'Gabarito A.

"Levantei-me, comi, dormi: eis um dia de vida" conta uma sequência de ações no tempo. Isso é narração.

Por que as outras não são narração: B, C, D e E são máximas e afirmações gerais, sem ação ocorrendo no tempo.

Macete: narração tem alguém que faz algo, em ordem de tempo.'),
  ('297fa941', 'Gabarito E.

Erro da alternativa E: "ajoelhou-se a pé da imagem" deveria ser "aos pés da imagem", que indica proximidade.

Os usos corretos: "ao pé da serra" (junto à serra), "em pé" (erguido), "de pé" (posição) e "a pé" (andando).

Macete: "a pé" é andar; "aos pés" é junto a algo; "de pé" e "em pé" são posição vertical.'),
  ('32999d27', 'Gabarito B.

"Facilitar o acesso..., incentivar denúncias e reforçar o apoio..." completa o verbo de ligação de "o objetivo é". Por isso é oração subordinada substantiva predicativa reduzida de infinitivo.

Por que as outras estão erradas:
A) Seria subjetiva se fosse o sujeito de um verbo, como em "é bom facilitar...".
C) Final responde à pergunta "para quê?" e é adverbial.
D) Consecutiva indica consequência.
E) Adjetiva modificaria um substantivo, e aqui não há substantivo modificado.

Macete: se a oração completa "o objetivo é...", ela é predicativo.'),
  ('37821ad6', 'Gabarito B.

"Já disseram que nada parece interessante quando é nosso" relata uma fala com verbo de dizer seguido de "que". É discurso indireto.

As outras são frases diretas, sem verbo de dizer introduzindo uma fala.

Macete: discurso indireto = verbo de dizer + "que".'),
  ('37d01085', 'Gabarito C (2 – 1 – 2 – 1).

Pelo Manual de Redação da Presidência da República, o fecho "Respeitosamente" vai para o Presidente e para autoridades de hierarquia superior. "Atenciosamente" vai para autoridades de hierarquia inferior ou de mesmo nível.

Ordem da coluna B: Presidente (2); hierarquia inferior (1); hierarquia superior (2); mesma hierarquia (1).

Macete: quem está acima do remetente recebe "Respeitosamente"; quem está abaixo ou no mesmo nível recebe "Atenciosamente".'),
  ('3ebf9da4', 'Gabarito A.

Segundo o Manual de Redação da Presidência da República (2018), decreto é ato administrativo de competência exclusiva do Chefe do Poder Executivo, destinado a prover situações gerais ou individuais.

Por que as outras estão erradas:
B) Decreto não tem força de lei. Quem tem força de lei é a própria lei.
C) Não depende de autorização do Legislativo.
D) Anuência a projeto de lei é sanção ou veto, não decreto.
E) Instruções sobre organização e funcionamento de serviços são de ministros ou autoridades, por portaria ou instrução, não decreto.

Macete: decreto é ato do Chefe do Executivo; portaria é de ministro ou autoridade.'),
  ('47aef65b', 'Gabarito C (a frase está incorreta).

Em "costuma-se preceder o feminicídio", o termo "o feminicídio" é o objeto direto de "preceder", e a frase está na voz ativa com sujeito indeterminado (o "se" é índice de indeterminação). Não é passiva sintética, que tem sujeito paciente concordando com o verbo.

Por que as outras estão certas:
A) Na voz ativa, "diferentes formas de violência" pratica a ação de preceder.
B) "Por diferentes formas de violência" é o agente da passiva, introduzido pela preposição "por".
D) "Ser precedido" é locução passiva analítica: verbo auxiliar + particípio.
E) "O feminicídio" é o sujeito paciente, que sofre a ação do verbo.

Macete: na passiva sintética o "se" acompanha o verbo que concorda com o sujeito. Se o termo é objeto direto sem sujeito, é voz ativa.'),
  ('5bea41ef', 'Gabarito D.

No discurso indireto, a fala é relatada por um verbo de dizer seguido de "que": "Já foi dito que dinheiro disponível é uma lâmpada de Aladim".

Por que as outras estão erradas: A, B, C e E são frases diretas, ditas pelo próprio autor, sem verbo de dizer introduzindo uma fala.

Macete: verbo de dizer (dizer, afirmar, perguntar) + "que" = discurso indireto.'),
  ('5c7a510a', 'Gabarito B.

"Oferta" é presente, algo dado com generosidade. "Oferenda" é o que se oferece em homenagem ou a uma divindade. Como o posto de líder foi um presente, "oferta" é o termo adequado.

Macete: oferta = presente; oferenda = oferecimento religioso.'),
  ('655c33b8', 'Gabarito E.

Antes de possessivo feminino ("nossa felicidade") o acento grave é opcional: pode-se escrever "à nossa" ou "a nossa".

Nas outras, a crase é obrigatória: A) "à mercê" (locução); B) "à custa" (locução); C) "à noite" (locução de tempo); D) "à mente" (regência de "vir").

Macete: crase antes de possessivo feminino é opcional.'),
  ('65c071c8', 'Gabarito A.

"Ainda que a arte os tenha" é oração concessiva: admite um obstáculo sem impedir o que se afirma.

Por que as outras não são concessivas: B) "pois" é causal explicativa; C) não tem conectivo de concessão; D) "depois que" é temporal; E) "quanto mais... tanto mais" é proporcional.

Macete: "ainda que", "embora", "mesmo que" = concessiva.'),
  ('748bb126', 'Gabarito E.

"Vossa Excelência" é o tratamento para altas autoridades, como presidentes, governadores e ministros.

Erros nas outras: A) Vossa Santidade é usada para o papa, não para santos. B) Vossa Reverência é usada para religiosos, não para ministros. C) Vossa Alteza é usada para príncipes. D) Vossa Senhoria é de uso geral para autoridades e pessoas em geral, não para pessoas íntimas.

Macete: quanto maior o cargo, mais solene o tratamento.'),
  ('7888cf7d', 'Gabarito C (2 – 1 – 2 – 1).

Pelo Manual de Redação da Presidência da República, o fecho "Respeitosamente" vai para o Presidente e para autoridades de hierarquia superior. "Atenciosamente" vai para autoridades de hierarquia inferior ou de mesmo nível.

Ordem da coluna B: Presidente (2); hierarquia inferior (1); hierarquia superior (2); mesma hierarquia (1).

Macete: quem está acima do remetente recebe "Respeitosamente"; quem está abaixo ou no mesmo nível recebe "Atenciosamente".'),
  ('81e57cd7', 'Gabarito E.

Erro da alternativa E: "ajoelhou-se a pé da imagem" deveria ser "aos pés da imagem", que indica proximidade.

Os usos corretos: "ao pé da serra" (junto à serra), "em pé" (erguido), "de pé" (posição) e "a pé" (andando).

Macete: "a pé" é andar; "aos pés" é junto a algo; "de pé" e "em pé" são posição vertical.'),
  ('9517b874', 'Gabarito A.

Segundo o Manual de Redação da Presidência da República (2018), decreto é ato administrativo de competência exclusiva do Chefe do Poder Executivo, destinado a prover situações gerais ou individuais.

Por que as outras estão erradas:
B) Decreto não tem força de lei. Quem tem força de lei é a própria lei.
C) Não depende de autorização do Legislativo.
D) Anuência a projeto de lei é sanção ou veto, não decreto.
E) Instruções sobre organização e funcionamento de serviços são de ministros ou autoridades, por portaria ou instrução, não decreto.

Macete: decreto é ato do Chefe do Executivo; portaria é de ministro ou autoridade.'),
  ('9c89a521', 'Gabarito C (2 – 1 – 2 – 1).

Pelo Manual de Redação da Presidência da República, o fecho "Respeitosamente" vai para o Presidente e para autoridades de hierarquia superior. "Atenciosamente" vai para autoridades de hierarquia inferior ou de mesmo nível.

Ordem da coluna B: Presidente (2); hierarquia inferior (1); hierarquia superior (2); mesma hierarquia (1).

Macete: quem está acima do remetente recebe "Respeitosamente"; quem está abaixo ou no mesmo nível recebe "Atenciosamente".'),
  ('a1a833d8', 'Gabarito B.

"Quem vive sozinho não conversa" equivale a "o solitário": a oração substantiva é substituída por um substantivo de mesmo sentido.

Por que as outras estão erradas:
A) Quem não escuta não é necessariamente surdo-mudo.
C) Quem não se casou é solteiro; viúvo é quem perdeu o cônjuge.
D) Quem vive pedindo na rua é mendigo, não desempregado.
E) Quem vive de herança não é preguiçoso.

Macete: confira se o substantivo tem exatamente o sentido da oração.'),
  ('a8ddba50', 'Gabarito B.

O pronome "me" em "pareciam-me luxuosas" é objeto indireto. A frase continua correta sem ele: "pareciam luxuosas".

Por que as outras estão erradas:
A) "Os indivíduos" é o antecedente do pronome "que", que é o sujeito de "sentavam" e "acocoravam".
C) Em "no de Amaro", o termo elíptico é "gibão", não "pai".
D) A crase vem da preposição "a" com o artigo "a" de "chita", não do gênero de "sinhá Leopoldina".
E) "O" retoma "meu pai", e não "o poder".

Macete: confira a qual termo o pronome retoma.'),
  ('a96f721a', 'Gabarito B.

"Oferta" é presente, algo dado com generosidade. "Oferenda" é o que se oferece em homenagem ou a uma divindade. Como o posto de líder foi um presente, "oferta" é o termo adequado.

Macete: oferta = presente; oferenda = oferecimento religioso.'),
  ('af130e24', 'Gabarito C.

"Mesa arranhada": o adjetivo "arranhada" indica o estado em que a mesa ficou depois de uma ação. É adjetivo de estado.

Por que as outras não indicam estado:
A) "Feliz" indica qualidade do país.
B) "Alto" indica característica física.
D) "Importado" indica origem.
E) "Presidencial" indica relação com o presidente.

Macete: adjetivo de estado costuma vir de verbo no particípio e descreve como o ser ficou depois de uma ação.'),
  ('bb1844c6', 'Gabarito A.

Segundo o Manual de Redação da Presidência da República (2018), decreto é ato administrativo de competência exclusiva do Chefe do Poder Executivo, destinado a prover situações gerais ou individuais.

Por que as outras estão erradas:
B) Decreto não tem força de lei. Quem tem força de lei é a própria lei.
C) Não depende de autorização do Legislativo.
D) Anuência a projeto de lei é sanção ou veto, não decreto.
E) Instruções sobre organização e funcionamento de serviços são de ministros ou autoridades, por portaria ou instrução, não decreto.

Macete: decreto é ato do Chefe do Executivo; portaria é de ministro ou autoridade.'),
  ('bb550abf', 'Gabarito A.

Ofício é comunicação formal entre autoridades da mesma categoria ou de inferior para superior hierárquico. Está correta.

Por que as outras estão erradas:
B) Memorando é comunicação interna entre setores, não petição.
C) Requerimento é pedido formal. Narração de fatos vistos é relato.
D) Relatório expõe atividades ou fatos. Opinião fundamentada é parecer.
E) Parecer é opinião técnica fundamentada, não nota diplomática.

Macete: parecer é opinião; relatório é relato.'),
  ('c5119add', 'Gabarito B.

"Muitas pessoas haviam abraçado a causa animal" está correta: o verbo concorda com o sujeito.

Erros: A) "queriam terem" deve ser "queriam ter". C) "Houveram" deve ser "houve" (haver no sentido de existir fica no singular). D) "Fazem dois meses" deve ser "faz" (tempo decorrido é impessoal). E) "sentia" deve ser "sentiam", porque o sujeito é composto.

Macete: haver no sentido de existir e indicar tempo decorrido ficam no singular.'),
  ('cd3cad3f', 'Gabarito A.

"Ainda que a arte os tenha" é oração concessiva: admite um obstáculo sem impedir o que se afirma.

Por que as outras não são concessivas: B) "pois" é causal explicativa; C) não tem conectivo de concessão; D) "depois que" é temporal; E) "quanto mais... tanto mais" é proporcional.

Macete: "ainda que", "embora", "mesmo que" = concessiva.'),
  ('cfa6b428', 'Gabarito B.

Em "Perdoar é cristão, mas esquecer é de sem-vergonha" não há palavras de sentido oposto.

As outras têm antônimos: A) amigo/inimigo; C) novo/antigo; D) próprio/alheio; E) odiar/amar.

Macete: procure pares de sentidos contrários.'),
  ('d285ca2d', 'Gabarito D.

"Deixou desarrumada a sala" não tem ambiguidade: o sujeito é claro e "desarrumada" concorda com "sala".

Por que as outras são ambíguas:
A) Não se sabe se o aluno era o errado ou se a professora errou ao expulsá-lo.
B) "Futebol inglês" pode ser o futebol da Inglaterra ou um jogador inglês.
C) "Enjoado" pode ser nauseado ou mal-humorado.
E) "Rápido" pode ser advérbio (rapidamente) ou adjetivo (veloz).

Macete: se a frase admite duas leituras, ela é ambígua.'),
  ('d61e5559', 'Gabarito D.

"Deixou desarrumada a sala" não tem ambiguidade: o sujeito é claro e "desarrumada" concorda com "sala".

Por que as outras são ambíguas:
A) Não se sabe se o aluno era o errado ou se a professora errou ao expulsá-lo.
B) "Futebol inglês" pode ser o futebol da Inglaterra ou um jogador inglês.
C) "Enjoado" pode ser nauseado ou mal-humorado.
E) "Rápido" pode ser advérbio (rapidamente) ou adjetivo (veloz).

Macete: se a frase admite duas leituras, ela é ambígua.'),
  ('dc99132f', 'Gabarito E.

A forma indicada está errada. "Não se trata das importações, mas das exportações" usa palavras de sentido oposto (antônimos) ligadas por "mas", que marca contraste. Não é utilização de palavras de sentido próximo.

Os outros casos estão certos: enumeração (A), elemento informativo acidental (B), quantificação precisa (C) e nome próprio (D).

Macete: "não... mas" marca contraste, não sinonímia.'),
  ('e083646f', 'Gabarito A.

Segundo o Manual de Redação da Presidência da República (2018), decreto é ato administrativo de competência exclusiva do Chefe do Poder Executivo, destinado a prover situações gerais ou individuais.

Por que as outras estão erradas:
B) Decreto não tem força de lei. Quem tem força de lei é a própria lei.
C) Não depende de autorização do Legislativo.
D) Anuência a projeto de lei é sanção ou veto, não decreto.
E) Instruções sobre organização e funcionamento de serviços são de ministros ou autoridades, por portaria ou instrução, não decreto.

Macete: decreto é ato do Chefe do Executivo; portaria é de ministro ou autoridade.'),
  ('ff26699a', 'Gabarito B.

Em "Prazos largos para pagamento são fáceis de aceitar, pois a imaginação os faz infinitos", "cômodos" não substitui "infinitos". A troca muda o sentido: a imaginação torna os prazos sem fim, e não cômodos.

As outras trocas mantêm o sentido: "recupera" (A), "responder" (C), "conselheiros" (D) e "hodierno", que significa atual (E).

Macete: troque por sinônimo só se o sentido da frase continuar igual.')
) as v(pid, txt)
where left(q.id::text, 8) = v.pid and q.subject ilike '%portugu%' and coalesce(btrim(q.explanation), '') = '';
