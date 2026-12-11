-- Questões puladas no treinador. Tabela separada de question_training_responses para não
-- distorcer acertos, ranking nem limite diário: pular não é responder.
create table if not exists public.question_skips (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id uuid not null,
  question_source text not null check (question_source in ('official','curated','personal')),
  question_table text,
  contest_name text,
  subject text,
  topic text,
  seconds_before_skip integer not null default 0 check (seconds_before_skip >= 0 and seconds_before_skip < 86400),
  created_at timestamptz not null default now()
);
create index if not exists question_skips_user_created_idx on public.question_skips (user_id, created_at desc);
create index if not exists question_skips_question_idx on public.question_skips (question_source, question_id);
alter table public.question_skips enable row level security;
drop policy if exists "Users manage own question skips" on public.question_skips;
create policy "Users manage own question skips" on public.question_skips
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Admins read question skips" on public.question_skips;
create policy "Admins read question skips" on public.question_skips
  for select to authenticated using (public.has_role(auth.uid(), 'admin'));
