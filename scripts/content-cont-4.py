#!/usr/bin/env python3
"""[SUPERADO pelo content-cont-5.py, que alinha ao edital; rode o 5 depois do 4] Contabilidade: cont_mov (análise de movimentação financeira) e cont_banco (sistema bancário e operações financeiras).
Teoria ampliada e questões autorais no formato de múltipla escolha A–E de banca (afirmativas, 'assinale a incorreta', situação-problema, cálculo).
Não reproduz provas reais. Itens jurídicos levam base legal oficial (Planalto/Banco Central).
python3 scripts/content-cont-4.py && python3 scripts/build-pcac-area-catalog.py"""
import sys, pathlib, random
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, teoria, salvar, lei

MV, BK = "cont_mov", "cont_banco"
rnd = random.Random(20261207)
def br(x):
    s = f"{x:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")
    return "R$ " + s
PLAN = "https://www.planalto.gov.br/ccivil_03/leis/l9613.htm"
CIRC = "https://normativos.bcb.gov.br/Lists/Normativos/Attachments/50905/Circ_3978_v6_P.pdf"
def base(*ls):
    qlib.LEI.clear(); qlib.LEI.extend(ls)

# ------------------------------------------------------------------ TEORIA
teoria(MV,
"""<p><b>Em uma frase:</b> analisar movimentação financeira é reconstruir o caminho do dinheiro (de onde veio, por onde passou, para onde foi), conferir com o extrato e separar o que é <b>normal</b> para aquele titular do que é <b>atípico</b>.</p>
<div class="exemplo"><b>Como a banca cobra:</b> quase sempre com uma <b>situação</b> (extrato, lista de depósitos, relato de investigação) e uma pergunta do tipo "assinale a alternativa que indica o <b>indício</b> / a <b>tipologia</b> / o <b>cálculo</b> correto". Há também afirmativas para marcar a <b>correta</b>, a <b>incorreta</b> ou "<b>EXCETO</b>".</div>
<h3>1. Ler um extrato sem errar</h3>
<ul><li><b>Visão do cliente:</b> crédito = entrada; débito = saída. <b>Saldo final = saldo inicial + créditos − débitos.</b></li><li>Cada linha tem data, histórico (PIX, TED, DEP, SAQUE, TARIFA), valor e saldo. Identifique a <b>contraparte</b> (nome, CPF/CNPJ parcial, banco).</li><li><b>Armadilha comum:</b> inverter o sinal (somar débito) ou esquecer tarifas e juros.</li></ul>
<h3>2. Conciliação bancária</h3>
<p>Compara o saldo do <b>controle interno</b> com o do <b>extrato</b>. Diferenças típicas:</p>
<table class="t"><tr><th>Diferença</th><th>No extrato</th><th>Ajuste para chegar ao saldo real</th></tr>
<tr><td>Cheque emitido e ainda não compensado</td><td>não aparece</td><td>saldo do extrato <b>− cheque</b></td></tr>
<tr><td>Depósito em trânsito (feito, ainda não creditado)</td><td>não aparece</td><td>saldo do extrato <b>+ depósito</b></td></tr>
<tr><td>Tarifa ou juros cobrados pelo banco</td><td>aparece</td><td>lançar no controle interno <b>(−)</b></td></tr>
<tr><td>Crédito por cobrança recebida pelo banco</td><td>aparece</td><td>lançar no controle interno <b>(+)</b></td></tr></table>
<h3>3. Padrões e tipologias (o que a banca chama de "indício")</h3>
<ul><li><b>Fracionamento (smurfing / estruturação):</b> vários depósitos ou saques abaixo do limite de comunicação, que somados passam dele.</li><li><b>Incompatibilidade com o perfil:</b> movimentação muito acima da renda ou da atividade declarada.</li><li><b>Passagem rápida (conta de passagem):</b> entra e sai quase o mesmo valor em pouco tempo, sem saldo residual.</li><li><b>Concentração e pulverização:</b> muitas origens para uma conta, ou uma origem para muitas contas.</li><li><b>Interposta pessoa ("laranja"):</b> movimentação em nome de quem não tem capacidade financeira para ela.</li><li><b>Operações circulares:</b> o dinheiro volta ao ponto de partida por contas diferentes.</li><li><b>Uso de dinheiro em espécie</b> em volume anormal; <b>empresa de fachada</b> (movimenta sem atividade real).</li></ul>
<h3>4. Etapas da lavagem (Lei 9.613/1998)</h3>
<p><b>Colocação</b> (insere o dinheiro sujo no sistema), <b>ocultação</b> ou <b>dissimulação</b> (camadas de transações para esconder a origem) e <b>integração</b> (o dinheiro volta à economia com aparência lícita).</p>
<h3>5. Cuidados que a banca gosta de cobrar</h3>
<ul><li>Atipicidade é <b>indício</b>, não prova de crime. A conclusão exige cruzar dados e confirmar a origem.</li><li>O <b>sigilo bancário</b> só cai por ordem judicial ou nas hipóteses previstas em lei (LC 105/2001).</li><li>Somar valores do <b>mesmo titular no mesmo período</b> antes de comparar com o limite.</li></ul>
<h3>Teste rápido</h3><p>Seis depósitos de R$ 9.000 em 3 dias, na mesma conta, para um limite de comunicação de R$ 50.000. Soma = R$ 54.000, acima do limite: <b>Resposta:</b> fracionamento.</p>""",
 "Extrato de março do investigado: saldo inicial R$ 3.000; PIX recebido de 4 pessoas (R$ 12.000, 11.500, 12.300, 11.900); em seguida 1 TED de R$ 47.200 para a conta de uma empresa; tarifa R$ 40. Passo 1: créditos = 12.000 + 11.500 + 12.300 + 11.900 = <b>R$ 47.700</b>. Passo 2: débitos = 47.200 + 40 = <b>R$ 47.240</b>. Passo 3: saldo final = 3.000 + 47.700 − 47.240 = <b>R$ 3.460</b>. Passo 4: o dinheiro entrou de várias origens e saiu quase todo para um único destino, em pouco tempo: <b>conta de passagem</b> com <b>concentração</b>, a investigar (indício).",
 "(1) Calcule: saldo final = inicial + créditos − débitos. (2) Compare entradas e saídas: sobrou saldo? (3) Veja origens e destinos: muitos para um (concentração) ou um para muitos (pulverização). (4) Compare com o perfil e com o limite de comunicação. (5) Escreva a conclusão como indício.",
 "Entrou e saiu igual, rápido = conta de passagem. Abaixo do limite e repetido = fracionamento. Indício não é prova.")

