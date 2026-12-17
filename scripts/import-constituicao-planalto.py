"""Monta o texto integral da Constituição Federal a partir da página compilada do Planalto.

Uso: python3 scripts/import-constituicao-planalto.py constituicaocompilado.htm saida.json
Baixe antes a página oficial:
https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm

A saída traz uma linha por artigo, no formato de public.legal_course_units. Insira como
under_review (on conflict do nothing) e libere pela migração 20261217023000.
Redações tachadas são descartadas. A coluna chapter usa os títulos da própria página.
Importação de 16/12/2026: 434 artigos, sha256 da página 3a2660469c6f...b734.
"""
import hashlib
import json
import re
import sys
import uuid

from lxml import html

BLOCKS = {"p", "div", "li", "ul", "ol", "td", "tr", "table", "h1", "h2", "h3", "h4", "center", "blockquote", "body"}
ARTICLE = re.compile(r"^Art\s*\.? ?(\d[\d.]*?)\s*[ºo°]?\.?\s*(-\s?[A-Z]{1,2}(?![a-z]))?\s*[ºo°]?\s*[\.\-–]?(?:\s+(?=\S)|$)")
HEADING = re.compile(r"^(T[ÍI]TULO|CAP[ÍI]TULO|Se[çc][ãa]o|Subse[çc][ãa]o)\s+([IVXL]+|[ÚU]NIC)", re.I)
ITEM = re.compile(r"^([IVXLC]+(-[A-Z])?\s*[-–.]|[a-z]{1,2}\)|§|Par[áa]grafo|\d)")
ADCT = re.compile(r"^ATO DAS DISPOSI")
LEVEL = {"T": 1, "C": 2}


def paragraphs(raw: bytes) -> list[str]:
    try:
        text = raw.decode("utf-8")
    except UnicodeDecodeError:
        text = raw.decode("cp1252", "replace")
    doc = html.fromstring(text)
    for node in list(doc.xpath('//strike|//s|//del|//script|//style|//*[contains(translate(@style," ",""),"line-through")]')):
        if node.getparent() is not None:
            node.drop_tree()
    out: list[str] = []

    def walk(node):
        if not isinstance(node.tag, str):
            out.append(node.tail or "")
            return
        block = node.tag in BLOCKS
        out.append("\x01" if block else " " if node.tag == "br" else "")
        out.append(node.text or "")
        for child in node:
            walk(child)
        out.append("\x01" if block else "")
        out.append(node.tail or "")

    sys.setrecursionlimit(20000)
    walk(doc)
    lines = [re.sub(r"[\s\xa0]+", " ", part).strip() for part in "".join(out).split("\x01")]
    merged: list[str] = []
    for line in filter(None, lines):
        own = HEADING.match(line) or ADCT.match(line) or ARTICLE.match(line)
        if merged and not own and not HEADING.match(merged[-1]):
            note = re.match(r"^\((Inclu|Reda|Revog|Vide|Renum|Vig)", line)
            loose = not re.search(r'[.;:,)”"]$|\be$|\bou$', merged[-1]) and not ITEM.match(line)
            if note or loose:
                merged[-1] += " " + line
                continue
        merged.append(line)
    return merged


def units(lines: list[str]) -> list[dict]:
    rows: list[dict] = []
    path: dict[int, str] = {}
    current, level, adct = None, 0, False
    for line in lines:
        if ADCT.match(line):
            adct, current, level = True, None, 0
            continue
        if re.match(r"^(Bras[ií]lia, \d|Ulysses Guimar|Este texto n)", line):
            current, level = None, 0
            continue
        if HEADING.match(line):
            level = LEVEL.get(line[0].upper(), 4 if line.lower().startswith("sub") else 3)
            path = {k: v for k, v in path.items() if k < level}
            path[level], current = line, None
            continue
        found = ARTICLE.match(line)
        if found:
            number = found[1].replace(".", "") + (found[2] or "").replace(" ", "")
            current, level = {
                "unit_key": ("adct-" if adct else "") + "art-" + number.lower(),
                "label": "Art. " + number + (" do ADCT" if adct else ""),
                "chapter": "Ato das Disposições Constitucionais Transitórias" if adct else " / ".join(path[k] for k in sorted(path)),
                "body": [line],
            }, 0
            rows.append(current)
        elif current:
            current["body"].append(line)
        elif level:
            path[level] += " — " + re.sub(r"\s*\((Inclu|Reda)[^)]*\)\s*", "", line) if not line.startswith("(") else ""
    for index, row in enumerate(rows):
        body = "\n\n".join(row.pop("body"))
        row.update(
            id=str(uuid.uuid5(uuid.NAMESPACE_URL, "norteconcursos/direito-constitucional-cf/" + row["unit_key"])),
            position=100 + index, body_text=body, content_sha256=hashlib.sha256(body.encode()).hexdigest(),
        )
    return rows


if __name__ == "__main__":
    with open(sys.argv[1], "rb") as source:
        result = units(paragraphs(source.read()))
    with open(sys.argv[2], "w", encoding="utf-8") as target:
        json.dump(result, target, ensure_ascii=False, indent=1)
    print(len(result), "artigos", hashlib.md5("".join(r["content_sha256"] for r in result).encode()).hexdigest())
