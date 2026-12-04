#!/usr/bin/env python3
"""Contabilidade, assunto cont_dem (Demonstrações contábeis): teoria da DRE reescrita para quem está começando
(receita bruta, deduções, receita líquida, CMV, lucro bruto, despesas, resultado operacional, lucro líquido) e questões novas
voltadas às confusões mais comuns. Contas calculadas pelo script (gabarito = conta; alternativas erradas = erros típicos).
python3 scripts/content-cont-3.py && python3 scripts/build-pcac-area-catalog.py"""
import sys, pathlib, random
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, teoria, salvar

DM = "cont_dem"
rnd = random.Random(20261205)

def br(x):
    return f"R$ {x:,.0f}".replace(",", ".")

# ---------------------------------------------------------------- TEORIA
T = """<p><b>Em uma frase:</b> as demonstrações contábeis são os "relatórios" da empresa. O <b>Balanço</b> mostra o que a empresa tem e deve <b>em um dia</b>. A <b>DRE</b> conta se ela ganhou ou perdeu dinheiro <b>em um período</b> (um mês, um ano).</p>
<div class="exemplo"><b>Analogia:</b> o balanço é uma <b>foto</b> (parada, em uma data). A DRE é um <b>filme</b> (mostra o que aconteceu ao longo do tempo).</div>

<h3>1. Balanço Patrimonial: a foto</h3>
<p><b>Ativo = Passivo + Patrimônio Líquido.</b> Ativo é o que a empresa <b>tem</b> (caixa, estoque, clientes, veículos). Passivo é o que ela <b>deve</b> (fornecedores, salários, empréstimos). Patrimônio líquido é o que <b>sobra para os donos</b>.</p>
<ul><li><b>Circulante:</b> vira dinheiro (ativo) ou precisa ser pago (passivo) em até 12 meses.</li><li><b>Não circulante:</b> prazo maior que 12 meses (imobilizado, intangível, empréstimo de longo prazo).</li></ul>

<h3>2. DRE: o filme, passo a passo</h3>
<p>A DRE é uma <b>escada que desce</b>. Começa no total vendido e, a cada degrau, tira um tipo de custo. Cada resultado tem um nome. Vamos acompanhar a <b>Loja do João</b> durante um mês:</p>
<table class="t"><tr><th>Degrau</th><th>O que é (em palavras simples)</th><th>Conta da Loja do João</th></tr>
<tr><td><b>1. Receita bruta</b></td><td>Tudo o que foi vendido, <b>antes de tirar qualquer coisa</b>.</td><td>R$ 100.000</td></tr>
<tr><td>(−) <b>Deduções</b></td><td>O que <b>sai da própria venda</b> e não é dinheiro da loja: impostos sobre a venda (ICMS, PIS, COFINS) e vendas devolvidas.</td><td>− R$ 10.000</td></tr>
<tr><td><b>2. Receita líquida</b></td><td>O que sobrou da venda depois das deduções.</td><td>= R$ 90.000</td></tr>
<tr><td>(−) <b>CMV</b></td><td>Custo das Mercadorias Vendidas: quanto <b>custaram os produtos que foram vendidos</b>.</td><td>− R$ 50.000</td></tr>
<tr><td><b>3. Lucro bruto</b></td><td>O que sobrou da venda depois de pagar o <b>produto</b>. Ainda não pagou aluguel nem salário.</td><td>= R$ 40.000</td></tr>
<tr><td>(−) <b>Despesas operacionais</b></td><td>Custo de <b>manter a loja funcionando</b>: aluguel, salário do escritório, energia, propaganda.</td><td>− R$ 15.000</td></tr>
<tr><td><b>4. Resultado operacional</b></td><td>Lucro da atividade principal da empresa.</td><td>= R$ 25.000</td></tr>
<tr><td>(±) Receitas e despesas financeiras</td><td>Juros recebidos (+) e juros pagos (−).</td><td>1.000 − 3.000 = − R$ 2.000</td></tr>
<tr><td><b>5. Resultado antes do imposto sobre o lucro</b></td><td>Operacional ± financeiro.</td><td>= R$ 23.000</td></tr>
<tr><td>(−) Imposto de renda e contribuição social (sobre o lucro)</td><td>Imposto que incide <b>sobre o lucro</b>, não sobre a venda.</td><td>− R$ 5.000 <small>(valor ilustrativo)</small></td></tr>
<tr><td><b>6. Lucro líquido</b></td><td>O que <b>sobrou de verdade</b> no fim. É a última linha da DRE.</td><td>= R$ 18.000</td></tr></table>

<h3>3. "Sai de onde?" (a maior confusão)</h3>
<p>Cada tipo de gasto sai de <b>um lugar diferente</b> da escada. Se você souber de onde cada um sai, nunca mais confunde:</p>
<table class="t"><tr><th>Item</th><th>Sai de onde?</th><th>Resultado que aparece depois</th></tr>
<tr><td><b>Deduções</b> (impostos sobre venda, devoluções)</td><td>Saem da <b>receita bruta</b></td><td>Receita líquida</td></tr>
<tr><td><b>CMV</b> (custo do que foi vendido)</td><td>Sai da <b>receita líquida</b></td><td>Lucro bruto</td></tr>
<tr><td><b>Despesas operacionais</b> (aluguel, salário, energia)</td><td>Saem do <b>lucro bruto</b></td><td>Resultado operacional</td></tr>
<tr><td><b>Imposto sobre o lucro</b></td><td>Sai do <b>resultado antes do imposto</b></td><td>Lucro líquido</td></tr></table>
<div class="mac"><b>Macete da escada:</b> Bruta → (tira <b>deduções</b>) → Líquida → (tira <b>CMV</b>) → Lucro bruto → (tira <b>despesas</b>) → Operacional → (tira <b>imposto</b>) → Lucro líquido.</div>

<h3>4. Cada palavra, sem confusão</h3>
<ul>
<li><b>Dedução ≠ despesa.</b> Dedução sai <b>da venda</b> (imposto da nota e devolução). Despesa é o custo de manter a empresa aberta. Quem tira uma e quem tira outra é diferente.</li>
<li><b>CMV ≠ compras.</b> CMV é só o custo do que <b>foi vendido</b>. O que você comprou e ainda está na prateleira (estoque) <b>não entra</b> no CMV. Conta: <b>CMV = estoque inicial + compras − estoque final</b>.</li>
<li><b>Lucro bruto ≠ lucro líquido.</b> O bruto vem <b>cedo</b> (só depois do CMV, sem aluguel nem salário). O líquido vem <b>no fim</b>, depois de tudo, inclusive imposto sobre o lucro. O líquido é sempre menor ou igual ao bruto (se não houver ganhos financeiros grandes).</li>
<li><b>Receita líquida ≠ lucro.</b> Receita líquida ainda é <b>venda</b> (só sem os impostos da nota). Ela vem antes de pagar o produto.</li>
<li><b>Imposto sobre a venda (ICMS) é dedução.</b> <b>Imposto sobre o lucro (IR)</b> vem lá no final.</li></ul>

<h3>5. Regimes: quando o fato conta?</h3>
<p><b>Competência:</b> receita e despesa entram no resultado <b>quando acontecem</b>, mesmo que o dinheiro entre ou saia depois. <b>Caixa:</b> só conta quando o dinheiro mexe. Exemplo: venda de dezembro recebida em janeiro é receita de <b>dezembro</b> pela competência e de <b>janeiro</b> pelo caixa.</p>
<h3>6. DFC (fluxo de caixa)</h3>
<p>Mostra o dinheiro que entrou e saiu, separado em atividades <b>operacionais</b>, de <b>investimento</b> (comprar terreno, máquina) e de <b>financiamento</b> (empréstimo, dividendos).</p>
<div class="warn"><b>Atenção de prova:</b> a banca dá todos os números (deduções, CMV, despesas...) e pergunta <b>uma única linha</b>. Leia a <b>última</b> palavra do enunciado e <b>pare naquela linha</b>. Se perguntou "receita líquida", não desça até o lucro.</div>"""

