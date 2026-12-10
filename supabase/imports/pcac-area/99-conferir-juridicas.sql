-- Resultado esperado: total = 562, sem_topico = 0, sem_base_legal = 0.
select count(*) as total, count(*) filter (where syllabus_topic_id is null) as sem_topico,
       count(*) filter (where law_version_checked_at is null or legal_basis = '[]'::jsonb) as sem_base_legal
from public.board_exam_questions where contest_name = $q$PC-AC 2026 — questão autoral$q$ and content_status = 'active' and subject in ('Direito Constitucional','Direito Administrativo','Direito Penal e Processual Penal','Legislação Institucional');
