-- Registro no repositório da migração complementar "student_study_state_security_timestamp",
-- já aplicada no banco em 18/12/2026. Idempotente: se rodar de novo, não duplica nada nem apaga dados.
-- - O aluno não tem permissão de excluir (DELETE/TRUNCATE) nem acesso anônimo.
-- - updated_at é atualizado pelo banco em toda gravação (base da concorrência otimista do app).
begin;

revoke delete, truncate on public.student_study_state from authenticated;
revoke all on public.student_study_state from anon;

create or replace function public.student_study_state_touch_updated_at()
returns trigger language plpgsql set search_path = public, pg_temp as $$
begin
  new.updated_at := clock_timestamp();
  return new;
end $$;

do $$ begin
  if not exists (
    select 1 from pg_trigger
    where tgrelid = 'public.student_study_state'::regclass and tgname = 'student_study_state_touch_updated_at'
  ) then
    create trigger student_study_state_touch_updated_at
      before insert or update on public.student_study_state
      for each row execute function public.student_study_state_touch_updated_at();
  end if;
end $$;

commit;