EX = ("Loja do João. Vendeu R$ 100.000 no mês; R$ 10.000 foram ICMS e devoluções (deduções); o CMV foi R$ 50.000; aluguel e salários somaram R$ 15.000; "
      "teve R$ 1.000 de juros recebidos e R$ 3.000 de juros pagos; o imposto sobre o lucro foi R$ 5.000. Qual o lucro líquido? "
      "Passo 1: receita líquida = 100.000 − 10.000 = 90.000. "
      "Passo 2: lucro bruto = 90.000 − 50.000 = 40.000. "
      "Passo 3: resultado operacional = 40.000 − 15.000 = 25.000. "
      "Passo 4: resultado antes do imposto = 25.000 + 1.000 − 3.000 = 23.000. "
      "Passo 5: lucro líquido = 23.000 − 5.000 = 18.000.")
REC = ("(1) Anote a escada da DRE: bruta, deduções, líquida, CMV, lucro bruto, despesas, operacional, financeiro, imposto, lucro líquido. "
       "(2) Leia a última palavra do enunciado: é a linha que a questão quer. "
       "(3) Desça a escada só até essa linha, subtraindo cada item do degrau certo (dedução da bruta, CMV da líquida, despesa do lucro bruto, imposto sobre o lucro no fim). "
       "(4) Se vier estoque inicial, compras e estoque final, calcule o CMV: EI + compras − EF. "
       "(5) Em competência × caixa, pergunte: o fato aconteceu ou o dinheiro mexeu?")
