-- Lote editorial PC-AC. As questões já se identificam como autorais no concurso, tipo, nota e URL.
-- Preserva tabela, IDs, gabaritos e estado de revisão. O gatilho recalcula as chaves de importação.
begin;
do $origem$
declare
  n integer;
  active_count integer;
  review_count integer;
  before_digest text;
  after_digest text;
  cohort uuid[];
begin
  select array_agg(id order by id), count(*), count(*) filter(where content_status='active'),
         count(*) filter(where content_status='under_review'),
         md5(string_agg((to_jsonb(b) - 'board' - 'import_content_key' - 'import_unique_key')::text, E'\n' order by id))
     into cohort,n,active_count,review_count,before_digest
  from public.board_exam_questions b
  where board='IDECAN' and contest_name='PC-AC 2026 — questão autoral' and exam_type='Autoral' and career_name='Oficial Investigador' and exam_year=2026 and review_note ilike '%autoral%' and source_url=answer_key_url and source_url in ('https://norteconcursos.xyz/dashboard/estudo-pc-acre','https://norteconcursos.xyz/dashboard/question-trainer');
  if n<>2849 or active_count<>2828 or review_count<>21 then raise exception 'Conjunto de autoria mudou: %',n; end if;
  update public.board_exam_questions set board='AUTORAL'
    where id=any(cohort) and board='IDECAN' and contest_name='PC-AC 2026 — questão autoral' and exam_type='Autoral' and career_name='Oficial Investigador' and exam_year=2026 and review_note ilike '%autoral%' and source_url=answer_key_url and source_url in ('https://norteconcursos.xyz/dashboard/estudo-pc-acre','https://norteconcursos.xyz/dashboard/question-trainer');
  get diagnostics n=row_count;
  if n<>2849 then raise exception 'Atualizações divergentes: %',n; end if;
  select count(*),md5(string_agg((to_jsonb(b) - 'board' - 'import_content_key' - 'import_unique_key')::text, E'\n' order by id))
  into n,after_digest from public.board_exam_questions b
  where id=any(cohort) and board='AUTORAL' and import_content_key is not null and import_unique_key=import_content_key;
  if n<>2849 or before_digest is distinct from after_digest then raise exception 'Dados originais ou chaves divergentes'; end if;
end $origem$;
commit;
