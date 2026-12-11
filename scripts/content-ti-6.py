#!/usr/bin/env python3
"""TI Segurança da informação: backup expandido (simulador interativo, tabela da marca dia a dia, tipos lado a lado,
espelho x backup, RPO/RTO) + 7 questões. python3 scripts/content-ti-6.py"""
import sys, pathlib, json, re
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar

BLUE, TEAL, AMBER, GREEN, RED = "#2563eb", "#0d9488", "#b45309", "#16a34a", "#dc2626"
def fig(svg, cap, label):
    return f'<figure class="bk-fig" role="img" aria-label="{label}">{svg}<figcaption>{cap}</figcaption></figure>'

def block(y0, title, lv):
    out = [f'<text x="0" y="{y0+12}" font-size="12" font-weight="700" fill="currentColor">{title}</text>']
    for i, (nome, col, n) in enumerate(zip(("Completo", "Incremental", "Diferencial"), (BLUE, TEAL, AMBER), lv)):
        y = y0 + 22 + i * 22
        out.append(f'<text x="0" y="{y+12}" font-size="11" fill="currentColor">{nome}</text><rect x="84" y="{y}" width="{n*50}" height="16" rx="5" fill="{col}"/>')
    return "".join(out)

SVG_BARS = f'''<svg viewBox="0 0 360 290" xmlns="http://www.w3.org/2000/svg" style="color:var(--ink)" font-family="inherit">
{block(4, "Tempo para fazer (maior = demora mais)", (5,1,3))}
{block(100, "Espaço ocupado (maior = ocupa mais)", (5,1,3))}
{block(196, "Restauração (maior = mais rápida)", (5,2,4))}
</svg>'''

def chip(x, y, t, col=BLUE, dashed=False):
    if dashed:
        return f'<rect x="{x}" y="{y}" width="30" height="26" rx="6" fill="none" stroke="{RED}" stroke-width="1.6" stroke-dasharray="4 3"/><text x="{x+15}" y="{y+18}" text-anchor="middle" font-size="13" font-weight="700" fill="{RED}">×</text>'
    return f'<rect x="{x}" y="{y}" width="30" height="26" rx="6" fill="{col}"/><text x="{x+15}" y="{y+18}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff">{t}</text>'

def trio(x, y, items, col=BLUE):
    return "".join(chip(x + 6 + i * 36, y + 6, t, col, t == "×") for i, t in enumerate(items))

SVG_MIRROR = f'''<svg viewBox="0 0 360 262" xmlns="http://www.w3.org/2000/svg" style="color:var(--ink)" font-family="inherit">
<text x="68" y="12" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Origem</text><text x="248" y="12" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Espelho</text>
<text x="0" y="34" font-size="11.5" fill="currentColor"><tspan font-weight="700">10h</tspan> · tudo igual nos dois</text>
<rect x="8" y="40" width="120" height="38" rx="9" fill="none" stroke="currentColor" opacity=".35"/>{trio(8, 40, ["A","B","C"])}
<rect x="188" y="40" width="120" height="38" rx="9" fill="none" stroke="currentColor" opacity=".35"/>{trio(188, 40, ["A","B","C"], TEAL)}
<path d="M134 59h48" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M176 53l7 6-7 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<text x="0" y="104" font-size="11.5" fill="currentColor"><tspan font-weight="700">11h</tspan> · apagaram o arquivo B (ou um vírus o cifrou)</text>
<rect x="8" y="110" width="120" height="38" rx="9" fill="none" stroke="currentColor" opacity=".35"/>{trio(8, 110, ["A","×","C"])}
<rect x="188" y="110" width="120" height="38" rx="9" fill="none" stroke="currentColor" opacity=".35"/>{trio(188, 110, ["A","×","C"], TEAL)}
<path d="M134 129h48" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M176 123l7 6-7 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<text x="0" y="174" font-size="11.5" fill="{RED}" font-weight="700">O espelho copiou o estrago: B sumiu dos dois lados.</text>
<line x1="0" y1="186" x2="360" y2="186" stroke="currentColor" opacity=".18"/>
<text x="0" y="206" font-size="11.5" fill="currentColor"><tspan font-weight="700">Backup com versões</tspan> · cópia de ontem, guardada à parte</text>
<rect x="8" y="214" width="120" height="38" rx="9" fill="{GREEN}" fill-opacity=".14" stroke="{GREEN}" stroke-width="1.6"/>{trio(8, 214, ["A","B","C"], GREEN)}
<text x="140" y="238" font-size="12" font-weight="700" fill="{GREEN}">B ainda existe aqui: dá para restaurar</text>
</svg>'''

