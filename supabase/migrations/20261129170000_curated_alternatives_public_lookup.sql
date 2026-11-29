-- Consulta por código: questões autorais com alternativas A) a E) no texto passam a mostrar
-- as alternativas reais (antes exibia só Certo/Errado para toda questão do catálogo curado).
-- Quando o texto não tem alternativas A) B) ..., continua valendo Certo/Errado.

create or replace function public._curated_split(_text text, out stem text, out opts jsonb)
language plpgsql
immutable
set search_path = public
as $$
declare
  rest text;
  m text[];
  acc jsonb := '{}'::jsonb;
  n int := 0;
begin
  rest := substring(coalesce(_text, '') from '(?:^|\s)(A\)[\s\S]*)$');
  if rest is null then
    stem := _text;
    opts := null;
    return;
  end if;
  for m in select regexp_matches(rest, '([A-E])\)\s*([\s\S]*?)(?=\s+[A-E]\)|$)', 'g') loop
    acc := acc || jsonb_build_object(m[1], trim(m[2]));
    n := n + 1;
  end loop;
  if n < 2 then
    stem := _text;
    opts := null;
    return;
  end if;
  stem := trim(regexp_replace(_text, '(?:^|\s)A\)[\s\S]*$', ''));
  opts := acc;
end $$;

create or replace function public.get_public_question_by_code(p_code text)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  norm text := public._normalize_short_code(p_code);
  ref public.question_short_codes%rowtype;
  result jsonb;
begin
  if norm is null then return null; end if;
  select * into ref from public.question_short_codes where code = norm;
  if not found then return null; end if;

  if ref.question_table = 'board_exam_questions' then
    select jsonb_build_object(
      'code', 'NC-' || norm, 'kind', 'multiple_choice',
      'board', q.board, 'contest', q.contest_name, 'career', q.career_name, 'year', q.exam_year,
      'subject', q.subject, 'support_text', q.support_text, 'stem', q.stem, 'options', q.options,
      'needs_visual', q.needs_visual)
    into result from public.board_exam_questions q
    where q.id = ref.question_id and q.content_status = 'active' and q.official_answer <> 'X'
      and not (q.legal_review_required and q.law_version_checked_at is null);
  elsif ref.question_table = 'official_exam_questions' then
    select jsonb_build_object(
      'code', 'NC-' || norm, 'kind', 'certo_errado',
      'board', q.exam_board, 'contest', q.contest_name, 'career', q.career_name, 'year', q.exam_year,
      'subject', q.subject, 'support_text', null, 'stem', q.question_text, 'options', '{"C":"Certo","E":"Errado"}'::jsonb,
      'needs_visual', false)
    into result from public.official_exam_questions q
    where q.id = ref.question_id and q.content_status = 'active' and q.official_answer <> 'X'
      and not (q.legal_review_required and not coalesce(q.legal_audit_completed, false));
  else
    select jsonb_build_object(
      'code', 'NC-' || norm,
      'kind', case when sp.opts is null then 'certo_errado' else 'multiple_choice' end,
      'board', q.exam_board, 'contest', q.contest_name, 'career', q.career_name, 'year', q.contest_year,
      'subject', q.subject, 'support_text', null, 'stem', sp.stem,
      'options', coalesce(sp.opts, '{"C":"Certo","E":"Errado"}'::jsonb),
      'needs_visual', false)
    into result from public.curated_question_catalog q
    cross join lateral public._curated_split(q.question_text) sp
    where q.id = ref.question_id and q.content_status = 'active';
  end if;
  return result;
end $$;
