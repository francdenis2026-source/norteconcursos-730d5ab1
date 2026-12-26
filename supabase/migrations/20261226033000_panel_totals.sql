-- Totais prontos do Painel do Investigador: aparecem junto com a tela, enquanto a lista de questões carrega.
-- Só cria coisas novas. Não lê, altera nem apaga questões, respostas ou contas. Pode rodar de novo sem duplicar.
begin;

create table if not exists public.panel_totals (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  constraint panel_totals_data_object check (jsonb_typeof(data) = 'object'),
  constraint panel_totals_data_size check (octet_length(data::text) <= 8192)
);

-- Cada aluno só lê e grava a própria linha.
alter table public.panel_totals enable row level security;
revoke all on public.panel_totals from anon, authenticated;
grant select, insert, update on public.panel_totals to authenticated;

drop policy if exists panel_totals_select_own on public.panel_totals;
create policy panel_totals_select_own on public.panel_totals
  for select to authenticated using (user_id = (select auth.uid()));
drop policy if exists panel_totals_insert_own on public.panel_totals;
create policy panel_totals_insert_own on public.panel_totals
  for insert to authenticated with check (user_id = (select auth.uid()));
drop policy if exists panel_totals_update_own on public.panel_totals;
create policy panel_totals_update_own on public.panel_totals
  for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- Devolve os totais do próprio aluno. Quem ainda não tem recebe só a quantidade de questões por
-- disciplina, tirada da linha do administrador, sem as respostas nem a identificação dele.
create or replace function public.get_panel_totals()
returns jsonb
language sql stable security definer
set search_path = ''
as $$
  select coalesce(
    (select jsonb_build_object('own', true, 'data', t.data)
       from public.panel_totals t
      where t.user_id = auth.uid()),
    (select jsonb_build_object('own', false, 'data',
              (select jsonb_object_agg(d.key, jsonb_build_object('t', d.value -> 't', 'h', d.value -> 'h'))
                 from jsonb_each(t.data) d
                where jsonb_typeof(d.value) = 'object'))
       from public.panel_totals t
      where auth.uid() is not null and public.has_role(t.user_id, 'admin')
      order by t.updated_at desc
      limit 1)
  );
$$;
revoke all on function public.get_panel_totals() from public, anon;
grant execute on function public.get_panel_totals() to authenticated;

notify pgrst, 'reload schema';
commit;
