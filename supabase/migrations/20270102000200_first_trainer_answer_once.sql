-- Registra a primeira resposta do painel e das aulas na mesma transação.
-- A trava usa a identidade de equivalência já utilizada pelo gatilho do histórico.
create or replace function public.save_first_trainer_answer(
  p_id uuid, p_table text, p_source text, p_question uuid,
  p_selected text, p_seconds integer default 0,
  p_contest text default null, p_subject text default null, p_topic text default null
) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  equivalents uuid[];
  prior public.question_first_answers%rowtype;
  candidate record;
  saved_correct boolean;
begin
  if uid is null then raise insufficient_privilege using message = 'Sessão necessária'; end if;
  if p_table not in ('board_exam_questions','official_exam_questions','curated_question_catalog','question_bank')
     or p_selected is null or p_selected !~ '^[A-E]$' then
    raise exception 'Referência ou alternativa inválida';
  end if;
  select * into candidate from public.question_origin_candidates(p_source, p_question) c
    where c.question_table = p_table;
  if not found then raise exception 'Question origin is missing or ambiguous'; end if;
  if p_table = 'question_bank' and not exists (
    select 1 from public.question_bank where id=p_question and user_id=uid
  ) then raise insufficient_privilege using message = 'Question owner mismatch'; end if;
  equivalents := public.question_equivalent_ids(p_table, p_question);
  perform pg_advisory_xact_lock(hashtextextended(
    uid::text || ':' || p_table || ':' || (select min(x::text) from unnest(equivalents) x), 0));
  select * into prior from public.question_first_answers
    where user_id=uid and question_table=p_table and question_id=any(equivalents)
    order by answered_at limit 1;
  if found then
    return jsonb_build_object('selected',prior.selected_answer,'isCorrect',prior.is_correct,'previous',true);
  end if;
  insert into public.question_training_responses
    (id,user_id,question_id,question_source,question_table,selected_answer,official_answer,
     is_correct,asked_for_help,response_seconds,contest_name,subject,topic)
  values (p_id,uid,p_question,p_source,p_table,p_selected,candidate.official_answer,
          p_selected=candidate.official_answer,false,greatest(0,coalesce(p_seconds,0)),p_contest,p_subject,p_topic)
  returning is_correct into saved_correct;
  return jsonb_build_object('selected',p_selected,'isCorrect',saved_correct,'previous',false);
end $$;
revoke all on function public.save_first_trainer_answer(uuid,text,text,uuid,text,integer,text,text,text) from public, anon;
grant execute on function public.save_first_trainer_answer(uuid,text,text,uuid,text,integer,text,text,text) to authenticated;
