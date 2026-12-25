-- Art. 144 como cai na prova da PC-AC: o edital é de 05/11/2026 e o item 11.5.5 não cobra lei posterior.
-- A EC 142/2026 é de 03/12/2026. Desfaz a parte da EC 142 do SQL de 24/12 e tira do treino 21 questões que só cobram a regra nova.
-- Nada é apagado: as questões ficam guardadas "em revisão", e as respostas dos alunos continuam. Pode rodar mais de uma vez.
begin;

update public.board_exam_questions set content_status = 'under_review'
where exam_type = 'Autoral' and content_status = 'active' and id in (
  'aca69965-a3bd-c2c7-c107-7cf339b7f106',
  '19f845d8-a96d-edd0-0aae-33a8b2144efa',
  '5e4e3f7c-e7d0-3114-d569-adcf15d04ab6',
  'fd5205e5-f97a-ec31-a61a-7aeb9ab0a2e7',
  'e45fbd9c-3430-d2f4-5154-2a343e18d9c8',
  'fa724928-7a7a-0a6b-621d-a829674a210a',
  '6f9b4e23-b6c7-77a3-02a1-9fed5ad5ff36',
  '91ea0f20-ddd5-be9d-a72a-61c248ccf2c9',
  'fca9a6a2-6684-744c-cb18-37b96369c5ae',
  '70c35670-499a-5def-004d-ad00b47bafe8',
  '93fa03f4-cb21-01ed-56c2-93ab4224b075',
  '61f8ed2f-b2e3-5af8-7f24-ec7dffec6725',
  'a4b055b0-1439-31c7-269a-64d99f2ec8d1',
  '2715ed79-7fd4-184c-0644-f26134a947cb',
  'bc2cd652-af6e-9c13-37fa-4225c0e98e7f',
  'ee54840a-28aa-eb29-b78d-abcb060a3eb0',
  'f7fe7e3d-4b4c-3164-ee71-593153576328',
  '87cf3de8-32db-9a07-1ca6-c4d672d62b04',
  '2674e980-dec3-7221-2047-70d157ac8486',
  '13647e4f-9575-fad7-0139-29be86d73d2b',
  '8114b802-0b64-86ca-b9a4-00f42029a4bd'
);

-- Polícia Federal: a resposta vale nos dois textos; sai só a menção à emenda
update public.board_exam_questions set
  explanation = replace(explanation, ', conforme redação dada pela EC 142/2026', '')
where id = 'cb229184-f7d2-b1fd-7bda-9805091f5999' and exam_type = 'Autoral';

-- Subordinação aos governadores: enunciado com o texto cobrado
update public.board_exam_questions set
  stem = 'Segundo o art. 144, § 6º, da CF, as polícias militares e os corpos de bombeiros militares, juntamente com as polícias civis e as polícias penais estaduais e distrital:',
  explanation = 'Passo 1: Art. 144, § 6º (redação da EC 104/2019): as polícias militares e os corpos de bombeiros militares, forças auxiliares e reserva do Exército, subordinam-se, juntamente com as polícias civis e as polícias penais estaduais e distrital, aos Governadores dos Estados, do Distrito Federal e dos Territórios. Resposta: E.

Macete: Estaduais (inclui polícias civis): subordinados ao Governador.'
where id = '67c3b02c-d755-456c-6a36-f8241cb0e3b9' and exam_type = 'Autoral';

-- Questão real de 2021: o gabarito oficial vale para esta prova
update public.board_exam_questions set
  explanation = 'Gabarito oficial: C. A Polícia Ferroviária Federal está no rol do art. 144 (inciso III) e, para a PC-AC 2026, continua valendo.

A EC 142/2026, de 03/12/2026, retirou esse órgão da lista, mas é posterior ao edital (item 11.5.5) e não cai nesta prova.'
where id = '35a6fe8e-abcd-5535-83c4-938547751832' and exam_type <> 'Autoral';

update public.curated_question_catalog set
  question_text = 'Comando:
Com base no art. 144 da Constituição Federal de 1988, assinale a alternativa correta.

(A) São órgãos da segurança pública a polícia federal, a polícia rodoviária federal, a polícia ferroviária federal, as polícias civis, as polícias militares e corpos de bombeiros militares, e as polícias penais federal, estaduais e distrital.
(B) A segurança pública é exercida exclusivamente pela polícia federal e pelas Forças Armadas, não competindo aos estados organizar corporações próprias.
(C) As guardas municipais integram o rol constitucional de órgãos de segurança pública em pé de igualdade com as polícias civis e militares.
(D) As polícias penais não integram o rol de órgãos de segurança pública previsto no art. 144 da Constituição Federal.
(E) Compete exclusivamente à União manter órgãos de segurança pública, cabendo aos estados apenas colaborar mediante convênio.',
  explanation = 'A alternativa correta é a A. O art. 144 da Constituição Federal enumera os órgãos de segurança pública, entre eles as polícias civis, responsáveis, ressalvada a competência da União, pelas funções de polícia judiciária e pela apuração de infrações penais nos respectivos estados. A alternativa B nega a existência das polícias estaduais; a C equipara indevidamente as guardas municipais (que têm competência mais restrita, ligada à proteção de bens, serviços e instalações municipais); a D é falsa, pois as polícias penais foram incluídas no rol pela EC nº 104/2019; e a E contraria a própria estrutura federativa da segurança pública.
