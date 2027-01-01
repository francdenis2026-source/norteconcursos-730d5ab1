-- Arquivologia: 9 questões autorais de treino (estilo IDECAN) sobre o item 5 do Anexo III
-- (Documentos digitais), que a contagem pedida pelo Franc mostrou ser o item mais carente
-- (só 7 questões ativas, bem abaixo dos outros itens). Questões autorais, não são
-- transcrição de prova. Gabaritos conferidos em: Decreto nº 10.278/2020 (digitalização de
-- documentos); e-ARQ Brasil — Modelo de Requisitos para SIGAD (Conarq, Resolução nº 25/2007
-- e nº 32/2010, versão 1.1, 2011); Diretrizes para a implementação de repositórios
-- arquivísticos digitais confiáveis — RDC-Arq (Arquivo Nacional/Conarq, 2015); Orientação
-- Técnica nº 3 da Câmara Técnica de Documentos Eletrônicos do Conarq (2015, cenários de uso
-- de RDC-Arq com SIGAD).
-- Idempotente: a chave única (board, contest_name, career_name, exam_year, exam_type,
-- item_number) já existe em public.board_exam_questions; ON CONFLICT DO NOTHING evita
-- duplicar se este arquivo for rodado mais de uma vez.
insert into public.board_exam_questions
  (contest_name, board, exam_type, exam_year, state, career_category, career_name, subject, tested_topic, syllabus_topic_id, difficulty,
   item_number, stem, options, official_answer, explanation, content_status, needs_visual, legal_review_required, source_url, answer_key_url, verified_at, review_note)
select 'PC-AC 2026 — reforço autoral (estilo IDECAN) — lote 07, documentos digitais (Arquivologia)', 'AUTORAL', 'Autoral', 2026, 'AC', 'Polícia Civil', 'Oficial Investigador', 'Arquivologia',
  v.topic, '2d81efdc-c368-4a26-a615-e667f7e9f453'::uuid, 'média', v.n, v.stem, v.options::jsonb, v.answer, v.txt, 'active', false, false,
  'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/decreto/d10278.htm',
  'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/decreto/d10278.htm', now(),
  'Questão autoral de treino, inspirada no formato IDECAN. Não é transcrição de prova.'
from (values
  (1, 'Arquivologia: documentos digitais', 'A diferença essencial entre um documento nato-digital e um documento digitalizado, conforme o Decreto nº 10.278/2020, está em que:', '{"A": "o nato-digital é produzido originalmente em formato digital, enquanto o digitalizado é o representante digital de um documento físico, obtido por processo de digitalização.", "B": "o nato-digital sempre tem valor histórico, e o digitalizado nunca tem.", "C": "só o documento digitalizado pode ser eliminado; o nato-digital nunca pode.", "D": "o nato-digital exige assinatura ICP-Brasil, e o digitalizado nunca exige.", "E": "ambos são, por definição, a mesma coisa, sem distinção jurídica."}', 'A', 'Gabarito A. O documento nato-digital é aquele produzido originalmente em formato digital (não passou pelo papel); o documento digitalizado é o representante digital do documento físico e de seus metadados, obtido pelo processo de digitalização (Decreto 10.278/2020, art. 3º).

Por que as outras estão erradas: B) o valor histórico depende do conteúdo e da avaliação documental, não da origem nato-digital ou digitalizada. C) a possibilidade de eliminação depende da tabela de temporalidade, não dessa distinção. D) a exigência de certificação ICP-Brasil do Decreto 10.278/2020 é justamente para o documento digitalizado valer perante o poder público, não o contrário. E) a distinção tem efeito jurídico real, inclusive para saber se o decreto de digitalização se aplica.

Macete: nato-digital nasce digital; digitalizado é a cópia digital (+ metadados) de um documento físico.