MAC = ("Escada: Bruta −deduções = Líquida −CMV = Lucro bruto −despesas = Operacional −imposto = Lucro líquido. Dedução sai da venda; CMV sai da líquida; despesa sai do lucro bruto. Balanço = foto; DRE = filme.")
teoria(DM, T, EX, REC, MAC)

# ---------------------------------------------------------------- QUESTÕES
def opts(right, *wrongs):
    return right, [(w, m) for w, m in wrongs]

# 1) sai de onde
CLASS = [
    ("ICMS sobre as vendas do mês", "uma dedução da receita bruta", "O ICMS da nota fiscal sai da própria venda: é dedução.",
     [("uma despesa operacional", "Despesa operacional é o custo de manter a empresa; o imposto da venda sai da receita."), ("parte do CMV", "CMV é o custo do produto vendido, não imposto."), ("um item do patrimônio líquido", "Não é conta do patrimônio.")]),
    ("Vendas devolvidas por clientes", "uma dedução da receita bruta", "A venda desfeita reduz a receita bruta: é dedução.",
     [("uma despesa financeira", "Não envolve juros."), ("parte do CMV", "CMV é custo do produto vendido."), ("um aumento do lucro", "A devolução reduz a receita, não aumenta o lucro.")]),
    ("Aluguel da sala onde fica o escritório", "uma despesa operacional", "Custo de manter a empresa funcionando: despesa operacional.",
     [("uma dedução da receita bruta", "Dedução é imposto da venda e devolução."), ("parte do CMV", "CMV é só o custo do produto vendido."), ("o imposto sobre o lucro", "Aluguel não é imposto.")]),
    ("Custo das mercadorias que foram vendidas no mês", "o CMV", "É exatamente o custo do que saiu do estoque por venda.",
     [("uma despesa operacional", "Despesa operacional é custo de manter a empresa."), ("uma dedução da receita", "Dedução é imposto da venda e devolução."), ("o lucro bruto", "Lucro bruto é resultado, não um custo.")]),
    ("Salário do pessoal administrativo", "uma despesa operacional", "Não é custo do produto vendido: é despesa para manter a empresa.",
     [("o CMV", "CMV é custo do produto."), ("uma dedução da receita bruta", "Dedução é imposto da venda e devolução."), ("o lucro líquido", "Salário é um gasto, não um lucro.")]),
    ("PIS e COFINS incidentes sobre as vendas", "deduções da receita bruta", "Tributos sobre a venda saem da receita bruta.",
     [("despesas operacionais", "Elas vêm depois do lucro bruto."), ("parte do CMV", "CMV é custo do produto."), ("imposto sobre o lucro", "Incidem sobre a venda, não sobre o lucro.")]),
    ("Imposto de renda calculado sobre o lucro da empresa", "o imposto sobre o lucro, último degrau antes do lucro líquido", "IR e CSLL incidem sobre o lucro e saem no fim da escada.",
     [("uma dedução da receita bruta", "Dedução é imposto sobre a venda; este incide sobre o lucro."), ("o CMV", "CMV é custo do produto."), ("uma despesa de aluguel", "Não é aluguel.")]),
    ("Comissão paga aos vendedores", "uma despesa operacional", "Despesa de vender: sai do lucro bruto.",
     [("uma dedução da receita bruta", "Comissão não é imposto nem devolução."), ("o CMV", "Comissão não é o custo do produto."), ("parte do lucro líquido", "Comissão é gasto.")]),
]
for item, right, why, wr in CLASS:
    wr = [w for w in wr if w[0] != right][:3] + [("um item do ativo do balanço", "Ativo é conta do balanço patrimonial, não uma linha da escada da DRE.")]
    Q(DM, f"Na DRE, {item.lower()} é classificado como:", right, wr, [why, "Regra: dedução sai da receita bruta; CMV sai da receita líquida; despesa sai do lucro bruto; imposto sobre o lucro sai no fim."],
      "Dedução = imposto da venda e devolução. CMV = custo do produto vendido. Despesa = custo de manter a empresa.", "Em que grupo da DRE o item se encaixa.")