Exemplo: a Polícia Civil do Acre integra esse rol constitucional, exercendo função de polícia judiciária no âmbito estadual.'
where id = 'abab3e07-fd56-42cf-8242-f6937f38d780' and is_original;

update public.curated_question_catalog set
  question_text = 'Conteúdo de apoio: Art. 144 da CF: a segurança pública é exercida para a preservação da ordem pública e da incolumidade das pessoas e do patrimônio, através dos seguintes órgãos: polícia federal; polícia rodoviária federal; polícia ferroviária federal; polícias civis; polícias militares e corpos de bombeiros militares; polícias penais federais, estaduais e distritais.

Entre os órgãos de segurança pública relacionados no art. 144 da Constituição Federal NÃO se inclui
A) as polícias civis.
B) as polícias penais.
C) a guarda portuária estadual.
D) a polícia ferroviária federal.
E) a polícia rodoviária federal.',
  explanation = 'Gabarito: C. As guardas municipais são previstas no §8º, mas a ''guarda portuária estadual'' não consta do rol.

Macete: Rol do art. 144: PF, PRF, PFF, PC, PM/CBM, polícias penais.'
where id = 'cac09f47-8197-4aa8-8386-e95f27d120e6' and is_original;

-- Questão real sobre a EC 104/2019: o comentário avisava da EC 142 como se valesse para esta prova
update public.board_exam_questions set
  explanation = 'Gabarito histórico E: a EC 104/2019 incluiu as polícias penais federal, estaduais e distrital no art. 144. Para a PC-AC 2026, é esse o texto que vale: a EC 142/2026, de 03/12/2026, mudou o art. 144 de novo, mas é posterior ao edital (item 11.5.5) e não cai nesta prova.'
where id = '948cdeca-cf4e-4fac-abbd-8b38e63fc373';

commit;

-- Conferência: "fora_do_treino" = 21, "corrigidas" = 5 e "ainda_com_ec142" = 0.
select
  (select count(*) from public.board_exam_questions where content_status <> 'active' and id in (
  'aca69965-a3bd-c2c7-c107-7cf339b7f106',
  '19f845d8-a96d-edd0-0aae-33a8b2144efa',
  '5e4e3f7c-e7d0-3114-d569-adcf15d04ab6',
  'fd5205e5-f97a-ec31-a61a-7aeb9ab0a2e7',
  'e45fbd9c-3430-d2f4-5154-2a343e18d9c8',
  'fa724928-7a7a-0a6b-621d-a829674a210a',
  '6f9b4e23-b6c7-77a3-02a1-9fed5ad5ff36',
  '91ea0f20-ddd5-be9d-a72a-61c248ccf2c9',
  'fca9a6a2-6684-744c-cb18-37b96369c5ae',
  '70c35670-499a-5def-004d-ad00b47bafe8',
  '93fa03f4-cb21-01ed-56c2-93ab4224b075',
  '61f8ed2f-b2e3-5af8-7f24-ec7dffec6725',
  'a4b055b0-1439-31c7-269a-64d99f2ec8d1',
  '2715ed79-7fd4-184c-0644-f26134a947cb',
  'bc2cd652-af6e-9c13-37fa-4225c0e98e7f',
  'ee54840a-28aa-eb29-b78d-abcb060a3eb0',
  'f7fe7e3d-4b4c-3164-ee71-593153576328',
  '87cf3de8-32db-9a07-1ca6-c4d672d62b04',
  '2674e980-dec3-7221-2047-70d157ac8486',
  '13647e4f-9575-fad7-0139-29be86d73d2b',
  '8114b802-0b64-86ca-b9a4-00f42029a4bd'
)) as fora_do_treino,
  (select count(*) from public.board_exam_questions where id in ('cb229184-f7d2-b1fd-7bda-9805091f5999', '67c3b02c-d755-456c-6a36-f8241cb0e3b9', '35a6fe8e-abcd-5535-83c4-938547751832') and stem || explanation !~ 'pela EC 142|redação da EC 142|CF \(EC 142')
  + (select count(*) from public.curated_question_catalog where id in ('abab3e07-fd56-42cf-8242-f6937f38d780', 'cac09f47-8197-4aa8-8386-e95f27d120e6') and question_text ~ 'ferroviária federal' and question_text !~ '142') as corrigidas,
  (select count(*) from public.board_exam_questions where exam_type = 'Autoral' and content_status = 'active' and stem || options::text ~ 'EC 142|Constitucional 142|144-A|144-B|8º-A|8º-B')
  + (select count(*) from public.curated_question_catalog where content_status = 'active' and question_text ~ 'EC 142|Constitucional 142|144-A|144-B|8º-A|8º-B') as ainda_com_ec142;
