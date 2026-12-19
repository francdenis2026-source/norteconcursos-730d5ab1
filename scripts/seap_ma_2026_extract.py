#!/usr/bin/env python3
"""Extrai as questões objetivas dos cadernos públicos do Cebraspe (SEAP-MA 2026), em duas colunas.
Uso: python3 -I scripts/seap_ma_2026_extract.py <pasta com os PDFs> <saida.json>"""
import json, re, sys, pathlib
import pdfplumber

def gutter(page):
    """Coluna do meio: x com menos linhas atravessadas; None se a página é de coluna única."""
    words = [w for w in page.extract_words() if 50 < w["top"] < page.height - 50]
    if not words: return None
    lines = {}
    for w in words: lines.setdefault(round(w["top"] / 4), []).append(w)
    best, bc = None, 10**9
    for x in range(270, 330):
        c = sum(1 for ws in lines.values() if any(w["x0"] < x < w["x1"] for w in ws))
        if c < bc: best, bc = x, c
    return best if bc <= 0.08 * len(lines) else None

def page_text(page):
    g = gutter(page)
    if g is None:  # página em coluna única (última página do caderno)
        return page.crop((0, 38, page.width, page.height - 38)).extract_text() or ""
    out = []
    for box in ((0, 38, g, page.height - 38), (g, 38, page.width, page.height - 38)):
        t = page.crop(box).extract_text() or ""
        out.append(t)
    return "\n".join(out)

def page_text_first(page):
    """Primeira página: descarta as instruções e o título 'PROVAS OBJETIVAS -- CONHECIMENTOS ... --'."""
    y = 38
    for w in page.extract_words():
        if w["text"].startswith("CONHECIMENTOS") and w["top"] < 400:
            y = max(y, w["bottom"] + 2)
    g = gutter(page)
    sub = page.crop((0, y, page.width, page.height - 38))
    gg = gutter(sub)
    if gg is None:
        return sub.extract_text() or ""
    return "\n".join((page.crop(b).extract_text() or "") for b in ((0, y, gg, page.height - 38), (gg, y, page.width, page.height - 38)))

def read_pdf(path):
    with pdfplumber.open(path) as pdf:
        pages = [page_text_first(p) if i == 0 else page_text(p) for i, p in enumerate(pdf.pages)]
        imgs = [len(p.images) for p in pdf.pages]
    return pages, imgs

HDR = re.compile(r"^(CEBRASPE – SEAP/MA – Edital: 2026|-- \d+ of \d+ --)$")

def parse(path, cargo, bloco):
    pages, imgs = read_pdf(path)
    text = "\n".join(l for pg in pages for l in pg.split("\n") if not HDR.match(l.strip()))
    parts = re.split(r"Questão (\d+) <([A-Z0-9]+)>?", text)
    qs = []
    pre = parts[0]
    for i in range(1, len(parts), 3):
        n, code, body = int(parts[i]), parts[i + 1], parts[i + 2]
        qs.append({"n": n, "code": code, "body": body.strip(), "cargo": cargo, "bloco": bloco, "arquivo": pathlib.Path(path).name})
    return qs, pre, imgs

if __name__ == "__main__":
    d = pathlib.Path(sys.argv[1]); res = []; pres = {}
    for f in sorted(d.glob("*PROVA_OBJETIVA*.pdf")):
        cargo = 1 if "CARGO_1" in f.name or "CARGO 1" in f.name else 2
        bloco = "GERAIS" if "GERAIS" in f.name else "ESPECIFICOS"
        qs, pre, imgs = parse(f, cargo, bloco)
        for q in qs: q["imagens_no_caderno"] = sum(imgs)
        pres[f.name] = pre; res += qs; print(f.name, len(qs), "imagens:", sum(imgs))
    json.dump(res, open(sys.argv[2], "w"), ensure_ascii=False, indent=1)
    json.dump(pres, open(sys.argv[2] + ".pre.json", "w"), ensure_ascii=False, indent=1)
