import type { TableInfos } from "./index";

export const INFOS: TableInfos = {
  rl_prop: {
    "Teste rápido": {
      "Negue: \"Algum aluno faltou\".": ["Para negar “algum”, é preciso dizer que não existe nem um caso. Por isso a negação usa “nenhum”.", "Negação de “algum réu confessou”: “nenhum réu confessou”."],
      "V e F dá quanto?": ["O “e” só é verdadeiro quando as duas partes são verdadeiras. Basta uma falsa para tudo ficar falso.", "“Tenho RG e CPF.” Se falta o CPF, a frase é falsa."],
      "V ou F dá quanto?": ["No “ou”, basta uma parte verdadeira. Só é falso quando as duas são falsas.", "“Levo RG ou CNH.” Levou só o RG: a frase é verdadeira."],
    },
    "Ponto": {
    "~(p ∧ q)": ["Negar o “e”: troque por “ou” e negue as duas partes.", "Negação de “estudo e trabalho”: “não estudo ou não trabalho”."],
    "~(p ∨ q)": ["Negar o “ou”: troque por “e” e negue as duas partes.", "Negação de “chove ou venta”: “não chove e não venta”."],
    "~(todo)": ["Basta um caso contrário. Não troque por “nenhum”.", "Negação de “todo agente é formado”: “algum agente não é formado”."],
    "~(algum)": ["Se nem um caso existe, é “nenhum”.", "Negação de “algum réu fugiu”: “nenhum réu fugiu”."],
  } },
  rl_cond: {
    "Teste rápido": {
      "F → F é verdadeiro ou falso?": ["O “se… então” só é falso em um caso: a primeira parte verdadeira e a segunda falsa. Nos outros três, é verdadeiro.", "“Se chover, levo guarda-chuva.” Não choveu e não levei: não descumpri nada."],
      "Negação de p → q?": ["Para negar, mantenha a primeira parte e negue a segunda, com “e” no meio. Não se usa “se” na negação.", "Negação de “se estudo, passo”: “estudo e não passo”."],
      "\"p → q\" equivale a \"~q → ~p\"?": ["Essa é a contrapositiva: inverta a ordem e negue as duas partes. As duas frases dizem o mesmo.", "“Se é policial, é servidor” equivale a “se não é servidor, não é policial”."],
    },
    "Ponto": {
    "p → q falsa": ["O “se… então” só é falso quando a promessa é quebrada: a primeira parte acontece e a segunda não.", "“Se eu passar, faço festa”: só menti se passei e não fiz."],
    "Negação": ["Mantenha a primeira e negue a segunda, com “e” no meio.", "Negação de “se chove, molha”: “chove e não molha”."],
    "Equivalências": ["Duas formas de dizer o mesmo: inverter negando as duas, ou negar a primeira e usar “ou”.", "“Se é cão, late” = “se não late, não é cão” = “não é cão ou late”."],
    "p ↔ q": ["O “se e somente se” é verdadeiro quando as duas partes têm o mesmo valor.", "Falsa com falsa dá verdadeiro."],
  } },
  rl_conj: {
    "Teste rápido": {
      "Quantos subconjuntos tem um conjunto de 3 elementos?": ["Cada elemento pode entrar ou ficar fora: duas escolhas por elemento. Com 3 elementos, 2 × 2 × 2 = 8. Entram na conta o conjunto vazio e o próprio conjunto.", "{a, b} tem 4 subconjuntos: vazio, {a}, {b} e {a, b}."],
      "Fórmula da união de dois conjuntos?": ["Quem está nos dois conjuntos foi contado duas vezes, por isso se desconta a interseção uma vez.", "20 leem jornal, 15 leem revista e 5 leem os dois: 20 + 15 − 5 = 30 pessoas."],
    },
    "Ponto": {
    "União": ["Junta os dois grupos e desconta quem foi contado duas vezes.", "10 falam inglês, 8 espanhol e 3 os dois: 10 + 8 − 3 = 15 pessoas."],
    "Só A": ["Tira de A quem também está em B.", "10 falam inglês e 3 falam os dois: só inglês, 7."],
    "Subconjuntos": ["Cada elemento pode entrar ou não, então dobra a cada um.", "Conjunto com 3 elementos: 2 × 2 × 2 = 8 subconjuntos."],
  } },
  rl_comb: {
    "Teste rápido": {
      "Anagramas de CASA?": ["São 4 letras, então 4! = 24 ordens. Como o A aparece duas vezes, trocar um pelo outro não muda nada: divide-se por 2!.", "BOTA não repete letra: 4! = 24. CASA repete o A: 24 ÷ 2 = 12."],
      "Probabilidade de duas caras em duas moedas?": ["Uma moeda não influencia a outra. Quando se quer que as duas coisas aconteçam, multiplicam-se as chances.", "São 4 resultados possíveis: CC, CK, KC e KK. Só um tem duas caras: 1 em 4."],
    },
    "Situação": {
      "Fila com todos": ["Todos entram e só muda a ordem: é permutação.", "3 pessoas em fila: 3 × 2 × 1 = 6."],
      "Presidente e vice entre 8": ["Os cargos são diferentes, então a ordem importa: é arranjo.", "Ana presidente e Bia vice é diferente de Bia presidente e Ana vice."],
      "Comissão de 3 entre 8": ["Todos têm a mesma função, então a ordem não importa: é combinação.", "Ana, Bia e Caio formam a mesma comissão que Caio, Ana e Bia."],
      "Anagramas de PENAL": ["São trocas de posição de letras diferentes: permutação simples.", "SOL tem 3! = 6 anagramas."],
      "Anagramas de ARARA": ["Letras repetidas não criam palavra nova. Por isso se divide pelo fatorial das repetições.", "ANA: 3! ÷ 2! = 3 anagramas."],
    },
    "Ponto": {
      "Arranjo": ["Escolhe parte do grupo, e trocar a ordem muda o resultado.", "1º, 2º e 3º lugar de uma corrida."],
      "Combinação": ["Escolhe parte do grupo, e trocar a ordem não muda nada.", "Escolher 2 colegas para um plantão."],
      "Permutação": ["Usa todos e só troca a ordem.", "Arrumar 4 livros na estante: 4! = 24."],
      "Probabilidade": ["Divide os casos que interessam por todos os casos possíveis.", "Tirar 6 no dado: 1 em 6."],
    },
  },
  rl_seq: {
    "Teste rápido": {
      "Termo geral da PA?": ["Na PA, soma-se sempre o mesmo número, a razão (r). Para chegar ao termo n, somam-se n − 1 razões ao primeiro termo.", "3, 7, 11… tem r = 4. O 10º termo é 3 + 9 × 4 = 39."],
      "Sequência 1, 1, 2, 3, 5, 8: qual o próximo?": ["Na sequência de Fibonacci, cada número é a soma dos dois anteriores.", "5 + 8 = 13. O seguinte seria 8 + 13 = 21."],
    },
    "Ponto": {
    "Calendário": ["Os dias da semana se repetem de 7 em 7. Divida e use o resto.", "Hoje é segunda. Daqui a 30 dias: 30 ÷ 7 deixa resto 2, então quarta."],
    "PA": ["De um termo para o outro, soma-se sempre o mesmo valor.", "2, 5, 8, 11: razão 3."],
    "PG": ["De um termo para o outro, multiplica-se sempre pelo mesmo valor.", "2, 6, 18, 54: razão 3."],
    "Bissexto": ["Ano comum avança 1 dia da semana. Se 29 de fevereiro estiver no meio, avança 2.", "1º de março de 2027 é segunda; em 2028, bissexto, cai na quarta."],
  } },
  rl_pct: {
    "Teste rápido": {
      "Aumento de 20% seguido de outro de 20% dá quanto?": ["O segundo aumento incide sobre o valor que já subiu. Por isso não se somam as porcentagens: multiplicam-se os fatores.", "R$ 100 vai a R$ 120 e depois a R$ 144: subiu 44%, e não 40%."],
      "Desconto de 25% sobre 80?": ["Tirar 25% é ficar com 75%. Multiplicar por 0,75 dá o preço final direto.", "25% de 80 é 20, e 80 − 20 = 60. É o mesmo resultado."],
    },
    "Ponto": {
    "Fator de aumento": ["Para aumentar, multiplique por 1 mais a taxa.", "Aumento de 20% em R$ 50: 50 × 1,20 = R$ 60."],
    "Fator de desconto": ["Para descontar, multiplique por 1 menos a taxa.", "Desconto de 20% em R$ 50: 50 × 0,80 = R$ 40."],
    "Sucessivos": ["Não some as porcentagens: multiplique os fatores.", "Sobe 10% e desce 10%: 1,10 × 0,90 = 0,99, uma perda de 1%."],
    "Inversa": ["Uma grandeza aumenta e a outra diminui na mesma proporção.", "4 pessoas fazem em 6 dias; 8 pessoas fazem em 3."],
  } },
  cont_pericia: {
    "Teste rápido": {
      "Quem pode ser perito contábil?": ["CRC é o Conselho Regional de Contabilidade. Perícia contábil é trabalho exclusivo do contador. Técnico, administrador ou economista não podem fazer.", "O juiz precisa apurar um desvio em uma empresa: nomeia um contador com registro ativo."],
      "Assistente técnico faz laudo?": ["O perito é nomeado pelo juiz e faz o laudo. O assistente é escolhido por uma das partes e dá a opinião técnica dele no parecer.", "O banco discorda do laudo do perito. O assistente do banco escreve um parecer com os motivos."],
      "Notas explicativas são obrigatórias?": ["Elas explicam o que os números sozinhos não mostram, como critérios usados e riscos. Fazem parte do conjunto, mas não são um quadro separado de valores.", "O balanço mostra uma dívida. A nota explica o prazo, os juros e a garantia."],
    },
    "Quem": {
      "Perito (do juízo)": ["É o especialista de confiança do juiz e deve ser imparcial.", "O juiz nomeia uma contadora para calcular o valor de uma dívida."],
      "Assistente técnico": ["É o especialista contratado por uma das partes para acompanhar a perícia.", "A empresa indica o próprio contador para conferir o laudo."],
    },
    "Ponto": {
      "Laudo": ["É o documento do perito do juízo, com a resposta às perguntas do processo.", "“A dívida atualizada é de R$ 10.000”, com os cálculos."],
      "Parecer": ["É o documento do assistente técnico, que concorda com o laudo ou discorda dele.", "“O laudo esqueceu dois pagamentos já feitos.”"],
      "Notas explicativas": ["São textos que completam e esclarecem os números das demonstrações.", "Uma nota explica como a empresa calculou a depreciação."],
      "Ética": ["O contador segue o código da profissão e guarda sigilo sobre o que sabe do cliente.", "Não pode comentar em público os dados da empresa que atende."],
    },
  },
  cont_mf: {
    "Teste rápido": {
      "Fórmula dos juros simples?": ["J é o juro, C é o capital, i é a taxa e t é o tempo. A taxa e o tempo precisam estar na mesma unidade.", "R$ 1.000 a 2% ao mês por 5 meses: 1.000 × 0,02 × 5 = R$ 100."],
      "Quanto é 10% ao mês composto em 2 meses?": ["Nos juros compostos, o segundo mês rende também sobre o juro do primeiro. Por isso passa de 20%.", "R$ 100 vira R$ 110 e depois R$ 121. Nos juros simples, seriam R$ 120."],
      "Rendimento de 10% com inflação de 10%: qual a taxa real?": ["Taxa real é o ganho acima da inflação. Se os preços subiram o mesmo tanto, o dinheiro compra a mesma coisa.", "R$ 100 viraram R$ 110, mas o produto também passou de R$ 100 para R$ 110. Não houve ganho."],
    },
    "Ponto": {
    "Simples": ["Os juros são sempre calculados sobre o valor inicial.", "R$ 100 a 10% ao mês por 2 meses: 10 + 10 = R$ 20 de juros."],
    "Composto": ["Os juros entram na conta do mês seguinte: juros sobre juros.", "R$ 100 a 10% por 2 meses: 110 e depois 121, ou R$ 21 de juros."],
    "Desconto comercial": ["É calculado sobre o valor escrito no título (N), e não sobre o que se recebe.", "Título de R$ 1.000, 2% ao mês, 3 meses antes: desconto de R$ 60."],
    "Taxa real": ["É o ganho depois de tirar a inflação. Divide-se, não se subtrai.", "Rendeu 10% com inflação de 5%: 1,10 ÷ 1,05 = 1,0476, ou cerca de 4,76%."],
  } },
  cont_dem: {
    "Teste rápido": {
      "Quais são as atividades da DFC?": ["A DFC mostra por onde o dinheiro entrou e saiu. Operacional é o dia a dia, investimento é comprar ou vender bens duráveis, financiamento é dinheiro de sócios e bancos.", "Vender mercadoria: operacional. Comprar máquina: investimento. Pegar empréstimo: financiamento."],
      "Compra de imobilizado à vista vai em qual atividade?": ["Imobilizado é o bem durável usado na empresa. Comprar esse bem é investir para produzir no futuro.", "A empresa compra um caminhão à vista por R$ 80 mil: sai R$ 80 mil na atividade de investimento."],
      "Regime de caixa é aceito pela contabilidade societária?": ["Pela competência, registra-se quando o fato acontece. Pelo caixa, só quando o dinheiro entra ou sai.", "Venda em dezembro, recebida em janeiro: pela competência, a receita é de dezembro."],
    },
    "Item": {
      "Deduções (impostos sobre venda, devoluções)": ["É o que sai da venda antes de ela ser considerada da empresa.", "Vendeu R$ 1.000, com R$ 100 de imposto: receita líquida de R$ 900."],
      "CMV (custo do que foi vendido)": ["É quanto custou a mercadoria que saiu, e não tudo o que foi comprado.", "Comprou 10 camisas e vendeu 6: só o custo das 6 entra."],
      "Despesas operacionais (aluguel, salário, energia)": ["São os gastos para manter a empresa funcionando.", "O aluguel da loja sai do lucro bruto."],
      "Imposto sobre o lucro": ["Só é calculado no fim, sobre o resultado, e não sobre a venda.", "Se houve prejuízo no período, em regra não há esse imposto."],
    },
    "Ponto": {
      "BP": ["Balanço patrimonial: uma foto dos bens, direitos e dívidas em um dia.", "Em 31/12, a empresa tinha R$ 50 mil no caixa e devia R$ 20 mil."],
      "DRE": ["Mostra se houve lucro ou prejuízo no período, como um filme do ano.", "Vendas de R$ 100 mil menos custos e despesas de R$ 80 mil: lucro de R$ 20 mil."],
      "DFC": ["Mostra só o dinheiro que entrou e saiu.", "Venda a prazo aparece na DRE agora e na DFC quando o cliente pagar."],
      "Lucro bruto": ["É o que sobra da venda depois de tirar o custo da mercadoria, antes das despesas.", "Receita líquida de R$ 900 menos CMV de R$ 400: R$ 500."],
    },
  },
  cont_conc: {
    "Teste rápido": {
      "Qual a equação fundamental?": ["Ativo é o que a empresa tem. Passivo é o que ela deve. Patrimônio líquido é o que sobra para os donos.", "Tem R$ 100 mil e deve R$ 60 mil: o patrimônio líquido é R$ 40 mil."],
      "Pagar uma dívida altera o PL?": ["Fato permutativo só troca valores, sem mudar a riqueza dos donos. Sai dinheiro, mas some uma dívida do mesmo valor.", "Tinha 100 e devia 40: PL de 60. Pagou 10: tem 90 e deve 30. O PL continua 60."],
      "O que é situação líquida nula?": ["Tudo o que a empresa tem é igual ao que ela deve. Não sobra nada para os donos.", "Bens e direitos de R$ 50 mil e dívidas de R$ 50 mil: PL zero."],
    },
    "Ponto": {
    "Equação": ["Tudo o que a empresa tem (ativo) veio de dívidas (passivo) ou dos donos (PL).", "Tem R$ 100 e deve R$ 40: o PL é R$ 60."],
    "Permutativo": ["Troca uma coisa por outra. A riqueza dos donos não muda.", "Comprar um computador à vista: sai dinheiro e entra um bem."],
    "Modificativo": ["Muda a riqueza dos donos, para mais ou para menos.", "Pagar a conta de luz do mês diminui o PL."],
    "Misto": ["Tem troca e mudança de riqueza ao mesmo tempo.", "Pagar uma dívida de R$ 100 com R$ 10 de juros: a dívida some, e os juros diminuem o PL."],
    "Passivo a descoberto": ["As dívidas são maiores do que tudo o que a empresa tem.", "Tem R$ 50 e deve R$ 80: o PL é R$ 30 negativo."],
  } },
  cont_escrit: {
    "Teste rápido": {
      "Como aumenta uma conta de passivo?": ["Conta de passivo e de PL aumenta por crédito e diminui por débito. Conta de ativo é o contrário.", "Comprou a prazo: credita Fornecedores, porque a dívida aumentou. Pagou: debita Fornecedores."],
      "Qual livro é obrigatório pela legislação comercial?": ["O Diário registra os fatos dia a dia, em ordem de data. O Razão organiza os mesmos dados por conta.", "Quer ver tudo o que ocorreu em 5 de maio: Diário. Quer ver só a conta Caixa: Razão."],
      "Saldo credor na conta Caixa indica o quê?": ["Não dá para tirar do caixa mais dinheiro do que existe nele. Se o saldo ficou credor, algo foi lançado errado ou ficou de fora.", "O caixa tinha R$ 500 e aparece um pagamento de R$ 800. Pode haver receita que não foi registrada."],
    },
    "Tipo de conta": {
      "Ativo (Caixa, Bancos, Estoque, Clientes, Móveis)": ["São bens e direitos. Quando entram, debita-se.", "Entrou dinheiro no caixa: débito em Caixa."],
      "Despesa (Salários, Aluguel, Energia)": ["É o gasto que reduz o resultado. Quando ocorre, debita-se.", "Aluguel do mês: débito em Despesa de aluguel."],
      "Passivo (Fornecedores, Empréstimos, Salários a pagar)": ["São as dívidas. Quando aumentam, credita-se.", "Comprou a prazo: crédito em Fornecedores."],
      "Patrimônio líquido (Capital social, Lucros)": ["É a parte dos donos. Quando aumenta, credita-se.", "O sócio colocou dinheiro: crédito em Capital social."],
      "Receita (Vendas, Serviços, Juros recebidos)": ["É o ganho que aumenta o resultado. Quando ocorre, credita-se.", "Venda à vista: débito em Caixa e crédito em Vendas."],
    },
    "Ponto": {
      "Natureza devedora": ["São contas que crescem com débito. “Devedora” aqui não quer dizer que alguém deve.", "Caixa com saldo devedor de R$ 500 é dinheiro disponível."],
      "Natureza credora": ["São contas que crescem com crédito.", "Fornecedores com saldo credor de R$ 300: a empresa deve R$ 300."],
      "Diário": ["Livro com todos os fatos, em ordem de data.", "Dia 5, compra; dia 6, venda; dia 7, pagamento."],
      "Razão": ["Livro separado por conta, para ver a história de cada uma.", "A página “Caixa” mostra todas as entradas e saídas de dinheiro."],
      "Partida dobrada": ["Todo fato é registrado em dois lados de mesmo valor.", "Compra à vista de R$ 100: débito de 100 em Estoque e crédito de 100 em Caixa."],
    },
  },
  cont_contas: {
    "Teste rápido": {
      "Provisão para férias é ativo ou passivo?": ["A cada mês trabalhado, o empregado ganha direito a uma parte das férias. A empresa já deve isso, mesmo sem ter pago.", "Em junho, o empregado tem 6/12 das férias. A empresa registra essa parte como obrigação."],
      "Estoques ficam em qual grupo?": ["Circulante é o que deve virar dinheiro ou ser usado no curto prazo. O estoque existe para ser vendido logo.", "Mercadoria na loja: ativo circulante. O prédio da loja: ativo não circulante."],
      "Contas de resultado vão para o balanço?": ["Contas de resultado são receitas e despesas. No fim do período, voltam a zero, e só o lucro ou prejuízo segue para o patrimônio líquido.", "Receitas de 100 e despesas de 70: a DRE mostra lucro de 30, e esses 30 vão para o PL."],
    },
    "Tipo de conta": {
      "Ativo": ["O que a empresa tem ou tem a receber.", "Dinheiro, estoque, contas de clientes."],
      "Despesa e custo": ["O que a empresa gasta para funcionar ou para produzir.", "Salário do escritório é despesa; matéria-prima usada na fábrica é custo."],
      "Passivo": ["O que a empresa deve a outras pessoas.", "Empréstimo do banco, conta do fornecedor."],
      "Patrimônio líquido": ["O que sobra para os donos depois de pagar as dívidas.", "Capital social e reservas de lucro."],
      "Receita": ["O que a empresa ganha com a atividade.", "Venda de mercadorias ou prestação de serviço."],
    },
    "Fato": {
      "Sócios integralizam R$ 10.000 em dinheiro": ["O dinheiro entra (débito em Caixa), e a parte dos donos cresce (crédito em Capital social).", "Teste: a empresa ficou com mais dinheiro, vindo dos sócios."],
      "Compra de mercadoria a prazo R$ 3.000": ["Entra mercadoria (débito) e nasce uma dívida (crédito). O caixa não mexe.", "Teste: ninguém pagou nada ainda."],
      "Pagamento ao fornecedor R$ 3.000": ["A dívida diminui (débito no passivo), e o dinheiro sai (crédito em Caixa).", "Teste: não é despesa, porque a compra já tinha sido registrada."],
      "Venda à vista R$ 5.000": ["O dinheiro entra (débito) e surge a receita (crédito).", "Falta ainda outro lançamento: a baixa do estoque pelo custo."],
      "Pagamento do aluguel R$ 800": ["Surge a despesa (débito), e o dinheiro sai (crédito).", "Aqui, diferente do pagamento ao fornecedor, a riqueza diminui."],
    },
    "Ponto": {
      "Patrimoniais": ["São as contas do balanço. O saldo passa para o ano seguinte.", "O dinheiro em caixa em 31/12 continua lá em 1º/1."],
      "Resultado": ["São receitas e despesas. No fim do período elas zeram para apurar lucro ou prejuízo.", "As vendas do ano novo começam a contar do zero."],
      "Retificadoras": ["Diminuem o valor do grupo em que estão, por isso têm saldo contrário.", "Veículo de R$ 50 mil com depreciação acumulada de R$ 10 mil: vale R$ 40 mil no balanço."],
      "Circulante": ["É o que vira dinheiro, ou precisa ser pago, em até 12 meses.", "Parcela que vence em 3 meses é circulante; a que vence em 3 anos, não."],
    },
  },
  cont_mov: {
    "Teste rápido": {
      "Fase em que o dinheiro entra no sistema financeiro?": ["Lavagem tem três fases: colocação, ocultação e integração. Na primeira, o dinheiro sujo entra no sistema.", "Depositar R$ 90 mil em várias partes pequenas para não chamar atenção."],
      "O que é RIF?": ["O COAF recebe avisos de bancos e outras empresas sobre operações estranhas. Se há indícios, faz o RIF e manda às autoridades.", "O RIF aponta depósitos incomuns. Ele ajuda a investigar, mas sozinho não prova o crime."],
      "Lavagem exige condenação anterior?": ["Infração antecedente é a que gerou o dinheiro sujo. Não é preciso que alguém já tenha sido condenado por ela.", "Há indícios fortes de tráfico, mas o autor não foi identificado. Quem lavou o dinheiro ainda pode responder."],
    },
    "Diferença": {
      "Cheque ou pagamento emitido e ainda não compensado": ["A empresa já anotou a saída, mas o banco ainda não descontou. Por isso se subtrai do extrato.", "Extrato de R$ 1.000 e cheque de R$ 200 a compensar: saldo real de R$ 800."],
      "Depósito em trânsito (feito, ainda não creditado)": ["O dinheiro foi depositado, mas o banco ainda não mostrou. Por isso se soma.", "Extrato de R$ 1.000 e depósito de R$ 300 em trânsito: R$ 1.300."],
      "Tarifa ou juros cobrados pelo banco": ["O banco já descontou, e quem não sabia era a empresa. O ajuste é no controle interno.", "Tarifa de R$ 30 no extrato: lance a saída de R$ 30."],
      "Crédito que o banco recebeu e a empresa ainda não registrou": ["O dinheiro já está na conta, mas não foi anotado. O ajuste é no controle interno.", "Um cliente pagou por Pix e ninguém lançou: registre a entrada."],
    },
    "Ponto": {
      "Fases da lavagem": ["Colocação: o dinheiro entra no sistema. Ocultação: passa por várias operações para apagar o rastro. Integração: volta com aparência legal.", "Depósitos pequenos, transferências entre empresas e, no fim, a compra de um imóvel."],
      "Sinais de alerta": ["São pistas, não provas. Mostram onde investigar.", "Dez depósitos de R$ 1.900 no mesmo dia, em vez de um de R$ 19.000."],
      "Sigilo bancário": ["Para ver os extratos na investigação, é preciso ordem do juiz. O relatório do COAF pode ser compartilhado.", "O RIF aponta a movimentação suspeita, e depois se pede a quebra do sigilo."],
      "Lei": ["É a lei da lavagem de dinheiro. Vale para dinheiro de qualquer infração penal.", "Esconder a origem do dinheiro de jogo ilegal também pode ser lavagem."],
    },
  },
  cont_banco: {
    "Teste rápido": {
      "Quem fiscaliza as instituições financeiras?": ["O Banco Central autoriza, acompanha e pune os bancos. O Conselho Monetário Nacional cria as regras gerais.", "Conselho faz a regra; Banco Central fiscaliza. Ações na bolsa são assunto da CVM."],
      "Depósito à vista é operação ativa ou passiva?": ["Olhe pelo lado do banco. Quando recebe depósito, passa a dever ao cliente: é passiva. Quando empresta, tem a receber: é ativa.", "Você deposita R$ 1.000: passiva. O banco lhe empresta R$ 1.000: ativa."],
      "Qual o limite do FGC por CPF e instituição?": ["O FGC devolve o dinheiro do cliente se o banco quebrar, até esse limite. A soma das contas no mesmo banco conta junto.", "Quem tem R$ 300 mil em um banco que quebrou recebe R$ 250 mil do fundo."],
    },
    "Ponto": {
    "CMN": ["Conselho Monetário Nacional: cria as regras. Não atende o público nem fiscaliza banco.", "Decide a meta de inflação e as diretrizes do crédito."],
    "BCB": ["Banco Central: executa as regras, autoriza e fiscaliza os bancos.", "Autoriza um novo banco a funcionar."],
    "CVM": ["Comissão de Valores Mobiliários: cuida do mercado de ações e outros títulos.", "Apura quem usou informação secreta para lucrar com ações."],
    "Ativa x passiva": ["Olhe pelo lado do banco. Ativa: ele empresta e tem a receber. Passiva: ele recebe depósito e fica devendo.", "Empréstimo ao cliente é ativa; depósito em poupança é passiva."],
  } },
  conceitos: {
    "Teste rápido": {
      "CEP é variável quantitativa?": ["O CEP usa números, mas só dá nome a um lugar. Não faz sentido somar nem tirar média.", "A média de dois CEPs não diz nada. A média de duas idades diz."],
      "Peso é discreto ou contínuo?": ["Contínuo é o que se mede e pode ter casas decimais. Discreto é o que se conta.", "Peso de 70,35 kg: contínuo. Número de filhos: discreto."],
    },
    "Ponto": {
    "População x amostra": ["População é o grupo inteiro; amostra é a parte estudada.", "Todos os policiais do Acre são a população; 200 entrevistados, a amostra."],
    "Qualitativa": ["Expressa qualidade. Nominal não tem ordem; ordinal tem.", "Tipo de crime é nominal; escolaridade é ordinal."],
    "Quantitativa": ["Expressa número. Discreta se conta; contínua se mede.", "Número de ocorrências é discreta; tempo de atendimento é contínua."],
  } },
  frequencias: {
    "Teste rápido": {
      "Gráfico de setores mostra o quê?": ["É o gráfico de pizza: o círculo é o total, e cada fatia é uma parte dele.", "De 100 ocorrências, 25 são furtos: a fatia do furto ocupa um quarto do círculo."],
      "Soma das frequências relativas?": ["Frequência relativa é a parte de cada grupo no total. Juntando todas as partes, volta-se ao total.", "40% furto, 35% roubo e 25% outros: soma 100%."],
    },
    "Ponto": {
    "Absoluta": ["É a contagem simples.", "Houve 18 furtos."],
    "Relativa": ["Compara a contagem com o total. Costuma vir em porcentagem.", "18 furtos em 40 crimes: 45%."],
    "Acumulada": ["Vai somando as anteriores.", "18 furtos e 10 roubos: até ali, 28."],
    "Histograma": ["Mostra dados contínuos em faixas. As barras ficam encostadas, diferente do gráfico de colunas.", "Quantas chamadas duraram de 0 a 5 minutos, de 5 a 10, e assim por diante."],
  } },
  tendencia: {
    "Teste rápido": {
      "Mediana de 1, 4, 6, 9?": ["Mediana é o valor do meio, com os dados em ordem. Se a quantidade é par, há dois no meio: tira-se a média deles.", "Em 1, 4, 9, o meio é 4. Em 1, 4, 6, 9, o meio fica entre 4 e 6: 5."],
      "Multiplicar os dados por 2 faz o quê com a média?": ["Se todos os valores dobram, a soma dobra, e a média também.", "2, 4 e 6 têm média 4. Dobrando, 4, 8 e 12 têm média 8."],
    },
    "Ponto": {
    "Média": ["Reparte o total por igual.", "2, 4 e 9: soma 15, dividida por 3, dá 5."],
    "Mediana": ["É o valor do meio depois de ordenar.", "2, 4 e 9: a mediana é 4."],
    "Moda": ["É o que mais se repete. Pode haver mais de uma ou nenhuma.", "2, 3, 3 e 7: a moda é 3."],
    "Extremos": ["Um valor muito alto ou baixo puxa a média, mas quase não mexe na mediana.", "Salários de 2, 2, 3 e 50 mil: a média é 14,25 mil, mas a mediana é 2,5 mil."],
  } },
  dispersao: {
    "Teste rápido": {
      "Desvio padrão é a raiz de quê?": ["A variância usa os desvios ao quadrado. A raiz desfaz o quadrado e volta à unidade dos dados.", "Variância de 25 reais²: desvio padrão de 5 reais."],
      "Multiplicar por 3 faz o quê com a variância?": ["O desvio padrão multiplica por 3. Como a variância é o quadrado dele, multiplica por 3² = 9.", "Variância 4 vira 36. O desvio padrão passa de 2 para 6."],
    },
    "Ponto": {
    "Amplitude": ["É a distância entre o maior e o menor valor.", "Idades de 20 a 65: amplitude 45."],
    "Variância": ["Mostra o quanto os valores se afastam da média, com os desvios ao quadrado.", "2 e 4 têm média 3: desvios −1 e 1, quadrados 1 e 1, variância 1."],
    "Desvio padrão": ["É a raiz da variância. Volta à unidade original e fica mais fácil de ler.", "Variância de 9 minutos²: desvio de 3 minutos."],
    "CV": ["Coeficiente de variação: compara a dispersão de grupos diferentes, em porcentagem.", "Média 50 e desvio 5: CV de 10%."],
  } },
  posicao: {
    "Teste rápido": {
      "Percentil 50 é o quê?": ["Percentil 50 é o ponto com metade dos dados abaixo e metade acima. A mediana é isso, e o Q2 também.", "Se o percentil 50 das notas é 60, metade da turma tirou até 60."],
      "O que mede Q3 − Q1?": ["Q1 separa os 25% menores, e Q3, os 25% maiores. A diferença mostra o quanto se espalha a parte do meio.", "Q1 = 20 e Q3 = 50: a metade central dos dados se espalha por 30."],
    },
    "Parecem iguais": {
      "Quartil × decil × percentil": ["Todos cortam os dados em ordem. Muda o número de partes.", "O 1º quartil é igual ao percentil 25."],
      "Mediana = Q2 = P50": ["São três nomes para o valor que deixa metade dos dados de cada lado.", "Em 1, 3 e 8, os três valem 3."],
      "Amplitude interquartílica": ["Mede o espaço ocupado pela metade central dos dados.", "Q1 = 20 e Q3 = 35: o resultado é 15."],
    },
    "Ponto": {
      "Q1, Q2, Q3": ["Três cortes que formam quatro partes iguais.", "Se Q1 é 5 minutos, 25% dos atendimentos levaram até 5 minutos."],
      "Decil": ["Nove cortes que formam dez partes.", "O 9º decil deixa 90% dos dados abaixo."],
      "Percentil": ["99 cortes que formam cem partes.", "Nota no percentil 80: você foi melhor que cerca de 80% dos candidatos."],
    },
  },
  probabilidade: {
    "Teste rápido": {
      "Probabilidade varia de quanto a quanto?": ["Zero é impossível e 1 é certo. Em porcentagem, vai de 0% a 100%.", "Tirar 7 em um dado comum: 0. Tirar um número de 1 a 6: 1. Resposta de 1,2 está errada."],
      "Eventos independentes: como calcular \"A e B\"?": ["Independentes: um não muda a chance do outro. Para os dois acontecerem, multiplicam-se as chances.", "Sair 6 no dado e cara na moeda: 1/6 × 1/2 = 1/12."],
    },
    "A situação": {
      "\"E\" no mesmo caminho (isto e depois aquilo)": ["As duas coisas precisam acontecer, então a chance diminui: multiplica-se.", "Duas caras seguidas: 1/2 × 1/2 = 1/4."],
      "\"OU\" entre caminhos separados (não acontecem juntos)": ["Serve um ou outro, então a chance aumenta: soma-se.", "Tirar 1 ou 2 no dado: 1/6 + 1/6 = 1/3."],
      "\"OU\" com parte comum (podem acontecer juntos)": ["Quem está nos dois grupos foi contado duas vezes. Tire uma.", "Dado par ou maior que 4: 3/6 + 2/6 − 1/6 = 4/6, porque o 6 está nos dois."],
      "\"Não\" ou \"pelo menos um\"": ["É mais fácil calcular o contrário e tirar de 1.", "Pelo menos uma cara em 2 moedas: 1 − 1/4 = 3/4."],
    },
    "Ponto": {
      "Complementar": ["É a chance de o fato não acontecer.", "Chance de chuva de 30%: chance de não chover, 70%."],
      "E (independentes)": ["Um fato não muda a chance do outro, por isso basta multiplicar.", "Moeda e dado: cara e 6 = 1/2 × 1/6 = 1/12."],
      "Ou (exclusivos)": ["Os fatos não podem ocorrer juntos, por isso basta somar.", "Um só dado não dá 1 e 2 ao mesmo tempo."],
      "Condicional": ["Já se sabe que B ocorreu, então o total passa a ser só B.", "Saiu par no dado. Chance de ser 6: 1 em 3, e não 1 em 6."],
    },
  },
  valor_esperado: {
    "Teste rápido": {
      "E(2X) se E(X) = 5?": ["E(X) é a média esperada de X. Se cada resultado dobra, a média também dobra: 2 × 5 = 10.", "Prêmio médio de R$ 5. Com o prêmio dobrado, a média é R$ 10."],
      "Valor esperado precisa ser um resultado possível?": ["Ele é uma média de muitas repetições, e não o resultado de uma vez.", "A média esperada de um dado é 3,5, e nenhum lado tem 3,5."],
    },
    "Ponto": {
    "Fórmula": ["Multiplique cada resultado pela sua chance e some tudo.", "Ganha R$ 10 com 50% e R$ 0 com 50%: o valor esperado é R$ 5."],
    "Linearidade": ["Se todos os valores são multiplicados e somados a um fixo, a média segue a mesma conta.", "E(X) = 5: para 2X + 3, o valor esperado é 13."],
  } },
  binomial: {
    "Teste rápido": {
      "Média da binomial?": ["n é o número de tentativas e p é a chance de sucesso em cada uma. Multiplicando, sai quantos sucessos se esperam.", "10 questões no chute, com 1/5 de chance: 10 × 1/5 = 2 acertos esperados."],
      "Variância da binomial?": ["1 − p é a chance de não dar certo. A variância mostra o quanto o resultado pode fugir da média.", "n = 10 e p = 0,2: 10 × 0,2 × 0,8 = 1,6."],
    },
    "Ponto": {
    "Fórmula": ["Escolhe em quais tentativas há sucesso e multiplica as chances de sucesso e de fracasso.", "2 caras em 3 moedas: 3 formas × 1/8 = 3/8."],
    "Média": ["É o número de sucessos que se espera.", "10 tentativas com 20% de chance: espera-se 2."],
    "Variância": ["Mostra o quanto o número de sucessos costuma variar.", "10 tentativas com 20%: 10 × 0,2 × 0,8 = 1,6."],
  } },
  poisson: {
    "Teste rápido": {
      "Média 3 por dia: λ para 2 dias?": ["λ é a média de ocorrências no período. Se o período muda, a média muda na mesma proporção.", "3 chamadas por dia: em 2 dias, 6. Em 1 semana, 21."],
      "Variância da Poisson?": ["Na Poisson, um só número, o λ, dá a média e a variância. É uma marca dessa distribuição.", "Média de 4 chamadas por hora: variância 4 e desvio padrão 2."],
    },
    "Ponto": {
    "Uso": ["Conta quantas vezes algo acontece em um intervalo de tempo ou espaço.", "Número de chamadas por hora em uma central."],
    "Média = variância": ["Só existe um número a saber, o λ, que serve para os dois.", "Média de 4 chamadas por hora: a variância também é 4."],
    "P(0)": ["É a chance de não acontecer nada no intervalo.", "Com λ = 2, a chance de nenhuma chamada é e⁻², cerca de 13,5%."],
  } },
  correlacao: {
    "Teste rápido": {
      "r = 0 significa nenhuma relação?": ["O r mede só relação em linha reta. Pode haver uma relação em curva, e o r continuar em zero.", "Calor demais e frio demais reduzem o rendimento. Há relação, mas em curva."],
      "r = 0,8: qual o r²?": ["Basta elevar ao quadrado: 0,8 × 0,8. O r² diz quanto da variação de Y a reta explica.", "r² = 0,64: a reta explica 64% da variação. Os outros 36% ficam sem explicação."],
    },
    "Ponto": {
    "r": ["Mede a força da ligação em linha reta entre duas variáveis. Nunca passa de 1 nem de −1.", "r = 0,9 é uma ligação forte; r = 0,1, muito fraca."],
    "Sinal": ["Positivo: sobem juntas. Negativo: uma sobe e a outra desce.", "Mais policiamento e menos furtos: sinal negativo."],
    "r²": ["Diz que parte da variação de uma é explicada pela outra.", "r = 0,8: r² = 0,64, ou 64%."],
    "Causa": ["Andar junto não prova que uma coisa causa a outra.", "Sorvete e afogamentos sobem juntos por causa do calor."],
  } },
  series: {
    "Teste rápido": {
      "Média móvel serve para quê?": ["Ela troca cada valor pela média dele com os vizinhos. As subidas e descidas curtas somem, e se vê o rumo geral.", "Furtos de 10, 16 e 13: a média do trio é 13."],
      "Índice 130 sobre base 100 indica quanto de aumento?": ["A base 100 é o ponto de partida. O que passa de 100 é o aumento em porcentagem.", "Índice 130: subiu 30%. Índice 85: caiu 15%."],
    },
    "Ponto": {
    "Tendência": ["É a direção geral ao longo dos anos.", "Os golpes pela internet sobem ano após ano."],
    "Sazonalidade": ["É o que se repete sempre na mesma época.", "Furtos aumentam todo dezembro."],
    "Média móvel": ["Troca cada valor pela média dos vizinhos, para tirar o sobe e desce.", "Meses com 10, 16 e 13 casos: a média móvel é 13."],
    "Índice": ["Coloca o período inicial como 100 e compara os outros com ele.", "De 200 para 230 casos: índice 115, ou alta de 15%."],
  } },
  comb: {
    "Teste rápido": {
      "C(6,2)?": ["C(6,2) é de quantos jeitos se escolhem 2 entre 6, sem importar a ordem: 6 × 5 ÷ 2 = 15.", "Duplas em uma equipe de 6 policiais: 15 duplas. Ana e Beto é a mesma dupla que Beto e Ana."],
      "Soma da PG 1 + 1/2 + 1/4 + ...?": ["Na PG infinita com razão entre −1 e 1, a soma chega a um limite: primeiro termo ÷ (1 − razão). Aqui, 1 ÷ (1 − 1/2) = 2.", "Ande 1 metro, depois meio, depois um quarto… Você se aproxima de 2 metros."],
    },
    "Parecem iguais": {
      "Arranjo × combinação": ["Pergunte: trocar a ordem muda o resultado? Se sim, arranjo. Se não, combinação.", "Senha é arranjo; comissão é combinação."],
      "Princípio aditivo × multiplicativo": ["Escolher uma coisa ou outra soma. Escolher uma e outra multiplica.", "3 camisas ou 2 calças: 5 opções. 3 camisas e 2 calças: 6 conjuntos."],
    },
    "Ponto": {
      "Arranjo": ["Conta as escolhas em que a ordem importa.", "Pódio com 5 atletas: 5!/2! = 60."],
      "Combinação": ["É o arranjo dividido pelas ordens repetidas.", "Escolher 3 entre 5: 60 ÷ 6 = 10."],
      "Soma PA": ["Some o primeiro e o último, multiplique pela quantidade e divida por 2.", "De 1 a 100: 101 × 100 ÷ 2 = 5.050."],
      "PG infinita": ["Só tem soma quando a razão está entre −1 e 1, porque os termos vão sumindo.", "1/2 + 1/4 + 1/8…: (1/2) ÷ (1 − 1/2) = 1."],
    },
  },
};
