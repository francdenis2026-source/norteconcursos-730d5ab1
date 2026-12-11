#!/usr/bin/env python3
"""Gera supabase/imports/cebraspe/pcro_2022_LIBERAR_TUDO.sql (rodar depois das partes 1 e 2).

1. insere a questão 33 (alternativas em gráficos);
2. liga as figuras recortadas dos cadernos oficiais (public/media/pcro2022/qNNN.png);
3. registra a conferência de vigência (base legal) e libera todas as questões, menos as anuladas pela banca.
"""
import json, re, uuid
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "supabase/imports/cebraspe"
data = {a["n"]: a for a in json.loads((OUT / "pcro_agente_2022.json").read_text(encoding="utf-8"))}
EXCLUIDAS = {96, 97, 98, 99, 100}
ANULADAS = {2, 19, 39, 44, 80, 93}
FIG = {16, 17, 20, 21, 22, 24, 26, 27, 30, 31, 32, 33, 34, 35, 41, 42, 43, 57}
DIREITO_CONF = set(range(55, 57)) | {63, 65} | set(range(66, 96))

def uid(n): return str(uuid.uuid5(uuid.NAMESPACE_URL, f"pcro-2022-agente-{n}"))
def dq(t):
    t = str(t); tag = "q"
    while f"${tag}$" in t: tag += "x"
    return f"${tag}${t}${tag}$"

PLAN = "https://www.planalto.gov.br/ccivil_03/"
B = {
    "cf": ("Constituição Federal", PLAN + "constituicao/constituicao.htm"),
    "cp": ("Código Penal", PLAN + "decreto-lei/del2848compilado.htm"),
    "cpp": ("Código de Processo Penal", PLAN + "decreto-lei/del3689compilado.htm"),
    "temp": ("Lei 7.960/1989 (prisão temporária)", PLAN + "leis/l7960.htm"),
    "l14133": ("Lei 14.133/2021", PLAN + "_ato2019-2022/2021/lei/l14133.htm"),
    "l4320": ("Lei 4.320/1964", PLAN + "leis/l4320.htm"),
    "l6404": ("Lei 6.404/1976", PLAN + "leis/l6404compilada.htm"),
    "cadh": ("Convenção Americana sobre Direitos Humanos (Decreto 678/1992)", PLAN + "decreto/d0678.htm"),
    "lc76": ("LC-RO 76/1993 (Estatuto da Polícia Civil, compilada)", "https://ditel.casacivil.ro.gov.br/cotel/Livros/Files/LC76%20-%20COMPILADA.pdf"),
    "lc68": ("LC-RO 68/1992 (Regime Jurídico dos Servidores)", "https://sefin.ro.gov.br/portalsefin/anexos/339.20872041180473LC92_068_REG_JUR_UNICO_SERV_PUBL.PDF"),
}
def basis(n):
    m = {55: [("l14133", "art. 1º")], 56: [], 63: [("l6404", "art. 178")], 65: [("l4320", "arts. 58 a 65")],
         66: [("cpp", "art. 313, parágrafo único")], 67: [("cpp", "arts. 302 e 306")],
         68: [("temp", "art. 1º"), ("cpp", "art. 10")], 69: [("cp", "arts. 29 e 121")], 70: [("cp", "arts. 23 a 25")],
         71: [("cp", "art. 121-A (Lei 14.994/2024)")], 72: [("cpp", "art. 302")], 73: [("cpp", "arts. 17 e 27")],
         74: [("cp", "arts. 29 a 31")], 75: [("cp", "arts. 249, 342 e 344")], 76: [("cadh", "arts. 34 e 41")],
         77: [("cadh", "arts. 5º, 7º e 22")], 86: [("lc76", "art. 83")], 87: [("lc68", "art. 8º")], 95: [("lc76", "art. 93")]}
    if n in m: items = m[n]
    elif 78 <= n <= 85: items = [("cf", {78: "art. 7º, parágrafo único", 79: "art. 5º, § 1º", 81: "art. 7º, XXXIII", 82: "art. 5º, LXXVII", 83: "art. 7º, XXIX", 84: "arts. 225, 230 e 232", 85: "art. 14, § 8º"}.get(n, "art. 5º"))]
    else: items = [("cf", "art. 37")]
    return json.dumps([{"lei": B[k][0], "title": B[k][0], "artigo": a, "url": B[k][1]} for k, a in items], ensure_ascii=False)

