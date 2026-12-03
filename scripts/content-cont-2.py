#!/usr/bin/env python3
"""Contabilidade (lote 2): ~190 questões novas, para o reforço por assunto ter estoque.
Contas feitas pelo próprio script (gabarito calculado, alternativas erradas = erros típicos).
python3 scripts/content-cont-2.py && python3 scripts/build-pcac-area-catalog.py"""
import sys, pathlib, random
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar

rnd = random.Random(20261203)
PE, MF, DM, CC, ES, CT, MV, BK = "cont_pericia", "cont_mf", "cont_dem", "cont_conc", "cont_escrit", "cont_contas", "cont_mov", "cont_banco"


def br(x):
    return f"R$ {x:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")


def pct(x):
    return (f"{x:.1f}".rstrip("0").rstrip(".") + "%").replace(".", ",")


def many(fn, n, tries=400):
    got = 0
    for _ in range(tries):
        before = len(qlib.NEW)
        try:
            fn()
        except AssertionError:
            del qlib.NEW[before:]
            continue
        k = qlib.NEW[-1]["q"]
        if sum(1 for x in qlib.NEW if x["q"] == k) > 1:
            qlib.NEW.pop()
            continue
        got += 1
        if got == n:
            return
    raise SystemExit("poucas questões: " + fn.__name__)


# =====================================================================
# Matemática financeira (25)
# =====================================================================
def mf_js_j():
    C, i, n = rnd.choice([1200, 1500, 2400, 3000, 4000, 6000, 7500, 9000]), rnd.choice([1, 1.5, 2, 2.5, 3, 4, 5]), rnd.choice([3, 4, 6, 7, 9, 12])
    J = C * i / 100 * n
    Q(MF, f"Um investigador aplicou {br(C)} a juros simples de {pct(i)} ao mês por {n} meses. Quanto ele recebeu de juros?", br(J),
      [(br(C + J), "é o montante: somou o capital."), (br(C * (1 + i / 100) ** n - C), "usou juros compostos."), (br(C * i / 100), "calculou só um mês."), (br(C * i / 100 * (n - 1)), "contou um mês a menos.")],
      [f"Juros simples: J = C × i × n.", f"J = {C} × {i / 100:g} × {n}.", f"J = <b>{br(J)}</b>."], "J = C·i·n (taxa em decimal).", "Calcular os juros simples.")


def mf_js_taxa():
    C, n = rnd.choice([2000, 4000, 5000, 8000, 10000]), rnd.choice([4, 5, 8, 10])
    i = rnd.choice([1, 2, 2.5, 3, 4])
    J = C * i / 100 * n
    Q(MF, f"Um capital de {br(C)} rendeu {br(J)} de juros simples em {n} meses. A taxa mensal foi de:", pct(i),
      [(pct(i * n), "é a taxa do período inteiro, não a mensal."), (pct(i / 2), "dividiu por 2 sem motivo."), (pct(i + 1), "errou a divisão."), (pct(100 * J / (C + J) / n), "dividiu pelo montante, e não pelo capital.")],
      ["i = J ÷ (C × n).", f"i = {J:g} ÷ ({C} × {n}).", f"i = {i / 100:g} = <b>{pct(i)}</b> ao mês."], "Taxa = J ÷ (C·n).", "Achar a taxa de juros simples.")


def mf_js_tempo():
    C, i = rnd.choice([1000, 2000, 5000]), rnd.choice([2, 4, 5])
    n = rnd.choice([3, 5, 6, 8, 10])
    M = C * (1 + i / 100 * n)
    Q(MF, f"Em quantos meses um capital de {br(C)}, a juros simples de {i}% ao mês, gera o montante de {br(M)}?", f"{n} meses",
      [(f"{n + 2} meses", "errou a conta dos juros."), (f"{n - 1} meses", "contou um mês a menos."), (f"{2 * n} meses", "dobrou o tempo."), (f"{n + 1} meses", "contou um mês a mais.")],
      [f"Juros = M − C = {M - C:g}.", f"n = J ÷ (C × i) = {M - C:g} ÷ ({C} × {i / 100:g}).", f"n = <b>{n} meses</b>."], "n = J ÷ (C·i).", "Achar o tempo em juros simples.")


def mf_jc_m():
    C, i, n = rnd.choice([1000, 2000, 2500, 4000, 5000, 10000]), rnd.choice([5, 10, 20]), rnd.choice([2, 3])
    M = C * (1 + i / 100) ** n
    Q(MF, f"Uma quantia de {br(C)} é aplicada a juros compostos de {i}% ao mês por {n} meses. O montante será:", br(M),
      [(br(C * (1 + i / 100 * n)), "usou juros simples."), (br(M - C), "são só os juros."), (br(C * (1 + i / 100) ** (n - 1)), "elevou a um período a menos."), (br(C * (1 + i / 100) ** (n + 1)), "elevou a um período a mais.")],
      ["Composto: M = C × (1 + i)ⁿ.", f"(1 + {i / 100:g})^{n} = {(1 + i / 100) ** n:.4f}".replace(".", ","), f"M = {C} × fator = <b>{br(M)}</b>."], "Composto: M = C(1+i)ⁿ.", "Montante em juros compostos.")


def mf_jc_j():
    C, i, n = rnd.choice([1000, 2000, 5000, 8000]), rnd.choice([10, 20]), 2
    J = C * (1 + i / 100) ** n - C
    Q(MF, f"Aplicando {br(C)} a juros compostos de {i}% ao mês, quanto se ganha de juros em 2 meses?", br(J),
      [(br(C * i / 100 * 2), "calculou juros simples."), (br(C + J), "é o montante."), (br(C * i / 100), "calculou um mês só."), (br(J + C * i / 100), "somou um mês a mais de juros.")],
      [f"1º mês: {C} × {i / 100:g} = {C * i / 100:g}; saldo {C * (1 + i / 100):g}.", f"2º mês: {C * (1 + i / 100):g} × {i / 100:g} = {C * (1 + i / 100) * i / 100:g}.", f"Juros totais = <b>{br(J)}</b> (juros sobre juros)."], "No composto, o 2º mês rende sobre o saldo do 1º.", "Juros compostos em dois meses.")


def mf_desc():
    N, i, n = rnd.choice([1500, 3000, 4000, 6000, 12000]), rnd.choice([1, 2, 3, 5]), rnd.choice([2, 3, 4, 6])
    D = N * i / 100 * n
    A = N - D
    Q(MF, f"Um título de {br(N)} foi descontado {n} meses antes do vencimento, em desconto comercial simples (por fora) de {i}% ao mês. O valor recebido (valor atual) foi:", br(A),
      [(br(D), "é o desconto, não o valor recebido."), (br(N + D), "somou o desconto."), (br(N - N * i / 100), "descontou só um mês."), (br(N), "não aplicou o desconto.")],
      [f"Desconto: D = N × i × n = {N} × {i / 100:g} × {n} = {D:g}.", "Valor atual = N − D.", f"<b>{br(A)}</b>."], "Por fora: D = N·i·n; recebe N − D.", "Valor atual no desconto comercial.")


def mf_aumento():
    v, a = rnd.choice([200, 400, 500, 800, 1200, 2500]), rnd.choice([5, 10, 15, 20, 25, 30])
    r = v * (1 + a / 100)
    Q(MF, f"Uma multa de {br(v)} sofreu acréscimo de {a}% por atraso. O novo valor é:", br(r),
      [(br(v * a / 100), "é só o acréscimo."), (br(v * (1 - a / 100)), "aplicou desconto, não acréscimo."), (br(v + a), "somou a porcentagem como se fosse reais."), (br(v * (1 + a / 1000)), "errou a vírgula da taxa.")],
      [f"{a}% de {v} = {v * a / 100:g}.", "Novo valor = valor + acréscimo.", f"<b>{br(r)}</b> (ou {v} × {1 + a / 100:g})."], "Aumento de x%: multiplique por (1 + x/100).", "Aplicar um acréscimo percentual.")


def mf_sucessivos():
    a, b = rnd.choice([10, 20, 25]), rnd.choice([10, 20])
    f = (1 + a / 100) * (1 - b / 100)
    var = round((f - 1) * 100, 2)
    txt = f"{'aumento' if var > 0 else 'redução'} de {pct(abs(var))}" if var != 0 else "o preço não muda"
    wrong_sum = a - b
    w1 = f"{'aumento' if wrong_sum > 0 else 'redução'} de {pct(abs(wrong_sum))}" if wrong_sum != 0 else "o preço não muda"
    Q(MF, f"Um produto teve aumento de {a}% e, depois, desconto de {b}% sobre o novo preço. Em relação ao preço inicial, houve:", txt,
      [(w1, "somou e subtraiu as taxas direto; elas incidem em bases diferentes."), (f"aumento de {pct(a + b)}", "somou as duas taxas."), (f"redução de {pct(a + b)}", "tratou as duas como desconto."), (f"aumento de {pct(a * b / 100 + 0.5)}", "errou o cálculo do fator.")],
      [f"Fator do aumento: {1 + a / 100:g}. Fator do desconto: {1 - b / 100:g}.", f"Fator total: {1 + a / 100:g} × {1 - b / 100:g} = {f:.4g}.", f"Variação: <b>{txt}</b>."], "Taxas sucessivas: multiplique os fatores.", "Aumentos e descontos sucessivos.")


