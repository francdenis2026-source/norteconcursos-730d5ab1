"""Rebuild the live Norte identity (requires Pillow and Inkscape).
The institutional police insignia remains a separate historical visual asset.
"""
from pathlib import Path
from tempfile import TemporaryDirectory
import json, shutil, subprocess
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
PUBLIC = ROOT / "public"
BRAND = PUBLIC / "media/brand"
ICONS = PUBLIC / "icons"
NAVY, GOLD, IVORY = "#14212A", "#E4C480", "#F3EEE2"
# Five-by-five answer sheet. Filled selections form the N without an oversized letter.
# The remaining circles are quiet guide marks, preserving the exam-sheet concept.
ART = "".join(
    f'<circle cx="{14 + c*9}" cy="{14 + r*9}" r="{3.25 if c in (0,4) or c == r else 1.1}" fill="{GOLD if c == r else IVORY if c in (0,4) else "#40515D"}"/>'
    for r in range(5) for c in range(5)
)

TILE = f'<rect width="64" height="64" rx="14" fill="{NAVY}"/>{ART}'

def svg(w, h, content):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-label="Norte Concursos">{content}</svg>\n'

def write(path, data):
    path.write_text(data, encoding="utf-8")

def render(data, target, width):
    with TemporaryDirectory() as tmp:
        source = Path(tmp) / "source.svg"
        write(source, data)
        subprocess.run(["inkscape", str(source), f"--export-filename={target}", f"--export-width={width}"], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

word = json.loads((ROOT / "src/assets/brand/norte-wordmark.json").read_text())
def wordmark(dark=False):
    groups = []
    for name, color in [("norte", IVORY if dark else NAVY), ("concursos", GOLD if dark else "#947335")]:
        groups.append(f'<g fill="{color}">' + "".join(f'<path d="{p["d"]}" transform="{p["transform"]}"/>' for p in word[name]) + "</g>")
    return "".join(groups)

mark = svg(64, 64, TILE)
for target in [BRAND / "norte-mark.svg", BRAND / "norte-n.svg", PUBLIC / "favicon.svg"]:
    write(target, mark)
# The existing vector letterforms are preserved; only the mark changes.
for dark, suffix in [(False, "claro"), (True, "escuro")]:
    lockup = svg(625, 190, f'<g transform="translate(8 8) scale(2.72)">{TILE}</g><g transform="translate(200 10)">{wordmark(dark)}</g>')
    write(BRAND / f"norte-logo-{suffix}.svg", lockup)
    if not dark:
        write(PUBLIC / "norte-logo.svg", lockup)

with TemporaryDirectory() as tmp:
    source = Path(tmp) / "tile.png"
    render(mark, source, 1024)
    tile = Image.open(source).convert("RGBA")
    for size in (16, 32, 48):
        tile.resize((size, size), Image.Resampling.LANCZOS).save(ICONS / f"favicon-{size}.png")
    tile.resize((64, 64), Image.Resampling.LANCZOS).save(PUBLIC / "favicon.ico", sizes=[(16,16),(32,32),(48,48),(64,64)])
    for size, kind, factor in [(192, "192", .85), (256, "256", .85), (512, "512", .85), (512, "maskable-512", .68), (180, "apple-180", .74)]:
        canvas = Path(tmp) / f"{kind}.png"
        # Full-bleed background with content inside Android's maskable safe circle.
        inset = 32 * (1 - factor)
        render(svg(64,64, f'<rect width="64" height="64" fill="{NAVY}"/><g transform="translate({inset} {inset}) scale({factor})">{ART}</g>'), canvas, size*2)
        img = Image.open(canvas).convert("RGB").resize((size,size), Image.Resampling.LANCZOS)
        target = ICONS / f"norte-compass-{kind}.png"
        img.save(target, optimize=True)
        shutil.copyfile(target, ICONS / f"norte-gabarito-{kind}.png")
        old = "apple-touch-norte-180.png" if kind == "apple-180" else f"norte-{kind}.png"
        shutil.copyfile(target, ICONS / old)

for old, new in [("icon-256.png","norte-256.png"),("icon-512.png","norte-512.png"),("icon-512-maskable.png","norte-maskable-512.png"),("apple-touch-180.png","apple-touch-norte-180.png")]:
    shutil.copyfile(ICONS / new, ICONS / old)

# Keep link previews readable even in a small messaging-app thumbnail.
social = svg(1200,630, f'''
<rect width="1200" height="630" fill="{NAVY}"/>
<path d="M0 630 630 0H1200V630Z" fill="#192B39"/>
<path d="M850 630 1200 280V630Z" fill="#203746"/>
<rect x="64" y="64" width="1072" height="502" rx="24" fill="none" stroke="#40505A" stroke-width="2"/>
<g transform="translate(116 156) scale(4.65)">{TILE}</g>
<g transform="translate(465 163) scale(1.42)">{wordmark(True)}</g>
<path d="M480 422H1060" stroke="{GOLD}" stroke-width="2" opacity=".55"/>
<g font-family="DejaVu Sans, sans-serif">
<text x="480" y="463" font-size="25" fill="{IVORY}">Preparação para concursos públicos</text>
<text x="480" y="507" font-size="21" fill="{GOLD}">norteconcursos.xyz</text>
<text x="116" y="535" font-size="13" fill="#A9B5BC">Desenvolvido por Franc D’nis · Feijó, Acre</text>
</g>''')
render(social, BRAND / "norte-share.png", 1200)
shutil.copyfile(BRAND / "norte-share.png", BRAND / "norte-identity/compartilhamento.png")
print("Digital identity exports ready.")
