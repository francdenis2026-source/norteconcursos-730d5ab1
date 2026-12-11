#!/usr/bin/env python3
"""Reescreve a seção de RAID do assunto "Segurança da informação" (ti_seg) da Área de estudo PC-AC
e acrescenta questões de RAID. Idempotente: pode rodar várias vezes."""
import json, re, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
HTML = ROOT / "src/estudo/estudo-pc-acre.html"
COL = {"A": "#2563eb", "B": "#16a34a", "C": "#d97706", "D": "#7c3aed", "P": "#0f766e", "Q": "#be185d"}

def esc(t): return t.replace("&", "&amp;").replace("<", "&lt;")

def disks_svg(discs, W=360, y0=40, title=None, sub=None, failed=(), extra="", H=None, dw=66):
    """discs: lista de discos; cada disco é lista de (rótulo, chave de cor)."""
    n = len(discs); rows = max(len(d) for d in discs); bh, gap = 22, 5
    dh = 12 + rows * (bh + gap)
    gapx = (W - n * dw) / (n + 1)
    out = [f'<svg viewBox="0 0 {W} {H or (y0 + dh + 44)}" xmlns="http://www.w3.org/2000/svg" style="color:var(--ink)" font-family="inherit">']
    if title: out.append(f'<text x="{W/2}" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">{esc(title)}</text>')
    if sub: out.append(f'<text x="{W/2}" y="32" text-anchor="middle" font-size="10.5" fill="currentColor" opacity=".75">{esc(sub)}</text>')
    for i, d in enumerate(discs):
        x = gapx + i * (dw + gapx); dead = i in failed
        out.append(f'<rect x="{x:.1f}" y="{y0}" width="{dw}" height="{dh}" rx="9" fill="none" stroke="{"#dc2626" if dead else "currentColor"}" stroke-width="2" {"stroke-dasharray=\"5 4\"" if dead else ""}/>')
        for r, (lab, key) in enumerate(d):
            by = y0 + 8 + r * (bh + gap)
            out.append(f'<rect x="{x+7:.1f}" y="{by}" width="{dw-14}" height="{bh}" rx="5" fill="{COL[key]}" opacity="{.28 if dead else 1}"/>'
                       f'<text x="{x+dw/2:.1f}" y="{by+15}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" opacity="{.5 if dead else 1}">{esc(lab)}</text>')
        if dead:
            out.append(f'<path d="M{x+10:.1f} {y0+10} L{x+dw-10:.1f} {y0+dh-10} M{x+dw-10:.1f} {y0+10} L{x+10:.1f} {y0+dh-10}" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>')
        out.append(f'<text x="{x+dw/2:.1f}" y="{y0+dh+16}" text-anchor="middle" font-size="11" font-weight="700" fill="{"#dc2626" if dead else "currentColor"}">Disco {i+1}{" (falhou)" if dead else ""}</text>')
    out.append(extra + "</svg>")
    return "".join(out)

def fig(svg, label, cap):
    return f'<figure class="bk-fig" role="img" aria-label="{label}">{svg}<figcaption>{cap}</figcaption></figure>'

def volume_svg():
    W = 360; o = [f'<svg viewBox="0 0 {W} 150" xmlns="http://www.w3.org/2000/svg" style="color:var(--ink)" font-family="inherit">']
    o.append('<text x="180" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Vários discos físicos, um volume lógico</text>')
    for i in range(3):
        x = 14 + i * 78
        o.append(f'<rect x="{x}" y="40" width="64" height="56" rx="9" fill="none" stroke="currentColor" stroke-width="2"/><ellipse cx="{x+32}" cy="58" rx="20" ry="7" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".6"/><circle cx="{x+32}" cy="58" r="3" fill="currentColor" opacity=".6"/><rect x="{x+14}" y="76" width="36" height="6" rx="3" fill="currentColor" opacity=".35"/>')
        o.append(f'<text x="{x+32}" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Disco {i+1}</text>')
    o.append('<path d="M252 68h24" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M270 61l8 7-8 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>')
    o.append('<rect x="284" y="36" width="64" height="64" rx="12" fill="#2563eb"/><text x="316" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Volume</text><text x="316" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">(D:)</text>')
    o.append('<text x="356" y="116" text-anchor="end" font-size="10.5" fill="currentColor">o que o sistema vê</text>')
    o.append('<text x="130" y="138" text-anchor="middle" font-size="10.5" fill="currentColor" opacity=".8">controladora RAID (hardware ou software)</text></svg>')
    return "".join(o)

