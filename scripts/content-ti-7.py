#!/usr/bin/env python3
"""TI Segurança da informação: ilustrações geradas no Figma (public/media/backup) dentro da teoria de backup. Idempotente."""
import sys, pathlib, json
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import salvar
def img(f, cap, alt):
    return f'<figure class="bk-fig bk-img"><img src="/media/backup/{f}.webp" alt="{alt}" loading="lazy" decoding="async"><figcaption>{cap}</figcaption></figure>'
html = qlib.HTML.read_text(encoding="utf-8")
a = html.index("const DATA = ") + len("const DATA = ")
data, _ = json.JSONDecoder().raw_decode(html[a:])
tx = next(t for s in data["subjects"] for t in (s.get("topics") or []) if t["id"] == "ti_seg")["teoria"]
if "bk-img" not in tx:
    k1 = "<div class=\"exemplo\"><b>Analogia:</b> imagine uma estante de pastas."
    k2 = "<h4>Tipos de backup (o mais cobrado)</h4>"
    k3 = "<h4>Backup na prática: a semana inteira, peça por peça</h4>"
    for k in (k1, k2, k3): assert tx.count(k) == 1, k
    tx = tx.replace(k1, img("hero", "Backup é guardar cópias dos dados em outro lugar (disco externo, nuvem), para recuperar tudo se o original falhar.", "Servidor enviando cópias de pastas para a nuvem e para um disco externo, protegido por um escudo") + k1)
    tx = tx.replace(k2, k2 + img("full", "Completo: uma cópia inteira de tudo, a base dos outros tipos.", "Arquivo com gavetas cheias copiado por inteiro") + img("inc", "Incremental: uma base grande e depois pequenos blocos, cada um com o que mudou desde o anterior.", "Bloco base seguido de pequenos blocos encadeados") + img("dif", "Diferencial: a cada dia o bloco cresce, porque repete tudo o que mudou desde o completo.", "Bloco base e degraus que crescem a cada dia"))
    tx = tx.replace(k3, k3 + img("rest", "Quando o disco falha, as peças do backup voltam para um servidor novo. Quantas peças depende do tipo.", "Servidor quebrado, backup em disco e nuvem restaurando as pastas em um servidor novo"))
qlib.THEORY["ti_seg"] = {"teoria": tx}
salvar()
print("ok")