# 2) cálculos de cada degrau
def cenarios():
    out = []
    for _ in range(40):
        rb = rnd.choice([80, 100, 120, 150, 200, 240, 300]) * 1000
        d = int(rb * rnd.choice([.05, .08, .1, .12, .15]) / 1000) * 1000
        cmv = int(rb * rnd.choice([.3, .35, .4, .45, .5]) / 1000) * 1000
        dp = int(rb * rnd.choice([.08, .1, .12, .15]) / 1000) * 1000
        fin = rnd.choice([-6, -4, -3, -2, 2, 3]) * 1000
        ir = int((rb - d - cmv - dp + fin) * rnd.choice([.15, .2, .25]) / 1000) * 1000
        out.append((rb, d, cmv, dp, fin, ir))
    return out
SC = cenarios()
def uniq(right, *w):
    seen = {right}; res = []
    for x in w:
        if x not in seen and x > 0:
            seen.add(x); res.append(x)
    return res
done = 0
for rb, d, cmv, dp, fin, ir in SC:
    rl = rb - d; lb = rl - cmv; ro = lb - dp; antes = ro + fin; ll = antes - ir
    if min(rl, lb, ro, antes, ll) <= 0: continue
    base = f"receita bruta {br(rb)}; deduções {br(d)}; CMV {br(cmv)}; despesas operacionais {br(dp)}"
    if done % 4 == 0:
        w = uniq(rl, rb, lb, rb - cmv, rl - cmv - d)
        if len(w) >= 4:
            Q(DM, f"Uma loja teve {base}. Qual é a receita líquida?", br(rl), [(br(x), m) for x, m in zip(w[:4], ["É a receita bruta, antes das deduções.", "É o lucro bruto: já descontou o CMV, que a pergunta não pediu.", "Tirou o CMV da receita bruta, pulando as deduções.", "Tirou deduções e CMV: passou da linha pedida."])],
              [f"Receita líquida = receita bruta − deduções = {br(rb)} − {br(d)} = {br(rl)}.", "Pare nessa linha: CMV e despesas não entram."], "Receita líquida: bruta menos deduções, só isso.", "A receita líquida.")
            done += 1; continue
    if done % 4 == 1:
        w = uniq(lb, rl, ro, rb - cmv, lb + d)
        if len(w) >= 4:
            Q(DM, f"Uma loja teve {base}. Qual é o lucro bruto?", br(lb), [(br(x), m) for x, m in zip(w[:4], ["É a receita líquida: não descontou o CMV.", "É o resultado operacional: descontou também as despesas, que vêm depois.", "Tirou o CMV da bruta, pulando as deduções.", "Somou em vez de subtrair as deduções."])],
              [f"Receita líquida = {br(rb)} − {br(d)} = {br(rl)}.", f"Lucro bruto = receita líquida − CMV = {br(rl)} − {br(cmv)} = {br(lb)}.", "Despesas operacionais ainda não entram."], "Lucro bruto: líquida menos CMV (antes das despesas).", "O lucro bruto.")
            done += 1; continue
    if done % 4 == 2:
        w = uniq(ro, lb, antes, rl - dp, ll)
        if len(w) >= 4:
            Q(DM, f"Uma loja teve {base}. Qual é o resultado operacional (lucro operacional)?", br(ro), [(br(x), m) for x, m in zip(w[:4], ["É o lucro bruto, antes das despesas.", "Misturou o financeiro, que a pergunta não pediu.", "Tirou as despesas da receita líquida, pulando o CMV.", "Passou da linha pedida."])],
              [f"Receita líquida = {br(rb)} − {br(d)} = {br(rl)}.", f"Lucro bruto = {br(rl)} − {br(cmv)} = {br(lb)}.", f"Resultado operacional = {br(lb)} − {br(dp)} = {br(ro)}."], "Operacional: lucro bruto menos despesas operacionais.", "O resultado operacional.")
            done += 1; continue
    if done % 4 == 3:
        sinal = "receitas financeiras líquidas" if fin > 0 else "despesas financeiras líquidas"
        w = uniq(ll, ro, antes, ro - ir, antes + ir)
        if len(w) >= 4:
            Q(DM, f"Uma loja teve {base}; {sinal} de {br(abs(fin))}; imposto sobre o lucro de {br(ir)}. Qual é o lucro líquido?", br(ll), [(br(x), m) for x, m in zip(w[:4], ["É o resultado operacional: não considerou o financeiro nem o imposto.", "É o resultado antes do imposto: faltou tirar o imposto sobre o lucro.", "Ignorou o resultado financeiro.", "Somou o imposto em vez de subtrair."])],
              [f"Receita líquida = {br(rb)} − {br(d)} = {br(rl)}; lucro bruto = {br(rl)} − {br(cmv)} = {br(lb)}.", f"Resultado operacional = {br(lb)} − {br(dp)} = {br(ro)}.", f"Antes do imposto = {br(ro)} {'+' if fin > 0 else '−'} {br(abs(fin))} = {br(antes)}.", f"Lucro líquido = {br(antes)} − {br(ir)} = {br(ll)}."], "Lucro líquido é a última linha: depois de despesas, resultado financeiro e imposto.", "O lucro líquido.")
            done += 1; continue
    done += 1

