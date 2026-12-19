-- Exclusão definitiva de peças do Estudo visual: somente o dono da plataforma.
-- A peça removida deixa de ser exibida para todos os alunos; o registro guarda quem removeu e quando.
create table if not exists public.visual_piece_removals (
  piece_id text primary key,
  image_path text not null,
  back_path text,
  removed_by uuid references auth.users(id) on delete set null,
  removed_at timestamptz not null default now()
);

alter table public.visual_piece_removals enable row level security;

drop policy if exists "visual_piece_removals_read" on public.visual_piece_removals;
create policy "visual_piece_removals_read" on public.visual_piece_removals
  for select to anon, authenticated using (true);
-- Sem políticas de escrita: só a função abaixo (security definer) grava.

create or replace function public.remove_visual_piece(
  p_piece_id text,
  p_image_path text,
  p_back_path text default null
) returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if lower(coalesce(auth.jwt() ->> 'email', '')) <> 'francdenisbr@gmail.com' then
    raise exception 'Somente o dono da plataforma pode excluir peças.' using errcode = '42501';
  end if;
  if coalesce(trim(p_piece_id), '') = '' or coalesce(trim(p_image_path), '') = '' then
    raise exception 'Peça inválida.' using errcode = '22023';
  end if;
  insert into public.visual_piece_removals (piece_id, image_path, back_path, removed_by)
  values (p_piece_id, p_image_path, p_back_path, auth.uid())
  on conflict (piece_id) do nothing;
end;
$$;

revoke all on function public.remove_visual_piece(text, text, text) from public, anon;
grant execute on function public.remove_visual_piece(text, text, text) to authenticated;
