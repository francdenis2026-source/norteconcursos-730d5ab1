"""Peças de Art. 5º da CF e Administração Pública (Estudo Visual), geradas com Claude; texto selecionável."""
from pathlib import Path
from xml.sax.saxutils import escape
from PIL import ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public/media/visuais/editorial'
MARK = (ROOT / 'public/media/brand/norte-mark.svg').read_text().split('>', 1)[1].split('</svg>')[0]
W = 960
PAPER, INK, MUTED, TEAL, GOLD, LIGHT = '#faf8f3', '#14212a', '#52616a', '#12645c', '#805b25', '#e8e1d4'
FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans'

class Sheet:
    def __init__(self, kind, title, sub, area='PORTUGUÊS'):
        self.p = []
        self.title = title
        self.rect(0,0,W,12,INK,0)
        self.text(kind.upper()+'  /  '+area,48,61,22,GOLD,True)
        self.text(title,48,116,44,INK,True)
        self.y = self.para(sub,48,155,864,25,MUTED)+18
    def rect(self,x,y,w,h,color,r=12,stroke='none'):
        self.p.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{color}" stroke="{stroke}"/>')
    def path(self,d,color=GOLD,width=2):
        self.p.append(f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{width}" stroke-linecap="round"/>')
    def text(self,s,x,y,size=26,color=INK,bold=False):
        font = ImageFont.truetype(FONT+('-Bold.ttf' if bold else '.ttf'),size)
        assert x + font.getlength(s) <= W-22, (s,x,size)
        self.p.append(f'<text x="{x}" y="{y}" font-family="DejaVu Sans,sans-serif" font-size="{size}" font-weight="{700 if bold else 400}" fill="{color}">{escape(s)}</text>')
    def lines(self,s,width,size,bold=False):
        f=ImageFont.truetype(FONT+('-Bold.ttf' if bold else '.ttf'),size)
        res=[]
        for part in s.split('\n'):
            line=''
            for word in part.split():
                test=(line+' '+word).strip()
                if line and f.getlength(test)>width:
                    res.append(line); line=word
                else: line=test
            if line: res.append(line)
        assert all(f.getlength(a)<=width for a in res)
        return res
    def para(self,s,x,y,width,size=25,color=INK,bold=False):
        for line in self.lines(s,width,size,bold):
            self.text(line,x,y,size,color,bold); y+=round(size*1.36)
        return y
    def box(self,x,y,w,h,heading,body,color='#ffffff',size=24):
        self.rect(x,y,w,h,color,12,LIGHT)
        self.rect(x,y,5,h,TEAL,2)
        end=self.para(heading,x+20,y+34,w-40,26,TEAL,True)
        end=self.para(body,x+20,end+4,w-40,size)
        assert end-size*.6 <= y+h, (heading,end,y+h)
    def note(self,heading,body):
        y=self.y; n=len(self.lines(body,808,24)); h=64+n*33
        self.rect(48,y,864,h,'#f1e8d6',10)
        self.text(heading,68,y+32,22,GOLD,True)
        self.para(body,68,y+65,808,24)
        self.y+=h+16
    def done(self,id):
        y=self.y+8
        self.path(f'M48 {y}H912',LIGHT)
        self.p.append(f'<g transform="translate(48 {y+15}) scale(.66)">{MARK}</g>')
        self.text('Norte Concursos',104,y+35,23,INK,True)
        self.text("Desenvolvido por Franc D’nis · Feijó, Acre",104,y+59,19,MUTED)
        self.rect(652,y+24,260,34,INK,17)
        self.text('Gerado com Claude',672,y+47,19,'#ffffff',True)
        h=y+80
        svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{h}" viewBox="0 0 {W} {h}" role="img"><title>{escape(self.title)}</title><rect width="{W}" height="{h}" fill="{PAPER}"/>{"".join(self.p)}</svg>\n'
        (OUT/f'{id}.svg').write_text(svg, encoding='utf-8')


GREEN, RED, NIGHT, DAY = '#12845c', '#b3412f', '#1d2b36', '#fdf1cf'

def house(s,x,y,k=1.0,lit=False,open_door=False):
    w=120*k
    s.p.append(f'<path d="M{x} {y+50*k}L{x+w/2} {y}L{x+w} {y+50*k}Z" fill="#805b25"/>')
    s.p.append(f'<rect x="{x+10*k}" y="{y+50*k}" width="{w-20*k}" height="{60*k}" fill="#e8e1d4" stroke="#14212a" stroke-width="2"/>')
    s.p.append(f'<rect x="{x+w/2-12*k}" y="{y+68*k}" width="{24*k}" height="{42*k}" rx="2" fill="{"#fdf1cf" if open_door else "#14212a"}"/>')
    s.p.append(f'<rect x="{x+22*k}" y="{y+64*k}" width="{22*k}" height="{20*k}" fill="{"#f2c14e" if lit else "#9fb3bd"}"/>')

def sun(s,cx,cy,r=22):
    s.p.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#f2b92f"/>')
    for i in range(8):
        import math
        a=i*math.pi/4
        s.path(f'M{cx+(r+6)*math.cos(a):.1f} {cy+(r+6)*math.sin(a):.1f}L{cx+(r+14)*math.cos(a):.1f} {cy+(r+14)*math.sin(a):.1f}','#f2b92f',3)

def moon(s,cx,cy,r=22):
    s.p.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#f3eee2"/><circle cx="{cx+10}" cy="{cy-6}" r="{r-2}" fill="{NIGHT}"/>')

def person(s,x,y,color='#14212a',badge=None,paper=False):
    s.p.append(f'<circle cx="{x}" cy="{y}" r="11" fill="{color}"/>')
    s.path(f'M{x} {y+11}V{y+52}M{x} {y+22}L{x-16} {y+40}M{x} {y+22}L{x+16} {y+40}M{x} {y+52}L{x-12} {y+80}M{x} {y+52}L{x+12} {y+80}',color,4)
    if paper: s.p.append(f'<rect x="{x+12}" y="{y+22}" width="20" height="26" fill="#fff" stroke="{color}" stroke-width="2"/>')

def mark(s,x,y,ok):
    c=GREEN if ok else RED
    s.p.append(f'<circle cx="{x}" cy="{y}" r="17" fill="{c}"/>')
    s.path(f'M{x-8} {y}L{x-2} {y+7}L{x+9} {y-8}' if ok else f'M{x-7} {y-7}L{x+7} {y+7}M{x+7} {y-7}L{x-7} {y+7}','#ffffff',4)

# 1) História visual: a casa de dia e de noite
s=Sheet('História visual','A casa, o relógio e o mandado','Quatro cenas para lembrar quando se pode entrar (CF, art. 5º, XI).','DIREITO CONSTITUCIONAL')
scenes=[
 (True,'Flagrante, desastre ou socorro',False,False,True,'Pode entrar, de dia ou de noite.'),
 (True,'Mandado de busca, à noite',True,False,False,'Não pode: ordem judicial só vale de dia.'),
 (False,'Mandado de busca, de dia',True,False,True,'Pode entrar com a ordem judicial.'),
 (None,'Consentimento do morador',False,True,True,'Pode entrar a qualquer hora.'),
]
y0=s.y
for i,(night,title,paper,openh,ok,cap) in enumerate(scenes):
    x=48+(i%2)*440; y=y0+(i//2)*326
    bg=NIGHT if night else DAY
    s.rect(x,y,424,310,bg if night is not None else '#dfeee6',14)
    fg='#f3eee2' if night else INK
    s.text(title,x+18,y+34,19,fg,True)
    if night: moon(s,x+370,y+54)
    elif night is False: sun(s,x+370,y+56)
    else: s.text('24 h',x+345,y+60,26,GREEN,True)
    house(s,x+170,y+78,1.2,lit=bool(night),open_door=openh)
    person(s,x+80,y+100,fg if night else INK,paper=paper)
    if openh: person(s,x+360,y+120,TEAL)
    s.rect(x+10,y+226,404,74,'#faf8f3',10)
    mark(s,x+38,y+263,ok)
    s.para(cap,x+66,y+252,336,19,INK,True)
s.y=y0+2*326-4
s.note('Regra em uma frase','A casa é asilo inviolável. Entra-se sem consentimento só em flagrante, desastre ou socorro (a qualquer hora) ou por ordem judicial (somente de dia).')
s.done('nc-historia-art5-domicilio')

# 2) Resumo visual: os cinco temas do art. 5º com ícones
s=Sheet('Resumo visual ilustrado','Art. 5º: os 5 temas que mais caem','Cinco direitos, cinco regras e a exceção que a banca cobra em cada um.','DIREITO CONSTITUCIONAL')
def ic_house(s,x,y): house(s,x,y,.55)
def ic_phone(s,x,y):
    s.p.append(f'<rect x="{x+6}" y="{y+18}" width="48" height="34" rx="6" fill="#14212a"/><rect x="{x+16}" y="{y+8}" width="28" height="10" rx="4" fill="#805b25"/><circle cx="{x+30}" cy="{y+35}" r="9" fill="#faf8f3"/>')
def ic_mega(s,x,y):
    s.p.append(f'<path d="M{x+6} {y+22}L{x+44} {y+6}V{y+54}L{x+6} {y+38}Z" fill="#805b25"/><rect x="{x+2}" y="{y+22}" width="12" height="16" fill="#14212a"/>')
def ic_group(s,x,y):
    for dx in (14,30,46): s.p.append(f'<circle cx="{x+dx}" cy="{y+22}" r="8" fill="#12645c"/><path d="M{x+dx-10} {y+54}Q{x+dx} {y+30} {x+dx+10} {y+54}Z" fill="#12645c"/>')
def ic_chat(s,x,y):
    s.p.append(f'<rect x="{x+4}" y="{y+8}" width="52" height="34" rx="8" fill="#14212a"/><path d="M{x+16} {y+42}L{x+14} {y+56}L{x+30} {y+42}Z" fill="#14212a"/>')
    s.path(f'M{x+16} {y+20}H{x+44}M{x+16} {y+30}H{x+36}','#faf8f3',3)
cards=[
 (ic_house,'1  Domicílio (inciso XI)','Casa é asilo inviolável. Flagrante, desastre e socorro: a qualquer hora. Ordem judicial: só de dia.'),
 (ic_mega,'2  Reunião (inciso XVI)','Pacífica, sem armas, em local aberto, sem autorização. Exige-se só prévio aviso à autoridade.'),
 (ic_phone,'3  Sigilo das comunicações (inciso XII)','Quebra de sigilo telefônico (interceptação) só por ordem judicial, para investigação criminal ou instrução penal.'),
 (ic_group,'4  Associação (incisos XVII a XXI)','Criar associação não depende de autorização. Suspender: decisão judicial. Dissolver: decisão judicial transitada em julgado.'),
 (ic_chat,'5  Pensamento e resposta (incisos IV e V)','Manifestação livre, anonimato vedado. Direito de resposta proporcional ao agravo, além da indenização.'),
]
for ic,h,b in cards:
    n=len(s.lines(b,724,23)); hh=64+n*31
    s.rect(48,s.y,864,hh,'#ffffff',12,LIGHT); s.rect(48,s.y,5,hh,TEAL,2)
    ic(s,64,s.y+(hh-60)/2)
    s.text(h,150,s.y+36,26,TEAL,True)
    s.para(b,150,s.y+68,740,23)
    s.y+=hh+10
s.note('Dica de prova','Reunião e associação não dependem de autorização. Domicílio e interceptação telefônica têm reserva de ordem judicial.')
s.done('nc-resumo-art5-cinco-temas')

# 3) Mnemônico
s=Sheet('Mnemônico','Art. 5º em uma frase','Uma frase para lembrar quem decide em cada tema.','DIREITO CONSTITUCIONAL')
s.box(48,s.y,864,200,'Frase-chave','Casa só de dia com o juiz, grampo só com o juiz, reunião e associação sem pedir licença, e anônimo não vale.','#eaf5ef',26); s.y+=214
s.box(48,s.y,864,236,'Decodificando','Casa só de dia com o juiz: mandado de busca, art. 5º, XI.\nGrampo só com o juiz: interceptação, XII.\nReunião e associação sem licença: XVI e XVIII.\nAnônimo não vale: IV.','#ffffff',24); s.y+=250
s.box(48,s.y,864,170,'Cuidado','Flagrante, desastre e socorro permitem entrar na casa de dia ou de noite. A CPI pode pedir registros de ligações, mas não interceptar conversas.','#fff6e5',24); s.y+=184
s.done('nc-mnemonico-art5-cinco-temas')

# 4) Flashcards certo ou errado
def vf(back,items,title,area,sid):
    s=Sheet('Flashcard','Certo ou errado? Confira' if back else 'Certo ou errado?','Resposta e motivo de cada item.' if back else 'Julgue cada afirmação antes de virar o cartão.',area)
    for i,(q,ok,why) in enumerate(items,1):
        t=(('Certa. ' if ok else 'Errada. ')+why) if back else q
        h=70+len(s.lines(t,808,24))*33
        s.box(48,s.y,864,h,('Resposta ' if back else 'Item ')+str(i),t,('#eaf5ef' if ok else '#fdeeea') if back else '#ffffff'); s.y+=h+10
    s.done(sid+('-verso' if back else ''))
art5=[
 ('A reunião pacífica em local aberto depende de autorização da autoridade.',False,'Exige-se só prévio aviso, não autorização.'),
 ('O mandado de busca autoriza entrar na casa a qualquer hora.',False,'A ordem judicial só vale durante o dia.'),
 ('Em flagrante delito, a polícia pode entrar na casa de dia ou de noite.',True,'Flagrante, desastre e socorro valem 24 horas.'),
 ('A CPI pode determinar a interceptação de conversas telefônicas.',False,'A interceptação é reservada ao juiz.'),
 ('A dissolução compulsória de associação exige decisão judicial transitada em julgado.',True,'Para suspender basta decisão judicial.'),
 ('A manifestação do pensamento é livre, mas o anonimato é vedado.',True,'Art. 5º, IV.'),
]
adm=[
 ('As autarquias integram a administração direta.',False,'Autarquias são da administração indireta.'),
 ('Os órgãos da administração direta não têm personalidade jurídica própria.',True,'A personalidade é do ente político, como a União ou um Estado.'),
 ('A empresa pública tem capital exclusivamente público.',True,'Pode assumir qualquer forma societária.'),
 ('Na sociedade de economia mista todo o capital é privado.',False,'O capital é misto, e o poder público detém a maioria votante.'),
 ('A autarquia é criada por lei específica.',True,'CF, art. 37, XIX.'),
 ('Descentralização é distribuir competências entre órgãos da mesma pessoa jurídica.',False,'Isso é desconcentração. Descentralização cria ou usa outra pessoa jurídica.'),
]
vf(False,art5,'','DIREITO CONSTITUCIONAL','nc-flashcard-art5-cinco-temas'); vf(True,art5,'','DIREITO CONSTITUCIONAL','nc-flashcard-art5-cinco-temas')
vf(False,adm,'','DIREITO ADMINISTRATIVO','nc-flashcard-administracao-publica'); vf(True,adm,'','DIREITO ADMINISTRATIVO','nc-flashcard-administracao-publica')

# 5) Mapa: administração direta e indireta
s=Sheet('Mapa mental','Administração direta e indireta','Quem executa diretamente e quem recebe competência por lei.','DIREITO ADMINISTRATIVO')
y=s.y
s.rect(48,y,424,64,INK,12); s.text('DIRETA  ·  MEDU',74,y+42,28,'#ffffff',True)
s.rect(488,y,424,64,TEAL,12); s.text('INDIRETA  ·  FASE',514,y+42,28,'#ffffff',True)
y+=80
def item(x,y,letter,label,color):
    s.rect(x,y,424,58,'#ffffff',10,LIGHT)
    s.p.append(f'<circle cx="{x+34}" cy="{y+29}" r="20" fill="{color}"/>')
    s.text(letter,x+26,y+38,26,'#ffffff',True)
    s.text(label,x+68,y+38,25 if len(label)<20 else 19,INK,True)
for i,(l,t) in enumerate([('M','Municípios'),('E','Estados'),('D','Distrito Federal'),('U','União')]): item(48,y+i*68,l,t,INK)
for i,(l,t) in enumerate([('F','Fundações públicas'),('A','Autarquias'),('S','Sociedades de economia mista'),('E','Empresas públicas')]): item(488,y+i*68,l,t,TEAL)
y+=4*68+8
s.path(f'M472 {y+28}H488','#805b25',4)
s.rect(48,y,424,150,'#eaf5ef',12); s.rect(488,y,424,150,'#eaf5ef',12)
s.para('Entes políticos. Atuam por órgãos (ministérios, secretarias), que não têm personalidade jurídica própria.',68,y+36,384,22,INK)
s.para('Entidades com personalidade jurídica própria, criadas ou autorizadas por lei e vinculadas ao ente.',508,y+36,384,22,INK)
s.y=y+166
s.note('Lei específica (CF, art. 37, XIX)','Autarquia é criada por lei específica. Para empresa pública, sociedade de economia mista e fundação, a lei autoriza a instituição.')
s.done('nc-mapa-administracao-publica')