many(mf_js_j, 5); many(mf_js_taxa, 3); many(mf_js_tempo, 3); many(mf_jc_m, 4); many(mf_jc_j, 3); many(mf_desc, 3); many(mf_aumento, 2); many(mf_sucessivos, 2)

# =====================================================================
# Demonstrações contábeis (25)
# =====================================================================
def dm_ll():
    rb = rnd.choice([80, 120, 150, 200, 250, 300]) * 1000
    dd = rb * rnd.choice([5, 10, 15]) // 100
    cmv = rb * rnd.choice([30, 40, 45, 50]) // 100
    dop = rb * rnd.choice([10, 15, 20]) // 100
    rl = rb - dd
    lb = rl - cmv
    ro = lb - dop
    k = rnd.choice(["rl", "lb", "ro"])
    base = f"Uma empresa apresentou: receita bruta {br(rb)}, deduções {br(dd)}, CMV {br(cmv)} e despesas operacionais {br(dop)}."
    if k == "rl":
        Q(DM, base + " A receita líquida foi:", br(rl),
          [(br(lb), "é o lucro bruto (já tirou o CMV)."), (br(rb), "não tirou as deduções."), (br(ro), "é o resultado operacional."), (br(rb - cmv), "tirou o CMV em vez das deduções.")],
          ["Receita líquida = receita bruta − deduções.", f"{rb:,} − {dd:,}".replace(",", "."), f"<b>{br(rl)}</b>."], "RL = RB − deduções.", "Calcular a receita líquida.")
    elif k == "lb":
        Q(DM, base + " O lucro bruto foi:", br(lb),
          [(br(rb - cmv), "esqueceu as deduções."), (br(rl), "é a receita líquida."), (br(ro), "já tirou as despesas operacionais."), (br(lb + dd), "somou as deduções de volta.")],
          [f"Receita líquida = {br(rl)}.", "Lucro bruto = receita líquida − CMV.", f"<b>{br(lb)}</b>."], "LB = RL − CMV.", "Calcular o lucro bruto.")
    else:
        Q(DM, base + " O resultado operacional foi:", br(ro),
          [(br(lb), "é o lucro bruto; faltou tirar as despesas."), (br(rb - cmv - dop), "esqueceu as deduções."), (br(rl - dop), "esqueceu o CMV."), (br(ro - dd), "tirou as deduções duas vezes.")],
          [f"RL = {br(rl)}; LB = RL − CMV = {br(lb)}.", "Resultado operacional = LB − despesas operacionais.", f"<b>{br(ro)}</b>."], "Desça a DRE na ordem.", "Calcular o resultado operacional.")


def dm_cmv():
    ei = rnd.choice([10, 15, 20, 25, 30]) * 1000
    co = rnd.choice([40, 50, 60, 80]) * 1000
    ef = rnd.choice([5, 8, 12, 18]) * 1000
    cmv = ei + co - ef
    Q(DM, f"Estoque inicial {br(ei)}, compras {br(co)} e estoque final {br(ef)}. O custo das mercadorias vendidas (CMV) é:", br(cmv),
      [(br(ei + co + ef), "somou o estoque final, que deve ser subtraído."), (br(co - ef), "esqueceu o estoque inicial."), (br(ei + co), "não tirou o que sobrou em estoque."), (br(co + ef - ei), "trocou os estoques.")],
      ["CMV = estoque inicial + compras − estoque final.", f"{ei:,} + {co:,} − {ef:,}".replace(",", "."), f"<b>{br(cmv)}</b>."], "CMV = EI + C − EF.", "Calcular o CMV.")


many(dm_ll, 8); many(dm_cmv, 5)
for q, r, w, st, d, p in [
    ("Aluguel de dezembro pago em janeiro deve ser reconhecido, pelo regime de competência, como despesa de:", "dezembro, mês em que o imóvel foi usado.",
     [("janeiro, mês do pagamento.", "isso é regime de caixa."), ("fevereiro, mês seguinte ao pagamento.", "não há base para isso."), ("nenhum mês, pois foi pago com atraso.", "o atraso não elimina a despesa."), ("dezembro e janeiro, metade em cada.", "não se divide sem motivo.")],
     ["Competência: a despesa pertence ao período em que ocorreu.", "O uso do imóvel foi em dezembro.", "Despesa de dezembro."], "Competência olha o fato, não o pagamento.", "Aplicar a competência à despesa."),
    ("Recebimento antecipado, em novembro, por um serviço que será prestado em fevereiro. Pela competência, a receita é reconhecida em:", "fevereiro, quando o serviço for prestado.",
     [("novembro, quando o dinheiro entrou.", "isso é caixa."), ("dezembro, no fechamento do ano.", "não há base."), ("janeiro, mês anterior ao serviço.", "não há base."), ("nunca, pois foi antecipado.", "a receita existe, só ainda não ocorreu.")],
     ["Até prestar o serviço, o valor é uma obrigação (adiantamento de cliente).", "A receita ocorre quando o serviço é prestado.", "Fevereiro."], "Recebeu antes: é passivo até prestar.", "Receita antecipada."),
    ("No Balanço Patrimonial, os estoques de mercadorias para revenda são classificados no:", "ativo circulante.",
     [("passivo circulante.", "estoque é bem, não obrigação."), ("ativo não circulante imobilizado.", "imobilizado é para uso, não para revenda."), ("patrimônio líquido.", "não é capital próprio."), ("passivo não circulante.", "não é obrigação.")],
     ["Estoque é bem da empresa: ativo.", "Será vendido no curto prazo.", "Ativo circulante."], "Para vender logo: circulante.", "Classificar estoques."),
    ("Um veículo usado nas diligências da empresa, sem intenção de venda, é classificado como:", "ativo não circulante imobilizado.",
     [("ativo circulante (estoque).", "não é para revenda."), ("passivo circulante.", "é bem, não obrigação."), ("despesa do período.", "bem durável é ativo, vai sendo depreciado."), ("patrimônio líquido.", "não é capital próprio.")],
     ["Bem durável usado na atividade.", "Não será vendido.", "Imobilizado (ativo não circulante)."], "Bem de uso: imobilizado.", "Classificar o imobilizado."),
    ("Empréstimo bancário a ser pago em 30 meses tem a parte que vence após 12 meses classificada como:", "passivo não circulante.",
     [("passivo circulante.", "só a parte que vence em até 12 meses."), ("ativo circulante.", "é dívida, não direito."), ("patrimônio líquido.", "é capital de terceiros."), ("receita diferida.", "não é receita.")],
     ["Dívida é passivo.", "Vence depois de 12 meses: longo prazo.", "Passivo não circulante."], "Prazo > 12 meses: não circulante.", "Classificar dívida de longo prazo."),
    ("A Demonstração dos Fluxos de Caixa (DFC) separa os fluxos em atividades:", "operacionais, de investimento e de financiamento.",
     [("circulantes e não circulantes.", "isso é do balanço."), ("de receita e de despesa.", "isso é da DRE."), ("fixas e variáveis.", "é classificação de custos."), ("próprias e de terceiros.", "fontes de capital, não fluxos de caixa.")],
     ["A DFC mostra de onde veio e para onde foi o dinheiro.", "Agrupa em três atividades.", "Operacionais, investimento e financiamento."], "DFC: operar, investir, financiar.", "Estrutura da DFC."),
    ("A compra de um terreno à vista aparece na DFC como saída de caixa das atividades de:", "investimento.",
     [("operacionais.", "operacional é o dia a dia (vender, pagar fornecedores)."), ("financiamento.", "financiamento é captar ou devolver capital."), ("receita.", "não é categoria da DFC."), ("patrimônio líquido.", "não é categoria da DFC.")],
     ["Terreno é ativo de longo prazo.", "Comprar ativo de longo prazo é investir.", "Atividade de investimento."], "Comprou ativo durável: investimento.", "Classificar fluxo de caixa."),
    ("O pagamento de dividendos aos sócios aparece na DFC nas atividades de:", "financiamento.",
     [("operacionais.", "não é atividade do dia a dia."), ("investimento.", "não é compra de ativo."), ("receita.", "não é categoria da DFC."), ("custo.", "não é categoria da DFC.")],
     ["Dividendos remuneram quem financia a empresa (sócios).", "Relação com capital próprio.", "Financiamento."], "Sócios e bancos: financiamento.", "Classificar fluxo de caixa."),
    ("Na DRE, o imposto sobre vendas (como ICMS sobre a venda) é apresentado como:", "dedução da receita bruta.",
     [("despesa administrativa.", "vem antes, como dedução."), ("custo das mercadorias vendidas.", "não é custo do produto."), ("ativo circulante.", "é conta de resultado."), ("receita financeira.", "é redução da receita.")],
     ["Tributos sobre vendas reduzem a receita bruta.", "Ficam entre receita bruta e receita líquida.", "Dedução."], "Imposto sobre venda: dedução.", "Posição dos tributos na DRE."),
    ("O Balanço Patrimonial e a DRE diferem porque:", "o balanço mostra a posição em uma data, e a DRE o resultado de um período.",
     [("o balanço mostra lucro e a DRE mostra bens.", "é o contrário."), ("os dois mostram a mesma informação.", "têm funções diferentes."), ("a DRE só é feita a cada dez anos.", "é periódica, normalmente anual."), ("o balanço não tem ativo.", "o balanço é ativo, passivo e PL.")],
     ["Balanço: foto em uma data.", "DRE: filme do período.", "Funções complementares."], "Balanço = foto; DRE = filme.", "Diferença entre BP e DRE."),
    ("No regime de caixa, a despesa com energia de março, paga em abril, é registrada em:", "abril.",
     [("março.", "isso é competência."), ("maio.", "sem base."), ("fevereiro.", "sem base."), ("em nenhum mês.", "foi paga, então é registrada.")],
     ["Regime de caixa olha o pagamento.", "O pagamento foi em abril.", "Abril."], "Caixa: quando paga.", "Aplicar o regime de caixa."),
    ("As notas explicativas que acompanham as demonstrações contábeis servem para:", "detalhar critérios e informações que os números sozinhos não mostram.",
     [("substituir o balanço patrimonial.", "complementam, não substituem."), ("registrar os lançamentos diários.", "isso é o livro Diário."), ("calcular o imposto de renda.", "não é sua função."), ("esconder riscos da empresa.", "devem evidenciar, não esconder.")],
     ["As demonstrações trazem números.", "As notas explicam critérios, riscos e detalhes.", "São parte integrante das demonstrações."], "Notas explicam os números.", "Função das notas explicativas."),
]:
    Q(DM, q, r, w, st, d, p)

