#!/usr/bin/env python3
"""Reforço dos itens do Anexo III de TI (4.5 redes, 4.6 segurança, 4.7 metadados, 4.8 organização de dados): 45 questões com resolução didática."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from qlib import Q, salvar

# ---------------- 4.7 METADADOS ----------------
Q("ti_meta","Ao analisar o cabeçalho completo de um e-mail, o perito percorre as linhas \"Received\". Para reconstruir o caminho da mensagem, da origem ao destino, ele deve lê-las:",
 "de baixo para cima, porque cada servidor acrescenta sua linha no topo",
 [("de cima para baixo, porque a primeira linha é a origem","a primeira linha do topo registra o <b>último</b> servidor, o que entregou a mensagem."),("somente a linha \"From\", que contém todo o caminho","o campo \"From\" informa o remetente declarado e pode ser falsificado; ele não mostra o caminho."),("em ordem alfabética dos servidores","a ordem é cronológica, e não alfabética."),("ignorando as linhas \"Received\", que não têm valor técnico","elas são justamente o histórico dos servidores por onde a mensagem passou.")],
 ["<b>O que é o cabeçalho:</b> o e-mail traz, além do texto, informações técnicas ocultas: quem enviou, quando e por quais servidores a mensagem passou. São <b>metadados</b>.","<b>Como o \"Received\" é gravado:</b> cada servidor que recebe a mensagem <b>acrescenta uma linha no topo</b> do cabeçalho.","<b>Consequência:</b> a linha mais antiga (primeiro servidor, perto da origem) fica <b>embaixo</b>; a mais nova (servidor final) fica <b>em cima</b>.","<b>Como ler:</b> começa-se pela <b>última linha \"Received\"</b> e sobe-se até a primeira.","<b>Cuidado:</b> o campo \"From\" é declarado pelo remetente e pode ser falsificado. Já os \"Received\" dos servidores do próprio provedor são mais confiáveis."],
 "Received do e-mail: leia de baixo para cima. From pode ser falsificado.","A leitura correta do cabeçalho de e-mail (campo Received).")

Q("ti_meta","Um perito copia, pelo próprio sistema operacional e sem proteção contra escrita, os arquivos de um pen drive apreendido. O principal risco dessa conduta para a prova é:",
 "alterar metadados, como as datas de acesso, comprometendo a integridade da evidência",
 [("apagar automaticamente todos os arquivos do pen drive","a cópia comum não apaga os arquivos; o problema é a alteração dos rastros."),("aumentar a capacidade de armazenamento do pen drive","isso não ocorre."),("tornar os arquivos públicos na internet","a cópia local não publica arquivos."),("nenhum, pois abrir arquivos nunca altera nada","abrir ou copiar pode modificar datas de último acesso e outros metadados.")],
 ["<b>O problema:</b> ao abrir ou copiar arquivos de um dispositivo ligado ao computador, o sistema pode <b>gravar</b> nele, mudando, por exemplo, a <b>data do último acesso</b>.","<b>Por que isso importa:</b> a prova digital precisa ser preservada tal como encontrada. Se o estado original muda, a defesa pode questionar sua <b>integridade</b>.","<b>A forma correta:</b> usar <b>bloqueador de escrita</b> (hardware ou software) e fazer uma <b>cópia forense</b> (bit a bit), trabalhando sempre sobre a cópia.","<b>Como provar que nada mudou:</b> calcular o <b>hash</b> do original e da cópia e comparar."],
 "Perícia: bloqueador de escrita + cópia forense + hash. Copiar direto pode alterar metadados.","O risco de manusear uma mídia apreendida sem cuidados forenses.")

Q("ti_meta","Ao examinar uma fotografia digital, o perito vê no campo \"Software\" dos metadados o nome de um programa de edição de imagens. Essa informação indica:",
 "indício de que o arquivo passou por esse programa, o que deve ser confrontado com outras evidências",
 [("prova definitiva de que a imagem é falsa","o programa pode ter sido usado apenas para ajustes simples, como cortar ou clarear; não prova falsificação."),("que a foto foi tirada sempre com GPS ligado","o campo de software não informa o GPS."),("que a foto não pode ter sido tirada por celular","celulares também têm aplicativos de edição."),("nada, porque metadados nunca podem ser consultados","eles podem, sim, ser consultados e valem como indício.")],
 ["<b>O que é o campo:</b> no padrão EXIF, o campo <b>Software</b> costuma registrar o programa que salvou o arquivo por último.","<b>O que ele sugere:</b> que a imagem foi <b>aberta e salva</b> em um programa de edição, ou seja, pode ter sido modificada.","<b>O limite:</b> editar não é o mesmo que falsificar. Cortar, girar ou melhorar a luz também deixa esse rastro.","<b>Como proceder:</b> tratar como <b>indício</b> e confrontar com outras fontes, como o arquivo original, outros metadados e análise da imagem."],
 "Metadado é indício, não prova absoluta: confronte com outras fontes.","O valor probatório de um metadado.")

Q("ti_meta","O campo \"Autor\" que aparece nas propriedades de um documento digital deve ser interpretado, na investigação, como:",
 "o nome configurado no programa usado, que é um indício de autoria, mas pode ser alterado",
 [("prova inequívoca de quem redigiu o documento","o nome é preenchido pelo programa conforme a configuração e pode ser trocado por qualquer pessoa."),("o nome do dono legal do computador, sempre","o campo reflete a configuração do programa, e não a titularidade do equipamento."),("o nome da pessoa que imprimiu o documento","a impressão não define o campo \"Autor\"."),("um dado criptografado, sem utilidade","é um dado legível e pode ajudar como indício.")],
 ["<b>De onde vem o nome:</b> os programas de escritório gravam como autor o <b>nome de usuário configurado</b> no próprio programa ou no sistema.","<b>O que isso permite:</b> ligar o documento a um usuário, empresa ou computador, o que ajuda a <b>formar hipóteses</b>.","<b>Por que não é prova:</b> qualquer pessoa pode mudar esse nome, ou o documento pode ter sido criado em um computador emprestado.","<b>Boa prática:</b> cruzar o autor com outras evidências, como data, histórico de revisões e conta usada."],
 "Autor nos metadados = indício. Confirme com outras provas.","Como interpretar o metadado de autoria.")

Q("ti_meta","Um arquivo é copiado de uma pasta para outra no mesmo computador. Em regra, na cópia criada, a data de criação:",
 "passa a ser a do momento da cópia, enquanto a data de modificação costuma ser preservada",
 [("é sempre apagada e fica em branco","a cópia recebe uma nova data de criação."),("permanece igual à do arquivo original","o arquivo copiado é um arquivo novo, então a criação é a da cópia."),("passa a ser a data de 1º de janeiro de 1970","esse valor é só uma referência técnica interna de algumas plataformas."),("é a data em que o arquivo será excluído","isso não existe como metadado de criação.")],
 ["<b>Três datas comuns:</b> <b>criação</b>, <b>modificação</b> e <b>último acesso</b>.","<b>O que a cópia faz:</b> gera um <b>arquivo novo</b>. Por isso a data de <b>criação</b> da cópia é a de agora.","<b>O que costuma ser mantido:</b> a data de <b>modificação</b> do conteúdo original.","<b>Resultado curioso:</b> a cópia pode mostrar criação <b>posterior</b> à modificação. Isso é normal e não indica adulteração.","<b>Lição para a perícia:</b> interpretar as datas conforme o comportamento do sistema, antes de tirar conclusões."],
 "Copiar = criação nova, modificação preservada. Criação > modificação pode ser normal.","O comportamento das datas ao copiar arquivos.")

Q("ti_meta","Título, autor, assunto e palavras-chave de um documento são exemplos de metadados:",
 "descritivos, pois ajudam a identificar e localizar o conteúdo",
 [("estruturais, pois organizam as partes de um objeto digital","metadados estruturais descrevem a organização das partes (capítulos, páginas, ordem)."),("administrativos, pois tratam apenas de permissões e preservação","os administrativos tratam de gestão, direitos, formato técnico e preservação."),("criptográficos, pois protegem o arquivo","metadado não é, por si, criptografia."),("inexistentes, pois metadado só existe em fotografias","há metadados em documentos, e-mails, vídeos, áudios e outros arquivos.")],
 ["<b>Metadado:</b> é o <b>dado sobre o dado</b>. Como a ficha de um livro na biblioteca: título, autor, assunto.","<b>Tipo 1, descritivo:</b> serve para <b>identificar e encontrar</b> o item (título, autor, assunto, palavras-chave).","<b>Tipo 2, estrutural:</b> mostra <b>como as partes se organizam</b> (ordem das páginas, capítulos).","<b>Tipo 3, administrativo:</b> trata de <b>gestão</b>: formato, tamanho, direitos de uso, permissões, preservação.","<b>Aplicando:</b> título, autor, assunto e palavras-chave = <b>descritivos</b>."],
 "Descritivo = achar (título, autor, assunto). Estrutural = organizar. Administrativo = gerir.","A classificação dos metadados.")

Q("ti_meta","O extrato de chamadas de uma linha telefônica, com número de origem, número de destino, data, hora e duração, sem o áudio das conversas, é um exemplo de:",
 "metadados da comunicação",
 [("conteúdo da comunicação","o conteúdo seria o que foi dito nas conversas, ou seja, o áudio."),("dado anonimizado","o extrato identifica as linhas envolvidas; não é anonimizado."),("backup incremental","isso é um tipo de cópia de segurança, e não um registro de ligações."),("código-fonte do aplicativo","não se trata de programa.")],
 ["<b>Dois níveis em uma comunicação:</b> o <b>conteúdo</b> (o que foi dito ou escrito) e os <b>dados sobre a comunicação</b> (quem, quando, quanto tempo, de onde).","<b>O extrato de chamadas:</b> informa número de origem e de destino, data, hora e duração. Não traz o áudio.","<b>Logo:</b> são <b>metadados</b> da comunicação.","<b>Por que ajudam a investigar:</b> mostram <b>vínculos</b> entre pessoas, horários e frequência de contato, mesmo sem o conteúdo.","<b>Cuidado jurídico:</b> acessar o conteúdo das comunicações é mais restrito do que acessar registros, e depende de autorização legal."],
 "Metadados da comunicação: quem, quando, quanto tempo. Conteúdo é o que foi dito.","A diferença entre conteúdo e metadados da comunicação.")

Q("ti_meta","Em muitos sistemas de arquivos, quando um arquivo é excluído sem que o espaço seja sobrescrito, normalmente ocorre que:",
 "o espaço é marcado como livre, e os dados podem permanecer até serem sobrescritos, permitindo recuperação",
 [("os dados são destruídos fisicamente no mesmo instante","a exclusão comum não apaga fisicamente o conteúdo."),("o arquivo é enviado automaticamente à polícia","isso não ocorre."),("o conteúdo é criptografado com a senha do usuário","a exclusão não criptografa nada."),("o sistema impede qualquer recuperação","enquanto o espaço não é reutilizado, é possível recuperar o conteúdo.")],
 ["<b>Imagine o sistema de arquivos como o índice de um livro:</b> ele diz onde cada arquivo está.","<b>Ao excluir:</b> o índice <b>apaga a entrada</b> e marca o espaço como <b>disponível</b>. O conteúdo em si continua lá.","<b>Quando some de verdade:</b> só quando novos dados <b>sobrescrevem</b> aquele espaço.","<b>Na perícia:</b> por isso é possível <b>recuperar arquivos apagados</b>, enquanto não houver sobrescrita.","<b>Para apagar de verdade:</b> usa-se <b>sobrescrita segura</b> ou destruição do meio."],
 "Excluir só libera o espaço: o dado fica até ser sobrescrito. Perícia recupera.","O que acontece com um arquivo excluído.")

Q("ti_meta","A data e a hora gravadas nos metadados de uma foto dependem do relógio do aparelho que a produziu. Por isso, na perícia, esses valores devem ser tratados como:",
 "indícios, que precisam ser confrontados com outras fontes, pois o relógio pode estar errado ou ter sido alterado",
 [("verdade absoluta, pois o aparelho nunca erra","o relógio pode estar desregulado ou ter sido ajustado de propósito."),("irrelevantes, pois o relógio é sempre falso","na maioria dos casos, são úteis; só não são infalíveis."),("dados protegidos por sigilo fiscal","isso não tem relação com o tema."),("sempre iguais à hora do servidor do provedor","o aparelho usa o próprio relógio.")],
 ["<b>De onde vem a data:</b> o <b>relógio interno</b> do aparelho no momento do clique.","<b>O que pode dar errado:</b> relógio desregulado, fuso horário trocado ou alteração <b>proposital</b> da data.","<b>Como tratar:</b> a data é um <b>indício</b>, e não uma verdade absoluta.","<b>Como reforçar:</b> comparar com <b>fontes independentes</b>, como registros de servidores, de operadoras, câmeras próximas e outros arquivos do mesmo aparelho."],
 "Data do aparelho = indício. Confirme com registros de servidores e operadoras.","A confiabilidade das datas gravadas em metadados.")

Q("ti_meta","Um arquivo \"foto.jpg\" foi renomeado para \"planilha.xls\", mas continua sendo uma imagem. O perito consegue identificar o tipo real do arquivo pela:",
 "assinatura do arquivo (os bytes iniciais, chamados de \"magic number\")",
 [("extensão do nome, que nunca pode ser alterada","a extensão é só parte do nome e qualquer um pode mudar."),("data de criação","a data não revela o tipo."),("cor do ícone na tela","o ícone depende da extensão e do sistema."),("quantidade de letras no nome","isso não informa o tipo.")],
 ["<b>Extensão:</b> é só o final do nome (.jpg, .xls). Trocar o nome <b>não muda o conteúdo</b>.","<b>Assinatura do arquivo:</b> os primeiros bytes de cada formato têm um padrão próprio, o chamado <b>magic number</b>.","<b>Exemplo:</b> arquivos JPEG começam com uma sequência de bytes característica, e PDF começa com \"%PDF\".","<b>Na perícia:</b> ferramentas comparam a assinatura com a extensão. Se divergem, o arquivo pode ter sido <b>disfarçado</b>.","<b>Conclusão:</b> o tipo real se identifica pela <b>assinatura</b>, e não pelo nome."],
 "Extensão engana; assinatura (magic number) mostra o tipo real.","Como identificar o tipo real de um arquivo.")

Q("ti_meta","Dois arquivos têm nomes e datas diferentes, mas o mesmo valor de hash SHA-256. Isso indica que:",
 "o conteúdo dos dois arquivos é idêntico, mesmo que os metadados sejam diferentes",
 [("o conteúdo é totalmente diferente","hashes iguais indicam conteúdos iguais."),("um dos arquivos foi criptografado","o hash não revela criptografia."),("os dois têm o mesmo dono","o hash não identifica o dono."),("o hash foi calculado sobre o nome do arquivo","o hash é calculado sobre o conteúdo (bytes), e não sobre o nome.")],
 ["<b>Hash:</b> é uma \"impressão digital\" do <b>conteúdo</b> do arquivo, calculada por um algoritmo (SHA-256, por exemplo).","<b>Propriedade-chave:</b> conteúdos iguais geram o <b>mesmo hash</b>; qualquer mudança, mesmo de um bit, muda o hash.","<b>O que o hash não considera:</b> nome, data e outros metadados do sistema de arquivos.","<b>Logo:</b> mesmo hash com nomes e datas diferentes significa <b>mesmo conteúdo</b>.","<b>Uso na perícia:</b> provar que a cópia é idêntica ao original e achar arquivos duplicados."],
 "Mesmo hash = mesmo conteúdo, ainda que nome e datas difiram.","A relação entre hash, conteúdo e metadados.")

Q("ti_meta","Um perito quer saber em que computador e por qual usuário um documento do Office foi salvo pela última vez. A informação que mais ajuda é:",
 "o campo de metadados \"última modificação por\" (e dados da aplicação) nas propriedades do documento",
 [("o tamanho do papel da impressora","isso não indica quem salvou."),("o número de páginas apenas","o número de páginas não identifica o usuário."),("a cor do tema do programa","isso é uma preferência visual."),("o nome do provedor de internet da vítima","não está no documento.")],
 ["<b>Os documentos do Office guardam metadados internos:</b> autor, última modificação por, datas, empresa, número de revisões, tempo total de edição.","<b>O campo \"Última modificação por\":</b> mostra o <b>nome de usuário</b> que salvou a última versão.","<b>Outros dados úteis:</b> data da última gravação e nome da <b>aplicação</b> e da versão.","<b>Limite:</b> como o autor, esses campos podem ser alterados e devem ser confrontados com outras provas."],
 "Office guarda autor, última modificação por, datas e revisões nos metadados.","Quais metadados de documento revelam quem o alterou por último.")

Q("ti_meta","Ao divulgar um documento oficial na internet, o servidor responsável deve limpar os metadados antes porque eles podem revelar, sem que se perceba:",
 "o nome do autor, o computador usado, comentários e versões anteriores",
 [("apenas a cor da fonte do documento","a cor da fonte aparece no próprio documento, e não é um dado oculto."),("somente o tamanho do monitor do autor","isso não é gravado nos metadados do documento."),("a senha do e-mail do autor","metadados não guardam senhas de e-mail."),("o código-fonte do sistema operacional","isso não é gravado no documento.")],
 ["<b>O que o documento esconde:</b> além do texto visível, ele pode carregar <b>nome do autor, computador, empresa, histórico de revisões e comentários</b>.","<b>O risco:</b> quem baixar o arquivo pode ler esses dados e descobrir informações que a instituição não quis divulgar.","<b>A medida:</b> usar as ferramentas de <b>inspeção e remoção de informações pessoais</b> do programa ou exportar para um formato mais limpo antes de publicar.","<b>Regra prática:</b> revisar os metadados <b>antes</b> de publicar, e não depois."],
 "Antes de publicar, limpe os metadados: autor, computador, comentários e versões.","Os riscos de divulgar arquivos sem limpar metadados.")

# ---------------- 4.8 ORGANIZAÇÃO ----------------
Q("ti_org","Ao cruzar duas bases usando apenas o nome da pessoa, o analista corre o risco de ligar registros de pessoas diferentes que têm o mesmo nome. Esse erro é chamado de:",
 "falso positivo (ligação indevida entre homônimos)",
 [("falso negativo","falso negativo é deixar de ligar registros que são da mesma pessoa."),("normalização de dados","normalizar é padronizar formatos, o que ajuda a evitar erros."),("dado ausente","dado ausente é um campo sem valor."),("compressão de dados","é a redução do tamanho do arquivo, o que não é o caso.")],
 ["<b>O cenário:</b> duas bases têm uma pessoa chamada \"José da Silva\". Cruzando só pelo nome, o sistema considera que é <b>a mesma pessoa</b>.","<b>O erro:</b> são <b>homônimos</b>, mas a ligação foi feita. Isso é um <b>falso positivo</b>: afirmou-se um vínculo que não existe.","<b>Por que é grave:</b> pode atribuir fatos de uma pessoa a outra.","<b>A prevenção:</b> cruzar com um <b>identificador único</b> (CPF, número do inquérito) ou com mais de um campo, como nome + data de nascimento + nome da mãe."],
 "Homônimos ligados por engano = falso positivo. Prefira identificador único.","O erro de ligar registros diferentes por causa do nome igual.")

Q("ti_org","Em duas listas, \"Maria J. Souza\" e \"Maria José de Souza\" são a mesma pessoa, mas o cruzamento por nome exato não as ligou. Esse erro é chamado de:",
 "falso negativo (deixou de ligar registros da mesma pessoa)",
 [("falso positivo","falso positivo é ligar registros que não são da mesma pessoa."),("duplicidade intencional","não houve duplicação proposital."),("redundância de gráfico","isso se refere a gráficos."),("compactação","é a redução do tamanho de arquivo.")],
 ["<b>O cenário:</b> a mesma pessoa foi escrita de dois jeitos (abreviação do nome do meio).","<b>O cruzamento exato:</b> só liga textos <b>idênticos</b>, então não reconheceu os dois como a mesma pessoa.","<b>O erro:</b> deixou de ligar registros que deveriam ser ligados. É um <b>falso negativo</b>.","<b>Como reduzir:</b> padronizar os nomes antes (maiúsculas, acentos, abreviações) e usar mais de um campo, como a data de nascimento."],
 "Mesma pessoa não ligada = falso negativo.","O erro de deixar de ligar registros da mesma pessoa.")

Q("ti_org","Duas bases de telefones foram comparadas. Para encontrar os números que aparecem nas duas bases, o analista procura:",
 "a interseção entre as duas listas",
 [("a união sem repetição, apenas","a união junta tudo, e não só o que aparece nas duas."),("os números que aparecem só na primeira lista","isso é a diferença entre as listas."),("os números inválidos","validade é outro critério."),("o total de linhas da maior lista","isso é uma contagem, e não o resultado pedido.")],
 ["<b>Pense em dois círculos:</b> a lista A e a lista B.","<b>Interseção:</b> a parte em que os círculos <b>se sobrepõem</b>, ou seja, o que aparece nas <b>duas</b> listas.","<b>União:</b> tudo o que está em A ou em B.","<b>Diferença (A − B):</b> o que está em A e <b>não</b> está em B.","<b>Aplicando:</b> números presentes nas duas bases = <b>interseção</b>."],
 "Nas duas listas = interseção. Só em uma = diferença. Todos = união.","As operações básicas de cruzamento de listas.")

Q("ti_org","Para comparar o número de ocorrências entre seis bairros de uma cidade em um mesmo mês, o gráfico mais adequado é:",
 "o gráfico de barras (ou colunas), que compara categorias",
 [("o gráfico de linhas, que mostra a evolução no tempo","as linhas servem para ver tendência ao longo do tempo."),("o gráfico de dispersão sem eixos","a dispersão relaciona duas variáveis numéricas."),("o histograma de idades","o histograma mostra a distribuição de uma variável numérica."),("o mapa de calor de temperatura","não é adequado a esta comparação simples.")],
 ["<b>O que se quer:</b> comparar <b>categorias</b> (bairros) em <b>um mesmo período</b>.","<b>O gráfico de barras:</b> cada barra é uma categoria, e o comprimento mostra o valor. O olho compara rápido.","<b>Linhas:</b> servem para <b>tempo</b> (mês a mês, por exemplo).","<b>Pizza:</b> serve para <b>partes de um todo</b> (proporção).","<b>Aplicando:</b> bairros no mesmo mês = <b>barras</b>."],
 "Comparar categorias = barras. Tempo = linhas. Proporção = pizza.","A escolha do gráfico para comparar categorias.")

Q("ti_org","Para mostrar como as idades dos investigados se distribuem em faixas (de 18 a 24, de 25 a 34, e assim por diante), o gráfico mais indicado é:",
 "o histograma",
 [("o gráfico de pizza com uma fatia por pessoa","seria ilegível e não mostra a distribuição em faixas."),("o gráfico de linhas com os nomes no eixo","linhas não mostram distribuição de uma variável numérica."),("o mapa de bairros","é para dados geográficos."),("a nuvem de palavras","é para frequência de termos em textos.")],
 ["<b>A variável:</b> idade é <b>numérica contínua</b>.","<b>A pergunta:</b> como as idades se distribuem em faixas?","<b>O histograma:</b> agrupa os valores em <b>intervalos</b> (faixas) e mostra, em barras coladas, quantos casos há em cada um.","<b>Diferença para o gráfico de barras:</b> as barras do histograma representam <b>intervalos numéricos contínuos</b>, e não categorias.","<b>Aplicando:</b> faixas de idade = <b>histograma</b>."],
 "Distribuição de variável numérica em faixas = histograma.","Quando usar histograma.")

Q("ti_org","Em uma base com 10 mil ocorrências, o analista precisa contar rapidamente quantas ocorrências há por tipo de crime e por mês. A ferramenta de planilha mais adequada é:",
 "a tabela dinâmica (tabela de resumo)",
 [("a formatação condicional apenas","ela só destaca células, sem resumir por grupos."),("a impressão em PDF","não faz a contagem por grupos."),("o corretor ortográfico","corrige texto, e não resume dados."),("o filtro de cor de fonte","não agrega valores.")],
 ["<b>O problema:</b> uma lista longa, com milhares de linhas, é difícil de entender.","<b>A tabela dinâmica:</b> <b>agrupa</b> as linhas por campos escolhidos (tipo de crime, mês) e <b>calcula</b> contagens, somas ou médias.","<b>Como montar:</b> tipo de crime nas linhas, mês nas colunas e contagem de ocorrências nos valores.","<b>Vantagem:</b> muda a visão em segundos, sem fórmulas complicadas.","<b>Dica:</b> a tabela dinâmica também alimenta gráficos."],
 "Resumir muitas linhas por grupos = tabela dinâmica.","A ferramenta para resumir grandes bases.")

Q("ti_org","Ao revisar uma base de ocorrências, o analista encontra uma pessoa com idade registrada de 250 anos. A conduta mais adequada é:",
 "tratar como possível erro de digitação, verificar na fonte original e corrigir ou sinalizar, sem simplesmente ignorar",
 [("manter o valor, pois o sistema sempre está certo","valores impossíveis indicam erro de registro."),("apagar toda a base","seria desproporcional e destruiria dados corretos."),("somar o valor à média sem questionar","um valor impossível distorce a média."),("trocar por qualquer idade ao acaso","inventar dado compromete a confiabilidade.")],
 ["<b>O que é:</b> um <b>valor atípico impossível</b>. Idade de 250 anos não existe.","<b>Provável causa:</b> erro de digitação (por exemplo, 25 ou 50).","<b>O que não fazer:</b> deixar o erro entrar nos cálculos (distorce médias) ou <b>inventar</b> um valor.","<b>O que fazer:</b> <b>conferir na fonte</b> (o documento original), <b>corrigir</b> se possível e, se não for, <b>marcar como inválido</b> ou ausente.","<b>Registro:</b> anotar a correção feita, para manter a rastreabilidade do tratamento."],
 "Valor impossível: confira na fonte, corrija ou sinalize. Não invente.","O tratamento de valores atípicos e inválidos.")

Q("ti_org","Em uma base, os endereços \"Rua das Flores\", \"R. das Flores\" e \"rua das flores\" se referem ao mesmo local. Para o cruzamento funcionar bem, a medida adequada é:",
 "padronizar as abreviações e a caixa (maiúsculas e minúsculas) antes de comparar",
 [("comparar os textos exatamente como estão","o cruzamento exato trataria os três como endereços diferentes."),("excluir todos os endereços da base","perderia informação importante."),("trocar todos por um número qualquer","faria perder o significado do dado."),("ordenar os endereços por tamanho do texto","a ordenação não resolve a diferença de escrita.")],
 ["<b>O problema:</b> o mesmo endereço escrito de três jeitos parece três endereços diferentes para o computador.","<b>A solução:</b> a <b>padronização</b> (ou normalização) dos dados.","<b>Etapas comuns:</b> trocar tudo para a <b>mesma caixa</b>, expandir ou unificar <b>abreviações</b> (R. = Rua), remover <b>espaços extras</b> e, se necessário, tirar acentos.","<b>Quando fazer:</b> <b>antes</b> do cruzamento e da busca de duplicidades.","<b>Resultado:</b> menos falsos negativos."],
 "Padronize caixa, abreviações e espaços antes de cruzar ou deduplicar.","A padronização de endereços antes do cruzamento.")

Q("ti_org","Em uma base de dados, campos obrigatórios (como a data do fato) aparecem vazios em muitas linhas. Qual dimensão da qualidade dos dados está comprometida?",
 "a completude",
 [("a unicidade","unicidade trata de registros repetidos."),("a atualidade","atualidade trata de dados desatualizados."),("a confidencialidade","isso se refere ao sigilo, e não à qualidade."),("a velocidade da rede","não é uma dimensão da qualidade dos dados.")],
 ["<b>Qualidade dos dados:</b> uma base boa é <b>completa</b>, <b>única</b>, <b>consistente</b>, <b>atual</b> e <b>válida</b>.","<b>Completude:</b> os campos necessários estão <b>preenchidos</b>.","<b>Unicidade:</b> não há registros <b>repetidos</b> da mesma coisa.","<b>Consistência:</b> o dado <b>não se contradiz</b> entre campos ou bases.","<b>Aplicando:</b> campos obrigatórios vazios = falta de <b>completude</b>."],
 "Vazio = completude. Repetido = unicidade. Contraditório = consistência.","As dimensões da qualidade dos dados.")

Q("ti_org","Ao abrir um arquivo CSV, o analista vê nomes como \"JosÃ©\" no lugar de \"José\". A causa mais provável é:",
 "problema de codificação de caracteres (por exemplo, UTF-8 lido como outra codificação)",
 [("vírus que renomeia pessoas","não há indício disso; é um sintoma típico de codificação."),("falta de memória do computador","memória não troca letras acentuadas."),("data fora de ordem","data não afeta acentos."),("excesso de linhas no arquivo","o tamanho do arquivo não troca caracteres.")],
 ["<b>O sintoma:</b> letras acentuadas viram sequências estranhas, como \"Ã©\".","<b>A causa:</b> o arquivo foi gravado em uma <b>codificação</b> (por exemplo, UTF-8) e aberto como se fosse <b>outra</b> (por exemplo, Latin-1).","<b>Por que o \"é\" vira \"Ã©\":</b> em UTF-8, o \"é\" ocupa dois bytes, e a outra codificação lê cada byte como um caractere separado.","<b>A solução:</b> abrir ou importar o arquivo <b>escolhendo a codificação correta</b> (em geral UTF-8)."],
 "Acentos trocados (Ã©) = problema de codificação. Reabra escolhendo UTF-8.","O defeito de codificação de caracteres em arquivos de texto.")

Q("ti_org","Um gráfico de barras compara duas quantidades parecidas, mas o eixo vertical começa em um valor alto, e não em zero. O efeito mais provável desse recurso é:",
 "exagerar visualmente a diferença entre as barras, podendo induzir o leitor a erro",
 [("diminuir qualquer diferença, tornando-a invisível","o eixo truncado costuma exagerar, e não esconder, a diferença."),("converter o gráfico em tabela","o tipo de gráfico não muda."),("proteger os dados contra alteração","não tem função de segurança."),("garantir maior precisão estatística","na verdade, distorce a leitura.")],
 ["<b>O olho compara alturas:</b> em um gráfico de barras, a altura sugere o tamanho do valor.","<b>Eixo que não começa em zero:</b> corta a parte de baixo das barras. Uma diferença pequena parece <b>enorme</b>.","<b>Exemplo:</b> 95 contra 100, com o eixo começando em 90, faz a segunda barra parecer o dobro da primeira.","<b>Boa prática:</b> em gráficos de barras, começar o eixo em <b>zero</b>, ou indicar claramente quando isso não ocorre."],
 "Barras: eixo em zero. Eixo cortado exagera diferenças.","A distorção causada por eixo truncado.")

Q("ti_org","Para comparar a criminalidade entre dois bairros de tamanhos muito diferentes, o indicador mais adequado, em vez do número absoluto de ocorrências, é:",
 "a taxa por habitantes (por exemplo, ocorrências por 100 mil habitantes)",
 [("a soma das ocorrências dos dois bairros","a soma não compara os bairros entre si."),("o nome do bairro","o nome não mede nada."),("a maior ocorrência isolada","um caso isolado não representa o bairro."),("a data de criação do bairro","não ajuda na comparação.")],
 ["<b>O problema do número absoluto:</b> um bairro com 50 mil moradores naturalmente tem mais ocorrências do que um com 5 mil, mesmo que seja mais seguro.","<b>A solução:</b> dividir pelo tamanho da população e usar uma <b>taxa</b>, como <b>ocorrências por 100 mil habitantes</b>.","<b>Exemplo:</b> 100 ocorrências em 50 mil habitantes = 200 por 100 mil; 30 ocorrências em 5 mil = 600 por 100 mil. O bairro menor é, proporcionalmente, o mais crítico.","<b>Regra:</b> para comparar grupos de tamanhos diferentes, use <b>taxas ou percentuais</b>."],
 "Grupos de tamanhos diferentes: compare taxas (por 100 mil), não números absolutos.","O uso de taxas em comparações.")

Q("ti_org","Toda tabela ou gráfico apresentado em um relatório deve, como boa prática, informar:",
 "título, unidade de medida, período e fonte dos dados",
 [("apenas a cor preferida do autor","a cor não é informação essencial."),("somente o nome do computador usado","não é necessário ao leitor."),("a senha do banco de dados","jamais deve constar em relatório."),("nada, pois o leitor deve adivinhar","sem contexto, o dado pode ser mal interpretado.")],
 ["<b>Sem contexto, um número não diz nada:</b> 120 o quê? Em que período? De onde veio?","<b>Título:</b> diz o que está sendo mostrado.","<b>Unidade e período:</b> casos, percentual, reais; mês, ano.","<b>Fonte:</b> origem dos dados e, se possível, a <b>data de extração</b>.","<b>Resultado:</b> o leitor entende, confere e confia no relatório."],
 "Tabela e gráfico: título, unidade, período e fonte.","Os elementos mínimos de uma tabela ou gráfico.")

# ---------------- 4.6 SEGURANÇA ----------------
Q("ti_seg","Entre as práticas abaixo, a que mais fortalece uma senha contra ataques de força bruta é:",
 "usar uma frase longa e exclusiva, em vez de uma senha curta, sem reutilizá-la em outros serviços",
 [("trocar letras por símbolos óbvios, como a por @, em uma palavra comum","atacantes conhecem essas trocas, e a palavra continua previsível."),("usar a data de nascimento","é um dado fácil de descobrir."),("reutilizar a mesma senha em todos os serviços, para não esquecer","se um serviço vaza, todos ficam expostos."),("usar o nome do time de futebol","é um dado previsível.")],
 ["<b>Como funciona a força bruta:</b> o atacante testa muitas combinações até acertar.","<b>O que dificulta:</b> o <b>comprimento</b> e a <b>imprevisibilidade</b>. Cada caractere a mais multiplica o número de tentativas.","<b>Frase-senha:</b> uma frase longa e pessoal é fácil de lembrar e difícil de adivinhar.","<b>Exclusividade:</b> uma senha por serviço. O vazamento de um não compromete os demais.","<b>Complemento:</b> use <b>gerenciador de senhas</b> e <b>MFA</b>."],
 "Senha forte = longa, única e imprevisível. Some MFA.","Como fortalecer senhas.")

Q("ti_seg","Em um sistema bem projetado, as senhas dos usuários devem ser armazenadas:",
 "na forma de hash com salt, e nunca em texto puro",
 [("em texto puro, para facilitar a recuperação","quem invadir o banco teria todas as senhas."),("em um arquivo público de texto","seria um grave vazamento."),("em planilha compartilhada entre os administradores","expõe senhas a muitas pessoas."),("sem proteção, desde que o banco tenha firewall","o firewall não substitui a proteção da senha em si.")],
 ["<b>O princípio:</b> nem o administrador do sistema deve conseguir ver a senha de um usuário.","<b>Hash:</b> função de <b>mão única</b>. Do hash não se volta para a senha original.","<b>Como o login funciona:</b> o sistema calcula o hash da senha digitada e compara com o hash guardado.","<b>Salt:</b> um valor aleatório acrescentado à senha antes do hash. Ele impede que duas senhas iguais gerem o mesmo hash e atrapalha ataques com tabelas prontas (rainbow tables).","<b>Consequência:</b> se o banco vazar, o atacante recebe hashes, e não as senhas."],
 "Senha: guardar hash + salt. Nunca texto puro.","O armazenamento seguro de senhas.")

Q("ti_seg","Uma pessoa liga para um servidor da delegacia, diz ser do suporte técnico e pede a senha \"para corrigir um problema urgente\". Essa tentativa é um exemplo de:",
 "engenharia social, que explora o fator humano",
 [("força bruta, que testa senhas automaticamente","na força bruta não há conversa com a vítima."),("DDoS, que sobrecarrega serviços","a conduta descrita não derruba serviços."),("criptografia assimétrica","isso é técnica de proteção de dados."),("backup diferencial","isso é tipo de cópia de segurança.")],
 ["<b>O alvo do ataque:</b> a <b>pessoa</b>, e não o computador.","<b>A técnica:</b> o golpista cria uma <b>história convincente</b> (pretexto) e usa <b>urgência</b> e autoridade para que a vítima entregue dados.","<b>Nome:</b> <b>engenharia social</b>. Phishing é uma forma dela, por mensagem.","<b>Defesa:</b> nunca informar senha por telefone ou e-mail, <b>confirmar a identidade por um canal oficial</b> e seguir a política de segurança.","<b>Lição:</b> o elo mais fraco costuma ser o humano."],
 "Enganar a pessoa para obter dados = engenharia social. Ninguém legítimo pede sua senha.","A engenharia social.")

Q("ti_seg","Um e-mail fraudulento cita o nome do delegado, o cargo dele e uma investigação real em andamento para convencê-lo a clicar em um link malicioso. Esse ataque é chamado de:",
 "spear phishing (phishing direcionado)",
 [("phishing em massa, genérico, sem personalização","o em massa é enviado a muita gente, sem dados específicos."),("ransomware","é o sequestro de dados mediante resgate."),("sniffing","é a captura de tráfego na rede."),("defacement","é a alteração da aparência de um site.")],
 ["<b>Phishing:</b> mensagem falsa que tenta fazer a vítima clicar, baixar ou informar dados.","<b>Em massa:</b> o texto é genérico e enviado a milhares de pessoas.","<b>Spear phishing:</b> o golpista <b>pesquisa a vítima</b> e personaliza a mensagem com nome, cargo e fatos reais, o que aumenta muito a chance de sucesso.","<b>Aplicando:</b> e-mail com o nome do delegado e dados da investigação = <b>spear phishing</b>.","<b>Defesa:</b> desconfiar de links, conferir o remetente real e confirmar por outro canal."],
 "Phishing personalizado para uma pessoa ou cargo = spear phishing.","A diferença entre phishing e spear phishing.")

Q("ti_seg","Um firewall instalado entre a rede interna de uma delegacia e a internet tem como função principal:",
 "controlar o tráfego que entra e sai, permitindo ou bloqueando conexões conforme regras definidas",
 [("fazer backup automático dos servidores","backup é outra função."),("criptografar todos os arquivos do disco","não é a função do firewall."),("remover vírus de arquivos já infectados","essa é a função típica do antivírus."),("aumentar a velocidade da internet","o firewall não acelera a conexão.")],
 ["<b>Imagine a portaria de um prédio:</b> o porteiro decide quem entra e quem sai, conforme a lista de autorizados.","<b>O firewall faz isso com o tráfego de rede:</b> examina as conexões e as <b>permite ou bloqueia</b> conforme <b>regras</b> (endereços, portas, protocolos).","<b>Posição típica:</b> na <b>fronteira</b> entre a rede interna e a externa.","<b>Limite:</b> não substitui antivírus, atualizações e atenção do usuário. Segurança funciona em <b>camadas</b>."],
 "Firewall = porteiro da rede: permite ou bloqueia o tráfego por regras.","A função do firewall.")

Q("ti_seg","Um certificado digital emitido por uma Autoridade Certificadora (AC), como na ICP-Brasil, serve principalmente para:",
 "vincular uma chave pública à identidade de uma pessoa ou organização",
 [("armazenar as senhas de todos os usuários","não é função do certificado."),("acelerar a conexão de internet","não influencia a velocidade."),("remover vírus","não é função do certificado."),("substituir o backup","não substitui cópias de segurança.")],
 ["<b>O problema:</b> como ter certeza de que uma chave pública pertence mesmo a quem diz ser?","<b>A solução:</b> uma terceira parte confiável, a <b>Autoridade Certificadora (AC)</b>, verifica a identidade e <b>assina</b> o certificado.","<b>O certificado contém:</b> dados do titular, a <b>chave pública</b>, a validade e a assinatura da AC.","<b>Uso:</b> assinatura digital com validade jurídica e sites seguros (HTTPS).","<b>No Brasil:</b> a infraestrutura oficial é a <b>ICP-Brasil</b>."],
 "Certificado digital = chave pública + identidade, atestados por uma AC.","A função do certificado digital.")

Q("ti_seg","O princípio da defesa em profundidade, na segurança da informação, consiste em:",
 "usar várias camadas de proteção, de modo que a falha de uma não deixe o sistema totalmente exposto",
 [("confiar em um único firewall muito potente","uma única barreira é um ponto único de falha."),("esconder o sistema na internet e não proteger mais nada","a obscuridade não basta."),("eliminar todos os usuários do sistema","inviabilizaria o uso."),("trocar a senha uma vez por década","não representa camadas de proteção.")],
 ["<b>Pense em um castelo:</b> muralha, fosso, portão, guardas e cofre. Quem passa por uma barreira ainda encontra outra.","<b>Na informática:</b> combinam-se <b>controles físicos</b> (portas, câmeras), <b>técnicos</b> (firewall, antivírus, criptografia, MFA) e <b>administrativos</b> (políticas, treinamento).","<b>A ideia:</b> nenhuma medida é perfeita. Se uma falha, as outras <b>reduzem o dano</b>.","<b>Aplicando:</b> várias camadas independentes = <b>defesa em profundidade</b>."],
 "Defesa em profundidade = várias camadas; nenhuma barreira sozinha basta.","O conceito de defesa em profundidade.")

Q("ti_seg","Em um sistema, as permissões são concedidas conforme a função do servidor (por exemplo, escrivão ou perito), e não individualmente. Esse modelo é chamado de:",
 "controle de acesso baseado em papéis (RBAC)",
 [("criptografia assimétrica","é um tipo de criptografia, e não um modelo de permissões."),("backup incremental","é um tipo de cópia de segurança."),("ataque de força bruta","é um ataque."),("spoofing","é a falsificação de identidade ou endereço.")],
 ["<b>O problema:</b> dar permissão pessoa por pessoa é trabalhoso e cheio de erros.","<b>A solução:</b> criar <b>papéis</b> (escrivão, perito, delegado), definir o que cada papel pode fazer e <b>atribuir pessoas aos papéis</b>.","<b>Sigla:</b> <b>RBAC</b> (Role-Based Access Control).","<b>Vantagens:</b> facilita a gestão, reduz erros e ajuda a aplicar o <b>menor privilégio</b>.","<b>Quando muda de função:</b> basta trocar o papel da pessoa."],
 "RBAC = permissões por papel (cargo/função), não por pessoa.","O controle de acesso baseado em papéis.")

Q("ti_seg","Em gestão de riscos, o risco pode ser entendido como:",
 "a possibilidade de uma ameaça explorar uma vulnerabilidade e causar impacto",
 [("qualquer arquivo armazenado no servidor","arquivo é um ativo, e não um risco."),("apenas a vulnerabilidade, isoladamente","a vulnerabilidade é a fraqueza; o risco envolve a ameaça e o impacto."),("somente a ameaça, isoladamente","a ameaça é o agente ou evento; o risco combina ameaça, vulnerabilidade e impacto."),("o backup das informações","o backup é um controle, e não um risco.")],
 ["<b>Ativo:</b> o que tem valor (dados, sistemas).","<b>Ameaça:</b> o que pode causar dano (hacker, incêndio, erro humano).","<b>Vulnerabilidade:</b> a fraqueza que permite o dano (sistema sem atualização).","<b>Risco:</b> a <b>chance</b> de uma ameaça explorar uma vulnerabilidade e <b>gerar impacto</b> sobre um ativo.","<b>Controle:</b> a medida que reduz o risco (atualizar, fazer backup, usar MFA)."],
 "Risco = ameaça + vulnerabilidade + impacto. Controle reduz o risco.","A diferença entre ativo, ameaça, vulnerabilidade e risco.")

Q("ti_seg","Um programa que se apresenta como um jogo ou utilitário inofensivo, mas executa ações maliciosas escondidas após a instalação, é classificado como:",
 "cavalo de Troia (trojan)",
 [("worm, que se propaga sozinho pela rede","o worm se replica automaticamente, e o programa descrito depende de o usuário instalá-lo."),("firewall","é uma proteção."),("hash","é uma função matemática."),("certificado digital","é um documento eletrônico de identidade.")],
 ["<b>A origem do nome:</b> o cavalo de Troia da história, um presente que escondia soldados.","<b>No computador:</b> o programa <b>parece legítimo</b> e é instalado pelo próprio usuário, mas traz uma função <b>maliciosa oculta</b> (roubar dados, abrir porta para invasor).","<b>Diferença do vírus e do worm:</b> o trojan <b>não se replica sozinho</b>; ele depende de ser instalado.","<b>Defesa:</b> instalar programas só de fontes oficiais e manter antivírus e sistema atualizados."],
 "Parece legítimo, mas esconde ação maliciosa = cavalo de Troia.","A definição de cavalo de Troia.")

# ---------------- 4.5 REDES ----------------
Q("ti_redes","Quando um computador se conecta a uma rede e recebe um endereço IP automaticamente, o processo DHCP segue, em ordem, as mensagens:",
 "Discover, Offer, Request e Acknowledge",
 [("Acknowledge, Request, Offer e Discover","é a ordem inversa da correta."),("Offer, Discover, Acknowledge e Request","a ordem está embaralhada."),("Request, Acknowledge, Discover e Offer","a ordem está embaralhada."),("Ping, Pong, Echo e Reply","são termos de outros testes de rede.")],
 ["<b>Discover:</b> o computador grita na rede: \"Há algum servidor DHCP aí?\".","<b>Offer:</b> o servidor responde: \"Posso oferecer este endereço IP\".","<b>Request:</b> o computador responde: \"Quero esse endereço\".","<b>Acknowledge:</b> o servidor confirma: \"Está reservado para você por este tempo\".","<b>Macete:</b> <b>D-O-R-A</b> (Discover, Offer, Request, Acknowledge)."],
 "DHCP: D-O-R-A (Discover, Offer, Request, Acknowledge).","A sequência de mensagens do DHCP.")

Q("ti_redes","No serviço DNS, o registro que indica quais servidores recebem os e-mails de um domínio é o:",
 "registro MX (Mail Exchanger)",
 [("registro A, que associa um nome a um endereço IPv4","o A traduz o nome em um IP, e não aponta os servidores de e-mail."),("registro CNAME, que cria um apelido para outro nome","o CNAME é um alias de nome."),("registro PTR, usado no sentido inverso, de IP para nome","o PTR faz a consulta reversa."),("registro SOA, que descreve a zona","o SOA traz dados administrativos da zona.")],
 ["<b>O DNS é uma lista telefônica da internet:</b> converte nomes em endereços.","<b>Registro A:</b> nome → endereço IPv4. (AAAA → IPv6.)","<b>Registro CNAME:</b> um nome é <b>apelido</b> de outro.","<b>Registro MX:</b> diz <b>quais servidores recebem e-mail</b> do domínio.","<b>Registro PTR:</b> consulta reversa, do IP para o nome.","<b>Macete:</b> M de <b>M</b>ail, <b>MX</b>."],
 "A = nome→IP. MX = e-mail. CNAME = apelido. PTR = IP→nome.","Os tipos de registro DNS.")

Q("ti_redes","Em uma rede local, o protocolo ARP é usado para:",
 "descobrir o endereço MAC correspondente a um endereço IP",
 [("traduzir nomes de domínio em endereços IP","isso é função do DNS."),("atribuir endereços IP automaticamente","isso é função do DHCP."),("criptografar páginas da web","isso é HTTPS/TLS."),("enviar e-mails","isso é SMTP.")],
 ["<b>O contexto:</b> na rede local, os quadros são entregues pelo <b>MAC</b>, mas as aplicações usam o <b>IP</b>.","<b>A pergunta do ARP:</b> \"Quem tem o IP 192.168.0.10? Diga o seu MAC\".","<b>A resposta:</b> o dono do IP responde com o seu MAC, e o computador guarda isso em uma tabela (cache ARP).","<b>Resumo:</b> <b>ARP = IP → MAC</b>, dentro da rede local.","<b>Relação com camadas:</b> liga a camada de rede (IP) à de enlace (MAC)."],
 "ARP descobre o MAC a partir do IP, na rede local.","A função do protocolo ARP.")

Q("ti_redes","O comando traceroute (ou tracert, no Windows) é usado para:",
 "mostrar os roteadores (saltos) pelos quais os pacotes passam até chegar ao destino",
 [("criptografar a conexão com o destino","não é função do comando."),("descobrir a senha do roteador","ele não obtém senhas."),("baixar páginas da web","isso é função do navegador."),("formatar o disco rígido","não tem relação.")],
 ["<b>O problema:</b> a internet liga redes por vários roteadores. Quando algo não chega, onde está o defeito?","<b>O comando:</b> envia pacotes com um limite de saltos (TTL) crescente, e cada roteador, ao descartar, responde ao emissor.","<b>O resultado:</b> uma lista dos <b>roteadores do caminho</b>, com o <b>tempo</b> de resposta de cada um.","<b>Uso:</b> achar onde a comunicação <b>demora ou para</b>.","<b>Compare com o ping:</b> o ping só testa se o destino responde."],
 "traceroute/tracert = lista os saltos (roteadores) do caminho. Ping = testa se responde.","A função do traceroute.")

Q("ti_redes","Uma rede IPv4 com máscara /26 (255.255.255.192) possui quantos endereços utilizáveis para dispositivos?",
 "62",
 [("64, pois todos os endereços do bloco são utilizáveis","dois endereços são reservados: o da rede e o de broadcast."),("30","30 é o número de endereços utilizáveis de uma rede /27."),("126","126 corresponde a uma rede /25."),("254","254 corresponde a uma rede /24.")],
 ["<b>O que o /26 diz:</b> 26 bits são da rede, restando <b>32 − 26 = 6 bits</b> para os dispositivos.","<b>Total de endereços:</b> 2⁶ = <b>64</b>.","<b>Menos dois reservados:</b> o primeiro (endereço da <b>rede</b>) e o último (endereço de <b>broadcast</b>).","<b>Utilizáveis:</b> 64 − 2 = <b>62</b>.","<b>Referência:</b> /24 = 254; /25 = 126; /26 = 62; /27 = 30."],
 "Hosts utilizáveis = 2^(32 − prefixo) − 2. /26 = 62.","O cálculo de hosts por máscara de sub-rede.")

Q("ti_redes","Na notação abreviada de endereços IPv6, a sequência \"::\" (dois-pontos duplos) pode aparecer:",
 "uma única vez no endereço, substituindo grupos consecutivos de zeros",
 [("quantas vezes forem necessárias","se aparecesse mais de uma vez, não seria possível saber quantos zeros cada uma representa."),("nunca, pois a abreviação é proibida","a abreviação é permitida."),("apenas em endereços IPv4","IPv4 não usa essa notação."),("somente no início do endereço","pode aparecer no início, no meio ou no fim.")],
 ["<b>IPv6:</b> 128 bits, escritos em <b>8 grupos de 4 dígitos hexadecimais</b>, separados por dois-pontos.","<b>Abreviação 1:</b> zeros à esquerda de cada grupo podem ser omitidos.","<b>Abreviação 2:</b> uma sequência de grupos só de zeros pode virar <b>::</b>.","<b>Regra:</b> o :: só pode aparecer <b>uma vez</b>, senão o endereço ficaria ambíguo.","<b>Exemplo:</b> 2001:0db8:0000:0000:0000:0000:0000:0001 vira 2001:db8::1."],
 "IPv6: 128 bits; \"::\" só uma vez no endereço.","A abreviação de endereços IPv6.")

Q("ti_redes","Uma VLAN, configurada em um switch, serve principalmente para:",
 "separar logicamente a rede em segmentos distintos, mesmo no mesmo equipamento físico",
 [("aumentar a distância do sinal Wi-Fi","isso depende de antenas e do roteador sem fio."),("traduzir nomes em endereços IP","é função do DNS."),("fazer backup dos dados","não é a função de uma VLAN."),("criptografar e-mails","não é a função de uma VLAN.")],
 ["<b>O problema:</b> misturar, no mesmo switch, os computadores do cartório, da delegacia e visitantes não é seguro nem organizado.","<b>A VLAN</b> (rede local virtual) divide o switch em <b>redes lógicas separadas</b>.","<b>Efeito:</b> dispositivos de VLANs diferentes <b>não se enxergam</b> diretamente. Para se comunicar, precisam passar por um roteador.","<b>Benefícios:</b> mais <b>segurança</b> e menos tráfego de broadcast.","<b>Resumo:</b> VLAN = separar a rede por software."],
 "VLAN = dividir logicamente a rede no mesmo switch (segurança e organização).","A função da VLAN.")

Q("ti_redes","Um servidor proxy, posicionado entre os computadores de uma instituição e a internet, pode ser usado para:",
 "intermediar as requisições, aplicando controle de acesso, registro de uso e cache de conteúdo",
 [("alterar o endereço MAC dos computadores permanentemente","o proxy não altera o MAC."),("substituir o sistema operacional dos computadores","não tem essa função."),("fabricar energia elétrica para a rede","não tem relação."),("impedir que a internet funcione para sempre","não é a função do proxy.")],
 ["<b>Proxy significa procurador:</b> ele faz o pedido <b>em nome</b> do computador.","<b>Caminho:</b> computador → proxy → site. A resposta volta pelo mesmo caminho.","<b>Controle de acesso:</b> pode bloquear sites ou exigir autenticação.","<b>Registro:</b> guarda o histórico de uso para auditoria.","<b>Cache:</b> guarda páginas já acessadas e acelera os pedidos seguintes."],
 "Proxy = intermediário: controla acesso, registra e usa cache.","A função do servidor proxy.")

Q("ti_redes","A diferença principal entre os protocolos de e-mail POP3 e IMAP é que:",
 "o IMAP mantém as mensagens no servidor, sincronizadas entre vários dispositivos, enquanto o POP3, por padrão, baixa as mensagens para o computador",
 [("o POP3 envia e o IMAP recebe","o envio é feito pelo SMTP; POP3 e IMAP são para receber."),("ambos servem apenas para enviar mensagens","servem para acessar mensagens recebidas."),("o IMAP só funciona sem internet","o IMAP depende de conexão com o servidor."),("o POP3 criptografa todos os e-mails, e o IMAP nunca","a criptografia depende da configuração, e não do protocolo escolhido.")],
 ["<b>SMTP:</b> serve para <b>enviar</b> e-mails.","<b>POP3 e IMAP:</b> servem para <b>receber/ler</b> e-mails.","<b>POP3:</b> baixa as mensagens para o aparelho e, em geral, <b>remove do servidor</b>. Lê-se em um aparelho só.","<b>IMAP:</b> <b>mantém no servidor</b> e sincroniza. Você vê as mesmas mensagens e pastas no celular e no computador.","<b>Hoje:</b> o IMAP é o mais usado por causa dos vários dispositivos."],
 "SMTP envia. POP3 baixa para o aparelho. IMAP sincroniza com o servidor.","A diferença entre POP3 e IMAP.")

Q("ti_redes","Em uma rede local com topologia em estrela, em que todos os dispositivos se ligam a um switch central, a falha de um único cabo de um computador:",
 "afeta apenas aquele computador, mas a falha do switch central derruba toda a rede",
 [("derruba todos os computadores da rede","a falha de um cabo isola só aquele dispositivo."),("não pode ocorrer em hipótese alguma","cabos podem falhar."),("faz a rede passar a usar topologia em anel automaticamente","a topologia não muda sozinha."),("aumenta a velocidade dos demais","não há esse efeito.")],
 ["<b>Estrela:</b> cada dispositivo tem <b>seu próprio cabo</b> até o ponto central (switch).","<b>Se um cabo falha:</b> só o dispositivo daquele cabo perde a rede. Os demais seguem.","<b>Se o switch falha:</b> o centro é um <b>ponto único de falha</b>: toda a rede cai.","<b>Vantagens:</b> fácil de instalar, de expandir e de localizar defeitos.","<b>Hoje:</b> é a topologia mais comum em redes locais."],
 "Estrela: cabo cai = só ele; switch central cai = tudo (ponto único de falha).","As características da topologia em estrela.")

Q("ti_redes","Em redes Wi-Fi, comparando as faixas de 2,4 GHz e de 5 GHz, é correto afirmar que, em geral:",
 "a de 2,4 GHz tem maior alcance e mais interferência, e a de 5 GHz oferece maior velocidade com alcance menor",
 [("a de 5 GHz alcança mais longe que a de 2,4 GHz sempre","em regra, a de 2,4 GHz alcança mais longe."),("as duas têm exatamente o mesmo alcance e a mesma velocidade","há diferenças práticas importantes."),("a de 2,4 GHz é mais rápida em todos os casos","a de 5 GHz costuma ser mais rápida."),("a de 5 GHz funciona sem roteador","qualquer faixa precisa do equipamento.")],
 ["<b>Regra física:</b> ondas de <b>frequência menor</b> atravessam melhor paredes e vão mais longe.","<b>2,4 GHz:</b> <b>maior alcance</b>, mas <b>mais interferência</b> (micro-ondas, bluetooth e muitas redes vizinhas) e velocidade menor.","<b>5 GHz:</b> <b>maior velocidade</b> e menos interferência, mas <b>alcance menor</b> e mais sensível a paredes.","<b>Na prática:</b> 5 GHz para quem está perto do roteador; 2,4 GHz para locais mais distantes."],
 "2,4 GHz: alcança mais, mais interferência. 5 GHz: mais rápido, alcance menor.","As diferenças entre as faixas de Wi-Fi.")

salvar()
print("ok")
