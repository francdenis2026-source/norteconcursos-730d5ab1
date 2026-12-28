-- Arquivologia: comentário nas 11 questões oficiais que ainda mostravam a nota interna de importação.
-- Só troca onde o comentário está vazio (board_exam_questions) ou é a nota interna (official_exam_questions).
-- Nota substituída nas da PF 2025: transcrição do caderno oficial (Edital nº 1 – PF – Policial, de 20/05/2025),
-- com gabarito conferido em 106_PF_25_GabaritosDefinitivos.xlsm. Gabaritos não mudam.
update public.board_exam_questions q set explanation = v.txt
from (values
  ('d56721a8', 'Gabarito: errado.

O começo está certo: quando uma instituição pública encerra as atividades, seus documentos são recolhidos ou passam à instituição sucessora (Lei 8.159/1991, art. 7º, § 2º).

Onde está o erro: o destino. O Arquivo Nacional cuida dos documentos do Poder Executivo federal. Documentos de órgãos do estado de Sergipe vão para o arquivo público estadual.

Macete: cada esfera cuida do que é seu. Federal vai para o Arquivo Nacional; estadual, para o arquivo do estado.'),
  ('40a5f765', 'Gabarito D, Arquivo Público do Estado do Amazonas.

Por que a D está certa: a Polícia Civil é órgão do Poder Executivo estadual. Pela Lei 8.159/1991, art. 17, cada esfera tem sua instituição arquivística.

Por que as outras estão erradas:
A) A Assembleia Legislativa é do Poder Legislativo e não administra os documentos da polícia.
B) O CONARQ define a política nacional de arquivos. Não guarda nem administra o acervo de um órgão.
C) O Arquivo Nacional cuida dos documentos do Executivo federal.
E) O arquivo da própria Polícia Civil é um setor do órgão, não a instituição arquivística do estado.

No Acre, o raciocínio é o mesmo: a polícia civil é órgão estadual.')
) as v(pid, txt)
where left(q.id::text, 8) = v.pid and q.subject ilike '%arquiv%' and coalesce(btrim(q.explanation), '') = '';

update public.official_exam_questions q set review_note = v.txt
from (values
  ('60188ac8', 'Gabarito: errado.

Onde está o erro: a sigla. Implementar a política nacional de arquivos públicos e privados é a finalidade do SINAR, o Sistema Nacional de Arquivos (Decreto 4.073/2002, art. 10).

O SIGA organiza a gestão de documentos dentro da administração pública federal. É mais restrito.

Macete: SINAR tem N de nacional; SIGA cuida da gestão nos órgãos federais.'),
  ('2ed24271', 'Gabarito: certo.

Acervo é o conjunto de documentos de uma entidade produtora ou de uma entidade custodiadora. Custodiadora é a que guarda documentos, mesmo que não os tenha produzido.

Exemplo: o arquivo público estadual guarda documentos de várias secretarias. Esse conjunto é o seu acervo.

Fonte: Dicionário Brasileiro de Terminologia Arquivística.'),
  ('1693fa1b', 'Gabarito: errado.

Onde está o erro: a Comissão Permanente de Avaliação de Documentos analisa, avalia e seleciona documentos. Ela trabalha para definir o que será guardado e o que poderá ser eliminado.

Organizar os documentos permanentes é atividade do arquivo permanente, feita por meio do arranjo.

Macete: o nome da comissão já diz a função, que é avaliar.'),
  ('362680fb', 'Gabarito: certo.

Pertinência organiza por assunto, sem levar em conta quem produziu o documento. Por isso também se chama princípio temático. Proveniência organiza pela origem, sem misturar documentos de produtores diferentes.

Cuidado: o item só diz que os dois modos existem. O princípio básico da Arquivologia é o da proveniência.

Fonte: Dicionário Brasileiro de Terminologia Arquivística.'),
  ('1c998ae6', 'Gabarito: certo.

A NOBRADE padroniza a descrição de documentos no Brasil. Com todos descrevendo do mesmo jeito, fica mais fácil pesquisar e trocar informações, dentro e fora do país.

Não confunda: a NOBRADE é a norma brasileira. A ISAD(G) é a norma internacional que serviu de base para ela.'),
  ('f4a86029', 'Gabarito: errado.

Onde está o erro: o item descreve só um trecho do caminho. Levar o documento do protocolo ao setor responsável é distribuição.

Tramitação é o curso completo do documento, desde a produção ou o recebimento até cumprir sua função administrativa. Também se chama movimentação ou trâmite.

Macete: distribuição é a primeira entrega; tramitação é a viagem inteira.

Fonte: Dicionário Brasileiro de Terminologia Arquivística.'),
  ('bf454194', 'Gabarito: errado.

Onde está o erro: a palavra “obrigatório”. No e-ARQ Brasil, pesquisar e navegar no plano de classificação por interface gráfica é requisito facultativo (item 1.1.15: “um SIGAD pode prever”).

O e-ARQ classifica cada requisito como obrigatório, altamente desejável ou facultativo. O verbo ajuda: “tem que” é obrigatório, e “pode” é facultativo.'),
  ('bbe70b7c', 'Gabarito: errado.

Onde está o erro: o item trocou dois conceitos. Corrente, intermediária e permanente são as três idades dos documentos, isto é, o ciclo de vida.

As fases da gestão de documentos são outras: produção, utilização e destinação.

Exemplo: na delegacia, criar um ofício é produção. Registrar, classificar e tramitar é utilização. Avaliar e decidir entre eliminar ou guardar é destinação.

Macete: idade é onde o documento está; fase da gestão é o que se faz com ele.'),
  ('baf04dae', 'Gabarito: certo.

Avaliar é definir prazos de guarda e destino dos documentos. O plano de destinação é o esquema que fixa esse destino, por isso é um instrumento de avaliação.

Outro instrumento de avaliação é a tabela de temporalidade, que traz também os prazos de guarda.

Fonte: Dicionário Brasileiro de Terminologia Arquivística.')
) as v(pid, txt)
where left(q.id::text, 8) = v.pid and q.subject ilike '%arquiv%' and q.review_note ~* '(transcri..o verbatim|importada? do caderno|integra..o acervo oficial|valida..o estrutural interna)';