# =====================================================================
# Conceitos fundamentais (25)
# =====================================================================
def cc_pl():
    a = rnd.choice([50, 80, 90, 120, 150, 200, 240, 300]) * 1000
    p = a * rnd.choice([20, 30, 40, 45, 60, 70]) // 100
    pl = a - p
    Q(CC, f"Uma entidade tem bens e direitos de {br(a)} e obrigações de {br(p)}. Seu patrimônio líquido é:", br(pl),
      [(br(a + p), "somou; o PL é a diferença."), (br(p), "é o passivo."), (br(a), "é o ativo."), (br(p - a), "inverteu a subtração.")],
      ["PL = Ativo − Passivo.", f"{a:,} − {p:,}".replace(",", "."), f"<b>{br(pl)}</b>."], "PL = A − P.", "Calcular o PL.")


def cc_ativo():
    p = rnd.choice([30, 45, 60, 75, 90]) * 1000
    pl = rnd.choice([20, 35, 50, 65, 110]) * 1000
    Q(CC, f"Uma empresa tem passivo de {br(p)} e patrimônio líquido de {br(pl)}. O total do ativo é:", br(p + pl),
      [(br(abs(p - pl)), "subtraiu; o ativo é a soma."), (br(p), "é o passivo."), (br(pl), "é o PL."), (br(2 * p), "dobrou o passivo.")],
      ["A = P + PL.", f"{p:,} + {pl:,}".replace(",", "."), f"<b>{br(p + pl)}</b>."], "A = P + PL.", "Calcular o ativo.")


def cc_fato():
    v = rnd.choice([2, 5, 8, 10, 15]) * 1000
    Q(CC, f"Uma empresa paga {br(v)} de uma dívida com fornecedor, em dinheiro. O efeito no patrimônio é:", "diminui o ativo e o passivo no mesmo valor; o PL não muda.",
      [("aumenta o ativo e diminui o passivo.", "o caixa diminui."), ("diminui o PL.", "não é despesa; só quita dívida."), ("aumenta o PL.", "não há receita."), ("não altera nenhuma conta.", "caixa e fornecedores mudam.")],
      ["Sai dinheiro do caixa: ativo diminui.", "A dívida some: passivo diminui.", "Mesmo valor dos dois lados: PL igual."], "Pagar dívida: A e P caem juntos.", "Fato permutativo/modificativo.")


many(cc_pl, 6); many(cc_ativo, 4); many(cc_fato, 1)
for q, r, w, st, d, p in [
    ("Situação líquida positiva ocorre quando:", "o ativo é maior que o passivo.",
     [("o passivo é maior que o ativo.", "seria negativa."), ("ativo e passivo são iguais.", "seria nula."), ("não há ativo.", "seria negativa ou nula."), ("a empresa tem prejuízo no mês.", "resultado do mês não define a situação líquida.")],
     ["Situação líquida = PL = A − P.", "Positiva se A > P.", "Há riqueza própria."], "A > P: PL positivo.", "Situação líquida positiva."),
    ("Situação líquida nula significa que:", "o ativo é exatamente igual ao passivo.",
     [("não existem bens.", "pode haver bens."), ("o passivo é zero.", "seria PL igual ao ativo."), ("a empresa teve lucro zero.", "lucro não é situação líquida."), ("o ativo é o dobro do passivo.", "aí o PL seria positivo.")],
     ["PL = A − P.", "Se A = P, PL = 0.", "Nula."], "A = P: PL zero.", "Situação líquida nula."),
    ("Na equação patrimonial, o capital próprio corresponde ao:", "patrimônio líquido.",
     [("passivo exigível.", "é capital de terceiros."), ("ativo circulante.", "é aplicação de recursos."), ("ativo imobilizado.", "é aplicação de recursos."), ("custo das vendas.", "é conta de resultado.")],
     ["Origens: terceiros (passivo) e próprios (PL).", "Capital dos donos = PL.", "Patrimônio líquido."], "Próprio = PL; terceiros = passivo.", "Origem dos recursos."),
    ("O lado do balanço que mostra as aplicações de recursos é o:", "ativo.",
     [("passivo.", "mostra origens de terceiros."), ("patrimônio líquido.", "mostra origens próprias."), ("resultado do exercício.", "é da DRE."), ("balancete.", "é outro relatório.")],
     ["Ativo: onde o dinheiro foi aplicado.", "Passivo + PL: de onde veio.", "Aplicações = ativo."], "Ativo aplica; passivo e PL originam.", "Aplicações e origens."),
    ("São exemplos de obrigações (passivo):", "salários a pagar e empréstimos bancários.",
     [("caixa e estoques.", "são bens (ativo)."), ("clientes a receber e banco conta movimento.", "são direitos e bens (ativo)."), ("capital social e reservas de lucro.", "são do PL."), ("receita de serviços e vendas.", "são contas de resultado.")],
     ["Obrigação é o que a empresa deve.", "Salários a pagar e empréstimos são dívidas.", "Passivo."], "Deve a alguém: passivo.", "Reconhecer obrigações."),
    ("São bens da empresa, no ativo:", "dinheiro em caixa, mercadorias e veículos.",
     [("duplicatas a pagar e impostos a recolher.", "são obrigações."), ("capital social e lucros acumulados.", "são PL."), ("receitas de vendas.", "é resultado."), ("despesas de aluguel.", "é resultado.")],
     ["Bens são coisas que a empresa possui.", "Dinheiro, mercadorias e veículos.", "Ativo."], "Bem = coisa que a empresa tem.", "Reconhecer bens."),
    ("O princípio da continuidade pressupõe que a entidade:", "continuará operando no futuro previsível.",
     [("será encerrada no fim do exercício.", "é o contrário."), ("deve vender todos os bens anualmente.", "não é o princípio."), ("só registra fatos pagos.", "isso é caixa."), ("não tem dívidas de longo prazo.", "não tem relação.")],
     ["A contabilidade supõe a empresa em funcionamento.", "Por isso classifica longo prazo, deprecia bens etc.", "Continuidade."], "Continuidade: a empresa segue viva.", "Princípio da continuidade."),
    ("O princípio da prudência orienta, diante de incerteza, a:", "não superestimar ativos e receitas nem subestimar passivos e despesas.",
     [("registrar o maior valor possível para o ativo.", "é o contrário."), ("ignorar riscos prováveis.", "prudência considera os riscos."), ("antecipar receitas incertas.", "é o contrário."), ("adiar o registro de dívidas.", "é o contrário.")],
     ["Prudência evita otimismo exagerado.", "Ativos e receitas sem exagero; passivos e despesas sem omissão.", "Assim o patrimônio não fica inflado."], "Prudência: na dúvida, não infle.", "Princípio da prudência."),
    ("A compra de um computador a prazo provoca, no patrimônio:", "aumento do ativo e do passivo no mesmo valor.",
     [("aumento do PL.", "não há receita."), ("diminuição do ativo.", "o ativo aumenta (novo bem)."), ("aumento do ativo e diminuição do PL.", "não há despesa."), ("nenhuma alteração.", "surge bem e dívida.")],
     ["Entra um bem: ativo aumenta.", "Surge dívida com fornecedor: passivo aumenta.", "PL não muda."], "Compra a prazo: A e P sobem.", "Efeito de compra a prazo."),
    ("O fato contábil que altera o patrimônio líquido é chamado de:", "fato modificativo.",
     [("fato permutativo.", "permutativo troca contas sem mudar o PL."), ("fato neutro.", "não é termo técnico."), ("fato administrativo.", "ato administrativo não altera o patrimônio."), ("fato circulante.", "não é classificação.")],
     ["Permutativo: troca valores, PL igual.", "Modificativo: muda o PL (receita ou despesa).", "Misto: as duas coisas."], "Mexeu no PL: modificativo.", "Classificar fatos contábeis."),
    ("Receber dinheiro de um cliente que já devia à empresa é um fato:", "permutativo: troca clientes a receber por caixa.",
     [("modificativo aumentativo.", "não há receita nova; já foi reconhecida."), ("modificativo diminutivo.", "não há despesa."), ("misto.", "não altera o PL."), ("que aumenta o passivo.", "o passivo não muda.")],
     ["Caixa aumenta; clientes a receber diminui.", "Só troca entre contas do ativo.", "PL igual: permutativo."], "Troca dentro do ativo: permutativo.", "Fato permutativo."),
    ("Pagar a conta de luz do mês, em dinheiro, é um fato:", "modificativo diminutivo, pois reduz o PL.",
     [("permutativo.", "há despesa: o PL muda."), ("modificativo aumentativo.", "despesa reduz o PL."), ("que aumenta o ativo.", "o caixa diminui."), ("sem efeito no patrimônio.", "o caixa diminui.")],
     ["Sai caixa: ativo diminui.", "É despesa: PL diminui.", "Modificativo diminutivo."], "Despesa reduz o PL.", "Fato modificativo diminutivo."),
    ("O patrimônio de uma entidade é formado por:", "bens, direitos e obrigações.",
     [("apenas bens.", "inclui direitos e obrigações."), ("apenas receitas e despesas.", "são contas de resultado."), ("apenas o dinheiro em caixa.", "é só um bem."), ("apenas o capital dos sócios.", "é parte do PL.")],
     ["Patrimônio = conjunto de bens, direitos e obrigações.", "Avaliado em dinheiro.", "Da entidade."], "Patrimônio = bens + direitos + obrigações.", "Conceito de patrimônio."),
    ("O objetivo principal da contabilidade é:", "fornecer informações úteis sobre o patrimônio para a tomada de decisão.",
     [("calcular apenas impostos.", "é só uma das utilidades."), ("substituir a gestão da empresa.", "apoia a gestão."), ("ocultar informações dos sócios.", "é o contrário."), ("registrar só as vendas.", "registra todos os fatos.")],
     ["A contabilidade registra e controla o patrimônio.", "Gera informações.", "Para decisões de usuários internos e externos."], "Contabilidade informa para decidir.", "Objetivo da contabilidade."),
]:
    Q(CC, q, r, w, st, d, p)

