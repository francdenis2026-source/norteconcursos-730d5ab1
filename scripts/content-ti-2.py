#!/usr/bin/env python3
"""Tecnologia da Informação e Segurança da Informação (lote 2): conceitos consolidados. python3 scripts/content-ti-2.py"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar
def Qs(t, q, right, wrongs, steps, dica, pede):
    Q(t, q, right, [(x, "Não corresponde ao conceito; veja o gabarito.") for x in wrongs], steps, dica, pede)
CR, SG, RD, MT, BD, PL, OR, CN, SO = "ti_cripto", "ti_seg", "ti_redes", "ti_meta", "ti_bd", "ti_plan", "ti_org", "ti_conc", "ti_so"
# ---------- Criptografia, hash e perícia digital
Qs(CR, "Uma função de hash criptográfica (como SHA-256) produz, a partir de uma entrada de qualquer tamanho:",
   "um resumo de tamanho fixo, em que a mesma entrada sempre gera o mesmo valor e a operação não pode ser revertida na prática", ["um texto cifrado que pode ser decifrado com uma chave", "um resumo de tamanho variável proporcional à entrada", "um valor diferente a cada execução com a mesma entrada", "uma cópia idêntica do arquivo"],
   ["O hash é um resumo de tamanho fixo (SHA-256: 256 bits), determinístico e unidirecional; não é criptografia reversível."], "Hash: tamanho fixo, determinístico, unidirecional.", "As propriedades do hash.")
Qs(CR, "Na perícia digital, calcula-se o hash de um arquivo ou de uma imagem forense antes e depois da análise para:",
   "comprovar que o conteúdo não foi alterado, garantindo a integridade da evidência", ["tornar o arquivo confidencial", "compactar a evidência", "apagar vestígios", "descobrir a senha do dispositivo"],
   ["Hashes idênticos antes e depois mostram que o conteúdo permaneceu íntegro, o que sustenta a cadeia de custódia."], "Hash antes e depois = integridade da evidência.", "O uso do hash na perícia.")
Qs(CR, "O efeito avalanche, em funções de hash, significa que:",
   "uma pequena alteração na entrada produz um hash completamente diferente", ["o hash cresce conforme o tamanho do arquivo", "o hash é sempre o mesmo para entradas parecidas", "o hash pode ser revertido com uma chave", "o hash é gerado por duas chaves"],
   ["Alterar um único bit da entrada muda drasticamente o resumo, o que permite detectar qualquer modificação."], "Efeito avalanche: pequena mudança, hash totalmente diferente.", "O efeito avalanche.")
Qs(CR, "O algoritmo MD5 não é mais recomendado para garantir integridade porque:",
   "são conhecidas colisões, isto é, entradas diferentes que geram o mesmo hash", ["gera hashes grandes demais", "só funciona com arquivos de texto", "exige duas chaves", "não é determinístico"],
   ["Colisões práticas em MD5 permitem fabricar arquivos diferentes com o mesmo hash; prefere-se SHA-256 ou superior."], "MD5: colisões conhecidas; usar SHA-256.", "A fragilidade do MD5.")
Qs(CR, "Na criptografia assimétrica, para enviar uma mensagem confidencial ao destinatário, o remetente a cifra com:",
   "a chave pública do destinatário, que só poderá ser decifrada pela chave privada dele", ["a chave privada do destinatário", "a chave pública do remetente", "a mesma chave secreta, que já é pública", "uma chave que o destinatário não possui"],
   ["Confidencialidade: cifra com a pública do destinatário; só a privada correspondente decifra. Assinatura digital: o autor assina com a sua privada e todos verificam com a pública."], "Confidencialidade: cifrar com a pública do destinatário.", "O uso das chaves na confidencialidade.")
Qs(CR, "São exemplos de algoritmos de criptografia, respectivamente simétrico e assimétrico:",
   "AES e RSA", ["RSA e AES", "SHA-256 e AES", "MD5 e RSA", "RSA e SHA-1"],
   ["AES é simétrico (uma chave); RSA é assimétrico (par de chaves). SHA e MD5 são funções de hash, não de criptografia reversível."], "AES: simétrico; RSA: assimétrico; SHA/MD5: hash.", "A classificação dos algoritmos.")
Qs(CR, "Em uma blockchain, cada bloco contém o hash do bloco anterior, o que faz com que:",
   "a alteração de um bloco invalide os blocos seguintes, tornando a fraude facilmente detectável", ["os blocos sejam apagados periodicamente", "o conteúdo seja secreto para todos", "os blocos possam ser editados livremente", "o registro dependa de uma única autoridade central"],
   ["O encadeamento por hash faz com que qualquer alteração em um bloco modifique seu hash e quebre a ligação com os blocos seguintes."], "Blockchain: encadeamento por hash; alteração invalida os blocos seguintes.", "A característica da blockchain.")
Qs(CR, "Um certificado digital, emitido por uma Autoridade Certificadora (AC), serve para:",
   "vincular uma chave pública a uma identidade (pessoa, empresa ou servidor), permitindo verificar autenticidade", ["armazenar senhas em texto claro", "compactar arquivos", "impedir qualquer acesso à internet", "substituir o antivírus"],
   ["O certificado digital associa a chave pública ao titular e é assinado pela AC, base da assinatura digital e do HTTPS."], "Certificado digital: liga a chave pública à identidade.", "A função do certificado digital.")
Qs(CR, "Na coleta forense de um dispositivo de armazenamento, utiliza-se um bloqueador de escrita para:",
   "impedir qualquer gravação no dispositivo original, preservando a evidência", ["acelerar a cópia de arquivos", "apagar arquivos temporários", "criptografar o conteúdo original", "instalar programas de análise no original"],
   ["O bloqueador de escrita permite apenas leitura do dispositivo original; a análise é feita sobre a imagem forense (cópia bit a bit) verificada por hash."], "Bloqueador de escrita: preserva o original.", "O objetivo do bloqueador de escrita.")
Qs(CR, "Uma imagem forense de um disco difere de uma cópia comum de arquivos porque a imagem forense:",
   "reproduz bit a bit toda a mídia, inclusive áreas não alocadas e arquivos apagados que ainda podem ser recuperados", ["copia apenas os arquivos visíveis", "copia só os arquivos de usuário", "altera os metadados originais", "é feita apenas na nuvem"],
   ["A imagem forense copia setor a setor, preservando espaço não alocado, slack space e arquivos excluídos, o que permite recuperação e análise."], "Imagem forense: cópia bit a bit, inclusive espaço não alocado.", "A diferença entre imagem forense e cópia.")
# ---------- Segurança da informação
Qs(SG, "O princípio do menor privilégio estabelece que:",
   "cada usuário ou sistema deve ter apenas os acessos necessários ao desempenho de suas funções", ["todos os usuários devem ter acesso total", "só o administrador deve trabalhar", "as permissões devem ser concedidas sem revisão", "as contas devem ser compartilhadas"],
   ["Limitar permissões ao mínimo necessário reduz o impacto de erros, abusos e invasões."], "Menor privilégio: só o acesso necessário.", "O princípio do menor privilégio.")
Qs(SG, "A diferença entre IDS e IPS é que:",
   "o IDS detecta e alerta sobre atividades suspeitas, enquanto o IPS, além de detectar, pode bloquear a ameaça automaticamente", ["o IDS bloqueia e o IPS apenas alerta", "ambos apenas criptografam o tráfego", "o IDS é um vírus e o IPS é um antivírus", "ambos substituem o firewall em qualquer caso"],
   ["IDS = Intrusion Detection System (detecta); IPS = Intrusion Prevention System (detecta e previne/bloqueia)."], "IDS detecta; IPS detecta e bloqueia.", "A diferença entre IDS e IPS.")
Qs(SG, "Uma VPN (rede privada virtual) é utilizada para:",
   "criar um túnel criptografado entre o usuário e a rede de destino, protegendo o tráfego em redes inseguras", ["acelerar o computador", "bloquear todos os vírus", "apagar os registros de acesso do provedor", "substituir o antivírus"],
   ["A VPN encapsula e criptografa o tráfego, permitindo acesso seguro a redes corporativas pela internet."], "VPN: túnel criptografado.", "A função da VPN.")
Qs(SG, "Em gestão de riscos, a vulnerabilidade é:",
   "uma fraqueza em um ativo (sistema, processo ou pessoa) que pode ser explorada por uma ameaça", ["o agente que explora a falha", "o dano causado ao final", "o antivírus instalado", "o backup realizado"],
   ["Ameaça: agente ou evento que pode causar dano. Vulnerabilidade: fraqueza explorada. Risco: probabilidade e impacto de a ameaça explorar a vulnerabilidade."], "Vulnerabilidade = fraqueza; ameaça = o que explora; risco = probabilidade × impacto.", "O conceito de vulnerabilidade.")
Qs(SG, "Uma vulnerabilidade zero-day é aquela que:",
   "é desconhecida do fabricante ou ainda sem correção disponível quando começa a ser explorada", ["já foi corrigida há anos", "só existe em sistemas antigos", "não pode ser explorada", "é causada apenas por vírus"],
   ["Zero-day: a falha é explorada antes de o fornecedor conhecer ou publicar a correção."], "Zero-day: sem correção disponível.", "O conceito de zero-day.")
Qs(SG, "Um ataque de SQL injection ocorre quando:",
   "um atacante insere comandos SQL em campos de entrada de uma aplicação que não valida os dados, manipulando o banco de dados", ["o atacante envia e-mails falsos", "o servidor é sobrecarregado com acessos", "os arquivos são criptografados para resgate", "o atacante instala um keylogger"],
   ["A falta de validação de entradas permite que comandos SQL injetados sejam executados pelo banco, expondo ou alterando dados; a defesa usa consultas parametrizadas e validação."], "SQL injection: comandos SQL em campos sem validação.", "O conceito de SQL injection.")
Qs(SG, "A regra de backup 3-2-1 recomenda:",
   "manter 3 cópias dos dados, em 2 tipos de mídia diferentes, com 1 cópia fora do local principal", ["3 cópias no mesmo disco, 2 vezes por mês, 1 por ano", "1 cópia em 3 mídias iguais", "2 cópias no mesmo local e 1 na nuvem sem teste", "3 backups por dia"],
   ["3-2-1: três cópias, em duas mídias diferentes, sendo uma fora do local (por exemplo, nuvem ou outro prédio)."], "Backup 3-2-1: 3 cópias, 2 mídias, 1 fora do local.", "A regra 3-2-1.")
Qs(SG, "Um honeypot é:",
   "um sistema isca, deliberadamente exposto, para atrair e estudar ataques", ["um tipo de antivírus", "um backup criptografado", "um firewall pessoal", "uma rede privada virtual"],
   ["Honeypots simulam alvos vulneráveis para registrar o comportamento de atacantes, sem expor sistemas reais."], "Honeypot: isca para estudar ataques.", "O conceito de honeypot.")
Qs(SG, "A autenticação multifator (MFA) combina fatores de categorias diferentes, como:",
   "algo que o usuário sabe (senha), algo que ele possui (token ou celular) e algo que ele é (biometria)", ["duas senhas diferentes, ambas conhecidas", "senha e nome de usuário apenas", "duas biometrias iguais", "uma senha repetida duas vezes"],
   ["MFA exige ao menos dois fatores de categorias distintas: conhecimento, posse e inerência (biometria)."], "MFA: conhecimento + posse + biometria.", "A autenticação multifator.")
Qs(SG, "Um keylogger é um malware que:",
   "registra as teclas digitadas pelo usuário, para capturar senhas e outras informações", ["criptografa arquivos e pede resgate", "propaga-se sozinho pela rede", "sobrecarrega um servidor", "exibe propaganda"],
   ["Keylogger é um tipo de spyware que captura o que é digitado."], "Keylogger: captura teclas digitadas.", "O conceito de keylogger.")
# ---------- Redes
Qs(RD, "O modelo OSI possui sete camadas. A camada de transporte, onde atuam os protocolos TCP e UDP, é a:",
   "quarta camada", ["primeira camada", "segunda camada", "sexta camada", "sétima camada"],
   ["Camadas OSI: 1 física; 2 enlace; 3 rede; 4 transporte; 5 sessão; 6 apresentação; 7 aplicação."], "OSI: 1 física, 2 enlace, 3 rede, 4 transporte, 5 sessão, 6 apresentação, 7 aplicação.", "A posição da camada de transporte.")
Qs(RD, "A principal diferença entre os protocolos TCP e UDP é que:",
   "o TCP é orientado a conexão e confiável (confirma entrega), enquanto o UDP é sem conexão e mais rápido, sem garantia de entrega", ["o TCP é sem conexão e o UDP é orientado a conexão", "ambos garantem entrega", "o UDP exige confirmação de cada pacote", "o TCP não usa portas"],
   ["TCP: conexão, controle de fluxo e retransmissão. UDP: datagramas sem conexão, usado em streaming, VoIP e DNS."], "TCP: confiável; UDP: rápido e sem garantia.", "A diferença entre TCP e UDP.")
Qs(RD, "As portas padrão dos protocolos HTTP, HTTPS, SSH e SMTP são, respectivamente:",
   "80, 443, 22 e 25", ["443, 80, 21 e 110", "25, 22, 80 e 443", "21, 22, 23 e 25", "8080, 8443, 22 e 53"],
   ["HTTP 80; HTTPS 443; SSH 22; SMTP 25; FTP 21; DNS 53; POP3 110; IMAP 143."], "HTTP 80; HTTPS 443; SSH 22; SMTP 25.", "As portas padrão.")
Qs(RD, "Um switch, em uma rede local, atua principalmente na camada de enlace e:",
   "encaminha quadros entre dispositivos da mesma rede, usando endereços MAC", ["liga redes diferentes, usando endereços IP", "traduz nomes de domínio", "distribui endereços IP", "criptografa o tráfego da internet"],
   ["O switch (camada 2) usa tabela de endereços MAC; o roteador (camada 3) conecta redes diferentes usando IP."], "Switch: camada 2 (MAC); roteador: camada 3 (IP).", "A função do switch.")
Qs(RD, "Uma rede com máscara /24 (255.255.255.0) possui quantos endereços utilizáveis para dispositivos?",
   "254", ["256", "255", "24", "128"],
   ["/24 deixa 8 bits para hosts: 2⁸ = 256 endereços, menos o de rede e o de broadcast = 254 utilizáveis."], "/24: 256 endereços, 254 utilizáveis.", "A quantidade de hosts.")
Qs(RD, "O NAT (Network Address Translation) é utilizado para:",
   "traduzir endereços IP privados em um endereço público, permitindo que vários dispositivos compartilhem a conexão com a internet", ["criptografar o tráfego", "resolver nomes de domínio", "atribuir IPs automaticamente", "bloquear vírus"],
   ["O NAT, em roteadores domésticos e corporativos, traduz os IPs privados da rede interna para o IP público."], "NAT: IPs privados → IP público.", "A função do NAT.")
Qs(RD, "São faixas de endereços IPv4 privados:",
   "10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16", ["8.8.8.0/24, 1.1.1.0/24 e 200.0.0.0/8", "127.0.0.0/8 e 224.0.0.0/4 apenas", "172.0.0.0/8 e 192.0.0.0/8", "100.0.0.0/8 e 150.0.0.0/8"],
   ["Faixas privadas (RFC 1918): 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16."], "Privados: 10.x, 172.16–31.x, 192.168.x.", "As faixas de IP privado.")
Qs(RD, "O comando ping utiliza o protocolo:",
   "ICMP, para testar a conectividade e medir o tempo de resposta entre dois dispositivos", ["HTTP", "SMTP", "FTP", "DHCP"],
   ["O ping envia pacotes ICMP Echo Request e recebe Echo Reply, medindo latência e perda de pacotes."], "Ping: ICMP.", "O protocolo do ping.")
Qs(RD, "Em redes Wi-Fi, o padrão de segurança mais recomendado entre os listados é o:",
   "WPA3 (ou, na falta dele, WPA2), e não o WEP, considerado inseguro", ["WEP", "redes abertas sem senha", "WPS com PIN padrão", "SSID oculto como única proteção"],
   ["WEP é considerado inseguro; WPA2 é amplamente usado e WPA3 é o mais recente e seguro."], "Wi-Fi: WPA3/WPA2; WEP inseguro.", "O padrão de segurança Wi-Fi.")
# ---------- Metadados
Qs(MT, "Os metadados EXIF, presentes em fotografias digitais, podem conter:",
   "data e hora da captura, modelo da câmera ou do celular e, em alguns casos, as coordenadas GPS", ["somente a cor da imagem", "somente o nome do arquivo", "o código-fonte do aplicativo", "a senha do usuário"],
   ["O EXIF guarda parâmetros da captura (data, equipamento, exposição) e, quando ativado, a geolocalização, úteis na investigação."], "EXIF: data, equipamento e GPS da foto.", "O conteúdo dos metadados EXIF.")
Qs(MT, "Em documentos de escritório, os metadados podem revelar, entre outros dados:",
   "autor, datas de criação e modificação, programa utilizado e histórico de revisões", ["apenas o texto visível", "somente a senha do arquivo", "a localização física do computador, sempre", "os dados bancários do autor"],
   ["Propriedades do documento registram autor, datas, versões e comentários, mesmo não visíveis no texto."], "Metadados de documentos: autor, datas, versões.", "O conteúdo dos metadados de documentos.")
Qs(MT, "Antes de divulgar um documento, deve-se remover os metadados porque eles podem:",
   "expor informações não intencionais, como o nome do autor, o histórico de edições e a localização", ["aumentar o tamanho da letra", "impedir a impressão", "corromper o texto", "bloquear a internet"],
   ["Metadados residuais podem vazar dados sensíveis; ferramentas de inspeção e higienização do documento os removem."], "Higienizar metadados antes de divulgar.", "O cuidado com metadados.")
Qs(MT, "Um limite da análise de metadados em uma investigação é que:",
   "os metadados podem ser alterados ou forjados e, por isso, devem ser corroborados por outros elementos", ["são sempre imutáveis e infalíveis", "não podem ser lidos por programas", "são sempre apagados no momento da criação", "valem como prova absoluta, sozinhos"],
   ["Metadados são úteis, mas editáveis; sua confiabilidade deve ser avaliada e confirmada por outras fontes."], "Metadados: úteis, mas passíveis de alteração; corroborar.", "O limite dos metadados.")
# ---------- Bancos de dados
Qs(BD, "Em um banco de dados relacional, a chave primária:",
   "identifica cada registro de uma tabela de forma única e não pode ser nula", ["permite valores repetidos", "liga duas tabelas diferentes, sendo chamada de estrangeira", "serve apenas para ordenar", "é sempre um texto"],
   ["Chave primária: valor único e não nulo por registro. Chave estrangeira: referencia a chave primária de outra tabela."], "Chave primária: única e não nula.", "O conceito de chave primária.")
Qs(BD, "A chave estrangeira, em um banco relacional, serve para:",
   "relacionar uma tabela a outra, referenciando a chave primária da tabela relacionada e garantindo integridade referencial", ["identificar registros duplicados", "criptografar os dados", "apagar tabelas", "ordenar os resultados"],
   ["A chave estrangeira garante que os valores existam na tabela referenciada (integridade referencial)."], "Chave estrangeira: relaciona tabelas.", "A função da chave estrangeira.")
Qs(BD, "No SQL, o comando CREATE TABLE pertence à categoria:",
   "DDL (linguagem de definição de dados)", ["DML (manipulação de dados)", "DQL (consulta de dados) apenas", "DCL (controle de acesso) apenas", "TCL (controle de transações) apenas"],
   ["DDL: CREATE, ALTER, DROP. DML: INSERT, UPDATE, DELETE. DQL: SELECT. DCL: GRANT, REVOKE."], "DDL: CREATE, ALTER, DROP; DML: INSERT, UPDATE, DELETE.", "A categoria do CREATE.")
Qs(BD, "A consulta SELECT * FROM agentes WHERE lotacao = 'Rio Branco'; retorna:",
   "todas as colunas dos registros da tabela agentes cuja lotação seja Rio Branco", ["somente a coluna lotacao de todos os registros", "todos os registros, sem filtro", "apenas o primeiro registro da tabela", "a contagem de registros"],
   ["SELECT * seleciona todas as colunas; WHERE filtra as linhas."], "SELECT * FROM tabela WHERE condição.", "O resultado da consulta.")
Qs(BD, "A função COUNT(*) no SQL:",
   "retorna o número de linhas do resultado", ["soma os valores numéricos", "retorna o maior valor", "retorna a média", "apaga as linhas"],
   ["COUNT conta linhas (ou valores não nulos); SUM soma; AVG calcula a média; MAX retorna o maior valor."], "COUNT: conta linhas; SUM: soma; AVG: média.", "A função COUNT.")
Qs(BD, "O INNER JOIN entre duas tabelas retorna:",
   "somente as linhas que têm correspondência nas duas tabelas, segundo a condição de junção", ["todas as linhas das duas tabelas, sem condição", "somente as linhas sem correspondência", "apenas a primeira tabela", "o produto cartesiano obrigatório"],
   ["INNER JOIN devolve as correspondências; LEFT JOIN mantém todas as linhas da esquerda, mesmo sem correspondência."], "INNER JOIN: só quem tem correspondência.", "O resultado do INNER JOIN.")
Qs(BD, "A normalização de um banco de dados tem como principal objetivo:",
   "reduzir a redundância e evitar anomalias de inserção, atualização e exclusão", ["aumentar a quantidade de dados repetidos", "criptografar as tabelas", "acelerar a internet", "tornar os dados ilegíveis"],
   ["A normalização organiza os dados em tabelas relacionadas, eliminando repetições e inconsistências."], "Normalização: menos redundância e anomalias.", "O objetivo da normalização.")
# ---------- Planilhas aplicadas
Qs(PL, "Uma tabela dinâmica (pivot table) é utilizada para:",
   "resumir, agrupar e cruzar grandes volumes de dados, alterando a visualização de linhas e colunas sem modificar os dados originais", ["editar o formato da fonte", "apagar linhas duplicadas automaticamente", "criptografar a planilha", "enviar e-mails"],
   ["A tabela dinâmica agrega dados (somas, contagens, médias) por categorias, com rápida mudança de perspectiva."], "Tabela dinâmica: resumir e cruzar dados.", "A função da tabela dinâmica.")
Qs(PL, "A formatação condicional em uma planilha permite:",
   "destacar automaticamente células que atendam a determinados critérios (por exemplo, valores acima de um limite)", ["criar uma senha na planilha", "imprimir em cores", "apagar fórmulas", "converter para PDF"],
   ["Regras de formatação condicional mudam cores e ícones conforme o valor, ajudando a identificar padrões e exceções."], "Formatação condicional: destaque por critério.", "A formatação condicional.")
Qs(PL, "A função PROCV (VLOOKUP) é usada para:",
   "procurar um valor na primeira coluna de uma tabela e retornar o valor de outra coluna da mesma linha", ["somar valores de um intervalo", "contar células vazias", "ordenar os dados", "criar gráficos"],
   ["PROCV(valor; tabela; coluna; correspondência): busca vertical e retorno da coluna indicada."], "PROCV: busca vertical por chave.", "A função PROCV.")
Qs(PL, "A função SOMASE(A1:A5; \"Rio Branco\"; B1:B5) soma:",
   "os valores de B1:B5 em que a célula correspondente de A1:A5 for igual a Rio Branco", ["todos os valores de A1:A5", "todos os valores de B1:B5, sem critério", "o número de vezes que Rio Branco aparece", "o maior valor de B1:B5"],
   ["SOMASE soma o intervalo de soma onde o critério do intervalo de critério é atendido."], "SOMASE: soma condicional.", "A função SOMASE.")
# ---------- Organização e tratamento
Qs(OR, "Um arquivo CSV (valores separados por vírgula) é:",
   "um arquivo de texto simples em que os valores de cada linha são separados por um delimitador (vírgula ou ponto e vírgula)", ["um formato exclusivo de imagem", "um arquivo criptografado", "um programa executável", "um formato de vídeo"],
   ["CSV é um formato textual tabular, universal para troca de dados entre sistemas e planilhas."], "CSV: texto tabular com delimitador.", "O formato CSV.")
Qs(OR, "O formato JSON é frequentemente usado para troca de dados entre sistemas porque:",
   "é um formato textual leve, legível e estruturado em pares chave-valor e listas", ["é um formato binário de imagem", "é um sistema operacional", "é um vírus", "é um tipo de planilha"],
   ["JSON representa objetos (chave: valor) e listas; é amplamente usado em APIs e aplicações web."], "JSON: chave-valor e listas, textual.", "O formato JSON.")
Qs(OR, "O padrão ISO 8601 recomenda representar datas no formato:",
   "ano-mês-dia (por exemplo, 2026-12-05), o que facilita ordenar e comparar", ["dia/mês/ano com barras, sempre", "mês-dia-ano apenas", "somente por extenso", "apenas com o dia da semana"],
   ["ISO 8601: AAAA-MM-DD; ordenar alfabeticamente equivale a ordenar cronologicamente."], "ISO 8601: AAAA-MM-DD.", "O padrão de datas.")
Qs(OR, "Para tratar um conjunto de dados com registros duplicados e nomes escritos de formas diferentes, uma boa prática é:",
   "padronizar os campos (caixa, acentos, formatos), remover duplicidades e documentar as alterações", ["apagar a base inteira", "ignorar as divergências", "alterar os dados sem registro", "juntar registros por tentativa e erro"],
   ["O tratamento de dados envolve padronização, deduplicação e registro das transformações, para manter a rastreabilidade."], "Tratar dados: padronizar, deduplicar e documentar.", "A boa prática de tratamento.")
# ---------- Conceitos fundamentais
Qs(CN, "Quanto às unidades de armazenamento, 1 byte equivale a:",
   "8 bits", ["4 bits", "16 bits", "1.024 bits", "10 bits"],
   ["1 byte = 8 bits. Em base binária: 1 KB = 1.024 bytes; 1 MB = 1.024 KB."], "1 byte = 8 bits.", "A relação entre bits e bytes.")
Qs(CN, "A memória RAM, diferentemente do disco rígido (HD) ou SSD, é:",
   "volátil: perde o conteúdo quando o computador é desligado, mas é muito mais rápida", ["não volátil e permanente", "usada apenas para guardar arquivos", "mais lenta que o HD", "um tipo de processador"],
   ["RAM é memória de trabalho, volátil e rápida; HD/SSD são armazenamento permanente."], "RAM: volátil e rápida; HD/SSD: permanentes.", "A natureza da RAM.")
Qs(CN, "Na computação em nuvem, o modelo SaaS (Software como Serviço) é aquele em que:",
   "o usuário acessa o software pronto pela internet, sem gerenciar a infraestrutura (por exemplo, e-mail e editores online)", ["o usuário aluga somente servidores virtuais e instala tudo", "o usuário desenvolve e hospeda aplicações em uma plataforma", "o usuário compra hardware físico", "o usuário não usa a internet"],
   ["IaaS: infraestrutura (máquinas virtuais, armazenamento). PaaS: plataforma de desenvolvimento. SaaS: software pronto."], "IaaS: infraestrutura; PaaS: plataforma; SaaS: software pronto.", "O modelo SaaS.")
Qs(CN, "Um software de código aberto (open source) se caracteriza por:",
   "ter o código-fonte disponível para estudo, modificação e redistribuição, conforme a licença", ["ser sempre gratuito e sem licença", "não poder ser modificado", "ser vendido apenas com o código fechado", "ser um vírus"],
   ["Open source dá acesso ao código-fonte sob licença que permite estudo, alteração e redistribuição; não significa ausência de licença."], "Open source: código disponível sob licença.", "O conceito de código aberto.")
# ---------- Sistemas operacionais
Qs(SO, "No Linux, a permissão chmod 755 em um arquivo representa:",
   "o dono com leitura, escrita e execução (rwx), e o grupo e os demais com leitura e execução (r-x)", ["todos com leitura e escrita apenas", "o dono sem permissão alguma", "somente leitura para todos", "execução apenas para o dono"],
   ["7 = rwx (4+2+1); 5 = r-x (4+1). 755 = rwxr-xr-x."], "755 = rwxr-xr-x.", "A leitura da permissão 755.")
Qs(SO, "No Linux, o comando que mostra o diretório atual é o:",
   "pwd", ["ls", "cd", "rm", "cp"],
   ["pwd = print working directory; ls lista arquivos; cd muda de diretório; rm remove; cp copia."], "pwd: diretório atual.", "O comando pwd.")
Qs(SO, "O sistema de arquivos FAT32 possui, entre suas limitações, a de:",
   "não suportar arquivos individuais maiores que 4 GB", ["não funcionar em pen drives", "só funcionar no Linux", "não ter nomes de arquivo", "suportar apenas arquivos de texto"],
   ["FAT32 limita o tamanho de cada arquivo a 4 GB; o NTFS e o exFAT superam essa limitação."], "FAT32: arquivo máximo de 4 GB.", "A limitação do FAT32.")
Qs(SO, "No Windows, o Gerenciador de Tarefas permite:",
   "ver e encerrar processos, acompanhar o uso de CPU, memória, disco e rede", ["instalar o sistema operacional", "criar redes sociais", "editar planilhas", "formatar o HD automaticamente"],
   ["O Gerenciador de Tarefas (Ctrl+Shift+Esc) mostra processos e desempenho e permite encerrar aplicativos."], "Gerenciador de Tarefas: processos e desempenho.", "A função do Gerenciador de Tarefas.")
Qs(SO, "Um processo, em um sistema operacional, é:",
   "um programa em execução, com seu espaço de memória e recursos associados", ["um arquivo armazenado no disco", "um programa que nunca foi aberto", "um tipo de vírus", "uma pasta do sistema"],
   ["Programa é código armazenado; processo é a instância em execução."], "Processo: programa em execução.", "O conceito de processo.")
salvar()