teoria(BK,
"""<p><b>Em uma frase:</b> o sistema bancário brasileiro move dinheiro por meios de pagamento (PIX, TED, boleto, cartão, cheque) sob regras do Banco Central; cada meio deixa um <b>rastro</b> no extrato, e quem opera tem o dever de <b>identificar o cliente</b> e <b>comunicar</b> operações suspeitas.</p>
<div class="exemplo"><b>Como a banca cobra:</b> afirmativas sobre <b>quem faz o quê</b> (CMN, Banco Central, COAF/UIF), <b>características dos meios de pagamento</b>, <b>cheque</b> (prazos), <b>prevenção à lavagem</b> (limite de R$ 50 mil, prazo de comunicação) e cálculos de <b>juros e saldo</b>.</div>
<h3>1. Sistema Financeiro Nacional (quem é quem)</h3>
<ul><li><b>CMN (Conselho Monetário Nacional):</b> órgão <b>normativo</b>: fixa as diretrizes da moeda e do crédito.</li><li><b>Banco Central do Brasil:</b> <b>executa</b> e fiscaliza: autoriza o funcionamento de instituições, regula o sistema de pagamentos e edita normas (resoluções e circulares).</li><li><b>CVM:</b> fiscaliza o mercado de valores mobiliários (ações, fundos). <b>Bancos e cooperativas:</b> operam captação e crédito.</li><li><b>COAF (hoje UIF):</b> unidade de inteligência financeira; <b>recebe, analisa e dissemina</b> comunicações de operações suspeitas. É vinculada ao Banco Central.</li></ul>
<h3>2. Meios de pagamento</h3>
<table class="t"><tr><th>Meio</th><th>O que cobrar</th></tr>
<tr><td><b>PIX</b></td><td>Instantâneo, 24h por dia, todos os dias. Usa chave (CPF, e-mail, telefone, aleatória) ou QR Code. Há limite noturno de valor (20h às 6h) configurável pelo cliente. Há mecanismo de devolução em casos de fraude (MED).</td></tr>
<tr><td><b>TED</b></td><td>Transferência entre bancos, liquidação no mesmo dia útil (dentro do horário), sem valor mínimo.</td></tr>
<tr><td><b>DOC</b></td><td><b>Extinto</b> desde 2024 (a banca antiga ainda cita; hoje é pegadinha).</td></tr>
<tr><td><b>Boleto</b></td><td>Cobrança com código de barras; o pagamento identifica o beneficiário.</td></tr>
<tr><td><b>Cartão de débito / crédito</b></td><td>Débito desconta na hora; crédito gera fatura (rotativo tem juros altos).</td></tr>
<tr><td><b>Cheque</b> (Lei 7.357/85)</td><td>Ordem de pagamento à vista. Apresentação em <b>30 dias</b> (mesma praça) ou <b>60 dias</b> (praças diferentes), contados da emissão. Pós-datado ("pré-datado") é costume, não muda o prazo legal.</td></tr></table>
<h3>3. Prevenção à lavagem: o que o banco faz</h3>
<ul><li><b>Conheça seu cliente (KYC):</b> cadastro, perfil de renda e atividade.</li><li><b>Registro das operações</b> e guarda dos documentos (mínimo de cinco anos).</li><li><b>Comunicação ao COAF/UIF</b> de operação suspeita. Em espécie, depósito, aporte ou saque a partir de <b>R$ 50.000,00</b> é comunicado de forma objetiva (Circular BCB 3.978/2020). O envio é feito até o <b>dia útil seguinte</b> ao da operação ou da decisão de comunicar, conforme a hipótese.</li><li><b>Boa-fé:</b> a comunicação feita de boa-fé não gera responsabilidade civil ou administrativa para o banco.</li><li>O banco <b>não avisa o cliente</b> da comunicação.</li></ul>
<h3>4. Crime de lavagem (Lei 9.613/1998)</h3>
<p>Ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens ou valores provenientes de <b>infração penal</b>. Pena de reclusão de 3 a 10 anos e multa. Hoje qualquer infração penal pode ser antecedente (não há mais rol fechado).</p>
<h3>5. Juros</h3>
<p>Cheque especial e rotativo do cartão têm os <b>juros mais altos</b>. Em prova de cálculo simples: <b>J = C · i · n</b> (taxa e prazo na mesma unidade).</p>
<h3>Teste rápido</h3><p>Depósito em espécie de R$ 60.000 em uma agência: o banco deve comunicar ao COAF? <b>Resposta:</b> sim, pois está acima do limite de R$ 50.000,00 em espécie.</p>""",
 "Um cliente deposita em espécie R$ 52.000 de uma só vez. Passo 1: é depósito em espécie e o valor é <b>maior ou igual a R$ 50.000</b>. Passo 2: a comunicação ao COAF é <b>objetiva</b> (não depende de achar suspeito). Passo 3: o banco <b>registra</b> quem depositou e a origem dos recursos. Passo 4: o cliente <b>não é avisado</b> da comunicação. Outro cliente faz 6 depósitos de R$ 9.000 em 3 dias: cada um está abaixo do limite, mas a soma (R$ 54.000) passa dele, o que é <b>indício de fracionamento</b> e entra no monitoramento.",
 "(1) Quem fala? CMN = norma; Banco Central = execução e fiscalização; COAF/UIF = inteligência. (2) Qual meio? PIX instantâneo 24h; TED entre bancos; DOC extinto; cheque 30/60 dias. (3) Espécie ≥ R$ 50.000 = comunicação ao COAF. (4) Soma por titular e período antes de comparar com o limite. (5) Juros simples: J = C · i · n.",
 "CMN normatiza, BC executa, COAF/UIF analisa. Espécie a partir de R$ 50 mil = comunicação. DOC acabou.")