# =====================================================================
# Escrituração (25)
# =====================================================================
LANC = [
    ("compra de mercadorias a prazo", "D Estoques / C Fornecedores", ["D Fornecedores / C Estoques", "D Estoques / C Caixa", "D Caixa / C Fornecedores", "D Receita / C Fornecedores"], "Estoque entra (débito) e surge dívida (crédito)."),
    ("venda de mercadorias à vista (registro da receita)", "D Caixa / C Receita de Vendas", ["D Receita de Vendas / C Caixa", "D Caixa / C Estoques", "D Clientes / C Receita de Vendas", "D Estoques / C Caixa"], "Caixa entra (débito) e nasce a receita (crédito)."),
    ("venda de serviços a prazo", "D Clientes / C Receita de Serviços", ["D Receita de Serviços / C Clientes", "D Caixa / C Receita de Serviços", "D Clientes / C Caixa", "D Fornecedores / C Receita de Serviços"], "Direito a receber (débito) e receita (crédito)."),
    ("pagamento de fornecedor em dinheiro", "D Fornecedores / C Caixa", ["D Caixa / C Fornecedores", "D Estoques / C Caixa", "D Despesa / C Caixa", "D Fornecedores / C Estoques"], "Dívida diminui (débito no passivo) e caixa sai (crédito)."),
    ("recebimento de cliente em dinheiro", "D Caixa / C Clientes", ["D Clientes / C Caixa", "D Caixa / C Receita de Vendas", "D Caixa / C Fornecedores", "D Receita / C Clientes"], "Caixa entra (débito) e o direito sai (crédito)."),
    ("integralização de capital pelos sócios em dinheiro", "D Caixa / C Capital Social", ["D Capital Social / C Caixa", "D Caixa / C Receita", "D Caixa / C Empréstimos", "D Despesa / C Capital Social"], "Caixa entra (débito) e aumenta o capital (crédito)."),
    ("obtenção de empréstimo bancário creditado em conta", "D Bancos / C Empréstimos", ["D Empréstimos / C Bancos", "D Bancos / C Receita Financeira", "D Bancos / C Capital Social", "D Despesa / C Empréstimos"], "Banco entra (débito) e surge dívida (crédito)."),
    ("pagamento de aluguel do mês em dinheiro", "D Despesa de Aluguel / C Caixa", ["D Caixa / C Despesa de Aluguel", "D Aluguel a Pagar / C Despesa", "D Despesa de Aluguel / C Capital", "D Imóveis / C Caixa"], "Despesa (débito) e caixa sai (crédito)."),
    ("depósito de dinheiro do caixa na conta bancária", "D Bancos / C Caixa", ["D Caixa / C Bancos", "D Bancos / C Receita", "D Despesa / C Caixa", "D Bancos / C Capital Social"], "Banco aumenta (débito) e caixa diminui (crédito)."),
    ("apropriação de salários do mês, para pagar no mês seguinte", "D Despesa de Salários / C Salários a Pagar", ["D Salários a Pagar / C Despesa de Salários", "D Despesa de Salários / C Caixa", "D Caixa / C Salários a Pagar", "D Salários a Pagar / C Caixa"], "Despesa pela competência (débito) e obrigação (crédito)."),
]
for fato, r, ws, why in LANC:
    Q(ES, f"O lançamento correto para a {fato} é:", r,
      [(ws[0], "inverteu débito e crédito."), (ws[1], "usou a contrapartida errada."), (ws[2], "trocou uma das contas."), (ws[3], "a conta debitada não corresponde ao fato.")],
      ["Ativo e despesa aumentam a débito; passivo, PL e receita aumentam a crédito.", why, f"<b>{r}</b>."], "Débito: ativo e despesa sobem. Crédito: passivo, PL e receita sobem.", "Montar o lançamento.")


def es_balancete():
    d = [rnd.choice(range(5, 40)) * 1000 for _ in range(3)]
    c2 = rnd.choice(range(5, 30)) * 1000
    c1 = sum(d) - c2
    if c1 <= 0:
        raise AssertionError
    Q(ES, f"Em um balancete, os saldos devedores são {br(d[0])}, {br(d[1])} e {br(d[2])}. Há dois saldos credores: um de {br(c2)} e outro desconhecido. Para o balancete fechar, o saldo credor desconhecido deve ser:", br(c1),
      [(br(sum(d)), "não tirou o credor já conhecido."), (br(sum(d) + c2), "somou o credor conhecido."), (br(c2), "repetiu o credor conhecido."), (br(c1 - 1000), "errou a soma dos devedores.")],
      [f"Total devedor = {sum(d):,}.".replace(",", "."), "Total credor deve ser igual.", f"Desconhecido = {sum(d):,} − {c2:,} = <b>{br(c1)}</b>.".replace(",", ".")], "Balancete: soma D = soma C.", "Fechar o balancete.")


