-- Questões autorais de cobertura do edital PC-AC, sem atribuição a provas oficiais.
begin;
do $guard$
begin
 if (select count(*) from public.syllabus_editions where contest_name='Polícia Civil do Acre' and role_name='Oficial Investigador de Polícia' and contest_year=2026) <> 1 then
  raise exception 'Edição PC-AC Investigador ausente ou ambígua';
 end if;
end $guard$;
with edition as (
 select id,source_id from public.syllabus_editions where contest_name='Polícia Civil do Acre' and role_name='Oficial Investigador de Polícia' and contest_year=2026
), q(key,discipline,lesson,point,question_text,answer,explanation,basis,difficulty,checked_at) as (
 values
 ('pcac26-cobertura-v1-001', 'Noções de Informática', 'Windows e atalhos', 'Software livre, licenças e acessibilidade', $question$Uma repartição precisa estudar, modificar e redistribuir um programa conforme sua licença. Qual característica permite essas ações?
A) As liberdades concedidas pela licença de software livre.
B) A simples gratuidade do download.
C) A ausência de qualquer licença.
D) A obrigação de usar somente um sistema operacional.
E) A proibição de acesso ao código-fonte.$question$, 'A', $feedback$Gabarito A. Software livre envolve liberdades de uso, estudo, modificação e redistribuição, observadas as condições da licença. Gratuidade isolada não garante essas liberdades.$feedback$, $basis$[]$basis$::jsonb, 'média', null),
 ('pcac26-cobertura-v1-002', 'Noções de Informática', 'Internet, e-mail e navegação', 'Camadas OSI, TCP e UDP', $question$Uma aplicação envia datagramas sem estabelecer conexão nem garantir entrega ou ordem. Qual protocolo de transporte corresponde à descrição?
A) TCP
B) UDP
C) IP
D) HTTP
E) DNS$question$, 'B', $feedback$Gabarito B. UDP opera na camada de transporte e não oferece por si só confirmação de entrega ou ordenação. TCP fornece transporte confiável e ordenado.$feedback$, $basis$[]$basis$::jsonb, 'fácil', null),
 ('pcac26-cobertura-v1-003', 'Realidade do Estado do Acre', 'Povos e sociedade', 'Segurança pública e fronteira', $question$Na faixa de fronteira do Acre, uma ação integrada entre órgãos estaduais e federais exige reconhecer qual característica territorial?
A) A divisa internacional exclusiva com a Colômbia.
B) A presença de litoral oceânico.
C) A existência de fronteiras internacionais com Peru e Bolívia.
D) A fronteira terrestre com o Paraguai.
E) O isolamento territorial de todos os demais estados.$question$, 'C', $feedback$Gabarito C. O Acre faz fronteira com Peru e Bolívia e com os estados do Amazonas e de Rondônia. A faixa de fronteira internacional favorece ações coordenadas entre esferas de governo.$feedback$, $basis$[]$basis$::jsonb, 'difícil', null),
 ('pcac26-cobertura-v1-004', 'Noções de Direito Constitucional', 'Direitos e garantias fundamentais e remédios', 'Propriedade e função social', $question$A Constituição estabelece que o direito de propriedade deve atender a qual requisito?
A) À livre disposição sem limites constitucionais.
B) À autorização prévia do município para existir.
C) À transferência obrigatória ao Estado.
D) À sua função social.
E) À exploração exclusivamente industrial.$question$, 'D', $feedback$Gabarito D. O art. 5º, XXII e XXIII, garante a propriedade e exige o atendimento à função social. Os requisitos específicos variam conforme a natureza da propriedade.$feedback$, $basis$[{"title":"Constituição Federal de 1988","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm","artigo":"Art. 5º"}]$basis$::jsonb, 'média', now()),
 ('pcac26-cobertura-v1-005', 'Noções de Direito Constitucional', 'Constituição do Acre: segurança pública e Polícia Civil', 'Constituições estaduais e simetria', $question$Ao elaborar sua Constituição, o Estado deve observar qual parâmetro expresso da Constituição Federal?
A) Somente as leis municipais.
B) A independência para afastar toda norma federal.
C) A inexistência de limites constitucionais.
D) A aprovação do texto por todos os municípios.
E) Os princípios da Constituição Federal.$question$, 'E', $feedback$Gabarito E. O art. 25 da CF prevê que os estados se organizam pelas constituições e leis que adotarem, observados os princípios da Constituição Federal.$feedback$, $basis$[{"title":"Constituição Federal de 1988","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm","artigo":"Art. 25"}]$basis$::jsonb, 'fácil', now()),
 ('pcac26-cobertura-v1-006', 'Noções de Direito Constitucional', 'Direitos políticos', 'Condições de elegibilidade', $question$Entre as condições constitucionais de elegibilidade, qual é exigida?
A) A filiação partidária.
B) A aprovação em concurso público.
C) A idade mínima de 35 anos para todo cargo.
D) A dispensa de alistamento eleitoral.
E) A filiação simultânea a dois partidos.$question$, 'A', $feedback$Gabarito A. O art. 14, § 3º, inclui a filiação partidária e outras condições, como o pleno exercício dos direitos políticos. A idade mínima varia com o cargo.$feedback$, $basis$[{"title":"Constituição Federal de 1988","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm","artigo":"Art. 14"}]$basis$::jsonb, 'difícil', now()),
 ('pcac26-cobertura-v1-007', 'Noções de Direito Constitucional', 'Direitos políticos', 'Inelegibilidade e desincompatibilização', $question$A inelegibilidade reflexa por parentesco prevista na Constituição refere-se, em regra, a quem?
A) A qualquer parente até o quinto grau em todo o país.
B) Ao cônjuge e aos parentes até o segundo grau ou por adoção das autoridades indicadas, no território de jurisdição, observada a exceção constitucional.
C) A todos os servidores públicos sem exceção.
D) Somente aos filhos maiores de 35 anos.
E) A qualquer pessoa filiada ao mesmo partido.$question$, 'B', $feedback$Gabarito B. O art. 14, § 7º, delimita parentesco, autoridades e território e prevê exceção para quem já é titular de mandato eletivo e candidato à reeleição. Prazos de desincompatibilização dependem da legislação aplicável.$feedback$, $basis$[{"title":"Constituição Federal de 1988","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm","artigo":"Art. 14"}]$basis$::jsonb, 'média', now()),
 ('pcac26-cobertura-v1-008', 'Noções de Direito Constitucional', 'Direitos políticos', 'Partidos políticos', $question$Qual característica a Constituição assegura aos partidos políticos dentro dos limites constitucionais?
A) Dispensa de prestação de contas à Justiça Eleitoral.
B) Subordinação obrigatória ao Executivo.
C) Autonomia para definir sua estrutura interna e estabelecer regras sobre organização e funcionamento.
D) Poder de impedir o pluralismo partidário.
E) Liberdade para receber recursos de entidade estrangeira.$question$, 'C', $feedback$Gabarito C. O art. 17 assegura autonomia partidária, sujeita aos princípios e regras constitucionais, inclusive prestação de contas à Justiça Eleitoral.$feedback$, $basis$[{"title":"Constituição Federal de 1988","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm","artigo":"Art. 17"}]$basis$::jsonb, 'fácil', now()),
 ('pcac26-cobertura-v1-009', 'Noções de Direito Constitucional', 'Ordem social', 'Base e objetivo da ordem social', $question$Qual é a base da ordem social segundo a Constituição?
A) A livre concorrência.
B) A soberania monetária.
C) A separação dos Poderes.
D) O primado do trabalho.
E) A exclusividade do capital.$question$, 'D', $feedback$Gabarito D. O art. 193 estabelece o primado do trabalho como base e o bem-estar e a justiça sociais como objetivo.$feedback$, $basis$[{"title":"Constituição Federal de 1988","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm","artigo":"Art. 193"}]$basis$::jsonb, 'difícil', now()),
 ('pcac26-cobertura-v1-010', 'Noções de Direito Constitucional', 'Ordem social', 'Seguridade social e saúde', $question$A seguridade social compreende um conjunto integrado de ações destinadas a assegurar direitos relativos a quais áreas?
A) Educação, cultura e esporte.
B) Saúde, habitação e transporte.
C) Previdência, segurança pública e defesa.
D) Assistência social, educação e tributação.
E) Saúde, previdência e assistência social.$question$, 'E', $feedback$Gabarito E. O art. 194 reúne saúde, previdência e assistência social. A assistência social é prestada a quem dela necessitar, independentemente de contribuição.$feedback$, $basis$[{"title":"Constituição Federal de 1988","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm","artigo":"Art. 194"}]$basis$::jsonb, 'média', now()),
 ('pcac26-cobertura-v1-011', 'Noções de Direito Constitucional', 'Ordem social', 'Educação, cultura e ciência', $question$Na Constituição, o ensino é direito de todos e dever de quais sujeitos?
A) Do Estado e da família, com colaboração da sociedade.
B) Somente do município.
C) Exclusivamente das instituições privadas.
D) Apenas da família.
E) Somente da União, sem colaboração.$question$, 'A', $feedback$Gabarito A. O art. 205 estabelece o direito à educação e o dever do Estado e da família, com colaboração da sociedade.$feedback$, $basis$[{"title":"Constituição Federal de 1988","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm","artigo":"Art. 205"}]$basis$::jsonb, 'fácil', now()),
 ('pcac26-cobertura-v1-012', 'Noções de Direito Constitucional', 'Ordem social', 'Família, criança e idoso', $question$A proteção com absoluta prioridade à criança e ao adolescente é dever de quem?
A) Exclusivamente do Estado.
B) Da família, da sociedade e do Estado.
C) Somente dos pais.
D) Apenas do Conselho Tutelar.
E) Somente da escola.$question$, 'B', $feedback$Gabarito B. O art. 227 atribui à família, à sociedade e ao Estado o dever de assegurar os direitos ali previstos com absoluta prioridade.$feedback$, $basis$[{"title":"Constituição Federal de 1988","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm","artigo":"Art. 227"}]$basis$::jsonb, 'difícil', now()),
 ('pcac26-cobertura-v1-013', 'Noções de Direito Constitucional', 'Ordem social', 'Povos indígenas', $question$A Constituição reconhece aos povos indígenas direitos originários sobre quais terras?
A) Somente as compradas com recursos públicos.
B) Todas as terras privadas do município.
C) As que tradicionalmente ocupam.
D) Apenas aquelas que ocupam temporariamente para comércio.
E) Exclusivamente as terras urbanas.$question$, 'C', $feedback$Gabarito C. O art. 231 reconhece os direitos originários sobre as terras tradicionalmente ocupadas e atribui à União sua demarcação e proteção.$feedback$, $basis$[{"title":"Constituição Federal de 1988","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm","artigo":"Art. 231"}]$basis$::jsonb, 'média', now()),
 ('pcac26-cobertura-v1-014', 'Estatística', 'Valor esperado', 'Propriedades e variância da variável aleatória', $question$Uma variável assume 0 e 2 com probabilidades iguais. Qual é sua variância?
A) 0
B) 2
C) 4
D) 1
E) 0,5$question$, 'D', $feedback$Gabarito D. A média é 1. Os desvios quadráticos são 1 e 1; a média ponderada desses valores é 1.$feedback$, $basis$[]$basis$::jsonb, 'fácil', null),
 ('pcac26-cobertura-v1-015', 'Estatística', 'Distribuição binomial', 'Média e variância da binomial', $question$Em 10 tentativas independentes com probabilidade de sucesso 0,2, qual é a variância binomial?
A) 2
B) 8
C) 0,2
D) 10
E) 1,6$question$, 'E', $feedback$Gabarito E. Na binomial, a variância é n·p·(1−p). Assim, 10·0,2·0,8 = 1,6.$feedback$, $basis$[]$basis$::jsonb, 'difícil', null),
 ('pcac26-cobertura-v1-016', 'Estatística', 'Distribuição de Poisson', 'Média, variância e propriedades', $question$Se o número de ocorrências segue Poisson com parâmetro 3, qual é a variância?
A) 3
B) 9
C) 1,5
D) 6
E) √3$question$, 'A', $feedback$Gabarito A. Na distribuição de Poisson, média e variância são iguais ao parâmetro λ. O desvio padrão é √λ.$feedback$, $basis$[]$basis$::jsonb, 'média', null),
 ('pcac26-cobertura-v1-017', 'Estatística', 'Análise combinatória e progressões', 'Contagem: ordem e princípio multiplicativo', $question$Uma equipe escolhe um entre 4 formulários e um entre 3 horários. Quantas combinações de formulário e horário existem?
A) 7
B) 12
C) 4
D) 3
E) 24$question$, 'B', $feedback$Gabarito B. Pelo princípio multiplicativo, cada um dos quatro formulários admite três horários. São 4 × 3 = 12 pares.$feedback$, $basis$[]$basis$::jsonb, 'fácil', null),
 ('pcac26-cobertura-v1-018', 'Estatística', 'Análise combinatória e progressões', 'Progressões aritmética e geométrica', $question$Uma sequência começa em 5 e cada termo aumenta 3 unidades. Qual é o sexto termo?
A) 18
B) 23
C) 20
D) 15
E) 30$question$, 'C', $feedback$Gabarito C. Na PA, aₙ = a₁ + (n−1)r. Para n = 6, temos 5 + 5·3 = 20.$feedback$, $basis$[]$basis$::jsonb, 'difícil', null),
 ('pcac26-cobertura-v1-019', 'Arquivologia', 'Descrição, classificação e avaliação (NOBRADE, SIGAD)', 'Arranjo e instrumentos de pesquisa', $question$Um arquivo deseja oferecer uma visão sintética dos fundos e das condições gerais de consulta. Qual instrumento é especialmente adequado?
A) Termo de eliminação.
B) Tabela de temporalidade.
C) Guia de transferência.
D) Guia de arquivo.
E) Comprovante de protocolo.$question$, 'D', $feedback$Gabarito D. O guia apresenta informações gerais sobre a instituição e seus fundos ou coleções. A tabela de temporalidade estabelece prazos e destinação.$feedback$, $basis$[]$basis$::jsonb, 'média', null),
 ('pcac26-cobertura-v1-020', 'Análise de Dados e Informações', 'Métodos de análise (fatos, inferências, hipóteses)', 'Avaliação da fonte e do conteúdo', $question$Dois relatos digitais repetem a mesma afirmação e ambos citam uma única postagem. Qual procedimento ajuda a avaliar a informação?
A) Contar os dois relatos como confirmações independentes.
B) Aceitar a informação pelo número de compartilhamentos.
C) Descartar a fonte sem examinar seu conteúdo.
D) Tratar a repetição como prova de autenticidade.
E) Verificar a fonte original e buscar confirmação independente.$question$, 'E', $feedback$Gabarito E. Relatos derivados da mesma origem não constituem confirmação independente. Verificar procedência, data e evidências ajuda a avaliar a confiabilidade.$feedback$, $basis$[]$basis$::jsonb, 'fácil', null),
 ('pcac26-cobertura-v1-021', 'Língua Portuguesa', 'Concordância verbal e nominal', 'Concordância verbal e nominal', $question$Assinale a frase em que a concordância verbal está adequada à norma-padrão.
A) Faz dois anos que o arquivo foi transferido.
B) Fazem dois anos que o arquivo foi transferido.
C) Houveram falhas no registro.
D) Existe documentos pendentes.
E) Devem haver novas cópias.$question$, 'A', $feedback$Gabarito A. Fazer indicando tempo decorrido é impessoal e fica no singular. Haver com sentido de existir também é impessoal; existir concorda com seu sujeito.$feedback$, $basis$[]$basis$::jsonb, 'difícil', null),
 ('pcac26-cobertura-v1-022', 'Raciocínio Lógico', 'Condicionais e equivalências', 'Condicionais e equivalências', $question$A afirmação 'Se o processo foi registrado, então recebeu número' é falsa somente quando
A) o processo não foi registrado e recebeu número.
B) o processo foi registrado e não recebeu número.
C) o processo não foi registrado e não recebeu número.
D) o processo foi registrado e recebeu número.
E) ambas as proposições são verdadeiras ou ambas falsas.$question$, 'B', $feedback$Gabarito B. Uma condicional P → Q é falsa apenas quando P é verdadeira e Q é falsa. O antecedente precisa ocorrer sem o consequente.$feedback$, $basis$[]$basis$::jsonb, 'média', null),
 ('pcac26-cobertura-v1-023', 'Realidade do Estado do Acre', 'Geografia do Acre', 'Geografia do Acre', $question$Qual rio atravessa a cidade de Rio Branco, capital do Acre?
A) Rio Purus.
B) Rio Juruá.
C) Rio Acre.
D) Rio Madeira.
E) Rio Tarauacá.$question$, 'C', $feedback$Gabarito C. Rio Branco se desenvolveu às margens do rio Acre. O Juruá e o Purus pertencem a outras bacias importantes na região.$feedback$, $basis$[]$basis$::jsonb, 'fácil', null),
 ('pcac26-cobertura-v1-024', 'Noções de Direito Constitucional', 'Administração Pública e servidores (arts. 37 a 41)', 'Administração Pública e servidores (arts. 37 a 41)', $question$Uma campanha oficial promove pessoalmente uma autoridade com seu nome e imagem. Qual regra constitucional é diretamente relevante?
A) A exigência de voto secreto.
B) A autonomia partidária.
C) A imunidade parlamentar.
D) A vedação à promoção pessoal na publicidade oficial.
E) A liberdade de associação sindical.$question$, 'D', $feedback$Gabarito D. O art. 37, § 1º, exige caráter educativo, informativo ou de orientação social e veda elementos que caracterizem promoção pessoal.$feedback$, $basis$[{"title":"Constituição Federal de 1988","url":"https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm","artigo":"Art. 37"}]$basis$::jsonb, 'difícil', now()),
 ('pcac26-cobertura-v1-025', 'Noções de Direito Administrativo', 'Atos administrativos', 'Atos administrativos', $question$No âmbito da Lei 9.784/1999, a Administração Federal identifica ilegalidade em ato administrativo e o desfaz. Qual instituto descreve a medida?
A) Revogação.
B) Convalidação automática.
C) Delegação.
D) Avocação.
E) Anulação.$question$, 'E', $feedback$Gabarito E. O art. 53 determina a anulação de atos com vício de legalidade. A revogação se fundamenta em conveniência e oportunidade, respeitados os direitos adquiridos.$feedback$, $basis$[{"title":"Lei 9.784/1999","url":"https://www.planalto.gov.br/ccivil_03/leis/l9784.htm","artigo":"Art. 53"}]$basis$::jsonb, 'média', now()),
 ('pcac26-cobertura-v1-026', 'Noções de Direito Penal e Processual Penal', 'Prova, perícia e identificação criminal', 'Prova, perícia e identificação criminal', $question$Na cadeia de custódia, qual é a finalidade do registro das movimentações do vestígio?
A) Documentar sua posse e manuseio desde o reconhecimento até o descarte.
B) Dispensar o exame pericial em todos os casos.
C) Substituir a identificação do vestígio por presunção.
D) Autorizar acesso irrestrito ao material.
E) Eliminar o registro de quem recebeu o vestígio.$question$, 'A', $feedback$Gabarito A. O CPP, art. 158-A, define a cadeia de custódia como procedimentos para manter e documentar a história cronológica do vestígio.$feedback$, $basis$[{"title":"Código de Processo Penal","url":"https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm","artigo":"Art. 158-A"}]$basis$::jsonb, 'fácil', now()),
 ('pcac26-cobertura-v1-027', 'Legislação Institucional', 'Lei Orgânica Nacional das Polícias Civis (Lei 14.735/2023)', 'Lei Orgânica Nacional das Polícias Civis (Lei 14.735/2023)', $question$Segundo a Lei Orgânica Nacional das Polícias Civis, qual cargo consta no quadro policial ao lado do delegado?
A) Agente penitenciário.
B) Oficial investigador de polícia.
C) Promotor de justiça.
D) Escrivão judicial.
E) Auditor fiscal.$question$, 'B', $feedback$Gabarito B. O art. 19 da Lei 14.735/2023 inclui delegado e oficial investigador, além do perito oficial criminal na hipótese prevista no inciso III.$feedback$, $basis$[{"title":"Lei 14.735/2023","url":"https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14735.htm","artigo":"Art. 19"}]$basis$::jsonb, 'difícil', now()),
 ('pcac26-cobertura-v1-028', 'Contabilidade Geral e Análise Financeira', 'Conceitos fundamentais (patrimônio, ativo, passivo, PL)', 'Conceitos fundamentais (patrimônio, ativo, passivo, PL)', $question$Uma entidade tem ativo de R$ 120 mil e passivo de R$ 75 mil. Qual é o patrimônio líquido?
A) R$ 195 mil.
B) R$ 75 mil.
C) R$ 45 mil.
D) R$ 120 mil.
E) R$ 30 mil.$question$, 'C', $feedback$Gabarito C. A equação patrimonial é ativo = passivo + patrimônio líquido. Logo, PL = 120 − 75 = 45 mil.$feedback$, $basis$[]$basis$::jsonb, 'média', null),
 ('pcac26-cobertura-v1-029', 'Estatística', 'Distribuição de frequências, tabelas e gráficos', 'Distribuição de frequências, tabelas e gráficos', $question$Em uma amostra de 80 registros, 20 pertencem a uma categoria. Qual é sua frequência relativa?
A) 20%.
B) 40%.
C) 4%.
D) 25%.
E) 60%.$question$, 'D', $feedback$Gabarito D. A frequência relativa é 20/80 = 0,25, equivalente a 25%.$feedback$, $basis$[]$basis$::jsonb, 'fácil', null),
 ('pcac26-cobertura-v1-030', 'Arquivologia', 'Ciclo de vida dos documentos (três idades)', 'Ciclo de vida dos documentos (três idades)', $question$Um processo é consultado raramente, aguarda o fim do prazo de guarda e ainda pode ser eliminado ou recolhido. Em qual fase está?
A) Corrente.
B) Permanente.
C) Produção.
D) Descrição.
E) Intermediária.$question$, 'E', $feedback$Gabarito E. Na fase intermediária, o uso é reduzido e o documento aguarda a destinação prevista na avaliação e na tabela de temporalidade.$feedback$, $basis$[]$basis$::jsonb, 'difícil', null),
 ('pcac26-cobertura-v1-031', 'Tecnologia da Informação e Segurança da Informação', 'Criptografia, hash, blockchain e perícia digital', 'Criptografia, hash, blockchain e perícia digital', $question$Ao conferir o hash de um arquivo com um valor de referência confiável, qual propriedade se busca verificar?
A) A integridade do conteúdo.
B) A identidade do autor por si só.
C) A confidencialidade do arquivo.
D) A disponibilidade da rede.
E) A localização geográfica do usuário.$question$, 'A', $feedback$Gabarito A. O hash permite comparar a integridade dos bytes com uma referência confiável. Isoladamente, não prova autoria nem cifra o conteúdo.$feedback$, $basis$[]$basis$::jsonb, 'média', null),
 ('pcac26-cobertura-v1-032', 'Análise de Dados e Informações', 'Análise de vínculos', 'Análise de vínculos', $question$Dois registros mencionam o mesmo telefone. Qual conclusão é adequada em uma análise inicial de vínculos?
A) Está comprovada a identidade das pessoas.
B) Há uma coincidência a verificar com outras evidências.
C) Está comprovada a prática de crime.
D) Os registros têm necessariamente a mesma origem.
E) O telefone identifica com certeza o usuário atual.$question$, 'B', $feedback$Gabarito B. Uma coincidência pode sugerir um vínculo, mas exige verificação de contexto, datas e fontes antes de uma conclusão.$feedback$, $basis$[]$basis$::jsonb, 'fácil', null),
 ('pcac26-cobertura-v1-033', 'Noções de Administração', 'Controle', 'Controle', $question$Na função administrativa de controle, o que se faz ao comparar resultados reais com metas?
A) Define-se exclusivamente a missão inicial.
B) Eliminam-se indicadores de desempenho.
C) Identificam-se desvios para orientar correções.
D) Distribuem-se cargos sem acompanhar resultados.
E) Substitui-se todo planejamento por improvisação.$question$, 'C', $feedback$Gabarito C. O controle compara desempenho e padrões, identifica desvios e orienta ajustes. O planejamento estabelece objetivos e meios.$feedback$, $basis$[]$basis$::jsonb, 'difícil', null)
)
insert into public.curated_question_catalog
 (source_id,syllabus_topic_id,external_item_key,contest_name,contest_year,career_name,exam_board,subject,subtopic,question_text,official_answer,explanation,legal_basis,difficulty,content_status,is_original,law_version_checked_at,tested_topic)
select e.source_id,t.id,q.key,'Polícia Civil do Acre',2026,'Oficial Investigador de Polícia','AUTORAL',q.discipline,q.lesson,q.question_text,q.answer,q.explanation,q.basis,q.difficulty,'active',true,q.checked_at,q.point
from edition e cross join q join public.syllabus_topics t on t.edition_id=e.id and t.discipline=q.discipline
where not exists (select 1 from public.curated_question_catalog c where c.source_id=e.source_id and c.external_item_key=q.key);
do $check$
begin
 if (select count(*) from public.curated_question_catalog where external_item_key like 'pcac26-cobertura-v1-%' and is_original) <> 33 then
  raise exception 'Quantidade de questões de cobertura divergente';
 end if;
end $check$;
commit;