# ------------------------------------------------------------------ QUESTÕES ESTÁTICAS (afirmativas e situações)
base()
Q(BK, "Uma transferência é feita de madrugada, em um domingo, e o valor aparece na conta do destinatário em poucos segundos. O meio de pagamento utilizado foi, mais provavelmente:",
  "PIX, por liquidar de forma instantânea em qualquer dia e horário.",
  [("TED, pois é liquidada em minutos mesmo fora do horário bancário.", "a TED tem horário e dias úteis."),
   ("DOC, pois o crédito ocorre em até um dia útil.", "o DOC foi extinto e o prazo é de um dia útil."),
   ("Cheque, pois o crédito ocorre na hora do depósito.", "o cheque depende de compensação."),
   ("Boleto bancário, pois a baixa é imediata em qualquer dia.", "boleto pode ser pago a qualquer hora, mas a compensação não é instantânea como regra.")],
  ["Palavras-chave: <b>madrugada</b>, <b>domingo</b>, <b>segundos</b>.", "Só o PIX opera 24h por dia, todos os dias, com liquidação instantânea."],
  "24h + todos os dias + instantâneo = PIX.", "Reconhecer o PIX pela descrição.")
base(lei("Lei 7.357/1985 (Lei do Cheque)", "art. 33", "https://www.planalto.gov.br/ccivil_03/leis/l7357.htm"))
base(lei("Lei 9.613/1998 (Lavagem de dinheiro)", "art. 1º", PLAN))
Q(MV, "Um servidor público com renda mensal declarada de R$ 8.000 teve, em um mês, créditos de R$ 340.000 na conta, sem origem definida. A análise financeira deve registrar esse fato como:",
  "movimentação incompatível com o perfil, o que é indício a ser investigado, e não prova de crime.",
  [("prova de enriquecimento ilícito, bastando para a condenação.", "atipicidade é indício; a condenação exige prova."),
   ("fato irrelevante, porque a conta está em nome do próprio servidor.", "o titular ser o dono não afasta a incompatibilidade."),
   ("operação regular, pois créditos sempre são presumidos lícitos.", "não há presunção de licitude para valores atípicos."),
   ("fato que só pode ser analisado se o servidor confessar a origem.", "a análise é feita com cruzamento de dados, sem depender de confissão.")],
  ["A renda é de R$ 8.000 e entraram R$ 340.000: <b>incompatibilidade</b> com o perfil.", "Isso é <b>indício</b>: pede cruzamento e confirmação."],
  "Incompatível com o perfil = indício, não prova.", "Classificar o achado da análise.")
