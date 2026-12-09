-- Ranking: data da última resposta do aluno (somente o dia, sem horário), exibida de forma discreta no perfil.

-- 1) Último dia em que o aluno respondeu algo (treinador, simulados ou estudo PC-AC), no fuso do Acre.
create or replace function public._ranking_last_activity(_uid uuid)
returns date language sql stable security definer set search_path = public as $$
  select (max(at) at time zone 'America/Rio_Branco')::date
  from (
    select max(t.created_at) as at from public.question_training_responses t
      where t.user_id = _uid and t.selected_answer is not null
    union all
    select max(a.finished_at) from public.simulator_attempts a
      where a.user_id = _uid and a.finished_at is not null
    union all
    select max(p.answered_at) from public.pcac_study_responses p where p.user_id = _uid
  ) x;
$$;
revoke all on function public._ranking_last_activity(uuid) from public, anon, authenticated;

-- 2) Perfil no ranking (usuário logado).
create or replace function public.get_ranking_last_activity(_user uuid)
returns date language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is null then raise insufficient_privilege using message = 'Authentication required'; end if;
  if exists (select 1 from public.user_roles where user_id = _user and role = 'admin') then return null; end if;
  return public._ranking_last_activity(_user);
end $$;
revoke all on function public.get_ranking_last_activity(uuid) from public, anon;
grant execute on function public.get_ranking_last_activity(uuid) to authenticated;

-- 3) Cache da homepage passa a guardar a data.
alter table public.ranking_strengths_cache add column if not exists last_activity date;

create or replace function public.refresh_ranking_strengths_cache()
returns void language plpgsql volatile security definer set search_path = public as $$
begin
  if not pg_try_advisory_xact_lock(hashtext('ranking_strengths_cache')) then return; end if;
  delete from public.ranking_strengths_cache;
  insert into public.ranking_strengths_cache (rank_position, user_id, strengths, subjects, last_activity)
  with scores as (
    select p.id as user_id, coalesce(e.qp,0) qp, coalesce(e.sp,0) sp, coalesce(e.fp,0) fp, coalesce(e.ep,0) ep,
           coalesce(e.qn,0) qn, coalesce(e.qc,0) qc
    from public.profiles p left join public.score_events() e on e.user_id = p.id
    where not exists (select 1 from public.user_roles ur where ur.user_id = p.id and ur.role = 'admin')
  ), ranked as (
    select s.user_id, rank() over (order by (s.qp+s.sp+s.fp+s.ep) desc, coalesce(s.qc::numeric/nullif(s.qn,0),-1) desc,
                                    s.qc desc, s.qn desc, s.sp desc) as pos
    from scores s where s.qp+s.sp+s.fp+s.ep > 0
  ), top4 as materialized (
    select user_id, pos from ranked order by pos, user_id limit 4
  )
  select t.pos, t.user_id, public._ranking_strengths_of(t.user_id, 3), public._ranking_subjects_of(t.user_id),
         public._ranking_last_activity(t.user_id)
  from top4 t;
end $$;
revoke all on function public.refresh_ranking_strengths_cache() from public, anon, authenticated;

drop function if exists public.get_public_ranking_strengths();
create function public.get_public_ranking_strengths()
returns table(rank_position bigint, strengths jsonb, subjects jsonb, last_activity date)
language plpgsql volatile security definer set search_path = public as $$
declare _age interval;
begin
  select now() - max(updated_at) into _age from public.ranking_strengths_cache;
  if _age is null or _age > interval '10 minutes' then
    begin
      perform public.refresh_ranking_strengths_cache();
    exception when others then
      null;
    end;
  end if;
  return query select c.rank_position, c.strengths, c.subjects, c.last_activity
    from public.ranking_strengths_cache c order by c.rank_position, c.user_id;
end $$;
revoke all on function public.get_public_ranking_strengths() from public, anon, authenticated;
grant execute on function public.get_public_ranking_strengths() to anon, authenticated;

select public.refresh_ranking_strengths_cache();
notify pgrst, 'reload schema';