def r1_delete_svg():
    W = 360; o = [f'<svg viewBox="0 0 {W} 170" xmlns="http://www.w3.org/2000/svg" style="color:var(--ink)" font-family="inherit">']
    o.append('<text x="180" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">RAID 1 copia também o erro</text>')
    def pair(x, ok):
        s = ""
        for i in range(2):
            xx = x + i * 78
            s += f'<rect x="{xx}" y="40" width="64" height="48" rx="9" fill="none" stroke="currentColor" stroke-width="2"/>'
            if ok: s += f'<rect x="{xx+8}" y="52" width="48" height="24" rx="5" fill="#16a34a"/><text x="{xx+32}" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">laudo</text>'
            else: s += f'<rect x="{xx+8}" y="52" width="48" height="24" rx="5" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/><text x="{xx+32}" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">vazio</text>'
            s += f'<text x="{xx+32}" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Disco {i+1}</text>'
        return s
    o.append(pair(14, True)); o.append(pair(204, False))
    o.append('<text x="75" y="130" text-anchor="middle" font-size="11" fill="currentColor">Antes: os dois iguais</text>')
    o.append('<text x="265" y="130" text-anchor="middle" font-size="11" fill="#dc2626" font-weight="700">Depois: apagou nos dois</text>')
    o.append('<path d="M168 64h24" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M186 57l8 7-8 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>')
    o.append('<text x="180" y="52" text-anchor="middle" font-size="10" fill="currentColor">apagar</text>')
    o.append('<text x="180" y="156" text-anchor="middle" font-size="10.5" fill="currentColor" opacity=".8">O espelho copia tudo, inclusive exclusão, vírus e ransomware.</text></svg>')
    return "".join(o)

def brace(x1, x2, y, text):
    return (f'<path d="M{x1} {y}v6h{x2-x1}v-6" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".7"/>'
            f'<text x="{(x1+x2)/2}" y="{y+19}" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">{text}</text>')

