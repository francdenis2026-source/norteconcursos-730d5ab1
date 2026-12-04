#!/usr/bin/env python3
"""Raciocínio Lógico (lote 2): questões com resposta calculada por programa (sem fonte jurídica). python3 scripts/content-rl-2.py"""
import sys, pathlib, random, math, itertools
from fractions import Fraction as Fr
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar
rnd = random.Random(20261205)
WR = "Resultado incorreto: refaça os passos do gabarito com os números do enunciado."
def many(fn, n, tries=200):
    got = 0; seen = {x["q"] for x in qlib.NEW}
    for _ in range(tries):
        before = len(qlib.NEW)
        try: fn()
        except AssertionError:
            del qlib.NEW[before:]; continue
        if len(qlib.NEW) > before:
            k = qlib.NEW[-1]["q"]
            if k in seen or sum(1 for x in qlib.NEW if x["q"] == k) > 1:
                qlib.NEW.pop(); continue
            seen.add(k); got += 1
            if got == n: return
    raise SystemExit("poucas questões: " + fn.__name__ + f" ({got}/{n})")
def brl(x):
    s = f"{float(x):,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")
    return "R$ " + s
def num(x): return f"{x:,}".replace(",", ".")
def mk(t, q, right, cands, steps, dica, pede, fmt=str):
    r = fmt(right); w = []
    for c in cands:
        if isinstance(c, (int, float)) and c < 0: continue
        s = fmt(c)
        if s != r and s not in w and c is not None: w.append(s)
    assert len(w) >= 4, "poucos distratores"
    Q(t, q, r, [(x, WR) for x in w[:4]], steps, dica, pede)
def fr(x): x = Fr(x); return f"{x.numerator}/{x.denominator}" if x.denominator != 1 else str(x.numerator)

# ---------- Proposições e negação
PRED = [("participou do treinamento", "não participou do treinamento"), ("é pontual", "não é pontual"), ("domina informática", "não domina informática"), ("atendeu à ocorrência", "não atendeu à ocorrência"), ("assinou o termo", "não assinou o termo"), ("registrou a ocorrência", "não registrou a ocorrência")]
SUJ = [("agentes", "agente"), ("servidores", "servidor"), ("candidatos", "candidato"), ("policiais", "policial"), ("escrivães", "escrivão")]
def neg_quant():
    (pl, sg), (p, n) = rnd.choice(SUJ), rnd.choice(PRED)
    k = rnd.choice(["todos", "nenhum", "algum"])
    if k == "todos": st, right = f"Todos os {pl} {p}.", f"Algum {sg} {n}."; w = [f"Nenhum {sg} {p}.", f"Todos os {pl} {n}.", f"Algum {sg} {p}.", f"Nenhum {sg} {n}."]
    elif k == "nenhum": st, right = f"Nenhum {sg} {p}.", f"Algum {sg} {p}."; w = [f"Todos os {pl} {p}.", f"Todos os {pl} {n}.", f"Algum {sg} {n}.", f"Nenhum {sg} {n}."]
    else: st, right = f"Algum {sg} {p}.", f"Nenhum {sg} {p}."; w = [f"Algum {sg} {n}.", f"Todos os {pl} {n}.", f"Todos os {pl} {p}.", f"Nenhum {sg} {n}."]
    mk("rl_prop", f"A negação lógica da proposição \"{st}\" é:", right, [right] + w, [f"A proposição é do tipo '{k}'.", "Todo ↔ Algum...não; Algum ↔ Nenhum; Nenhum ↔ Algum.", f"Negação: {right}"], "Negação de quantificadores: Todo→Algum não; Algum→Nenhum; Nenhum→Algum.", "A negação da proposição.", lambda x: x)
