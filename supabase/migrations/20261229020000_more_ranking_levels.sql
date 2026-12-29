-- Mais níveis no ranking: 13 no lugar de 5. Os cinco cortes antigos (0, 100, 300, 750 e 1500) continuam,
-- então ninguém perde nível. As estrelas seguem de 1 a 5 (limite de user_rank_profiles e das telas públicas).
-- Mesma tabela de RANKING_LEVELS em src/lib/rankingPage.ts.
create or replace function public.level_of(_points integer)
returns table(stars integer, level_name text, level_min integer, next_min integer)
language sql
immutable
set search_path to 'public', 'pg_temp'
as $function$
  select l.stars, l.name, l.min, l.next
  from (select v.min, v.stars, v.name, lead(v.min) over (order by v.min) as next from (values
    (0, 1, 'Aspirante'),
    (50, 1, 'Dedicado'),
    (100, 2, 'Competidor'),
    (200, 2, 'Persistente'),
    (300, 3, 'Avançado'),
    (500, 3, 'Veterano'),
    (750, 4, 'Especialista'),
    (1000, 4, 'Perito'),
    (1500, 5, 'Elite'),
    (2500, 5, 'Mestre'),
    (4000, 5, 'Grão-Mestre'),
    (6000, 5, 'Comandante'),
    (10000, 5, 'Lenda')
  ) as v(min, stars, name)) l
  where l.min <= greatest(coalesce(_points, 0), 0)
  order by l.min desc
  limit 1
$function$;
