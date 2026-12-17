-- Publica o texto integral da Constituição Federal no curso direito-constitucional-cf.
-- Os artigos entram como under_review por scripts/import-constituicao-planalto.py; aqui são conferidos e liberados.
-- Os 8 resumos e o progresso dos alunos são mantidos.
do $mig$
declare cid uuid; total int; vig int; rev int;
begin
  select id into cid from public.legal_courses where slug = 'direito-constitucional-cf';
  select count(*) into total from public.legal_course_units
   where course_id = cid and position >= 100 and encode(extensions.digest(body_text, 'sha256'), 'hex') = content_sha256;
  if total <> 434 then raise notice 'Texto integral ausente (% artigos): rode o importador antes.', total; return; end if;

  -- Artigo inteiramente revogado fica registrado, mas fora do percurso (mesma regra das outras leis).
  update public.legal_course_units
     set content_status = case when length(body_text) < 200 and body_text ~* '^Art[^(]{1,40}\(?revogad[oa]' then 'excluded' else 'current' end
   where course_id = cid and position >= 100 and content_status = 'under_review';

  -- Resumos antigos mostravam "\n" e "###" na tela.
  update public.legal_course_units u
     set body_text = t.novo, content_sha256 = encode(extensions.digest(t.novo, 'sha256'), 'hex')
    from (select id, regexp_replace(replace(body_text, '\n', chr(10)), '^### ', '') novo
            from public.legal_course_units where course_id = cid and position < 100) t
   where u.id = t.id and u.body_text is distinct from t.novo;

  select count(*) filter (where content_status = 'current'), count(*) filter (where content_status = 'excluded')
    into vig, rev from public.legal_course_units where course_id = cid;

  update public.legal_courses c set
    checked_at = '2026-12-17T02:30:00Z',
    source_sha256 = '3a2660469c6f4c162072bded88e08f7ef27f1ed9c30e567ef4a7dc8cd7a4b734',
    overview = c.overview || jsonb_build_object(
      'intro', 'Texto integral da Constituição Federal e do ADCT, artigo por artigo, com oito resumos por título para começar.',
      'contest', 'Noções de Direito Constitucional (PC-AC, Oficial Investigador, IDECAN)',
      'objectives', jsonb_build_array(
        'Ler os arts. 1º a 17 e separar princípios, direitos individuais, sociais, nacionalidade e direitos políticos.',
        'Localizar competências, administração pública e regras dos servidores nos arts. 18 a 43.',
        'Comparar os Poderes e as funções essenciais à Justiça nos arts. 44 a 135.',
        'Dominar estado de defesa, estado de sítio e segurança pública nos arts. 136 a 144-B.'),
      'alerts', 'Emendas recentes já incluídas no texto: EC 141/2026 (art. 7º, jornada e repouso semanal), com implantação gradual e vigência do inciso XV dois meses após a publicação de 16/10/2026; EC 142/2026 (segurança pública), em vigor desde 03/12/2026, que alterou o art. 144 e criou os arts. 144-A e 144-B; e EC 143/2026 (finanças públicas). Confira no seu edital a data-limite da legislação cobrada.',
      'editorial_scope', 'Texto copiado da compilação do Planalto e conferido em 16/12/2026. A leitura não substitui o Diário Oficial nem é catálogo completo de jurisprudência.',
      'current_units', vig, 'excluded_units', rev,
      'jurisprudence', '[]'::jsonb,
      'chapters', (select jsonb_agg(jsonb_build_object('title', chapter, 'count', n) order by p)
                     from (select chapter, count(*) n, min(position) p from public.legal_course_units
                            where course_id = cid and content_status = 'current' group by chapter) x)),
    legal_review = c.legal_review || jsonb_build_object(
      'checked_at', '2026-12-17T02:30:00Z',
      'scope', 'Texto montado a partir da página oficial do Planalto em 16/12/2026 e confrontado com cópia independente (ctresb/leis, 20/10/2026): as únicas diferenças de conteúdo vêm das EC 141, 142 e 143/2026. Conferência automática de texto, sem revisão de jurisprudência.',
      'full_text_import', jsonb_build_object('units', total, 'method', 'scripts/import-constituicao-planalto.py', 'requested_by', 'titular da plataforma'),
      'changes', jsonb_build_array(
        jsonb_build_object('title', 'Emenda Constitucional nº 143/2026', 'summary', 'Finanças públicas, precatórios e governança fiscal.', 'state', 'effective', 'articles', jsonb_build_array('Art. 17','Art. 37','Art. 100','Art. 109','Art. 149','Art. 164-B','Art. 164-C','Art. 165-A','Art. 165-B','Art. 166','Art. 175-A','Art. 195','Art. 212-A'), 'vigency', 'Art. 9º: entra em vigor na data de sua publicação.', 'url', 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc143.htm'),
        jsonb_build_object('title', 'Emenda Constitucional nº 142/2026', 'summary', 'Segurança pública: novo art. 144 e criação dos arts. 144-A e 144-B.', 'state', 'effective', 'articles', jsonb_build_array('Art. 5','Art. 15','Art. 22','Art. 23','Art. 24','Art. 40','Art. 49','Art. 84','Art. 103-B','Art. 130-A','Art. 144','Art. 144-A','Art. 144-B'), 'vigency', 'Art. 6º: entra em vigor na data de sua publicação (DOU extra de 03/12/2026).', 'url', 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc142.htm'),
        jsonb_build_object('title', 'Emenda Constitucional nº 141/2026', 'summary', 'Jornada de 40 horas e repouso semanal de dois dias.', 'state', 'effective', 'articles', jsonb_build_array('Art. 7'), 'vigency', 'Art. 10: inciso XV, dois meses após a publicação (DOU extra de 16/10/2026); demais regras, na publicação. Redução da jornada gradual (art. 6º).', 'url', 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc141.htm')))
  where c.id = cid;
end $mig$;
