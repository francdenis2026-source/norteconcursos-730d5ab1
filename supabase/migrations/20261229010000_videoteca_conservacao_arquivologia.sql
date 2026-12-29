-- Aulas complementares de conservação para o edital PC-AC.
-- IDs localizados em buscas públicas. Incorporação ainda não verificada.
insert into public.media_videos
  (subject, topic, youtube_id, title, channel, embeddable, status, active, sort_order)
values
  ('Arquivologia', 'Preservação e conservação de documentos', 'o9rOzEkl01o', 'Acondicionamento: Documentos | 6 Semanas de Conservação Preventiva', NULL, true, 'unchecked', true, 8100),
  ('Arquivologia', 'Preservação e conservação de documentos', 'Zrl8VOaevC0', 'Conservação de Documentos e Fotos parte II — Limpeza e acondicionamento', 'Coletivo Fólio', true, 'unchecked', true, 8101),
  ('Arquivologia', 'Preservação e conservação de documentos', 'jBZ5zagMqVo', 'Terminologia, termos e conceitos na área de conservação-restauração de obras em papel', 'Instituto de Estudos Brasileiros — USP', true, 'unchecked', true, 8102),
  ('Arquivologia', 'Preservação e conservação de documentos', 'qUriTxxMuZ0', 'Recuperando página rasgada com Papel Japonês Tengucho e CMC', 'Clio & Calíope', true, 'unchecked', true, 8103),
  ('Arquivologia', 'Preservação e conservação de documentos', 'vb_NVxQunQI', 'Desacidificação — conservação e restauração', 'Ateliê, Arte e Restauração', true, 'unchecked', true, 8104),
  ('Arquivologia', 'Preservação e conservação de documentos', 'RCOmrKrgQGA', 'Paper restoration | Applying backing paper — paper consolidation (inglês)', 'Sherif Afifi', true, 'unchecked', true, 8105),
  ('Arquivologia', 'Preservação e conservação de documentos', 'Lt-FK8Ft3Po', 'Práticas de conservação básica: o reparo de papéis frágeis e ácidos (inglês)', 'UNCG Special Collections and University Archives', true, 'unchecked', true, 8106)
on conflict (subject, topic, youtube_id) do nothing;
