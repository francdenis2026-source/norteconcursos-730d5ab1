#!/usr/bin/env python3
"""Alinha cont_banco (item 6) e cont_mov (item 7) ao Anexo III do Edital 001/2026 SEAD/PCAC (Oficial Investigador):
6.1 extratos; 6.2 créditos, débitos e saldos; 6.3 depósitos, saques e transferências; 6.4 PIX e TED; 6.5 contas de origem e destino;
7.1 organização; 7.2 conciliação; 7.3 recorrentes, fracionadas ou concentradas; 7.4 entradas e saídas; 7.5 atípicas e inconsistências; 7.6 cruzamento; 7.8 fluxos.
O edital NÃO cita lavagem de dinheiro, cheque, COAF, Banco Central, CMN nem DOC: esses conteúdos saem. As questões antigas fora do edital
são substituídas no mesmo lugar (os índices não mudam).  python3 scripts/content-cont-5.py && python3 scripts/build-pcac-area-catalog.py"""
import sys, pathlib, json, re
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, teoria

MV, BK = "cont_mov", "cont_banco"
qlib.LEI.clear()

teoria(BK,
"""<p><b>Em uma frase:</b> o sistema bancário é o caminho por onde o dinheiro entra, sai e muda de dono; o <b>extrato</b> é o registro desse caminho e mostra <b>de onde veio</b> e <b>para onde foi</b> cada valor.</p>
<div class="exemplo"><b>Como a banca cobra:</b> com um trecho de extrato ou uma situação curta e a pergunta "assinale a alternativa que indica o saldo, o tipo de lançamento ou a origem/destino do recurso". Há também afirmativas para marcar a <b>correta</b>, a <b>incorreta</b> ou "<b>EXCETO</b>".</div>
<h3>6.1 Extratos bancários</h3>
<ul><li>Cada linha tem <b>data</b>, <b>histórico</b> (PIX, TED, depósito, saque, tarifa, estorno), <b>valor</b> e <b>saldo</b>.</li><li>O histórico costuma trazer o <b>nome</b> e o <b>CPF/CNPJ parcial</b> da outra ponta, o banco e a agência.</li></ul>
<h3>6.2 Créditos, débitos e saldos</h3>
<ul><li><b>Crédito = entrada</b> na conta; <b>débito = saída</b> (visão do titular, não confundir com débito e crédito da escrituração contábil).</li><li><b>Saldo final = saldo inicial + créditos − débitos.</b></li><li><b>Saldo bloqueado</b> não pode ser usado; <b>limite de crédito</b> (cheque especial) é dinheiro do banco, cobrado com juros altos.</li><li><b>Estorno</b> devolve um valor de um lançamento anterior e aparece como lançamento contrário.</li><li><b>Tarifas</b> são débitos cobrados pelo banco.</li></ul>
<h3>6.3 Depósitos, saques e transferências</h3>
<table class="t"><tr><th>Operação</th><th>Efeito na conta</th><th>Rastro</th></tr>
<tr><td>Depósito</td><td>crédito</td><td>mostra data e valor; em espécie, nem sempre quem depositou</td></tr>
<tr><td>Saque</td><td>débito</td><td>o dinheiro sai do sistema; o extrato não mostra o que foi feito com ele</td></tr>
<tr><td>Transferência</td><td>débito na origem e crédito no destino</td><td>deixa as duas pontas identificadas</td></tr></table>
<h3>6.4 PIX e TED</h3>
<table class="t"><tr><th>Meio</th><th>O que cobrar</th></tr>
<tr><td><b>PIX</b></td><td>Transferência <b>instantânea</b>, todos os dias, a qualquer hora. Usa <b>chave</b> (CPF/CNPJ, e-mail, telefone, chave aleatória) ou <b>QR Code</b>. Pode ter limite de valor, inclusive à noite.</td></tr>
<tr><td><b>TED</b></td><td>Transferência <b>entre bancos</b>, no mesmo dia útil e dentro do horário bancário, sem valor mínimo.</td></tr></table>
<h3>6.5 Contas de origem e destino</h3>
<p>Para rastrear um valor, ache as duas pontas: a conta que <b>enviou</b> (origem) e a que <b>recebeu</b> (destino). Em cadeia (A → B → C), o <b>destino final</b> é a última conta. Os dados do outro lado (nome, CPF/CNPJ, banco) ligam um extrato ao outro.</p>
<h3>Teste rápido</h3><p>Saldo inicial R$ 1.000; crédito PIX de R$ 600; débito de R$ 250. Saldo final = 1.000 + 600 − 250 = <b>R$ 1.350</b>.</p>""",
 "No extrato de um investigado: saldo inicial R$ 2.000; 'CRÉD PIX 1.500,00 – MARIA (CPF ***.123.456-**)'; 'DÉB TED 1.200,00 – EMPRESA X (CNPJ **.456.789/****-**)'; 'TARIFA 30,00'. Passo 1: créditos = <b>R$ 1.500</b>. Passo 2: débitos = 1.200 + 30 = <b>R$ 1.230</b>. Passo 3: saldo final = 2.000 + 1.500 − 1.230 = <b>R$ 2.270</b>. Passo 4: origem do crédito = Maria; destino do débito = Empresa X. Passo 5: peça os dados completos das duas pontas para cruzar com outras contas.",
 "(1) Leia cada linha: data, histórico, valor. (2) Classifique: crédito entra, débito sai. (3) Calcule o saldo: inicial + créditos − débitos. (4) Marque origem e destino de cada valor. (5) PIX é instantâneo; TED é entre bancos, no horário bancário.",
 "Crédito entra, débito sai. Saldo = inicial + créditos − débitos. PIX 24h; TED no horário bancário.")

