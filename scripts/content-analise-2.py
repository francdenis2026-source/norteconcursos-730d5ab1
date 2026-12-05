#!/usr/bin/env python3
"""Análise de Dados e Informações (lote 2): cenários fictícios com resposta calculada por programa + conceitos consolidados. python3 scripts/content-analise-2.py"""
import sys, pathlib, random, math
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar
rnd = random.Random(20261206)
WR = "Resultado incorreto: refaça a análise com os dados do enunciado."
def many(fn, n, tries=300):
    got = 0; seen = {x["q"] for x in qlib.NEW}
    for _ in range(tries):
        before = len(qlib.NEW)
        try: fn()
        except AssertionError:
            del qlib.NEW[before:]; continue
        if len(qlib.NEW) > before:
            k = qlib.NEW[-1]["q"]
            if k in seen or sum(1 for x in qlib.NEW if x["q"] == k) > 1: qlib.NEW.pop(); continue
            seen.add(k); got += 1
            if got == n: return
    raise SystemExit(f"poucas questões: {fn.__name__} ({got}/{n})")
def mk(t, q, right, cands, steps, dica, pede, fmt=str):
    r = fmt(right); w = []
    for c in cands:
        if isinstance(c, (int, float)) and c < 0: continue
        s = fmt(c)
        if s != r and s not in w: w.append(s)
    assert len(w) >= 4
    Q(t, q, r, [(x, WR) for x in w[:4]], steps, dica, pede)
def hm(m): return f"{m // 60:02d}h{m % 60:02d}"
NOMES = ["Alan", "Bruno", "Carla", "Diego", "Elisa", "Fábio", "Gabriela", "Hugo", "Inês", "Jonas", "Karen", "Lucas"]
# ---------------- Análise temporal
def tempo_compat():
    t1 = rnd.randint(8 * 60, 18 * 60); trip = rnd.choice([25, 30, 40, 45, 50, 60, 75]); gap = rnd.choice([-20, -10, 5, 10, 15, 30, 40])
    t2 = t1 + trip + gap; assert gap != 0
    ok = gap >= 0
    right = "É compatível: o deslocamento cabe no intervalo entre os dois registros." if ok else "Não é compatível: o intervalo entre os registros é menor que o tempo de deslocamento."
    op = ["É compatível: o deslocamento cabe no intervalo entre os dois registros.", "Não é compatível: o intervalo entre os registros é menor que o tempo de deslocamento."]
    wr = ["Não há como analisar sem a placa do veículo.", "É compatível apenas se o suspeito estiver armado.", "Só é possível concluir com a confissão do suspeito."]
    other = op[1] if ok else op[0]
    mk("ana_tempo", f"Uma câmera registra um suspeito no ponto A às {hm(t1)} e outra o registra no ponto B às {hm(t2)}. O deslocamento entre A e B leva, no mínimo, {trip} minutos. Qual a conclusão sobre a compatibilidade dos registros?", right, [right, other] + wr, [f"Intervalo entre registros: {hm(t2)} − {hm(t1)} = {t2 - t1} minutos.", f"Tempo mínimo de deslocamento: {trip} minutos.", f"{t2 - t1} {'≥' if ok else '<'} {trip}."], "Compare o intervalo entre os registros com o tempo mínimo do trajeto.", "A compatibilidade temporal.", lambda x: x)
def tempo_intervalo():
    a = rnd.randint(18 * 60, 22 * 60 + 30); d = rnd.randint(35, 280); b = a + d
    mk("ana_tempo", f"Duas ligações foram registradas, a primeira às {hm(a)} e a segunda às {hm(b)}, no mesmo dia. Qual o intervalo entre elas?", f"{d // 60}h{d % 60:02d}min" if d >= 60 else f"{d}min", [f"{d // 60}h{d % 60:02d}min" if d >= 60 else f"{d}min", f"{(d + 10) // 60}h{(d + 10) % 60:02d}min", f"{(d - 15) // 60}h{(d - 15) % 60:02d}min", f"{(d + 60) // 60}h{(d + 60) % 60:02d}min", f"{(d + 25) // 60}h{(d + 25) % 60:02d}min"], [f"{hm(b)} − {hm(a)} = {d} minutos.", f"{d} min = {d // 60}h{d % 60:02d}min."], "Subtraia horas e minutos.", "O intervalo entre as ligações.", lambda x: x)
