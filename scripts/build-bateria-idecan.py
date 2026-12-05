#!/usr/bin/env python3
"""Monta a "Bateria IDECAN" (peso 2, exceto Estatística, ou peso 1) a partir das questões da
própria plataforma (Área de estudo PC-AC), as mesmas que scripts/build-pcac-area-catalog.py grava
no banco (board_exam_questions, mesmo uuid `u`).

Regras:
- só entram disciplinas de peso 2 do Investigador (INVESTIGATOR_DISCIPLINE_PESO), menos Estatística,
  que já tem o PDF próprio;
- mesmos filtros do catálogo: fora os assuntos FORA_DO_CARGO e, nas jurídicas, só as questões com
  base legal conferida (campo "lg"; CONTENT_GOVERNANCE.md);
- nível de chance de cair = o mesmo cálculo da Área de estudo (chanceOf/tierOf): alta >= 70,
  média >= 40, baixa < 40;
- equilíbrio: o mesmo número de questões por disciplina e a mesma proporção de níveis
  (alta 16 / média 10 / baixa 4), com os assuntos de maior chance primeiro e rodízio entre assuntos.
Uso: python3 scripts/build-bateria-idecan.py [2|1|est]   (sem argumento gera os três)
Saída: src/data/bateriaIdecanPeso2.json, bateriaIdecanPeso1.json e bateriaIdecanEstatistica.json
(Estatística é peso 2, mas tem bateria própria, maior, porque é a única disciplina do arquivo).
Idempotente.
"""
import json, pathlib, re, collections

ROOT = pathlib.Path(__file__).resolve().parent.parent
HTML = ROOT / "src/estudo/estudo-pc-acre.html"

# por grupo: questões por disciplina e cota por nível (alta / média / baixa)
CONFIG = {
    "2": (30, {"alta": 16, "media": 10, "baixa": 4}),
    "1": (30, {"alta": 16, "media": 10, "baixa": 4}),
    "est": (60, {"alta": 30, "media": 30, "baixa": 0}),
}
FORA_DO_CARGO = {"port_red", "cont_pericia", "ti_leis", "ti_ia"}
JURIDICA = {"const", "dadm", "penal", "leginst"}
# id da área -> (nome no banco, nome curto, id do edital verticalizado), na ordem de estudo do Investigador
DISCIPLINAS_POR_PESO = {
    "est": [("estatistica", "Estatística", "Estatística", "estatistica")],
    "2": [
        ("penal", "Direito Penal e Processual Penal", "Penal e Processo Penal", "nocoes-penal-processual"),
        ("leginst", "Legislação Institucional", "Legislação Institucional", "legislacao-institucional-nocoes"),
        ("port", "Língua Portuguesa", "Língua Portuguesa", "portugues"),
        ("rl", "Raciocínio Lógico", "Raciocínio Lógico", "raciocinio-logico"),
        ("contabilidade", "Contabilidade Geral e Análise Financeira", "Contabilidade e Análise Financeira", "contabilidade-analise-financeira"),
        ("ti", "Tecnologia da Informação e Segurança da Informação", "TI e Segurança da Informação", "tecnologia-informacao-seguranca"),
        ("analise", "Análise de Dados e Informações", "Análise de Dados e Informações", "analise-dados"),
    ],
    "1": [  # ordem de estudo do Investigador (INVESTIGATOR_DISCIPLINE_ORDER), só as de peso 1
        ("arquivologia", "Arquivologia", "Arquivologia", "arquivologia"),
        ("info", "Noções de Informática", "Noções de Informática", "informatica"),
        ("acre", "Realidade do Acre", "Realidade do Acre", "realidade-acre"),
        ("const", "Direito Constitucional", "Noções de Direito Constitucional", "nocoes-constitucional"),
        ("dadm", "Direito Administrativo", "Noções de Direito Administrativo", "nocoes-administrativo"),
        ("adm", "Noções de Administração", "Noções de Administração", "nocoes-administracao"),
    ],
}
RLMAP = {"rl_prop": "logica", "rl_cond": "logica", "rl_conj": "conjuntos", "rl_seq": "progressoes", "rl_pct": "porcentagem"}
CHANCE_PRIO = {"alta": 75, "media": 45, "baixa": 20}
# Caracteres que a fonte padrão do PDF não desenha: questões com eles saem da bateria (a lógica
# e a teoria dos conjuntos dependem desses símbolos).
SEM_FONTE = set("∩∪⊢∨∧∅√⊂⊃∈∉≠≤≥∀∃¬⊕")


def plain(t):
    t = re.sub(r"<[^>]+>", "", str(t or ""))
    return t.replace("&nbsp;", " ").replace("&amp;", "&").strip()