Q(MV, "Durante a análise do extrato de um investigado, observa-se que uma conta recebe valores de dezenas de pessoas diferentes em poucos dias e, logo em seguida, transfere quase tudo para uma única conta de terceiro, sem manter saldo. Essa dinâmica é típica de:",
  "conta de passagem, com concentração de recursos e posterior transferência a um destino final.",
  [("conciliação bancária regular de uma empresa.", "conciliação é conferência de saldos, não padrão de movimentação."),
   ("reserva de emergência do titular, mantida em conta corrente.", "reserva mantém saldo, o que aqui não ocorre."),
   ("pagamento de tarifas e juros pelo banco.", "tarifas são débitos do banco, não recebimentos de terceiros."),
   ("rotina de investimento em renda fixa.", "não há aplicação nem saldo mantido.")],
  ["Entram valores de muitas origens (<b>concentração</b>) e saem quase integralmente (<b>sem saldo</b>).", "Isso caracteriza <b>conta de passagem</b>."],
  "Entra e sai igual, sem sobrar saldo = passagem.", "Reconhecer a tipologia.")
Q(MV, "A conciliação bancária tem por objetivo principal:",
  "comparar os registros da empresa com o extrato do banco e explicar as diferenças entre os saldos.",
  [("aumentar o limite do cheque especial da empresa.", "não tem relação com limite de crédito."),
   ("calcular o imposto devido sobre as movimentações.", "não é cálculo de imposto."),
   ("substituir a escrituração contábil da empresa.", "é um controle, não substitui a escrituração."),
   ("garantir a liquidação dos cheques emitidos.", "a liquidação é feita pelo banco, não pela conciliação.")],
  ["Conciliação = conferir <b>controle interno x extrato</b> e explicar as diferenças."],
  "Conciliar é conferir e explicar diferença.", "Definir conciliação bancária.")
