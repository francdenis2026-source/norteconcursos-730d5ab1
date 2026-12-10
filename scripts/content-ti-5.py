#!/usr/bin/env python3
"""TI: backup explicado em linguagem simples, com 3 infográficos em SVG (marca de arquivamento, semana de backup, regra 3-2-1)
e um passo a passo para decidir o tipo. python3 scripts/content-ti-5.py"""
import sys, pathlib, json
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import salvar

BLUE, TEAL, AMBER, GREEN, RED = "#2563eb", "#0d9488", "#d97706", "#16a34a", "#dc2626"
def fig(svg, cap, label):
    return f'<figure class="bk-fig" role="img" aria-label="{label}">{svg}<figcaption>{cap}</figcaption></figure>'

SVG_ATTR = f'''<svg viewBox="0 0 360 232" xmlns="http://www.w3.org/2000/svg" style="color:var(--ink)" font-family="inherit">
<rect x="10" y="14" width="56" height="70" rx="6" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M22 34h32M22 46h32M22 58h20" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".55"/>
<circle cx="60" cy="18" r="11" fill="{RED}"/><text x="60" y="22.5" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">A</text>
<text x="4" y="102" text-anchor="start" font-size="11.5" font-weight="700" fill="currentColor">Arquivo alterado</text>
<text x="4" y="116" text-anchor="start" font-size="11" fill="{RED}" font-weight="700">com a marca (A)</text>
<path d="M82 49h52" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M128 43l8 6-8 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="142" y="26" width="116" height="46" rx="10" fill="{BLUE}"/><text x="200" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">Executa o backup</text><text x="200" y="62" text-anchor="middle" font-size="11" fill="#dbe7ff">e copia o arquivo</text>
<path d="M200 76v14M200 90L96 136M200 90l104 46" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>
<rect x="6" y="136" width="170" height="92" rx="10" fill="{GREEN}" fill-opacity=".14" stroke="{GREEN}" stroke-width="1.6"/>
<text x="91" y="158" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Completo e incremental</text>
<text x="91" y="176" text-anchor="middle" font-size="12" font-weight="700" fill="{GREEN}">TIRAM a marca</text>
<text x="91" y="195" text-anchor="middle" font-size="11" fill="currentColor">O próximo incremental</text><text x="91" y="209" text-anchor="middle" font-size="11" fill="currentColor">pega só o que mudou depois</text>
<rect x="184" y="136" width="170" height="92" rx="10" fill="{AMBER}" fill-opacity=".14" stroke="{AMBER}" stroke-width="1.6"/>
<text x="269" y="158" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Diferencial e cópia</text>
<text x="269" y="176" text-anchor="middle" font-size="12" font-weight="700" fill="{AMBER}">MANTÊM a marca</text>
<text x="269" y="195" text-anchor="middle" font-size="11" fill="currentColor">O próximo diferencial</text><text x="269" y="209" text-anchor="middle" font-size="11" fill="currentColor">repete tudo desde o completo</text>
</svg>'''

def chips(y, items):
    out = []
    for k, (t, col) in enumerate(items):
        x = 88 + k * 66
        out.append(f'<rect x="{x}" y="{y}" width="60" height="24" rx="6" fill="{col}"/><text x="{x+30}" y="{y+16}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">{t}</text>')
    return "".join(out)