teoria(MV,
"""<p><b>Em uma frase:</b> analisar movimentação financeira é <b>organizar</b> as entradas e saídas, <b>conferir</b> com o extrato e <b>separar o normal do atípico</b>, para entender o caminho do dinheiro.</p>
<div class="exemplo"><b>Como a banca cobra:</b> com uma lista de lançamentos ou um relato curto e a pergunta "assinale a alternativa que identifica o padrão, o saldo ou a conciliação correta". Atenção às alternativas com "comprova", "sempre" e "nunca": costumam ser as erradas.</div>
<h3>7.1 Organização das transações</h3>
<ul><li>Registrar <b>data, valor, origem, destino e descrição</b> de cada movimento e ordenar por data.</li></ul>
<h3>7.2 Conciliação</h3>
<p>Compara o <b>controle interno</b> com o <b>extrato do banco</b> e explica as diferenças.</p>
<table class="t"><tr><th>Diferença</th><th>Ajuste ao saldo do extrato</th></tr>
<tr><td>Cheque ou pagamento emitido e ainda não compensado</td><td><b>subtrai</b></td></tr>
<tr><td>Depósito em trânsito (feito, ainda não creditado)</td><td><b>soma</b></td></tr>
<tr><td>Tarifa ou juros cobrados pelo banco</td><td>lançar no controle interno <b>(−)</b></td></tr>
<tr><td>Crédito que o banco recebeu e a empresa ainda não registrou</td><td>lançar no controle interno <b>(+)</b></td></tr></table>
<h3>7.3 Transferências recorrentes, fracionadas ou concentradas</h3>
<ul><li><b>Recorrentes:</b> repetem valor e destino em intervalos regulares (aluguel, mensalidade). Em geral são normais.</li><li><b>Fracionadas:</b> um valor grande dividido em várias operações menores, em pouco tempo.</li><li><b>Concentradas:</b> vários valores de origens diferentes reunidos em uma única conta (ou o contrário: uma origem para vários destinos).</li></ul>
<h3>7.4 Entradas e saídas</h3>
<p>Some as entradas, some as saídas e compare. Se entrou e saiu quase o mesmo valor em pouco tempo, <b>sem sobrar saldo</b>, a conta funciona como <b>passagem</b>.</p>
<h3>7.5 Movimentações atípicas e inconsistências</h3>
<ul><li><b>Atípica:</b> foge do padrão do titular (valor, frequência, horário) ou de sua renda.</li><li><b>Inconsistência:</b> dado que não bate (valor do extrato diferente do registro, data impossível, origem que não aparece).</li></ul>
<h3>7.6 Cruzamento de informações</h3>
<p>Relacionar extratos de contas diferentes para achar <b>origens e destinos em comum</b>.</p>
<h3>7.8 Interpretação de fluxos</h3>
<p>Ler o <b>caminho</b> do dinheiro (quem enviou, por onde passou, onde parou) e o <b>saldo</b> de cada período.</p>
<h3>Cuidado que a banca cobra</h3>
<ul><li>Atipicidade é <b>indício</b>, não prova: é preciso cruzar dados e confirmar a origem.</li></ul>
<h3>Teste rápido</h3><p>Entraram R$ 40.000 de várias pessoas e saíram R$ 39.900 para uma só conta no mesmo dia. Isso indica: <b>Resposta:</b> conta de passagem, com concentração (a investigar).</p>""",
 "Extrato de março: saldo inicial R$ 3.000; PIX recebidos de 4 pessoas (R$ 12.000, 11.500, 12.300, 11.900); 1 TED de R$ 47.200 para uma empresa; tarifa R$ 40. Passo 1: créditos = <b>R$ 47.700</b>. Passo 2: débitos = 47.200 + 40 = <b>R$ 47.240</b>. Passo 3: saldo final = 3.000 + 47.700 − 47.240 = <b>R$ 3.460</b>. Passo 4: entrou de várias origens e saiu quase tudo para um destino: <b>concentração</b> e <b>conta de passagem</b>, a investigar (indício).",
 "(1) Organize por data. (2) Calcule o saldo e concilie com o extrato. (3) Classifique: recorrente, fracionada ou concentrada. (4) Compare entradas, saídas e saldo restante. (5) Cruze origens e destinos. (6) Conclua como indício.",
 "Entrou e saiu igual, sem saldo = passagem. Muitos para um = concentração. Atípico é indício, não prova.")