SVG_RPO = f'''<svg viewBox="0 0 360 168" xmlns="http://www.w3.org/2000/svg" style="color:var(--ink)" font-family="inherit">
<line x1="8" y1="78" x2="352" y2="78" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
<g fill="currentColor"><circle cx="50" cy="78" r="6"/><circle cx="190" cy="78" r="6" fill="{RED}"/><circle cx="320" cy="78" r="6" fill="{GREEN}"/></g>
<path d="M50 62v-16h140v16" fill="none" stroke="{AMBER}" stroke-width="2.4" stroke-linejoin="round"/>
<text x="120" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="{AMBER}">RPO</text><text x="120" y="22" text-anchor="middle" font-size="11.5" fill="currentColor">dados perdidos</text>
<path d="M190 94v16h130v-16" fill="none" stroke="{RED}" stroke-width="2.4" stroke-linejoin="round"/>
<text x="255" y="128" text-anchor="middle" font-size="13" font-weight="700" fill="{RED}">RTO</text><text x="255" y="144" text-anchor="middle" font-size="11.5" fill="currentColor">sistema parado</text>
<text x="50" y="104" text-anchor="middle" font-size="11" fill="currentColor">último</text><text x="50" y="117" text-anchor="middle" font-size="11" fill="currentColor">backup</text>
<text x="190" y="168" text-anchor="middle" font-size="0"> </text>
<text x="170" y="104" text-anchor="end" font-size="11" font-weight="700" fill="{RED}">falha</text>
<text x="320" y="62" text-anchor="middle" font-size="11" fill="currentColor">volta ao ar</text>
</svg>'''

SIM = ('<h4>Simulador: veja a marca mudar dia a dia</h4>'
 '<p>Antes do simulador, acompanhe na tabela o que acontece com a <b>marca</b> (atributo de arquivamento) numa semana em que o <b>domingo</b> teve backup completo. <b>A</b> muda na segunda, <b>B</b> na terça e <b>C</b> na quarta:</p>'
 '<table class="t"><tr><th>Dia</th><th>Marcados antes do backup</th><th>Incremental copia → marcados depois</th><th>Diferencial copia → marcados depois</th></tr>'
 '<tr><td>Segunda</td><td>A</td><td><b>A</b> → nenhum</td><td><b>A</b> → A</td></tr>'
 '<tr><td>Terça</td><td>B (inc.) · A, B (dif.)</td><td><b>B</b> → nenhum</td><td><b>A, B</b> → A, B</td></tr>'
 '<tr><td>Quarta</td><td>C (inc.) · A, B, C (dif.)</td><td><b>C</b> → nenhum</td><td><b>A, B, C</b> → A, B, C</td></tr></table>'
 '<p><b>Leitura:</b> o incremental sempre começa o dia sem marcas, por isso só vê o que mudou desde o backup anterior. O diferencial nunca limpa, então a lista só cresce até o próximo completo.</p>'
 '<p><b>Agora teste.</b> Escolha o tipo, avance os dias, veja a marca vermelha aparecer e sumir, e simule uma falha de disco para contar as peças da restauração. No fim, responda os desafios.</p>'
 '<div class="bkw"></div>')