SVG_WEEK = f'''<svg viewBox="0 0 360 318" xmlns="http://www.w3.org/2000/svg" style="color:var(--ink)" font-family="inherit">
<g font-size="12" font-weight="700" fill="currentColor" text-anchor="middle" opacity=".75"><text x="118" y="16">Dom</text><text x="186" y="16">Seg</text><text x="254" y="16">Ter</text><text x="322" y="16">Qua</text></g>
<text x="0" y="52" font-size="12.5" font-weight="700" fill="currentColor">Incremental</text>
<rect x="88" y="34" width="60" height="28" rx="6" fill="{BLUE}"/><text x="118" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Completo</text>
<rect x="156" y="34" width="25" height="28" rx="5" fill="{TEAL}"/><rect x="224" y="34" width="15" height="28" rx="5" fill="{TEAL}"/><rect x="292" y="34" width="20" height="28" rx="5" fill="{TEAL}"/>
<g font-size="11.5" fill="currentColor" text-anchor="middle"><text x="186" y="78">5 GB</text><text x="254" y="78">3 GB</text><text x="322" y="78">4 GB</text></g>
<text x="0" y="98" font-size="12" fill="currentColor">Total na semana: 5 + 3 + 4 = <tspan font-weight="700" fill="{TEAL}">12 GB</tspan></text>
<line x1="0" y1="112" x2="360" y2="112" stroke="currentColor" opacity=".18"/>
<text x="0" y="150" font-size="12.5" font-weight="700" fill="currentColor">Diferencial</text>
<rect x="88" y="132" width="60" height="28" rx="6" fill="{BLUE}"/><text x="118" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Completo</text>
<rect x="156" y="132" width="25" height="28" rx="5" fill="{AMBER}"/><rect x="224" y="132" width="40" height="28" rx="5" fill="{AMBER}"/><rect x="292" y="132" width="60" height="28" rx="5" fill="{AMBER}"/>
<g font-size="11.5" fill="currentColor" text-anchor="middle"><text x="186" y="176">5 GB</text><text x="254" y="176">8 GB</text><text x="322" y="176">12 GB</text></g>
<text x="0" y="196" font-size="12" fill="currentColor">Total na semana: 5 + 8 + 12 = <tspan font-weight="700" fill="{AMBER}">25 GB</tspan></text>
<line x1="0" y1="210" x2="360" y2="210" stroke="currentColor" opacity=".18"/>
<text x="0" y="232" font-size="12.5" font-weight="700" fill="currentColor">Disco falhou na quinta. Para restaurar, use:</text>
<text x="0" y="266" font-size="12" font-weight="700" fill="currentColor">Incremental</text>{chips(250, [("Dom", BLUE), ("Seg", TEAL), ("Ter", TEAL), ("Qua", TEAL)])}
<text x="0" y="302" font-size="12" font-weight="700" fill="currentColor">Diferencial</text>{chips(286, [("Dom", BLUE), ("Qua", AMBER)])}
<text x="226" y="302" font-size="11.5" fill="currentColor">só 2 peças</text>
</svg>'''

SVG_321 = f'''<svg viewBox="0 0 360 178" xmlns="http://www.w3.org/2000/svg" style="color:var(--ink)" font-family="inherit">
<g>
<rect x="6" y="8" width="108" height="112" rx="12" fill="{BLUE}" fill-opacity=".12" stroke="{BLUE}" stroke-width="1.6"/>
<rect x="38" y="22" width="44" height="14" rx="3" fill="{BLUE}"/><rect x="38" y="40" width="44" height="14" rx="3" fill="{BLUE}"/><rect x="38" y="58" width="44" height="14" rx="3" fill="{BLUE}"/><circle cx="46" cy="29" r="2" fill="#fff"/><circle cx="46" cy="47" r="2" fill="#fff"/><circle cx="46" cy="65" r="2" fill="#fff"/>
<text x="60" y="92" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Original</text><text x="60" y="108" text-anchor="middle" font-size="11" fill="currentColor">no servidor</text>
</g>
<g>
<rect x="126" y="8" width="108" height="112" rx="12" fill="{TEAL}" fill-opacity=".12" stroke="{TEAL}" stroke-width="1.6"/>
<rect x="156" y="30" width="48" height="36" rx="6" fill="{TEAL}"/><circle cx="168" cy="48" r="7" fill="none" stroke="#fff" stroke-width="2"/><rect x="182" y="42" width="16" height="3" rx="1.5" fill="#fff"/><rect x="182" y="49" width="10" height="3" rx="1.5" fill="#fff"/>
<text x="180" y="92" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Cópia 2</text><text x="180" y="108" text-anchor="middle" font-size="11" fill="currentColor">disco externo</text>
</g>
<g>
<rect x="246" y="8" width="108" height="112" rx="12" fill="{AMBER}" fill-opacity=".12" stroke="{AMBER}" stroke-width="1.6"/>
<path d="M276 62a11 11 0 0 1 3-21 15 15 0 0 1 29 2 10 10 0 0 1 1 19z" fill="{AMBER}"/>
<text x="300" y="92" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Cópia 3</text><text x="300" y="108" text-anchor="middle" font-size="11" fill="currentColor">nuvem ou outro local</text>
</g>
<rect x="6" y="134" width="348" height="34" rx="17" fill="currentColor" fill-opacity=".08"/>
<text x="180" y="156" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">3 cópias · 2 tipos de mídia · 1 fora do local</text>
</svg>'''

