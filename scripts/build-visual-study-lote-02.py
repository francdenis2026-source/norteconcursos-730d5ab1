"""Original visual study sheets. Requires Pillow; Inkscape outlines handwriting."""
from pathlib import Path
from xml.sax.saxutils import escape
from PIL import ImageFont
import json
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'public/media/visuais/editorial'
MARK=(ROOT/'public/media/brand/norte-mark.svg').read_text().split('>',1)[1].split('</svg>')[0]
# 4 concepts and 4 retrieval prompts per topic. No question is represented as official.
TOPICS=[
('dadm','dadm_atos','extincao-atos','Extinção dos atos administrativos','O motivo da retirada é a chave da classificação.',
[('Cassação','O beneficiário deixa de cumprir requisitos para manter o ato. Ex.: licença retirada por descumprimento de condições previstas na norma.'),
('Anulação','O ato tem vício de legalidade. Pode ser anulado pela Administração ou pelo Judiciário, quando provocado.'),
('Revogação','Ato válido deixa de ser conveniente ou oportuno; retirada pela Administração, respeitados os direitos adquiridos.'),
('Caducidade','Norma posterior torna incompatível a manutenção do ato. Ex.: nova norma proíbe atividade antes autorizada.')],
[('Beneficiário violou uma condição da licença.','Cassação.'),('O ato nasceu ilegal.','Anulação, respeitados os limites legais.'),('O ato válido tornou-se inconveniente.','Revogação.'),('Lei posterior impede a atividade antes permitida.','Caducidade.')],
'Convalidação não extingue: sana vício corrigível, sem lesão ao interesse público ou prejuízo a terceiros.','Lei 9.784/1999, arts. 53–55; Manual do Gestor Público, TCE-RO.'),
('port','port_reg','crase-casos-prova','Crase: decisões de prova','Identifique a preposição a e o artigo ou demonstrativo antes de marcar o acento.',
[('Obrigatória','Obedeço à norma: obedecer a + a norma. À tarde e às 15 horas são construções com crase.'),
('Proibida','Fui a pé; comecei a estudar. Não se usa crase antes de pé nem antes de verbo.'),
('Nomes de lugar','Vou à Bahia (volto da Bahia); vou a Brasília (volto de Brasília). O artigo varia com o topônimo e o contexto.'),
('Facultativa','Entreguei a carta a/à minha irmã. Antes de possessivo feminino singular, o artigo pode ser opcional.')],
[('Voltei ___ cidade ontem.','À cidade: a + a.'),('O servidor foi ___ pé.','A pé: sem crase.'),('Viajei ___ Brasília.','A Brasília, sem artigo no uso usual.'),('A aula começará ___ 15 horas.','Às 15 horas.')],
'Não presuma o artigo de um topônimo desconhecido. A questão da imagem contém “à pé”, certamente inadequado; o topônimo exige análise própria.','Norma-padrão: regência e emprego do artigo.'),
('port','port_sem','substantivacao','Substantivação no contexto','Uma palavra de outra classe pode assumir valor de substantivo.',
[('Adjetivo → substantivo','O justo deve prevalecer. Justo, originalmente adjetivo, designa uma ideia e funciona como substantivo.'),
('Verbo → substantivo','O estudar exige disciplina. O infinitivo estudar funciona como nome de atividade.'),
('Compare a função','O candidato correto respondeu. Correto caracteriza candidato; em “O correto prevaleceu”, é substantivado.'),
('Teste do contexto','Artigo ou outro determinante pode sinalizar substantivação, mas confirme se a palavra ocupa a posição de um nome.')],
[('O certo e o errado são discutidos. Classes no contexto?','Substantivos: adjetivos substantivados.'),('Uma resposta certa ajuda. Classe de certa?','Adjetivo.'),('O saber transforma. Qual a função de saber?','Substantivo por conversão.'),('Todo artigo antes de adjetivo prova substantivação?','Não: analise a estrutura e o uso.')],
'Na classificação morfológica, observe o uso na frase, não apenas a classe de origem. Substantivação é também chamada derivação imprópria.','Norma-padrão: classes de palavras e conversão.'),
('port','port_coloc','mesoclise','Colocação pronominal','A posição do pronome átono depende do tempo verbal e dos fatores de atração.',
[('Próclise: antes','Não me dirá o resultado. A negação atrai o pronome, inclusive com verbo no futuro.'),
('Mesóclise: no meio','Dir-me-á o resultado. Futuro do presente sem fator de atração; use o radical próprio de dizer: dir-.'),
('Futuro do pretérito','Far-lhe-ia uma proposta. Sem fator de atração, a mesóclise é a construção tradicional no futuro do pretérito.'),
('Ênclise: depois','Entregou-me a pasta. Na norma tradicional, a ênclise não ocorre com os futuros simples: evite “dirá-me”.')],
[('___ me dirá? Com negação.','Não me dirá: próclise.'),('Dizer no futuro, início de frase, pronome me.','Dir-me-á.'),('Fazer no futuro do pretérito, pronome lhe.','Far-lhe-ia.'),('Dirá-me está adequado à norma tradicional?','Não. Dir-me-á, se não houver atração.')],
'Na norma-padrão tradicional, evite iniciar período com pronome átono. Em outros contextos, a próclise pode ser admitida; não trate toda mesóclise como obrigatória.','Norma-padrão: colocação de pronomes átonos.'),
('penal','penal_crime','imputabilidade','Imputabilidade penal','A capacidade de entender o ilícito ou de agir conforme esse entendimento é avaliada no momento do fato.',
[('Art. 26, caput','Critério biopsicológico: causa mental prevista em lei + incapacidade total ao tempo do fato. Isenção de pena; medida de segurança quando cabível.'),
('Art. 26, parágrafo único','Capacidade não integral por condição prevista em lei: redução de 1/3 a 2/3. O art. 98 permite substituição da pena se necessário tratamento curativo especial.'),
('Art. 27','Menor de 18 anos: critério biológico. Inimputabilidade penal, com sujeição à legislação especial, observada a idade na data do fato.'),
('Momento do fato','Diagnóstico isolado não basta para o art. 26; é necessário verificar sua repercussão sobre entendimento ou autodeterminação.')],
[('Incapacidade total nas condições do art. 26?','Isenção de pena; medida de segurança quando cabível.'),('Capacidade reduzida?','Art. 26, parágrafo único: 1/3 a 2/3.'),('Menor de 18 anos na data do fato?','Inimputável penalmente; legislação especial.'),('Diagnóstico de doença mental basta?','Não. É necessário o requisito psicológico no momento do fato.')],
'Não confunda incapacidade total com parcial. Crianças e adolescentes têm respostas distintas no ECA; completar 18 anos após o fato não altera a idade considerada.','Código Penal, arts. 26, 27, 97 e 98; ECA, art. 104.'),
('dadm','dadm_org','desconcentracao-descentralizacao','Desconcentração e descentralização','Pergunte se a atividade permanece na mesma pessoa jurídica.',
[('Desconcentração','Distribuição interna de competências entre órgãos da mesma pessoa jurídica. Ex.: município organiza secretarias.'),
('Descentralização','A execução envolve pessoa jurídica distinta. Ex.: serviço atribuído a uma autarquia por lei.'),
('Vínculo','Na desconcentração, há relações internas, em regra hierárquicas. Na descentralização não há hierarquia entre ente instituidor e entidade; há controle nos limites legais.'),
('Delegação de serviço','A descentralização também pode ocorrer por delegação a particulares, como concessão, sem criar uma nova pessoa jurídica.')],
[('Estado distribui tarefas a suas secretarias.','Desconcentração.'),('Município institui autarquia para um serviço.','Descentralização.'),('Autarquia organiza diretorias internas.','Desconcentração dentro da entidade.'),('Serviço delegado a concessionária existente.','Descentralização, sem criar uma nova pessoa.')],
'Órgão não tem personalidade jurídica própria. Entidade tem. Descentralizar não significa necessariamente criar entidade.','Manual de Estruturas Organizacionais, Governo Federal; Lei 9.784/1999, art. 1º, § 2º.'),
]
COLORS=['#215e7b','#8d3b49','#226b56','#855c1b']
PALE=['#e5f2f8','#f9e8e8','#e6f3e9','#f8eed5']
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans'
HAND='/usr/share/fonts/truetype/artifacts/caveat/Caveat_'
def wrap(s,size,width,bold=False,hand=False):
    path=(HAND+('700Bold' if bold else '400Regular') if hand else FONT+('-Bold' if bold else ''))+'.ttf'
    ft=ImageFont.truetype(path,size); lines=[]; cur=''
    for word in s.split():
        cand=(cur+' '+word).strip()
        if cur and ft.getlength(cand)>width: lines.append(cur); cur=word
        else: cur=cand
    if cur: lines.append(cur)
    return lines