def tempo_ordem():
    ev = rnd.sample(["abertura do portão", "disparo do alarme", "chegada da viatura", "saída do veículo", "queda de energia", "início da gravação"], 4)
    ts = sorted(rnd.sample(range(20 * 60, 23 * 60), 4))
    pares = list(zip(ev, ts)); rnd.shuffle(pares)
    txt = "; ".join(f"{e} às {hm(t)}" for e, t in pares)
    ordem = [e for e, t in sorted(pares, key=lambda p: p[1])]
    right = " → ".join(ordem)
    cands = [right]
    for _ in range(12):
        c = ordem[:]; rnd.shuffle(c); s = " → ".join(c)
        if s not in cands: cands.append(s)
    mk("ana_tempo", f"Os registros de uma ocorrência foram: {txt}. Qual a ordem cronológica correta dos eventos?", right, cands, ["Ordene os horários do menor para o maior.", f"Ordem: {right}."], "Ordene pelos horários.", "A sequência temporal.", lambda x: x)
# ---------------- Registros de comunicação
def com_total():
    alvo = rnd.choice(["(68) 99001-1001", "(68) 99002-2002", "(68) 99003-3003"]); outros = [x for x in ["(68) 99001-1001", "(68) 99002-2002", "(68) 99003-3003", "(68) 99004-4004"] if x != alvo]
    regs = [(rnd.choice([alvo] + outros), rnd.randint(1, 15)) for _ in range(rnd.randint(6, 8))]
    assert sum(1 for n, d in regs if n == alvo) >= 2
    tot = sum(d for n, d in regs if n == alvo)
    txt = "; ".join(f"{n} ({d} min)" for n, d in regs)
    mk("ana_com", f"O registro de chamadas de um investigado mostra: {txt}. Qual a duração total, em minutos, das chamadas com o número {alvo}?", tot, [tot, tot + 3, tot - 2, sum(d for n, d in regs), tot + 7, max(d for n, d in regs if n == alvo)], [f"Selecione as chamadas com {alvo}.", f"Soma das durações: {tot} min."], "Filtre pelo número e some.", "A duração total.", lambda x: f"{x} minutos")
def com_freq():
    nums = ["(68) 99001-1001", "(68) 99002-2002", "(68) 99003-3003", "(68) 99004-4004"]
    c = {n: rnd.randint(1, 6) for n in nums}; mx = max(c.values()); assert list(c.values()).count(mx) == 1
    regs = [n for n in nums for _ in range(c[n])]; rnd.shuffle(regs)
    right = max(c, key=c.get)
    mk("ana_com", f"Em um período, foram registradas as seguintes ligações recebidas, pelos números de origem: {'; '.join(regs)}. Qual número aparece com maior frequência?", right, nums + ["(68) 99005-5005"], [f"Frequências: " + ", ".join(f"{n}: {c[n]}" for n in nums) + ".", f"Maior frequência: {right}."], "Conte as ocorrências de cada número.", "O número mais frequente.", lambda x: x)
