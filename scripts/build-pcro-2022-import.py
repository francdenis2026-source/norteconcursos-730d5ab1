#!/usr/bin/env python3
"""Gera o SQL de importação da prova de Agente de Polícia da PC-RO 2022 (Cebraspe).

Entrada: supabase/imports/cebraspe/pcro_agente_2022.json (extraído dos PDFs oficiais por
scripts/pcro_build_cebraspe_json.py e conferido contra uma segunda cópia da prova e contra o gabarito definitivo).
Saída: supabase/imports/cebraspe/pcro_agente_2022.sql (tudo 'under_review') e ATIVAR_PCRO_2022_REVISADAS.sql
(só os IDs com decisão individual, ver LEIAME.md).
"""
import json, re, uuid
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "supabase/imports/cebraspe"
data = json.loads((OUT / "pcro_agente_2022.json").read_text(encoding="utf-8"))

CDN = "https://cdn.cebraspe.org.br/concursos/pc_ro_22/arquivos/"
CONTEST = "Polícia Civil de Rondônia (PC-RO) — Edital 2022"
CAREER = "Agente de Polícia"
SRC = {"cg": CDN + "733_PCROAGENTE_CG1_01.PDF", "es": CDN + "733_PCROAGENTE_001_01.PDF"}
KEY = {"cg": CDN + "GAB_DEFINITIVO_733_PCROAGENTE_CG1_01.PDF", "es": CDN + "GAB_DEFINITIVO_733_PCROAGENTE_001_01.PDF"}

# disciplina na plataforma, disciplina na matriz do edital PC-AC (None = fora do edital: Complementar)
DISC = {
    "Língua Portuguesa": ("Língua Portuguesa", "Língua Portuguesa"),
    "Raciocínio Lógico": ("Raciocínio Lógico", "Raciocínio Lógico"),
    "Estatística": ("Estatística", "Estatística"),
    "Informática": ("Noções de Informática", "Noções de Informática"),
    "Administração": ("Noções de Administração", "Noções de Administração"),
    "Contabilidade": ("Contabilidade Geral e Análise Financeira", "Contabilidade Geral e Análise Financeira"),
    "Direito Penal e Processual Penal": ("Direito Penal e Processual Penal", "Noções de Direito Penal e Processual Penal"),
    "Direito Constitucional": ("Direito Constitucional", "Noções de Direito Constitucional"),
    "Direito Administrativo": ("Direito Administrativo", "Noções de Direito Administrativo"),
    "História e Geografia de Rondônia": ("História e Geografia de Rondônia (complementar)", None),
}
EXCLUIDAS = {33: "alternativas só em figura (não extraível como texto)"}  # 96 a 100 = Medicina Legal, fora por pedido
COMPLEMENTAR_ITENS = {76, 77, 86, 87, 95}  # Convenção Americana e normas de Rondônia: sem item correspondente no edital da PC-AC
NORMATIVO = {55, 56, 63, 65}  # Lei 14.133, CPC 00/26 e execução orçamentária: conferir vigência
ATIVAR_ADMINISTRACAO = set(range(46, 55))

def dq(t):
    t = str(t)
    tag = "q"
    while f"${tag}$" in t:
        tag += "x"
    return f"${tag}${t}${tag}$"

def uid(n):
    return str(uuid.uuid5(uuid.NAMESPACE_URL, f"pcro-2022-agente-{n}"))

