"""Original vector teaching sheets for Estudo Visual; typography stays selectable."""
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
        h=y+80
        svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{h}" viewBox="0 0 {W} {h}" role="img"><title>{escape(self.title)}</title><rect width="{W}" height="{h}" fill="{PAPER}"/>{"".join(self.p)}</svg>\n'
        (OUT/f'{id}.svg').write_text(svg, encoding='utf-8')

# Notebook: margin, ruled paper and individually highlighted rules.
s=Sheet('Caderno manuscrito','Concordância nominal','Entenda as regras gerais e os casos especiais antes de resolver questões.')
rows=[
('01  Núcleo do grupo nominal','Artigo, adjetivo, pronome adjetivo e numeral variável concordam com o substantivo em gênero e número. Ex.: as duas novas peritas.'),
('02  Adjetivo depois de dois nomes','Pode concordar com o conjunto ou com o mais próximo, quando é adjunto adnominal. Ex.: relatório e ficha revisados / revisada. No conjunto de gêneros diferentes, use o masculino plural.'),
('03  Adjetivo antes de dois nomes','Em geral, concorda com o mais próximo: antigas fichas e relatórios. Com nomes próprios ou parentesco, se qualificar ambos, admite o plural: queridas mãe e irmã; queridos pai e mãe.'),
('04  O sentido importa','Em “comprei caderno e caneta azul”, azul pode qualificar só a caneta. Nomes semelhantes ou opostos também admitem proximidade, conforme o sentido. Já em “a ficha e o relatório estão prontos”, o predicativo concorda com o sujeito composto.'),
('05  Um nome, dois tipos distintos','As polícias civil e militar / a polícia civil e a militar. No segundo caso, o substantivo está subentendido após o segundo artigo.'),
('06  Expressões com ser','Com sentido genérico: É necessário cautela. Com determinante: É necessária muita cautela. É proibido entrada de visitantes / É proibida a entrada de visitantes.'),
]
for heading,body in rows:
    n=len(s.lines(body,806,24)); h=72+n*33
    y=s.y
    s.rect(48,y,864,h,'#fffdf8',5,LIGHT)
    s.path(f'M65 {y+12}V{y+h-12}','#d8b26c',3)
    s.text(heading,82,y+36,27,TEAL,True)
    for i in range(n): s.path(f'M82 {y+76+i*33}H890','#e8e6df',1)
    s.para(body,82,y+70,806,24)
    s.y+=h+10
s.note('Atenção à função sintática','A regra do adjetivo próximo não vale indistintamente para todo predicativo. Identifique o termo que a palavra qualifica.')
s.done('nc-caderno-concordancia-nominal')

# Visual summary: paired examples distinguish the same word as an adverb or variable form.
s=Sheet('Resumo visual ilustrado','A palavra muda ou não?','O contexto define a classe gramatical. Compare os pares e observe o termo destacado.')
s.rect(48,s.y,424,48,TEAL,8); s.rect(488,s.y,424,48,INK,8)
s.text('VARIÁVEL  ·  concorda',66,s.y+32,24,'#ffffff',True)
s.text('INVARIÁVEL  ·  advérbio',506,s.y+32,24,'#ffffff',True)
s.y+=60
for a,b,c,d in [
('Meia hora','Numeral: metade de uma hora.','Meio cansadas','Advérbio: um pouco cansadas.'),
('Bastantes provas','Pronome indefinido: muitas provas.','Estudaram bastante','Advérbio: estudaram muito.'),
('As peças são caras','Adjetivo: concorda com peças.','As peças custam caro','Advérbio: modifica custam.'),
('As candidatas ficaram sós','Adjetivo: ficaram sozinhas.','Só as candidatas chegaram','Advérbio: apenas as candidatas.'),
]:
    h=158
    s.box(48,s.y,424,h,a,b,'#eaf5ef',23)
    s.box(488,s.y,424,h,c,d,'#ffffff',23)
    s.y+=h+12
s.box(48,s.y,864,134,'Também concordam','As servidoras estão quites. As certidões seguem anexas. “Obrigadas!”, dizem as candidatas. A locução em anexo não varia.',size=24); s.y+=148
s.note('MENOS nunca varia','Menos dúvidas, menos documentos. Não use “menas”.')
s.done('nc-resumo-concordancia-nominal')

# Mind map: central spine with alternating branches and clear reading direction.
s=Sheet('Mapa mental','Concordância nominal','Siga os ramos conforme a posição do adjetivo e a função da palavra.')
s.rect(250,s.y,460,76,INK,14); s.text('SUBSTANTIVO  /  NÚCLEO',276,s.y+47,29,'#ffffff',True)
top=s.y+76; s.y=top+32
pairs=[
(('Um substantivo','As novas fichas: feminino e plural.'),('Dois nomes + adjetivo','Depois: todos ou o mais próximo, se adjunto.')),
(('Adjetivo + dois nomes','Antes: em geral, concorda com o mais próximo.'),('Um nome + dois tipos','Os setores público e privado / o setor público e o privado.')),
(('Expressões com ser','É proibido entrada (genérica) / É proibida a entrada.'),('Palavras especiais','Meia hora / meio cansada; sós / só; menos.')),
]
s.path(f'M480 {top}V{s.y+2*180+80}',GOLD,4)
for (a,b),(c,d) in pairs:
    y=s.y; s.path(f'M480 {y+80}H456 M480 {y+80}H504',GOLD,4)
    s.rect(474,y+74,12,12,GOLD,6)
    s.box(48,y,408,164,a,b,'#ffffff',23)
    s.box(504,y,408,164,c,d,'#ffffff',23)
    s.y+=180
s.note('Ordem de análise','Localize o substantivo → verifique a função do adjetivo → confira gênero e número → leia o sentido da frase.')
s.done('nc-mapa-concordancia-nominal')

# Revision sheet: short checks and a unique-answer original exam-style item.
s=Sheet('Ficha de memorização','Concordância em 1 minuto','Tente lembrar a regra antes de ler cada exemplo.')
for heading,body in [
('01  Meio ou meia?','Meio preocupadas = um pouco; meia jornada = metade.'),
('02  Bastante ou bastantes?','Treinaram bastante; resolveram bastantes questões.'),
('03  Anexo, quite, obrigado, só','As fotos seguem anexas; estamos quites; elas disseram “obrigadas”; ficaram sós. “Só” = apenas não varia.'),
('04  Proibido ou proibida?','É proibido entrada (genérica); é proibida a entrada (determinada).'),
('05  Menos','Sempre menos: menos falhas, nunca menas.'),
]:
    h=70+len(s.lines(body,808,24))*33
    s.box(48,s.y,864,h,heading,body); s.y+=h+10
s.box(48,s.y,864,214,'Teste de revisão','Qual forma completa a frase segundo a norma-padrão?\n“Foi ___ a entrada de visitantes.”\nA) proibido    B) proibida    C) proibidos    D) proibidas','#eaf5ef',24)
s.y+=230
s.note('Gabarito: B','O sujeito “a entrada de visitantes” tem núcleo entrada, feminino singular. Logo, foi proibida.')
s.done('nc-ficha-concordancia-nominal')
