#!/usr/bin/env python3
"""Liga à sua disciplina as questões que ficaram fora de qualquer disciplina (índices que não estão em nenhum subject.qs).
Sem isso, o painel não as conta e a tela inicial podia quebrar. Idempotente. Assuntos 'fora do cargo' continuam fora.
python3 scripts/fix-orphan-questions.py && python3 scripts/build-pcac-area-catalog.py"""
import json, pathlib
HTML = pathlib.Path(__file__).resolve().parent.parent / "src/estudo/estudo-pc-acre.html"
FORA = {"port_red", "cont_pericia", "ti_leis", "ti_ia"}
html = HTML.read_text(encoding="utf-8")
a = html.index("const DATA = ") + len("const DATA = ")
data, end = json.JSONDecoder().raw_decode(html[a:])
owner = {}
for sj in data["subjects"]:
    for t in sj.get("topics") or []:
        owner[t["id"]] = sj
est = next(s for s in data["subjects"] if s["id"] == "estatistica")
for t in data["topics"]:
    owner.setdefault(t["id"], est)
owner.setdefault("comb", next(s for s in data["subjects"] if s["id"] == "rl"))
have = {i for sj in data["subjects"] for i in sj["qs"]}
fixed = {}
for i, q in enumerate(data["questions"]):
    if i in have or q["t"] in FORA: continue
    sj = owner.get(q["t"])
    if not sj: print("sem dono:", i, q["t"]); continue
    sj["qs"].append(i); fixed[sj["id"]] = fixed.get(sj["id"], 0) + 1
HTML.write_text(html[:a] + json.dumps(data, ensure_ascii=False) + html[a + end:], encoding="utf-8")
print("questões religadas:", fixed)
