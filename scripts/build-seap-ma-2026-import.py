#!/usr/bin/env python3
"""Gera o SQL de importação das provas objetivas da SEAP-MA 2026 (Cebraspe), cargos 1 (Inspetor de Polícia Penal) e 2 (Monitor de Ressocialização).

Entrada: struct.json (scripts/seap_ma_2026_extract.py + scripts/seap_ma_2026_build_json.py, a partir dos cadernos e gabaritos PRELIMINARES públicos).
Saída: supabase/imports/cebraspe/seap_ma_2026/seap_ma_2026_parte_N_de_3.sql (tudo 'under_review', idempotente) e seap_ma_2026_resumo.json.
Uso: python3 scripts/build-seap-ma-2026-import.py <struct.json>
"""
import json, re, sys, uuid, collections
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "supabase/imports/cebraspe/seap_ma_2026"
data = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))

CONTEST = "SEAP-MA 2026 (Cebraspe)"
CAREER = {1: "Inspetor de Polícia Penal", 2: "Monitor de Ressocialização"}
BASE = "https://cdn.cebraspe.org.br/concursos/SEAP_MA_26_INSPETOR_MONITOR/arquivos/"
URLS = json.loads((Path(sys.argv[1]).parent / "documentos_publicos.json").read_text(encoding="utf-8"))
def url(titulo_parte):
    for d in URLS:
        if titulo_parte.upper() in d["titulo"].upper(): return d["url"]
    raise SystemExit("documento não encontrado: " + titulo_parte)

def prova_url(c, b): return url(f"PROVA OBJETIVA – CONHECIMENTOS {'GERAIS PARA O CARGO ' + str(c) if b == 'GERAIS' else 'ESPECÍFICOS - CARGO ' + str(c)}")
def gab_url(c, b): return url(f"GABARITO PRELIMINAR – CONHECIMENTOS {'GERAIS PARA O CARGO ' + str(c) if b == 'GERAIS' else 'ESPECÍFICOS - CARGO ' + str(c)}")

# (plataforma, disciplina da matriz do edital da PC-AC ou None, juridico)
D = {
    "pt": ("Língua Portuguesa", "Língua Portuguesa", False),
    "rl": ("Raciocínio Lógico", "Raciocínio Lógico", False),
    "inf": ("Noções de Informática", "Noções de Informática", False),
    "hg": ("História e Geografia do Maranhão (complementar)", None, False),
    "da": ("Direito Administrativo", "Noções de Direito Administrativo", True),
    "dc": ("Direito Constitucional", "Noções de Direito Constitucional", True),
    "dcm": ("Direito Constitucional (Maranhão, complementar)", None, True),
    "dp": ("Direito Penal e Processual Penal", "Noções de Direito Penal e Processual Penal", True),
    "dh": ("Direitos Humanos (complementar)", None, True),
    "lex": ("Legislação Penal e Penitenciária (complementar)", None, True),
}
def R(key, assuntos):  # lista de (n, assunto)
    return {n: (key, a) for n, a in assuntos}
