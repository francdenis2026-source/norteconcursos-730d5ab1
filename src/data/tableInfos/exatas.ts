import type { TableInfos } from "./index";

export const INFOS: TableInfos = {
  rl_prop: { "Ponto": {
    "~(p ∧ q)": ["Negar o “e”: troque por “ou” e negue as duas partes.", "Negação de “estudo e trabalho”: “não estudo ou não trabalho”."],
    "~(p ∨ q)": ["Negar o “ou”: troque por “e” e negue as duas partes.", "Negação de “chove ou venta”: “não chove e não venta”."],
    "~(todo)": ["Basta um caso contrário. Não troque por “nenhum”.", "Negação de “todo agente é formado”: “algum agente não é formado”."],
    "~(algum)": ["Se nem um caso existe, é “nenhum”.", "Negação de “algum réu fugiu”: “nenhum réu fugiu”."],
  } },
  rl_cond: { "Ponto": {
    "p → q falsa": ["O “se… então” só é falso quando a promessa é quebrada: a primeira parte acontece e a segunda não.", "“Se eu passar, faço festa”: só menti se passei e não fiz."],
    "Negação": ["Mantenha a primeira e negue a segunda, com “e” no meio.", "Negação de “se chove, molha”: “chove e não molha”."],
    "Equivalências": ["Duas formas de dizer o mesmo: inverter negando as duas, ou negar a primeira e usar “ou”.", "“Se é cão, late” = “se não late, não é cão” = “não é cão ou late”."],
    "p ↔ q": ["O “se e somente se” é verdadeiro quando as duas partes têm o mesmo valor.", "Falsa com falsa dá verdadeiro."],
  } },
  rl_conj: { "Ponto": {
    "União": ["Junta os dois grupos e desconta quem foi contado duas vezes.", "10 falam inglês, 8 espanhol e 3 os dois: 10 + 8 − 3 = 15 pessoas."],
    "Só A": ["Tira de A quem também está em B.", "10 falam inglês e 3 falam os dois: só inglês, 7."],
    "Subconjuntos": ["Cada elemento pode entrar ou não, então dobra a cada um.", "Conjunto com 3 elementos: 2 × 2 × 2 = 8 subconjuntos."],
  } },
  rl_comb: {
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
  rl_seq: { "Ponto": {
    "Calendário": ["Os dias da semana se repetem de 7 em 7. Divida e use o resto.", "Hoje é segunda. Daqui a 30 dias: 30 ÷ 7 deixa resto 2, então quarta."],
    "PA": ["De um termo para o outro, soma-se sempre o mesmo valor.", "2, 5, 8, 11: razão 3."],
    "PG": ["De um termo para o outro, multiplica-se sempre pelo mesmo valor.", "2, 6, 18, 54: razão 3."],
    "Bissexto": ["Ano comum avança 1 dia da semana. Se 29 de fevereiro estiver no meio, avança 2.", "1º de março de 2027 é segunda; em 2028, bissexto, cai na quarta."],
  } },
  rl_pct: { "Ponto": {
    "Fator de aumento": ["Para aumentar, multiplique por 1 mais a taxa.", "Aumento de 20% em R$ 50: 50 × 1,20 = R$ 60."],
    "Fator de desconto": ["Para descontar, multiplique por 1 menos a taxa.", "Desconto de 20% em R$ 50: 50 × 0,80 = R$ 40."],
    "Sucessivos": ["Não some as porcentagens: multiplique os fatores.", "Sobe 10% e desce 10%: 1,10 × 0,90 = 0,99, uma perda de 1%."],
    "Inversa": ["Uma grandeza aumenta e a outra diminui na mesma proporção.", "4 pessoas fazem em 6 dias; 8 pessoas fazem em 3."],
  } },
  cont_pericia: {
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
  cont_mf: { "Ponto": {
    "Simples": ["Os juros são sempre calculados sobre o valor inicial.", "R$ 100 a 10% ao mês por 2 meses: 10 + 10 = R$ 20 de juros."],
    "Composto": ["Os juros entram na conta do mês seguinte: juros sobre juros.", "R$ 100 a 10% por 2 meses: 110 e depois 121, ou R$ 21 de juros."],
    "Desconto comercial": ["É calculado sobre o valor escrito no título (N), e não sobre o que se recebe.", "Título de R$ 1.000, 2% ao mês, 3 meses antes: desconto de R$ 60."],
    "Taxa real": ["É o ganho depois de tirar a inflação. Divide-se, não se subtrai.", "Rendeu 10% com inflação de 5%: 1,10 ÷ 1,05 = 1,0476, ou cerca de 4,76%."],
  } },
  cont_dem: {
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
  cont_conc: { "Ponto": {
    "Equação": ["Tudo o que a empresa tem (ativo) veio de dívidas (passivo) ou dos donos (PL).", "Tem R$ 100 e deve R$ 40: o PL é R$ 60."],
    "Permutativo": ["Troca uma coisa por outra. A riqueza dos donos não muda.", "Comprar um computador à vista: sai dinheiro e entra um bem."],
    "Modificativo": ["Muda a riqueza dos donos, para mais ou para menos.", "Pagar a conta de luz do mês diminui o PL."],
    "Misto": ["Tem troca e mudança de riqueza ao mesmo tempo.", "Pagar uma dívida de R$ 100 com R$ 10 de juros: a dívida some, e os juros diminuem o PL."],
    "Passivo a descoberto": ["As dívidas são maiores do que tudo o que a empresa tem.", "Tem R$ 50 e deve R$ 80: o PL é R$ 30 negativo."],
  } },
  cont_escrit: {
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
  cont_banco: { "Ponto": {
    "CMN": ["Conselho Monetário Nacional: cria as regras. Não atende o público nem fiscaliza banco.", "Decide a meta de inflação e as diretrizes do crédito."],
    "BCB": ["Banco Central: executa as regras, autoriza e fiscaliza os bancos.", "Autoriza um novo banco a funcionar."],
    "CVM": ["Comissão de Valores Mobiliários: cuida do mercado de ações e outros títulos.", "Apura quem usou informação secreta para lucrar com ações."],
    "Ativa x passiva": ["Olhe pelo lado do banco. Ativa: ele empresta e tem a receber. Passiva: ele recebe depósito e fica devendo.", "Empréstimo ao cliente é ativa; depósito em poupança é passiva."],
  } },
  conceitos: { "Ponto": {
    "População x amostra": ["População é o grupo inteiro; amostra é a parte estudada.", "Todos os policiais do Acre são a população; 200 entrevistados, a amostra."],
    "Qualitativa": ["Expressa qualidade. Nominal não tem ordem; ordinal tem.", "Tipo de crime é nominal; escolaridade é ordinal."],
    "Quantitativa": ["Expressa número. Discreta se conta; contínua se mede.", "Número de ocorrências é discreta; tempo de atendimento é contínua."],
  } },
  frequencias: { "Ponto": {
    "Absoluta": ["É a contagem simples.", "Houve 18 furtos."],
    "Relativa": ["Compara a contagem com o total. Costuma vir em porcentagem.", "18 furtos em 40 crimes: 45%."],
    "Acumulada": ["Vai somando as anteriores.", "18 furtos e 10 roubos: até ali, 28."],
    "Histograma": ["Mostra dados contínuos em faixas. As barras ficam encostadas, diferente do gráfico de colunas.", "Quantas chamadas duraram de 0 a 5 minutos, de 5 a 10, e assim por diante."],
  } },
  tendencia: { "Ponto": {
    "Média": ["Reparte o total por igual.", "2, 4 e 9: soma 15, dividida por 3, dá 5."],
    "Mediana": ["É o valor do meio depois de ordenar.", "2, 4 e 9: a mediana é 4."],
    "Moda": ["É o que mais se repete. Pode haver mais de uma ou nenhuma.", "2, 3, 3 e 7: a moda é 3."],
    "Extremos": ["Um valor muito alto ou baixo puxa a média, mas quase não mexe na mediana.", "Salários de 2, 2, 3 e 50 mil: a média é 14,25 mil, mas a mediana é 2,5 mil."],
  } },
  dispersao: { "Ponto": {
    "Amplitude": ["É a distância entre o maior e o menor valor.", "Idades de 20 a 65: amplitude 45."],
    "Variância": ["Mostra o quanto os valores se afastam da média, com os desvios ao quadrado.", "2 e 4 têm média 3: desvios −1 e 1, quadrados 1 e 1, variância 1."],
    "Desvio padrão": ["É a raiz da variância. Volta à unidade original e fica mais fácil de ler.", "Variância de 9 minutos²: desvio de 3 minutos."],
    "CV": ["Coeficiente de variação: compara a dispersão de grupos diferentes, em porcentagem.", "Média 50 e desvio 5: CV de 10%."],
  } },
  posicao: {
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
  valor_esperado: { "Ponto": {
    "Fórmula": ["Multiplique cada resultado pela sua chance e some tudo.", "Ganha R$ 10 com 50% e R$ 0 com 50%: o valor esperado é R$ 5."],
    "Linearidade": ["Se todos os valores são multiplicados e somados a um fixo, a média segue a mesma conta.", "E(X) = 5: para 2X + 3, o valor esperado é 13."],
  } },
  binomial: { "Ponto": {
    "Fórmula": ["Escolhe em quais tentativas há sucesso e multiplica as chances de sucesso e de fracasso.", "2 caras em 3 moedas: 3 formas × 1/8 = 3/8."],
    "Média": ["É o número de sucessos que se espera.", "10 tentativas com 20% de chance: espera-se 2."],
    "Variância": ["Mostra o quanto o número de sucessos costuma variar.", "10 tentativas com 20%: 10 × 0,2 × 0,8 = 1,6."],
  } },
  poisson: { "Ponto": {
    "Uso": ["Conta quantas vezes algo acontece em um intervalo de tempo ou espaço.", "Número de chamadas por hora em uma central."],
    "Média = variância": ["Só existe um número a saber, o λ, que serve para os dois.", "Média de 4 chamadas por hora: a variância também é 4."],
    "P(0)": ["É a chance de não acontecer nada no intervalo.", "Com λ = 2, a chance de nenhuma chamada é e⁻², cerca de 13,5%."],
  } },
  correlacao: { "Ponto": {
    "r": ["Mede a força da ligação em linha reta entre duas variáveis. Nunca passa de 1 nem de −1.", "r = 0,9 é uma ligação forte; r = 0,1, muito fraca."],
    "Sinal": ["Positivo: sobem juntas. Negativo: uma sobe e a outra desce.", "Mais policiamento e menos furtos: sinal negativo."],
    "r²": ["Diz que parte da variação de uma é explicada pela outra.", "r = 0,8: r² = 0,64, ou 64%."],
    "Causa": ["Andar junto não prova que uma coisa causa a outra.", "Sorvete e afogamentos sobem juntos por causa do calor."],
  } },
  series: { "Ponto": {
    "Tendência": ["É a direção geral ao longo dos anos.", "Os golpes pela internet sobem ano após ano."],
    "Sazonalidade": ["É o que se repete sempre na mesma época.", "Furtos aumentam todo dezembro."],
    "Média móvel": ["Troca cada valor pela média dos vizinhos, para tirar o sobe e desce.", "Meses com 10, 16 e 13 casos: a média móvel é 13."],
    "Índice": ["Coloca o período inicial como 100 e compara os outros com ele.", "De 200 para 230 casos: índice 115, ou alta de 15%."],
  } },
  comb: {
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