rows, ativar = [], []
for q in sorted(data, key=lambda x: x["n"]):
    n = q["n"]
    if q.get("err") or n in EXCLUIDAS or q["subject"] == "Medicina Legal":
        continue
    disc_name, matriz = DISC[q["subject"]]
    if n in COMPLEMENTAR_ITENS:
        matriz = None
        disc_name = disc_name + " (complementar)"
    juridico = q["subject"].startswith("Direito") or n in NORMATIVO
    notes = ["Questão oficial do Cebraspe (PC-RO 2022, cargo Agente de Polícia), importada de PDF oficial e conferida com o gabarito definitivo."]
    if q["answer"] == "X":
        notes.append("Anulada pela banca: não usar para estudo.")
    if q["needs_visual"]:
        notes.append("Depende de figura, tabela, fórmula ou símbolo que a extração de texto pode ter perdido: conferir no caderno antes de liberar.")
    if matriz is None:
        notes.append("Fora do Anexo III da PC-AC (conteúdo específico de Rondônia): Complementar, sem vínculo ao edital.")
    if juridico:
        notes.append("Conferir vigência da norma antes de liberar (prova de 2022).")
    src = SRC["cg"] if n <= 30 else SRC["es"]
    key = KEY["cg"] if n <= 30 else KEY["es"]
    sel = "null" if matriz is None else f"(select id from ed where discipline = {dq(matriz)})"
    rows.append(
        f"('{uid(n)}'::uuid,'CEBRASPE',{dq(CONTEST)},{dq(CAREER)},2022,'2022-10-09','Tipo 1',{n},{dq(disc_name)},"
        f"{dq(q['support']) if q.get('support') else 'null'},{dq(q['stem'])},{dq(json.dumps(q['options'], ensure_ascii=False))}::jsonb,"
        f"'{q['answer']}',{'true' if q['needs_visual'] else 'false'},{'true' if juridico else 'false'},'RO','Polícia Civil',"
        f"{dq(src)},{dq(key)},{dq(' '.join(notes))},'under_review',{sel})"
    )
    liberar = (
        q["answer"] != "X" and not q["needs_visual"] and matriz is not None and not juridico
        and not q["subject"].startswith("Direito")
        and (q["subject"] in ("Língua Portuguesa", "Informática", "Contabilidade", "Raciocínio Lógico")
             or (q["subject"] == "Administração" and n in ATIVAR_ADMINISTRACAO))
    )
    if liberar:
        ativar.append(n)

head = (
    "with ed as (select t.id, t.discipline from public.syllabus_topics t join public.syllabus_editions e on e.id = t.edition_id "
    "where e.contest_name = 'Polícia Civil do Acre' and e.role_name = 'Oficial Investigador de Polícia' and e.contest_year = 2026)\n"
    "insert into public.board_exam_questions (id, board, contest_name, career_name, exam_year, exam_date, exam_type, item_number, subject, "
    "support_text, stem, options, official_answer, needs_visual, legal_review_required, state, career_category, source_url, answer_key_url, "
    "review_note, content_status, syllabus_topic_id) values\n"
)
for old in OUT.glob("pcro_agente_2022*.sql"):
    old.unlink()
half = [r for r in rows if int(re.search(r"'Tipo 1',(\d+),", r).group(1)) <= 45]
rest = [r for r in rows if r not in half]
for k, part in enumerate((half, rest), 1):
    (OUT / f"pcro_agente_2022_parte_{k}_de_2.sql").write_text(
        f"-- PC-RO 2022 (Cebraspe), Agente de Polícia, parte {k} de 2 ({len(part)} questões; sem Medicina Legal). Entram como under_review. Idempotente.\n"
        + head + ",\n".join(part) + "\non conflict do nothing;\n", encoding="utf-8")
ids = ",\n".join(f"'{uid(n)}'::uuid" for n in ativar)
(OUT / "ATIVAR_PCRO_2022_REVISADAS.sql").write_text(
    f"-- Libera só as {len(ativar)} questões de PC-RO 2022 com decisão individual: texto conferido contra uma segunda cópia da prova, "
    "gabarito definitivo igual ao oficial, sem figura, vinculadas ao edital e sem norma dependente de vigência.\n"
    f"-- Itens: {', '.join(map(str, ativar))}\n"
    "update public.board_exam_questions set content_status = 'active', verified_at = now(),\n"
    "  review_note = concat_ws(' ', review_note, 'Liberada em 11/12/2026 após conferência individual.')\n"
    f"where board = 'CEBRASPE' and exam_year = 2022 and career_name = {dq(CAREER)} and content_status = 'under_review'\n"
    f"  and id in (\n{ids}\n);\n", encoding="utf-8")
print(len(rows), "questões;", len(ativar), "para liberar:", ativar)
