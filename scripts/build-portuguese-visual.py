"""Original Portuguese study sheets: four distinct study modes per topic."""
from pathlib import Path
from xml.sax.saxutils import escape
from PIL import ImageFont
import json

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'public/media/visuais/editorial'
MARK=(ROOT/'public/media/brand/norte-mark.svg').read_text().split('>',1)[1].split('</svg>')[0]
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans'
W=840; X=40; CW=760
INK='#142832'; MUTED='#475c65'; GOLD='#866025'; TEAL='#17675f'; BG='#f8f5ee'; LINE='#d1dcd6'
# (slug, topic, title, lead, notebook, illustrated reference, mind-map, retrieval, caveat).
TOPICS=[
('objeto-indireto','port_sint','Objeto indireto','Reconheça o complemento que se liga ao verbo por uma preposição exigida pela regência.',
 [('Identifique o verbo','A equipe necessita de recursos. O verbo necessitar exige de; de recursos completa o verbo.'),
 ('Distinga os complementos','Entreguei o relatório à chefia. O relatório é objeto direto; à chefia é objeto indireto.'),
 ('Observe a oração inteira','Duvido de que o documento seja autêntico. A oração inteira exerce função de objeto indireto.'),
 ('Pronome e ênfase','À comissão, apresentei-lhe as propostas. Lhe retoma o complemento indireto, em construção pleonástica.')],
 [('OI: preposição exigida','Confio em você. → em você completa confiar.'),
 ('OD: ligação direta','Li o edital. → o edital completa ler.'),
 ('Adjunto adverbial','Li o edital na biblioteca. → na biblioteca indica lugar.'),
 ('Complemento nominal','Tenho confiança em você. → em você completa o nome confiança.'),
 ('OI oracional','Insisto em que todos participem. → oração objetiva indireta.'),
 ('OI pleonástico','Ao diretor, entreguei-lhe a pasta. → lhe retoma ao diretor.')],
 [('Regência','Verbo → exige preposição → complemento indireto.'),('Contraste','OD completa verbo sem preposição obrigatória; adjunto indica circunstância.'),('Forma','Sintagma nominal, pronome ou oração inteira.'),('Retomada','Lhe/lhes podem retomar OI, especialmente destinatário.')],
 [('Preciso de ajuda. Qual é o OI?','De ajuda: complemento de precisar.'),('Estudei de manhã. OI?','Não. De manhã é adjunto adverbial de tempo.'),('Obedeci às regras. Qual a função?','Às regras é objeto indireto.'),('Tenho necessidade de apoio. OI?','Não. De apoio completa o substantivo necessidade.')],
 'Nem todo termo preposicionado é OI; há adjuntos, complementos nominais e objetos diretos preposicionados. Analise a dependência sintática.'),
('predicados','port_sint','Tipos de predicado','O núcleo, e não apenas a ideia de ação ou estado, determina a classificação.',
 [('Verbal','O candidato resolveu a prova. Núcleo: resolveu. O verbo significativo constitui o núcleo.'),
 ('Nominal','A sala permaneceu silenciosa. Núcleo: silenciosa, predicativo do sujeito; permaneceu é verbo de ligação.'),
 ('Verbo-nominal','Os candidatos saíram confiantes. Dois núcleos: saíram e confiantes.'),
 ('Predicativo do objeto','O avaliador considerou a resposta correta. Considerou e correta são núcleos; correta caracteriza o objeto.')],
 [('Verbal · 1 núcleo','O sino tocou. → tocou (verbo significativo).'),
 ('Nominal · 1 núcleo','A estrada estava vazia. → vazia (predicativo).'),
 ('Verbo-nominal · 2 núcleos','A equipe voltou satisfeita. → voltou + satisfeita.'),
 ('Verbo de ligação depende do contexto','Ficou preocupado (ligação) × ficou em casa (verbo significativo).')],
 [('Verbo significativo','Sem predicativo → predicado verbal.'),('Verbo de ligação','Com predicativo do sujeito → nominal.'),('Dois núcleos','Verbo significativo + predicativo do sujeito ou do objeto → verbo-nominal.')],
 [('A reunião terminou cedo.','Verbal. Cedo é advérbio, não predicativo.'),('A sala parecia vazia.','Nominal: vazia é o núcleo.'),('A turma chegou cansada.','Verbo-nominal: chegou + cansada.'),('Julguei a proposta viável.','Verbo-nominal: viável é predicativo do objeto.')],
 'Um adjetivo dentro do objeto pode ser adjunto adnominal, não predicativo. Compare: comprei um livro antigo × achei o livro antigo (em julgamento).'),
('mau-mal','port_sem','Mau ou mal?','Troque por bom ou bem; confirme a classe da palavra e o sentido no contexto.',
 [('Mau: adjetivo','Um mau hábito atrapalha. Mau caracteriza hábito e flexiona: má, maus, más.'),
 ('Mal: advérbio','O relatório foi mal redigido. Mal modifica redigido; é invariável nesse uso.'),
 ('Mal: substantivo','O mal precisa ser enfrentado. O artigo indica substantivação; plural: males.'),
 ('Mal: conjunção','Mal terminou a aula, começaram os exercícios. Mal equivale a assim que, com valor temporal.')],
 [('Adjetivo','Má conduta ↔ boa conduta.'),('Advérbio','Dormiu mal ↔ dormiu bem.'),('Substantivo','Os males da desinformação. → plural de mal.'),('Conjunção temporal','Mal chegou, abriu o caderno. → assim que chegou.')],
 [('Bom ↔ mau','Caracteriza um nome; pode flexionar.'),('Bem ↔ mal','Modifica verbo, adjetivo ou advérbio.'),('Outros valores de mal','Substantivo (o mal) e conjunção (assim que).')],
 [('Ele fez um ___ negócio.','Mau: bom negócio.'),('Ela respondeu ___.','Mal: respondeu bem.'),('Foi uma ___ escolha.','Má: boa escolha.'),('___ abriu a porta, o telefone tocou.','Mal: assim que abriu.')],
 'O teste dos antônimos resolve os usos adjetival e adverbial, mas não substitui a análise dos usos substantivo e conjuntivo.'),
('oracoes-subordinadas','port_sint','Orações subordinadas','Classifique pela função sintática ou pela relação de sentido com a oração principal.',
 [('Substantivas','Funcionam como termos de valor substantivo. Substitua por isso quando possível: Espero que chova → Espero isso.'),
 ('Adjetivas','Caracterizam um antecedente. Os textos que revisei estão prontos (restritiva); Os textos, que revisei, estão prontos (explicativa).'),
 ('Adverbiais','Expressam circunstâncias. Embora chovesse, saímos (concessão); Se chover, ficaremos (condição).'),
 ('Método','Localize as orações, identifique a dependência e a função; só então nomeie o tipo. A conjunção isolada não basta.')],
 [('SUBSTANTIVAS · subjetiva','É necessário que você estude. → sujeito.'),
 ('Objetiva direta','Desejo que você passe. → objeto direto.'),
 ('Objetiva indireta','Duvido de que ele venha. → objeto indireto.'),
 ('Completiva nominal','Tenho certeza de que virá. → complemento nominal.'),
 ('Predicativa','Meu desejo é que todos passem. → predicativo.'),
 ('Apositiva','Peço isto: que você revise. → aposto.'),
 ('ADJETIVAS · restritiva','Os livros que comprei chegaram. → delimita os livros.'),
 ('Explicativa','Os livros, que comprei, chegaram. → informação acessória.'),
 ('ADVERBIAIS · causal','Saí porque estava tarde. → causa.'),
 ('Consecutiva','Correu tanto que cansou. → consequência.'),
 ('Concessiva','Embora cansado, continuou. → concessão.'),
 ('Condicional','Se estudar, avançará. → condição.'),
 ('Comparativa','Estuda mais do que estudava. → comparação.'),
 ('Conformativa','Fiz como você orientou. → conformidade.'),
 ('Final','Revisou para que aprendesse. → finalidade.'),
 ('Temporal','Quando chegou, começou. → tempo.'),
 ('Proporcional','À medida que lia, aprendia. → proporção.')],
 [('Substantivas · 6','Sujeito, OD, OI, complemento nominal, predicativo, aposto.'),('Adjetivas · 2','Restritiva delimita; explicativa acrescenta informação.'),('Adverbiais · 9','Causa, consequência, concessão, condição, comparação, conformidade, finalidade, tempo, proporção.')],
 [('Convém que você leia.','Substantiva subjetiva: isso convém.'),('Tenho receio de que chova.','Substantiva completiva nominal: completa receio.'),('Os alunos que revisaram acertaram.','Adjetiva restritiva: seleciona um grupo.'),('Embora difícil, a prova foi justa.','Adverbial concessiva reduzida de particípio/adjetival elíptica; forma desenvolvida: embora fosse difícil.'),('Estudou tanto que acertou.','Adverbial consecutiva.')],
 'O pronome relativo retoma antecedente; a conjunção integrante não retoma. A substituição por isso é um auxílio para reconhecer substantivas.'),
('conjuncoes','port_coesao','Conjunções e sentidos','Reconheça o vínculo entre as orações pela relação lógica, não por uma lista decorada.',
 [('Coordenativas','Ligam unidades sintaticamente independentes: revisei, mas errei (oposição).'),
 ('Subordinativas adverbiais','Introduzem oração que exerce função adverbial: se revisar, memorizará (condição).'),
 ('Integrantes','Introduzem orações substantivas: espero que venha; não sei se virá.'),
 ('Palavra polissêmica','Como estudou cedo, descansou (causa); fez como pedi (conformidade); corre como o irmão corre (comparação).')],
 [('Aditiva','e, nem · acrescenta: leu e anotou.'),('Adversativa','mas, porém, contudo · contraste.'),('Alternativa','ou, ora… ora · alternância.'),('Conclusiva','logo, portanto · conclusão.'),('Explicativa','porque, pois · justificativa de uma afirmação ou ordem.'),
 ('Causal','porque, visto que · motivo.'),('Consecutiva','tão/tanto… que · resultado.'),('Concessiva','embora, ainda que · obstáculo que não impede.'),('Condicional','se, caso · hipótese.'),('Conformativa','conforme, segundo · acordo.'),('Comparativa','como, tal qual · comparação.'),('Final','para que, a fim de que · objetivo.'),('Temporal','quando, enquanto · tempo.'),('Proporcional','à medida que · variação correlata.'),('Integrante','que, se · introduz oração substantiva.')],
 [('COORDENAÇÃO','Aditiva, adversativa, alternativa, conclusiva, explicativa.'),('SUBORDINAÇÃO ADVERBIAL','Causal, consecutiva, concessiva, condicional, conformativa, comparativa, final, temporal, proporcional.'),('SUBORDINAÇÃO SUBSTANTIVA','Integrantes que e se: oração com valor de substantivo.')],
 [('Não sei se passou.','Se é conjunção integrante: introduz OD.'),('Se passar, comemorará.','Se é condicional.'),('Estude, pois a prova se aproxima.','Pois explicativo: justifica a ordem.'),('Estudou; foi, pois, aprovado.','Pois conclusivo, intercalado.'),('Embora tenha errado, continuou.','Embora é concessiva.')],
 'Porque, como, se, pois e enquanto podem assumir valores distintos. Observe a estrutura e o sentido do período.'),
('virgula','port_pont','Vírgula sem armadilhas','Pontue de acordo com a estrutura da frase; a pausa da fala não é regra suficiente.',
 [('Não separe termos ligados','O servidor entregou o relatório. Sem vírgula entre sujeito e verbo ou entre verbo e objeto.'),
 ('Isole intercalações','O servidor, segundo a equipe, entregou o relatório. As vírgulas delimitam a expressão intercalada.'),
 ('Vocativo e aposto','Colega, revise o texto. | Feijó, município acreano, integra o estado do Acre.'),
 ('Restritiva × explicativa','Os fiscais que chegaram cedo trabalharam. | Os fiscais, que chegaram cedo, trabalharam. O sentido muda.')],
 [('Sujeito e verbo','Não separar diretamente: O prazo terminou.'),('Verbo e objeto','Não separar diretamente: Li a norma.'),('Nome e complemento','Não separar diretamente: A certeza da vitória.'),('Vocativo','Isolar: Ana, leia.'),('Aposto explicativo','Isolar: O Acre, estado da Região Norte, ...'),('Adjetiva explicativa','Isolar: As salas, que estavam vazias, ...'),('Adjetiva restritiva','Não isolar: As salas que estavam vazias ...'),('Enumeração','Separar itens sem conjunção: água, café, chá.'),('Expressão explicativa','Isolar: Isto é, faça a revisão.'),('Adverbial anteposta','Separar: Quando chegou, começou.'),('Adjunto curto deslocado','Pode variar: Hoje(,) estudo em casa.'),('Mas adversativo','Vírgula antes: Li, mas não entendi.'),('Zeugma','Pode marcar omissão: Eu li o livro; ela, o jornal.'),('Antes de e','Em geral não se usa; pode ocorrer por clareza, sujeitos distintos ou valor adversativo.')],
 [('Sem vírgula','Sujeito ↔ verbo; verbo ↔ objeto; nome ↔ complemento; restritiva.'),('Com vírgula','Vocativo, aposto explicativo, intercalação, enumeração, explicativa, adverbial anteposta, mas.'),('Depende','Adjunto breve, coordenação com e, zeugma e efeitos de sentido.')],
 [('O candidato, respondeu.','Inadequado: separa sujeito do verbo.'),('Candidato, responda.','Correto: vocativo.'),('Ao terminar, entregue a prova.','Correto: adverbial temporal antecipada.'),('A equipe, após revisar, enviou o arquivo.','Correto: oração intercalada delimitada por duas vírgulas.'),('Ele revisou, mas errou.','Correto: oração adversativa.')],
 'A vírgula não separa diretamente termos essenciais ou complementos; inserções legitimamente intercaladas podem ficar entre eles.'),
('regencia-verbal','port_reg','Regência verbal em provas','O sentido do verbo determina a construção; aqui, priorize a tradição normativa usada em concursos.',
 [('Mudança de sentido','Assistir ao debate (ver) × assistir o paciente (prestar assistência). Aspirar ao cargo × aspirar o ar.'),
 ('Preposição + artigo','Obedeceu à regra: obedecer a + a regra. A crase depende de dois elementos.'),
 ('Comparação','Prefiro café a chá. Na construção normativa, não use prefiro mais nem do que.'),
 ('Com e sem pronome','Lembrei o prazo × lembrei-me do prazo. Esqueci a data × esqueci-me da data.')],
 [('Assistir · ver','Assistimos ao debate.'),('Assistir · ajudar','Assistiu o paciente (também se admite assistir ao paciente).'),('Aspirar · desejar','Aspira ao cargo.'),('Aspirar · inalar','Aspirou o ar.'),('Visar · almejar','Visa ao cargo (regência tradicional; há uso direto aceito).'),('Visar · dar visto','Visou o documento.'),('Obedecer','Obedeceu à norma.'),('Desobedecer','Desobedeceu ao regulamento.'),('Preferir','Prefere leitura a vídeo.'),('Simpatizar','Simpatiza com a equipe.'),('Implicar · acarretar','A falha implica atraso (regência tradicional).'),('Implicar · hostilizar','Implica com o colega.'),('Chegar · destino','Chegou à escola (padrão formal).'),('Namorar','Namora alguém (padrão tradicional).'),('Lembrar','Lembrou o horário.'),('Lembrar-se','Lembrou-se do horário.'),('Esquecer','Esqueceu a senha.'),('Esquecer-se','Esqueceu-se da senha.')],
 [('Verbos + a','Assistir (ver), aspirar (desejar), visar (almejar, tradição), obedecer, desobedecer, chegar.'),('Verbos diretos','Assistir (ajudar), aspirar (inalar), visar (dar visto), implicar (acarretar, tradição), namorar.'),('Outras estruturas','Preferir X a Y; simpatizar com; implicar com; lembrar-se/esquecer-se de.')],
 [('Assisti ___ palestra.','À: assistir a + a palestra.'),('Aspiro ___ vaga.','À: aspirar a + a vaga.'),('Prefiro estudar ___ descansar.','A: preferir X a Y.'),('Lembrei-me ___ compromisso.','Do: lembrar-se de + o compromisso.'),('A decisão implica ___ mudança.','Uma: na regência tradicional, implica algo.')],
 'Algumas variantes de regência são admitidas no uso culto contemporâneo. Observe o sentido, a gramática de referência e o comando da banca; não trate variantes aceitas como erro absoluto.'),
]
# Make the concessive example unambiguously an actual finite clause.
t=TOPICS[3]
t[7][3]=('Embora a prova fosse difícil, foi justa.','Adverbial concessiva: a dificuldade não impede a justiça.')