many(es_balancete, 4)
for q, r, w, st, d, p in [
    ("O Livro Razão tem como característica:", "agrupar os lançamentos por conta, mostrando a movimentação e o saldo de cada uma.",
     [("registrar os fatos em ordem cronológica.", "isso é o Diário."), ("listar apenas o saldo final da empresa.", "detalha cada conta."), ("substituir o balanço.", "não substitui."), ("ser facultativo para todas as empresas.", "é obrigatório na escrituração.")],
     ["Diário: por data.", "Razão: por conta.", "Mostra a movimentação de cada conta."], "Razão = por conta.", "Livro Razão."),
    ("No razonete (conta em T), o lado esquerdo e o lado direito representam, respectivamente:", "débito e crédito.",
     [("crédito e débito.", "é o contrário."), ("ativo e passivo.", "a conta T é de uma conta só."), ("receita e despesa.", "não é isso."), ("saldo inicial e saldo final.", "não é isso.")],
     ["Convenção da conta em T.", "Esquerda: débito. Direita: crédito.", "Vale para qualquer conta."], "T: esquerda débito, direita crédito.", "Razonete."),
    ("Uma conta do ativo tem natureza:", "devedora: aumenta a débito e diminui a crédito.",
     [("credora: aumenta a crédito.", "isso é passivo, PL e receita."), ("nula.", "não existe."), ("sempre credora no fim do ano.", "não."), ("variável, sem regra.", "há regra.")],
     ["Ativo e despesa: natureza devedora.", "Aumentam a débito.", "Diminuem a crédito."], "Ativo: débito aumenta.", "Natureza das contas."),
    ("Uma conta do passivo tem saldo normalmente:", "credor.",
     [("devedor.", "é o do ativo."), ("igual a zero.", "não."), ("devedor nas receitas.", "receita é credora."), ("sem natureza definida.", "é credora.")],
     ["Passivo, PL e receitas: natureza credora.", "Aumentam a crédito.", "Saldo credor."], "Passivo: saldo credor.", "Natureza do passivo."),
    ("O lançamento de 1ª fórmula envolve:", "uma conta debitada e uma conta creditada.",
     [("uma conta debitada e duas creditadas.", "é 2ª fórmula."), ("duas debitadas e uma creditada.", "é 3ª fórmula."), ("duas debitadas e duas creditadas.", "é 4ª fórmula."), ("apenas débitos.", "não existe.")],
     ["1ª: 1 débito e 1 crédito.", "2ª: 1 débito e vários créditos.", "3ª: vários débitos e 1 crédito; 4ª: vários de cada."], "1ª fórmula: 1 D e 1 C.", "Fórmulas de lançamento."),
    ("Compra de mercadorias de R$ 10.000, metade à vista e metade a prazo, gera lançamento de:", "2ª fórmula: D Estoques 10.000 / C Caixa 5.000 e C Fornecedores 5.000.",
     [("1ª fórmula: D Estoques / C Caixa 10.000.", "ignorou a parte a prazo."), ("3ª fórmula: D Caixa e D Fornecedores / C Estoques.", "inverteu."), ("1ª fórmula: D Fornecedores / C Estoques.", "inverteu e ignorou o caixa."), ("4ª fórmula com receita.", "não há receita na compra.")],
     ["Uma conta debitada: Estoques 10.000.", "Duas creditadas: Caixa 5.000 e Fornecedores 5.000.", "1 débito e 2 créditos: 2ª fórmula."], "1 D e 2 C: 2ª fórmula.", "Lançamento de 2ª fórmula."),
    ("Os elementos essenciais de um lançamento no Diário são:", "data, conta debitada, conta creditada, histórico e valor.",
     [("apenas o valor.", "faltam os demais."), ("apenas data e valor.", "faltam contas e histórico."), ("conta e assinatura do sócio.", "não é o padrão."), ("saldo final da empresa.", "não é do lançamento.")],
     ["Quando: data.", "Onde: contas de débito e crédito.", "O quê e quanto: histórico e valor."], "Data, D, C, histórico, valor.", "Elementos do lançamento."),
    ("Um erro de escrituração em que se lançou o valor certo na conta errada pode ser corrigido por:", "estorno do lançamento errado e novo lançamento correto.",
     [("rasura no livro Diário.", "rasuras não são permitidas."), ("apagar a página do livro.", "não é permitido."), ("ignorar, pois o total não muda.", "a conta fica errada."), ("aumentar o capital social.", "não tem relação.")],
     ["Livros não admitem rasuras.", "Faz-se o estorno (lançamento inverso).", "Depois, o lançamento correto."], "Erro? Estorne e lance de novo.", "Correção de erros."),
    ("O balancete de verificação detecta com facilidade:", "erros que deixam débitos e créditos com totais diferentes.",
     [("lançamento em conta errada com valor certo.", "os totais continuam iguais."), ("lançamento duplicado em D e C.", "os totais continuam iguais."), ("omissão completa de um fato.", "os totais continuam iguais."), ("qualquer fraude.", "não detecta tudo.")],
     ["O balancete compara total devedor e total credor.", "Só acusa erro que desequilibra os totais.", "Outros erros passam despercebidos."], "Balancete só pega desequilíbrio.", "Limites do balancete."),
]:
    Q(ES, q, r, w, st, d, p)

# =====================================================================
# Contas contábeis (25)
# =====================================================================
CLS = [
    ("Caixa", "ativo"), ("Bancos conta movimento", "ativo"), ("Clientes (duplicatas a receber)", "ativo"), ("Estoques de mercadorias", "ativo"),
    ("Veículos", "ativo"), ("Fornecedores", "passivo"), ("Impostos a recolher", "passivo"), ("Empréstimos bancários", "passivo"),
    ("Salários a pagar", "passivo"), ("Capital social", "patrimônio líquido"), ("Reserva legal", "patrimônio líquido"), ("Receita de vendas", "receita"),
    ("Receita de juros", "receita"), ("Despesa de aluguel", "despesa"), ("Despesa de energia elétrica", "despesa"), ("Despesa de juros", "despesa"),
]
GRUPOS = ["ativo", "passivo", "patrimônio líquido", "receita", "despesa"]
WHY = {"ativo": "é bem ou direito", "passivo": "é obrigação", "patrimônio líquido": "é capital próprio", "receita": "aumenta o resultado", "despesa": "reduz o resultado"}
for nome, g in CLS:
    ws = [x for x in GRUPOS if x != g]
    Q(CT, f"A conta “{nome}” é classificada como conta de:", g,
      [(w, f"{nome} {WHY[g]}; {w} não é a classificação.") for w in ws],
      [f"Pergunte: {nome} é bem/direito, obrigação, capital próprio, receita ou despesa?", f"{nome} {WHY[g]}.", f"Classificação: <b>{g}</b>."], "Bens e direitos: ativo. Obrigações: passivo. Capital: PL.", "Classificar a conta.")


def ct_res():
    r = [rnd.choice(range(20, 90)) * 1000 for _ in range(2)]
    d = [rnd.choice(range(5, 30)) * 1000 for _ in range(3)]
    res = sum(r) - sum(d)
    Q(CT, f"No período, a empresa teve receitas de {br(r[0])} e {br(r[1])}, e despesas de {br(d[0])}, {br(d[1])} e {br(d[2])}. O resultado foi:", ("lucro de " if res >= 0 else "prejuízo de ") + br(abs(res)),
      [(("lucro de " if res >= 0 else "prejuízo de ") + br(sum(r)), "não tirou as despesas."), (("prejuízo de " if res >= 0 else "lucro de ") + br(abs(res)), "trocou lucro por prejuízo."), (("lucro de " if res >= 0 else "prejuízo de ") + br(abs(res) + d[2]), "esqueceu uma despesa."), (("lucro de " if res >= 0 else "prejuízo de ") + br(sum(r) + sum(d)), "somou receitas e despesas.")],
      [f"Receitas = {sum(r):,}.".replace(",", "."), f"Despesas = {sum(d):,}.".replace(",", "."), f"Resultado = receitas − despesas = <b>{br(res)}</b>."], "Resultado = receitas − despesas.", "Apurar o resultado.")