C = {}
C[(1, "GERAIS")] = {
    **R("pt", [(1, "Compreensão e interpretação de textos"), (2, "Relações de sentido entre orações"), (3, "Reescrita e correção gramatical"), (4, "Compreensão e interpretação de textos"), (5, "Vocabulário e sentido no texto"), (6, "Análise gramatical"), (7, "Análise gramatical"), (8, "Classes de palavras")]),
    **R("rl", [(9, "Raciocínio lógico"), (10, "Análise combinatória"), (11, "Conjuntos e diagramas"), (12, "Sequências e padrões")]),
    **R("hg", [(13, "História do Maranhão: França Equinocial"), (14, "História do Maranhão: Lei de Terras de 1969"), (15, "História do Maranhão: ocupação holandesa"), (16, "História do Maranhão: Revolta de Beckman"), (17, "História do Maranhão: Balaiada"), (18, "História do Maranhão: século XX"), (19, "Geografia do Maranhão: bacias hidrográficas"), (20, "Geografia do Maranhão: agricultura"), (21, "Geografia do Maranhão: portos"), (22, "Geografia do Maranhão: extrativismo animal"), (23, "Geografia do Maranhão: clima"), (24, "Cultura maranhense")]),
    **R("inf", [(25, "Sistema operacional Windows"), (26, "Internet: hiperlinks"), (27, "Editor de texto (Word)"), (28, "Planilha eletrônica (Excel)"), (29, "Antivírus e segurança"), (30, "Configuração de impressoras")]),
}
C[(2, "GERAIS")] = {
    **R("pt", [(1, "Compreensão e interpretação de textos"), (2, "Classes de palavras e flexão"), (3, "Reescrita e correção gramatical"), (4, "Relações de sentido entre orações"), (5, "Tipologia textual"), (6, "Reescrita e correção gramatical"), (7, "Classes de palavras"), (8, "Reescrita e correção gramatical")]),
    **R("rl", [(9, "Raciocínio lógico"), (10, "Sequências e padrões"), (11, "Conjuntos e diagramas"), (12, "Geometria plana")]),
    **R("hg", [(13, "História do Maranhão: fundação de São Luís"), (14, "História do Maranhão: Independência"), (15, "História do Maranhão: Balaiada"), (16, "História do Maranhão: Revolta de Beckman"), (17, "História do Maranhão: Proclamação da República"), (18, "História do Maranhão: Era Vargas"), (19, "Geografia do Maranhão: biomas"), (20, "Geografia do Maranhão: população"), (21, "Geografia do Maranhão: pontos extremos"), (22, "Geografia do Maranhão: relevo"), (23, "Cultura maranhense"), (24, "Geografia do Maranhão: ferrovias")]),
    **R("inf", [(25, "Internet: navegação privada"), (26, "Editor de texto (Word): tabelas"), (27, "Planilha eletrônica (Excel): fórmulas"), (28, "Firewall"), (29, "Teclas de atalho"), (30, "Configuração de impressoras")]),
}
C[(1, "ESPECIFICOS")] = {
    **R("da", [(31, "Princípios da administração pública"), (32, "Poderes da administração: poder disciplinar"), (33, "Atos administrativos: extinção"), (34, "Servidores públicos: direitos"), (35, "Processo administrativo"), (36, "Atos administrativos: anulação e decadência"), (37, "Poderes da administração: poder de polícia"), (38, "Improbidade administrativa (Lei 8.429/1992)")]),
    **R("dc", [(39, "Direitos humanos e dignidade da pessoa humana"), (40, "Direitos e deveres individuais e coletivos"), (41, "Segurança pública (art. 144)"), (42, "Administração pública: investidura e contratação temporária"), (43, "Remédios constitucionais: habeas data"), (44, "Funções essenciais à justiça: advocacia"), (45, "Competência legislativa concorrente")]),
    **R("dcm", [(46, "Constituição do Estado do Maranhão: segurança pública")]),
    **R("dp", [(47, "Crimes contra a dignidade sexual"), (48, "Crimes contra a administração da justiça"), (49, "Crimes contra a administração pública"), (50, "Crimes contra a pessoa por funcionário público"), (51, "Crimes contra a administração pública: corrupção passiva"), (52, "Teoria do crime: tentativa"), (53, "Crimes contra a dignidade sexual"), (54, "Crimes contra a liberdade individual"), (55, "Crimes contra o patrimônio: roubo"), (56, "Teoria do crime: exclusão da culpabilidade"), (57, "Processo penal: princípios"), (58, "Processo penal: inquérito policial"), (59, "Processo penal: ação penal"), (60, "Processo penal: competência"), (61, "Processo penal: prisão em flagrante"), (62, "Processo penal: prisão preventiva e temporária"), (63, "Processo penal: provas"), (64, "Processo penal: provas"), (65, "Processo penal: recursos"), (66, "Processo penal: nulidades e júri")]),
    **R("dh", [(67, "PNDH-3"), (68, "Tratados internacionais de direitos humanos"), (69, "PNDH-3 (Decreto 7.037/2009)"), (70, "Direitos fundamentais: intimidade e proteção de dados"), (71, "Regras de Nelson Mandela"), (72, "Convenção Americana de Direitos Humanos"), (73, "Regras de Bangkok")]),
    74: ("dp", "Legislação extravagante: Estatuto do Desarmamento"), 75: ("lex", "Lei estadual 11.342/2020 (Polícia Penal do Maranhão)"),
    76: ("lex", "Lei Anticorrupção (Lei 12.846/2013)"), 77: ("dp", "Legislação extravagante: prisão temporária"),
    78: ("da", "Improbidade administrativa (Lei 8.429/1992)"), 79: ("dp", "Legislação extravagante: organizações criminosas"), 80: ("lex", "Lei de Execução Penal"),
}
C[(2, "ESPECIFICOS")] = {
    **R("da", [(31, "Poderes da administração: delegação e avocação"), (32, "Princípios da administração pública"), (33, "Princípios do serviço público"), (34, "Atos administrativos: anulação e revogação"), (35, "Processo administrativo"), (36, "Agentes públicos")]),
    **R("dc", [(37, "Direitos e garantias fundamentais"), (38, "Segurança pública (art. 144)"), (39, "Poder Executivo: sistemas de governo"), (40, "Direitos políticos"), (41, "Ordem social"), (42, "Direitos e garantias fundamentais (art. 5º)")]),
    **R("dp", [(43, "Imputabilidade penal"), (44, "Crimes contra o patrimônio"), (45, "Excludentes de ilicitude"), (46, "Crimes contra a dignidade sexual"), (47, "Crimes contra a administração pública"), (48, "Concurso de pessoas")]),
    **R("dh", [(49, "DUDH e Regras de Nelson Mandela"), (50, "Direitos e garantias fundamentais (art. 5º)"), (51, "Regras de Nelson Mandela"), (52, "Direitos humanos no sistema de justiça criminal"), (53, "Declaração Universal dos Direitos Humanos"), (54, "Preso provisório: CF, CADH e Regras de Mandela")]),
    55: ("dp", "Legislação extravagante: tortura"), 56: ("lex", "Lei Anticorrupção (Lei 12.846/2013)"), 57: ("dp", "Legislação extravagante: organizações criminosas"),
    58: ("lex", "Lei de Execução Penal: RDD"), 59: ("dp", "Legislação extravagante: abuso de autoridade"), 60: ("lex", "Lei estadual 11.342/2020 (Polícia Penal do Maranhão)"),
}
VISUAL = re.compile(r"(figura|gr[aá]fico|tabela|climograma|mapa|ilustra|precedente|imagem|\bfoto)", re.I)

