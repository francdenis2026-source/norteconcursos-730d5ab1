"""Rebuild the live Norte identity (requires Pillow, Node and Playwright).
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
# Two answer-sheet marks joined by one stroke: the traced line is the diagonal of the N.
# A cut in the tile colour separates it from the pillars, so the letter holds at 16 px.
DEFS = (
    '<defs><linearGradient id="nt" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1D2E3A"/><stop offset="1" stop-color="#0E181F"/></linearGradient>'
    '<linearGradient id="ng" x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse"><stop stop-color="#F2DA9E"/><stop offset="1" stop-color="#C99A45"/></linearGradient></defs>'
)
ART = (
    f'<g fill="none" stroke-linecap="round" stroke-width="8"><path d="M16 48V16M48 48V16" stroke="{IVORY}"/>'
    f'<path d="M16 16 48 48" stroke="#15222B" stroke-width="13"/><path d="M16 16 48 48" stroke="url(#ng)"/></g>'
    f'<circle cx="16" cy="16" r="2" fill="{NAVY}"/><circle cx="48" cy="48" r="2" fill="{NAVY}"/>'
)

TILE = (
    f'{DEFS}<rect width="64" height="64" rx="15" fill="url(#nt)"/>'
    f'<rect x=".75" y=".75" width="62.5" height="62.5" rx="14.25" fill="none" stroke="{GOLD}" stroke-opacity=".38" stroke-width="1.5"/>{ART}'
)

def svg(w, h, content):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-label="Norte Concursos">{content}</svg>\n'

def write(path, data):
    path.write_text(data, encoding="utf-8")

RENDER = """
const { chromium } = require('playwright'), fs = require('fs');
(async () => {
  const [source, target, width] = process.argv.slice(1);
  const data = fs.readFileSync(source, 'utf8');
  const [w, h] = data.match(/viewBox="0 0 (\\d+) (\\d+)"/).slice(1).map(Number);
  const b = await chromium.launch(), size = { width: +width, height: Math.round(width * h / w) };
  const p = await b.newPage({ viewport: size });
  await p.setContent('<style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>' + data);
  await p.screenshot({ path: target, omitBackground: true });
  await b.close();
})();
"""

def render(data, target, width):
    with TemporaryDirectory() as tmp:
        source = Path(tmp) / "source.svg"
        write(source, data)
        subprocess.run(["node", "-e", RENDER, str(source), str(target), str(width)], check=True)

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
        render(svg(64,64, f'{DEFS}<rect width="64" height="64" fill="url(#nt)"/><g transform="translate({inset} {inset}) scale({factor})">{ART}</g>'), canvas, size*2)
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