many(ct_res, 5)
for q, r, w, st, d, p in [
    ("Depreciação de um veículo da empresa é registrada como:", "despesa, e reduz o valor contábil do bem por meio da depreciação acumulada.",
     [("receita do período.", "é perda de valor, não ganho."), ("aumento do ativo.", "reduz o ativo."), ("passivo exigível.", "não é dívida."), ("capital social.", "não tem relação.")],
     ["O bem perde valor com o uso.", "A perda vira despesa de depreciação.", "A depreciação acumulada reduz o bem no ativo."], "Depreciação: despesa e conta redutora.", "Depreciação."),
    ("A conta “Depreciação acumulada” é classificada como:", "conta redutora do ativo.",
     [("conta do passivo.", "não é dívida."), ("conta de receita.", "não é ganho."), ("conta do patrimônio líquido.", "não é capital."), ("conta do ativo circulante que soma ao caixa.", "ela reduz o imobilizado.")],
     ["Fica no ativo, junto do imobilizado.", "Tem saldo credor e diminui o bem.", "Redutora do ativo."], "Acumulada = redutora.", "Contas redutoras."),
    ("“Duplicatas descontadas” e “Provisão para devedores duvidosos” têm em comum serem contas:", "redutoras.",
     [("de receita.", "não são ganhos."), ("de despesa.", "a provisão gera despesa, mas a conta é redutora."), ("do patrimônio líquido.", "não são capital."), ("do ativo circulante que aumentam o caixa.", "reduzem saldos.")],
     ["Ambas diminuem o valor de outra conta.", "Têm saldo contrário ao do grupo.", "São redutoras."], "Diminui outra conta: redutora.", "Contas redutoras."),
    ("Custo e despesa diferem porque:", "custo é gasto ligado à produção ou aquisição do que se vende; despesa é gasto para administrar e vender.",
     [("são exatamente a mesma coisa.", "têm naturezas diferentes."), ("custo é sempre maior que despesa.", "não há regra de valor."), ("despesa vai para o estoque.", "é o custo que fica no estoque."), ("custo nunca afeta o resultado.", "afeta quando o produto é vendido (CMV).")],
     ["Custo: ligado ao produto (fica no estoque).", "Despesa: ligada a administrar e vender.", "Custo vira CMV ao vender."], "Custo = produto; despesa = gestão e venda.", "Custo x despesa."),
]:
    Q(CT, q, r, w, st, d, p)

# =====================================================================
# Análise de movimentações financeiras (25)
# =====================================================================
def mv_saldo():
    si = rnd.choice([1, 2, 3, 5, 8]) * 1000
    ent = [rnd.choice(range(2, 15)) * 500 for _ in range(3)]
    sai = [rnd.choice(range(1, 10)) * 500 for _ in range(2)]
    sf = si + sum(ent) - sum(sai)
    Q(MV, f"Uma conta começou o mês com {br(si)}. Teve entradas de {br(ent[0])}, {br(ent[1])} e {br(ent[2])}, e saídas de {br(sai[0])} e {br(sai[1])}. O saldo final é:", br(sf),
      [(br(si + sum(ent) + sum(sai)), "somou as saídas."), (br(sum(ent) - sum(sai)), "esqueceu o saldo inicial."), (br(si + sum(ent)), "esqueceu as saídas."), (br(sf - ent[2]), "esqueceu uma entrada.")],
      [f"Entradas: {sum(ent):,}. Saídas: {sum(sai):,}.".replace(",", "."), "Saldo final = inicial + entradas − saídas.", f"<b>{br(sf)}</b>."], "SF = SI + E − S.", "Calcular o saldo.")


def mv_conc():
    ext = rnd.choice(range(10, 40)) * 1000
    chq = rnd.choice(range(1, 8)) * 500
    tar = rnd.choice([30, 45, 60, 90])
    emp = ext - chq + tar
    Q(MV, f"Na conciliação, o extrato mostra saldo de {br(ext)}. A empresa emitiu um cheque de {br(chq)} ainda não compensado, e o banco debitou tarifa de {br(tar)} ainda não lançada pela empresa. O saldo no controle da empresa, antes de lançar a tarifa, é:", br(emp),
      [(br(ext - chq - tar), "subtraiu a tarifa, que ainda não está no controle da empresa."), (br(ext + chq + tar), "somou o cheque, que já saiu no controle."), (br(ext), "ignorou as duas diferenças."), (br(ext + chq - tar), "inverteu os efeitos.")],
      ["O cheque já saiu no controle da empresa, mas não no extrato: empresa = extrato − cheque.", "A tarifa já saiu no extrato, mas não na empresa: empresa = extrato + tarifa.", f"{ext:,} − {chq:,} + {tar} = <b>{br(emp)}</b>.".replace(",", ".")], "Conciliação: explique cada diferença.", "Conciliar saldos.")


def mv_frac():
    lim = rnd.choice([10000, 50000])
    n = rnd.choice([5, 6, 8, 10, 12])
    v = lim - rnd.choice([100, 200, 500, 1000])
    Q(MV, f"Em dois dias, uma conta recebeu {n} depósitos em espécie de {br(v)} cada, sempre logo abaixo de {br(lim)}. O total depositado e o padrão observado são:", f"{br(n * v)}; fracionamento",
      [(f"{br(v)}; fracionamento", "é um depósito só, não o total."), (f"{br(n * v)}; movimentação recorrente lícita", "valores logo abaixo do limite em pouco tempo é fracionamento."), (f"{br(n * lim)}; fracionamento", "usou o limite, não o valor depositado."), (f"{br(n * v)}; conciliação bancária", "conciliação é comparar registros.")],
      [f"Total = {n} × {v:,} = {n * v:,}.".replace(",", "."), "Vários depósitos logo abaixo do limite, em pouco tempo.", "Padrão típico de <b>fracionamento</b> (indício, não prova)."], "Muitos valores logo abaixo do limite: fracionamento.", "Identificar fracionamento.")


many(mv_saldo, 6); many(mv_conc, 4); many(mv_frac, 3)
for q, r, w, st, d, p in [
    ("Em análise financeira, “movimentação atípica” é aquela:", "incompatível com o perfil, a renda ou o histórico do titular.",
     [("sempre ligada a crime comprovado.", "é indício, não prova."), ("feita em dias úteis.", "dia útil não define atipicidade."), ("igual ao salário mensal.", "isso é recorrente e compatível."), ("de valor pequeno.", "valor sozinho não define.")],
     ["Compare com o perfil do titular.", "O que foge do padrão é atípico.", "Merece análise, sem concluir crime."], "Atípico = fora do perfil.", "Movimentação atípica."),
    ("Recursos que entram e saem da conta no mesmo dia, sem permanecer, caracterizam:", "conta de passagem.",
     [("aplicação de longo prazo.", "o dinheiro não permanece."), ("conciliação bancária.", "é outra coisa."), ("depreciação.", "é perda de valor de bens."), ("receita recorrente.", "não há relação.")],
     ["O dinheiro só passa pela conta.", "Entra e sai rapidamente.", "Conta de passagem: indício de intermediação."], "Entra e sai logo: conta de passagem.", "Conta de passagem."),
    ("Ao cruzar extratos de várias contas, o analista busca principalmente:", "vínculos entre pessoas, como origens e destinos em comum.",
     [("apagar dados repetidos.", "não se descarta evidência."), ("calcular a depreciação.", "não é o objetivo."), ("provar crime só pelo valor.", "valor isolado não prova."), ("reduzir o número de contas.", "não é o objetivo.")],
     ["Cruzar é relacionar bases diferentes.", "Mostra quem paga quem e com que frequência.", "Revela redes e intermediários."], "Cruzar revela vínculos.", "Cruzamento de dados."),
    ("Um demonstrativo de movimentação, para ser útil a uma investigação, deve preferencialmente estar:", "organizado em ordem cronológica, com origem, destino e valores totalizados.",
     [("em ordem alfabética de cores.", "sem sentido."), ("sem datas, para simplificar.", "datas são essenciais."), ("apenas com saldos finais.", "perde o caminho do dinheiro."), ("misturado entre contas, sem identificação.", "impede a análise.")],
     ["Ordem cronológica mostra a sequência.", "Origem e destino mostram o caminho.", "Totais facilitam conclusões."], "Cronologia + origem + destino + totais.", "Organizar demonstrativo."),
    ("O fluxo de caixa de um período é positivo quando:", "as entradas superam as saídas.",
     [("as saídas superam as entradas.", "seria negativo."), ("o saldo inicial é alto.", "o fluxo é do período."), ("há muitos lançamentos.", "quantidade não define."), ("não houve movimentação.", "seria zero.")],
     ["Fluxo = entradas − saídas.", "Positivo se entradas > saídas.", "O saldo aumenta."], "E > S: fluxo positivo.", "Fluxo de caixa."),
    ("Transferências do mesmo valor, todo dia 5, para o mesmo destinatário, são exemplo de movimentação:", "recorrente.",
     [("fracionada.", "fracionamento divide um valor grande."), ("atípica por natureza.", "regularidade costuma ser lícita."), ("de passagem.", "não há entrada e saída imediata."), ("estornada.", "não há estorno.")],
     ["Mesmo valor, mesma data, mesmo destino.", "Repetição regular.", "Recorrente (ex.: aluguel)."], "Repete igual: recorrente.", "Movimentação recorrente."),
    ("Ao encontrar indício de lavagem de dinheiro em extratos, a conduta correta do analista é:", "documentar o achado, cruzar dados e encaminhar à autoridade competente.",
     [("alterar o extrato para corrigir os valores.", "adulteração é inadmissível."), ("avisar o investigado.", "prejudica a investigação."), ("descartar o indício.", "deve ser apurado."), ("concluir a culpa sem outras provas.", "indício não é prova.")],
     ["Registre o que foi encontrado.", "Busque confirmação em outras fontes.", "Encaminhe pelos canais oficiais."], "Documente, cruze, encaminhe.", "Conduta diante de indício."),
]:
    Q(MV, q, r, w, st, d, p)