# ------------------------------------------------ questões novas (substituem as fora do edital, no mesmo lugar)
REPL = [
 ("No contexto do Sistema Financeiro Nacional", lambda: Q(BK, "Em um extrato bancário, cada lançamento traz normalmente:",
  "data, histórico (tipo da operação), valor e saldo.",
  [("apenas o saldo final do mês, sem detalhar as operações.", "o extrato detalha cada lançamento."),
   ("somente o nome do gerente da conta e o número da agência.", "são dados cadastrais, não os lançamentos."),
   ("a lista de bens do titular e o valor do imóvel.", "o extrato não traz patrimônio."),
   ("apenas as operações feitas no caixa, sem as feitas por aplicativo.", "o extrato inclui todos os canais.")],
  ["O extrato lista os lançamentos com <b>data, histórico, valor e saldo</b>."], "Extrato = data, histórico, valor e saldo.", "Identificar o conteúdo do extrato.")),
 ("Sobre os meios de pagamento no Brasil", lambda: Q(BK, "No extrato de uma conta, o lançamento \"CRÉD PIX\" indica, do ponto de vista do titular:",
  "uma entrada de dinheiro na conta, recebida por PIX.",
  [("uma saída de dinheiro da conta, enviada por PIX.", "saída seria débito."),
   ("uma tarifa cobrada pelo banco pelo uso do PIX.", "tarifa seria um débito de tarifa."),
   ("um estorno de saque feito em caixa eletrônico.", "estorno aparece com histórico próprio."),
   ("um empréstimo contratado com o banco.", "empréstimo tem histórico de crédito contratado.")],
  ["Crédito, no extrato, é <b>entrada</b>.", "\"PIX\" mostra o meio usado: o dinheiro entrou por PIX."], "Crédito entra; débito sai.", "Interpretar o lançamento do extrato.")),
 ("Em relação ao cheque, nos termos", lambda: Q(BK, "Uma conta tinha saldo de R$ 2.000,00. Em seguida, houve um crédito de R$ 500,00, um débito de R$ 1.200,00 e uma tarifa de R$ 30,00. O saldo final é:",
  "R$ 1.270,00.",
  [("R$ 1.330,00.", "esqueceu a tarifa."), ("R$ 1.230,00.", "descontou a tarifa duas vezes ou errou a soma."), ("R$ 3.730,00.", "somou os débitos em vez de subtrair."), ("R$ 670,00.", "subtraiu o crédito.")],
  ["Créditos: <b>500</b>.", "Débitos: 1.200 + 30 (tarifa) = <b>1.230</b>.", "Saldo final = 2.000 + 500 − 1.230 = <b>1.270</b>."], "Saldo = inicial + créditos − débitos (inclua tarifas).", "Calcular o saldo final.")),
 ("Sobre o cheque, é correto afirmar", lambda: Q(BK, "Uma conta tem saldo de R$ 800,00 e saldo bloqueado de R$ 300,00. O valor que o titular pode movimentar sem usar limite de crédito é de:",
  "R$ 500,00, pois o saldo bloqueado não pode ser usado.",
  [("R$ 800,00, pois o bloqueio não afeta o saldo disponível.", "o bloqueado não está disponível."),
   ("R$ 1.100,00, pois o saldo bloqueado se soma ao saldo.", "o bloqueio não soma; reduz o disponível."),
   ("R$ 300,00, pois só o valor bloqueado pode ser movimentado.", "é o contrário."),
   ("R$ 0,00, pois qualquer bloqueio paralisa a conta inteira.", "só o valor bloqueado fica indisponível.")],
  ["Disponível = saldo − bloqueado.", "800 − 300 = <b>500</b>."], "Disponível = saldo − bloqueado.", "Calcular o saldo disponível.")),
 ("Nos termos da Lei nº 9.613/1998, constitui crime", lambda: Q(BK, "Sobre depósitos, saques e transferências, assinale a alternativa correta.",
  "A transferência gera débito na conta de origem e crédito na conta de destino, deixando identificadas as duas pontas.",
  [("O saque em espécie mostra no extrato o destino final do dinheiro.", "o extrato mostra o saque, não o uso do dinheiro."),
   ("O depósito em espécie sempre identifica quem fez o depósito.", "nem sempre o extrato mostra o depositante."),
   ("A transferência gera crédito na origem e débito no destino.", "é o contrário: débito na origem, crédito no destino."),
   ("O saque aumenta o saldo da conta, pois o dinheiro fica com o titular.", "o saque reduz o saldo.")],
  ["Transferência: <b>débito na origem</b> e <b>crédito no destino</b>.", "Saque reduz o saldo e o extrato não mostra o uso do dinheiro."], "Transferência deixa as duas pontas; saque encerra o rastro.", "Escolher a afirmativa correta.")),
 ("Segundo a Lei nº 9.613/1998, a pena", lambda: Q(BK, "Uma transferência é feita de madrugada, em um domingo, e o valor aparece na conta do destinatário em poucos segundos. O meio mais provável é:",
  "PIX, que liquida de forma instantânea em qualquer dia e horário.",
  [("TED, que liquida em qualquer horário e dia.", "a TED segue o horário e os dias úteis bancários."),
   ("depósito em espécie no caixa, feito na agência.", "agência não opera de madrugada no domingo."),
   ("saque em caixa eletrônico.", "saque não transfere para outra conta."),
   ("pagamento de tarifa pelo banco.", "tarifa é débito do banco, não transferência.")],
  ["Palavras-chave: <b>madrugada</b>, <b>domingo</b>, <b>segundos</b>.", "Só o PIX opera 24h por dia, todos os dias."], "24h + todos os dias + instantâneo = PIX.", "Reconhecer o PIX.")),
 ("Em relação às fases da lavagem", lambda: Q(BK, "Sobre PIX e TED, assinale a alternativa INCORRETA.",
  "A TED é instantânea e funciona 24 horas por dia, todos os dias, como o PIX.",
  [("O PIX pode ser feito por chave (CPF, e-mail, telefone ou aleatória) ou por QR Code.", "correta."),
   ("O PIX liquida de forma instantânea, inclusive em fins de semana.", "correta."),
   ("A TED é uma transferência entre bancos, liquidada no mesmo dia útil dentro do horário bancário.", "correta."),
   ("Em ambos, o extrato permite identificar a conta que enviou e a que recebeu.", "correta.")],
  ["Pede a <b>incorreta</b>.", "A TED segue o horário bancário; quem funciona 24h é o PIX."], "24h é PIX; TED tem horário.", "Achar a afirmativa errada.")),
 ("De acordo com a Lei nº 9.613/1998, as comunicações", lambda: Q(BK, "No extrato de um investigado consta: \"CRÉD PIX 3.200,00 – JOSÉ (CPF ***.321.654-**)\". Para rastrear a origem desse valor, a informação mais útil é:",
  "o nome e o CPF parcial de José, que identificam o remetente, para pedir os dados completos e cruzar com outras contas.",
  [("o valor de 3.200,00, que sozinho identifica o remetente.", "o valor não identifica quem enviou."),
   ("o saldo final da conta, que indica a origem do PIX.", "o saldo não mostra origem."),
   ("a tarifa do mês, que mostra de onde veio o dinheiro.", "tarifa não indica origem."),
   ("o número da agência do titular, que identifica o remetente.", "a agência é do titular, não do remetente.")],
  ["O histórico do PIX traz <b>nome e CPF parcial</b> do remetente: é a ponta de <b>origem</b>.", "Com esses dados, peça os dados completos e cruze com outras contas."], "Origem = quem enviou: nome e CPF no histórico.", "Identificar a origem do crédito.")),
 ("As pessoas sujeitas à Lei de Lavagem", lambda: Q(BK, "Ana transfere R$ 2.000,00 para Bruno, que no mesmo dia transfere R$ 1.900,00 para Carlos. Em relação ao dinheiro de Ana, é correto afirmar:",
  "o destino final identificado é Carlos, passando por Bruno, e a conta de Ana é a origem.",
  [("o destino final é Ana, pois todo dinheiro volta à origem.", "o dinheiro não volta à origem nesse relato."),
   ("o destino final é Bruno, pois foi o primeiro a receber.", "Bruno repassou; o último a receber é Carlos."),
   ("a origem é Carlos, pois foi quem recebeu por último.", "origem é quem enviou primeiro."),
   ("não há origem nem destino, pois houve duas transferências.", "cada transferência tem origem e destino.")],
  ["Cadeia: Ana → Bruno → Carlos.", "Origem: Ana. Último destino identificado: Carlos."], "Siga a cadeia: origem na primeira, destino na última.", "Montar a cadeia de origem e destino.")),
 ("Nos termos da Circular BCB nº 3.978/2020, o depósito", lambda: Q(BK, "Em um extrato aparece um crédito \"ESTORNO\" de R$ 150,00 logo após um débito de R$ 150,00. O estorno representa:",
  "a devolução à conta do valor debitado anteriormente.",
  [("um novo depósito do titular, sem relação com o débito.", "o estorno se refere a um lançamento anterior."),
   ("uma tarifa cobrada pelo banco.", "tarifa é débito."),
   ("uma transferência feita pelo titular a terceiro.", "estorno não envia dinheiro a terceiro."),
   ("um saque realizado em caixa eletrônico.", "saque seria débito.")],
  ["Um lançamento contrário ao anterior devolve o valor: <b>estorno</b>."], "Estorno devolve um débito.", "Interpretar o estorno.")),
 ("Em relação ao limite de comunicação de operações", lambda: Q(MV, "Uma conta paga todo dia 5, há oito meses, R$ 1.200,00 para a mesma conta de destino. Esse padrão é mais bem classificado como:",
  "transferência recorrente, compatível com um pagamento periódico (por exemplo, aluguel).",
  [("movimentação fracionada, pois o valor é repetido.", "fracionar é dividir um valor grande, o que não ocorre."),
   ("conta de passagem, pois sai dinheiro todo mês.", "passagem exige entrada e saída rápidas, sem saldo."),
   ("inconsistência no extrato, pois o valor se repete.", "repetição regular não é inconsistência."),
   ("movimentação concentrada, pois só há um destino.", "concentrada junta valores de várias origens.")],
  ["Mesmo valor, mesmo destino, intervalo regular: <b>recorrente</b>."], "Recorrente = valor, destino e data regulares.", "Classificar a movimentação.")),
 ("A Carta Circular BCB nº 4.001/2020", lambda: Q(MV, "Em dois dias, uma mesma conta recebeu seis depósitos em espécie de R$ 9.000,00, e depois transferiu tudo para uma única conta. Em relação aos depósitos, a análise indica:",
  "movimentação fracionada: um valor alto dividido em operações menores em curto prazo, a investigar.",
  [("movimentação recorrente normal, pois os valores são iguais.", "recorrente tem intervalos regulares, não rajada de depósitos."),
   ("conciliação bancária, pois houve vários lançamentos.", "conciliação é conferência de saldos."),
   ("estorno de operações anteriores.", "não há relato de devolução."),
   ("tarifa bancária cobrada em lote.", "depósitos não são tarifas.")],
  ["Seis depósitos iguais, em curto prazo: <b>fracionamento</b> (R$ 9.000 × 6 = R$ 54.000).", "É indício a investigar."], "Muitos valores iguais em curto prazo = fracionada.", "Classificar a movimentação.")),
 ("Sobre a análise de movimentações financeiras, assinale a alternativa INCORRETA.", lambda: Q(MV, "Sobre a análise de movimentações financeiras, assinale a alternativa INCORRETA.",
  "A movimentação atípica comprova, por si só, a origem ilícita dos recursos.",
  [("O cruzamento de dados de contas distintas pode revelar destinos e origens em comum.", "correta."),
   ("A conciliação compara o controle interno ao extrato e explica as diferenças.", "correta."),
   ("Dividir um valor alto em várias operações menores pode indicar fracionamento.", "correta."),
   ("Comparar a movimentação com o perfil e a renda do titular é um critério de análise.", "correta.")],
  ["Pede a <b>incorreta</b>.", "Atipicidade é <b>indício</b>: não comprova origem ilícita por si só."], "'Comprova por si só' costuma ser a errada.", "Achar a afirmativa errada.")),
 ("Um investigado fez, em uma semana", lambda: Q(MV, "Os extratos de duas contas mostram que ambas enviaram valores para a mesma conta de destino, em datas próximas. A análise que relaciona os dois extratos para achar esse destino em comum chama-se:",
  "cruzamento de informações.",
  [("conciliação bancária, que compara o controle interno ao extrato.", "conciliação confere saldos de uma conta, não relaciona contas distintas."),
   ("fracionamento, que divide um valor alto em partes.", "fracionar é dividir valores."),
   ("estorno, que devolve um débito anterior.", "estorno não relaciona contas."),
   ("apuração de tarifas, que soma as cobranças do banco.", "não busca destino em comum.")],
  ["Relacionar extratos de contas diferentes para achar origens e destinos em comum é <b>cruzamento de informações</b>."], "Cruzar = ligar contas diferentes.", "Nomear a técnica.")),
 ("Uma transferência é feita de madrugada, em um domingo, e o valor aparece na conta do destinatário em poucos segundos. O meio de pagamento utilizado foi", lambda: Q(BK, "Uma conta tem saldo de R$ 100,00 e limite de crédito (cheque especial) de R$ 400,00. Uma compra de R$ 350,00 é paga no débito. Após a compra, a conta está:",
  "com saldo negativo de R$ 250,00, que usa parte do limite de crédito e gera juros.",
  [("com saldo positivo de R$ 250,00, pois o limite é somado ao saldo.", "o limite não vira saldo: é crédito emprestado."),
   ("com saldo negativo de R$ 350,00, pois o limite não é usado.", "100 − 350 = −250; o limite cobre a diferença."),
   ("com saldo zerado, pois a compra é recusada.", "a compra é aceita dentro do limite."),
   ("com saldo positivo de R$ 50,00, pois sobra parte do limite.", "o saldo próprio ficou negativo.")],
  ["Saldo após a compra: 100 − 350 = <b>−250</b>.", "A diferença é coberta pelo <b>limite de crédito</b> (R$ 400), que cobra juros."], "Saldo negativo dentro do limite = usa crédito do banco.", "Calcular o saldo com limite de crédito.")),
]