def dq(t):
    t = str(t); tag = "q"
    while f"${tag}$" in t: tag += "x"
    return f"${tag}${t}${tag}$"
def uid(c, n): return str(uuid.uuid5(uuid.NAMESPACE_URL, f"seap-ma-2026-cargo{c}-{n}"))

rows, resumo = [], []
for q in sorted(data, key=lambda x: (x["cargo"], 0 if x["bloco"] == "GERAIS" else 1, x["n"])):
    key, assunto = C[(q["cargo"], q["bloco"])][q["n"]]
    plat, matriz, juridico = D[key]
    texto = q["stem"] + " " + " ".join(q["options"].values()) + " " + (q.get("support") or "")
    visual = bool(VISUAL.search(q["stem"])) or q["stem"].startswith("Internet:") or not q["stem"].strip()
    notes = [f"Questão oficial do Cebraspe (SEAP-MA 2026, cargo {CAREER[q['cargo']]}), importada do caderno oficial público. Gabarito PRELIMINAR (sujeito a recurso e a possível anulação): só liberar após o gabarito definitivo."]
    if q["answer"] in ("X", "*"): notes.append("Marcada como anulada no gabarito preliminar: não usar para estudo.")
    if visual: notes.append("Pode depender de figura, tabela ou gráfico que a extração de texto não recuperou: conferir no caderno antes de liberar.")
    if juridico: notes.append("Conferir vigência da norma e a jurisprudência antes de liberar.")
    if matriz is None: notes.append("Conteúdo complementar ou específico do Maranhão: sem vínculo ao Anexo III da PC-AC.")
    sel = "null" if matriz is None else f"(select id from ed where discipline = {dq(matriz)})"
    num = q["n"]
    rows.append((q["cargo"], num,
        f"('{uid(q['cargo'], num)}'::uuid,'CEBRASPE',{dq(CONTEST)},{dq(CAREER[q['cargo']])},2026,'2026-12-13','Cargo {q['cargo']}',{num},{dq(plat)},"
        f"{dq(q['support']) if q.get('support') else 'null'},{dq(q['stem'])},{dq(json.dumps(q['options'], ensure_ascii=False))}::jsonb,"
        f"'{q['answer']}',{'true' if visual else 'false'},{'true' if juridico else 'false'},'MA','Polícia Penal',"
        f"{dq(prova_url(q['cargo'], q['bloco']))},{dq(gab_url(q['cargo'], q['bloco']))},{dq(' '.join(notes))},'under_review',{dq(assunto)},{sel})"))
    resumo.append({"cargo": q["cargo"], "n": num, "disciplina": plat, "assunto": assunto, "gabarito_preliminar": q["answer"], "needs_visual": visual, "pcac": "direta/complementar" if matriz else "fora"})