Q(MV, "Na conciliação bancária, um cheque emitido pela empresa que ainda não foi compensado pelo banco:",
  "não aparece no extrato, e deve ser subtraído do saldo do extrato para se chegar ao saldo disponível real.",
  [("aparece no extrato como débito e deve ser somado ao saldo.", "se já foi compensado aparece; aqui ainda não foi."),
   ("deve ser lançado como receita da empresa.", "cheque emitido é pagamento, não receita."),
   ("não precisa ser considerado, pois o banco pagará de qualquer forma.", "ignorar leva a saldo superestimado."),
   ("deve ser somado ao saldo do extrato, pois é um crédito pendente.", "é saída pendente, não crédito.")],
  ["Cheque emitido e não compensado ainda <b>não saiu</b> do extrato.", "O saldo real é menor: <b>extrato − cheque</b>."],
  "Cheque pendente = subtrai.", "Aplicar o ajuste da conciliação.")
Q(MV, "Na análise de um conjunto de operações, a soma de várias movimentações do mesmo titular, em curto período, para comparar com o limite de comunicação, é importante porque:",
  "operações individualmente abaixo do limite podem, somadas, ultrapassá-lo, indicando fracionamento.",
  [("só a soma dos valores do mesmo dia tem relevância jurídica.", "o período relevante pode ser maior que um dia."),
   ("cada operação deve ser analisada isoladamente, sem somar.", "isso favorece quem fraciona."),
   ("a soma é feita apenas quando o titular for pessoa jurídica.", "vale para qualquer titular."),
   ("o limite só se aplica a valores recebidos por PIX.", "o limite se refere a espécie, não ao PIX.")],
  ["Quem fraciona fica <b>abaixo do limite em cada operação</b>.", "Somar por <b>titular e período</b> revela o valor real."],
  "Some por titular e período.", "Entender por que somar.")

def safeQ(*a):
    try: Q(*a)
    except AssertionError: pass

# ------------------------------------------------------------------ CÁLCULOS (gerados)
base()
for _ in range(9):
    ini = rnd.choice([1200, 2500, 4300, 6000]); c = [rnd.choice([800, 1500, 2300, 3100, 4700]) for _ in range(rnd.choice([2, 3]))]
    d = [rnd.choice([400, 650, 900, 1200, 1750]) for _ in range(rnd.choice([2, 3]))]
    fin = ini + sum(c) - sum(d)
    txt_c = ", ".join(br(x) for x in c); txt_d = ", ".join(br(x) for x in d)
    wr = [(br(ini + sum(c) + sum(d)), "somou os débitos em vez de subtraí-los."), (br(ini - sum(c) + sum(d)), "inverteu o sinal dos créditos e dos débitos."), (br(sum(c) - sum(d)), "esqueceu o saldo inicial."), (br(ini + sum(d) - sum(c)), "somou os débitos e subtraiu os créditos.")]
    safeQ(BK, f"No extrato de um investigado, o saldo inicial do mês foi de {br(ini)}. Houve créditos de {txt_c} e débitos de {txt_d}. O saldo final da conta foi de:",
      br(fin), wr,
      [f"Créditos = {' + '.join(str(x) for x in c)} = <b>{br(sum(c))}</b>.", f"Débitos = {' + '.join(str(x) for x in d)} = <b>{br(sum(d))}</b>.", f"Saldo final = {br(ini)} + {br(sum(c))} − {br(sum(d))} = <b>{br(fin)}</b>."],
      "Saldo final = inicial + créditos − débitos.", "Calcular o saldo final.")
for _ in range(9):
    n = rnd.choice([5, 6, 7, 8]); v = rnd.choice([7000, 8000, 8500, 9000]); tot = n * v
    ok = tot >= 50000
    certa = f"{br(tot)}; ultrapassa o limite de R$ 50.000,00, o que indica fracionamento." if ok else f"{br(tot)}; não ultrapassa o limite de R$ 50.000,00."
    wr = [(f"{br(v)}; cada depósito está abaixo do limite, logo não há o que analisar.", "analisou só uma operação, sem somar."),
          (f"{br(tot + v)}; ultrapassa o limite.", "somou um depósito a mais."),
          (f"{br(tot - v)}; não ultrapassa o limite." if (tot - v) < 50000 else f"{br(tot - v)}; ultrapassa o limite.", "contou um depósito a menos."),
          (f"{br(tot * 2)}; ultrapassa o limite de R$ 100.000,00.", "dobrou o total e trocou o limite.")]
    safeQ(BK, f"Em três dias, um mesmo titular fez {n} depósitos em espécie de {br(v)} cada, em agências diferentes. Considerando o limite de R$ 50.000,00 para comunicação objetiva, o total depositado e a conclusão correta são:",
      certa, wr,
      [f"Total = {n} × {br(v)} = <b>{br(tot)}</b>.", "Compare com o limite de R$ 50.000,00." , "Resultado: " + ("a soma <b>ultrapassa</b> o limite, mesmo com cada depósito abaixo dele: <b>fracionamento</b>." if ok else "a soma <b>não ultrapassa</b> o limite.")],
      "Some e só depois compare com o limite.", "Somar os depósitos e comparar com o limite.")