def raid_html():
    f0 = fig(volume_svg(), "Três discos físicos formam um único volume que o sistema operacional enxerga como um disco só.",
             "A controladora RAID junta os discos físicos e entrega ao sistema um único volume. Para o usuário, é como se houvesse um disco só.")
    r0 = disks_svg([[("A1", "A"), ("A3", "C")], [("A2", "B"), ("A4", "D")]], title="RAID 0 — divisão em faixas (striping)", sub="o arquivo A é cortado em 4 pedaços, gravados em discos diferentes", extra="")
    r0 = fig(r0, "RAID 0: um arquivo dividido em quatro pedaços, dois em cada disco, sem cópia.", "RAID 0: o arquivo é fatiado e cada disco guarda metade. Dois discos trabalham ao mesmo tempo (mais velocidade), mas não há cópia de nada.")
    r1 = disks_svg([[("A", "A"), ("B", "B"), ("C", "C")], [("A", "A"), ("B", "B"), ("C", "C")]], title="RAID 1 — espelhamento (mirroring)", sub="os dois discos guardam exatamente os mesmos dados")
    r1 = fig(r1, "RAID 1: dois discos com os mesmos blocos A, B e C.", "RAID 1: tudo o que é gravado no Disco 1 é gravado igualzinho no Disco 2. É a mesma cópia ao vivo, em dois discos.")
    r1f = disks_svg([[("A", "A"), ("B", "B"), ("C", "C")], [("A", "A"), ("B", "B"), ("C", "C")]], title="RAID 1 com um disco queimado", sub="o servidor continua no ar com o disco que sobrou", failed=(1,))
    r1f = fig(r1f, "RAID 1 com o Disco 2 danificado: o Disco 1 mantém todos os dados e o sistema segue funcionando.", "Se o Disco 2 queimar, o Disco 1 tem tudo. O servidor continua funcionando (em modo degradado) até a troca do disco defeituoso.")
    r5 = disks_svg([[("A1", "A"), ("B1", "B"), ("Pc", "P")], [("A2", "A"), ("Pb", "P"), ("C1", "C")], [("Pa", "P"), ("B2", "B"), ("C2", "C")]],
                   title="RAID 5 — divisão + paridade distribuída", sub="Pa = paridade de A1 e A2; Pb = de B1 e B2; Pc = de C1 e C2", dw=72)
    r5 = fig(r5, "RAID 5 com três discos: cada linha tem dois pedaços de dados e um bloco de paridade, e a paridade muda de disco a cada linha.", "RAID 5: os blocos de paridade (verde-escuro) ficam espalhados pelos três discos. Se um disco falhar, a paridade permite recalcular o que estava nele.")
    r6 = disks_svg([[("A1", "A"), ("B1", "B"), ("Pc", "P"), ("Qd", "Q")], [("A2", "A"), ("Pb", "P"), ("Qc", "Q"), ("D1", "D")], [("Pa", "P"), ("Qb", "Q"), ("C1", "C"), ("D2", "D")], [("Qa", "Q"), ("B2", "B"), ("C2", "C"), ("Pd", "P")]],
                   title="RAID 6 — dupla paridade (P e Q)", sub="duas paridades diferentes por linha: tolera falha de 2 discos", dw=60)
    r6 = fig(r6, "RAID 6 com quatro discos: cada linha tem dois blocos de dados e duas paridades diferentes, P e Q.", "RAID 6: guarda duas paridades (P e Q) em cada linha. Por isso aguenta a falha de até dois discos ao mesmo tempo.")
    r10 = disks_svg([[("A", "A"), ("C", "C")], [("A", "A"), ("C", "C")], [("B", "B"), ("D", "D")], [("B", "B"), ("D", "D")]],
                    title="RAID 10 (1+0) — espelhos combinados com divisão", sub="primeiro espelha em pares, depois divide os dados entre os pares", dw=56, H=190,
                    extra=brace(24, 150, 146, "Espelho 1") + brace(190, 316, 146, "Espelho 2"))
    r10 = fig(r10, "RAID 10 com quatro discos: dois pares espelhados, e os dados divididos entre os pares.", "RAID 10: os discos 1 e 2 são cópias um do outro; os discos 3 e 4 também. Os dados A e C vão para o primeiro par; B e D, para o segundo.")
    rdel = fig(r1_delete_svg(), "Dois discos em RAID 1 com um arquivo; depois de apagar, o arquivo some dos dois discos.", "Por isso RAID 1 não é backup: apagar, sobrescrever, infectar por vírus ou criptografar por ransomware acontece nos dois discos ao mesmo tempo.")
    xor = ("<table class='t tb'><tr><th>Bit 1</th><th>Bit 2</th><th>XOR (paridade)</th></tr>"
           "<tr><td>0</td><td>0</td><td><b>0</b></td></tr><tr><td>0</td><td>1</td><td><b>1</b></td></tr>"
           "<tr><td>1</td><td>0</td><td><b>1</b></td></tr><tr><td>1</td><td>1</td><td><b>0</b></td></tr></table>")
    return f"""<div class="raid-sec"><h4>RAID: o que é, de onde vem a sigla e para que serve</h4>
<p><b>RAID</b> é a sigla de <b>Redundant Array of Independent Disks</b>, que em português significa <b>conjunto redundante de discos independentes</b>. Nos anos 1980, quando a ideia surgiu na Universidade da Califórnia em Berkeley, o "I" vinha de <i>Inexpensive</i> ("baratos"); hoje se usa "independentes".</p>
<table class='t tb'><tr><th>Palavra</th><th>Significa</th><th>Em linguagem simples</th></tr>
<tr><td><b>R</b>edundant</td><td>redundante</td><td>há informação a mais <b>de propósito</b>, uma reserva para o dia em que algo falhar</td></tr>
<tr><td><b>A</b>rray</td><td>arranjo, conjunto</td><td>vários discos organizados para trabalhar juntos</td></tr>
<tr><td><b>I</b>ndependent</td><td>independentes</td><td>cada disco é uma peça separada e pode quebrar sozinho</td></tr>
<tr><td><b>D</b>isks</td><td>discos</td><td>HDs ou SSDs</td></tr></table>
<p><b>Ideia central:</b> juntar vários discos para que o sistema os enxergue como <b>um só</b> (o <b>volume</b>), ganhando <b>velocidade</b>, <b>proteção contra falha de disco</b> ou as duas coisas. Todo disco tem vida útil limitada e um dia falha. Em um servidor da delegacia, não dá para parar o sistema de ocorrências por causa de uma peça queimada. Dos três pilares da segurança (CID), o RAID protege principalmente a <b>disponibilidade</b>.</p>
{f0}
<div class="exemplo"><b>Analogia:</b> imagine o livro de ocorrências da delegacia. Com um único caderno, se ele molhar, tudo se perde. O RAID é como guardar o conteúdo em <b>vários cadernos</b>, cada um organizado de um jeito: alguns <b>cortam</b> o texto entre cadernos para escrever mais rápido, outros <b>copiam</b> cada página, outros guardam um <b>resumo de conferência</b> para refazer a página que sumir.</div>
<h4>As 3 técnicas por trás de todos os níveis de RAID</h4>
<table class='t tb'><tr><th>Técnica</th><th>Como funciona</th><th>Resultado</th></tr>
<tr><td><b>Striping</b> (divisão em faixas)</td><td>Corta o dado em pedaços e grava cada pedaço em um disco, ao mesmo tempo. <i>Analogia: dois escrivães dividindo uma pilha de processos terminam mais rápido.</i></td><td><b>Velocidade</b> e espaço somado, sem proteção</td></tr>
<tr><td><b>Mirroring</b> (espelhamento)</td><td>Grava o mesmo dado em dois discos. <i>Analogia: tirar uma fotocópia de cada folha na hora.</i></td><td><b>Proteção</b> por cópia viva, gastando metade do espaço</td></tr>
<tr><td><b>Paridade</b></td><td>Grava um "dado de conferência" calculado a partir dos pedaços. <i>Analogia: o total de uma soma; perdendo uma parcela, recupera-se pelo total.</i></td><td><b>Proteção</b> com menos desperdício que o espelho</td></tr></table>
<p><b>Cada nível de RAID é uma combinação dessas técnicas:</b> RAID 0 = striping; RAID 1 = espelhamento; RAID 5 e 6 = striping + paridade; RAID 10 = espelhamento + striping.</p>
<h4>Paridade sem mistério</h4>
<p>Três funcionários processaram 6, 4 e 5 documentos. O <b>total de conferência</b> é 15. Se a planilha do segundo sumir, ainda é possível descobrir o valor dele: 15 − 6 − 5 = <b>4</b>. A paridade do RAID funciona assim, só que com <b>bits</b> e com a operação <b>XOR</b> ("ou exclusivo"): o resultado é <b>1 quando os bits são diferentes</b> e <b>0 quando são iguais</b>.</p>
{xor}
<div class="exemplo"><b>Exemplo:</b> dado 1 = 1 e dado 2 = 0. A paridade é 1 XOR 0 = <b>1</b>. Se o disco do dado 2 queimar, o RAID refaz: dado 1 XOR paridade = 1 XOR 1 = <b>0</b>. O dado perdido foi recuperado.</div>
<h4>RAID 0: só velocidade (o "0" lembra zero proteção)</h4>
{r0}
<ul><li><b>Como funciona:</b> divide os dados entre os discos (striping). Cada disco guarda uma parte.</li><li><b>Mínimo:</b> 2 discos. <b>Capacidade útil:</b> a soma de todos os discos (100%).</li><li><b>Se um disco falhar:</b> <b>perde-se tudo</b>, porque cada arquivo ficou partido entre os discos.</li><li><b>Ponto de atenção:</b> quanto mais discos, <b>maior</b> a chance de algum falhar e levar os dados todos.</li><li><b>Uso típico:</b> dados temporários ou que podem ser refeitos (edição de vídeo, cache). Nunca para dado importante.</li></ul>
<div class="macete"><b>Pegadinha:</b> apesar de ter "RAID" no nome, o RAID 0 <b>não tem redundância</b>. É o único nível que não protege contra a falha de um disco.</div>
<h4>RAID 1: espelhamento, o mais fácil de entender</h4>
{r1}
<ul><li><b>Como funciona:</b> o controlador grava cada dado nos <b>dois discos</b> ao mesmo tempo. Na leitura, pode ler de qualquer um (às vezes mais rápido).</li><li><b>Mínimo:</b> 2 discos. <b>Capacidade útil:</b> a de <b>um</b> disco (50%). Dois discos de 4 TB entregam <b>4 TB</b> úteis.</li><li><b>Se um disco falhar:</b> o outro tem <b>tudo</b>. O sistema continua no ar. Troca-se o disco com defeito e o RAID <b>reconstrói</b> (rebuild) a cópia.</li><li><b>Uso típico:</b> o sistema operacional do servidor e dados pequenos e críticos. É simples, confiável e fácil de recuperar.</li></ul>
<h4>RAID 1 por dentro: passo a passo</h4>
<ol><li><b>Gravar:</b> o usuário salva o laudo. O controlador escreve o mesmo bloco no Disco 1 e no Disco 2.</li><li><b>Ler:</b> o sistema pode ler do Disco 1 ou do Disco 2, indiferentemente.</li><li><b>Disco falha:</b> o RAID passa ao <b>modo degradado</b> (funciona com um só disco, sem proteção extra). O administrador é avisado.</li><li><b>Troca:</b> troca-se o disco defeituoso por um novo (se o servidor aceita, pode ser <b>a quente</b>, <i>hot swap</i>, sem desligar).</li><li><b>Reconstrução:</b> o RAID copia tudo do disco bom para o novo (<i>rebuild</i>). Ao terminar, volta a ser um espelho completo.</li></ol>
{r1f}
<div class="exemplo"><b>Exemplo na delegacia:</b> o servidor do sistema de registro de ocorrências tem dois discos de 4 TB em RAID 1. Em uma madrugada, o Disco 2 queima. O sistema continua funcionando normalmente com o Disco 1, e no dia seguinte o técnico troca o disco e o RAID reconstrói o espelho. <b>Nenhuma ocorrência foi perdida e nenhum atendimento parou.</b></div>
<h4>O que o RAID 1 protege e o que não protege</h4>
<table class='t tb'><tr><th>Situação</th><th>RAID 1 resolve?</th><th>Por quê</th></tr>
<tr><td>Um disco queimou</td><td><b>Sim</b></td><td>o outro disco tem tudo</td></tr>
<tr><td>Usuário apagou um arquivo por engano</td><td><b>Não</b></td><td>a exclusão acontece nos dois discos</td></tr>
<tr><td>Vírus ou ransomware criptografou os arquivos</td><td><b>Não</b></td><td>os arquivos criptografados são copiados para o espelho</td></tr>
<tr><td>Incêndio, roubo ou enchente no local</td><td><b>Não</b></td><td>os dois discos estão no mesmo servidor, no mesmo lugar</td></tr>
<tr><td>Os dois discos falham juntos</td><td><b>Não</b></td><td>a tolerância é de apenas um disco</td></tr></table>
{rdel}
<div class="macete"><b>Conclusão:</b> RAID 1 protege o <b>equipamento</b> (disco), não os <b>dados</b> (que podem ser apagados, corrompidos ou sequestrados). Só o <b>backup</b>, guardado em outro lugar e com versões antigas, protege os dados nesses casos.</div>
<h4>RAID 5: divisão com paridade distribuída</h4>
{r5}
<ul><li><b>Como funciona:</b> divide os dados entre os discos e, em cada linha, guarda também <b>um bloco de paridade</b>. A paridade <b>muda de disco</b> a cada linha (por isso é "distribuída").</li><li><b>Mínimo:</b> 3 discos. <b>Capacidade útil:</b> (n − 1) discos. Com 4 discos de 2 TB: <b>6 TB</b> úteis (um disco "vira" paridade).</li><li><b>Se um disco falhar:</b> os dados são recalculados pela paridade e o sistema segue funcionando, mais lento. <b>Tolera 1 disco.</b></li><li><b>Pontos fracos:</b> a escrita é mais lenta (precisa calcular a paridade) e, enquanto reconstrói, uma <b>segunda falha</b> causa perda total.</li><li><b>Uso típico:</b> servidor de arquivos, equilíbrio entre espaço, velocidade e proteção.</li></ul>
<h4>RAID 6: dupla paridade</h4>
{r6}
<ul><li><b>Como funciona:</b> igual ao RAID 5, mas com <b>duas paridades</b> diferentes (P e Q) em cada linha.</li><li><b>Mínimo:</b> 4 discos. <b>Capacidade útil:</b> (n − 2) discos. Com 4 discos de 2 TB: <b>4 TB</b> úteis.</li><li><b>Se discos falharem:</b> <b>tolera até 2 discos</b> falhando ao mesmo tempo, inclusive durante uma reconstrução.</li><li><b>Uso típico:</b> arquivos grandes, com muitos discos ou discos de grande capacidade, em que a reconstrução é demorada e o risco de uma segunda falha é maior.</li></ul>
<h4>RAID 10 (ou 1+0): espelhos combinados com divisão</h4>
{r10}
<ul><li><b>Como funciona:</b> primeiro forma <b>pares espelhados</b> (RAID 1) e depois <b>divide os dados</b> entre os pares (RAID 0).</li><li><b>Mínimo:</b> 4 discos. <b>Capacidade útil:</b> 50% do total. Com 4 discos de 2 TB: <b>4 TB</b>.</li><li><b>Tolerância:</b> perde <b>um disco por par</b> sem problema. Se os <b>dois discos do mesmo par</b> falharem, perde-se tudo.</li><li><b>Vantagem:</b> reúne o <b>desempenho</b> do RAID 0 e a <b>segurança</b> do RAID 1, com reconstrução rápida. <b>Desvantagem:</b> custo alto (metade do espaço).</li><li><b>Uso típico:</b> bancos de dados e sistemas que exigem velocidade e segurança.</li></ul>
<h4>Comparativo para a prova</h4>
<table class='t tb'><tr><th>Nível</th><th>Mín. discos</th><th>Espaço útil (exemplo)</th><th>Tolera falha de</th></tr>
<tr><td><b>RAID&nbsp;0</b></td><td>2</td><td>2 × 2 TB = <b>4 TB</b></td><td><b>nenhum</b> disco</td></tr>
<tr><td><b>RAID&nbsp;1</b></td><td>2</td><td>2 × 2 TB = <b>2 TB</b></td><td>1 disco</td></tr>
<tr><td><b>RAID&nbsp;5</b></td><td>3</td><td>4 × 2 TB = <b>6 TB</b></td><td>1 disco</td></tr>
<tr><td><b>RAID&nbsp;6</b></td><td>4</td><td>4 × 2 TB = <b>4 TB</b></td><td>2 discos</td></tr>
<tr><td><b>RAID&nbsp;10</b></td><td>4</td><td>4 × 2 TB = <b>4 TB</b></td><td>1 por par espelhado</td></tr></table>
<table class='t tb'><tr><th>Nível</th><th>Técnica</th><th>Ponto forte</th><th>Ponto fraco</th></tr>
<tr><td><b>RAID&nbsp;0</b></td><td>striping</td><td>velocidade</td><td>uma falha perde tudo</td></tr>
<tr><td><b>RAID&nbsp;1</b></td><td>espelho</td><td>simples e seguro</td><td>desperdiça 50%</td></tr>
<tr><td><b>RAID&nbsp;5</b></td><td>striping + paridade</td><td>bom espaço e proteção</td><td>escrita mais lenta</td></tr>
<tr><td><b>RAID&nbsp;6</b></td><td>striping + dupla paridade</td><td>mais segurança</td><td>mais lento, menos espaço</td></tr>
<tr><td><b>RAID&nbsp;10</b></td><td>espelho + striping</td><td>velocidade e segurança</td><td>custo alto (50%)</td></tr></table>
<p><b>Fórmulas de espaço útil</b> (n discos iguais): <b>RAID 0 = n</b>; <b>RAID 1 = n ÷ 2</b>; <b>RAID 5 = n − 1</b>; <b>RAID 6 = n − 2</b>; <b>RAID 10 = n ÷ 2</b> (em discos).</p>
<div class="exemplo"><b>Exemplo resolvido:</b> um servidor tem 4 discos de 4 TB. Espaço útil: RAID 0 = 16 TB; RAID 5 = 3 × 4 = <b>12 TB</b>; RAID 6 = 2 × 4 = <b>8 TB</b>; RAID 10 = 8 TB. <i>Qual escolher?</i> Só velocidade, dados descartáveis: RAID 0. Mais espaço aguentando 1 falha: RAID 5. Discos grandes e mais segurança: RAID 6. Velocidade e segurança juntas: RAID 10.</div>
<h4>Vocabulário que aparece em prova</h4>
<table class='t tb'><tr><th>Termo</th><th>Significado</th></tr>
<tr><td><b>Disco físico × volume lógico</b></td><td>disco físico é a peça; volume lógico é o "disco virtual" que o RAID entrega ao sistema</td></tr>
<tr><td><b>Controladora</b></td><td>quem organiza o RAID: pode ser uma placa (<b>hardware</b>, mais rápido) ou o sistema operacional (<b>software</b>, mais barato)</td></tr>
<tr><td><b>Modo degradado</b></td><td>o RAID funciona com um disco a menos, sem a mesma proteção</td></tr>
<tr><td><b>Rebuild (reconstrução)</b></td><td>refazer os dados do disco trocado a partir dos que sobraram</td></tr>
<tr><td><b>Hot spare</b></td><td>disco reserva, ligado e à espera, que assume sozinho quando um disco falha</td></tr>
<tr><td><b>Hot swap</b></td><td>trocar o disco defeituoso com o servidor ligado</td></tr>
<tr><td><b>Paridade</b></td><td>dado de conferência calculado (XOR) que permite refazer um pedaço perdido</td></tr></table>
<div class='macete'><b>Macete do RAID:</b> <b>0 = zero proteção</b> (só velocidade). <b>1 = um espelho</b> (cópia em dois discos; usa 50%). <b>5 = paridade distribuída</b> (mín. 3; tolera 1; espaço n − 1). <b>6 = dupla paridade</b> (mín. 4; tolera 2; espaço n − 2). <b>10 = espelhos + faixas</b> (mín. 4; usa 50%). <b>Qualquer RAID protege de falha de disco, não de apagar por engano, vírus ou incêndio: RAID não é backup.</b></div>
</div>"""

