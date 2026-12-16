import random, sys, importlib, datetime, json
"""Gera a migração de ampliação do banco de questões (autorais, estilo IDECAN)."""
mods = sys.argv[2:]
tag = sys.argv[1]
rows = []
for m in mods:
    rows += importlib.import_module(m).Q
rng = random.Random(tag)
LET = "ABCDE"
out = []
cnt = {}
for row in rows:
    disc, topic, support, stem, opts, ans, why, tip = row[:8]
    basis = row[8] if len(row) > 8 else []
    assert len(opts) == 5 and ans in LET, (topic, stem[:40])
    idx = LET.index(ans)
    order = list(range(5)); rng.shuffle(order)
    new = [opts[i] for i in order]
    nans = LET[order.index(idx)]
    cnt[disc] = cnt.get(disc, 0) + 1
    key = f"pcac26-ampl-{tag}-{len(out)+1:03d}"
    body = f"{support}\n\n{stem}\n" + "\n".join(f"{LET[i]}) {o}" for i, o in enumerate(new))
    expl = f"Gabarito: {nans}. {why}\n\nMacete: {tip}"
    diff = ["fácil", "média", "média", "difícil"][len(out) % 4]
    out.append(f"  ('{key}', $s${disc}$s$, $s${topic}$s$, $q${body}$q$, '{nans}', $e${expl}$e$, $j${json.dumps(basis, ensure_ascii=False)}$j$::jsonb, '{diff}', $t${topic}$t$)")
sql = f"""-- PC-AC 2026 (IDECAN) - Ampliação '{tag}': {len(out)} questões autorais de treino por conteúdo do edital (Oficial Investigador).
-- Enunciados originais, no estilo da banca e dos assuntos recorrentes nas provas de Polícia Civil (nenhum texto de prova copiado).
-- Vinculadas ao edital via syllabus_topics; subtópico e 'tested_topic' = conteúdo do painel. Idempotente: não reinsere a mesma chave.
begin;

with edition as (
  select e.id as edition_id, e.source_id
  from public.syllabus_editions e
  where e.contest_name = 'Polícia Civil do Acre' and e.role_name = 'Oficial Investigador de Polícia' and e.contest_year = 2026
  limit 1
),
q(external_item_key, discipline, subtopic, question_text, official_answer, explanation, legal_basis, difficulty, tested_topic) as (values
""" + ",\n".join(out) + """
)
insert into public.curated_question_catalog
  (source_id, syllabus_topic_id, external_item_key, contest_name, contest_year, career_name, exam_board, subject, subtopic, question_text, official_answer, explanation, legal_basis, difficulty, content_status, is_original, law_version_checked_at, tested_topic)
select ed.source_id,
       (select t.id from public.syllabus_topics t where t.edition_id = ed.edition_id and (t.discipline = q.discipline or t.discipline like q.discipline || ' (%') order by t.topic_order limit 1),
       q.external_item_key, 'Polícia Civil do Acre', 2026, 'Oficial Investigador de Polícia', 'IDECAN', q.discipline, q.subtopic,
       q.question_text, q.official_answer, q.explanation, q.legal_basis, q.difficulty, 'active', true, now(), q.tested_topic
from q cross join edition ed
where ed.source_id is not null
  and exists (select 1 from public.syllabus_topics t where t.edition_id = ed.edition_id and (t.discipline = q.discipline or t.discipline like q.discipline || ' (%'))
  and not exists (select 1 from public.curated_question_catalog c where c.source_id = ed.source_id and c.external_item_key = q.external_item_key);

commit;
"""
open(sys.argv[0].replace("build.py", f"out_{tag}.sql"), "w").write(sql)
print(cnt, len(out))
