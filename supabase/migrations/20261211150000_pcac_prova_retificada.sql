-- Retificação do cronograma do Edital 001/2026 SEAD/PCAC (11/12/2026): prova objetiva e discursiva passa
-- de 24/01/2027 para 28/02/2027. Só altera linhas que ainda estão com a data antiga.
update public.contests
   set exam_date = '2027-02-28'
 where exam_date = '2027-01-24'
   and (agency ilike '%Pol_cia Civil do Acre%' or name ilike 'PC-AC 001/2026%');

update public.study_profiles
   set exam_date = '2027-02-28'
 where exam_date = '2027-01-24';
