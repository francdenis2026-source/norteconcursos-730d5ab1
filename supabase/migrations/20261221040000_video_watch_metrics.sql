-- Métricas de vídeo assistido: cada videoaula aberta na Videoteca (/dashboard/media) envia um
-- "batimento" com os segundos realmente assistidos (aba visível, vídeo tocando, aluno não ocioso
-- — mesmo critério do relógio de estudo em study_sessions). O servidor soma por vídeo e por dia;
-- o aluno não escreve na tabela diretamente.
create table if not exists public.video_watch_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  video_id text not null,
  title text,
  subject text,
  topic text,
  study_date date not null default public.get_current_acre_date(),
  watched_seconds integer not null default 0,
  last_seen_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (user_id, video_id, study_date)
);
create index if not exists video_watch_sessions_user_idx
  on public.video_watch_sessions (user_id, study_date desc);
alter table public.video_watch_sessions enable row level security;

drop policy if exists "Users read own video watch sessions" on public.video_watch_sessions;
create policy "Users read own video watch sessions" on public.video_watch_sessions
  for select to authenticated using (auth.uid() = user_id);

-- Envia segundos assistidos de um vídeo (capados em 60 por chamada; o navegador bate a cada ~15 s).
create or replace function public.video_watch_heartbeat(
  _video_id text,
  _title text,
  _subject text,
  _topic text,
  _seconds integer
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  secs integer := least(greatest(coalesce(_seconds, 0), 0), 60);
begin
  if uid is null or _video_id is null or trim(_video_id) = '' or secs <= 0 then
    return;
  end if;
  insert into public.video_watch_sessions (user_id, video_id, title, subject, topic, watched_seconds)
  values (
    uid,
    trim(_video_id),
    nullif(trim(coalesce(_title, '')), ''),
    nullif(trim(coalesce(_subject, '')), ''),
    nullif(trim(coalesce(_topic, '')), ''),
    secs
  )
  on conflict (user_id, video_id, study_date) do update
    set watched_seconds = public.video_watch_sessions.watched_seconds + secs,
        last_seen_at = now(),
        title = coalesce(nullif(trim(coalesce(_title, '')), ''), public.video_watch_sessions.title),
        subject = coalesce(nullif(trim(coalesce(_subject, '')), ''), public.video_watch_sessions.subject),
        topic = coalesce(nullif(trim(coalesce(_topic, '')), ''), public.video_watch_sessions.topic)
    where public.video_watch_sessions.user_id = uid;
end $$;
revoke all on function public.video_watch_heartbeat(text, text, text, text, integer) from public;
grant execute on function public.video_watch_heartbeat(text, text, text, text, integer) to authenticated;

-- Métricas do aluno logado para o Dashboard: tempo assistido, vídeos distintos, disciplinas e
-- série diária dos últimos 90 dias, mais os vídeos assistidos mais recentemente.
create or replace function public.get_student_video_metrics()
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  today date := public.get_current_acre_date();
  win_from date := today - 89;
  r jsonb;
begin
  if uid is null then
    return null;
  end if;
  select jsonb_build_object(
    'version', 1,
    'window_days', 90,
    'total_seconds', coalesce(sum(watched_seconds) filter (where study_date >= win_from), 0),
    'today_seconds', coalesce(sum(watched_seconds) filter (where study_date = today), 0),
    'videos_count', (
      select count(distinct video_id) from public.video_watch_sessions
      where user_id = uid and study_date >= win_from
    ),
    'by_subject', coalesce((
      select jsonb_agg(t order by t.seconds desc) from (
        select coalesce(subject, 'Sem disciplina identificada') as subject,
               sum(watched_seconds)::int as seconds,
               count(distinct video_id)::int as videos
        from public.video_watch_sessions
        where user_id = uid and study_date >= win_from
        group by coalesce(subject, 'Sem disciplina identificada')
      ) t
    ), '[]'::jsonb),
    'by_day', coalesce((
      select jsonb_agg(jsonb_build_object('study_date', d.study_date, 'seconds', d.seconds) order by d.study_date) from (
        select study_date, sum(watched_seconds)::int as seconds
        from public.video_watch_sessions
        where user_id = uid and study_date >= win_from
        group by study_date
      ) d
    ), '[]'::jsonb),
    'recent', coalesce((
      select jsonb_agg(t order by t.last_seen_at desc) from (
        select video_id, title, subject, topic, watched_seconds as seconds, last_seen_at
        from public.video_watch_sessions
        where user_id = uid
        order by last_seen_at desc
        limit 8
      ) t
    ), '[]'::jsonb)
  ) into r
  from public.video_watch_sessions
  where user_id = uid;
  return r;
end $$;
revoke all on function public.get_student_video_metrics() from public;
grant execute on function public.get_student_video_metrics() to authenticated;