# textos antigos que citam lavagem/limite de comunicação: trocados por "limite de controle da instituição"
FIX = [("limite de comunicação obrigatória", "limite de controle da instituição"), ("limite de comunicação", "limite de controle"),
       ("para comunicação objetiva", "usado pelo banco para monitoramento")]
def fix(v):
    if isinstance(v, str):
        for a, b in FIX: v = v.replace(a, b)
        return v
    if isinstance(v, list): return [fix(x) for x in v]
    return v

html = qlib.HTML.read_text(encoding="utf-8")
a = html.index("const DATA = ") + len("const DATA = ")
data, end = json.JSONDecoder().raw_decode(html[a:])
done = 0
for pre, mk in REPL:
    qlib.NEW.clear(); mk(); new = qlib.NEW[0]
    idx = next((i for i, q in enumerate(data["questions"]) if q["q"].startswith(pre) and q["t"] in (BK, MV)), None)
    if idx is None:
        if any(q["q"] == new["q"] for q in data["questions"]): continue
        raise SystemExit("não achei a questão antiga: " + pre)
    data["questions"][idx] = new; done += 1
for q in data["questions"]:
    if q["t"] in (BK, MV):
        for k in ("q", "ops", "exp", "dica"): q[k] = fix(q[k])
        q["ps"] = [fix(x) if not isinstance(x, list) else [fix(y) for y in x] for x in q["ps"]]
        q.pop("lg", None)
        # fora do edital (lavagem, COAF, Banco Central, CMN, circulares, DOC, cheque pela Lei 7.357): x = fica fora das listas, sem mudar os índices
        if re.search(r"lavagem|\bCOAF\b|\bUIF\b|Banco Central|\bCMN\b|Lei 9\.613|Circular|\bDOC\b|Lei 7\.357", q["q"] + " " + " ".join(q["ops"]), re.I): q["x"] = 1
tops = {t["id"]: t for sj in data["subjects"] for t in (sj.get("topics") or [])}
for tid, v in qlib.THEORY.items(): tops[tid].update(v)
qlib.HTML.write_text(html[:a] + json.dumps(data, ensure_ascii=False) + html[a + end:], encoding="utf-8")
print("questões substituídas:", done, "| teorias:", len(qlib.THEORY))
