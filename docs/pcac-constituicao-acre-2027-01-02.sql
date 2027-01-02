-- Norte Concursos · PC-AC · Oficial Investigador. Lote editorial único; não é migration.
-- O edital separa as disposições constitucionais estaduais das leis institucionais.
begin;
do $pcac$
declare
  n integer;
  e uuid := 'b2a15f6c-7cad-417c-8407-67e33fc9dc47';
  t uuid := 'f03fb59a-4ba9-483b-9d33-673fed427a26';
  l text := 'Constituição do Acre: segurança pública e Polícia Civil';
  p text := 'Segurança pública e Polícia Civil na Constituição estadual';
  d text := 'Noções de Direito Constitucional';
  j jsonb := $stf$[{"title":"STF — ADI 7.466: Instituto Socioeducativo do Acre","url":"https://noticias.stf.jus.br/postsnoticias/stf-invalida-norma-que-transformou-instituto-socioeducativo-do-acre-em-orgao-de-seguranca-publica/"}]$stf$::jsonb;
  lote jsonb := $items$[
  {
    "external_item_key": "pcac26-ceac-seg-01",
    "tested_topic": "Segurança pública e Polícia Civil na Constituição estadual",
    "subtopic": "Constituição do Acre: segurança pública e Polícia Civil",
    "question_text": "Uma equipe prepara um resumo do art. 131 da Constituição do Acre. Qual formulação reúne as finalidades da segurança pública indicadas no caput?\n\nA) Proteger o patrimônio público e assegurar a execução de decisões judiciais.\nB) Preservar a ordem pública e resguardar a integridade das pessoas e do patrimônio.\nC) Garantir a segurança dos estabelecimentos penais e fiscalizar as vias estaduais.\nD) Preservar a ordem pública e proteger exclusivamente os bens da administração.\nE) Assegurar a investigação criminal e a punição dos autores de infrações.",
    "official_answer": "B",
    "explanation": "Gabarito B. O caput protege a ordem pública, as pessoas e o patrimônio, sem restringir a proteção aos bens públicos. A e D reduzem o alcance da norma. C descreve atribuições específicas e E confunde a finalidade geral com etapas da persecução penal. (Constituição do Acre, art. 131.)",
    "difficulty": "fácil",
    "legal_basis": [
      {
        "lei": "Constituição do Estado do Acre",
        "url": "https://legis.ac.gov.br/detalhar_constituicao",
        "title": "Constituição do Estado do Acre — texto consolidado",
        "artigo": "131"
      },
      {
        "lei": "Emenda Constitucional estadual nº 63/2022",
        "url": "https://legis.ac.gov.br/detalhar_emendas/64",
        "title": "Emenda Constitucional estadual nº 63/2022",
        "artigo": "1º"
      },
      {
        "title": "STF — ADI 7.466: Instituto Socioeducativo do Acre",
        "url": "https://noticias.stf.jus.br/postsnoticias/stf-invalida-norma-que-transformou-instituto-socioeducativo-do-acre-em-orgao-de-seguranca-publica/"
      }
    ],
    "topic": "Finalidade da segurança pública",
    "art": "131"
  },
  {
    "external_item_key": "pcac26-ceac-seg-02",
    "tested_topic": "Segurança pública e Polícia Civil na Constituição estadual",
    "subtopic": "Constituição do Acre: segurança pública e Polícia Civil",
    "question_text": "Uma delegacia recebe notícias de três fatos independentes: I. furto comum de competência estadual; II. crime militar; III. infração cuja apuração é de competência da União. Pelo art. 133 da Constituição do Acre, quais fatos se enquadram na atribuição ordinária de apuração da Polícia Civil estadual?\n\nA) I e II, apenas.\nB) II e III, apenas.\nC) I e III, apenas.\nD) I, apenas.\nE) I, II e III.",
    "official_answer": "D",
    "explanation": "Gabarito D. O local do fato não basta para definir a atribuição. O art. 133 exclui as infrações militares (II) e ressalva a competência da União (III). O furto comum descrito em I não se enquadra em nenhuma dessas exceções. (Constituição do Acre, art. 133.)",
    "difficulty": "média",
    "legal_basis": [
      {
        "lei": "Constituição do Estado do Acre",
        "url": "https://legis.ac.gov.br/detalhar_constituicao",
        "title": "Constituição do Estado do Acre — texto consolidado",
        "artigo": "133"
      }
    ],
    "topic": "Limites da investigação",
    "art": "133"
  },
  {
    "external_item_key": "pcac26-ceac-seg-03",
    "tested_topic": "Segurança pública e Polícia Civil na Constituição estadual",
    "subtopic": "Constituição do Acre: segurança pública e Polícia Civil",
    "question_text": "Ao revisar o organograma da Polícia Civil do Acre, uma comissão precisa identificar a natureza da instituição, a direção e os princípios de organização previstos no art. 133 da Constituição estadual. Assinale a combinação correta.\n\nA) Permanente; direção por qualquer servidor efetivo da área de segurança; hierarquia e disciplina.\nB) Temporária; direção por delegado de carreira; hierarquia e disciplina.\nC) Permanente; direção por delegado de polícia de carreira; hierarquia e disciplina.\nD) Permanente; direção por delegado de carreira; independência funcional e unidade, sem hierarquia.\nE) Permanente; direção por oficial da Polícia Militar; hierarquia e disciplina militar.",
    "official_answer": "C",
    "explanation": "Gabarito C. A Polícia Civil integra permanentemente o poder público. A direção cabe a delegado de polícia de carreira e a organização observa hierarquia e disciplina. A e E trocam o requisito de direção, B altera a natureza da instituição e D afasta a hierarquia. (Constituição do Acre, art. 133.)",
    "difficulty": "média",
    "legal_basis": [
      {
        "lei": "Constituição do Estado do Acre",
        "url": "https://legis.ac.gov.br/detalhar_constituicao",
        "title": "Constituição do Estado do Acre — texto consolidado",
        "artigo": "133"
      }
    ],
    "topic": "Direção e organização",
    "art": "133"
  },
  {
    "external_item_key": "pcac26-ceac-seg-04",
    "tested_topic": "Segurança pública e Polícia Civil na Constituição estadual",
    "subtopic": "Constituição do Acre: segurança pública e Polícia Civil",
    "question_text": "Para fins de leitura do art. 133, inciso II, da Constituição do Acre, qual atividade consta expressamente entre as atribuições privativas da Polícia Civil?\n\nA) Fiscalização do trânsito urbano e rodoviário.\nB) Proteção dos bens, serviços e instalações dos municípios.\nC) Planejamento da defesa civil no território estadual.\nD) Guarda e segurança dos estabelecimentos penais.\nE) Processamento e arquivo dos registros de identificação civil e criminal.",
    "official_answer": "E",
    "explanation": "Gabarito E. O inciso II trata dos registros das duas modalidades de identificação. A fiscalização viária, a proteção municipal, a defesa civil e a segurança penitenciária não correspondem à atribuição descrita nesse inciso. (Constituição do Acre, art. 133, II.)",
    "difficulty": "média",
    "legal_basis": [
      {
        "lei": "Constituição do Estado do Acre",
        "url": "https://legis.ac.gov.br/detalhar_constituicao",
        "title": "Constituição do Estado do Acre — texto consolidado",
        "artigo": "133, II"
      }
    ],
    "topic": "Identificação civil e criminal",
    "art": "133, II"
  },
  {
    "external_item_key": "pcac26-ceac-seg-05",
    "tested_topic": "Segurança pública e Polícia Civil na Constituição estadual",
    "subtopic": "Constituição do Acre: segurança pública e Polícia Civil",
    "question_text": "Na distribuição das atribuições previstas na Constituição do Acre, uma equipe precisa indicar a instituição responsável pela segurança dos estabelecimentos penais estaduais e a origem funcional de quem a dirige. Qual indicação atende ao art. 133-A?\n\nA) Polícia Penal, dirigida por integrante da carreira de policial penal.\nB) Polícia Civil, dirigida por delegado de polícia de carreira.\nC) Polícia Penal, dirigida por oficial da Polícia Militar.\nD) Polícia Militar, dirigida por integrante da carreira de policial penal.\nE) Polícia Civil, dirigida por integrante da carreira de policial penal.",
    "official_answer": "A",
    "explanation": "Gabarito A. A segurança dos estabelecimentos penais cabe à Polícia Penal e sua direção deve ser exercida por integrante da própria carreira. B descreve a direção da Polícia Civil, mas não a atribuição pedida. C, D e E misturam as carreiras. (Constituição do Acre, art. 133-A.)",
    "difficulty": "fácil",
    "legal_basis": [
      {
        "lei": "Constituição do Estado do Acre",
        "url": "https://legis.ac.gov.br/detalhar_constituicao",
        "title": "Constituição do Estado do Acre — texto consolidado",
        "artigo": "133-A"
      }
    ],
    "topic": "Segurança dos estabelecimentos penais",
    "art": "133-A"
  },
  {
    "external_item_key": "pcac26-ceac-seg-06",
    "tested_topic": "Segurança pública e Polícia Civil na Constituição estadual",
    "subtopic": "Constituição do Acre: segurança pública e Polícia Civil",
    "question_text": "O Estado e um município acreano discutem como organizar a fiscalização das vias públicas. Segundo o art. 133-B da Constituição estadual, a segurança viária compete:\n\nA) À Polícia Civil, de forma exclusiva, nas vias do Estado e dos municípios.\nB) Ao Estado, cabendo aos municípios apenas a manutenção material das vias.\nC) Aos municípios, inclusive nas vias estaduais, independentemente da esfera de atuação.\nD) Aos órgãos ou entidades executivas de cada esfera e aos respectivos agentes de trânsito estruturados em carreira, na forma da lei.\nE) À Polícia Militar, com exclusão dos órgãos executivos de trânsito dos municípios.",
    "official_answer": "D",
    "explanation": "Gabarito D. A norma contempla o Estado e os municípios, com seus órgãos ou entidades executivas e agentes de trânsito. A, B, C e E eliminam uma esfera ou concentram indevidamente a competência em uma instituição. (Constituição do Acre, art. 133-B.)",
    "difficulty": "média",
    "legal_basis": [
      {
        "lei": "Constituição do Estado do Acre",
        "url": "https://legis.ac.gov.br/detalhar_constituicao",
        "title": "Constituição do Estado do Acre — texto consolidado",
        "artigo": "133-B"
      }
    ],
    "topic": "Segurança viária",
    "art": "133-B"
  },
  {
    "external_item_key": "pcac26-ceac-seg-07",
    "tested_topic": "Segurança pública e Polícia Civil na Constituição estadual",
    "subtopic": "Constituição do Acre: segurança pública e Polícia Civil",
    "question_text": "Uma comissão propõe que todas as promoções na Polícia Civil do Acre sejam decididas por merecimento, usando o tempo de serviço somente para desempatar. Considerando o caput do art. 134 da Constituição estadual, qual parecer é correto?\n\nA) A proposta é válida porque a antiguidade serve apenas para desempate.\nB) A proposta contraria a alternância entre antiguidade e merecimento.\nC) A proposta é válida se cada candidato tiver cumprido o estágio probatório.\nD) A proposta deveria combinar os dois critérios em todas as promoções, com peso idêntico.\nE) A proposta deveria substituir o merecimento pela antiguidade em todas as promoções.",
    "official_answer": "B",
    "explanation": "Gabarito B. Alternar critérios significa aplicá-los sucessivamente, não somá-los em toda promoção. A e C mantêm a primazia do merecimento, D impõe uma pontuação conjunta e E elimina o merecimento. (Constituição do Acre, art. 134.)",
    "difficulty": "média",
    "legal_basis": [
      {
        "lei": "Constituição do Estado do Acre",
        "url": "https://legis.ac.gov.br/detalhar_constituicao",
        "title": "Constituição do Estado do Acre — texto consolidado",
        "artigo": "134"
      }
    ],
    "topic": "Critérios de promoção",
    "art": "134"
  },
  {
    "external_item_key": "pcac26-ceac-seg-08",
    "tested_topic": "Segurança pública e Polícia Civil na Constituição estadual",
    "subtopic": "Constituição do Acre: segurança pública e Polícia Civil",
    "question_text": "Uma minuta de edital prevê ingresso na classe inicial da Polícia Civil do Acre por concurso de provas e títulos realizado pela própria instituição. A minuta limita a participação da OAB à etapa de títulos. À luz da redação do art. 134, § 1º, da Constituição do Acre, qual ajuste é necessário?\n\nA) Permitir ingresso em classe intermediária para os candidatos com títulos de pós-graduação.\nB) Substituir o concurso de provas e títulos por concurso exclusivamente de provas.\nC) Prever participação da OAB em todas as fases do concurso.\nD) Transferir a realização do concurso à OAB e limitar a Polícia Civil à posse.\nE) Manter a minuta, pois a participação da OAB se restringe à avaliação de títulos.",
    "official_answer": "C",
    "explanation": "Gabarito C. A classe inicial, o concurso de provas e títulos e a realização pela Polícia Civil já correspondem ao dispositivo. A falha está na limitação da participação da OAB. A, B e D alteram requisitos corretos; E mantém a falha. (Constituição do Acre, art. 134, § 1º.)",
    "difficulty": "média",
    "legal_basis": [
      {
        "lei": "Constituição do Estado do Acre",
        "url": "https://legis.ac.gov.br/detalhar_constituicao",
        "title": "Constituição do Estado do Acre — texto consolidado",
        "artigo": "134, § 1º"
      }
    ],
    "topic": "Ingresso na carreira",
    "art": "134, § 1º"
  },
  {
    "external_item_key": "pcac26-ceac-seg-09",
    "tested_topic": "Segurança pública e Polícia Civil na Constituição estadual",
    "subtopic": "Constituição do Acre: segurança pública e Polícia Civil",
    "question_text": "Um servidor efetivo de outra carreira estadual é cedido à Polícia Civil. A chefia cogita atribuir-lhe o exercício de um cargo policial civil sem que ele integre a carreira correspondente. Considerando o texto do art. 134, § 2º, da Constituição acreana, assinale a conclusão correta.\n\nA) A cessão basta se o servidor já tiver estabilidade no serviço público.\nB) A chefia pode autorizar o exercício enquanto não houver concurso aberto.\nC) O exercício é admitido se o servidor pertencer a qualquer carreira da segurança pública.\nD) A autorização é válida se a cessão ocorrer por prazo determinado.\nE) A cessão não substitui a condição de integrante da carreira correspondente.",
    "official_answer": "E",
    "explanation": "Gabarito E. O dispositivo reserva o exercício do cargo aos integrantes da respectiva carreira. Estabilidade, ausência de concurso, vínculo com outra carreira e prazo de cessão não suprem essa exigência. O enunciado trata do cargo policial, não de apoio administrativo. (Constituição do Acre, art. 134, § 2º.)",
    "difficulty": "média",
    "legal_basis": [
      {
        "lei": "Constituição do Estado do Acre",
        "url": "https://legis.ac.gov.br/detalhar_constituicao",
        "title": "Constituição do Estado do Acre — texto consolidado",
        "artigo": "134, § 2º"
      }
    ],
    "topic": "Exercício dos cargos policiais civis",
    "art": "134, § 2º"
  },
  {
    "external_item_key": "pcac26-ceac-seg-10",
    "tested_topic": "Segurança pública e Polícia Civil na Constituição estadual",
    "subtopic": "Constituição do Acre: segurança pública e Polícia Civil",
    "question_text": "Uma câmara municipal do Acre discute a criação de guarda municipal. Considerando especificamente o art. 135 da Constituição do Estado, qual afirmação corresponde ao dispositivo?\n\nA) O município pode constituir guarda para proteger seus bens, serviços e instalações, conforme a lei federal.\nB) O município deve constituir guarda sempre que houver uma delegacia estadual em seu território.\nC) A criação da guarda é facultativa, mas sua finalidade constitucional é a segurança de presídios estaduais.\nD) O Estado deve constituir a guarda e transferir sua direção à Polícia Civil do município.\nE) O município pode constituir guarda para substituir a Polícia Civil na apuração das infrações comuns.",
    "official_answer": "A",
    "explanation": "Gabarito A. O verbo “poderão” indica faculdade, não obrigação. O art. 135 menciona bens, serviços e instalações municipais e remete à lei federal. B transforma faculdade em dever; C, D e E alteram a finalidade ou a esfera de criação. A questão cobra o dispositivo estadual, não o alcance de todas as competências em outras normas. (Constituição do Acre, art. 135.)",
    "difficulty": "fácil",
    "legal_basis": [
      {
        "lei": "Constituição do Estado do Acre",
        "url": "https://legis.ac.gov.br/detalhar_constituicao",
        "title": "Constituição do Estado do Acre — texto consolidado",
        "artigo": "135"
      }
    ],
    "topic": "Guardas municipais",
    "art": "135"
  },
  {
    "external_item_key": "pcac26-ceac-seg-11",
    "tested_topic": "Segurança pública e Polícia Civil na Constituição estadual",
    "subtopic": "Constituição do Acre: segurança pública e Polícia Civil",
    "question_text": "Ao comparar as instituições de segurança pública do Acre, um aluno afirmou que todas as polícias estaduais são forças auxiliares e reservas do Exército. Nos termos do art. 136, § 1º, da Constituição estadual, a quais instituições se aplica essa condição?\n\nA) Polícia Civil e Polícia Militar.\nB) Polícia Penal e Corpo de Bombeiros Militar.\nC) Polícia Militar e Corpo de Bombeiros Militar.\nD) Polícia Civil e Polícia Penal.\nE) Polícia Militar e Polícia Penal.",
    "official_answer": "C",
    "explanation": "Gabarito C. O § 1º menciona a Polícia Militar e o Corpo de Bombeiros Militar. A condição de órgão da segurança pública, por si só, não torna uma instituição força auxiliar e reserva do Exército. As demais opções incluem a Polícia Civil ou a Polícia Penal. (Constituição do Acre, art. 136, § 1º.)",
    "difficulty": "média",
    "legal_basis": [
      {
        "lei": "Constituição do Estado do Acre",
        "url": "https://legis.ac.gov.br/detalhar_constituicao",
        "title": "Constituição do Estado do Acre — texto consolidado",
        "artigo": "136, § 1º"
      }
    ],
    "topic": "Forças auxiliares e reservas",
    "art": "136, § 1º"
  },
  {
    "external_item_key": "pcac26-ceac-seg-12",
    "tested_topic": "Segurança pública e Polícia Civil na Constituição estadual",
    "subtopic": "Constituição do Acre: segurança pública e Polícia Civil",
    "question_text": "Em uma atividade sobre resposta a enchentes, um instrutor pede que os alunos identifiquem a instituição à qual o art. 136, § 2º, da Constituição do Acre atribui expressamente a execução de atividades de defesa civil. Qual é a resposta?\n\nA) Polícia Penal.\nB) Corpo de Bombeiros Militar do Estado.\nC) Polícia Civil.\nD) Guarda Municipal.\nE) Polícia Militar, com exclusão do Corpo de Bombeiros Militar.",
    "official_answer": "B",
    "explanation": "Gabarito B. O § 2º indica o Corpo de Bombeiros Militar. O inciso I também menciona atividades relacionadas à defesa civil no âmbito da Polícia Militar, mas isso não exclui os bombeiros. A pergunta pede o órgão expressamente indicado no § 2º. (Constituição do Acre, art. 136, § 2º.)",
    "difficulty": "média",
    "legal_basis": [
      {
        "lei": "Constituição do Estado do Acre",
        "url": "https://legis.ac.gov.br/detalhar_constituicao",
        "title": "Constituição do Estado do Acre — texto consolidado",
        "artigo": "136, § 2º"
      }
    ],
    "topic": "Defesa civil",
    "art": "136, § 2º"
  }
]$items$::jsonb;
begin
  if not exists (select 1 from public.syllabus_topics s join public.syllabus_editions a on a.id=s.edition_id
     where s.id=t and s.discipline=d and a.source_id=e and a.contest_name='Polícia Civil do Acre'
       and a.role_name='Oficial Investigador de Polícia' and a.contest_year=2026) then
    raise exception 'Edição ou disciplina divergente';
  end if;
  if jsonb_array_length(lote)<>12 or exists (
     select 1 from jsonb_to_recordset(lote) as r(external_item_key text,question_text text,official_answer text,legal_basis jsonb)
     where r.official_answer not in ('A','B','C','D','E') or jsonb_array_length(r.legal_basis)<1
       or (select count(*) from regexp_matches(r.question_text, '(?n)^[A-E]\) ', 'g')) <> 5
       or exists (select 1 from public.curated_question_catalog c
          where c.external_item_key=r.external_item_key or c.question_text=r.question_text)
       or exists (select 1 from public.board_exam_questions b where b.stem=split_part(r.question_text,E'\n\n',1))
  ) then raise exception 'Lote inválido ou já cadastrado'; end if;

  update public.curated_question_catalog c
     set subject=d, syllabus_topic_id=t, subtopic=l, tested_topic=p,
         law_version_checked_at=now(), legal_basis=case when c.official_answer='A' then c.legal_basis||j else c.legal_basis end
    from (values
      ('05ae9ac2-6741-48c7-ba01-bd9cd0443293'::uuid,'d204d14f-8aa6-4c57-92ad-3fb3c3e901f1'::uuid,'Constituição do Estado do Acre, art. 133','E','58449e2047bd2f962848be3898a1ed9d886b87c61f8f6047c4cad2c536f82a73'),
      ('2f6830ab-1d68-46f2-8441-cb122f4a82f3'::uuid,'d204d14f-8aa6-4c57-92ad-3fb3c3e901f1'::uuid,'Constituição do Estado do Acre, art. 131; EC estadual nº 63/2022','A','537ea43456f61d5c9419ee8d8977b8d49d634b698621870d2d37809e0d34e0a7'),
      ('83d34d03-572f-46e6-8df8-c3f348a97b02'::uuid,'f03fb59a-4ba9-483b-9d33-673fed427a26'::uuid,'Constituição do Acre','A','865d4651aaa898857fb9dd7e9daa80f3eb351edae0a2ea8bceb3bdf6fb7a6eff')
    ) prev(id,sid,label,answer,ck)
    where c.id=prev.id and c.syllabus_topic_id=prev.sid and c.tested_topic=prev.label and c.official_answer=prev.answer
      and c.import_content_key=prev.ck and c.source_id=e and c.content_status='active' and c.is_original and c.exam_board='AUTORAL'
      and not c.legal_basis @> j;
  get diagnostics n = row_count;
  if n<>3 then raise exception 'Vínculos originais alterados: %', n; end if;

  insert into public.curated_question_catalog
    (source_id,syllabus_topic_id,external_item_key,contest_name,contest_year,career_name,exam_board,subject,
     subtopic,tested_topic,question_text,official_answer,explanation,legal_basis,difficulty,content_status,
     is_original,law_version_checked_at,verified_at,state,career_category,role_type,didactic_provenance)
  select e,t,r.external_item_key,'Polícia Civil do Acre',2026,'Oficial Investigador de Polícia','AUTORAL',d,
     l,p,r.question_text,r.official_answer,r.explanation,r.legal_basis,r.difficulty,'active',true,now(),now(),
     'AC','policial','Oficial Investigador de Polícia',
     jsonb_build_object('kind','original_question','authored',true,'is_original',true,'not_official_exam',true,
       'origin','Norte Concursos — questão autoral','target_style','IDECAN','source_board_style','IDECAN',
       'source_basis','Edital nº 001/2026 SEAD/PCAC — Anexo III','target_exam','PC-AC 2026 — Oficial Investigador de Polícia',
       'review_date','2027-01-02','batch','pcac26-ceac-seg','focus',r.topic,'article',r.art)
  from jsonb_to_recordset(lote) as r(external_item_key text,question_text text,official_answer text,explanation text,
    legal_basis jsonb,difficulty text,topic text,art text);
  get diagnostics n = row_count;
  if n<>12 then raise exception 'Inserções divergentes: %', n; end if;
end $pcac$;
commit;
