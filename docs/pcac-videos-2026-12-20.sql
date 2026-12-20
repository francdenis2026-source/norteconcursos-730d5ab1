-- Curadoria de videoaulas de 20/12/2026; não remove nem reativa entradas existentes.
-- Metadados do YouTube encontrados em pesquisa; reprodução incorporada não conferida.
INSERT INTO public.media_videos (subject, topic, youtube_id, title, channel, is_playlist, active, sort_order)
VALUES
  ('Língua Portuguesa', 'Concordância verbal e nominal', '_K1up6Hsgvk', 'É assim que as bancas cobram CONCORDÂNCIA verbal e nominal...', 'Prof. Álvaro Ferreira', false, true, 0),
  ('Arquivologia', 'Conceitos fundamentais: natureza, finalidade e funções dos arquivos', '4HzYmwUv744', 'CONCURSO IFG (GO): ARQUIVOLOGIA | FUNDAMENTOS DE ARQUIVOLOGIA', 'Carranza Cursos', false, true, 0),
  ('Contabilidade', 'DRE e demais demonstrações', 'yCxNERnPxWw', 'TCE-PE 2026: revisão de Contabilidade Geral para Auditor e Analista de Controle Externo', '7Fontes Concursos', false, true, 0),
  ('Estatística', 'Probabilidade', 'cvqo7uG72nQ', 'AS 5 QUESTÕES DE PROBABILIDADE QUE SEMPRE CAEM EM CONCURSOS', 'Matemática com Douglas de Souza', false, true, 0),
  ('Análise de Dados e Informações', '*', 'NzJqB-w2Nzc', 'Reta Final PC AL Pós Edital - Agente e Escrivão: Análise de dados - Prof. Lucas Ianni', 'Estratégia Concursos', false, true, 0),
  ('Análise de Dados e Informações', '*', 'lQO7EzAY6Y0', 'Análise de Dados e Sistemas de Informação para concursos SEFAZ', 'Qconcursos', false, true, 0),
  ('Informática', 'Banco de dados e SQL', '9EYaDyv95Zs', 'Banco de Dados e SQL para Concursos | Modelagem, Consultas, Transações e Índices | Parte 1', 'Markos Alves', false, true, 0),
  ('Informática', 'Segurança da informação', '9-vBec_KJfM', 'Informática para Concursos: Segurança da informação', 'Professor Marcos Gouvea', false, true, 0),
  ('Noções de Administração', 'Funções administrativas: planejamento, organização, direção e controle', 'EZv4uvZRWVU', 'Planejamento Organizacional - Administração Geral em Questões - Prof. Victor Peixoto', 'Estratégia Concursos', false, true, 0)
ON CONFLICT (subject, topic, youtube_id) DO NOTHING;
