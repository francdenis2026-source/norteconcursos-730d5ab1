-- Questões do banco que ainda seguiam regras anteriores a 2026 (EC 142/2026, ADIs 7.156, 7.236 e 7.466, Leis 14.994/2024 e 15.295/2025).
-- Corrige 9 questões autorais e só o comentário de 1 questão real (IDECAN, PC-CE 2021).
-- Nenhuma letra de gabarito e nenhuma resposta de aluno muda. Pode rodar mais de uma vez.
begin;

-- Improbidade: perda da função depois do julgamento do STF
update public.board_exam_questions set
  stem = 'Após o julgamento das ADIs 7.156 e 7.236 pelo STF, em 2026, a perda da função pública por improbidade (art. 12, § 1º, da Lei 8.429/1992) atinge:',
  options = '{"A": "apenas a aposentadoria do agente", "B": "somente cargos em comissão", "C": "apenas o vínculo de mesma natureza, sem nenhuma possibilidade de extensão", "D": "o vínculo da época da infração e pode ser estendida aos demais vínculos, conforme as circunstâncias e a gravidade do caso", "E": "nenhum vínculo"}'::jsonb,
  explanation = 'Passo 1: A lei (art. 12, § 1º) limitava a perda ao vínculo de mesma qualidade e natureza da época do fato, com extensão só excepcional. Passo 2: Em julgamento concluído em 01/07/2026 (ADIs 7.156 e 7.236), o STF afastou essa limitação: a perda atinge o vínculo da época e pode ser estendida aos demais, conforme as circunstâncias e a gravidade. Resposta: D.

Macete: Perda da função: vínculo da época e, conforme o caso, os demais (STF, 2026).',
  law_version_checked_at = now()
where id = '78bf1366-681d-4816-7772-04cbcdda181d' and exam_type = 'Autoral'
  and position('Segundo o art. 12, § 1º' in stem) > 0;

-- Improbidade: benefício direto ou indireto do sócio
update public.board_exam_questions set
  explanation = 'Passo 1: Art. 3º: as disposições da lei são aplicáveis, no que couber, àquele que, mesmo não sendo agente público, induza ou concorra dolosamente para a prática do ato de improbidade. Passo 2: § 1º: sócios, cotistas, diretores e colaboradores de pessoa jurídica privada só respondem quando verificada a participação e o benefício. A lei fala em benefício direto; em 2026, o STF passou a admitir também o indireto (ADIs 7.156 e 7.236). Resposta: B.

Macete: Particular: responde se induz ou concorre dolosamente.',
  law_version_checked_at = now()
where id = 'cc0e7ce6-3e37-4a79-e897-f12b2ddbc7ec' and exam_type = 'Autoral'
  and position('a participação e o benefício direto.' in explanation) > 0;

-- Identificação criminal: regra geral e casos de perfil genético
update public.board_exam_questions set
  stem = 'Em regra, a identificação criminal (art. 5º, caput, da Lei 12.037/2009) compreende:',
  explanation = 'Passo 1: Art. 5º: a identificação criminal incluirá o processo datiloscópico e fotográfico, que serão juntados aos autos da comunicação da prisão em flagrante, ou do inquérito policial ou outra forma de investigação. Nos casos do § 1º e do § 2º (Lei 15.295/2025), inclui também material biológico para perfil genético. Resposta: B.

Macete: Identificação criminal: datiloscópica e fotográfica.',
  law_version_checked_at = now()
where id = '7b86bb35-9d25-fda7-8c96-2fce325b6c59' and exam_type = 'Autoral'
  and stem like 'A identificação criminal (art. 5º%';

-- PRF: a Constituição diz "policiamento ostensivo"
update public.board_exam_questions set
  stem = 'Pelo art. 144, § 2º, da CF, na redação da EC 142/2026, a Polícia Rodoviária Federal, órgão permanente, organizado e mantido pela União e estruturado em carreira, destina-se ao policiamento ostensivo das:',
  explanation = 'Passo 1: Art. 144, § 2º: a Polícia Rodoviária Federal destina-se, na forma da lei, ao policiamento ostensivo das rodovias, ferrovias e hidrovias federais. Passo 2: Os profissionais de segurança pública ferroviária passam aos quadros da PRF (art. 3º da EC 142/2026). Resposta: D.

Macete: PRF: rodovias, ferrovias e hidrovias federais.',
  law_version_checked_at = now()
where id = '5e4e3f7c-e7d0-3114-d569-adcf15d04ab6' and exam_type = 'Autoral'
  and position('patrulhamento ostensivo' in stem) > 0;

