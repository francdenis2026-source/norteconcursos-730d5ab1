-- Lista de códigos curtos para a página "Códigos das questões" (somente alunos logados).
-- Devolve um único JSON (evita o limite de 1000 linhas da API): disciplina, assunto, código e
-- começo do enunciado. Nunca devolve gabarito nem explicação. Só questões ativas.
create or replace function public.list_question_codes()
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select case when auth.uid() is null then '[]'::jsonb else coalesce(jsonb_agg(jsonb_build_array(r.subject, r.topic, r.code, r.preview) order by r.subject, r.topic nulls last, r.preview), '[]'::jsonb) end
  from (
    select q.subject, nullif(btrim(q.tested_topic), '') as topic, 'NC-' || c.code as code,
           left(regexp_replace(q.stem, '\s+', ' ', 'g'), 140) as preview
    from public.board_exam_questions q
    join public.question_short_codes c on c.question_table = 'board_exam_questions' and c.question_id = q.id
    where q.content_status = 'active' and q.official_answer <> 'X'
    union all
    select q.subject, null, 'NC-' || c.code, left(regexp_replace(q.question_text, '\s+', ' ', 'g'), 140)
    from public.official_exam_questions q
    join public.question_short_codes c on c.question_table = 'official_exam_questions' and c.question_id = q.id
    where q.content_status = 'active' and q.official_answer <> 'X'
    union all
    select q.subject, nullif(btrim(q.subtopic), ''), 'NC-' || c.code, left(regexp_replace(q.question_text, '\s+', ' ', 'g'), 140)
    from public.curated_question_catalog q
    join public.question_short_codes c on c.question_table = 'curated_question_catalog' and c.question_id = q.id
    where q.content_status = 'active'
  ) r
$$;
revoke all on function public.list_question_codes() from public, anon;
grant execute on function public.list_question_codes() to authenticated;
