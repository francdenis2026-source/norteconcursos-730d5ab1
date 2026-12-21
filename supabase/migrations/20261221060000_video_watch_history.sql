-- Histórico de vídeos assistidos (data, horário e aula de cada sessão), com filtro de período,
-- para a aba "Vídeos" do Dashboard. Usa os mesmos registros de public.video_watch_sessions
-- (1 linha por aluno+vídeo+dia): cada linha já guarda quando começou (created_at) e o último
-- batimento (last_seen_at), que servem como início e fim aproximados da sessão daquele dia.
create or replace function public.get_student_video_history(_days integer default 30, _limit integer default 200)
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(jsonb_agg(t order by t.study_date desc, t.ended_at desc), '[]'::jsonb)
  from (
    select
      video_id,
      title,
      subject,
      topic,
      study_date,
      watched_seconds as seconds,
      created_at as started_at,
      last_seen_at as ended_at
    from public.video_watch_sessions
    where user_id = auth.uid()
      and study_date >= public.get_current_acre_date() - greatest(1, least(coalesce(_days, 30), 3650)) + 1
    order by study_date desc, last_seen_at desc
    limit greatest(1, least(coalesce(_limit, 200), 500))
  ) t
$$;
revoke all on function public.get_student_video_history(integer, integer) from public;
grant execute on function public.get_student_video_history(integer, integer) to authenticated;