-- Questão real de 2021: só o comentário avisa que a regra mudou
update public.board_exam_questions set
  explanation = 'Gabarito oficial: C, conforme o texto da Constituição em 2021, que incluía a Polícia Ferroviária Federal (art. 144, III).

Atenção: a EC 142/2026, em vigor desde 03/12/2026, retirou esse órgão da lista. Pelo texto atual, nenhuma das alternativas seria órgão do art. 144. Se cair em prova nova, a Polícia Ferroviária Federal não faz mais parte do rol.',
  law_version_checked_at = now()
where id = '35a6fe8e-abcd-5535-83c4-938547751832' and exam_type <> 'Autoral'
  and explanation = 'A Polícia Ferroviária Federal integra o rol do art. 144.';

-- Acre: Instituto Socioeducativo fora do rol (ADI 7.466)
update public.curated_question_catalog set
  question_text = 'Após a Emenda Constitucional estadual nº 63/2022 e o julgamento da ADI 7.466 pelo STF, são órgãos da segurança pública no art. 131 da Constituição do Acre:

A) Polícia Civil; Polícia Militar e Corpo de Bombeiros Militar; Polícia Penal.
B) Polícia Civil; Polícia Federal; Polícia Rodoviária Federal; Guarda Municipal.
C) Polícia Civil e apenas Polícia Militar.
D) Polícia Civil; Ministério Público; Defensoria Pública; Poder Judiciário.
E) Polícia Civil; Polícia Penal; agentes de trânsito; guardas privadas.',
  explanation = 'O rol válido do art. 131 é: Polícia Civil; Polícia Militar e Corpo de Bombeiros Militar; e Polícia Penal. A EC estadual nº 63/2022 incluiu também o Instituto Socioeducativo (inciso IV), mas o STF declarou essa inclusão inconstitucional na ADI 7.466, em 2024. Resposta: A.',
  law_version_checked_at = now()
where id = '2f6830ab-1d68-46f2-8441-cb122f4a82f3' and is_original
  and position('Instituto Socioeducativo' in question_text) > 0;

-- Acre: Instituto Socioeducativo fora do rol (ADI 7.466)
update public.curated_question_catalog set
  question_text = 'Considerando a Emenda Constitucional estadual nº 63/2022 e a decisão do STF na ADI 7.466, a relação válida de órgãos do art. 131 da Constituição do Acre inclui:

A) Polícia Civil, Polícia Militar, Corpo de Bombeiros Militar e Polícia Penal.
B) apenas Polícia Civil e Polícia Militar.
C) Polícia Civil, Guarda Municipal e Polícia Federal.
D) Polícia Civil, agentes de trânsito e Forças Armadas.
E) somente Polícia Penal e Corpo de Bombeiros Militar.',
  explanation = 'O art. 131 lista Polícia Civil, Polícia Militar com o Corpo de Bombeiros Militar e Polícia Penal. A EC estadual nº 63/2022 incluiu também o Instituto Socioeducativo (inciso IV), mas o STF declarou essa inclusão inconstitucional na ADI 7.466, em 2024. Resposta: A.',
  law_version_checked_at = now()
where id = '83d34d03-572f-46e6-8df8-c3f348a97b02' and is_original
  and position('Instituto Socioeducativo' in question_text) > 0;

-- Art. 144 da Constituição Federal depois da EC 142/2026
update public.curated_question_catalog set
  question_text = 'Comando:
Com base no art. 144 da Constituição Federal de 1988, na redação da EC 142/2026, assinale a alternativa correta.

(A) São órgãos da segurança pública a polícia federal, a polícia rodoviária federal, as polícias civis, as polícias militares e corpos de bombeiros militares, as polícias penais federal, estaduais e distrital, e as polícias municipais.
(B) A segurança pública é exercida exclusivamente pela polícia federal e pelas Forças Armadas, não competindo aos estados organizar corporações próprias.
(C) A polícia ferroviária federal continua entre os órgãos de segurança pública listados no art. 144.
(D) As polícias penais não integram o rol de órgãos de segurança pública previsto no art. 144 da Constituição Federal.
(E) Compete exclusivamente à União manter órgãos de segurança pública, cabendo aos estados apenas colaborar mediante convênio.',
  explanation = 'A alternativa correta é a A, conforme o art. 144 na redação da EC 142/2026, em vigor desde 03/12/2026. A alternativa B nega a existência das polícias estaduais; a C está errada porque a EC 142/2026 retirou a polícia ferroviária federal da lista; a D é falsa, pois as polícias penais foram incluídas no rol pela EC nº 104/2019; e a E contraria a estrutura federativa da segurança pública.