# 3) CMV
_got = 0
for _try in range(60):
    if _got >= 6: break
    ei = rnd.choice([10, 15, 20, 25, 30]) * 1000; comp = rnd.choice([40, 50, 60, 70]) * 1000; ef = rnd.choice([5, 8, 10, 12, 15, 18]) * 1000
    cmv = ei + comp - ef
    w = uniq(cmv, comp, ei + comp, comp - ef, ei + comp + ef, ei + ef)
    if len(w) < 4: continue
    _got += 1
    Q(DM, f"Uma loja tinha estoque inicial de {br(ei)}, comprou {br(comp)} no mês e terminou com estoque final de {br(ef)}. Qual foi o CMV?", br(cmv),
      [(br(x), m) for x, m in zip(w[:4], ["É só o valor das compras: ignorou o estoque.", "Somou o estoque inicial às compras, esquecendo de tirar o que ficou no estoque.", "Esqueceu o estoque inicial.", "Somou o estoque final em vez de subtrair."])],
      [f"CMV = estoque inicial + compras − estoque final.", f"CMV = {br(ei)} + {br(comp)} − {br(ef)} = {br(cmv)}."], "CMV = EI + compras − EF. O que ficou no estoque não é custo do período.", "O custo das mercadorias vendidas.")

# 4) conceito
Q(DM, "Qual afirmação diferencia corretamente lucro bruto e lucro líquido?",
  "O lucro bruto vem logo depois do CMV, antes das despesas; o lucro líquido é a última linha da DRE, depois de despesas, resultado financeiro e imposto sobre o lucro",
  [("O lucro bruto é o que sobra depois de todos os gastos; o líquido é só a venda menos o CMV", "Está invertido: o que sobra depois de tudo é o líquido."),
   ("São a mesma coisa, só mudam de nome", "São linhas diferentes da DRE."),
   ("O lucro líquido vem antes das deduções", "As deduções saem da receita bruta, bem antes do lucro líquido."),
   ("O lucro bruto já desconta o imposto sobre o lucro", "O imposto sobre o lucro só é tirado perto do fim, para chegar ao líquido.")],
  ["Lucro bruto = receita líquida − CMV (degrau 3 da escada).", "Lucro líquido = o que sobra no fim, depois de despesas, resultado financeiro e imposto sobre o lucro."], "Bruto = depois do CMV. Líquido = depois de tudo.", "A diferença entre lucro bruto e líquido.")