# =====================================================================
# Sistema bancário e operações financeiras (25)
# =====================================================================
def bk_extrato():
    si = rnd.choice([5, 8, 10, 12]) * 100
    c = [rnd.choice(range(2, 20)) * 50 for _ in range(2)]
    d = [rnd.choice(range(1, 10)) * 50 for _ in range(3)]
    sf = si + sum(c) - sum(d)
    Q(BK, f"Extrato: saldo anterior {br(si)}; CRÉDITO PIX {br(c[0])}; DÉBITO BOLETO {br(d[0])}; CRÉDITO TED {br(c[1])}; DÉBITO TARIFA {br(d[1])}; DÉBITO PIX {br(d[2])}. O saldo final é:", br(sf),
      [(br(si + sum(c) + sum(d)), "somou os débitos; débito é saída."), (br(si - sum(c) + sum(d)), "inverteu crédito e débito."), (br(sum(c) - sum(d)), "esqueceu o saldo anterior."), (br(sf - d[1]), "contou a tarifa duas vezes.")],
      [f"Créditos (entradas): {sum(c):,}.".replace(",", "."), f"Débitos (saídas): {sum(d):,}.".replace(",", "."), f"Saldo = {si} + {sum(c)} − {sum(d)} = <b>{br(sf)}</b>."], "Extrato: crédito soma, débito subtrai.", "Ler o extrato.")


many(bk_extrato, 6)
for q, r, w, st, d, p in [
    ("A TED (Transferência Eletrônica Disponível) caracteriza-se por:", "transferir recursos entre bancos diferentes, em geral em dias e horários de expediente bancário.",
     [("funcionar 24 horas todos os dias como o PIX.", "essa é a marca do PIX."), ("só funcionar dentro do mesmo banco.", "é entre bancos."), ("ser feita apenas em cheque.", "é eletrônica."), ("não identificar o destinatário.", "identifica CPF/CNPJ e conta.")],
     ["TED move dinheiro entre instituições.", "Depende da janela de funcionamento do sistema.", "O PIX é que funciona sempre."], "TED: entre bancos, em horário de expediente.", "Características da TED."),
    ("A chave PIX pode ser:", "CPF/CNPJ, e-mail, número de celular ou chave aleatória.",
     [("apenas o número do cartão de crédito.", "não é chave PIX."), ("apenas a senha do banco.", "senha nunca é chave."), ("apenas o endereço residencial.", "não é chave PIX."), ("apenas o número do boleto.", "não é chave PIX.")],
     ["A chave identifica a conta de destino.", "Tipos: CPF/CNPJ, e-mail, celular, aleatória.", "Facilita o envio sem dados bancários completos."], "Chave PIX: CPF, e-mail, celular ou aleatória.", "Chaves PIX."),
    ("As três fases clássicas da lavagem de dinheiro são:", "colocação, ocultação (dissimulação) e integração.",
     [("compra, venda e lucro.", "não são as fases."), ("depósito, saque e transferência.", "são operações, não fases."), ("abertura, movimentação e encerramento de conta.", "não são as fases."), ("investimento, financiamento e operação.", "são grupos da DFC.")],
     ["Colocação: o dinheiro entra no sistema.", "Ocultação: operações para apagar o rastro.", "Integração: volta como se fosse lícito."], "Coloca, oculta, integra.", "Fases da lavagem."),
    ("O sigilo bancário pode ser afastado, em investigação criminal, por meio de:", "decisão judicial fundamentada.",
     [("pedido verbal do investigador ao gerente.", "não basta."), ("simples curiosidade de terceiros.", "não é permitido."), ("publicação em rede social.", "não afasta sigilo."), ("acordo entre bancos.", "não é o meio legal.")],
     ["Dados bancários são protegidos por sigilo.", "Na investigação criminal, a quebra depende de ordem judicial.", "A decisão deve ser fundamentada."], "Quebra de sigilo: ordem judicial.", "Sigilo bancário."),
    ("O boleto bancário é um instrumento de:", "cobrança, com código de barras, pago até o vencimento ou com encargos depois.",
     [("transferência instantânea entre pessoas físicas.", "isso é o PIX."), ("crédito rotativo.", "é do cartão."), ("investimento de renda fixa.", "não é investimento."), ("identificação do correntista.", "não é a função.")],
     ["Quem cobra emite o boleto.", "Quem paga quita no banco ou app.", "Após o vencimento, pode haver multa e juros."], "Boleto = cobrança.", "Boleto."),
    ("No cartão de débito, o valor da compra:", "é descontado da conta corrente na hora da operação.",
     [("é pago só na fatura do mês seguinte.", "isso é crédito."), ("nunca sai da conta.", "sai na hora."), ("é sempre parcelado.", "não é."), ("gera juros rotativos.", "isso é crédito.")],
     ["Débito usa o saldo da conta.", "O desconto é imediato.", "Sem fatura."], "Débito sai na hora.", "Cartão de débito."),
    ("Um saque em espécie de valor elevado, incompatível com a renda declarada do titular, é para o analista:", "um indício a ser investigado, que pode ser comunicado aos órgãos de controle.",
     [("prova de crime de lavagem.", "é indício, não prova."), ("operação proibida por lei.", "saque é lícito."), ("irrelevante para a análise.", "é relevante."), ("motivo para bloquear a conta sem ordem.", "o bloqueio depende de decisão.")],
     ["Compare o valor com a renda.", "Incompatibilidade gera indício.", "Investigue e comunique pelos canais legais."], "Incompatível com a renda: indício.", "Saque atípico."),
    ("O extrato bancário de uma pessoa jurídica identifica as contrapartes principalmente pelo:", "CNPJ ou CPF da outra parte e pelos dados bancários.",
     [("nome da cidade apenas.", "insuficiente."), ("horário do almoço do titular.", "irrelevante."), ("modelo do celular usado.", "não consta."), ("número da carteira de motorista.", "não consta em regra.")],
     ["Cada operação traz a contraparte.", "CPF/CNPJ é o identificador mais seguro.", "Com banco, agência e conta."], "Contraparte = CPF/CNPJ.", "Identificar contrapartes."),
    ("Cheque pré-datado apresentado antes da data combinada:", "pode ser pago pelo banco, pois o cheque é ordem de pagamento à vista.",
     [("é sempre devolvido pelo banco.", "o banco paga se houver fundos."), ("vira nota promissória.", "não muda de natureza."), ("perde o valor.", "não perde."), ("só pode ser pago em cartório.", "é pago pelo banco.")],
     ["Cheque é ordem de pagamento à vista.", "A data combinada é acordo entre as partes.", "Apresentado antes, o banco pode pagar."], "Cheque é à vista.", "Cheque pré-datado."),
    ("Operações em “criptoativos” chamam atenção na investigação financeira porque:", "podem ser usadas para transferir valores com menos rastreabilidade se não houver identificação.",
     [("são proibidas no Brasil.", "não são proibidas."), ("não têm valor econômico.", "têm valor."), ("aparecem sempre no extrato bancário comum.", "nem sempre."), ("são iguais ao boleto.", "não são.")],
     ["Criptoativos circulam fora do sistema bancário tradicional.", "Corretoras identificam usuários, mas carteiras podem ser anônimas.", "Por isso exigem atenção."], "Cripto: rastreio mais difícil.", "Criptoativos."),
    ("O Banco Central do Brasil, no sistema financeiro, tem entre suas funções:", "regular e fiscalizar as instituições financeiras e executar a política monetária.",
     [("abrir contas para pessoas físicas.", "não atende o público."), ("julgar crimes financeiros.", "isso é do Judiciário."), ("arrecadar impostos.", "é da Receita Federal."), ("emitir carteiras de identidade.", "não é função.")],
     ["O BC é a autoridade monetária.", "Regula e fiscaliza bancos.", "Cuida da moeda e do PIX."], "BC: regula bancos e a moeda.", "Banco Central."),
    ("Em uma investigação, o pedido aos bancos de dados de contas e movimentações, após autorização judicial, costuma ser feito por meio do sistema:", "SIMBA ou equivalente de afastamento de sigilo bancário.",
     [("SISU.", "é seleção de universidades."), ("PIS.", "é programa trabalhista."), ("CNH digital.", "é documento de trânsito."), ("Detran.", "é órgão de trânsito.")],
     ["Com a ordem judicial, os bancos enviam os dados.", "Usa-se sistema próprio para receber e analisar (ex.: SIMBA).", "Facilita o cruzamento."], "Afastamento de sigilo: sistema dedicado.", "Recebimento de dados bancários."),
]:
    Q(BK, q, r, w, st, d, p)

