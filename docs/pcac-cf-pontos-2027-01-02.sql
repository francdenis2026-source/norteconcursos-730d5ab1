-- Norte Concursos · PC-AC · Oficial Investigador. Lote editorial único; não executar novamente.
begin;
do $pcac$
declare
  n integer;
  e uuid := 'b2a15f6c-7cad-417c-8407-67e33fc9dc47';
  t uuid := 'f03fb59a-4ba9-483b-9d33-673fed427a26';
  d text := 'Noções de Direito Constitucional';
  lote jsonb := $items$[
  {
    "external_item_key": "pcac26-cf-pontos-01",
    "tested_topic": "Separação dos Poderes",
    "subtopic": "Princípios fundamentais (arts. 1º a 4º)",
    "question_text": "Em uma exposição sobre o art. 2º da Constituição Federal, um candidato afirma que a independência dos Poderes impede qualquer participação de um deles em decisões de outro. Qual avaliação está correta?\n\nA) A afirmação procede, porque a independência exclui os controles recíprocos.\nB) A afirmação procede apenas quanto ao Judiciário, que é hierarquicamente superior aos demais.\nC) A afirmação está errada, pois a harmonia exige autorização prévia do Legislativo para qualquer ato dos demais Poderes.\nD) A afirmação está errada, pois o Executivo pode rever qualquer decisão judicial quando houver interesse público.\nE) A afirmação está errada, pois a independência convive com a harmonia e com os controles previstos na Constituição.",
    "official_answer": "E",
    "explanation": "Gabarito E. O art. 2º combina independência e harmonia. A independência não impede controles constitucionais. Também não cria hierarquia, veto geral de um Poder sobre os outros ou necessidade de autorização legislativa para todo ato.",
    "difficulty": "média",
    "legal_basis": [
      {
        "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm",
        "title": "Constituição Federal de 1988",
        "artigo": "Art. 2º"
      }
    ],
    "point": "cp_pod"
  },
  {
    "external_item_key": "pcac26-cf-pontos-02",
    "tested_topic": "Separação dos Poderes",
    "subtopic": "Princípios fundamentais (arts. 1º a 4º)",
    "question_text": "O Presidente da República veta um projeto de lei por considerá-lo contrário ao interesse público. Um parlamentar sustenta que a separação dos Poderes torna o veto definitivo. Qual solução respeita a Constituição Federal?\n\nA) O veto deve ser revisto exclusivamente pelo Supremo Tribunal Federal.\nB) O Congresso Nacional pode apreciar o veto em sessão conjunta e rejeitá-lo pelo voto da maioria absoluta dos deputados e dos senadores.\nC) A Câmara dos Deputados pode afastar o veto por maioria simples, sem participação do Senado.\nD) O veto só pode ser revogado pelo próprio Presidente da República.\nE) O Senado Federal deve apreciar o veto sozinho, por maioria de dois terços.",
    "official_answer": "B",
    "explanation": "Gabarito B. O veto presidencial e a sua apreciação pelo Congresso exemplificam o controle recíproco. O art. 66, § 4º, exige sessão conjunta e maioria absoluta dos deputados e dos senadores para a rejeição. O veto não é definitivo nem depende de revisão judicial.",
    "difficulty": "média",
    "legal_basis": [
      {
        "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm",
        "title": "Constituição Federal de 1988",
        "artigo": "Art. 2º"
      },
      {
        "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm",
        "title": "Constituição Federal de 1988",
        "artigo": "Art. 66, §§ 1º e 4º"
      }
    ],
    "point": "cp_pod"
  },
  {
    "external_item_key": "pcac26-cf-pontos-03",
    "tested_topic": "Separação dos Poderes",
    "subtopic": "Princípios fundamentais (arts. 1º a 4º)",
    "question_text": "Uma proposta de emenda atribui ao Executivo a decisão final sobre toda controvérsia judicial e extingue a independência dos demais Poderes. Considerando o limite material ao poder de reforma, qual é o tratamento constitucional dessa proposta?\n\nA) Pode ser aprovada desde que obtenha unanimidade nas duas Casas do Congresso.\nB) Pode ser deliberada desde que o Presidente da República a sancione.\nC) Não pode ser objeto de deliberação, pois tende a abolir a separação dos Poderes.\nD) Pode ser deliberada se a alteração tiver duração limitada a uma legislatura.\nE) Não pode ser votada na Câmara dos Deputados, mas pode ser aprovada pelo Senado Federal.",
    "official_answer": "C",
    "explanation": "Gabarito C. O art. 60, § 4º, III, protege a separação dos Poderes. O impedimento atinge a própria deliberação da proposta tendente a abolir essa separação. Nem quórum reforçado nem aprovação por uma única Casa resolvem o vício.",
    "difficulty": "média",
    "legal_basis": [
      {
        "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm",
        "title": "Constituição Federal de 1988",
        "artigo": "Art. 2º"
      },
      {
        "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm",
        "title": "Constituição Federal de 1988",
        "artigo": "Art. 60, § 4º, III"
      }
    ],
    "point": "cp_pod"
  },
  {
    "external_item_key": "pcac26-cf-pontos-04",
    "tested_topic": "Relações internacionais",
    "subtopic": "Princípios fundamentais (arts. 1º a 4º)",
    "question_text": "Um estudante separou três expressões da Constituição Federal: I. soberania; II. redução das desigualdades sociais e regionais; III. concessão de asilo político. Qual sequência classifica corretamente I, II e III?\n\nA) Objetivo fundamental, princípio das relações internacionais e fundamento da República.\nB) Princípio das relações internacionais, fundamento da República e objetivo fundamental.\nC) Fundamento da República, princípio das relações internacionais e objetivo fundamental.\nD) Fundamento da República, objetivo fundamental e princípio das relações internacionais.\nE) Objetivo fundamental, fundamento da República e princípio das relações internacionais.",
    "official_answer": "D",
    "explanation": "Gabarito D. A soberania está no art. 1º, I. A redução das desigualdades integra o objetivo do art. 3º, III. O asilo político aparece no art. 4º, X. A armadilha é confundir soberania, fundamento, com independência nacional, princípio das relações internacionais.",
    "difficulty": "média",
    "legal_basis": [
      {
        "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm",
        "title": "Constituição Federal de 1988",
        "artigo": "Art. 1º, I"
      },
      {
        "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm",
        "title": "Constituição Federal de 1988",
        "artigo": "Art. 3º, III"
      },
      {
        "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm",
        "title": "Constituição Federal de 1988",
        "artigo": "Art. 4º, X"
      }
    ],
    "point": "cp_int"
  },
  {
    "external_item_key": "pcac26-cf-pontos-05",
    "tested_topic": "Relações internacionais",
    "subtopic": "Princípios fundamentais (arts. 1º a 4º)",
    "question_text": "Um grupo de estudo propõe diferentes recortes para a integração regional prevista na Constituição brasileira. Qual formulação reproduz o alcance do parágrafo único do art. 4º?\n\nA) Integração econômica, política, social e cultural dos povos da América Latina para formar uma comunidade latino-americana de nações.\nB) Integração econômica e militar dos povos da América do Sul para criar uma força de defesa comum.\nC) Integração comercial e cultural de todos os Estados americanos para instituir uma união aduaneira.\nD) Integração política e social exclusiva dos países vizinhos do Brasil para formar uma federação.\nE) Integração econômica e diplomática dos países de língua portuguesa para instituir um mercado único.",
    "official_answer": "A",
    "explanation": "Gabarito A. A Constituição abrange quatro dimensões e se refere à América Latina, não apenas aos vizinhos ou à América do Sul. A finalidade é uma comunidade de nações, não uma federação, aliança militar ou mera união comercial.",
    "difficulty": "fácil",
    "legal_basis": [
      {
        "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm",
        "title": "Constituição Federal de 1988",
        "artigo": "Art. 4º, parágrafo único"
      }
    ],
    "point": "cp_int"
  },
  {
    "external_item_key": "pcac26-cf-pontos-06",
    "tested_topic": "Relações internacionais",
    "subtopic": "Princípios fundamentais (arts. 1º a 4º)",
    "question_text": "Dois Estados divergem sobre a aplicação de um acordo internacional. O Brasil oferece apoio à negociação entre eles. Qual alternativa reúne os dois princípios do art. 4º da Constituição Federal que mais diretamente justificam essa iniciativa?\n\nA) Independência nacional e pluralismo político.\nB) Soberania e cidadania.\nC) Defesa da paz e solução pacífica dos conflitos.\nD) Concessão de asilo político e redução das desigualdades regionais.\nE) Valores sociais do trabalho e livre iniciativa.",
    "official_answer": "C",
    "explanation": "Gabarito C. A mediação busca evitar a escalada do conflito e construir uma saída negociada. Isso corresponde aos incisos VI e VII. As outras combinações misturam fundamentos e objetivos internos ou indicam institutos sem relação direta com o caso.",
    "difficulty": "média",
    "legal_basis": [
      {
        "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm",
        "title": "Constituição Federal de 1988",
        "artigo": "Art. 4º, VI e VII"
      }
    ],
    "point": "cp_int"
  },
  {
    "external_item_key": "pcac26-cf-pontos-07",
    "tested_topic": "Propriedade e função social",
    "subtopic": "Direitos e garantias fundamentais e remédios",
    "question_text": "Diante de uma enchente que ameaça a população, a autoridade competente utiliza temporariamente um galpão particular para abrigar famílias. O imóvel é devolvido sem dano. Segundo o art. 5º, XXV, da Constituição Federal, qual é a consequência?\n\nA) A propriedade passa ao Estado, com pagamento prévio em dinheiro.\nB) O uso é permitido diante do perigo público iminente. A indenização posterior prevista nesse inciso depende de dano.\nC) A autoridade deve pagar indenização antes do uso, mesmo que não haja dano.\nD) O uso só é permitido após decreto de desapropriação por interesse social.\nE) A indenização é sempre devida após a devolução, independentemente de dano.",
    "official_answer": "B",
    "explanation": "Gabarito B. A requisição permite o uso de bem particular diante do perigo iminente, sem transferir a propriedade. O inciso XXV prevê indenização posterior se houver dano. O pagamento prévio em dinheiro é a regra da desapropriação, não desta hipótese.",
    "difficulty": "média",
    "legal_basis": [
      {
        "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm",
        "title": "Constituição Federal de 1988",
        "artigo": "Art. 5º, XXV"
      }
    ],
    "point": "cd_prop"
  },
  {
    "external_item_key": "pcac26-cf-pontos-08",
    "tested_topic": "Propriedade e função social",
    "subtopic": "Direitos e garantias fundamentais e remédios",
    "question_text": "Um município pretende desapropriar um imóvel para construir uma escola. Não incide nenhuma exceção constitucional quanto à indenização. Qual regra deve orientar o procedimento?\n\nA) Pagamento em títulos da dívida agrária, por se tratar de interesse coletivo.\nB) Indenização posterior, condicionada à demonstração de dano físico ao imóvel.\nC) Transferência gratuita, pois a finalidade educacional dispensa pagamento.\nD) Depósito de valor simbólico antes da ocupação, sem exigência de justa indenização.\nE) Procedimento definido em lei, com indenização justa e prévia em dinheiro.",
    "official_answer": "E",
    "explanation": "Gabarito E. O art. 5º, XXIV, estabelece a regra geral para desapropriação por necessidade ou utilidade pública ou por interesse social. O enunciado exclui as exceções. A finalidade pública não elimina a indenização, e a condição de dano pertence à requisição.",
    "difficulty": "média",
    "legal_basis": [
      {
        "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm",
        "title": "Constituição Federal de 1988",
        "artigo": "Art. 5º, XXIV"
      }
    ],
    "point": "cd_prop"
  },
  {
    "external_item_key": "pcac26-cf-pontos-09",
    "tested_topic": "Propriedade e função social",
    "subtopic": "Direitos e garantias fundamentais e remédios",
    "question_text": "Uma família cultiva uma pequena propriedade rural, assim definida em lei. O credor pretende penhorar o imóvel para cobrar dívida contraída na compra de sementes para a produção familiar. Considerando o art. 5º, XXVI, da Constituição Federal, assinale a alternativa correta.\n\nA) A propriedade está protegida contra essa penhora, pois a família trabalha a terra e o débito decorre da atividade produtiva.\nB) A proteção não se aplica, pois o crédito foi usado na produção agrícola.\nC) A proteção depende de o imóvel estar situado em área urbana.\nD) A penhora é obrigatória se o contrato de compra das sementes estiver documentado.\nE) A proteção decorre exclusivamente do tamanho do imóvel, ainda que a família não trabalhe a terra.",
    "official_answer": "A",
    "explanation": "Gabarito A. O caso reúne os requisitos do inciso XXVI: pequena propriedade rural na forma da lei, trabalho familiar e dívida ligada à produção. A origem produtiva do débito é razão para a proteção, não para afastá-la. O tamanho sozinho não basta.",
    "difficulty": "média",
    "legal_basis": [
      {
        "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm",
        "title": "Constituição Federal de 1988",
        "artigo": "Art. 5º, XXVI"
      }
    ],
    "point": "cd_prop"
  },
  {
    "external_item_key": "pcac26-cf-pontos-10",
    "tested_topic": "Tratados de direitos humanos",
    "subtopic": "Direitos e garantias fundamentais e remédios",
    "question_text": "Uma convenção sobre direitos humanos recebeu três quintos dos votos dos membros da Câmara dos Deputados em dois turnos. No Senado, obteve a mesma proporção em turno único. Para alcançar a equivalência prevista no art. 5º, § 3º, da Constituição Federal, o que falta?\n\nA) Uma votação conjunta do Congresso por maioria simples.\nB) A aprovação em turno único pela Câmara dos Deputados, com nova contagem dos votos.\nC) A aprovação do texto pelo Supremo Tribunal Federal, em sessão plenária.\nD) A aprovação em segundo turno no Senado, por três quintos dos votos de seus membros.\nE) A aprovação em segundo turno no Senado, por maioria dos presentes.",
    "official_answer": "D",
    "explanation": "Gabarito D. O rito exige dois turnos em cada Casa. A Câmara cumpriu a exigência, mas o Senado ainda precisa de um segundo turno. O quórum é calculado sobre os membros da Casa, e não apenas sobre os presentes.",
    "difficulty": "média",
    "legal_basis": [
      {
        "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm",
        "title": "Constituição Federal de 1988",
        "artigo": "Art. 5º, § 3º"
      }
    ],
    "point": "cd_trat"
  },
  {
    "external_item_key": "pcac26-cf-pontos-11",
    "tested_topic": "Tratados de direitos humanos",
    "subtopic": "Direitos e garantias fundamentais e remédios",
    "question_text": "Dois tratados sobre direitos humanos foram regularmente incorporados ao ordenamento brasileiro. O tratado X cumpriu o rito do art. 5º, § 3º, e o tratado Y seguiu o procedimento comum. Conforme a Constituição Federal e a jurisprudência do STF, qual é a posição de cada um?\n\nA) X e Y são equivalentes a emendas constitucionais por tratarem de direitos humanos.\nB) X equivale a emenda constitucional, e Y tem posição supralegal.\nC) X está acima da Constituição, e Y equivale a lei ordinária.\nD) X tem posição supralegal, e Y equivale a emenda constitucional.\nE) X e Y têm posição de lei ordinária, pois são instrumentos internacionais.",
    "official_answer": "B",
    "explanation": "Gabarito B. O objeto dos dois tratados é o mesmo, mas o procedimento de aprovação é diferente. O rito qualificado confere equivalência a emenda. Sem esse rito, o STF situa o tratado de direitos humanos acima das leis e abaixo da Constituição.",
    "difficulty": "média",
    "legal_basis": [
      {
        "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm",
        "title": "Constituição Federal de 1988",
        "artigo": "Art. 5º, § 3º"
      },
      {
        "url": "https://portal.stf.jus.br/jurisprudencia/obterInteiroTeor.asp?idDocumento=753910283",
        "title": "STF — supralegalidade dos tratados de direitos humanos",
        "artigo": "RE 466.343 — entendimento citado nos itens 5 e 7"
      }
    ],
    "point": "cd_trat"
  },
  {
    "external_item_key": "pcac26-cf-pontos-12",
    "tested_topic": "Tratados de direitos humanos",
    "subtopic": "Direitos e garantias fundamentais e remédios",
    "question_text": "Uma lei ordinária posterior entra em conflito com uma regra de tratado de direitos humanos regularmente incorporado sem o rito do art. 5º, § 3º. A Constituição não contém regra incompatível com o tratado. Segundo a orientação do STF, como resolver esse conflito?\n\nA) A regra legal incompatível deixa de ser aplicável no ponto de conflito, pois o tratado tem força supralegal.\nB) A lei ordinária prevalece porque é posterior ao tratado.\nC) O tratado prevalece porque qualquer tratado de direitos humanos é superior à própria Constituição.\nD) A lei prevalece até que o tratado seja aprovado novamente como emenda constitucional.\nE) O conflito deve ser resolvido como se ambas as normas tivessem necessariamente força de lei ordinária.",
    "official_answer": "A",
    "explanation": "Gabarito A. A supralegalidade impede a aplicação da lei ordinária incompatível, ainda que posterior. Não se trata de superioridade sobre a Constituição nem de equivalência automática a emenda. A data da lei não supera a diferença de hierarquia.",
    "difficulty": "difícil",
    "legal_basis": [
      {
        "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm",
        "title": "Constituição Federal de 1988",
        "artigo": "Art. 5º, §§ 2º e 3º"
      },
      {
        "url": "https://portal.stf.jus.br/jurisprudencia/obterInteiroTeor.asp?idDocumento=753910283",
        "title": "STF — supralegalidade dos tratados de direitos humanos",
        "artigo": "RE 466.343 — entendimento citado nos itens 5 e 7"
      }
    ],
    "point": "cd_trat"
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
       or exists (select 1 from public.curated_question_catalog c where c.external_item_key=r.external_item_key
           or split_part(c.question_text,E'\n',1) = split_part(r.question_text,E'\n',1))
       or exists (select 1 from public.board_exam_questions b where b.stem=split_part(r.question_text,E'\n\n',1))
  ) then raise exception 'Lote inválido ou já cadastrado'; end if;
  insert into public.curated_question_catalog
    (source_id,syllabus_topic_id,external_item_key,contest_name,contest_year,career_name,exam_board,subject,
     subtopic,tested_topic,question_text,official_answer,explanation,legal_basis,difficulty,content_status,
     is_original,law_version_checked_at,verified_at,state,career_category,role_type,didactic_provenance)
  select e,t,r.external_item_key,'Polícia Civil do Acre',2026,'Oficial Investigador de Polícia','AUTORAL',d,
     r.subtopic,r.tested_topic,r.question_text,r.official_answer,r.explanation,r.legal_basis,r.difficulty,'active',true,now(),now(),
     'AC','policial','Oficial Investigador de Polícia',
     jsonb_build_object('kind','original_question','authored',true,'is_original',true,'not_official_exam',true,
       'origin','Norte Concursos — questão autoral','target_style','IDECAN','source_board_style','IDECAN',
       'source_basis','Edital nº 001/2026 SEAD/PCAC — Anexo III','target_exam','PC-AC 2026 — Oficial Investigador de Polícia',
       'review_date','2027-01-02','batch','pcac26-cf-pontos','focus',r.point)
  from jsonb_to_recordset(lote) as r(external_item_key text,question_text text,official_answer text,explanation text,
    legal_basis jsonb,difficulty text,subtopic text,tested_topic text,point text);
  get diagnostics n = row_count;
  if n<>12 then raise exception 'Inserções divergentes: %', n; end if;
end $pcac$;
commit;
