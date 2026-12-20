"""Build original, selectable-vector teaching sheets; no generated-image lettering."""
from pathlib import Path
from xml.sax.saxutils import escape
import re
from PIL import ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public/media/visuais/editorial'
OUT.mkdir(parents=True, exist_ok=True)
FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans'
MARK = (ROOT / 'public/media/brand/norte-mark.svg').read_text().split('>',1)[1].split('</svg>')[0]
W, X = 840, 42
DATA = {}
def add(id,kind,area,title,intro,rows,tip=''):
    DATA[id]=(kind,area,title,intro,rows,tip)
# A retained numerical example, with different study modes.
dre=[('Receita bruta','R$ 1.000'),('− Deduções de vendas','R$ 100'),('= Receita líquida','R$ 900'),('− Custo das mercadorias vendidas','R$ 400'),('= Lucro bruto','R$ 500'),('− Despesas operacionais','R$ 150'),('− Resultado financeiro negativo','R$ 50'),('− Imposto sobre o lucro','R$ 60'),('= Lucro líquido','R$ 240')]
for id in ('escada-colorida','escada-escura','escada-imprimir'):
    add(id,'RESUMO VISUAL','CONTABILIDADE','Da venda ao lucro','Acompanhe os resultados da padaria, em reais, nesta DRE simplificada.',dre,'Deduções reduzem a receita; custos e despesas reduzem o resultado. Valores meramente ilustrativos.')