# =====================================================================
# Perícia, ética e notas explicativas (15)
# =====================================================================
for q, r, w, st, d, p in [
    ("A perícia contábil tem como objetivo:", "levar à instância decisória elementos de prova técnica para a solução de um litígio.",
     [("substituir o juiz na decisão.", "o perito auxilia, não decide."), ("elaborar o balanço anual da empresa.", "isso é contabilidade comum."), ("cobrar dívidas do réu.", "não é função."), ("defender uma das partes a qualquer custo.", "deve ser imparcial.")],
     ["Perícia é prova técnica.", "Auxilia quem decide (juiz, autoridade).", "Com base em exame contábil."], "Perito informa; juiz decide.", "Objetivo da perícia."),
    ("O documento em que o perito contador registra suas conclusões é o:", "laudo pericial.",
     [("parecer de auditoria.", "é do auditor."), ("balancete.", "é relatório contábil comum."), ("livro Diário.", "é livro de registro."), ("boletim de ocorrência.", "é documento policial.")],
     ["O perito do juízo elabora o laudo.", "O assistente técnico emite parecer.", "Laudo pericial."], "Perito: laudo. Assistente: parecer.", "Laudo pericial."),
    ("O assistente técnico, na perícia contábil, é:", "o profissional indicado pela parte para acompanhar a perícia e emitir parecer.",
     [("o juiz da causa.", "não."), ("o perito nomeado pelo juiz.", "esse é o perito do juízo."), ("o advogado da parte contrária.", "não."), ("o escrivão do cartório.", "não.")],
     ["O juiz nomeia o perito.", "Cada parte pode indicar um assistente técnico.", "O assistente emite parecer técnico."], "Assistente = da parte.", "Assistente técnico."),
    ("Diante de impedimento ou suspeição (por exemplo, ser parente de uma das partes), o perito deve:", "declarar-se impedido ou suspeito e não atuar na perícia.",
     [("atuar normalmente e manter sigilo.", "fere a imparcialidade."), ("cobrar honorários maiores.", "sem relação."), ("pedir à parte que desista.", "não é o caminho."), ("concluir a favor do parente.", "é antiético.")],
     ["O perito deve ser imparcial.", "Vínculo com a parte compromete isso.", "Declara impedimento e deixa a perícia."], "Vínculo com a parte: não atua.", "Impedimento do perito."),
    ("No Código de Ética do contador, é dever do profissional:", "guardar sigilo sobre o que souber em razão do exercício profissional.",
     [("divulgar dados do cliente para concorrentes.", "viola o sigilo."), ("assinar documentos que não elaborou nem revisou.", "é vedado."), ("aceitar serviço sem capacidade técnica.", "é vedado."), ("ocultar erros encontrados.", "é vedado.")],
     ["Sigilo protege o cliente.", "Só é quebrado em hipóteses legais.", "É dever ético."], "Contador guarda sigilo.", "Ética: sigilo."),
    ("É vedado ao contador, segundo o Código de Ética:", "assinar documentos ou peças contábeis elaborados por outros sem orientação e supervisão.",
     [("cobrar honorários pelo serviço.", "é permitido."), ("recusar serviço fora da sua competência.", "é recomendado."), ("guardar sigilo profissional.", "é dever."), ("atualizar-se tecnicamente.", "é dever.")],
     ["Assinar é assumir responsabilidade.", "Não se assina o que não se acompanhou.", "É vedado."], "Não assine o que não fez nem revisou.", "Ética: vedações."),
    ("As notas explicativas fazem parte:", "das demonstrações contábeis, complementando-as.",
     [("apenas dos livros fiscais.", "fazem parte das demonstrações."), ("do contrato social.", "não."), ("da folha de pagamento.", "não."), ("do laudo pericial.", "não necessariamente.")],
     ["As demonstrações incluem BP, DRE, DFC etc.", "As notas explicativas completam o conjunto.", "São parte integrante."], "Notas são parte das demonstrações.", "Notas explicativas."),
    ("Nas notas explicativas, é comum a entidade divulgar:", "as práticas contábeis adotadas e informações sobre riscos e eventos relevantes.",
     [("a senha dos sistemas contábeis.", "absurdo."), ("apenas o nome do contador.", "insuficiente."), ("os lançamentos diários completos.", "é do Diário."), ("somente a lista de clientes.", "não.")],
     ["Explicam os critérios usados nos números.", "Mostram riscos, contingências e eventos subsequentes.", "Ajudam o usuário a entender."], "Notas: critérios, riscos, eventos.", "Conteúdo das notas."),
    ("Na perícia criminal sobre fraude contábil, o exame de documentos e lançamentos serve para:", "verificar a materialidade e a forma da fraude, com base técnica.",
     [("fixar a pena do réu.", "é do juiz."), ("decidir a culpa sem processo.", "não."), ("apagar provas irregulares.", "não."), ("substituir o inquérito.", "a perícia integra a investigação.")],
     ["A perícia examina vestígios técnicos.", "Mostra se e como ocorreu a fraude.", "A decisão cabe ao juiz."], "Perícia prova o fato; juiz julga.", "Perícia em fraude."),
    ("O perito contador do juízo é nomeado pelo:", "juiz.",
     [("réu.", "o réu pode indicar assistente técnico."), ("autor da ação.", "pode indicar assistente técnico."), ("delegado de polícia, em processo civil.", "no processo judicial, quem nomeia é o juiz."), ("Conselho de Contabilidade.", "o conselho registra, não nomeia.")],
     ["Perito do juízo é auxiliar da justiça.", "É nomeado pelo juiz.", "As partes indicam assistentes."], "Juiz nomeia o perito.", "Nomeação do perito."),
    ("Quesitos, na perícia, são:", "perguntas formuladas pelo juiz ou pelas partes, a serem respondidas pelo perito.",
     [("os honorários do perito.", "não."), ("os livros contábeis da empresa.", "não."), ("as conclusões finais da sentença.", "não."), ("os anexos do balanço.", "não.")],
     ["As partes e o juiz querem saber pontos técnicos.", "Formulam perguntas: quesitos.", "O perito responde no laudo."], "Quesito = pergunta ao perito.", "Quesitos."),
    ("A independência e a imparcialidade do perito significam que ele deve:", "basear as conclusões apenas nos fatos e na técnica, sem favorecer qualquer parte.",
     [("concluir a favor de quem o pagou.", "fere a imparcialidade."), ("seguir a opinião do advogado.", "não."), ("ouvir só uma das partes.", "não."), ("ocultar fatos desfavoráveis ao réu.", "não.")],
     ["O laudo deve ser técnico.", "Sem tomar partido.", "Fatos e evidências decidem."], "Perito: técnico e imparcial.", "Imparcialidade."),
    ("Os eventos subsequentes divulgados em notas explicativas são:", "fatos relevantes ocorridos entre a data do balanço e a data de autorização das demonstrações.",
     [("fatos de anos anteriores já encerrados.", "não."), ("previsões de vendas para daqui a dez anos.", "não."), ("os lançamentos do primeiro dia do ano.", "não."), ("as despesas pagas em dinheiro.", "não.")],
     ["Depois da data do balanço, algo relevante acontece.", "Antes de as demonstrações serem divulgadas.", "Deve ser informado nas notas."], "Evento subsequente: após o balanço, antes da divulgação.", "Eventos subsequentes."),
    ("Ao perceber que a empresa cliente quer ocultar uma dívida do balanço, o contador deve:", "recusar-se a registrar informação falsa e orientar sobre o registro correto.",
     [("ocultar a dívida, pois o cliente paga.", "é antiético e ilegal."), ("registrar a dívida como receita.", "é fraude."), ("apagar o balanço anterior.", "não."), ("assinar sem ler.", "é vedado.")],
     ["As demonstrações devem refletir a realidade.", "Ocultar dívida é fraude.", "O contador recusa e orienta."], "Nunca registre falso.", "Ética diante de fraude."),
    ("O exame pericial contábil que verifica a compatibilidade entre documentos e lançamentos é chamado de:", "exame (ou indagação e investigação) documental.",
     [("arbitramento.", "é estimativa de valor."), ("avaliação de imóveis.", "outro tipo."), ("certificação digital.", "não é perícia."), ("conciliação de cartões.", "não é termo pericial.")],
     ["O perito confronta documentos e registros.", "Verifica se batem.", "Exame documental."], "Documento x lançamento: exame.", "Procedimentos periciais."),
]:
    Q(PE, q, r, w, st, d, p)

salvar()