INTRO = ('<h4>Backup em linguagem simples</h4>'
 '<p><b>Backup</b> é uma cópia de segurança dos arquivos, guardada em outro lugar, para recuperar tudo se o original for perdido, apagado ou sequestrado por um ataque (como o ransomware). Os tipos de backup só diferem em <b>duas coisas</b>: <b>(1) o que é copiado</b> e <b>(2) o que o sistema faz com a marca dos arquivos já copiados</b>.</p>'
 '<div class="exemplo"><b>Analogia:</b> imagine uma estante de pastas. Toda pasta nova ou alterada recebe um <b>adesivo vermelho</b>: é o <b>atributo de arquivamento</b>. Ao fazer o backup, o sistema escolhe entre <b>tirar</b> o adesivo das pastas copiadas ou <b>deixá-lo</b>. Quem tira o adesivo (completo e incremental) faz o próximo backup enxergar só o que mudou depois. Quem deixa (diferencial e cópia) faz o próximo backup enxergar tudo de novo.</div>'
 + fig(SVG_ATTR, "A marca (atributo de arquivamento) é o que separa os tipos de backup.", "Esquema: completo e incremental tiram a marca de arquivamento; diferencial e cópia mantêm a marca.") )
DECIDE = ('<p><b>Como decidir o tipo em 3 perguntas:</b></p><ol>'
 '<li>Copia <b>tudo</b> ou só o que <b>mudou</b>? Tudo: completo ou cópia.</li>'
 '<li>Se copia só o que mudou, mudou <b>desde quando</b>? Desde o <b>último backup de qualquer tipo</b>: incremental. Desde o <b>último completo</b>: diferencial.</li>'
 '<li>O sistema <b>tira a marca</b>? Completo e incremental tiram; diferencial e cópia não tiram.</li></ol>'
 '<div class="macete"><b>Macete:</b> <b>I</b>ncremental = o que mudou <b>I</b>ndividualmente em cada dia. <b>D</b>iferencial = o que mudou <b>D</b>esde o completo.</div>')
WEEK = fig(SVG_WEEK, "O incremental ocupa menos espaço; o diferencial restaura com menos peças. As barras mostram o tamanho de cada dia.", "Comparação de uma semana: backups incremental e diferencial, tamanhos por dia e peças necessárias para restaurar.")
R321 = ('<h4>Regra 3-2-1: onde guardar as cópias</h4><p>Uma boa prática de continuidade: manter <b>3 cópias</b> dos dados (o original e duas cópias), em <b>2 tipos de mídia</b> diferentes e <b>1 cópia fora do local</b>, para resistir a incêndio, roubo e falha do equipamento.</p>'
 + fig(SVG_321, "Se um local ou equipamento é perdido, ainda existe outra cópia em um lugar diferente.", "Regra 3-2-1: três cópias, duas mídias diferentes e uma fora do local."))

html = qlib.HTML.read_text(encoding="utf-8")
a = html.index("const DATA = ") + len("const DATA = ")
data, _ = json.JSONDecoder().raw_decode(html[a:])
tx = next(t for s in data["subjects"] for t in (s.get("topics") or []) if t["id"] == "ti_seg")["teoria"]
if "Backup em linguagem simples" not in tx:
    k1 = "<h4>Tipos de backup (o mais cobrado)</h4>"
    k2 = "<p><b>Exemplo resolvido.</b> <i>Completo no domingo."
    k3 = "<table><tr><th>Dia</th><th>Incremental salva</th><th>Diferencial salva</th></tr>"
    k4 = "<h4>Outros conceitos de backup que caem em prova</h4>"
    for k in (k1, k2, k3, k4): assert tx.count(k) == 1, k
    tx = tx.replace(k1, INTRO + k1).replace(k2, DECIDE + k2).replace(k3, WEEK + k3).replace(k4, R321 + k4)
qlib.THEORY["ti_seg"] = {"teoria": tx}
salvar()