def main(grupo):
    DISCIPLINAS = DISCIPLINAS_POR_PESO[grupo]
    PER_DISCIPLINE, QUOTA = CONFIG[grupo]
    OUT = ROOT / ("src/data/bateriaIdecanEstatistica.json" if grupo == "est" else f"src/data/bateriaIdecanPeso{grupo}.json")
    html = HTML.read_text(encoding="utf-8")
    a = html.index("const DATA = ") + len("const DATA = ")
    data, _ = json.JSONDecoder().raw_decode(html[a:])
    b = html.index("const INC = ") + len("const INC = ")
    inc, _ = json.JSONDecoder().raw_decode(html[b:])

    topic_sub, topic_name, prio = {}, {}, {}
    for s in data["subjects"]:
        for t in s.get("topics") or []:
            topic_sub[t["id"]] = s["id"]
            topic_name[t["id"]] = t["nome"]
            prio[t["id"]] = t.get("prio")
    for t in data["topics"]:  # assuntos da Estatística (ficam fora de subjects[].topics)
        topic_sub[t["id"]] = "estatistica"
        topic_name[t["id"]] = t["nome"]
    topic_sub["comb"] = "rl"  # análise combinatória e progressões: Raciocínio Lógico no edital
    topic_name.setdefault("comb", next((t["nome"] for t in data["topics"] if t["id"] == "comb"), "Análise combinatória"))

    def chance(tid):
        if tid in inc["est"]:
            return inc["est"][tid]["chance"]
        if tid in inc["rl"]:
            return inc["rl"][tid]["chance"]
        if inc.get("t") and tid in inc["t"]:
            return inc["t"][tid]["chance"]
        if tid in RLMAP:
            return inc["rl"][RLMAP[tid]]["chance"]
        if tid == "rl_comb":
            return max(inc["rl"]["comb"]["chance"], inc["est"]["probabilidade"]["chance"])
        return CHANCE_PRIO.get(prio.get(tid))

    def tier(c):
        return None if c is None else "alta" if c >= 70 else "media" if c >= 40 else "baixa"

    por_disc = collections.defaultdict(lambda: collections.defaultdict(lambda: collections.defaultdict(list)))
    vistos = set()
    for q in data["questions"]:
        tid = q["t"]
        if tid in FORA_DO_CARGO:
            continue
        sid = topic_sub.get(tid)
        if sid not in {d[0] for d in DISCIPLINAS}:
            continue
        if sid in JURIDICA and not q.get("lg"):
            continue
        c = chance(tid)
        nv = tier(c)
        if nv is None or len(q["ops"]) != 5:
            continue
        texto = plain(q["q"]) + " ".join(plain(o) for o in q["ops"])
        if SEM_FONTE & set(texto) or "figura" in texto.lower() or "gráfico a seguir" in texto.lower():
            continue
        chave = (sid, plain(q["q"]))
        if chave in vistos:
            continue
        vistos.add(chave)
        por_disc[sid][nv][tid].append((c, q))

    escolhidas = []
    for sid, nome_db, curto, edital_id in DISCIPLINAS:
        niveis = por_disc[sid]
        disp = {n: sum(len(v) for v in niveis[n].values()) for n in QUOTA}
        meta = {n: min(QUOTA[n], disp[n]) for n in QUOTA}
        sobra = PER_DISCIPLINE - sum(meta.values())
        for n in ("media", "alta", "baixa"):  # o que faltar num nível vai para o vizinho mais provável
            extra = min(sobra, disp[n] - meta[n])
            meta[n] += extra
            sobra -= extra
        assert sobra == 0, (sid, disp)
        for n in QUOTA:
            assuntos = sorted(niveis[n].items(), key=lambda kv: (-kv[1][0][0], topic_name[kv[0]]))
            filas = [list(v) for _, v in assuntos]
            pegas = []
            while len(pegas) < meta[n] and any(filas):
                for f in filas:
                    if f and len(pegas) < meta[n]:
                        pegas.append(f.pop(0))
            for c, q in pegas:
                escolhidas.append((sid, nome_db, curto, n, c, q))

    ordem_nivel = {"alta": 0, "media": 1, "baixa": 2}
    ordem_disc = {d[0]: i for i, d in enumerate(DISCIPLINAS)}
    escolhidas.sort(key=lambda r: (ordem_nivel[r[3]], ordem_disc[r[0]], -r[4], topic_name[r[5]["t"]]))

    itens = []
    for sid, nome_db, curto, n, c, q in escolhidas:
        itens.append({
            "u": q["u"],
            "d": sid,
            "n": n,
            "c": c,
            "a": topic_name[q["t"]],
            "q": plain(q["q"]),
            "o": [plain(o) for o in q["ops"]],
            "g": "ABCDE"[q["c"]],
        })
    resumo = collections.Counter((i["d"], i["n"]) for i in itens)
    out = {
        "peso": 2 if grupo == "est" else int(grupo),
        "grupo": grupo,
        "titulo": "Bateria IDECAN · Estatística (peso 2)" if grupo == "est" else f"Bateria IDECAN · Disciplinas de peso {grupo}",
        "concurso": "Polícia Civil do Acre · Oficial Investigador · Banca IDECAN",
        "gerado": "2026-12-05",
        "disciplinas": [{"id": d[0], "banco": d[1], "nome": d[2], "edital": d[3]} for d in DISCIPLINAS],
        "questoes": itens,
    }
    OUT.write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(len(itens), "questões →", OUT)
    for d in DISCIPLINAS:
        print(f"  {d[2]:40s}", {n: resumo[(d[0], n)] for n in QUOTA})
    print("  gabarito:", dict(collections.Counter(i["g"] for i in itens)))


import sys
for _g in ([sys.argv[1]] if len(sys.argv) > 1 else ["2", "1", "est"]):
    main(_g)