add('escada-exercicio','FLASHCARD · FRENTE','CONTABILIDADE','Monte a escada sozinho','Calcule os resultados da DRE simplificada antes de virar o cartão.',[(a,'________' if a.startswith('=') else b) for a,b in dre],'Qual é o lucro líquido? Confira no verso.')
add('escada-exercicio-verso','FLASHCARD · VERSO','CONTABILIDADE','Confira a resolução','Subtraia cada grupo na ordem, sem confundir receita com lucro.',dre,'1.000 − 100 − 400 − 150 − 50 − 60 = 240.')
add('formulas-resultado','DICA','CONTABILIDADE','Cinco fórmulas do resultado','Escreva os valores na ordem da DRE, observando os ajustes do enunciado.', [('Receita líquida','Receita bruta − deduções'),('Lucro bruto','Receita líquida − CMV/CPV/CSP'),('Resultado operacional','Lucro bruto ± receitas/despesas operacionais'),('Antes dos tributos','Resultado operacional ± demais resultados, conforme a questão'),('Lucro líquido','Resultado antes dos tributos − tributos e participações aplicáveis')], 'Não some novamente um item que já integra o resultado informado.')
crase=[('Obrigatória','Fui à delegacia. Quem vai, vai a; a delegacia admite artigo.'),('Proibida','Começou a estudar. Antes de verbo não há artigo feminino.'),('Facultativa','Entreguei a pasta a/à minha colega. Antes de possessivo feminino singular, o artigo pode ser omitido.')]
add('crase-3-casos','RESUMO VISUAL','PORTUGUÊS','Crase em três casos','A crase marca a fusão de a + a(s) ou a + aquele(s), aquela(s), aquilo.',crase,'Pergunte: o termo anterior exige a? O termo seguinte admite artigo ou começa com aquele/aquela/aquilo?')
add('crase-macetes','DICA','PORTUGUÊS','Dois testes de crase','Use os testes como apoio à análise da regência.',[('Troque pelo masculino','Fui à escola → Fui ao colégio. Se surge ao, há forte indicação de à.'),('Volto da / volto de','Vou à Bahia → volto da Bahia. Vou a Brasília → volto de Brasília (sem artigo).'),('Confira o contexto','Vou à Brasília dos monumentos: a especificação pode determinar o nome.')],'O teste não substitui a regência.')
q=[('1','Cheguei ___ escola.'),('2','Comecei ___ estudar.'),('3','Entreguei a carta ___ minha amiga.'),('4','Referi-me ___quela norma.'),('5','Saí ___ noite.'),('6','Voltei ___ pé.')]
a=[('1 · à','Chegar a + a escola.'),('2 · a','Antes de verbo, sem artigo.'),('3 · a ou à','Possessivo feminino singular: artigo facultativo.'),('4 · àquela','Referir-se a + aquela.'),('5 · à','Locução adverbial feminina: à noite.'),('6 · a','Expressão masculina: a pé.')]
add('crase-treino','FLASHCARD · FRENTE','PORTUGUÊS','Treine a crase','Complete com a, à ou a/à conforme o contexto.',q,'Responda sem consultar e vire o cartão.')
add('crase-treino-verso','FLASHCARD · VERSO','PORTUGUÊS','Gabarito comentado','Compare a resposta com a regra aplicada.',a,'Errar a alternativa é uma oportunidade de revisar a regência.')
neg=[('p ∧ q','¬p ∨ ¬q'),('p ∨ q','¬p ∧ ¬q'),('p → q','p ∧ ¬q'),('p ⊕ q','p ↔ q'),('p ↔ q','p ⊕ q'),('Todo A é B','Algum A não é B'),('Nenhum A é B','Algum A é B'),('Algum A é B','Nenhum A é B')]
add('logica-negacoes','COMPARATIVO','RACIOCÍNIO LÓGICO','Negação de proposições','Compare a expressão original à esquerda e sua negação à direita.',neg,'Negar não é simplesmente trocar cada palavra pelo seu contrário.')
connect=[('E · ∧','V somente quando ambos são V.'),('OU · ∨','F somente quando ambos são F.'),('OU exclusivo · ⊕','V quando os valores são diferentes.'),('SE… ENTÃO · →','F somente quando p é V e q é F.'),('SE E SOMENTE SE · ↔','V quando os valores são iguais.')]
add('logica-tabela-verdade','MNEMÔNICO','RACIOCÍNIO LÓGICO','Quando é verdadeiro?','Guarde a exceção de cada conectivo antes de montar a tabela.',connect,'Condicional: só V → F resulta em F.')
q=[('1','Estudo e reviso.'),('2','Estudo ou reviso (ou inclusivo).'),('3','Se estudo, então aprendo.'),('4','Todo aluno estuda.'),('5','Nenhum aluno falta.'),('6','Estudo se e somente se reviso.')]
a=[('1','Não estudo ou não reviso.'),('2','Não estudo e não reviso.'),('3','Estudo e não aprendo.'),('4','Algum aluno não estuda.'),('5','Algum aluno falta.'),('6','Ou estudo ou reviso, mas não ambos.')]
add('logica-treino','FLASHCARD · FRENTE','RACIOCÍNIO LÓGICO','Negue cada proposição','Escreva a negação lógica exata. Depois confira o verso.',q)
add('logica-treino-verso','FLASHCARD · VERSO','RACIOCÍNIO LÓGICO','Respostas e regras','Aplique De Morgan, a negação da condicional e dos quantificadores.',a,'A negação precisa inverter o valor lógico em todos os casos.')
add('nc-caderno-logica-essencial','CADERNO MANUSCRITO','RACIOCÍNIO LÓGICO','Macetes essenciais','Anotações de revisão: da regra ao exemplo, sem decorar palavras soltas.',[('De Morgan','Negue as duas partes e troque E por OU, ou OU por E. ¬(p ∧ q) = ¬p ∨ ¬q.'),('Condicional','p → q equivale a ¬p ∨ q. Negação: p ∧ ¬q.'),('OU exclusivo','V quando apenas uma proposição é V. Negação: valores iguais.'),('Quantificadores','Negação de Todo A é B: Algum A não é B. Negação de Nenhum A é B: Algum A é B.')],'Treino: negue “Se chove, então levo guarda-chuva”. Resposta: chove e não levo guarda-chuva.')
add('nc-resumo-tabela-verdade','TABELA-VERDADE','RACIOCÍNIO LÓGICO','Os cinco conectivos','Leia as quatro combinações possíveis de p e q.',[('p  q','∧     ∨     ⊕     →     ↔'),('V  V','V     V     F     V     V'),('V  F','F     V     V     F     F'),('F  V','F     V     V     V     F'),('F  F','F     F     F     V     V')],'O OU inclusivo admite ambos V. O OU exclusivo não.')
add('nc-mapa-conectivos','MAPA MENTAL','RACIOCÍNIO LÓGICO','Conectivos lógicos','Núcleo: p e q. Cada ramo mostra a condição decisiva.',connect,'Comece pelo significado do conectivo; depois calcule o valor lógico.')
add('nc-ficha-condicional','FICHA DE MEMORIZAÇÃO','RACIOCÍNIO LÓGICO','Condicional: p → q','O antecedente é p; o consequente é q.',[('Única falsidade','V → F = F'),('Negação','p ∧ ¬q'),('Equivalência','¬p ∨ q'),('Contrapositiva','¬q → ¬p'),('Exemplo','Se treino, então melhoro. Negação: treino e não melhoro.')],'A recíproca q → p não é equivalente em geral.')
add('nc-caderno-crase','CADERNO MANUSCRITO','PORTUGUÊS','Crase: regras e exemplos','Primeiro descubra se existem dois elementos a.',[('Formação','Preposição a + artigo a = à. Preposição a + aquele = àquele.')]+crase+[('Locuções femininas','À noite, às pressas, à medida que. Observe as expressões consagradas.')],'Não marque crase apenas porque a palavra seguinte é feminina.')
add('nc-resumo-crase','RESUMO VISUAL','PORTUGUÊS','Quando usar a crase?','Três situações, três exemplos comentados.',crase,'Compare: ao colégio / à escola.')
add('nc-mapa-crase','MAPA MENTAL','PORTUGUÊS','Mapa da crase','Núcleo: a preposição encontra o artigo ou demonstrativo.',[('Regência','O termo anterior exige a?'),('Artigo','O nome feminino admite a(s)?'),('Demonstrativo','Aquele, aquela, aquilo precedidos de a: àquele, àquela, àquilo.'),('Teste','Troque pelo masculino: à escola → ao colégio.'),('Casos especiais','Locuções femininas; possessivo feminino singular facultativo.')],'Analise a frase inteira.')
add('nc-ficha-crase','FICHA DE MEMORIZAÇÃO','PORTUGUÊS','Cinco regras da crase','Recupere cada regra de memória.',[('1','Regência + artigo feminino pode gerar à.'),('2','Antes de verbo: a estudar.'),('3','Locução feminina: à noite.'),('4','Possessivo feminino singular: a/à minha mãe.'),('5','A + aquela = àquela.')],'Dica: o acento grave indica a crase; não é a crase em si.')
add('nc-caderno-balanco','CADERNO MANUSCRITO','CONTABILIDADE','Balanço patrimonial','Uma fotografia do patrimônio em determinada data.',[('Ativo','Recursos econômicos controlados: caixa, estoque, equipamentos.'),('Passivo','Obrigações presentes: fornecedores, empréstimos.'),('Patrimônio líquido','Interesse residual nos ativos após deduzir passivos.'),('Equação','Ativo = Passivo + Patrimônio Líquido.'),('Exemplo','Ativo 100.000; passivo 60.000; PL 40.000.')],'Circulante e não circulante: observe ciclo operacional e critérios de prazo.')
add('nc-linha-chico-mendes','LINHA DO TEMPO','REALIDADE DO ACRE','Chico Mendes e as RESEX','A luta dos seringueiros conecta a preservação à subsistência das comunidades.',[('1988','Chico Mendes é assassinado; sua atuação ganha ampla repercussão.'),('1990','Criação da Reserva Extrativista Chico Mendes, no Acre.'),('Conceito','Reserva extrativista: uso sustentável dos recursos naturais pelas populações tradicionais.')],'A ideia central é conciliar conservação e modos de vida tradicionais.')
add('nc-caderno-atalhos-windows','CADERNO MANUSCRITO','INFORMÁTICA','Atalhos do Windows','Associe a combinação de teclas à ação correspondente.',[('Win + E','Abre o Explorador de Arquivos.'),('Win + L','Bloqueia o computador.'),('Win + D','Mostra ou oculta a área de trabalho.'),('Alt + Tab','Alterna entre janelas abertas.'),('Ctrl + Shift + Esc','Abre o Gerenciador de Tarefas.'),('Win + Shift + S','Abre a ferramenta de captura de tela.')],'Bloquear a sessão não é desligar o computador.')
add('nc-ficha-media-mediana-moda','FICHA DE MEMORIZAÇÃO','ESTATÍSTICA','Média, mediana e moda','Exemplo: 2, 3, 3, 7, 10 (dados já ordenados).',[('Média','(2 + 3 + 3 + 7 + 10) ÷ 5 = 5'),('Mediana','Valor central da sequência ordenada: 3.'),('Moda','Valor mais frequente: 3 (duas ocorrências).')],'Se houver quantidade par de dados, faça a média dos dois centrais para encontrar a mediana.')
add('nc-mapa-tres-idades','MAPA MENTAL','ARQUIVOLOGIA','As três idades documentais','Núcleo: ciclo de vida do documento.',[('Corrente','Uso frequente, vinculado à atividade que o produziu.'),('Intermediária','Uso menos frequente; aguarda destinação.'),('Permanente','Guarda definitiva por valor secundário.')],'A destinação depende da avaliação e tabela de temporalidade; nem todo documento é permanente.')
add('nc-mnemonico-malware','MNEMÔNICO','SEGURANÇA DA INFORMAÇÃO','Cinco tipos de malware','Diferencie pelo modo de agir.',[('Vírus','Infecta um arquivo ou programa hospedeiro.'),('Worm','Propaga-se autonomamente.'),('Trojan','Disfarça-se de programa legítimo.'),('Ransomware','Bloqueia ou cifra dados para exigir resgate.'),('Spyware','Coleta informações sem autorização.')],'Worm se propaga sozinho; vírus depende de hospedeiro.')
add('nc-mapa-analise-vinculos','MAPA MENTAL','ANÁLISE DE DADOS','Análise de vínculos','Núcleo: entidade; ramos representam relações registradas.',[('Pessoa','Identificação e relacionamentos.'),('Telefone','Contato documentado.'),('Endereço','Local associado à entidade.'),('Veículo','Registro de associação.'),('Conta','Relação financeira documentada.')],'Uma ligação é indício de associação, não prova de culpa. Confirme a fonte e o contexto.')
add('nc-mnemonico-podc','MNEMÔNICO','ADMINISTRAÇÃO','PODC: funções da gestão','O ciclo se repete conforme a organização aprende.',[('P · Planejar','Definir objetivos e caminhos.'),('O · Organizar','Distribuir recursos, tarefas e responsabilidades.'),('D · Dirigir','Orientar, liderar e motivar.'),('C · Controlar','Comparar o realizado com o planejado e corrigir desvios.')],'Exemplo: definir meta, distribuir tarefas, orientar equipe e acompanhar indicadores.')