Fonte: Decreto nº 10.278/2020, art. 3º.'),
  (2, 'Arquivologia: documentos digitais', 'O Decreto nº 10.278/2020, que trata da digitalização de documentos físicos, expressamente NÃO se aplica a:', '{"A": "documentos administrativos comuns de órgãos públicos.", "B": "documentos nato-digitais, documentos de identificação e documentos de porte obrigatório, entre outras exceções do art. 2º.", "C": "qualquer documento produzido por pessoa jurídica de direito público.", "D": "documentos de valor histórico, que são sempre digitalizados por esse decreto.", "E": "documentos produzidos por particulares, que nunca podem ser digitalizados."}', 'B', 'Gabarito B. O art. 2º do Decreto nº 10.278/2020 exclui expressamente do seu alcance, entre outros, os documentos nato-digitais (já produzidos em meio eletrônico), os referentes a operações do sistema financeiro, os em microfilme, os de identificação e os de porte obrigatório.

Por que as outras estão erradas: A) documentos administrativos comuns de órgãos públicos estão, em regra, dentro do alcance do decreto. C) nem todo documento de pessoa jurídica de direito público está automaticamente incluído; há exceções específicas. D) documentos de valor histórico podem até ser digitalizados, mas o decreto trata da digitalização em geral, e o valor histórico é, na verdade, a ressalva que impede o descarte do físico depois. E) documentos de particulares também podem ser digitalizados conforme o decreto, não estão excluídos por serem de pessoa privada.

Macete: o decreto exclui quem já nasce digital e alguns tipos específicos (identificação, porte obrigatório, sistema financeiro, microfilme).

Fonte: Decreto nº 10.278/2020, art. 2º.'),
  (3, 'Arquivologia: documentos digitais', 'Para que o documento digitalizado produza os mesmos efeitos legais do documento físico original perante o poder público, o Decreto nº 10.278/2020 exige, entre outros requisitos, que ele seja:', '{"A": "impresso novamente em papel timbrado antes de ser arquivado.", "B": "assinado digitalmente com certificado no padrão ICP-Brasil, de modo a garantir a autoria da digitalização e a integridade do documento.", "C": "armazenado exclusivamente em mídia óptica (CD ou DVD).", "D": "autenticado em cartório físico antes da digitalização.", "E": "enviado por correio eletrônico ao destinatário final."}', 'B', 'Gabarito B. O art. 5º, inciso I, do Decreto nº 10.278/2020 exige que o documento digitalizado seja assinado digitalmente com certificado no padrão ICP-Brasil, justamente para assegurar a autoria da digitalização e a integridade do documento e de seus metadados.

Por que as outras estão erradas: A) reimprimir em papel contraria o próprio sentido da digitalização. C) o decreto não exige mídia óptica específica como requisito de validade. D) autenticação em cartório físico não é o requisito central do decreto, que trata de assinatura digital. E) o envio por e-mail não é, por si só, requisito de validade da digitalização.

Macete: sem assinatura digital ICP-Brasil, o digitalizado não tem o mesmo efeito legal do físico perante o poder público.

Fonte: Decreto nº 10.278/2020, art. 5º, I.'),
  (4, 'Arquivologia: documentos digitais', 'De acordo com o Anexo I do Decreto nº 10.278/2020, o formato de arquivo indicado para a digitalização de textos impressos (com ou sem ilustração, em preto e branco ou em cores) é o:', '{"A": "DOCX.", "B": "JPEG.", "C": "PDF/A.", "D": "TXT.", "E": "ZIP."}', 'C', 'Gabarito C. O Anexo I do Decreto nº 10.278/2020 indica o PDF/A como formato de arquivo para a digitalização de textos impressos, seja em preto e branco, seja com ilustração e cores, justamente por ser um formato voltado à preservação de longo prazo.

Por que as outras estão erradas: A) DOCX é formato editável, não indicado para a digitalização de texto impresso como representação fiel do original. B) JPEG é indicado pelo decreto para fotografias e cartazes, não para textos. D) TXT não preserva a formatação visual do documento original. E) ZIP é um formato de compactação, não um formato de arquivo de imagem/documento.

Macete: PDF/A é pra texto (inclusive manuscrito); imagem pura (foto, cartaz, planta) usa PNG.

