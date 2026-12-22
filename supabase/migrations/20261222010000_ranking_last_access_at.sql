-- Ranking: hora exata do último acesso comprovado do aluno (entrada, visita, tempo ativo ou resposta),
-- mostrada no perfil. Mesma regra e mesma origem da data que a página inicial já usa (_ranking_last_access_at).
-- Só acrescenta uma função. Contas de administração continuam sem exibição, como em get_ranking_last_activity.
create or replace function public.get_ranking_last_access_at(_user uuid)
returns timestamptz language plpgsql stable security definer set search_path = public, pg_temp as $$
begin
  if auth.uid() is null then raise insufficient_privilege using message = 'Authentication required'; end if;
  if exists (select 1 from public.user_roles where user_id = _user and role = 'admin') then return null; end if;
  return public._ranking_last_access_at(_user);
end $$;
revoke all on function public.get_ranking_last_access_at(uuid) from public, anon;
grant execute on function public.get_ranking_last_access_at(uuid) to authenticated;