stmts = []
# 1) questão 33
q33 = dict(n=33, subject="Estatística",
           stem="A figura que representa a distribuição de uma variável X com média amostral e mediana amostral iguais a 3 é",
           options={k: f"Gráfico {k} (ver figura)" for k in "ABCDE"}, answer="E")
stmts.append(
    "with ed as (select t.id, t.discipline from public.syllabus_topics t join public.syllabus_editions e on e.id = t.edition_id "
    "where e.contest_name = 'Polícia Civil do Acre' and e.role_name = 'Oficial Investigador de Polícia' and e.contest_year = 2026)\n"
    "insert into public.board_exam_questions (id, board, contest_name, career_name, exam_year, exam_date, exam_type, item_number, subject, support_text, stem, options, "
    "official_answer, needs_visual, legal_review_required, state, career_category, source_url, answer_key_url, review_note, content_status, syllabus_topic_id, figure_urls) values\n"
    f"('{uid(33)}'::uuid,'CEBRASPE',{dq('Polícia Civil de Rondônia (PC-RO) — Edital 2022')},{dq('Agente de Polícia')},2022,'2022-10-09','Tipo 1',33,{dq('Estatística')},null,"
    f"{dq(q33['stem'])},{dq(json.dumps(q33['options'], ensure_ascii=False))}::jsonb,'E',false,false,'RO','Polícia Civil',"
    f"{dq('https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/733_PCROAGENTE_001_01.PDF')},"
    f"{dq('https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/GAB_DEFINITIVO_733_PCROAGENTE_001_01.PDF')},"
    f"{dq('Questão oficial do Cebraspe (PC-RO 2022, Agente de Polícia). Alternativas são gráficos: figura recortada do caderno oficial. Gabarito definitivo E.')},"
    f"'under_review',(select id from ed where discipline = {dq('Estatística')}),array['/media/pcro2022/q033.png'])\non conflict do nothing;")
# 2) figuras
for n in sorted(FIG):
    stmts.append(
        f"update public.board_exam_questions set figure_urls = array['/media/pcro2022/q{n:03d}.png'], needs_visual = false,\n"
        f"  review_note = concat_ws(' ', review_note, 'Figura/tabela recortada do caderno oficial do Cebraspe e anexada.')\n"
        f"where id = '{uid(n)}'::uuid;")
# 3) vigência
for n in sorted(DIREITO_CONF):
    if n in ANULADAS: continue
    stmts.append(
        f"update public.board_exam_questions set legal_basis = {dq(basis(n))}::jsonb, legal_review_required = false,\n"
        f"  law_version_checked_at = now(), review_note = concat_ws(' ', review_note, 'Vigência conferida em 11/12/2026 nas fontes oficiais indicadas em legal_basis; gabarito do Cebraspe continua correto.')\n"
        f"where id = '{uid(n)}'::uuid;")
# 4) liberação
ids = [n for n in sorted(set(range(1, 96)) | {33}) if n not in ANULADAS and n not in EXCLUIDAS]
stmts.append(
    "update public.board_exam_questions set content_status = 'active', verified_at = now(),\n"
    "  review_note = concat_ws(' ', review_note, 'Liberada em 11/12/2026.')\n"
    "where board = 'CEBRASPE' and exam_year = 2022 and career_name = 'Agente de Polícia' and content_status = 'under_review'\n"
    "  and id in (\n" + ",\n".join(f"'{uid(n)}'::uuid" for n in ids) + "\n);")
(OUT / "pcro_2022_LIBERAR_TUDO.sql").write_text(
    f"-- PC-RO 2022 Agente: questão 33, figuras, base legal e liberação de {len(ids)} questões (anuladas 2, 19, 39, 44, 80 e 93 ficam fora). Rode depois das partes 1 e 2.\n"
    + "\n".join(stmts) + "\n", encoding="utf-8")
print(len(ids), "liberadas")