def com_media():
    ds = [rnd.randint(2, 20) for _ in range(rnd.choice([4, 5]))]; s = sum(ds); assert s % len(ds) == 0
    mk("ana_com", f"Cinco... " if False else f"As durações das chamadas de um investigado foram, em minutos: {', '.join(map(str, ds))}. Qual a duração média?", s // len(ds), [s // len(ds), s // len(ds) + 1, s // len(ds) - 1, s, max(ds), min(ds) + 1], [f"Soma: {s} min; {len(ds)} chamadas.", f"Média = {s} ÷ {len(ds)} = {s // len(ds)} minutos."], "Média = soma ÷ quantidade.", "A duração média.", lambda x: f"{x} minutos")
def com_noite():
    horas = [rnd.randint(0, 23) for _ in range(rnd.randint(7, 9))]
    noite = [h for h in horas if h >= 22 or h < 6]; assert 2 <= len(noite) <= len(horas) - 2
    mk("ana_com", f"Os horários (hora cheia) de dez... " if False else f"As chamadas de um investigado ocorreram às seguintes horas: {', '.join(f'{h:02d}h' for h in horas)}. Quantas ocorreram na madrugada ou à noite (das 22h às 5h59min)?", len(noite), [len(noite), len(noite) + 1, len(noite) - 1, len(horas), len(noite) + 2, 0], [f"Horas entre 22h e 23h e entre 00h e 05h: {', '.join(f'{h:02d}h' for h in noite)}.", f"Total: {len(noite)}."], "Marque as horas do período e conte.", "O número de chamadas no período.", str)
# ---------------- Vínculos
def vinc_grau():
    nomes = rnd.sample(NOMES, 6); n = len(nomes)
    pares = set()
    while len(pares) < 7:
        a, b = rnd.sample(range(n), 2); pares.add((min(a, b), max(a, b)))
    grau = [0] * n
    for a, b in pares: grau[a] += 1; grau[b] += 1
    mx = max(grau); assert grau.count(mx) == 1
    txt = "; ".join(f"{nomes[a]}–{nomes[b]}" for a, b in sorted(pares))
    right = nomes[grau.index(mx)]
    mk("ana_vinc", f"Em uma análise de vínculos, foram identificadas as ligações diretas entre pessoas: {txt}. Quem possui o maior número de vínculos diretos (maior grau) na rede?", right, nomes, ["Conte, para cada pessoa, em quantas ligações ela aparece.", "Graus: " + ", ".join(f"{nomes[i]} {grau[i]}" for i in range(n)) + ".", f"Maior grau: {right}."], "Grau = número de ligações diretas.", "A pessoa mais conectada.", lambda x: x)
def vinc_caminho():
    nomes = rnd.sample(NOMES, 5); a, b, c, d, e = nomes
    cadeia = rnd.choice([3, 4])
    if cadeia == 3: txt = f"{a}–{b}; {b}–{c}; {c}–{d}; {e}–{d}"; right = 2; q = f"Quantas pessoas intermediárias existem no caminho mais curto entre {a} e {d}?"; wr = [1, 3, 4, 0]; ste = [f"Caminho: {a}–{b}–{c}–{d}.", "Intermediários: " + f"{b} e {c} = 2."]
    else: txt = f"{a}–{b}; {b}–{c}; {c}–{d}; {a}–{e}"; right = 2; q = f"Quantas pessoas intermediárias existem no caminho mais curto entre {a} e {d}?"; wr = [1, 3, 4, 0]; ste = [f"Caminho: {a}–{b}–{c}–{d}.", f"Intermediários: {b} e {c} = 2."]
    mk("ana_vinc", f"Os vínculos diretos identificados são: {txt}. {q}", right, [right] + wr, ste, "Siga o caminho e conte as pessoas entre as pontas.", "O número de intermediários.", str)
def vinc_comum():
    n = rnd.sample(NOMES, 6); a, b, c, d, e, f = n
    conj_a = set(rnd.sample([c, d, e, f], rnd.randint(2, 3))); conj_b = set(rnd.sample([c, d, e, f], rnd.randint(2, 3)))
    comum = conj_a & conj_b; assert len(comum) >= 1
    txt = f"{a} se relaciona com {', '.join(sorted(conj_a))}; {b} se relaciona com {', '.join(sorted(conj_b))}"
    right = ", ".join(sorted(comum))
    cands = [right, ", ".join(sorted(conj_a)), ", ".join(sorted(conj_b)), ", ".join(sorted(conj_a | conj_b)), a + ", " + b]
    mk("ana_vinc", f"Em uma análise de vínculos, {txt}. Quais pessoas ligam {a} e {b} (contatos em comum)?", right, cands, ["Contatos em comum = interseção dos dois conjuntos.", f"Comuns: {right}."], "Interseção dos contatos.", "Os contatos em comum.", lambda x: x)
# ---------------- Cruzamento
def cruz_inter():
    base = [f"ABC-{rnd.randint(1000, 9999)}" for _ in range(20)]; base = list(dict.fromkeys(base))
    A = set(rnd.sample(base, 7)); B = set(rnd.sample(base, 7)); comum = A & B; assert 2 <= len(comum) <= 5
    mk("ana_cruz", f"Lista 1 (veículos vistos no local do crime): {', '.join(sorted(A))}. Lista 2 (veículos de um suspeito): {', '.join(sorted(B))}. Quantas placas aparecem nas duas listas?", len(comum), [len(comum), len(comum) + 1, len(comum) - 1, len(A | B), len(A), len(comum) + 2], ["Marque as placas presentes nas duas listas (interseção).", f"Comuns: {', '.join(sorted(comum))} = {len(comum)}."], "Interseção das listas.", "O número de placas em comum.", str)
def cruz_so():
    base = [f"{rnd.choice(NOMES)} {rnd.choice(['Silva', 'Souza', 'Lima', 'Costa', 'Rocha', 'Mendes'])}" for _ in range(24)]; base = list(dict.fromkeys(base))
    A = set(rnd.sample(base, 8)); B = set(rnd.sample(base, 8)); so = A - B; assert 2 <= len(so) <= 6 and len(A & B) >= 1
    mk("ana_cruz", f"Cadastro X: {'; '.join(sorted(A))}. Cadastro Y: {'; '.join(sorted(B))}. Quantas pessoas constam apenas no cadastro X?", len(so), [len(so), len(so) + 1, len(so) - 1, len(A & B), len(A), len(B - A)], [f"Pessoas só em X (X menos Y): {', '.join(sorted(so))}.", f"Total: {len(so)}."], "Diferença entre conjuntos: X − Y.", "As pessoas apenas em X.", str)
def cruz_inconsist():
    cpf = f"{rnd.randint(100, 999)}.{rnd.randint(100, 999)}.{rnd.randint(100, 999)}-{rnd.randint(10, 99)}"
    n1 = rnd.choice(NOMES); n2 = rnd.choice([x for x in NOMES if x != n1])
    mk("ana_cruz", f"Ao cruzar duas bases, o mesmo CPF {cpf} aparece com o nome '{n1} Souza' em uma e '{n2} Souza' em outra. A melhor conduta do analista é:", "registrar a divergência, verificar a fonte primária e não concluir pela identidade antes da confirmação", ["unir os registros sem verificação", "descartar as duas bases", "escolher a primeira base, sem critério", "apagar o CPF das duas bases"], ["Informação divergente indica possível erro de digitação, fraude ou homonímia.", "O analista registra a inconsistência e verifica em fonte primária antes de concluir."], "Divergência: registrar e checar a fonte.", "A conduta diante de inconsistência.", str)
# ---------------- Organização e tratamento
def org_dup():
    regs = [rnd.choice(["CPF 111", "CPF 222", "CPF 333", "CPF 444", "CPF 555"]) for _ in range(rnd.randint(8, 11))]
    u = len(set(regs)); assert 3 <= u <= 5
    mk("ana_org", f"Uma base tem {len(regs)} registros de pessoas, identificadas pelo CPF, com repetições: {', '.join(regs)}. Quantas pessoas distintas existem na base?", u, [u, u + 1, u - 1, len(regs), len(regs) - u, len(regs) // 2], [f"Remova as repetições: {', '.join(sorted(set(regs)))}.", f"Pessoas distintas: {u}."], "Distintos: valores sem repetição.", "O número de pessoas distintas.", str)
def org_pct():
    tot = rnd.choice([200, 250, 400, 500, 800]); vz = rnd.choice([10, 20, 25, 30, 40]); n = tot * vz // 100; assert tot * vz % 100 == 0
    mk("ana_org", f"Em uma base com {tot} registros, {n} estão com o campo 'endereço' em branco. Qual o percentual de registros incompletos nesse campo?", f"{vz}%", [f"{vz}%", f"{vz + 5}%", f"{vz - 5}%", f"{n}%", f"{vz * 2}%"], [f"Percentual = {n} ÷ {tot} = {vz / 100:.2f}.", f"Resultado: {vz}%."], "Percentual = parte ÷ total × 100.", "O percentual de campos vazios.", lambda x: x)
# ---------------- Geográfica
def geo_dist():
    a, b = rnd.choice([(3, 4), (5, 12), (6, 8), (8, 15), (9, 12)]); c = int(math.hypot(a, b)); assert c * c == a * a + b * b
    x0, y0 = rnd.randint(1, 5), rnd.randint(1, 5)
    mk("ana_geo", f"Em um mapa quadriculado em quilômetros, o ponto A está em ({x0}; {y0}) e o ponto B em ({x0 + a}; {y0 + b}). Qual a distância em linha reta entre A e B?", c, [c, a + b, a + b - 1, c + 1, abs(a - b), c - 1], [f"Diferenças: Δx = {a}; Δy = {b}.", f"Distância = √({a}² + {b}²) = √{a * a + b * b} = {c} km."], "Distância em linha reta: Pitágoras.", "A distância entre os pontos.", lambda x: f"{x} km")
def geo_prox():
    pts = {n: (rnd.randint(0, 10), rnd.randint(0, 10)) for n in rnd.sample(["P1", "P2", "P3", "P4"], 4)}
    ref = (rnd.randint(0, 10), rnd.randint(0, 10))
    d = {n: math.hypot(p[0] - ref[0], p[1] - ref[1]) for n, p in pts.items()}
    s = sorted(d.values()); assert s[1] - s[0] > 0.5 and len(set(pts.values())) == 4
    right = min(d, key=d.get)
    mk("ana_geo", f"Em um mapa com coordenadas em km, a ocorrência está em {ref}. Os pontos de apoio estão em " + "; ".join(f"{n} {p}" for n, p in pts.items()) + ". Qual ponto de apoio é o mais próximo da ocorrência em linha reta?", right, list(pts) + ["Nenhum, pois as distâncias são iguais"], ["Calcule √(Δx² + Δy²) para cada ponto.", "Distâncias: " + ", ".join(f"{n} ≈ {d[n]:.1f}" for n in pts) + ".", f"Menor: {right}."], "Compare as distâncias euclidianas.", "O ponto mais próximo.", lambda x: x)
# ---------------------------------------------------------------
many(tempo_compat, 5); many(tempo_intervalo, 4); many(tempo_ordem, 3)
many(com_total, 4); many(com_freq, 4); many(com_media, 3); many(com_noite, 3)
many(vinc_grau, 5); many(vinc_caminho, 2); many(vinc_comum, 4)
many(cruz_inter, 4); many(cruz_so, 4); many(cruz_inconsist, 1)
many(org_dup, 4); many(org_pct, 3)
many(geo_dist, 4); many(geo_prox, 4)

def Qs(t, q, right, wrongs, steps, dica, pede):
    Q(t, q, right, [(x, "Não corresponde ao conceito; veja o gabarito.") for x in wrongs], steps, dica, pede)
# ---------------- Métodos (fatos, inferências, hipóteses) e conceitos
M, PR, PT, CN = "ana_met", "ana_prod", "ana_prot", "ana_conc"
Qs(M, "\"O veículo do suspeito estava estacionado na rua às 22h, conforme a câmera\" é, na análise de informações, um(a):",
   "fato, pois é observável e comprovado por registro", ["inferência, pois depende de dedução", "hipótese, pois não foi verificada", "opinião do analista", "boato"],
   ["Fato é o que foi observado/registrado e pode ser verificado (câmera). Inferência é a conclusão tirada dos fatos; hipótese é uma explicação a testar."], "Fato: observado e comprovado.", "A classificação do enunciado.")
Qs(M, "\"Como o carro estava na rua às 22h e o crime ocorreu às 22h10, o suspeito pode ter participado\" é:",
   "uma inferência, tirada a partir de fatos, que precisa ser confirmada", ["um fato comprovado", "uma prova definitiva", "um erro lógico por si só", "uma contradição"],
   ["Inferência é a conclusão que se tira dos fatos; sozinha, não prova a autoria e deve ser testada com outros elementos."], "Inferência: conclusão a partir de fatos; precisa de confirmação.", "A natureza do raciocínio.")
Qs(M, "Uma hipótese, em análise criminal, é:",
   "uma explicação provável para os fatos que ainda deve ser testada com novas informações", ["uma conclusão definitiva", "um fato comprovado", "uma prova judicial", "um dado irrelevante"],
   ["Hipótese: explicação provisória, a ser confirmada ou refutada pelas evidências."], "Hipótese: explicação provisória a ser testada.", "O conceito de hipótese.")
Qs(M, "Duas testemunhas afirmam coisas incompatíveis sobre a hora do crime (21h e 23h30). O analista deve:",
   "registrar a contradição, buscar outras fontes (registros, câmeras) e verificar a consistência antes de concluir", ["aceitar a versão mais conveniente", "ignorar as duas testemunhas", "escolher a primeira que falou", "apagar o registro"],
   ["Contradições devem ser identificadas, documentadas e resolvidas com outras fontes objetivas."], "Contradição: registrar e checar com outras fontes.", "A conduta diante de contradição.")
Qs(M, "O viés de confirmação, em análise de informações, consiste em:",
   "buscar ou valorizar apenas as informações que confirmam a hipótese inicial, desprezando as que a contrariam", ["considerar todas as hipóteses igualmente", "testar a hipótese com dados contrários", "descartar a hipótese inicial sempre", "evitar qualquer hipótese"],
   ["O viés de confirmação leva a ignorar evidências contrárias; a boa prática é testar hipóteses alternativas."], "Viés de confirmação: só procura o que confirma.", "O conceito de viés de confirmação.")
Qs(M, "Correlação entre dois eventos (por exemplo, dois suspeitos frequentarem o mesmo bar) significa necessariamente que:",
   "não há, por si só, prova de relação causal ou de envolvimento no mesmo crime", ["um causou o outro", "ambos cometeram o crime", "os dois se conhecem", "há conspiração"],
   ["Correlação ou coincidência não prova causalidade; é necessário buscar evidências adicionais."], "Correlação não é causalidade.", "O limite da correlação.")
Qs(CN, "Na cadeia dado → informação → conhecimento, a informação é:",
   "o dado processado e contextualizado, com significado para a análise", ["o dado bruto, sem contexto", "o conhecimento tácito do analista", "uma opinião sem fonte", "o conjunto de erros"],
   ["Dado: registro bruto. Informação: dado processado e contextualizado. Conhecimento: informação interpretada e integrada à experiência."], "Dado → informação → conhecimento.", "O conceito de informação.")
Qs(CN, "Um número de telefone isolado, sem contexto, é um:",
   "dado", ["conhecimento", "relatório", "hipótese", "conclusão"],
   ["Dado é o registro bruto; só ganha significado quando processado e contextualizado."], "Dado: registro bruto sem contexto.", "A classificação do número isolado.")
Qs(CN, "Na avaliação de uma informação, a confiabilidade da fonte e a credibilidade (veracidade) da informação:",
   "devem ser avaliadas separadamente, pois uma fonte confiável pode trazer informação duvidosa e vice-versa", ["são sempre a mesma coisa", "só a fonte importa", "só a informação importa", "não precisam ser avaliadas"],
   ["Sistemas de avaliação (como o 'A–F / 1–6') julgam a fonte e a informação em escalas distintas."], "Avaliar separadamente fonte e informação.", "A avaliação de fonte e informação.")
Qs(PR, "Um bom relatório analítico deve:",
   "distinguir fatos, inferências e hipóteses, indicar as fontes e declarar as limitações dos dados", ["misturar fatos e opiniões sem distinção", "omitir as fontes", "ocultar as limitações dos dados", "apresentar apenas conclusões sem base"],
   ["O relatório precisa ser claro, rastreável e honesto sobre o que se sabe e o que se supõe."], "Relatório: fatos × inferências, fontes e limitações.", "As qualidades do relatório.")
Qs(PR, "Em um relatório, as limitações dos dados devem ser:",
   "declaradas expressamente, para que o leitor avalie o grau de confiança das conclusões", ["omitidas para fortalecer a conclusão", "mencionadas só se o leitor perguntar", "tratadas como segredo", "substituídas por suposições"],
   ["Declarar limitações (lacunas, erros, período coberto) é parte da integridade analítica."], "Declarar as limitações dos dados.", "O tratamento das limitações.")
Qs(PT, "A rastreabilidade das informações em uma base de dados policial é garantida, entre outros meios, por:",
   "registros de acesso e de alteração (logs), com identificação de quem consultou ou modificou cada dado", ["compartilhamento de senhas", "acesso livre e anônimo", "ausência de registros", "alteração sem identificação"],
   ["Logs de acesso permitem auditar o uso e responsabilizar quem consulta ou altera informações."], "Rastreabilidade: logs de acesso e alteração.", "A garantia de rastreabilidade.")
Qs(PT, "Informações sigilosas obtidas em investigação devem ser tratadas, em regra, segundo o princípio da necessidade de conhecer, o que significa que:",
   "só têm acesso a elas as pessoas autorizadas que precisam delas para o desempenho de suas funções", ["todos os servidores podem consultá-las", "podem ser divulgadas à imprensa", "podem ser compartilhadas por aplicativos de mensagens pessoais", "são públicas após o inquérito, sempre"],
   ["O princípio da necessidade de conhecer limita o acesso ao que é indispensável à função, protegendo a investigação."], "Necessidade de conhecer: só quem precisa para a função.", "O princípio da necessidade de conhecer.")
Qs(PT, "Na qualidade dos dados, um erro comum em bases cadastrais é:",
   "duplicidade de registros, grafias diferentes do mesmo nome e campos obrigatórios vazios", ["uso de criptografia", "controle de acesso", "backup frequente", "registro de logs"],
   ["Duplicidades, inconsistências de grafia e campos vazios comprometem a análise e exigem limpeza e padronização dos dados."], "Erros comuns: duplicidade, grafias divergentes, campos vazios.", "Os erros de qualidade de dados.")
salvar()