COMP = ('<h4>Os tipos lado a lado: tempo, espaço e restauração</h4>'
 + fig(SVG_BARS, "Completo: demora e ocupa mais, mas restaura mais fácil. Incremental: o mais leve para fazer, o mais trabalhoso para restaurar. Diferencial: ponto de equilíbrio.", "Barras comparando completo, incremental e diferencial em tempo de backup, espaço ocupado e rapidez de restauração.")
 + '<table class="t"><tr><th>Tipo</th><th>Tempo para fazer</th><th>Espaço</th><th>Restaurar</th><th>Marca</th></tr>'
 '<tr><td><b>Completo</b></td><td>Maior</td><td>Maior</td><td>Mais simples e rápido</td><td>Limpa</td></tr>'
 '<tr><td><b>Incremental</b></td><td>Menor</td><td>Menor</td><td>Mais lento: completo + toda a corrente</td><td>Limpa</td></tr>'
 '<tr><td><b>Diferencial</b></td><td>Médio, cresce a cada dia</td><td>Médio</td><td>Rápido: completo + último</td><td>Mantém</td></tr>'
 '<tr><td><b>Cópia</b></td><td>Como o completo</td><td>Como o completo</td><td>Simples</td><td>Mantém</td></tr></table>'
 '<h4>Espelho e nuvem: o que parece backup, mas não basta</h4>'
 '<p>O <b>espelhamento</b> (mirror, RAID 1) e a <b>sincronização</b> mantêm uma cópia <b>idêntica e atualizada</b> da origem. É ótimo para <b>disponibilidade</b> (um disco falha e o outro assume), mas tudo o que acontece na origem se repete no espelho: exclusão por engano, arquivo cifrado por ransomware, erro de um usuário.</p>'
 + fig(SVG_MIRROR, "O espelho replica o estrago em tempo real; só um backup com versões anteriores guarda o arquivo como ele era.", "Esquema: ao apagar um arquivo na origem, o espelho também o perde, enquanto o backup com versões ainda o mantém.")
 + '<table class="t"><tr><th>Solução</th><th>Protege de</th><th>Não protege de</th></tr>'
 '<tr><td><b>Espelho / RAID 1 / sincronização</b></td><td>Falha de disco ou servidor (continuidade)</td><td>Exclusão acidental, vírus, ransomware, corrupção (são replicados)</td></tr>'
 '<tr><td><b>Backup com versões</b></td><td>Exclusão, vírus, erro humano (volta a uma data anterior)</td><td>Perda de tempo: restaurar leva horas</td></tr>'
 '<tr><td><b>Backup na nuvem</b></td><td>Incêndio, roubo e desastre no local; acesso de qualquer lugar</td><td>Falta de internet para restaurar rápido; credenciais vazadas (use autenticação forte e cópia imutável)</td></tr>'
 '<tr><td><b>Local</b> × <b>remoto</b> × <b>híbrido</b></td><td>Local restaura mais rápido; remoto (outro prédio ou nuvem) sobrevive a desastre; híbrido combina os dois</td><td>Só local: perde tudo num incêndio. Só remoto: restauração lenta</td></tr></table>'
 '<div class="macete"><b>Macete:</b> <b>Espelho copia o estrago</b>. Se a questão fala em "tempo real", "idêntico" ou "RAID 1", pense em <b>disponibilidade</b>, não em backup. Backup tem <b>versões no tempo</b>.</div>'
 '<h4>RPO e RTO: quanto perder e quanto esperar</h4>'
 + fig(SVG_RPO, "RPO olha para trás (até onde os dados voltam). RTO olha para frente (quanto tempo o serviço fica fora).", "Linha do tempo: do último backup até a falha é o RPO; da falha até o sistema voltar é o RTO.")
 + '<table class="t"><tr><th>Sigla</th><th>Pergunta</th><th>O que melhora</th></tr>'
 '<tr><td><b>RPO</b> (ponto de recuperação)</td><td>Quanto de <b>dado</b> posso perder?</td><td>Backups mais <b>frequentes</b></td></tr>'
 '<tr><td><b>RTO</b> (tempo de recuperação)</td><td>Quanto <b>tempo</b> posso ficar parado?</td><td>Restauração mais <b>rápida</b> (diferencial, completo, réplica pronta)</td></tr></table>'
 '<p><b>Macete:</b> <b>P</b> de <b>P</b>onto (no tempo, dados) e <b>T</b> de <b>T</b>empo (parado). Backup só semanal dá RPO de até 7 dias; diário, de até 1 dia.</p>')