# Source: Constituição Federal (texto compilado), arts. 5, 37 e 144; CPP art. 10.
add('nc-mnemonico-remedios','MNEMÔNICO','DIREITO CONSTITUCIONAL','Remédios constitucionais','Escolha o instrumento pelo direito protegido.',[('HC · Habeas corpus','Liberdade de locomoção ameaçada ou violada por ilegalidade ou abuso.'),('HD · Habeas data','Conhecer ou corrigir informações pessoais em registros públicos ou governamentais.'),('MS · Mandado de segurança','Direito líquido e certo, não protegido por HC ou HD, diante de ilegalidade ou abuso de poder.'),('MI · Mandado de injunção','Falta de norma que inviabiliza exercício de direitos e prerrogativas constitucionais.'),('AP · Ação popular','Cidadão busca invalidar ato lesivo aos bens protegidos pela Constituição.')],'Fonte: CF, art. 5º, LXVIII a LXXIII. Confira o texto compilado do Planalto.')
add('nc-mnemonico-limpe','MNEMÔNICO','DIREITO ADMINISTRATIVO','LIMPE: princípios expressos','Cinco princípios do caput do art. 37 da Constituição.',[('L · Legalidade','Atuação administrativa conforme o ordenamento jurídico.'),('I · Impessoalidade','Atuação sem favoritismo ou perseguição pessoal.'),('M · Moralidade','Conduta administrativa ética e proba.'),('P · Publicidade','Transparência, observadas as hipóteses legais de sigilo.'),('E · Eficiência','Busca de qualidade e resultados adequados.')],'Fonte: CF, art. 37, caput. LIMPE reúne os princípios expressos, não todos os princípios administrativos.')
add('nc-linha-prazos-inquerito','LINHA DO TEMPO','PROCESSO PENAL','Prazos do inquérito policial','Regra geral do CPP: a situação do investigado define o prazo.',[('10 dias · Preso','Prisão em flagrante ou preventiva; na preventiva, a contagem começa na execução da ordem.'),('30 dias · Solto','Com ou sem fiança.'),('Atenção','Há regimes especiais e hipóteses de prorrogação; leia o contexto do enunciado.')],'Fonte: CPP, art. 10, texto compilado do Planalto. Não generalize a regra para leis especiais.')
add('nc-mapa-policia-civil','MAPA MENTAL','LEGISLAÇÃO INSTITUCIONAL','Polícia Civil: função','Núcleo: atribuições constitucionais da Polícia Civil.',[('Direção','Delegados de polícia de carreira.'),('Polícia judiciária','Exerce funções de polícia judiciária, ressalvada a competência da União.'),('Apuração','Apura infrações penais, exceto as militares.')],'Fonte: Constituição Federal, art. 144, § 4º, texto compilado do Planalto.')