Q(DM, "Por que as deduções não são despesas operacionais?",
  "Porque saem da própria venda (impostos sobre vendas e devoluções) e formam a receita líquida, antes do CMV; as despesas operacionais só saem depois, do lucro bruto",
  [("Porque as deduções são pagas só no fim do ano", "O momento do pagamento não é o critério; o critério é de onde o valor sai na escada."),
   ("Porque deduções são sempre maiores que as despesas", "O tamanho não define a classificação."),
   ("Porque deduções aumentam a receita bruta", "As deduções diminuem a receita bruta."),
   ("Porque não aparecem na DRE", "Elas aparecem logo abaixo da receita bruta.")],
  ["Receita bruta − deduções = receita líquida.", "Despesas operacionais só aparecem depois do lucro bruto."], "Dedução sai da venda. Despesa sai do lucro bruto.", "A diferença entre dedução e despesa.")
Q(DM, "A receita líquida da DRE é:",
  "a receita bruta menos as deduções (impostos sobre vendas, devoluções e abatimentos)",
  [("o lucro depois de todos os gastos", "Isso é o lucro líquido."),
   ("a receita bruta menos o CMV", "Isso é, na prática, o lucro bruto sem passar pelas deduções."),
   ("a receita bruta mais as deduções", "As deduções são subtraídas, não somadas."),
   ("o resultado operacional", "O operacional vem depois do CMV e das despesas.")],
  ["Receita líquida = receita bruta − deduções."], "Líquida = bruta − deduções. Ainda é venda, não é lucro.", "A definição de receita líquida.")
Q(DM, "O CMV (custo das mercadorias vendidas) representa:",
  "o custo apenas das mercadorias que foram vendidas no período, calculado por estoque inicial + compras − estoque final",
  [("tudo o que a empresa comprou no mês", "Compras que ficaram no estoque não entram no CMV."),
   ("as despesas com aluguel e salários", "Isso é despesa operacional."),
   ("os impostos sobre as vendas", "Isso é dedução."),
   ("o lucro obtido na venda", "Lucro é o que sobra depois do CMV, não o CMV.")],
  ["CMV = estoque inicial + compras − estoque final.", "Só o custo do que saiu do estoque por venda."], "CMV: só o que foi vendido; o estoque final fica de fora.", "O conceito de CMV.")
Q(DM, "Se a receita líquida é R$ 90.000 e o lucro bruto é R$ 40.000, o CMV do período foi:",
  "R$ 50.000",
  [("R$ 130.000", "Somou os dois valores."), ("R$ 40.000", "É o lucro bruto, não o CMV."), ("R$ 90.000", "É a receita líquida."), ("R$ 10.000", "Isso seria a dedução de uma receita bruta de 100.000; não é o CMV.")],
  ["Lucro bruto = receita líquida − CMV, logo CMV = receita líquida − lucro bruto.", "CMV = 90.000 − 40.000 = 50.000."], "Para achar o CMV: receita líquida menos lucro bruto.", "O CMV a partir da receita líquida e do lucro bruto.")
Q(DM, "A Loja do João teve resultado operacional de R$ 25.000, receitas financeiras de R$ 1.000, despesas financeiras de R$ 3.000 e imposto sobre o lucro de R$ 5.000. O lucro líquido foi:",
  "R$ 18.000",
  [("R$ 25.000", "É o resultado operacional: faltou o financeiro e o imposto."), ("R$ 23.000", "É o resultado antes do imposto: faltou tirar o imposto sobre o lucro."), ("R$ 20.000", "Tirou o imposto do operacional e ignorou o financeiro."), ("R$ 29.000", "Somou os valores em vez de subtrair as despesas e o imposto.")],
  ["Antes do imposto: 25.000 + 1.000 − 3.000 = 23.000.", "Lucro líquido: 23.000 − 5.000 = 18.000."], "Líquido = operacional ± financeiro − imposto sobre o lucro.", "O lucro líquido do exemplo.")
salvar()