head = (
    "with ed as (select t.id, t.discipline from public.syllabus_topics t join public.syllabus_editions e on e.id = t.edition_id "
    "where e.contest_name = 'Polícia Civil do Acre' and e.role_name = 'Oficial Investigador de Polícia' and e.contest_year = 2026)\n"
    "insert into public.board_exam_questions (id, board, contest_name, career_name, exam_year, exam_date, exam_type, item_number, subject, "
    "support_text, stem, options, official_answer, needs_visual, legal_review_required, state, career_category, source_url, answer_key_url, "
    "review_note, content_status, tested_topic, syllabus_topic_id) values\n"
)
for old in OUT.glob("seap_ma_2026_parte_*.sql"): old.unlink()
parts = [rows[0:50], rows[50:100], rows[100:]]
total = len(rows)
for k, part in enumerate(parts, 1):
    sql = (f"-- SEAP-MA 2026 (Cebraspe), provas objetivas, parte {k} de 3 ({len(part)} questões). Gabarito PRELIMINAR; entram como under_review. Idempotente.\n"
           + head + ",\n".join(r[2] for r in part) + "\non conflict do nothing;\n")
    if k == 3:
        sql += ("\n-- Conferência (esperado após as 3 partes): 140 questões, 80 do cargo 1 e 60 do cargo 2, todas under_review.\n"
                "select career_name, count(*) as questoes, count(*) filter (where content_status = 'under_review') as em_revisao,\n"
                "  count(*) filter (where needs_visual) as com_figura, count(*) filter (where syllabus_topic_id is not null) as ligadas_a_pcac\n"
                "from public.board_exam_questions where board = 'CEBRASPE' and exam_year = 2026 and state = 'MA' and contest_name = "
                + dq(CONTEST) + " group by career_name order by career_name;\n")
    (OUT / f"seap_ma_2026_parte_{k}_de_3.sql").write_text(sql, encoding="utf-8")
(OUT / "seap_ma_2026_resumo.json").write_text(json.dumps(resumo, ensure_ascii=False, indent=1), encoding="utf-8")
cnt = collections.Counter((r["cargo"], r["disciplina"]) for r in resumo)
print(total, "questões;", sum(1 for r in resumo if r["needs_visual"]), "com possível figura;", sum(1 for r in resumo if r["pcac"] != "fora"), "ligáveis à PC-AC")
for k, v in sorted(cnt.items()): print(k, v)
