-- Vínculos temáticos jurídicos de questões existentes com referência oficial registrada.
-- Preserva gabaritos, histórico e datas anteriores de verificação jurídica.
-- Questões com jurisprudência ou legislação estadual ficam fora deste lote.
do $audit$
declare expected integer := 7;
begin
 if (select count(*) from jsonb_to_recordset($items$[{"id":"8ee1fc5b-3126-4e4e-8ec7-524acc29bc6a","key":"dadm_org","topic":"Administração direta e indireta"},{"id":"37e5cf13-15bb-4734-b11e-e42164d1e299","key":"dadm_pod","topic":"Poderes administrativos — hierarquia"},{"id":"bce43418-787a-40ec-a131-e90b6c4db666","key":"penal_esp","topic":"Crimes contra a honra — difamação"},{"id":"a829207f-ccd6-439a-ad27-0f41df1df94f","key":"penal_esp","topic":"Crimes contra a honra — exceção da verdade"},{"id":"a41bb4c9-7ad3-44bd-9a3c-c8cc5068fc28","key":"penal_esp","topic":"Crimes contra a liberdade — perseguição"},{"id":"f06de891-80a0-456c-9fbb-031f16b8c931","key":"penal_ip","topic":"Inquérito — indiciamento"},{"id":"664c2a94-2599-4668-a11e-12f44f6455bc","key":"penal_prova","topic":"Interrogatório por videoconferência"}]$items$::jsonb)
      as x(id uuid, key text, topic text)
      join public.board_exam_questions b on b.id=x.id
      where b.tested_topic=x.topic and b.content_status='active'
        and not coalesce(b.legal_review_required,false) and not coalesce(b.needs_visual,false)
        and b.law_version_checked_at is not null and jsonb_array_length(coalesce(b.legal_basis,'[]'::jsonb)) > 0) <> expected then
   raise exception 'Lote alterado desde a revisão';
 end if;
 insert into public.pcac_investigator_items(question_id,representative_id,topic_key)
 select x.id,x.id,x.key from jsonb_to_recordset($items$[{"id":"8ee1fc5b-3126-4e4e-8ec7-524acc29bc6a","key":"dadm_org","topic":"Administração direta e indireta"},{"id":"37e5cf13-15bb-4734-b11e-e42164d1e299","key":"dadm_pod","topic":"Poderes administrativos — hierarquia"},{"id":"bce43418-787a-40ec-a131-e90b6c4db666","key":"penal_esp","topic":"Crimes contra a honra — difamação"},{"id":"a829207f-ccd6-439a-ad27-0f41df1df94f","key":"penal_esp","topic":"Crimes contra a honra — exceção da verdade"},{"id":"a41bb4c9-7ad3-44bd-9a3c-c8cc5068fc28","key":"penal_esp","topic":"Crimes contra a liberdade — perseguição"},{"id":"f06de891-80a0-456c-9fbb-031f16b8c931","key":"penal_ip","topic":"Inquérito — indiciamento"},{"id":"664c2a94-2599-4668-a11e-12f44f6455bc","key":"penal_prova","topic":"Interrogatório por videoconferência"}]$items$::jsonb)
 as x(id uuid, key text, topic text)
 on conflict (question_id) do nothing;
 if (select count(*) from jsonb_to_recordset($items$[{"id":"8ee1fc5b-3126-4e4e-8ec7-524acc29bc6a","key":"dadm_org","topic":"Administração direta e indireta"},{"id":"37e5cf13-15bb-4734-b11e-e42164d1e299","key":"dadm_pod","topic":"Poderes administrativos — hierarquia"},{"id":"bce43418-787a-40ec-a131-e90b6c4db666","key":"penal_esp","topic":"Crimes contra a honra — difamação"},{"id":"a829207f-ccd6-439a-ad27-0f41df1df94f","key":"penal_esp","topic":"Crimes contra a honra — exceção da verdade"},{"id":"a41bb4c9-7ad3-44bd-9a3c-c8cc5068fc28","key":"penal_esp","topic":"Crimes contra a liberdade — perseguição"},{"id":"f06de891-80a0-456c-9fbb-031f16b8c931","key":"penal_ip","topic":"Inquérito — indiciamento"},{"id":"664c2a94-2599-4668-a11e-12f44f6455bc","key":"penal_prova","topic":"Interrogatório por videoconferência"}]$items$::jsonb)
     as x(id uuid, key text, topic text) join public.pcac_investigator_items m
     on m.question_id=x.id and m.representative_id=x.id and m.topic_key=x.key) <> expected then
   raise exception 'Conflito de vínculo no lote';
 end if;
end $audit$;