Fonte: Decreto nº 10.278/2020, Anexo I.'),
  (5, 'Arquivologia: documentos digitais', 'Após a digitalização de um documento físico, realizada conforme o Decreto nº 10.278/2020, o descarte do documento físico original:', '{"A": "é sempre proibido, independentemente do conteúdo.", "B": "é permitido, ressalvado o documento físico que apresente conteúdo de valor histórico.", "C": "só pode ocorrer depois de 100 anos da digitalização.", "D": "depende exclusivamente da vontade do servidor que digitalizou.", "E": "é obrigatório em até 24 horas após a digitalização."}', 'B', 'Gabarito B. O art. 9º do Decreto nº 10.278/2020 permite o descarte do documento físico após a digitalização realizada conforme o decreto, ressalvado aquele que apresente conteúdo de valor histórico, que deve ser preservado.

Por que as outras estão erradas: A) o descarte não é sempre proibido; é permitido, com a ressalva do valor histórico. C) não há prazo de 100 anos fixado pelo decreto para o descarte. D) a decisão não é exclusiva e informal do servidor; segue o decreto e, na prática, a avaliação documental e a tabela de temporalidade. E) não há prazo de 24 horas; o descarte segue os procedimentos e prazos próprios da gestão documental do órgão.

Macete: digitalizou certo, pode descartar o físico — menos o que tiver valor histórico.

Fonte: Decreto nº 10.278/2020, art. 9º.'),
  (6, 'Arquivologia: documentos digitais', 'Um Sistema Informatizado de Gestão Arquivística de Documentos (SIGAD) é definido, no e-ARQ Brasil, como o sistema desenvolvido para:', '{"A": "apenas armazenar documentos digitais, sem qualquer outra função.", "B": "produzir, receber, armazenar, dar acesso e destinar documentos arquivísticos em ambiente eletrônico.", "C": "substituir integralmente a necessidade de uma tabela de temporalidade.", "D": "apenas digitalizar documentos físicos, sem geri-los depois.", "E": "eliminar automaticamente documentos sem qualquer avaliação prévia."}', 'B', 'Gabarito B. O e-ARQ Brasil define o SIGAD como o sistema desenvolvido para produzir, receber, armazenar, dar acesso e destinar documentos arquivísticos em ambiente eletrônico, cobrindo todo o ciclo de gestão, não só o armazenamento.

Por que as outras estão erradas: A) o SIGAD vai muito além do simples armazenamento; inclui captura, classificação, avaliação, destinação, entre outras funções. C) o SIGAD aplica a tabela de temporalidade, mas não a substitui; ela continua sendo um instrumento necessário. D) a digitalização de documentos físicos é só uma forma de entrada de documentos no sistema, não a função central do SIGAD. E) a eliminação no SIGAD segue a avaliação e a tabela de temporalidade, não ocorre de forma automática e sem critério.

Macete: SIGAD cobre o ciclo inteiro — produzir, receber, guardar, dar acesso e destinar —, não só guardar.

Fonte: e-ARQ Brasil — Modelo de Requisitos para Sistemas Informatizados de Gestão Arquivística de Documentos, versão 1.1 (Conarq, 2011), Resolução Conarq nº 25/2007, art. 1º, §3º.'),
  (7, 'Arquivologia: documentos digitais', 'O e-ARQ Brasil, adotado pelo Conselho Nacional de Arquivos (Conarq) por meio da Resolução nº 25/2007 (com os metadados inseridos pela Resolução nº 32/2010), é:', '{"A": "uma lei federal que obriga a digitalização de todo o acervo público.", "B": "um modelo de requisitos para sistemas informatizados de gestão arquivística de documentos (SIGAD), com especificações técnicas, funcionais e de metadados.", "C": "um software pronto, distribuído gratuitamente pelo Arquivo Nacional.", "D": "um repositório digital confiável mantido pelo Conarq.", "E": "a tabela de temporalidade oficial da administração pública federal."}', 'B', 'Gabarito B. O e-ARQ Brasil é um modelo de requisitos — não um software pronto nem uma lei —, que orienta a implantação da gestão arquivística de documentos e fornece especificações técnicas, funcionais e de metadados para orientar a aquisição ou o desenvolvimento de SIGAD, independentemente da plataforma tecnológica.

Por que as outras estão erradas: A) não é lei, é um modelo de requisitos recomendado pelo Conarq. C) não é um software distribuído; é uma especificação que outros sistemas devem seguir. D) repositório digital confiável (RDC-Arq) é um conceito distinto, de preservação, tratado em outro documento do Conarq. E) o e-ARQ Brasil não é a tabela de temporalidade; ele trata de requisitos de sistema, e a tabela é outro instrumento de gestão documental.

Macete: e-ARQ Brasil é "manual de requisitos" para o sistema (SIGAD), não o sistema em si.

