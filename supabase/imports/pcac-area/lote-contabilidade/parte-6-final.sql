-- Parte final: tira de circulação 12 versões antigas e confere o total.
-- Versões antigas de 12 questões que tiveram o texto revisado (a versão nova entra acima): saem de circulação.
update public.board_exam_questions set content_status = 'obsolete'
where contest_name = $q$PC-AC 2026 — questão autoral$q$ and id in ('1ab0a24a-217b-b0b4-61c2-8a9f29324746'::uuid,'1feb50b0-47e1-fb60-9d38-87d8c6d72544'::uuid,'2258b50f-ff66-9499-52e1-dbfe9127baff'::uuid,'30e217ae-c123-f923-fdef-5aef9b1e92c0'::uuid,'5451286e-5b61-becd-9fcc-e03393964572'::uuid,'61c46c34-7a44-e3ac-4860-63ab34f666cf'::uuid,'ba244c96-ac5b-8270-9cb2-98ad095b3ad1'::uuid,'da2664da-50e7-7242-83d1-efb462648131'::uuid,'e050fc8a-2549-ea96-f6da-5831cdef20fe'::uuid,'e9e60e58-bfb0-56d7-facf-cf8a81c2bb9b'::uuid,'ec618e7e-c1f0-9171-8b48-2fb8261693e7'::uuid,'f2d2bf81-6e10-e037-4d8d-2d7d97c9f038'::uuid);

-- Conferir (esperado: total = 1211, sem_topico = 0)
select count(*) as total, count(*) filter (where syllabus_topic_id is null) as sem_topico
from public.board_exam_questions where contest_name = $q$PC-AC 2026 — questão autoral$q$ and content_status = 'active';
