SET LOCAL lock_timeout = '3s';
ALTER POLICY "Admins review Drive candidates" ON public.drive_question_import_candidates USING (has_role((select auth.uid()), 'admin'::app_role)) WITH CHECK (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "Admins review Drive documents" ON public.drive_question_import_documents USING (has_role((select auth.uid()), 'admin'::app_role)) WITH CHECK (has_role((select auth.uid()), 'admin'::app_role));