def lines(s,size,width,bold=False):
    f=ImageFont.truetype(FONT+('-Bold.ttf' if bold else '.ttf'),size)
    out=[]; cur=''
    for word in s.split():
        if cur and f.getlength(cur+' '+word)>width: out.append(cur); cur=word
        else: cur=(cur+' '+word).strip()
    if cur: out.append(cur)
    return out

def render(id,data):
    kind,area,title,intro,rows,tip=data
    dark=id=='escada-escura'; mono=id=='escada-imprimir'
    bg,ink,muted,card,border=('#14212a','#f3eee2','#b5c1c8','#1d303b','#40515d') if dark else ('#faf8f3','#14212a','#52616a','#ffffff','#d9dcd7')
    if mono: bg,ink,muted,card,border='#ffffff','#111111','#444444','#ffffff','#bcbcbc'
    accent='#e4c480' if dark else '#805b25' if not mono else '#333333'
    color='#1b7169' if not dark and not mono else accent
    p=[]
    def rect(x,y,w,h,fill,stroke='none',r=10): p.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}"/>')
    def txt(s,x,y,size=26,fill=ink,b=False):
        p.append(f'<text x="{x}" y="{y}" font-family="DejaVu Sans,sans-serif" font-size="{size}" font-weight="{700 if b else 400}" fill="{fill}">{escape(s)}</text>')
    def para(s,x,y,size,width,fill=ink,b=False):
        for l in lines(s,size,width,b):
            txt(l,x,y,size,fill,b);y+=int(size*1.35)
        return y
    rect(X,42,50,5,accent,r=2);txt(kind,X,82,19,accent,True);txt(area,X,112,19,muted,True)
    y=para(title,X,163,40,W-2*X,ink,True)+5
    y=para(intro,X,y,25,W-2*X,muted)+12
    
    table=kind in ('COMPARATIVO','TABELA-VERDADE') or id.startswith('escada')
    for i,(head,body) in enumerate(rows):
        if id=='nc-resumo-tabela-verdade':
            h=54
            rect(X,y,W-2*X,h,card if i%2==0 else bg,border,5)
            for j,value in enumerate(head.split()+body.split()):
                txt(value,X+38+j*103,y+35,26,ink if j<2 else color,True)
        elif table:
            lh=lines(head,24,330,True); lb=lines(body,24,345,False); h= max(len(lh),len(lb))*32+24
            rect(X,y,W-2*X,h,card if i%2==0 else bg,border,5)
            para(head,X+16,y+31,24,330,ink,True)
            para(body,X+380,y+31,24,345,color,True)
        elif kind=='MAPA MENTAL' or kind=='LINHA DO TEMPO':
            h=74+len(lines(body,25,650))*34
            p.append(f'<circle cx="64" cy="{y+32}" r="9" fill="{accent}"/><path d="M64 {y+32}H94" stroke="{accent}" stroke-width="2"/>')
            rect(94,y,W-136,h,card,border)
            para(head,114,y+33,27,610,color,True);para(body,114,y+70,25,610)
            if i<len(rows)-1: p.append(f'<path d="M64 {y+42}V{y+h+38}" stroke="{accent}" stroke-width="2"/>')
        else:
            # Editorial notebook uses ruled rows; flashcards and mnemonics retain dedicated labels.
            h=68+len(lines(body,25,W-2*X-36))*34
            rect(X,y,W-2*X,h,card,border,12 if kind!='CADERNO MANUSCRITO' else 3)
            rect(X,y+12,4,h-24,accent,r=2)
            para(head,X+18,y+34,27,W-2*X-36,color,True);para(body,X+18,y+66,25,W-2*X-36)
        y+=h+10
    if tip:
        h=64+len(lines(tip,24,W-2*X-34))*33
        rect(X,y+10,W-2*X,h,card,accent,9)
        txt('PARA LEMBRAR',X+17,y+41,18,accent,True)
        para(tip,X+17,y+73,24,W-2*X-34)
        y+=h+28
    y+=12;p.append(f'<path d="M{X} {y}H{W-X}" stroke="{border}" stroke-width="2"/>')
    p.append(f'<g transform="translate({X} {y+17}) scale(.57)">{MARK}</g>')
    txt('Norte Concursos',X+49,y+32,20,ink,True)
    txt("Desenvolvido por Franc D'nis · Feijó, Acre",X+49,y+55,17,muted)
    H=y+77
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img"><title>{escape(title)}</title><rect width="{W}" height="{H}" fill="{bg}"/>{"".join(p)}</svg>\n'
    (OUT/f'{id}.svg').write_text(svg,encoding='utf8')
for id,data in DATA.items(): render(id,data)
source=ROOT/'src/data/visualCards.ts'
s=source.read_text()
for id in DATA:
    if id.endswith('-verso'): continue
    pattern=r'(^[^\n]*?["\']?id["\']?\s*:\s*"'+re.escape(id)+r'"[^\n]*$)'
    def update(m):
        row=re.sub(r'("image"|image)\s*:\s*(?:`[^\x60]*`|"[^"]*")',r'\1: "/media/visuais/editorial/'+id+'.svg"',m.group(0))
        if id+'-verso' in DATA: row=re.sub(r'("back"|back)\s*:\s*(?:`[^\x60]*`|"[^"]*")',r'\1: "/media/visuais/editorial/'+id+'-verso.svg"',row)
        return row
    s=re.sub(pattern,update,s,flags=re.M)
# Remove legacy prefix if no longer referenced.
if '${R}' not in s: s=s.replace('const R = "/media/resumos/";\n','')
source.write_text(s)
print(f'Generated {len(DATA)} signed sheets.')
