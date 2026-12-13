-- Gestão administrativa de leis e editais (etapa 6 da consolidação do material didático).
--
-- syllabus_editions/syllabus_topics/content_sources e legal_unit_explanations já têm
-- policy "Admins manage ..." (has_role admin), mas legal_courses/legal_course_units
-- só tinham leitura de publicados: o admin não conseguia listar rascunhos/arquivados
-- nem ativar/desativar uma lei pela tela. Esta migration segue o mesmo padrão
-- existente (public.has_role(auth.uid(), 'admin')), sem criar permissão nova.
-- Aluno continua vendo apenas cursos 'active' e unidades deles (policies de leitura
-- originais permanecem intactas).

drop policy if exists "Admins manage legal courses" on public.legal_courses;
create policy "Admins manage legal courses" on public.legal_courses
  for all to authenticated
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

drop policy if exists "Admins manage legal course units" on public.legal_course_units;
create policy "Admins manage legal course units" on public.legal_course_units
  for all to authenticated
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

-- Grants de escrita para authenticated; quem pode de fato escrever é a RLS acima
-- (e as policies admin já existentes nas demais tabelas). Idempotente.
grant insert, update, delete on public.legal_courses to authenticated;
grant insert, update, delete on public.legal_course_units to authenticated;
grant insert, update, delete on public.legal_unit_explanations to authenticated;
grant insert, update, delete on public.content_sources to authenticated;
grant insert, update, delete on public.syllabus_editions to authenticated;
grant insert, update, delete on public.syllabus_topics to authenticated;