OLD_MACETE = ("<div class='macete'><b>Macete:</b> <b>Incremental = Imediato</b> (só desde o último, qualquer um): rápido de fazer, <b>lento de restaurar</b> (corrente). "
              "<b>Diferencial = Desde o completo</b> (D de Domingo): cresce, <b>restaura rápido</b> (completo + 1). <b>RAID não é backup</b>: ele protege de falha de disco, "
              "não de apagar por engano, vírus ou incêndio. <b>RAID 0 = zero proteção</b>; <b>RAID 1 = um espelho</b>.</div>")

QS = [
 ("A sigla RAID, em informática, corresponde a:", ["Random Access of Internal Disks.", "Redundant Array of Independent Disks.", "Remote Archive of Information and Data.", "Rapid Access Integrated Drive.", "Reliable Array of Internal Drives."], 1,
  "RAID = <b>Redundant Array of Independent Disks</b>, ou seja, conjunto redundante de discos independentes: vários discos trabalhando como um só volume.", "RAID = Redundant Array of Independent Disks."),
 ("Sobre o RAID 0, é correto afirmar que:", ["espelha os dados em dois discos.", "divide os dados entre os discos (striping), aumenta o desempenho e não oferece tolerância a falhas.", "usa paridade distribuída e tolera a falha de um disco.", "tolera a falha de dois discos simultâneos.", "exige, no mínimo, quatro discos."], 1,
  "O RAID 0 faz <b>striping</b>: cada disco guarda parte dos dados. Ganha velocidade e espaço, mas <b>não tem redundância</b>: se um disco falhar, todos os dados se perdem.", "RAID 0 = zero proteção."),
 ("Dois discos de 4 TB configurados em RAID 1 oferecem capacidade útil de:", ["2 TB.", "4 TB.", "6 TB.", "8 TB.", "12 TB."], 1,
  "No RAID 1, os dois discos guardam o <b>mesmo conteúdo</b>. O espaço útil é o de um disco: <b>4 TB</b> (50% do total de 8 TB).", "RAID 1: espaço útil = n ÷ 2."),
 ("Quatro discos de 2 TB configurados em RAID 5 oferecem capacidade útil de:", ["2 TB.", "4 TB.", "6 TB.", "8 TB.", "10 TB."], 2,
  "No RAID 5, a capacidade útil é a de (n − 1) discos, porque o equivalente a um disco é ocupado pela paridade. Com 4 discos de 2 TB: 3 × 2 = <b>6 TB</b>.", "RAID 5: espaço útil = n − 1."),
 ("O RAID 5 exige, no mínimo, quantos discos e tolera a falha de quantos discos?", ["2 discos e 1.", "3 discos e 1.", "3 discos e 2.", "4 discos e 2.", "4 discos e 1."], 1,
  "RAID 5 = divisão com <b>paridade distribuída</b>: mínimo de <b>3 discos</b>, tolera a falha de <b>1 disco</b>. O RAID 6 exige 4 discos e tolera 2.", "RAID 5: 3 discos, tolera 1."),
 ("O RAID 6 se diferencia do RAID 5 principalmente por:", ["usar espelhamento em vez de paridade.", "não dividir os dados entre os discos.", "usar dupla paridade e tolerar a falha de até dois discos simultâneos.", "exigir apenas dois discos.", "oferecer mais velocidade de gravação."], 2,
  "O RAID 6 grava <b>duas paridades</b> (P e Q), tolera <b>dois discos</b> falhando ao mesmo tempo, exige no mínimo 4 discos e tem escrita mais lenta que o RAID 5.", "RAID 6: dupla paridade, tolera 2."),
 ("O RAID 10 (ou RAID 1+0) combina:", ["paridade simples e paridade dupla.", "espelhamento e divisão dos dados em faixas, exigindo no mínimo quatro discos.", "divisão dos dados em faixas, sem nenhuma cópia.", "backup incremental e diferencial.", "dois volumes RAID 5 em espelho, com no mínimo dois discos."], 1,
  "RAID 10 forma <b>pares espelhados</b> (RAID 1) e <b>divide os dados</b> entre os pares (RAID 0). Exige 4 discos, aproveita 50% do espaço e tolera a perda de um disco por par.", "RAID 10: espelho + faixas, mín. 4."),
 ("Uma situação que NÃO é resolvida por um RAID 1 é:", ["a queima de um dos dois discos.", "a exclusão acidental de um arquivo por um usuário.", "a troca de um disco defeituoso sem parar o servidor.", "a falha de um setor em um dos discos.", "a continuidade do serviço após a perda de um disco."], 1,
  "O RAID 1 copia tudo para os dois discos, inclusive a <b>exclusão</b>. Ele protege contra falha de disco, não contra erro humano, malware ou ransomware. Para isso, é preciso <b>backup</b>.", "RAID protege do disco; backup protege dos dados."),
 ("No RAID 5, a paridade tem a função de:", ["acelerar a leitura dos dados.", "criptografar os dados gravados.", "permitir recalcular os dados do disco que falhar.", "substituir o backup externo.", "impedir a exclusão acidental de arquivos."], 2,
  "A paridade é um dado de conferência, calculado por XOR, que permite <b>reconstruir</b> o conteúdo do disco que falhar a partir dos discos restantes.", "Paridade = dado de conferência para refazer o que se perdeu."),
 ("Em um RAID 10 de quatro discos, o sistema continua funcionando e sem perda de dados quando falham:", ["os dois discos do mesmo espelho.", "um disco de cada espelho.", "três discos quaisquer.", "os quatro discos.", "nenhum disco, pois não há redundância."], 1,
  "No RAID 10 cada par é um espelho. Se falhar <b>um disco de cada par</b>, ainda existe uma cópia de todos os dados. Se os <b>dois discos do mesmo par</b> falharem, os dados daquele par se perdem.", "RAID 10: tolera 1 disco por espelho."),
]

