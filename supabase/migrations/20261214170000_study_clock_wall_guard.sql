-- Tempo de estudo: impede contagem dupla quando o aluno usa mais de um aparelho/navegador ao mesmo tempo.
-- Cada usuário tem um "crédito de relógio": o total creditado nunca passa do tempo real decorrido.
-- Ex.: celular e computador abertos juntos por 1 h somam 1 h, não 2 h.
create table if not exists public.study_clock_credit (
  user_id uuid primary key references auth.users(id) on delete cascade,
  credited_until timestamptz not null
);
alter table public.study_clock_credit enable row level security;
-- Sem políticas: só as funções do servidor (security definer) leem e escrevem.

create or replace function public.study_heartbeat(
  _id uuid,
  _seconds integer,
  _discipline text default null,
  _topic text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  requested integer := least(greatest(coalesce(_seconds, 0), 0), 120);
  granted integer := 0;
  until_ts timestamptz;
begin
  if uid is null then return; end if;
  if requested > 0 then
    insert into public.study_clock_credit (user_id, credited_until)
    values (uid, now() - interval '2 hours')
    on conflict (user_id) do nothing;
    select credited_until into until_ts from public.study_clock_credit where user_id = uid for update;
    -- Envios atrasados (sem internet) valem até 2 h para trás.
    until_ts := greatest(until_ts, now() - interval '2 hours');
    granted := least(requested, greatest(0, floor(extract(epoch from (now() - until_ts)))::integer));
    update public.study_clock_credit
      set credited_until = until_ts + make_interval(secs => granted)
      where user_id = uid;
  end if;
  insert into public.study_sessions (id, user_id, active_seconds, discipline, topic)
  values (_id, uid, granted, nullif(trim(_discipline), ''), nullif(trim(_topic), ''))
  on conflict (id) do update
    set active_seconds = public.study_sessions.active_seconds + granted,
        last_seen_at = now(),
        discipline = coalesce(nullif(trim(_discipline), ''), public.study_sessions.discipline),
        topic = coalesce(nullif(trim(_topic), ''), public.study_sessions.topic)
    where public.study_sessions.user_id = uid;
end $$;
revoke all on function public.study_heartbeat(uuid, integer, text, text) from public, anon;
grant execute on function public.study_heartbeat(uuid, integer, text, text) to authenticated;

-- A versão antiga (2 parâmetros) contornaria a regra: sai. O site já usa a de 4 parâmetros.
drop function if exists public.study_heartbeat(uuid, integer);

-- Correção do histórico: em cada dia, o tempo de um aluno não pode passar do tempo real
-- coberto pelas suas sessões (união dos intervalos início → último sinal, +2 min de folga).
-- Quando passa (aparelhos simultâneos), cada sessão do dia é reduzida na mesma proporção.
with s as (
  select id, user_id, study_date, started_at, greatest(last_seen_at, started_at) + interval '2 minutes' as ended_at, active_seconds
  from public.study_sessions
),
ordered as (
  select *, max(ended_at) over (partition by user_id, study_date order by started_at, id
                                rows between unbounded preceding and 1 preceding) as prev_end
  from s
),
grouped as (
  select *, sum(case when prev_end is null or started_at > prev_end then 1 else 0 end)
              over (partition by user_id, study_date order by started_at, id) as grp
  from ordered
),
islands as (
  select user_id, study_date, grp, extract(epoch from max(ended_at) - min(started_at)) as secs
  from grouped group by user_id, study_date, grp
),
wall as (
  select user_id, study_date, least(sum(secs), 86400) as wall_secs
  from islands group by user_id, study_date
),
totals as (
  select s.user_id, s.study_date, sum(s.active_seconds) as total, w.wall_secs
  from s join wall w using (user_id, study_date)
  group by s.user_id, s.study_date, w.wall_secs
  having sum(s.active_seconds) > w.wall_secs
)
update public.study_sessions ss
set active_seconds = floor(ss.active_seconds * (t.wall_secs / t.total))::integer
from totals t
where ss.user_id = t.user_id and ss.study_date = t.study_date;
