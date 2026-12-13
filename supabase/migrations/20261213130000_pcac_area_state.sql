-- Estado pessoal da área de estudo PC-AC (assuntos estudados, cronograma, marcações...) guardado por aluno.
create table if not exists public.pcac_area_state (
  user_id uuid not null references auth.users(id) on delete cascade,
  key text not null check (char_length(key) <= 40),
  value text not null check (char_length(value) <= 400000),
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);
alter table public.pcac_area_state enable row level security;

drop policy if exists "Students read own area state" on public.pcac_area_state;
create policy "Students read own area state" on public.pcac_area_state
  for select to authenticated using (user_id = auth.uid());
drop policy if exists "Students insert own area state" on public.pcac_area_state;
create policy "Students insert own area state" on public.pcac_area_state
  for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "Students update own area state" on public.pcac_area_state;
create policy "Students update own area state" on public.pcac_area_state
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "Students delete own area state" on public.pcac_area_state;
create policy "Students delete own area state" on public.pcac_area_state
  for delete to authenticated using (user_id = auth.uid());
