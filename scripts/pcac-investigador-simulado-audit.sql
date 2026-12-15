-- Norte Concursos: seleção auditável PC-AC Oficial Investigador.
-- Consulta somente leitura. 24 básicas + 16 jurídicas + 60 específicas.
-- A distribuição de 10 questões por específica é cenário de treinamento,
-- NÃO distribuição oficial individual; ajustar quando necessário.
-- Preserva o acervo em revisão, não publica registros nem prevê o gabarito.
with quota(discipline, n, weight) as (
  values
  ('Língua Portuguesa',6,1), ('Noções de Informática',8,1),
  ('Raciocínio Lógico',6,1), ('Realidade do Estado do Acre',4,1),
  ('Noções de Direito Penal e Processual Penal',6,1),
  ('Legislação Institucional',4,1), ('Noções de Direito Constitucional',3,1),
  ('Noções de Direito Administrativo',3,1),
  ('Análise de Dados e Informações',10,2), ('Arquivologia',10,2),
  ('Contabilidade Geral e Análise Financeira',10,2), ('Estatística',10,2),
  ('Noções de Administração',10,2), ('Tecnologia da Informação e Segurança da Informação',10,2)
), topics as (
  select t.id,t.discipline,t.block_name
  from syllabus_topics t join syllabus_editions e on e.id=t.edition_id
  where e.contest_name='Polícia Civil do Acre' and e.role_name='Oficial Investigador de Polícia'
    and e.contest_year=2026 and e.exam_board='IDECAN' and e.status='active' and t.content_status='current'
), pool as (
  select b.id,b.board,b.contest_name,b.career_name,b.exam_year,b.item_number,t.discipline,t.block_name,
    coalesce(nullif(trim(b.tested_topic),''),'Sem assunto individualizado') topic,
    case when b.board='AUTORAL' or b.contest_name ilike '%autoral%' then 3
      when b.board='IDECAN' and b.contest_name~'^PC (SC|CE) -' then 0
      when b.board='IDECAN' then 1 else 2 end origin_priority,
    regexp_replace(lower(b.stem),'[^[:alnum:]]','','g') stem_key,
    (select array_agg(regexp_replace(lower(value),'[^[:alnum:]]','','g') order by regexp_replace(lower(value),'[^[:alnum:]]','','g')) from jsonb_each_text(b.options)) option_key
  from board_exam_questions b join topics t on t.id=b.syllabus_topic_id
  join quota q on q.discipline=t.discipline
  where b.content_status='active' and b.official_answer in ('A','B','C','D','E')
    and nullif(trim(b.stem),'') is not null and jsonb_typeof(b.options)='object'
    and b.options ?& array['A','B','C','D','E']
    and not exists(select 1 from jsonb_each_text(b.options) where nullif(trim(value),'') is null)
    and not exists(select 1 from jsonb_each_text(b.options) group by regexp_replace(lower(value),'[[:space:]]+','','g') having count(*)>1)
    and (not b.needs_visual or coalesce(cardinality(b.figure_urls),0)>0)
    and (not b.legal_review_required or b.law_version_checked_at is not null)
), dedup as (
  select distinct on(stem_key,option_key) * from pool
  order by stem_key,option_key,origin_priority,exam_year desc,id
), diverse as (
  select *,row_number() over(partition by discipline,origin_priority,topic order by exam_year desc,id) topic_round
  from dedup
), ranked as (
  select *,row_number() over(partition by discipline order by origin_priority,topic_round,exam_year desc,id) pos
  from diverse
), selected as (
  select r.id,r.discipline,r.block_name,r.board,r.contest_name,r.career_name,r.exam_year,r.item_number,r.topic,q.weight,r.origin_priority,r.pos
  from ranked r join quota q using(discipline) where r.pos<=q.n
), validation as (
  select q.discipline,q.n expected,count(s.id) selected,coalesce(sum(s.weight),0) points
  from quota q left join selected s using(discipline) group by q.discipline,q.n
)
-- Saída: somente metadados e IDs de questões já ativas, não o conteúdo protegido.
select id,discipline,block_name,board,contest_name,career_name,exam_year,item_number,topic,weight,origin_priority,pos
from selected
where not exists (select 1 from validation where selected<>expected)
order by case block_name when 'Conhecimentos básicos' then 1 when 'Conhecimentos jurídicos' then 2 else 3 end,discipline,pos;
