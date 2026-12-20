"""Peças extras de Concordância nominal (Estudo Visual), geradas com Claude; texto selecionável."""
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
    def __init__(self, kind, title, sub):
        self.p = []
        self.title = title
        self.rect(0,0,W,12,INK,0)
        self.text(kind.upper()+'  /  PORTUGUÊS',48,61,22,GOLD,True)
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

# Mnemônico: três regras curtas, cada uma com um truque de memória.
s=Sheet('Mnemônico','Quem concorda e quem não muda','Três truques para decidir em segundos, sem decorar lista longa.')
s.box(48,s.y,864,170,'01  Sós, quites, obrigadas, anexas','Frase-chave: “Sós e quites, elas disseram obrigadas e seguiram anexas.” Essas quatro palavras funcionam como adjetivos e concordam com o nome. Em anexo, como locução, não varia.','#eaf5ef',24); s.y+=184
s.box(48,s.y,864,206,'02  Teste do MUITO e do POUCO','Troque a palavra por “muito” ou por “um pouco”. Se cabe “muito/um pouco”, é advérbio e não varia: estudou bastante, ela está meio nervosa. Se cabem “muitos/muitas” ou “metade”, concorda: bastantes provas, meia hora.','#ffffff',24); s.y+=220
s.box(48,s.y,864,134,'03  MENOS nunca muda','Menos provas, menos dúvidas, menos horas. A forma “menas” não existe na norma-padrão.','#fff6e5',24); s.y+=148
s.note('Ordem de uso','Leia a frase, aplique o teste do muito e confira se a palavra acompanha um nome. Se acompanha, concorda com ele.')
s.done('nc-mnemonico-concordancia-nominal')

# Flashcard: seis lacunas na frente, resposta comentada no verso.
def card(back):
    s=Sheet('Flashcard','Complete e confira' if back else 'Complete a frase','Escolha a forma correta em cada frase.' if not back else 'Resposta e motivo de cada item.')
    items=[
    ('1. As candidatas ficaram ___ cansadas.  (meio / meia)','meio: advérbio, equivale a “um pouco”. Não varia.'),
    ('2. Esperei ___ hora na fila.  (meio / meia)','meia: numeral que significa metade e concorda com hora.'),
    ('3. Os alunos treinaram ___.  (bastante / bastantes)','bastante: advérbio, equivale a “muito”. Não varia.'),
    ('4. Resolvi ___ questões ontem.  (bastante / bastantes)','bastantes: equivale a “muitas” e concorda com questões.'),
    ('5. As cópias seguem ___ ao edital.  (anexo / anexas)','anexas: adjetivo que concorda com cópias.'),
    ('6. É ___ a entrada de armas.  (proibido / proibida)','proibida: com o artigo “a”, o termo concorda com entrada.'),
    ]
    for q,a in items:
        t=a if back else q
        h=70+len(s.lines(t,808,24))*33
        s.box(48,s.y,864,h,('Resposta ' if back else 'Frase ')+q[0],t if back else q[3:],'#eaf5ef' if back else '#ffffff'); s.y+=h+10
    s.note('Vire o cartão' if not back else 'Regra-mãe','Antes de responder, pergunte: a palavra modifica um verbo ou acompanha um nome?' if not back else 'Palavra que acompanha nome concorda com ele; advérbio que modifica verbo ou adjetivo não varia.')
    s.done('nc-flashcard-concordancia-nominal-verso' if back else 'nc-flashcard-concordancia-nominal')
card(False); card(True)
