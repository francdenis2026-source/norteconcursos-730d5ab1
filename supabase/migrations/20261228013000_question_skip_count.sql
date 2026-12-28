-- Quantos alunos pularam a questão e ainda não a responderam. Só o número, sem identificar ninguém:
-- question_skips continua fechada (cada aluno lê apenas os próprios pulos).
create or replace function public.get_question_skip_count(p_question_id uuid, p_question_source text)
returns integer
language sql
stable
security definer
set search_path = ''
as $$
  select count(distinct s.user_id)::int
  from public.question_skips s
  where s.question_id = p_question_id and s.question_source = p_question_source
    and not exists (
      select 1 from public.question_training_responses r
      where r.user_id = s.user_id and r.question_id = s.question_id and r.question_source = s.question_source
    )
$$;
revoke all on function public.get_question_skip_count(uuid, text) from public, anon;
grant execute on function public.get_question_skip_count(uuid, text) to authenticated;