Fonte: Resolução Conarq nº 25/2007 e nº 32/2010; e-ARQ Brasil, versão 1.1 (Conarq, 2011).'),
  (8, 'Arquivologia: documentos digitais', 'Um Repositório Arquivístico Digital Confiável (RDC-Arq), segundo as diretrizes do Conarq, difere de um SIGAD porque:', '{"A": "o RDC-Arq gerencia a tramitação dos documentos no dia a dia, e o SIGAD só preserva.", "B": "o SIGAD trata da gestão arquivística (produção, tramitação, avaliação, destinação) dos documentos, enquanto o RDC-Arq é o ambiente de preservação e acesso de longo prazo, sobretudo na idade permanente.", "C": "são exatamente a mesma coisa, apenas com nomes diferentes.", "D": "o RDC-Arq só existe para documentos físicos, nunca digitais.", "E": "o SIGAD só é usado na idade permanente, e o RDC-Arq só nas idades corrente e intermediária."}', 'B', 'Gabarito B. O SIGAD é voltado à gestão arquivística do documento digital nas fases corrente e intermediária (produção, tramitação, avaliação, destinação); o RDC-Arq é o ambiente de preservação e acesso pelo tempo necessário, especialmente na idade permanente, para onde os documentos digitais de guarda permanente devem ser recolhidos — e, nessa idade, o RDC-Arq não permite a eliminação dos documentos.

Por que as outras estão erradas: A) é o SIGAD, e não o RDC-Arq, que gerencia a tramitação do dia a dia; o RDC-Arq não deve ser confundido com o ambiente de gestão de documentos. C) são conceitos distintos e complementares, não sinônimos. D) o RDC-Arq existe justamente para documentos arquivísticos digitais, não físicos. E) o SIGAD pode ser usado nas idades corrente e intermediária (e o RDC-Arq também pode apoiá-lo nessas fases); é na idade permanente que o recolhimento a um RDC-Arq se torna obrigatório.

Macete: SIGAD gerencia o documento enquanto ele "trabalha"; RDC-Arq preserva o documento depois, principalmente na idade permanente.

Fonte: Orientação Técnica nº 3 da Câmara Técnica de Documentos Eletrônicos (Conarq, 2015); Diretrizes para a implementação de RDC-Arq (Arquivo Nacional/Conarq, 2015).'),
  (9, 'Arquivologia: documentos digitais', 'Segundo as diretrizes do Conarq sobre repositórios digitais, um equívoco comum é considerar que um repositório digital se resume a uma solução de armazenamento (storage). Na realidade:', '{"A": "o armazenamento (storage) é apenas um componente do repositório digital, que deve também organizar, recuperar e preservar os documentos mantendo sua relação orgânica e autenticidade.", "B": "armazenamento e repositório digital são sinônimos perfeitos, sem qualquer distinção técnica.", "C": "um repositório digital nunca precisa de armazenamento de qualquer tipo.", "D": "o armazenamento é mais abrangente que o repositório digital, e o contém.", "E": "repositório digital é um conceito exclusivo de provas de concurso, sem uso real na Arquivologia."}', 'A', 'Gabarito A. As diretrizes do Conarq alertam que um repositório digital não se resume a uma solução de armazenamento: o armazenamento (storage) é apenas um dos componentes do repositório, que deve também organizar, recuperar e preservar os documentos arquivísticos mantendo a relação orgânica entre eles e a autenticidade (identidade e integridade).

Por que as outras estão erradas: B) não são sinônimos; o repositório é mais amplo, incluindo organização, recuperação e preservação, além do armazenamento em si. C) todo repositório digital precisa de alguma forma de armazenamento; o que se nega é que ele se resuma a isso. D) a relação é inversa: o armazenamento é parte do repositório, não o contrário. E) é um conceito real e normatizado pelo Conarq, usado na prática por instituições arquivísticas, não uma criação artificial de prova.

Macete: repositório digital = armazenamento + organização + recuperação + preservação (com autenticidade).

Fonte: Diretrizes para a implementação de repositórios arquivísticos digitais confiáveis — RDC-Arq (Arquivo Nacional/Conarq, 2015).')
) as v(n, topic, stem, options, answer, txt)
on conflict (board, contest_name, career_name, exam_year, exam_type, item_number) do nothing;
