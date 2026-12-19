#!/usr/bin/env python3
"""Estrutura as questões extraídas (raw.json) em enunciado, alternativas, texto de apoio e gabarito preliminar.
Uso: python3 -I scripts/seap_ma_2026_build_json.py <pasta com PDFs/TXTs> <raw.json> <saida.json>"""
import json, re, sys, pathlib, glob

ROMANO = re.compile(r"^(I|II|III|IV|V)\s+\S")

def reflow(lines, para=False):
    out, cur = [], ""
    ml = max((len(l) for l in lines), default=0)
    for l in lines:
        l = l.rstrip()
        if not l: continue
        if (ROMANO.match(l.strip()) or (l.startswith("Assinale") and any(ROMANO.match(o) for o in out + [cur]))) and cur:
            out.append(cur); cur = l; continue
        if cur.endswith("-") and l[:1].islower() and not cur.endswith(" -"): cur = cur[:-1] + l
        else: cur = (cur + " " + l).strip() if cur else l
        if para and len(l) < 0.78 * ml and re.search(r"[.!?:”\"]$", l):
            out.append(cur); cur = ""
    if cur: out.append(cur)
    return "\n".join(out) if (para or any(ROMANO.match(o) for o in out)) else " ".join(out)

def fix(t):
    t = re.sub(r"\b([ACEFOPS]) ((?:ssinale|tualmente|o)\b)", lambda m: m.group(1) + m.group(2) if m.group(2) != "o" else m.group(0), t)
    t = re.sub(r"[ \t]{2,}", " ", t)
    return t.strip()

def split_body(body):
    lines = body.split("\n")
    # corta no primeiro bloco de texto compartilhado / espaço livre
    cut = len(lines); bloco = None
    for i, l in enumerate(lines):
        m = re.match(r"^Texto ([A-Z0-9\-]+)\s*$", l.strip())
        if m or l.strip().startswith("Espaço livre"):
            cut = i; bloco = (m.group(1) if m else None); break
    main, tail = lines[:cut], lines[cut:]
    idx = {}
    pos = len(main)
    for L in "EDCBA":
        for i in range(pos - 1, -1, -1):
            if re.match(rf"^{L}\s+\S", main[i]) or (L == "E" and re.match(r"^E\s*$", main[i])):
                idx[L] = i; pos = i; break
        else:
            return None
    stem = main[:idx["A"]]
    opts = {}
    for k, L in enumerate("ABCDE"):
        end = idx["ABCDE"[k + 1]] if k < 4 else len(main)
        txt = " ".join(x.strip() for x in main[idx[L]:end])
        opts[L] = re.sub(rf"^{L}\s+", "", txt).strip()
    return stem, opts, tail

def gabaritos(d):
    res = {}
    for f in glob.glob(str(d / "*GABARITO*.txt")):
        name = pathlib.Path(f).name
        cargo = 1 if "CARGO_1" in name else 2
        bloco = "GERAIS" if "GERAIS" in name else "ESPECIFICOS"
        t = open(f, encoding="utf-8").read().split("\n")
        for i, l in enumerate(t):
            if l.startswith("Questão ") and i + 1 < len(t) and t[i + 1].startswith("Gabarito"):
                ns = l.split()[1:]; gs = t[i + 1].split()[1:]
                for n, g in zip(ns, gs):
                    if n != "0" and g in "ABCDEX*" and n.isdigit(): res[(cargo, bloco, int(n))] = g
    return res

if __name__ == "__main__":
    d = pathlib.Path(sys.argv[1]); raw = json.load(open(sys.argv[2])); pre = json.load(open(sys.argv[2] + ".pre.json"))
    gab = gabaritos(d); blocks = {}
    for fname, text in pre.items():
        cargo = 1 if "CARGO_1" in fname else 2
        parts = re.split(r"^Texto ([A-Z0-9\-]+)\s*$", text, flags=re.M)
        for i in range(1, len(parts), 2): blocks[(cargo, parts[i])] = parts[i + 1]
    items = []
    for q in raw:
        sp = split_body(q["body"])
        if sp is None:
            items.append({**q, "err": "alternativas não localizadas"}); continue
        stem, opts, tail = sp
        if tail:
            m = re.match(r"^Texto ([A-Z0-9\-]+)\s*$", tail[0].strip())
            if m: blocks[(q["cargo"], m.group(1))] = "\n".join(tail[1:])
        items.append({"cargo": q["cargo"], "bloco": q["bloco"], "n": q["n"], "code": q["code"], "arquivo": q["arquivo"],
                      "stem": fix(reflow(stem)), "options": {k: fix(v) for k, v in opts.items()},
                      "answer": gab.get((q["cargo"], q["bloco"], q["n"]))})
    for it in items:
        if "err" in it: continue
        refs = set(re.findall(r"\b(CG\d+A\d+(?:-[IVX]+)?)\b", it["stem"] + " " + " ".join(it["options"].values())))
        m = re.search(r"CG(\d)A(\d+)", it["code"])
        sup = []
        for (c, lab), txt in blocks.items():
            if c != it["cargo"]: continue
            lm = re.match(r"CG(\d)A(\d+)", lab)
            if lab in refs or (m and lm and lm.group(2).lstrip("0") == m.group(2).lstrip("0") and it["bloco"] == "GERAIS" and re.match(r"A0?\d", "A" + m.group(2)) and lab.startswith(f"CG{m.group(1)}A") and int(lm.group(2)) == int(m.group(2))):
                sup.append((lab, txt))
        if sup:
            it["support"] = "\n\n".join(f"Texto {lab}\n{reflow([l for l in txt.split(chr(10))], para=True)}" for lab, txt in sorted(sup))
    json.dump(items, open(sys.argv[3], "w"), ensure_ascii=False, indent=1)
    print(len(items), "itens;", sum(1 for i in items if "err" in i), "com erro;", sum(1 for i in items if i.get("answer") is None), "sem gabarito;", sum(1 for i in items if i.get("support")), "com texto de apoio")