Atenção: as guardas municipais (§ 8º) e as polícias municipais (§ 8º-A) são órgãos diferentes.
Exemplo: a Polícia Civil do Acre integra esse rol constitucional, exercendo função de polícia judiciária no âmbito estadual.',
  law_version_checked_at = now()
where id = 'abab3e07-fd56-42cf-8242-f6937f38d780' and is_original
  and position('(A) São órgãos da segurança pública a polícia federal, a polícia rodoviária federal, a polícia ferroviária federal' in question_text) > 0;

-- Art. 144 da Constituição Federal depois da EC 142/2026
update public.curated_question_catalog set
  question_text = 'Conteúdo de apoio: Art. 144 da CF, na redação da EC 142/2026: a segurança pública é exercida por meio dos seguintes órgãos: polícia federal; polícia rodoviária federal; polícias civis; polícias militares e corpos de bombeiros militares; polícias penais federal, estaduais e distrital; polícias municipais.

Entre os órgãos de segurança pública relacionados no art. 144 da Constituição Federal NÃO se inclui
A) as polícias civis.
B) as polícias penais.
C) a guarda portuária estadual.
D) as polícias municipais.
E) a polícia rodoviária federal.',
  explanation = 'Gabarito: C. A "guarda portuária estadual" não consta do rol. As polícias municipais entraram na lista com a EC 142/2026, que também retirou a polícia ferroviária federal.

Macete: Rol do art. 144: PF, PRF, PC, PM/CBM, polícias penais e polícias municipais.',
  law_version_checked_at = now()
where id = 'cac09f47-8197-4aa8-8386-e95f27d120e6' and is_original
  and position('polícia ferroviária federal' in question_text) > 0;

-- Feminicídio: crime autônomo desde a Lei 14.994/2024
update public.curated_question_catalog set
  question_text = 'Julgue o item a seguir, com base no Código Penal.
O feminicídio, crime autônomo previsto no art. 121-A desde a Lei nº 14.994/2024, consiste em matar mulher por razões da condição do sexo feminino, o que ocorre quando o crime envolve violência doméstica e familiar ou menosprezo ou discriminação à condição de mulher.',
  explanation = 'Certo. A Lei nº 14.994/2024 criou o art. 121-A do Código Penal e tornou o feminicídio um crime próprio, com pena de reclusão de 20 a 40 anos. O § 1º considera que há razões da condição do sexo feminino quando o crime envolve violência doméstica e familiar ou menosprezo ou discriminação à condição de mulher.
Antes, desde a Lei nº 13.104/2015, o feminicídio era uma qualificadora do homicídio (art. 121, § 2º, VI). Questões antigas podem seguir essa regra.
Exemplo: matar a companheira em contexto de violência doméstica é feminicídio, e não homicídio qualificado.',
  tested_topic = 'Feminicídio: crime autônomo (art. 121-A do Código Penal)',
  law_version_checked_at = now()
where id = 'b009deda-aaf0-4e40-8312-3deb6fe28cc7' and is_original
  and position('qualificadora do crime de homicídio' in question_text) > 0;

commit;

-- Conferência: as dez linhas devem mostrar "ok".
select id, case when stem || options::text || explanation ~ 'Segundo o art. 12, § 1º|e o benefício direto\.|patrulhamento ostensivo' or stem like 'A identificação criminal (art. 5º%'
  or explanation = 'A Polícia Ferroviária Federal integra o rol do art. 144.' then 'falta' else 'ok' end as situacao
from public.board_exam_questions where id in ('78bf1366-681d-4816-7772-04cbcdda181d', 'cc0e7ce6-3e37-4a79-e897-f12b2ddbc7ec', '7b86bb35-9d25-fda7-8c96-2fce325b6c59', '5e4e3f7c-e7d0-3114-d569-adcf15d04ab6', '35a6fe8e-abcd-5535-83c4-938547751832')
union all
select id, case when question_text ~ 'Instituto Socioeducativo|qualificadora do crime|federal; polícia ferroviária federal|federal, a polícia ferroviária federal' then 'falta' else 'ok' end
from public.curated_question_catalog where id in ('2f6830ab-1d68-46f2-8441-cb122f4a82f3', '83d34d03-572f-46e6-8df8-c3f348a97b02', 'abab3e07-fd56-42cf-8242-f6937f38d780', 'cac09f47-8197-4aa8-8386-e95f27d120e6', 'b009deda-aaf0-4e40-8312-3deb6fe28cc7');