html = qlib.HTML.read_text(encoding="utf-8")
a = html.index("const DATA = ") + len("const DATA = ")
data, _ = json.JSONDecoder().raw_decode(html[a:])
tx = next(t for s in data["subjects"] for t in (s.get("topics") or []) if t["id"] == "ti_seg")["teoria"]
if "Simulador: veja a marca mudar dia a dia" not in tx:
    k1 = "<h4>Backup na prática: a semana inteira, peça por peça</h4>"
    k2 = "<h4>Outros conceitos de backup que caem em prova</h4>"
    for k in (k1, k2): assert tx.count(k) == 1, k
    tx = tx.replace(k1, SIM + k1).replace(k2, COMP + k2)
qlib.THEORY["ti_seg"] = {"teoria": tx}

T = "ti_seg"
Q(T, "Uma rotina usa backup completo no domingo e backups diferenciais de segunda a sábado. O diferencial de quarta-feira copia:",
  "Todos os arquivos novos ou alterados desde o backup completo de domingo",
  [("Apenas os arquivos alterados na quarta-feira", "isso descreve o incremental (ou o diário); o diferencial acumula."),
   ("Todos os arquivos do servidor, alterados ou não", "isso é o backup completo."),
   ("Apenas os arquivos alterados desde o diferencial de terça", "o diferencial não toma o diferencial anterior como referência, e sim o último completo."),
   ("Somente os arquivos que perderam a marca de arquivamento", "o diferencial copia os arquivos marcados; e como não limpa a marca, ela segue ligada.")],
  ["Lembre: diferencial = <b>D</b>esde o completo.", "A marca não é limpa pelo diferencial, então os arquivos de segunda e terça continuam marcados na quarta.", "Quarta copia segunda + terça + quarta."],
  "Diferencial acumula desde o último completo.", "O que o diferencial copia no meio da semana.")
Q(T, "Backup completo no domingo e incrementais diários. O servidor falha na quinta-feira de manhã, depois do backup de quarta. Para restaurar o sistema, é necessário usar:",
  "O completo de domingo e os incrementais de segunda, terça e quarta, em ordem",
  [("Somente o completo de domingo", "perderia tudo o que mudou de segunda a quarta."),
   ("O completo de domingo e apenas o incremental de quarta", "essa seria a lógica do diferencial; o incremental de quarta tem só o que mudou naquele dia."),
   ("Somente o incremental de quarta, pois ele contém tudo", "o incremental não contém tudo, só o que mudou desde o backup anterior."),
   ("Os incrementais de segunda a quarta, sem o completo", "sem o completo não há base para aplicar as mudanças.")],
  ["Incremental guarda só o que mudou desde o backup anterior, qualquer tipo.", "Cada peça depende da anterior: é uma corrente.", "Restaurar = completo + segunda + terça + quarta."],
  "Incremental: corrente inteira.", "Quais peças restaurar com incremental.")
Q(T, "Uma empresa mantém espelhamento em tempo real do servidor de arquivos para outro servidor. Um usuário apaga uma pasta por engano. É correto afirmar que:",
  "A exclusão será replicada no espelho; por isso, o espelhamento não substitui o backup com versões anteriores",
  [("O espelho preservará a pasta, pois é uma cópia de segurança completa", "o espelho replica também as exclusões."),
   ("A pasta poderá ser recuperada automaticamente a partir do espelho", "o espelho já refletiu a exclusão."),
   ("O espelhamento é um backup incremental contínuo", "não guarda versões anteriores nem usa a marca de arquivamento."),
   ("A exclusão só afeta o espelho se houver ransomware", "qualquer alteração na origem é replicada, com ou sem malware.")],
  ["Espelho = cópia idêntica e atualizada.", "Idêntica significa que a exclusão também vai para o espelho.", "Para voltar no tempo é preciso backup com versões."],
  "Espelho copia o estrago.", "A diferença entre espelhamento e backup.")