def render(area,title,lead,rows,qa,tip,source,mode,slug):
    W=960; p=[]; glyphs={}; ink='#172d41'
    def box(x,y,w,h,fill,stroke='none',r=15):p.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}" stroke-width="2"/>')
    def path(d,c=ink,w=3):p.append(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>')
    def tx(s,x,y,size=26,c=ink,b=False,hand=False):
        if hand:
            f=TTFont(HAND+('700Bold' if b else '400Regular')+'.ttf')
            gs=f.getGlyphSet(); cmap=f.getBestCmap(); scale=size/f['head'].unitsPerEm
            p.append(f'<g fill="{c}" aria-label="{escape(s)}">')
            for char in s:
                name=cmap.get(ord(char),'space'); g=gs[name]; gid=('b' if b else 'r')+str(f.getGlyphID(name))
                if gid not in glyphs:
                    pen=SVGPathPen(gs); g.draw(pen); glyphs[gid]=pen.getCommands()
                if glyphs[gid]:
                    p.append(f'<use href="#{gid}" xlink:href="#{gid}" transform="translate({x:.2f} {y}) scale({scale:.6f} {-scale:.6f})"/>')
                x+=g.width*scale
            p.append('</g>')
            return
        p.append(f'<text x="{x}" y="{y}" font-family="{"Caveat" if hand else "DejaVu Sans"}" font-size="{size}" font-weight="{700 if b else 400}" fill="{c}">{escape(s)}</text>')
    def block(s,x,y,size,width,c=ink,b=False,hand=False):
        for line in wrap(s,size,width-20 if hand else width,b,hand):tx(line,x,y,size,c,b,hand);y+=round(size*1.3)
        return y
    def icon(i,x,y,c):
        # Original small line diagrams: document, branching, comparison, alert.
        ds=['M4 1H23L31 9V33H4Z M23 1V9H31 M10 16H25 M10 23H25','M16 4V13 M5 13H27 M5 13V26 M27 13V26 M16 13V26 M1 26H9V33H1Z M12 26H20V33H12Z M23 26H31V33H23Z','M3 8H29 M23 2L29 8 23 14 M29 25H3 M9 19L3 25 9 31','M16 2L31 31H1Z M16 12V20 M16 25V26']
        p.append(f'<g transform="translate({x} {y})"><path d="{ds[i%4]}" stroke="{c}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>')
    label={'caderno':'CADERNO MANUSCRITO','resumo':'RESUMO VISUAL ILUSTRADO','mapa':'MAPA MENTAL','ficha':'FICHA DE MEMORIZAÇÃO'}[mode]
    subject={'port':'LÍNGUA PORTUGUESA','dadm':'DIREITO ADMINISTRATIVO','penal':'DIREITO PENAL'}[area]
    hand=mode=='caderno'
    box(0,0,960,100,'#14212a',r=0);p.append(f'<g transform="translate(38 19) scale(.97)">{MARK}</g>')
    tx('NORTE CONCURSOS',116,44,25,'#f6e8c8',True);tx(subject+'  /  '+label,116,72,17,'#d9e4e9')
    y=block(title,48,158,54 if hand else 40,864,ink,True,hand)+10
    y=block(lead,48,y,32 if hand else 25,864,'#425568',False,hand)+20
    if hand:
        # ruled paper, actual handwritten glyphs, ink marks and marginal illustrations
        h=0
        for i,(a,b) in enumerate(rows):
            n=len(wrap(b,35,725,False,True))
            path(f'M76 {y-22}V{y+53+n*46}', '#e6aeb2',2)
            box(106,y-29,min(750,max(220,round(ImageFont.truetype(HAND+"700Bold.ttf",42).getlength(a))+23)),48,'#fbe8a2',r=7)
            tx(a,117,y+5,42,COLORS[i],True,True)
            icon(i,39,y-16,COLORS[i])
            yy=y+54
            for line in wrap(b,35,725,False,True):
                path(f'M96 {yy+8}H916','#d9e2e7',1.5);tx(line,112,yy,35,'#244d79',False,True);yy+=46
            path(f'M112 {yy-27}q42 8 95 0',COLORS[i],2.5);y=yy+31
    elif mode=='mapa':
        bw=405; lx=42; rx=513
        def nh(a,b):return 91+len(wrap(a,27,bw-76,True))*35+len(wrap(b,23,bw-42))*30
        heights=[nh(a,b) for a,b in rows]; top=max(heights[:2]); bot=max(heights[2:])
        center=y+top+57; lower=center+115
        for i,(a,b) in enumerate(rows):
            x=lx if i%2==0 else rx; yy=y if i<2 else lower
            # branches from central concept to each semantic node
            target=yy+top if i<2 else yy
            cx=x+bw/2; sy=center+35
            path(f'M480 {sy} C{480} {target} {cx} {sy} {cx} {target}',COLORS[i],5)
            box(x,yy,bw,top if i<2 else bot,PALE[i],COLORS[i],20);icon(i,x+19,yy+20,COLORS[i])
            aend=block(a,x+64,yy+38,27,bw-76,COLORS[i],True)
            block(b,x+20,aend+16,23,bw-42)
        box(260,center,440,70,'#14212a',r=35)
        central={'extincao-atos':'POR QUE RETIRAR?', 'crase-casos-prova':'A + A?', 'substantivacao':'VALOR DE NOME', 'mesoclise':'PRONOME ÁTONO', 'imputabilidade':'CAPACIDADE NO FATO', 'desconcentracao-descentralizacao':'MESMA PESSOA JURÍDICA?'}[slug]
        ft=ImageFont.truetype(FONT+'-Bold.ttf',24);tx(central,round(480-ft.getlength(central)/2),center+43,24,'#fff',True);y=lower+bot+26
    elif mode=='resumo':
        for i,(a,b) in enumerate(rows):
            h=80+len(wrap(b,26,758))*34
            box(42,y,876,h,PALE[i],r=18);box(42,y,8,h,COLORS[i],r=4);icon(i,65,y+22,COLORS[i])
            tx(a,115,y+38,29,COLORS[i],True);block(b,115,y+81,26,758);y+=h+15
    else:
        for i,(a,b) in enumerate(qa):
            h=83+len(wrap(a,27,785,True))*35+len(wrap(b,26,785))*34
            box(42,y,876,h,'#fff','#d8e1e5',18);tx('Q'+str(i+1),65,y+34,20,COLORS[i],True)
            yy=block(a,124,y+36,27,770,ink,True);path(f'M124 {yy+4}H890','#d8e1e5',1.5);block(b,124,yy+38,26,770,COLORS[i]);y+=h+11
    h=67+len(wrap(tip,25,826))*33
    box(42,y,876,h,'#fff0d2','#d8b968',14);tx('ATENÇÃO À PEGADINHA',62,y+32,20,'#80551c',True);block(tip,62,y+68,25,826);y+=h+25
    y=block(source,47,y+15,18,866,'#536777')+15
    path(f'M42 {y}H918','#c9d3d8',2);p.append(f'<g transform="translate(42 {y+14}) scale(.66)">{MARK}</g>');tx('Norte Concursos',100,y+32,20,ink,True);tx("Desenvolvido por Franc D'nis · Feijó, Acre",100,y+55,17,'#536777');H=y+80
    name=f'nc-{mode}-{area}-{slug}.svg'; dest=OUT/name
    dest.write_text(f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img"><title>{escape(title)} – {label}</title><rect width="{W}" height="{H}" fill="#fcfaf4"/>'+''.join(p)+'<defs>'+''.join(f'<path id="{k}" d="{v}"/>' for k,v in glyphs.items())+'</defs></svg>\n')
    return name
if __name__=='__main__':
    for area,topic,slug,title,lead,rows,qa,tip,source in TOPICS:
        for mode,kind,desc in [('caderno','caderno','Anotações de estudo'),('mapa','esquema','Mapa de relações'),('resumo','resumo','Quadro de conceitos'),('ficha','ficha','Revisão ativa')]:
            name=render(area,title,lead,rows,qa,tip,source,mode,slug)
            card=dict(id=name[:-4],kind=kind,title=title+' — '+desc,area=area,topic=topic,image='/media/visuais/editorial/'+name,alt=title+': '+desc,caption=tip)
            print('  '+json.dumps(card,ensure_ascii=False,separators=(',',':'))+',')
