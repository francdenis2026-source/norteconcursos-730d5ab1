-- Catálogo leve do Treinador: índices de filtro e flag de explicação revisada.
--
-- Problema: abrir o Treinador baixava enunciado e explicação de dezenas de
-- milhares de questões (4 tabelas inteiras) só para montar filtros e sortear
-- uma sessão de ~20. O front agora baixa metadados leves e busca o texto só
-- das questões escolhidas, por id. official_exam_questions e
-- curated_question_catalog não tinham índice com exam_board, e subject só
-- aparecia atrás do ano nos índices de filtros.
--
-- Segurança (padrão do projeto): security definer + search_path vazio, anon
-- não executa, banco pessoal só via auth.uid(). A função devolve apenas
-- tabela+id das questões cuja explicação tem bloco "Exemplo:" (critério do
-- filtro "revisadas"), sem baixar explicação nenhuma no cliente.

create index if not exists idx_official_exam_questions_subject_board
  on public.official_exam_questions (subject, exam_board, id)
  where content_status = 'active' and official_answer <> 'X';

create index if not exists idx_curated_question_catalog_subject_board
  on public.curated_question_catalog (subject, exam_board, id)
  where content_status = 'active';

create or replace function public.get_reviewed_question_ids()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  _uid uuid := auth.uid();
begin
  if _uid is null then
    raise insufficient_privilege using message = 'Authentication required';
  end if;

  return coalesce((
    select jsonb_agg(to_jsonb(r))
    from (
      select 'official_exam_questions' as question_table, q.id
      from public.official_exam_questions q
      where q.content_status = 'active'
        and q.review_note ~* 'Exemplo( pr[aá]tico)?:'
      union all
      select 'curated_question_catalog', q.id
      from public.curated_question_catalog q
      where q.content_status = 'active'
        and q.explanation ~* 'Exemplo( pr[aá]tico)?:'
      union all
      select 'board_exam_questions', q.id
      from public.board_exam_questions q
      where q.content_status = 'active'
        and q.explanation ~* 'Exemplo( pr[aá]tico)?:'
      union all
      select 'question_bank', q.id
      from public.question_bank q
      where q.user_id = _uid and q.content_status = 'active'
        and q.explanation ~* 'Exemplo( pr[aá]tico)?:'
    ) r
  ), '[]'::jsonb);
end $$;

revoke all on function public.get_reviewed_question_ids() from public, anon;
grant execute on function public.get_reviewed_question_ids() to authenticated;

analyze public.official_exam_questions;
analyze public.curated_question_catalog;

notify pgrst, 'reload schema';