def neg_conj():
    a, b = rnd.sample(range(len(CL)), 2); (pa, na), (pb, nb) = CL[a], CL[b]
    e = rnd.choice(["e", "ou"]); o = "ou" if e == "e" else "e"
    st = f"O {pa} {e} o {pb}" if False else f"{cap(pa)} {e} {pb}."
    right = f"{cap(na)} {o} {nb}."
    w = [f"{cap(na)} {e} {nb}.", f"{cap(pa)} {o} {nb}.", f"{cap(na)} {e} {pb}.", f"{cap(pa)} {o} {pb}."]
    mk("rl_prop", f"A negação de \"{st}\" é:", right, [right] + w, ["Leis de De Morgan: nega-se cada parte e troca-se 'e' por 'ou' (e vice-versa).", f"Negação: {right}"], "¬(P e Q) = ¬P ou ¬Q; ¬(P ou Q) = ¬P e ¬Q.", "A negação da conjunção/disjunção.", lambda x: x)
def cap(s): return s[0].upper() + s[1:]
CL = [("o mandado é válido", "o mandado não é válido"), ("o preso foi informado de seus direitos", "o preso não foi informado de seus direitos"), ("a prova é lícita", "a prova é ilícita"), ("a viatura chegou", "a viatura não chegou"), ("o suspeito confessou", "o suspeito não confessou"), ("o flagrante foi lavrado", "o flagrante não foi lavrado"), ("o laudo foi concluído", "o laudo não foi concluído"), ("a testemunha compareceu", "a testemunha não compareceu"), ("o inquérito foi instaurado", "o inquérito não foi instaurado")]
def valor():
    vals = [rnd.random() < .5 for _ in range(3)]; assert len(set(vals)) == 2
    P, Qq, R = vals
    forms = {"p ∧ q": P and Qq, "p ∨ q": P or Qq, "p → q": (not P) or Qq, "q → r": (not Qq) or R, "¬p ∨ r": (not P) or R, "p ↔ r": P == R, "(p ∧ r) → q": (not (P and R)) or Qq, "¬(q ∨ r)": not (Qq or R), "p ∧ ¬r": P and not R, "q ↔ ¬r": Qq != R}
    keys = list(forms); rnd.shuffle(keys)
    tr = [k for k in keys if forms[k]]; fa = [k for k in keys if not forms[k]]
    assert tr and len(fa) >= 4
    right = tr[0]; opts = [right] + fa[:4]
    V = lambda b: "verdadeira" if b else "falsa"
    mk("rl_prop", f"Sabe-se que as proposições p, q e r são, respectivamente, {V(P)}, {V(Qq)} e {V(R)}. A única proposição composta verdadeira entre as alternativas é:" if len(tr) == 1 else "x", right, opts, [f"Valores: p = {'V' if P else 'F'}, q = {'V' if Qq else 'F'}, r = {'V' if R else 'F'}.", f"Calculando cada alternativa, apenas {right} resulta em V."], "Calcule cada composta com os valores dados.", "A proposição composta verdadeira.", lambda x: x)
# ---------- Condicionais
def cond_eq():
    a, b = rnd.sample(range(len(CL)), 2); (pa, na), (pb, nb) = CL[a], CL[b]
    st = f"Se {pa}, então {pb}."
    right = f"Se {nb}, então {na}."
    w = [f"Se {pb}, então {pa}.", f"Se {na}, então {nb}.", f"{cap(pa)} e {nb}.", f"{cap(na)} ou {nb}, e nada mais."]
    mk("rl_cond", f"Uma proposição logicamente equivalente a \"{st}\" é:", right, [right] + w, ["A equivalente por contraposição: 'Se não Q, então não P'.", f"Equivalente: {right}", "Recíproca e inversa não são equivalentes."], "Contrapositiva: se não Q, então não P.", "A equivalência da condicional.", lambda x: x)
def cond_neg():
    a, b = rnd.sample(range(len(CL)), 2); (pa, na), (pb, nb) = CL[a], CL[b]
    st = f"Se {pa}, então {pb}."
    right = f"{cap(pa)} e {nb}."
    w = [f"Se {na}, então {nb}.", f"{cap(na)} e {pb}.", f"Se {pb}, então {pa}.", f"{cap(na)} ou {nb}."]
    mk("rl_cond", f"A negação de \"{st}\" é:", right, [right] + w, ["Negação de P → Q: P e não Q (mantém a primeira parte e nega a segunda).", f"Negação: {right}"], "¬(P→Q) = P e ¬Q.", "A negação da condicional.", lambda x: x)
