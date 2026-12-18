-- Estado de estudo dos materiais por aluno (lidos, progresso de leitura, respostas das questões dos
-- materiais e bateria Certo/Errado), para acompanhar o aluno em todos os aparelhos.
-- Só acrescenta objetos: nenhuma tabela existente é alterada e nenhum dado é apagado.
begin;

create table if not exists public.student_study_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint student_study_state_data_object check (jsonb_typeof(data) = 'object'),
  constraint student_study_state_data_size check (pg_column_size(data) <= 1048576)
);

-- Tabela nova: a segurança por linha é ligada na criação (só o próprio aluno lê e grava).
alter table public.student_study_state enable row level security;

do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'student_study_state' and policyname = 'student_study_state_select_own') then
    create policy "student_study_state_select_own" on public.student_study_state
  for select to authenticated using (user_id = auth.uid());
  end if;
end $$;

do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'student_study_state' and policyname = 'student_study_state_insert_own') then
    create policy "student_study_state_insert_own" on public.student_study_state
  for insert to authenticated with check (user_id = auth.uid());
  end if;
end $$;

do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'student_study_state' and policyname = 'student_study_state_update_own') then
    create policy "student_study_state_update_own" on public.student_study_state
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
  end if;
end $$;

revoke all on public.student_study_state from anon;
grant select, insert, update on public.student_study_state to authenticated;

commit;