def wrap(s,size,width,bold=False):
    f=ImageFont.truetype(FONT+('-Bold.ttf' if bold else '.ttf'),size)
    res=[]; cur=''
    for word in s.split():
        if cur and f.getlength(cur+' '+word)>width: res.append(cur); cur=word
        else: cur=(cur+' '+word).strip()
        assert f.getlength(word)<=width, (word,width)
    if cur:res.append(cur)
    return res

def render(slug,mode,title,intro,rows,tip):
    p=[]
    def rect(x,y,w,h,fill,stroke='none',r=12):p.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}"/>')
    def text(s,x,y,size=24,color=INK,bold=False):p.append(f'<text x="{x}" y="{y}" font-family="DejaVu Sans,sans-serif" font-size="{size}" font-weight="{700 if bold else 400}" fill="{color}">{escape(s)}</text>')
    def block(s,x,y,size,width,color=INK,bold=False):
        for line in wrap(s,size,width,bold):text(line,x,y,size,color,bold);y+=int(size*1.38)
        return y
    label={'caderno':'CADERNO MANUSCRITO','resumo':'RESUMO VISUAL','mapa':'MAPA MENTAL','ficha':'FICHA DE MEMORIZAÇÃO'}[mode]
    rect(X,35,42,4,GOLD,r=2);text('LÍNGUA PORTUGUESA',X,70,18,TEAL,True);text(label,X,101,18,GOLD,True)
    y=block(title,X,155,39,CW,INK,True)+7
    y=block(intro,X,y,24,CW,MUTED)+13
    if mode=='resumo':
        # Two independent text columns form a legible reference table.
        left=270;right=CW-left-39
        rect(X,y,CW,46,INK,r=8);text('CONCEITO',X+15,y+30,18,'#ffffff',True);text('APLICAÇÃO',X+left+10,y+30,18,'#ffffff',True);y+=52
        for i,(a,b) in enumerate(rows):
            h=max(len(wrap(a,22,left-26,True)),len(wrap(b,22,right)))*31+19
            rect(X,y,CW,h,'#ffffff' if i%2==0 else '#eaf1ed',LINE,5)
            block(a,X+14,y+28,22,left-26,TEAL,True);block(b,X+left+10,y+28,22,right)
            y+=h+4
    elif mode=='mapa':
        # A trunk branches to clearly connected semantic groups.
        rect(X+25,y,CW-50,56,INK,r=15);text('COMO CLASSIFICAR',X+46,y+36,21,'#ffffff',True);y+=74
        start=y-18
        for i,(a,b) in enumerate(rows):
            x=X+64;ww=CW-64
            heads=wrap(a,25,ww-32,True); body=wrap(b,24,ww-32)
            h=36+len(heads)*34+len(body)*33
            p.append(f'<path d="M{X+25} {start} V{y+29} H{x}" fill="none" stroke="#a98a50" stroke-width="3"/>')
            p.append(f'<circle cx="{X+25}" cy="{y+29}" r="5" fill="#a98a50"/>')
            rect(x,y,ww,h,'#ffffff',LINE,12)
            yy=block(a,x+16,y+30,25,ww-32,TEAL,True)
            block(b,x+16,yy+2,24,ww-32);y+=h+12;start=y-h-12+29
    else:
        for i,(a,b) in enumerate(rows):
            x=X+45; ww=CW-45
            h=34+len(wrap(a,25,ww-34,True))*34+len(wrap(b,24,ww-34))*33
            rect(X,y,CW,h,'#ffffff',LINE,10 if mode=='ficha' else 3)
            if mode=='caderno':
                p.append(f'<path d="M{X+33} {y+4}V{y+h-4}" stroke="#c9a76a" stroke-width="2"/>')
            rect(X+8,y+10,25,25,'#e3ede7',r=5);text(str(i+1),X+15,y+29,18,TEAL,True)
            yy=block(a,x+10,y+31,25,ww-34,TEAL,True)
            block(b,x+10,yy+3,24,ww-34)
            y+=h+9
    h=57+len(wrap(tip,23,CW-34))*31
    rect(X,y+8,CW,h,'#f1e6cb','#cfb984',10);text('ATENÇÃO NA PROVA',X+17,y+38,18,GOLD,True);block(tip,X+17,y+68,23,CW-34)
    y+=h+27
    p.append(f'<path d="M{X} {y}H{W-X}" stroke="{LINE}"/>')
    p.append(f'<g transform="translate({X} {y+14}) scale(.56)">{MARK}</g>')
    text('Norte Concursos',X+48,y+29,19,INK,True)
    text("Desenvolvido por Franc D'nis · Feijó, Acre",X+48,y+51,16,MUTED)
    H=y+75
    dest=OUT/f'nc-{mode}-port-{slug}.svg'
    dest.write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img"><title>{escape(title)} — {label}</title><rect width="{W}" height="{H}" fill="{BG}"/>{"".join(p)}</svg>\n',encoding='utf8')
    return dest

cards=[]
for slug,topic,title,lead,notebook,reference,maprows,qa,tip in TOPICS:
    for order,(mode,kind,rows,description) in enumerate([
        ('caderno','caderno',notebook,'Teoria essencial e exemplos explicados'),
        ('resumo','resumo',reference,'Quadro de classificação e aplicação'),
        ('mapa','esquema',maprows,'Relações entre os conceitos'),
        ('ficha','ficha',qa,'Perguntas e respostas para revisão ativa'),
    ],1):
        intro=lead if mode!='ficha' else 'Cubra as respostas, responda em voz alta e confira a explicação.'
        dest=render(slug,mode,title,intro,rows,tip)
        cards.append(dict(id=dest.stem,kind=kind,title=f'{title} — {description}',area='port',topic=topic,image='/media/visuais/editorial/'+dest.name,alt=f'{title}: {description}. '+ '; '.join(a for a,b in rows)+'.',caption=tip,order=order))
# JSON lines intentionally produced separately so concurrent catalog work is never overwritten.
print('\n'.join('  '+json.dumps(c,ensure_ascii=False,separators=(',',':'))+',' for c in cards))
