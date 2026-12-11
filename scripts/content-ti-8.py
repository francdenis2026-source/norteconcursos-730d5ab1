#!/usr/bin/env python3
"""Aulas guiadas: nuvem (IaaS/PaaS/SaaS) e OSI/TCP-IP. Injeta aula.css/aula.js no HTML. python3 scripts/content-ti-8.py"""
import sys, pathlib, re
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
html = qlib.HTML.read_text(encoding="utf-8")
d = pathlib.Path(__file__).resolve().parent
css = (d/"aula.css").read_text(encoding="utf-8"); js = (d/"aula.js").read_text(encoding="utf-8")
assert "</script" not in js
html = re.sub(r'<style id="aula-css">.*?</style>\n?', "", html, flags=re.S)
html = re.sub(r'<script id="aula-js">.*?</script>\n?', "", html, flags=re.S)
i = html.rindex("</body>")
html = html[:i] + f'<style id="aula-css">\n{css}</style>\n<script id="aula-js">\n{js}</script>\n' + html[i:]
qlib.HTML.write_text(html, encoding="utf-8")
print("ok")
