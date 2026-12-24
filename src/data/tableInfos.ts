/**
 * Botão (i) nas tabelas da aula: o que é cada categoria e um exemplo.
 * Chaves: assunto → título da primeira coluna da tabela → texto exato da célula (ou do título da coluna).
 * Exemplos fictícios. O artigo de lei citado é o mesmo que a aula já traz.
 */
export type TableInfo = readonly [explanation: string, example: string];

export const TABLE_INFOS: Record<string, Record<string, Record<string, TableInfo>>> = {
  arq_gest: {
    "Fases da gestão de documentos": {
      "Fases da gestão de documentos": ["São os três momentos do trabalho com o documento: criar, usar e decidir o destino. Respondem à pergunta “o que se faz com ele?”.", "Criar um ofício, tramitar esse ofício e, no fim do prazo, decidir se ele é eliminado ou guardado."],
      "Três idades do arquivo": ["São as etapas de uso e guarda do documento. Respondem à pergunta “em que situação ele está?”.", "O mesmo processo fica no setor enquanto é usado, vai para o depósito quando quase ninguém consulta e, se tiver valor, fica guardado para sempre."],
      "Produção": ["Primeira fase da gestão. Cuida de como o documento nasce: criar só o necessário, no modelo certo e com os dados que o identificam.", "A delegacia adota um modelo único de ofício e deixa de imprimir cópias sem uso."],
      "Utilização": ["Segunda fase da gestão. Cuida do documento em uso: protocolo, tramitação, classificação, arquivamento e consulta.", "O requerimento recebe número, vai ao setor responsável e pode ser localizado a qualquer momento."],
      "Destinação": ["Terceira fase da gestão. Avalia o documento e define o destino: eliminação ou guarda permanente. Não confunda com a idade permanente, que é um dos resultados possíveis.", "Vencido o prazo da tabela, os formulários de rotina seguem para eliminação autorizada, e o relatório histórico, para o arquivo permanente."],
      "Corrente": ["Primeira idade. O documento está em curso ou é consultado com frequência, por isso fica perto de quem usa.", "Inquérito em andamento, guardado no cartório da delegacia."],
      "Intermediária": ["Segunda idade. O uso diário acabou, mas o documento ainda espera o fim do prazo para ser eliminado ou recolhido.", "Processo encerrado que aguarda no depósito o prazo previsto na tabela."],
      "Permanente": ["Terceira idade. O documento tem valor histórico, probatório ou informativo e deve ser preservado para sempre. Só chega aqui o que a avaliação indicou.", "Ato de criação da instituição, guardado no arquivo público."],
    },
    "Operação": {
      "Produção": ["É o nascimento do documento: registrar por escrito, em imagem ou em sistema algo que a atividade exige.", "O investigador redige o relatório da diligência. Antes disso havia o fato, mas ainda não havia documento."],
      "Recebimento": ["É a entrada de um documento que veio de fora do setor. Confere-se o que chegou antes de aceitar.", "Chega um requerimento que diz ter três anexos. O servidor conta os anexos e anota se faltar algum."],
      "Registro": ["É anotar os dados que identificam o documento, para que ele possa ser controlado e achado depois.", "O requerimento ganha o número 001, com data, remetente e assunto."],
      "Distribuição": ["É entregar o documento ao setor que vai cuidar dele. É a primeira entrega interna, não o percurso todo.", "Um pedido de férias que entrou pelo protocolo segue para o setor de pessoal."],
      "Tramitação": ["É o caminho do documento entre os setores, do início até a solução. Cada passagem fica anotada.", "O processo sai do setor de pessoal, passa pelo jurídico e volta com o parecer. O sistema mostra cada passo."],
      "Expedição": ["É a saída do documento para fora do órgão. É o contrário do recebimento.", "A resposta assinada é enviada ao cidadão, com registro da data de envio."],
      "Classificação": ["Liga o documento à função ou atividade que o gerou, usando o plano de classificação. Vem antes da ordenação.", "Um pedido de férias recebe o código de “pessoal”, porque nasceu dessa atividade."],
      "Ordenação": ["Define a sequência dos documentos dentro da mesma classe: por nome, número ou data.", "Dentro de “pedidos de férias”, as pastas ficam em ordem alfabética: Ana, Bruno, Carla."],
      "Arquivamento": ["É guardar o documento no lugar certo, de um jeito que permita encontrá-lo depois.", "O pedido já classificado e ordenado é colocado na pasta 12 da gaveta de pessoal."],
      "Descrição": ["É registrar as informações que apresentam o documento ou o conjunto, para quem pesquisa saber o que existe ali.", "Uma ficha informa: “Pedidos de férias, 2020 a 2024, 12 caixas”."],
    },
    "Nível": {
      "Classe (função)": ["É o nível mais amplo do plano. Representa uma grande função do órgão.", "Em uma delegacia fictícia, a classe 100 reúne tudo o que nasce da investigação criminal."],
      "Subclasse (atividade)": ["Divide a classe em atividades. O código mostra a ligação: 110 está dentro de 100.", "Dentro de “investigação criminal”, a subclasse 110 trata da apuração de crimes."],
      "Grupo": ["Divide a subclasse e chega perto dos documentos em si. É o nível mais específico desta tabela.", "Dentro da apuração de crimes, o grupo 111 reúne os inquéritos policiais."],
    },
    "Método": {
      "Alfabético": ["Guarda e procura pelo nome. É direto: quem sabe o nome vai à pasta sem consultar um índice.", "Para achar a pasta de Maria Souza, procura-se em S, porque se usa o último sobrenome."],
      "Geográfico": ["Guarda e procura pelo lugar. Serve quando a localidade é o dado mais importante da busca.", "As ocorrências ficam separadas por município: Cruzeiro do Sul, Feijó, Rio Branco."],
      "Ideográfico": ["Guarda e procura pelo assunto. Na prova também aparece como método por assunto ou temático.", "Uma pasta para contratos, outra para fiscalização, outra para pagamentos."],
      "Numérico simples": ["Cada pasta recebe um número, na ordem de chegada. Para achar pelo nome, é preciso consultar antes um índice.", "A pessoa 001 foi a primeira cadastrada. O índice informa que “João Lima” é a pasta 001."],
      "Numérico cronológico": ["Junta número e data. É comum em protocolos e processos.", "O processo 2026/001 é o primeiro aberto em 2026."],
      "Dígito-terminal": ["O número é dividido em grupos de dois algarismos e lido de trás para a frente. Ajuda em acervos com numeração longa.", "Na pasta 12-34-56, procura-se primeiro 56, depois 34 e, por fim, 12."],
    },
    "Classe fictícia": {
      "Evento inicial": ["É o fato que faz o prazo começar a contar. Sem ele, não se sabe quando o prazo termina.", "Se o evento é “encerramento”, um processo aberto em 2020 e encerrado em 2024 começa a contar em 2024."],
      "Corrente": ["Mostra por quanto tempo o documento fica perto de quem usa.", "Com “1 ano”, o processo fica no setor por um ano depois do encerramento."],
      "Intermediário": ["Mostra por quanto tempo ele ainda espera, fora do setor, antes do destino final.", "Com “2 anos”, o processo sai do setor e aguarda mais dois anos no depósito."],
      "Destino": ["É o resultado da avaliação: eliminação ou guarda permanente. Não existe terceira opção.", "Na classe A desta tabela, o destino é a eliminação regular; na B, a guarda permanente."],
    },
  },
  arq_conc: {
    "Acervo": {
      "Arquivo": ["Junta documentos porque o trabalho os gera. Ninguém escolhe peça por peça.", "Os boletins de ocorrência se acumulam à medida que a delegacia atende."],
      "Biblioteca": ["Junta obras escolhidas para leitura e consulta. Em geral, existem outros exemplares iguais.", "A biblioteca da academia de polícia compra livros de Direito Penal."],
      "Museu": ["Junta objetos escolhidos para preservar, estudar e mostrar ao público.", "Uma exposição de fardas e viaturas antigas da polícia."],
      "Coleção": ["Alguém reúne as peças de propósito, por tema ou gosto. É o contrário do acúmulo natural do arquivo.", "Uma pessoa compra fotos antigas de Rio Branco de vários donos."],
    },
    "Conceito": {
      "Proveniência": ["Cada órgão, empresa ou pessoa tem o próprio conjunto de documentos, chamado fundo. Não se mistura o que veio de produtores diferentes, mesmo que o assunto seja igual.", "Polícia Civil e Secretaria de Saúde têm papéis sobre o mesmo acidente. Cada um fica no seu fundo."],
      "Ordem original": ["Mantém a organização dada por quem produziu os documentos, quando dá para reconhecê-la. Essa ordem mostra como o trabalho era feito.", "O cartório organizava os livros por ano. O arquivo permanente mantém essa ordem e não reorganiza por assunto."],
      "Organicidade": ["Os documentos têm ligação entre si, porque nascem do mesmo trabalho. Juntos, contam a história da atividade.", "Portaria, depoimentos e relatório final de uma sindicância: um explica o outro."],
      "Unicidade": ["Cada documento tem um papel próprio no lugar em que está, mesmo que exista outro igual.", "A via do ofício que ficou com quem enviou prova o envio; a do destinatário prova o recebimento."],
      "Indivisibilidade": ["O fundo deve ficar inteiro. Espalhar ou retirar peças sem autorização destrói as ligações entre elas.", "Não se tiram as fotos dos processos para montar um álbum da delegacia."],
      "Cumulatividade / naturalidade": ["O arquivo cresce aos poucos, junto com o trabalho. Não é montado de uma vez nem por escolha.", "Cada ocorrência registrada hoje se soma às de ontem."],
    },
    "Critério": {
      "Gênero": ["Diz como a informação aparece: em texto, imagem, som, mapa ou vídeo.", "Um depoimento escrito é textual; o mesmo depoimento gravado em áudio é sonoro."],
      "Espécie": ["Diz o formato do documento, pelo jeito como as informações são dispostas.", "Ata, ofício, relatório e certidão são espécies."],
      "Tipo documental": ["É a espécie mais a atividade que a gerou.", "“Relatório” é espécie. “Relatório de fiscalização” é tipo."],
      "Suporte": ["É o material em que a informação está gravada.", "Papel, filme, pen drive e disco."],
      "Formato digital": ["É o modo como o arquivo eletrônico é gravado. Não é o suporte: o mesmo PDF pode estar em um pen drive ou em um disco.", "PDF, DOCX e JPG."],
      "Natureza do assunto": ["Diz se o conteúdo pode ser aberto a todos ou exige restrição. Depende do conteúdo, não do material.", "Um edital em PDF é ostensivo; um relatório de investigação em PDF pode ser sigiloso."],
    },
    "Natureza": {
      "Ostensivo (ou ordinário)": ["Pode ser divulgado, porque não causa prejuízo a ninguém. “Ostensivo” aqui quer dizer aberto.", "O edital do concurso, publicado para todos."],
      "Sigiloso": ["Só pode ser visto por quem tem autorização, e a guarda exige cuidado maior.", "O relatório de uma investigação em andamento, que poderia alertar os suspeitos."],
    },
    "Documento": {
      "Gênero": ["Pergunte: a informação está em texto, imagem, som ou mapa?", "A fotografia do local é iconográfica, porque informa por imagem fixa."],
      "Espécie": ["Pergunte: que formato de documento é este?", "Se registra o que aconteceu em uma reunião, é uma ata."],
      "Suporte": ["Pergunte: em que material isso está gravado?", "O vídeo do depoimento está em um DVD, que é um disco óptico."],
    },
    "Referência": {
      "Lei 8.159/1991, arts. 1º a 3º": ["É a Lei de Arquivos. Estes artigos dizem que cuidar dos arquivos é dever do poder público, o que é arquivo e o que é gestão de documentos.", "Se a questão pedir as operações da gestão, a resposta está no art. 3º: produção, tramitação, uso, avaliação e arquivamento."],
      "Lei 8.159/1991, art. 26": ["Cria o Conselho Nacional de Arquivos (CONARQ), que define a política nacional de arquivos.", "Se a questão perguntar quem define a política, marque CONARQ."],
      "Decreto 4.073/2002, arts. 10 a 12": ["Regulamenta a Lei de Arquivos e trata do Sistema Nacional de Arquivos (SINAR), que põe a política em prática.", "Para não trocar: o CONARQ define a política; o SINAR a implementa."],
    },
    "Artigo": {
      "7º": ["Diz o que é arquivo público. O que importa é a atividade pública, não só quem é o dono do papel.", "Uma empresa privada encarregada de um serviço público produz arquivo público nessa atividade."],
      "10": ["Inalienável: não pode ser vendido nem doado. Imprescritível: ninguém vira dono pela passagem do tempo.", "Quem guarda em casa há 40 anos um livro permanente do Estado não passa a ser dono dele."],
      "11": ["Diz o que é arquivo privado. Vale para empresas e também para pessoas.", "As cartas e os contratos que uma família juntou ao longo da vida formam um arquivo privado."],
      "13": ["Protege o arquivo privado declarado de interesse público e social. A venda é possível, mas sem separar o conjunto e sem mandá-lo para o exterior.", "O dono pode vender o conjunto inteiro no Brasil, mas não uma carta para cada comprador."],
      "18": ["Dá ao Arquivo Nacional a gestão e a guarda dos documentos do Executivo Federal. Estados e outros poderes têm os próprios arquivos.", "Os documentos permanentes do Governo do Acre não vão para o Arquivo Nacional por causa deste artigo."],
      "25": ["Quem destrói ou desfigura documento permanente pode responder nas três áreas ao mesmo tempo.", "Um servidor que queima um livro histórico pode responder a processo criminal, pagar o dano e ser punido no trabalho."],
    },
  },
  arq_ciclo: {
    "Fase": {
      "Corrente": ["O documento ainda está em uso ou é consultado com frequência. Mesmo parado, continua corrente se for muito consultado.", "Um processo já decidido, mas aberto toda semana para consulta."],
      "Intermediária": ["Quase ninguém consulta, mas o prazo de guarda ainda não acabou. É uma sala de espera.", "Uma prestação de contas encerrada, no depósito, à espera do prazo."],
      "Permanente": ["O documento será guardado para sempre, porque tem valor para a história, a prova ou a pesquisa.", "O livro com o registro da primeira delegacia da cidade."],
    },
    "Valor": {
      "Primário": ["É a utilidade para quem criou o documento e pelo motivo que o fez nascer. Um dia acaba.", "O recibo de pagamento serve para provar a despesa até o fim do prazo."],
      "Secundário": ["É a utilidade para outras pessoas ou outros fins, depois do uso original. É o que justifica a guarda permanente.", "Folhas de pagamento antigas ajudam um pesquisador a entender os salários da época."],
    },
    "Operação": {
      "Transferência": ["Sai do arquivo corrente e vai para o intermediário.", "No fim do ano, o cartório manda os processos encerrados para o depósito."],
      "Recolhimento": ["Entra no arquivo permanente. Pode vir do intermediário ou direto do corrente.", "O depósito envia ao arquivo público os livros avaliados como históricos."],
      "Eliminação": ["É a destruição regular do que não tem mais valor. Exige avaliação, prazo cumprido e autorização.", "Formulários de rotina com prazo vencido são destruídos depois da autorização e do registro."],
    },
    "Situação fictícia": {
      "Transferência": ["Para reconhecer: o documento saiu do uso diário, mas ainda não tem destino final.", "Palavras que ajudam: “depósito”, “aguardar o prazo”, “arquivo intermediário”."],
      "Recolhimento": ["Para reconhecer: o documento já foi avaliado e vai ficar guardado para sempre.", "Palavras que ajudam: “arquivo público”, “valor histórico”, “guarda definitiva”."],
      "Eliminação": ["Para reconhecer: o documento perdeu o valor e será destruído de forma regular.", "Palavras que ajudam: “prazo cumprido”, “sem valor”, “autorização”."],
    },
    "Momento": {
      "Encerramento": ["É o evento que faz o prazo começar a contar. Antes dele, o documento ainda está em andamento.", "O processo aberto em 2020 e encerrado em 2024 conta o prazo a partir de 2024."],
      "Após 2 anos": ["Neste caso, termina o prazo no arquivo corrente. Cada série segue o que a tabela manda.", "Encerradas em 2024, as duas séries saem do setor em 2026: a A vai para o intermediário e a B, para o permanente."],
      "Após 5 anos": ["Neste caso, termina o prazo total da série A. A série B já está no permanente e não tem data para sair.", "Encerrada em 2024, a série A só pode ser eliminada a partir de 2029, com os requisitos cumpridos."],
    },
  },
  arq_pres: {
    "Conceito": {
      "Preservação": ["É o guarda-chuva: políticas e planos para que os documentos durem e continuem acessíveis. As outras ações cabem dentro dela.", "O órgão aprova um plano com verba, responsáveis e medidas contra incêndio."],
      "Conservação preventiva": ["Age no ambiente e no modo de guardar, antes do dano. Não mexe na peça para consertar.", "Trocar lâmpadas fortes, controlar a umidade e usar caixas adequadas."],
      "Conservação interventiva": ["Age na peça que já começou a se deteriorar, para o dano parar.", "Um profissional trata uma folha frágil para que ela não continue se desfazendo."],
      "Restauração": ["Age na peça danificada para recuperar, no que for possível, a integridade e a leitura.", "Um restaurador recompõe a página rasgada de um livro de registro."],
    },
    "Suporte": {
      "Papel": ["Sofre com dobras, acidez, clipes de metal e fita adesiva comum.", "Trocar o clipe enferrujado e a fita por uma pasta adequada evita manchas e rasgos."],
      "Fotografias": ["A imagem fica em uma camada sensível. O dedo e a luz deixam marcas que não saem.", "Segurar pelas bordas e guardar cada foto em um envelope próprio."],
      "Mapas e formatos grandes": ["São grandes demais para pastas comuns, e a dobra vira rasgo com o tempo.", "Guardar a planta da delegacia aberta em uma mapoteca, e não dobrada na gaveta."],
      "Microfilmes": ["O filme se degrada com calor, umidade e gases do próprio material. O cuidado depende do tipo de filme.", "Guardar os rolos em sala com clima controlado e separar os que já mostram deterioração."],
    },
    "Agente": {
      "Físico: luz": ["A luz clareia e enfraquece o papel aos poucos. O dano se soma e não volta atrás.", "Um cartaz perto da janela desbota; o que ficou na gaveta continua nítido."],
      "Físico: temperatura": ["O calor acelera as reações que envelhecem o material.", "Um depósito sob telhado quente envelhece o papel mais depressa do que uma sala fresca."],
      "Físico: umidade": ["Muita umidade traz fungos e deforma; pouca resseca. Mudar toda hora também prejudica.", "Desligar o ar-condicionado toda noite faz a umidade subir e descer. É melhor manter estável."],
      "Químico: acidez e poluentes": ["Substâncias do próprio papel, da tinta ou do ar reagem com o documento.", "Papel de jornal fica amarelo e quebradiço por causa da acidez."],
      "Biológico: fungos, insetos e roedores": ["São seres vivos que mancham ou comem o suporte. Umidade e sujeira os atraem.", "Cupins abrem túneis em caixas encostadas na parede."],
      "Humano: manuseio e intervenção inadequados": ["É o dano causado por quem usa ou tenta consertar sem técnica.", "Molhar o dedo para virar a página ou colar um rasgo com fita comum."],
    },
    "Critério": {
      "Microfilmagem": ["Fotografa o documento em tamanho muito reduzido, em filme. A leitura precisa de ampliação e luz.", "Um rolo guarda centenas de páginas de jornais antigos, lidos em um leitor de microfilme."],
      "Digitalização": ["Converte o documento físico em arquivo digital. Facilita o acesso, mas o arquivo também precisa de cuidados para durar.", "O livro de registro é digitalizado e consultado na tela, sem tocar no original."],
      "Risco típico": ["É o que mais ameaça cada cópia com o passar do tempo.", "O filme pode se deteriorar; o arquivo digital pode ficar em um formato que nenhum programa abre."],
    },
  },
  arq_dig: {
    "Par que confunde": {
      "Digital × digitalizado": ["Digital é o gênero; digitalizado é um dos jeitos de chegar lá: nasceu em papel e foi convertido. O que nasceu no computador é nato-digital.", "Ofício escrito no editor de texto: nato-digital. Ofício em papel digitalizado: digitalizado. Os dois são digitais."],
      "Eletrônico × digital": ["Eletrônico é o que precisa de aparelho para ser lido. Digital é o eletrônico gravado em números, os bits.", "Uma fita cassete é eletrônica, mas analógica. Um arquivo MP3 é eletrônico e digital."],
      "Suporte × formato de arquivo": ["Suporte é onde está gravado. Formato é como o arquivo foi montado.", "O relatório em PDF dentro do pen drive: o pen drive é o suporte; o PDF é o formato."],
    },
    "Ponto": {
      "Perante órgão público (art. 5º)": ["Para a cópia digitalizada ter o mesmo efeito do papel diante do governo, há três exigências: assinatura digital, padrão técnico e metadados.", "Uma foto do contrato tirada no celular, sem assinatura nem metadados, não cumpre a regra."],
      "Entre particulares (art. 6º)": ["Entre empresas e pessoas a regra é mais livre: vale o meio que as partes aceitarem.", "Duas empresas combinam usar uma plataforma de assinatura eletrônica para o contrato digitalizado."],
      "Antes de digitalizar (art. 7º)": ["Primeiro se avalia, depois se digitaliza. Assim não se gasta com o que já pode ser eliminado.", "De 100 caixas, 40 já cumpriram o prazo. Só as outras 60 vão para a digitalização."],
      "Depois de digitalizar (art. 9º)": ["Cumprida a regra, o papel pode ser descartado. A exceção é o documento de valor histórico.", "O recibo comum digitalizado conforme o decreto pode ser descartado; o livro histórico, não."],
      "Fora do alcance (art. 2º, parágrafo único)": ["São casos que o decreto não regula. Não use as regras dele para esses documentos.", "Um arquivo que já nasceu digital não precisa ser “digitalizado”: o decreto não trata dele."],
    },
    "Critério": {
      "SIGAD": ["Sistema de gestão arquivística: controla o documento da produção ao destino, com classificação e prazos.", "O sistema avisa que a série cumpriu o prazo e pode ser avaliada para eliminação."],
      "GED": ["Gestão eletrônica de documentos: organiza e facilita o acesso aos arquivos, mas nem sempre controla prazos e destino.", "Um programa que guarda contratos e busca por palavra, sem saber quando cada um pode ser eliminado."],
      "Ponto de partida": ["Mostra a preocupação principal de cada sistema.", "O SIGAD pergunta “de que atividade veio?”. O GED pergunta “como acho rápido?”."],
      "Ciclo de vida": ["São as etapas do documento, da criação ao destino final. É a diferença mais cobrada entre os dois.", "Se a questão falar em controle de temporalidade e destinação, pense em SIGAD."],
      "Documentos alcançados": ["Diz que documentos o sistema controla. O SIGAD também pode controlar papel, não só arquivo digital.", "Um processo com parte em papel e parte digital, chamado híbrido, pode ser controlado no SIGAD."],
    },
    "Qualidade": {
      "Confiabilidade": ["O conteúdo merece crédito? Depende de como o documento foi feito: completo e por quem tinha autoridade.", "Uma certidão sem data e sem assinatura não é confiável, mesmo que ninguém a tenha alterado."],
      "Autenticidade": ["O documento é o que diz ser? Depende de não ter sido falsificado nem trocado no caminho.", "Um ofício com assinatura falsa não é autêntico."],
      "Integridade": ["O conteúdo está completo e sem alteração?", "Alguém muda um valor na planilha depois de assinada: ela perdeu a integridade."],
    },
    "Em Arquivologia": {
      "Em Arquivologia": ["Cadeia de custódia é a sequência, sem falhas, de quem guardou o documento. Ela sustenta a confiança de que ele não foi trocado.", "O livro passou da delegacia ao arquivo intermediário e depois ao permanente, com cada entrega registrada."],
      "No processo penal (CPP, art. 158-A)": ["Tem o mesmo nome, mas trata do vestígio do crime, e não do documento de arquivo.", "A cápsula achada no local é recolhida, lacrada e registrada a cada entrega, até o descarte."],
    },
  },
  arq_info: {
    "Necessidade": {
      "Saber a que função pertence": ["É a classificação. Vale igual para papel e digital, porque a função do órgão é uma só.", "O pedido de férias tem o mesmo código na pasta de papel e no sistema."],
      "Saber onde está": ["É a localização. No papel é um endereço físico; no digital, um identificador e o local de armazenamento.", "Papel: estante 3, caixa 12. Digital: documento 2026-0458 no repositório."],
      "Identificar por fora": ["É reconhecer sem abrir. No papel serve a etiqueta; no digital, os metadados.", "A etiqueta diz “Férias, 2024”. No arquivo digital, os metadados trazem título, autor e data."],
      "Proteger": ["É impedir perda e acesso indevido. As ferramentas mudam, mas o objetivo é o mesmo.", "Papel: sala trancada. Digital: senha, registro de acessos e cópia de segurança."],
    },
    "Caminho": {
      "Classificação": ["Busca pela atividade que gerou o documento. Encontra o conjunto.", "Para achar todos os pedidos de férias, procura-se a classe de pessoal."],
      "Indexação": ["Busca por palavras ligadas ao conteúdo: nomes, lugares, assuntos.", "Pesquisar “Feijó” e achar os documentos que citam o município, em qualquer classe."],
      "Instrumento de pesquisa": ["É uma obra de consulta que mostra o que existe no acervo e como chegar lá.", "O pesquisador lê o guia do arquivo público antes de pedir as caixas."],
    },
    "Etapa": {
      "Identificação": ["A pessoa diz quem é. Ainda não prova nada.", "Digitar a matrícula na tela de entrada."],
      "Autenticação": ["A pessoa prova que é quem disse ser.", "Digitar a senha e o código que chegou no celular."],
      "Autorização": ["O sistema decide o que essa pessoa pode fazer.", "O estagiário entra no sistema e consulta, mas o botão de excluir não aparece."],
      "Auditoria": ["Fica o registro do que cada um fez, para conferir depois.", "O relatório mostra quem abriu o processo e a que horas."],
    },
    "Grau (art. 24)": {
      "Ultrassecreta": ["É o grau mais alto, com até 25 anos. É o único que admite renovação, uma só vez.", "Classificada em 2026, pode ficar em sigilo até 2051, com uma renovação possível."],
      "Secreta": ["É o grau do meio, com até 15 anos, sem renovação.", "Classificada em 2026, o prazo máximo termina em 2041."],
      "Reservada": ["É o grau mais baixo, com até 5 anos, sem renovação.", "Classificada em 2026, o prazo máximo termina em 2031."],
    },
    "": {
      "Informação classificada": ["Foi colocada em um grau de sigilo por decisão de uma autoridade, para proteger a sociedade ou o Estado.", "Um plano de segurança classificado como reservado."],
      "Informação pessoal (art. 31)": ["Fala da vida de alguém. A proteção existe sem que uma autoridade precise classificar.", "O endereço e os dados de saúde de uma testemunha."],
      "O que protege": ["Mostra de quem é o interesse protegido.", "Plano de segurança: interesse de todos. Prontuário médico: interesse daquela pessoa."],
      "Precisa de ato de classificação?": ["Pergunta se uma autoridade precisa decidir, por escrito, o grau de sigilo.", "Ninguém precisa carimbar “sigiloso” em um prontuário para ele ser protegido."],
      "Prazo": ["É o tempo máximo da restrição. Os 100 anos são só da informação pessoal, e são um teto.", "Se a questão disser “reservada por 100 anos”, está errada: a reservada vai até 5."],
    },
    "Transparência": {
      "Ativa": ["O órgão publica por iniciativa própria.", "Os contratos aparecem no portal sem ninguém ter pedido."],
      "Passiva": ["O órgão responde a um pedido. “Passiva” não quer dizer que ele possa ficar sem responder.", "Um cidadão pede o número de viaturas, e o órgão responde."],
    },
  },
  arq_desc: {
    "Termo": {
      "Classificação": ["Organiza o documento em uso, pela função que o gerou.", "O pedido de férias recebe o código de pessoal já na chegada."],
      "Arranjo": ["Organiza o fundo já no arquivo permanente, sem misturar produtores.", "O fundo “Delegacia Geral” é dividido em seções e séries, como era o trabalho do órgão."],
      "Descrição": ["Escreve o que há no conjunto, para o pesquisador saber sem abrir as caixas.", "“Série Portarias, 1970 a 1990, 15 volumes”."],
    },
    "Instrumento": {
      "Guia": ["É a visão geral do arquivo: que fundos existem e do que tratam. Costuma ser o primeiro a consultar.", "Como o mapa da entrada do shopping: mostra as lojas, não os produtos."],
      "Inventário": ["Descreve as unidades de arquivamento de um fundo, ou de parte dele.", "Uma lista das caixas do fundo “Delegacia Geral”, com o assunto e as datas de cada uma."],
      "Catálogo": ["Descreve os documentos um por um. Pode reunir peças de mais de um fundo.", "Catálogo de fotografias: cada foto com data, lugar e autor."],
      "Repertório": ["Descreve em detalhe só os documentos escolhidos por um critério definido antes.", "Uma seleção dos documentos sobre a criação dos municípios do Acre."],
      "Índice": ["É uma lista de nomes, lugares ou assuntos que aponta onde achar. Não descreve o documento.", "“Feijó: caixas 3, 7 e 12”."],
    },
  },
};
