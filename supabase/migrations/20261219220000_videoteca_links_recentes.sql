-- Videoteca: conferência de todos os vídeos em 19/12/2026 via oEmbed do YouTube
-- (823 IDs distintos das listas estáticas: 809 ok, 6 removidos/inexistentes, 8 com embed bloqueado).
-- Idempotente: pode rodar de novo. Desativa só os IDs provados mortos, marca embeddable=false
-- nos bloqueados para incorporação e insere as videoaulas recentes de src/data/videoRefresh2026.ts.

update public.media_videos set active = false, status = 'gone', checked_at = now()
 where youtube_id in ('2BV1ZPPW2YI', 'NLPsV5ARlUQ', 'buqlGgZa668', 'iuUCugqtBGw', 'j5wpylJ_QRY', 't736RDKBdCo');

update public.media_videos set embeddable = false, status = 'blocked', checked_at = now()
 where youtube_id in ('Cgc-UaSsQ10', 'J6uCB4D58YE', 'KRmY1odLVyg', 'c6pukKEQTHw', 'gWiCXtZk3Tk', 'kvcrkhwY8WE', 'nkql1IOYFe0', 'oXt3X78i6Tg');

insert into public.media_videos (subject, topic, youtube_id, title, channel, embeddable, active, sort_order) values
  ('Língua Portuguesa', '*', 'GsqyMIBi3qo', 'LIVE #348 - QUESTÕES QUE PEGAM ATÉ OS BONS - Resolução de questões da IDECAN', 'Professora Grasiela Cabral', true, true, 4000),
  ('Língua Portuguesa', '*', '1kPiasRxMWk', 'Português para Concursos | Tipos e Gêneros Textuais | FGV, Idecan, Cebraspe | SuperAula #64', 'Português com Letícia', true, true, 4001),
  ('Raciocínio Lógico', '*', 'cxjKppT4qw8', 'Concurso PCAC: Questões da Banca IDECAN Escolhidas a Dedo (Raciocínio Lógico)', 'Exatas pra Gabaritar', true, true, 4002),
  ('Raciocínio Lógico', '*', 'D5opdgcsQyw', 'Concurso PC PE | Passo a Passo para Gabaritar Raciocínio Lógico', 'Gran Cursos Online', true, true, 4003),
  ('Informática', '*', 'jyGzyZPW1X0', 'Operação pós-edital PCAC: Informática | Ricardo Beck', 'DSO Concursos', true, true, 4004),
  ('Informática', '*', 'dbUotenL9Pk', 'QUESTÕES DE INFORMÁTICA – BANCA IDECAN', 'Meu Preparatório', true, true, 4005),
  ('Estatística', '*', 'Qv_x7k2in0k', 'Estatística na Mira | Teoria em Exercícios com Josimar Padilha', 'Gran Cursos Online', true, true, 4006),
  ('Estatística', '*', 'K7NMbmRbW7M', 'PC AC - Estatística 4#', 'Thiago Oliveira', true, true, 4007),
  ('Contabilidade', '*', 'PZC0yNP8zZ4', 'PRESENCIAL EM CASA - EDITAL ABERTO PC SC - CONTABILIDADE ADAM FELIPE', 'AlfaCon', true, true, 4008),
  ('Contabilidade', '*', 'BMI_VEPB-Dw', 'Contabilidade PC-PE 2026: Edital, Prova e Conceitos Fundamentais | Prof. Gabriel Roldão', 'AlfaCon', true, true, 4009),
  ('Arquivologia', '*', 'IcTkNm2p3LM', 'Arquivologia | PF e PRF Administrativo - Classificação dos Documentos - Gênero', 'Professora Katia Quadros', true, true, 4010),
  ('Direito Constitucional', '*', '1ZMIAVX-abI', 'Curso Completo de Direito Constitucional - Direto ao Ponto - Prof. Adriane Fauth', 'Estratégia Concursos', true, true, 4011),
  ('Direito Constitucional', '*', 'yhuGoVVDRjw', 'OPERAÇÃO PCSC - IDECAN na prática - Direito Constitucional em questões - Professor Franco', 'JUS POLIS', true, true, 4012),
  ('Direito Administrativo', '*', 'TtqkJapj20U', 'Concurso PC SC Agente e Escrivão | Tiro Final em Direito Administrativo com Ricardo Blanco', 'Gran Cursos Online', true, true, 4013),
  ('Direito Administrativo', '*', 'z7e5sLoJ-zE', 'Curso Completo de Direito Administrativo - Prof. Herbert Almeida', 'Estratégia Concursos', true, true, 4014),
  ('Direito Penal', '*', 'StK8_lX3dfA', 'QUESTÕES DE DIREITO PENAL - CONHECIMENTOS ESPECIFICO - BANCA IDECAN PM E CIVIL DO ACRE', 'Concurso na Mira - Carreiras Policiais', true, true, 4015),
  ('Direito Penal', '*', 'Wn11tsMm4_Y', 'Intensivo de Questões IDECAN | Direito Penal – Parte 01 | Método RAIZ', 'Edinael Santos · Método Raiz', true, true, 4016),
  ('Direito Processual Penal', '*', 'sVF4VyJwK6I', 'QUESTÕES DE DIREITO PENAL E PROCESSUAL PENAL BANCA IDECAN SIMULADO PÓS EDITAL POLICIA CIVIL DO ACRE', 'Concurso na Mira - Carreiras Policiais', true, true, 4017),
  ('Legislação Especial e Direitos Humanos', '*', 'U_n7qRkJo74', 'Legislação Penal Especial: as 5 leis que mais REPROVAM em Concursos Policiais', 'Gran Cursos Online', true, true, 4018),
  ('Legislação Especial e Direitos Humanos', '*', 'wOPOfMrdWIU', 'Legislação Penal Especial: Vai cair na sua prova em 2026 - Nunca mais seja demitido', 'Estratégia Concursos', true, true, 4019),
  ('Realidade do Acre', '*', '1BGH_SfIuRI', 'PC AC | Realidade Ética, Social, Geografia, Cultural, Política e Econômica do Acre com Thiago Araújo', 'Gran Cursos Online', true, true, 4020),
  ('Realidade do Acre', '*', '6pMDXirvxNI', 'Operação pós-edital PCAC: Geografia| Davi Costa', 'DSO Concursos', true, true, 4021),
  ('Análise de Dados e Informações', '*', 'hUroQwxV2zQ', 'Hora da Verdade PC AP: Noções de Estatística e Análise de Dados - Prof. Jhoni Zini', 'Estratégia Concursos', true, true, 4022),
  ('Análise de Dados e Informações', '*', 'L9xDV6E7U28', 'TI Para Concursos | Introdução a Análise de Dados', 'Prof. Ramon Souza', true, true, 4023),
  ('Noções de Administração', '*', 'ntR4UNDv0d0', 'Administração Geral para Concursos: Resumo em UMA AULA', 'Estratégia Concursos', true, true, 4024),
  ('Noções de Administração', '*', 'OFiElh3s3Uc', 'Hora da Verdade IBGE: Noções de Administração/Situações Gerenciais - Prof. Douglas Schneider', 'Estratégia Concursos', true, true, 4025),
  ('Legislação Institucional', '*', 'KHAyq7MKTxg', 'LEGISLAÇÃO INSTITUCIONAL PC-AC - Lei da Policia Civil do Acre (LC 129/2004 e alterações)', 'Rafael Rossi', true, true, 4026),
  ('Legislação Institucional', '*', '8Yc3WfgkyaQ', 'LEGISLAÇÃO INSTITUCIONAL PC-AC - Lei Orgânica das Policias Civis', 'Rafael Rossi', true, true, 4027),
  ('Medicina Legal e Criminalística', '*', '-XSRdCrsnrc', 'Concurso Policia Civil Bahia | Medicina Legal: Questões Comentadas com Francisco Helmer', 'Gran Cursos Online', true, true, 4028),
  ('Medicina Legal e Criminalística', '*', '89cz4J41FAU', 'PC PR Pós-Edital: Curso de Criminalística do Zero - Prof. Juliana Sganzerla', 'Estratégia Concursos', true, true, 4029),
  ('Criminologia', '*', 'VIBLyqksDH0', 'PC PR Pós-Edital: Criminologia - Prof. Murilo Marques', 'Estratégia Concursos', true, true, 4030),
  ('Criminologia', '*', 'vQ1vMXWjLyI', 'Criminologia do Zero para a POLÍCIA CIVIL - A aula que eu queria ter visto quando estava começando', 'Prof. Diego Pureza', true, true, 4031),
  ('Ética no Serviço Público', '*', 'gt9hpRIPBl0', 'Ética no Serviço Público em uma aula: Maratona de questões saindo do zero', 'Estratégia Concursos', true, true, 4032),
  ('Ética no Serviço Público', '*', '7rNy8ua-JLY', 'Aula de Ética no Serviço Público professor Tiago Vidal | Concurso PRF Agente Administrativo-AlfaCon', 'AlfaCon', true, true, 4033),
  ('Legislação de Trânsito', '*', 'LX0rc3kEULM', 'Legislação de Trânsito do ZERO para a PRF - Nunca mais seja demitido', 'Estratégia Concursos', true, true, 4034),
  ('Legislação de Trânsito', '*', 't0cLB3DBysA', 'Legislação de Trânsito CTB com Paulo Sérgio', 'Gran Cursos Online', true, true, 4035)
on conflict (subject, topic, youtube_id) do nothing;