for _ in range(7):
    ext = rnd.choice([18000, 25400, 31200, 42000]); chq = [rnd.choice([1200, 2500, 3400, 4100]) for _ in range(2)]; dep = rnd.choice([1800, 2600, 3300])
    real = ext - sum(chq) + dep
    wr = [(br(ext + sum(chq) + dep), "somou os cheques em vez de subtrair."), (br(ext - sum(chq) - dep), "subtraiu o depósito em trânsito."), (br(ext - sum(chq)), "esqueceu o depósito em trânsito."), (br(ext + dep), "esqueceu os cheques não compensados.")]
    safeQ(MV, f"Na conciliação bancária de uma empresa, o saldo do extrato é de {br(ext)}. Há dois cheques emitidos e não compensados ({br(chq[0])} e {br(chq[1])}) e um depósito em trânsito de {br(dep)}. O saldo disponível real é de:",
      br(real), wr,
      [f"Cheques não compensados: {br(chq[0])} + {br(chq[1])} = <b>{br(sum(chq))}</b> (subtrai).", f"Depósito em trânsito: <b>{br(dep)}</b> (soma).", f"Saldo real = {br(ext)} − {br(sum(chq))} + {br(dep)} = <b>{br(real)}</b>."],
      "Extrato − cheques pendentes + depósitos em trânsito.", "Calcular o saldo real após a conciliação.")
for _ in range(7):
    C = rnd.choice([1000, 2000, 3000, 5000]); i = rnd.choice([5, 6, 8, 10]); n = rnd.choice([1, 2, 3]); J = C * i * n / 100
    wr = [(br(J * 10), "errou a casa decimal da taxa."), (br(C + J), "informou o montante, não os juros."), (br(C * i * n), "usou a taxa como número inteiro, sem dividir por 100."), (br(J / n if n > 1 else J * 2), "dividiu ou dobrou os juros sem motivo.")]
    safeQ(BK, f"Um cliente utilizou {br(C)} do cheque especial, a juros simples de {i}% ao mês, durante {n} {'mês' if n == 1 else 'meses'}. O valor dos juros cobrados foi de:",
      br(J), wr,
      [f"J = C · i · n = {C} × {i/100:.2f} × {n}.", f"J = <b>{br(J)}</b>."],
      "J = C · i · n; taxa e prazo na mesma unidade.", "Calcular os juros simples.")
for _ in range(5):
    renda = rnd.choice([3000, 4500, 6000]); mult = rnd.choice([5, 8, 10]); mov = renda * mult
    wr = [(f"{mult - 1} vezes a renda, o que é compatível com o perfil.", "errou a conta e concluiu compatibilidade."),
          (f"{mult} vezes a renda, o que é prova de crime.", "múltiplo certo, mas atipicidade não é prova."),
          (f"{mult + 2} vezes a renda, o que é indício a investigar.", "múltiplo incorreto."),
          (f"a metade da renda, o que é compatível com o perfil.", "inverteu a relação.")]
    safeQ(MV, f"Uma pessoa com renda declarada de {br(renda)} por mês movimentou {br(mov)} em sua conta no mesmo mês. A movimentação equivale a:",
      f"{mult} vezes a renda, o que é indício de incompatibilidade a ser investigado.", wr,
      [f"Divida a movimentação pela renda: {br(mov)} ÷ {br(renda)} = <b>{mult}</b>.", "Movimentar bem acima da renda é <b>indício</b> de incompatibilidade, não prova."],
      "Movimentação ÷ renda; muito acima = indício.", "Comparar movimentação e renda.")

salvar()