Q(T, "O limite de dados que a organização aceita perder, medido em tempo até o momento do incidente (por exemplo, 4 horas de trabalho), é definido pelo:",
  "RPO (Recovery Point Objective)",
  [("RTO (Recovery Time Objective)", "o RTO mede o tempo que o serviço pode ficar parado, não o dado perdido."),
   ("RAID 5", "é um arranjo de discos com paridade, não uma meta de recuperação."),
   ("Atributo de arquivamento", "é a marca usada pelos backups completo, incremental e diferencial."),
   ("Regra 3-2-1", "é uma boa prática sobre quantidade e local das cópias.")],
  ["Dado perdido olha para trás, até o último backup.", "Tempo parado olha para frente, é o RTO.", "Quem mede dado perdido é o RPO."],
  "RPO = P de Ponto (dados); RTO = T de Tempo.", "A sigla que mede quanto dado se pode perder.")
Q(T, "Qual tipo de backup copia todos os arquivos selecionados sem alterar o atributo de arquivamento, não interferindo na rotina de incrementais e diferenciais?",
  "Cópia",
  [("Normal (completo)", "copia tudo, mas limpa a marca de arquivamento."),
   ("Incremental", "copia só o que mudou e limpa a marca."),
   ("Diferencial", "copia só o que mudou desde o completo e mantém a marca."),
   ("Diário", "copia apenas os arquivos modificados no dia, e não todos.")],
  ["Procure o tipo que copia <b>tudo</b>.", "Entre os que copiam tudo, veja o que faz com a marca.", "Cópia copia tudo e deixa a marca como estava."],
  "Cópia = tudo, sem mexer na marca.", "O tipo que copia tudo e não altera a marca.")
Q(T, "Para que o backup resista a um ataque de ransomware, a medida mais adequada é manter pelo menos uma cópia:",
  "Offline ou imutável, fora do alcance da rede, com restauração testada",
  [("Sincronizada em tempo real com o servidor de produção", "a sincronização leva os arquivos cifrados para a cópia."),
   ("Apenas em RAID 5 no mesmo servidor", "RAID protege de falha de disco, não de ransomware nem de incêndio."),
   ("Em uma pasta de rede com escrita liberada para todos", "o malware alcança e cifra o que está conectado."),
   ("Somente em backup diferencial no mesmo local", "o tipo de backup não resolve o acesso do malware nem o risco do local.")],
  ["O ransomware cifra tudo o que consegue alcançar.", "A cópia precisa ficar fora desse alcance (offline ou imutável).", "E precisa ser testada com restauração real."],
  "Offline ou imutável, e testado.", "A cópia que sobrevive ao ransomware.")
Q(T, "Na regra de backup 3-2-1, o algarismo \"1\" indica:",
  "Uma cópia mantida fora do local (offsite)",
  [("Um único tipo de mídia", "são 2 tipos de mídia."),
   ("Uma restauração testada por ano", "o teste é boa prática, mas não faz parte da sigla."),
   ("Um backup completo por mês", "a sigla não fala de periodicidade."),
   ("Um disco em RAID 1", "a regra não trata de RAID.")],
  ["3 = cópias no total (o original e duas cópias).", "2 = tipos de mídia diferentes.", "1 = uma cópia fora do local."],
  "3 cópias, 2 mídias, 1 fora do local.", "O significado do último número da regra.")
salvar()

# --- simulador: CSS e JS dentro do HTML (idempotente) ---
html = qlib.HTML.read_text(encoding="utf-8")
css = pathlib.Path(__file__).with_name("bkw.css").read_text(encoding="utf-8")
js = pathlib.Path(__file__).with_name("bkw.js").read_text(encoding="utf-8")
assert "</script" not in js
html = re.sub(r'<style id="bkw-css">.*?</style>\n?', "", html, flags=re.S)
html = re.sub(r'<script id="bkw-js">.*?</script>\n?', "", html, flags=re.S)
i = html.rindex("</body>")
html = html[:i] + f'<style id="bkw-css">\n{css}</style>\n<script id="bkw-js">\n{js}</script>\n' + html[i:]
qlib.HTML.write_text(html, encoding="utf-8")
print("ok")