def cond_ou():
    a, b = rnd.sample(range(len(CL)), 2); (pa, na), (pb, nb) = CL[a], CL[b]
    st = f"{cap(na)} ou {pb}."
    right = f"Se {pa}, então {pb}."
    w = [f"Se {pb}, então {pa}.", f"Se {na}, então {nb}.", f"{cap(pa)} e {nb}.", f"Se {nb}, então {pa}."]
    mk("rl_cond", f"A proposição \"{st}\" é logicamente equivalente a:", right, [right] + w, ["'não P ou Q' equivale a 'P → Q'.", f"Equivalente: {right}"], "P → Q ≡ ¬P ∨ Q.", "A equivalência com o 'ou'.", lambda x: x)
# ---------- Conjuntos
def conj_nenhum():
    N = rnd.choice([40, 50, 60, 80, 100, 120]); a = rnd.randint(N // 3, N // 2 + 10); b = rnd.randint(N // 4, N // 2); c = rnd.randint(3, min(a, b) - 2)
    assert a + b - c < N
    right = N - (a + b - c)
    mk("rl_conj", f"Em um grupo de {N} policiais, {a} falam inglês, {b} falam espanhol e {c} falam os dois idiomas. Quantos não falam nenhum dos dois?", right, [right, N - a - b, N - (a + b), a + b - c, N - a - b - c, N - (a + b + c) + 2 * c + 1], [f"União: {a} + {b} − {c} = {a + b - c}.", f"Nenhum: {N} − {a + b - c} = {right}."], "Inclusão-exclusão: |A∪B| = |A|+|B|−|A∩B|.", "Quantos não falam nenhum.", str)
def conj_apenas():
    a = rnd.randint(20, 50); b = rnd.randint(20, 50); c = rnd.randint(5, min(a, b) - 5)
    kind = rnd.choice(["A", "B", "um"])
    right = {"A": a - c, "B": b - c, "um": a + b - 2 * c}[kind]
    txt = {"A": "somente o curso A", "B": "somente o curso B", "um": "exatamente um dos dois cursos"}[kind]
    mk("rl_conj", f"Em uma turma, {a} alunos fizeram o curso A, {b} fizeram o curso B e {c} fizeram os dois. Quantos fizeram {txt}?", right, [right, a, b, a + b - c, a - c + 1, b - c - 1, a + b, c], [f"Só A = {a} − {c} = {a - c}; só B = {b} − {c} = {b - c}.", f"Resposta: {right}."], "Subtraia a interseção de cada conjunto.", "Quantos fizeram o que se pede.", str)
def conj_total():
    a = rnd.randint(25, 45); b = rnd.randint(25, 45); c = rnd.randint(6, 18); nada = rnd.randint(2, 12)
    N = a + b - c + nada
    mk("rl_conj", f"Em uma seção com N servidores, {a} usam o sistema X, {b} usam o sistema Y, {c} usam ambos e {nada} não usam nenhum dos dois. O valor de N é:", N, [N, a + b + nada, a + b - c, a + b - c - nada, N + c, N - 1], [f"Usam algum sistema: {a} + {b} − {c} = {a + b - c}.", f"N = {a + b - c} + {nada} = {N}."], "N = união + quem não usa nenhum.", "O total de servidores.", str)
# ---------- Contagem e probabilidade
def comb_com():
    n = rnd.randint(6, 12); k = rnd.randint(2, 4)
    right = math.comb(n, k)
    mk("rl_comb", f"De um grupo de {n} agentes, deve-se formar uma comissão de {k} membros, sem funções distintas. De quantas maneiras isso pode ser feito?", right, [right, math.perm(n, k), n * k, n ** k, math.factorial(k), math.comb(n, k) + n], [f"Ordem não importa: combinação C({n},{k}).", f"C({n},{k}) = {right}."], "Sem ordem: combinação.", "O número de comissões.", num)
def comb_cargos():
    n = rnd.randint(6, 10); k = 3
    right = math.perm(n, k)
    mk("rl_comb", f"De um grupo de {n} agentes, escolhem-se um coordenador, um secretário e um tesoureiro (cargos distintos), sem acumulação. De quantas maneiras?", right, [right, math.comb(n, k), n ** k, n * 3, math.factorial(n), math.perm(n, k) + n], [f"Ordem importa: arranjo A({n},3).", f"{n} × {n - 1} × {n - 2} = {right}."], "Com ordem (cargos distintos): arranjo.", "O número de maneiras de escolher.", num)
def comb_ana():
    pal = rnd.choice(["PRISAO", "AGENTE", "POLICIA", "ARQUIVO", "INQUERITO", "LAUDO", "DELITO", "ARMA", "VIATURA"])
    right = len({"".join(p) for p in itertools.permutations(pal)}) if len(pal) <= 7 else None
    assert right
    cnt = math.factorial(len(pal)) // math.prod(math.factorial(pal.count(c)) for c in set(pal))
    mk("rl_comb", f"Quantos anagramas distintos tem a palavra {pal}?", cnt, [cnt, math.factorial(len(pal)), math.factorial(len(pal)) // 2, math.factorial(len(pal) - 1), cnt * 2, cnt + len(pal)], [f"{len(pal)} letras: {len(pal)}! permutações.", "Divida pelo fatorial das letras repetidas.", f"Resultado: {cnt}."], "Anagrama com repetição: n! ÷ (repetições)!.", "O número de anagramas.", num)
def comb_prob():
    b = rnd.randint(3, 7); a = rnd.randint(3, 7); n = a + b
    right = Fr(a, n) * Fr(a - 1, n - 1)
    mk("rl_comb", f"Uma urna tem {a} bolas azuis e {b} bolas vermelhas. Retiram-se duas bolas, uma após a outra, sem reposição. A probabilidade de ambas serem azuis é:", right, [right, Fr(a, n) ** 2, Fr(a, n), Fr(a * b, n * (n - 1)), Fr(a - 1, n - 1), Fr(2 * a, n)], [f"1ª azul: {a}/{n}. 2ª azul (sem reposição): {a - 1}/{n - 1}.", f"Produto: {fr(right)}."], "Sem reposição: o total diminui.", "A probabilidade de duas azuis.", fr)
def comb_dados():
    s = rnd.randint(4, 10)
    cnt = sum(1 for i in range(1, 7) for j in range(1, 7) if i + j == s)
    right = Fr(cnt, 36)
    mk("rl_comb", f"Lançam-se dois dados honestos de seis faces. A probabilidade de a soma dos resultados ser {s} é:", right, [right, Fr(1, 6), Fr(s, 36), Fr(cnt + 1, 36), Fr(cnt, 12), Fr(1, 36)], [f"Espaço amostral: 36 pares.", f"Pares com soma {s}: {cnt}.", f"P = {cnt}/36 = {fr(right)}."], "Conte os pares favoráveis sobre 36.", "A probabilidade da soma.", fr)
# ---------- Sequências e calendário
def seq_pa():
    a1 = rnd.randint(2, 20); r = rnd.randint(2, 9); n = rnd.randint(10, 40)
    right = a1 + (n - 1) * r
    mk("rl_seq", f"Em uma progressão aritmética, o primeiro termo é {a1} e a razão é {r}. O {n}º termo é:", right, [right, a1 + n * r, a1 * r ** (n - 1) if n < 12 else right + r, right - r, a1 + (n + 1) * r, n * r], [f"aₙ = a₁ + (n − 1)·r.", f"a{n} = {a1} + {n - 1} × {r} = {right}."], "Termo geral da PA: a₁ + (n−1)r.", "O termo pedido.", str)
def seq_soma():
    a1 = rnd.randint(1, 10); r = rnd.randint(1, 6); n = rnd.randint(8, 30)
    an = a1 + (n - 1) * r; right = (a1 + an) * n // 2
    mk("rl_seq", f"Qual a soma dos {n} primeiros termos da progressão aritmética de primeiro termo {a1} e razão {r}?", right, [right, an * n, (a1 + an) * n, right + n, (a1 + an) * (n - 1) // 2, a1 * n + r * n], [f"Último termo: {a1} + {n - 1} × {r} = {an}.", f"Soma: ({a1} + {an}) × {n} ÷ 2 = {right}."], "Soma da PA: (a₁ + aₙ)·n ÷ 2.", "A soma dos termos.", num)
def seq_pg():
    a1 = rnd.choice([1, 2, 3, 5]); q = rnd.choice([2, 3]); n = rnd.randint(5, 8)
    right = a1 * q ** (n - 1)
    mk("rl_seq", f"Em uma progressão geométrica de primeiro termo {a1} e razão {q}, o {n}º termo é:", right, [right, a1 * q * n, a1 * q ** n, a1 + (n - 1) * q, right - q, a1 * q ** (n - 2)], [f"aₙ = a₁·qⁿ⁻¹.", f"a{n} = {a1} × {q}^{n - 1} = {right}."], "Termo geral da PG: a₁·qⁿ⁻¹.", "O termo pedido.", num)
DIAS = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"]
def seq_cal():
    d0 = rnd.randrange(7); n = rnd.randint(30, 400)
    right = DIAS[(d0 + n) % 7]
    mk("rl_seq", f"Hoje é {DIAS[d0]}. Que dia da semana será daqui a {n} dias?", right, [right] + [x for x in DIAS if x != right], [f"A semana tem 7 dias: {n} ÷ 7 = {n // 7} semanas e resto {n % 7}.", f"{DIAS[d0]} + {n % 7} dia(s) = {right}."], "Divida por 7 e use o resto.", "O dia da semana.", lambda x: x)
def seq_cal2():
    d0 = rnd.randrange(7); n = rnd.randint(20, 120); k = rnd.randint(1, 6)
    right = DIAS[(d0 - n) % 7]
    mk("rl_seq", f"Hoje é {DIAS[d0]}. Que dia da semana foi há {n} dias?", right, [right] + [x for x in DIAS if x != right], [f"{n} ÷ 7 deixa resto {n % 7}.", f"{DIAS[d0]} − {n % 7} dia(s) = {right}."], "Volte o resto da divisão por 7.", "O dia da semana passado.", lambda x: x)
# ---------- Porcentagem, razão e proporção
def pct_aum_desc():
    P = rnd.choice([200, 250, 400, 500, 800, 1000, 1200]); a = rnd.choice([10, 20, 25, 30, 40, 50]); d = rnd.choice([10, 20, 25, 30, 40]); assert a != d
    right = P * (100 + a) * (100 - d) / 10000
    mk("rl_pct", f"O preço de um equipamento era {brl(P)}. Sofreu um aumento de {a}% e, em seguida, um desconto de {d}%. O preço final, em reais, é:", right, [right, P * (1 + (a - d) / 100), P, P * (100 + a) / 100 - d, P * (100 - d) / 100, P * (1 + a / 100) * (1 + d / 100)], [f"Após o aumento: {P} × {1 + a / 100:.2f} = {P * (100 + a) / 100:.2f}.", f"Após o desconto: × {1 - d / 100:.2f} = {right:.2f}."], "Variações sucessivas: multiplique os fatores.", "O preço final.", brl)
def pct_original():
    P = rnd.choice([200, 250, 400, 500, 600, 800, 1000]); d = rnd.choice([10, 20, 25, 40]); X = P * (100 - d) // 100
    assert P * (100 - d) % 100 == 0
    mk("rl_pct", f"Após um desconto de {d}%, um produto passou a custar {brl(X)}. O preço original era:", P, [P, X * (1 + d / 100), X + d, X * 100 / (100 + d), X * 2, X + X * d // 100 + 10], [f"Preço com desconto = {100 - d}% do original.", f"Original = {X} ÷ {(100 - d) / 100:.2f} = {P}."], "Divida pelo fator (1 − desconto).", "O preço original.", brl)
def pct_de():
    N = rnd.choice([200, 400, 500, 800, 1200, 1500]); p = rnd.choice([12, 15, 18, 24, 35, 45]); right = N * p // 100
    assert N * p % 100 == 0
    mk("rl_pct", f"Em uma operação foram apreendidos {num(N)} kg de mercadoria; {p}% era de produto falsificado. Quantos quilos eram falsificados?", right, [right, N - right, N * p, p * 10, right + 10, N // p], [f"{p}% de {N} = {p}/100 × {N} = {right}."], "Porcentagem de um valor: multiplique por p/100.", "A quantidade em kg.", num)
def pct_var():
    A = rnd.choice([40, 50, 80, 120, 200, 250]); B = A + rnd.choice([-20, -10, 10, 20, 30, 50]); assert B > 0
    right = (B - A) * 100 // A if (B - A) * 100 % A == 0 else None
    assert right is not None
    mk("rl_pct", f"O número de ocorrências passou de {A} para {B}. A variação percentual foi de:", f"{right}%", [f"{right}%", f"{-right}%", f"{(B - A)}%", f"{(B - A) * 100 // B if (B - A) * 100 % B == 0 else right + 5}%", f"{right + 10}%", f"{abs(right) // 2 + 1}%"], [f"Variação: ({B} − {A}) ÷ {A} = {(B - A) / A:.2f}.", f"Em porcentagem: {right}%."], "Variação % = (final − inicial) ÷ inicial.", "A variação percentual.", str)
def divprop():
    X = rnd.choice([1200, 1800, 2400, 3000, 3600]); a, b = rnd.choice([(2, 3), (1, 2), (3, 5), (1, 3), (2, 5)]); assert X % (a + b) == 0
    sa, sb = X // (a + b) * a, X // (a + b) * b
    mk("rl_pct", f"Um prêmio de {brl(X)} será dividido entre dois agentes em partes diretamente proporcionais a {a} e {b}. Quanto recebe o agente de maior parte?", max(sa, sb), [max(sa, sb), min(sa, sb), X // 2, X * max(a, b) // 10, max(sa, sb) + 100, X // (a + b)], [f"Soma das partes: {a} + {b} = {a + b}.", f"Cada parte vale {X} ÷ {a + b} = {X // (a + b)}.", f"Maior: {max(a, b)} × {X // (a + b)} = {max(sa, sb)}."], "Divisão proporcional: valor ÷ soma das partes.", "O valor da maior parte.", brl)
def regra3c():
    a1, d1, r = rnd.choice([(4, 6, 24), (5, 4, 40), (3, 5, 30), (6, 8, 48), (2, 10, 20)]); a2, d2 = rnd.choice([(6, 9), (8, 5), (10, 3), (4, 12), (6, 5)])
    v = Fr(r * a2 * d2, a1 * d1); assert v.denominator == 1
    right = int(v)
    mk("rl_pct", f"{a1} agentes elaboram {r} relatórios em {d1} dias. Mantido o mesmo ritmo por agente, quantos relatórios {a2} agentes elaboram em {d2} dias?", right, [right, r * a2 // a1, r * d2 // d1, right + r // 2, r * (a2 + d2) // (a1 + d1), r + a2 + d2], [f"Grandezas diretamente proporcionais: agentes e dias.", f"{r} × ({a2}/{a1}) × ({d2}/{d1}) = {right}."], "Regra de três composta: multiplique as razões diretas.", "Quantos relatórios.", num)
def regra3i():
    a1, d1 = rnd.choice([(6, 15), (8, 12), (10, 18), (5, 24), (12, 10)]); a2 = rnd.choice([9, 15, 20, 24, 30, 4, 16]); v = Fr(a1 * d1, a2); assert v.denominator == 1
    right = int(v)
    mk("rl_pct", f"{a1} policiais concluem uma varredura em {d1} dias. Com {a2} policiais, no mesmo ritmo, em quantos dias a varredura será concluída?", right, [right, d1 * a2 // a1, d1 + (a2 - a1), d1 - (a2 - a1), a1 * a2 // d1 + 1, d1 * 2], [f"Grandezas inversamente proporcionais.", f"{a1} × {d1} = {a1 * d1} homens-dia; ÷ {a2} = {right} dias."], "Inversa: o produto (pessoas × dias) é constante.", "O número de dias.", num)
def mmc():
    a, b = rnd.choice([(12, 18), (15, 20), (10, 16), (8, 12), (6, 9), (14, 21), (20, 30), (24, 36)]); m = a * b // math.gcd(a, b)
    h0 = rnd.randint(6, 10)
    t = h0 * 60 + m; right = f"{t // 60 % 24:02d}h{t % 60:02d}min"
    def hm(x): return f"{x // 60 % 24:02d}h{x % 60:02d}min"
    mk("rl_seq", f"Duas viaturas passam por um posto, uma a cada {a} minutos e a outra a cada {b} minutos. Se passaram juntas às {h0:02d}h00min, a próxima vez em que passarão juntas será às:", right, [right, hm(h0 * 60 + a * b), hm(h0 * 60 + a + b), hm(h0 * 60 + m + a), hm(h0 * 60 + m // 2 + a), hm(h0 * 60 + math.gcd(a, b))], [f"MMC({a}, {b}) = {m} minutos.", f"{h0:02d}h00min + {m} min = {right}."], "Encontro simultâneo: MMC dos intervalos.", "O horário do próximo encontro.", lambda x: x)
def media_pond():
    ns = [rnd.randint(5, 10) for _ in range(3)]; ps = rnd.choice([(2, 3, 5), (1, 2, 2), (3, 3, 4), (1, 1, 2)])
    v = Fr(sum(n * p for n, p in zip(ns, ps)), sum(ps)); assert v.denominator in (1, 2, 5, 10)
    right = f"{float(v):.1f}".replace(".", ",")
    ws = [round(sum(ns) / 3, 1), float(v) + 0.5, float(v) - 0.5, max(ns), float(v) + 1]
    mk("rl_pct", f"Um candidato obteve notas {ns[0]}, {ns[1]} e {ns[2]} em três provas de pesos {ps[0]}, {ps[1]} e {ps[2]}, respectivamente. Sua média ponderada é:", right, [right] + [f"{w:.1f}".replace(".", ",") for w in ws], [f"Soma ponderada: {ns[0]}×{ps[0]} + {ns[1]}×{ps[1]} + {ns[2]}×{ps[2]} = {sum(n * p for n, p in zip(ns, ps))}.", f"Soma dos pesos = {sum(ps)}.", f"Média = {right}."], "Média ponderada: Σ(nota × peso) ÷ Σ pesos.", "A média ponderada.", lambda x: x)
# ---------------------------------------------------------------
many(neg_quant, 6); many(neg_conj, 5); many(valor, 1)
many(cond_eq, 5); many(cond_neg, 5); many(cond_ou, 4)
many(conj_nenhum, 4); many(conj_apenas, 4); many(conj_total, 3)
many(comb_com, 3); many(comb_cargos, 3); many(comb_ana, 3); many(comb_prob, 3); many(comb_dados, 3)
many(seq_pa, 3); many(seq_soma, 3); many(seq_pg, 3); many(seq_cal, 3); many(seq_cal2, 2); many(mmc, 3)
many(pct_aum_desc, 3); many(pct_original, 3); many(pct_de, 3); many(pct_var, 3); many(divprop, 3); many(regra3c, 3); many(regra3i, 3); many(media_pond, 3)
salvar()