def main():
    h = HTML.read_text(encoding="utf-8")
    a = h.index("const DATA = ") + len("const DATA = ")
    data, end = json.JSONDecoder().raw_decode(h[a:])
    t = next(t for s in data["subjects"] for t in s.get("topics", []) if t["id"] == "ti_seg")
    te = t["teoria"]
    s = te.index("<h4>RAID:") if '<div class="raid-sec">' not in te else te.index('<div class="raid-sec">')
    e = te.index("<h3>10.")
    new = raid_html() + OLD_MACETE
    t["teoria"] = te[:s] + new + te[e:]
    have = {q["q"] for q in data["questions"]}
    add = 0
    for (q, ops, c, exp, dica) in QS:
        if q in have:
            old = next(x for x in data["questions"] if x["q"] == q)
            old.update({"ops": ops, "c": c, "exp": exp + f" Resposta: <b>{'ABCDE'[c]}</b>.", "dica": dica})
            continue
        data["questions"].append({"t": "ti_seg", "q": q, "ops": ops, "c": c, "exp": exp + f" Resposta: <b>{'ABCDE'[c]}</b>.", "dica": dica,
                                  "ps": ["Resolver a questão.", [exp, f"Resposta: <b>{'ABCDE'[c]}</b>."], dica]})
        add += 1
    HTML.write_text(h[:a] + json.dumps(data, ensure_ascii=False) + h[a + end:], encoding="utf-8")
    print("seção RAID reescrita;", add, "questões novas")

main()
