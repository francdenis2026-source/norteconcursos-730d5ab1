import type { TableInfos } from "./index";

// Estas tabelas aparecem iguais em "Redes e internet" (Informática) e em "Redes" (Tecnologia).
const REDES: TableInfos[string] = {
  "Porta": {
    "SMTP": ["Leva a mensagem de um servidor de e-mail para outro. Só envia.", "Você escreve para um amigo de outro provedor: o servidor do seu e-mail usa SMTP."],
    "SMTP seguro (SMTPS / envio autenticado)": ["É o envio com criptografia, usado pelo programa de e-mail do usuário.", "Ao configurar o e-mail no celular, a porta de saída costuma ser 465 ou 587."],
    "POP3": ["Baixa as mensagens para um aparelho. Em geral elas saem do servidor.", "Baixou no computador do trabalho e não achou no celular."],
    "POP3S": ["É o POP3 com criptografia. O “S” é de seguro.", "Mesma função da porta 110, mas ninguém lê a mensagem no caminho."],
    "IMAP": ["Mantém as mensagens no servidor e mostra o mesmo em todos os aparelhos.", "Leu no celular, e no computador já aparece como lida."],
    "IMAPS": ["É o IMAP com criptografia.", "Mesma função da porta 143, com a conexão protegida."],
    "FTP (dados / controle)": ["Envia e baixa arquivos. Uma porta leva os comandos (21) e a outra, os arquivos (20).", "Publicar as páginas de um site no servidor, sem proteção."],
    "SFTP (sobre SSH)": ["Transfere arquivos dentro de uma conexão SSH, com criptografia.", "Enviar um relatório sigiloso para o servidor."],
    "TFTP": ["É a versão mínima do FTP, sem senha. Serve para tarefas simples na rede interna.", "Um roteador busca o próprio arquivo de configuração."],
    "SMB": ["Compartilha pastas e impressoras em redes Windows.", "Abrir a pasta do setor que fica em outro computador."],
    "NFS": ["Faz o mesmo papel do SMB, mais comum no Linux.", "Um servidor Linux usa uma pasta que está em outro."],
    "SSH": ["Abre um terminal em outra máquina, com criptografia.", "O técnico reinicia um servidor Linux de casa, com segurança."],
    "Telnet": ["Também abre um terminal remoto, mas sem criptografia. A senha passa aberta.", "Quem captura o tráfego lê a senha: por isso se usa SSH."],
    "RDP": ["Mostra e controla a tela de um Windows a distância.", "Usar o computador do trabalho a partir de casa."],
    "VNC": ["Também controla a tela a distância, em vários sistemas.", "O suporte vê e mexe na tela do usuário."],
    "DNS": ["Transforma o nome do site em número IP.", "Você digita o endereço do site, e o DNS responde com o IP."],
    "DHCP (servidor / cliente)": ["Entrega o endereço IP e as configurações de rede sozinho.", "O celular entra no Wi-Fi e já navega, sem configurar nada."],
    "NTP": ["Mantém os relógios dos aparelhos iguais.", "Com o relógio certo, os horários dos logs podem ser comparados."],
    "BGP": ["Faz os provedores trocarem informações de caminhos entre si.", "É assim que uma operadora descobre como chegar à rede de outra."],
    "SNMP": ["Permite acompanhar equipamentos de rede a distância.", "Um painel avisa que a impressora está sem papel."],
    "LDAP / LDAPS": ["Consulta uma lista central de usuários. Com o “S”, é criptografado.", "A mesma senha serve para entrar em vários sistemas do órgão."],
    "Kerberos": ["Confirma quem é o usuário por meio de um bilhete, sem mandar a senha a toda hora.", "Você entra uma vez no Windows do trabalho e abre os outros sistemas."],
    "RADIUS": ["Confere o usuário antes de liberar a rede.", "O Wi-Fi do órgão pede login e senha de cada servidor."],
    "Syslog": ["Junta em um só lugar os registros de vários equipamentos.", "O analista vê em uma tela os eventos de todos os roteadores."],
    "SIP / SIP seguro": ["Inicia e encerra chamadas pela internet.", "O ramal do escritório toca pela rede, sem linha telefônica comum."],
    "MySQL": ["Banco de dados de código aberto, muito usado em sites.", "Um blog guarda os textos em MySQL."],
    "PostgreSQL": ["Banco de dados de código aberto, forte em recursos avançados.", "Um sistema público guarda os processos em PostgreSQL."],
    "SQL Server": ["Banco de dados da Microsoft.", "Um sistema em Windows costuma usá-lo."],
    "Oracle": ["Banco de dados pago, comum em grandes organizações.", "Um banco registra as movimentações nele."],
  },
  "Flag": {
    "SYN": ["É o pedido para começar a conversa. Vem de “sincronizar”.", "Como dizer “alô” ao telefone."],
    "ACK": ["É a confirmação de que os dados chegaram.", "Como dizer “certo, ouvi”."],
    "FIN": ["Encerra a conexão de forma educada, depois de enviar tudo.", "Como dizer “tchau” antes de desligar."],
    "RST": ["Corta a conexão de repente.", "Como desligar na cara: tentou uma porta fechada."],
    "PSH": ["Pede que os dados sejam entregues logo ao programa, sem esperar juntar mais.", "Uma tecla digitada em um acesso remoto."],
    "URG": ["Marca dados que devem ser tratados antes dos outros. É pouco usada.", "Um comando para interromper o que está em andamento."],
  },
  "Classe": {
    "A": ["O 1º número vai de 1 a 126. Só o primeiro grupo identifica a rede.", "10.5.0.1 é classe A."],
    "B": ["O 1º número vai de 128 a 191. Os dois primeiros grupos identificam a rede.", "172.16.0.1 é classe B."],
    "C": ["O 1º número vai de 192 a 223. Os três primeiros grupos identificam a rede.", "192.168.0.10, comum em casa, é classe C."],
    "D": ["Serve para enviar a um grupo de aparelhos de uma vez, e não a um só.", "224.0.0.1 é endereço de grupo."],
    "E": ["Está reservada para testes. Aparelho comum não recebe.", "Um computador com IP 245.0.0.1 é erro na questão."],
  },
};

export const INFOS: TableInfos = {
  info_net: {
    "Tipo de conteúdo": {
      "Desinformação": ["O ponto central é a intenção: alguém sabe que é falso e espalha mesmo assim.", "Inventar uma mudança na data da prova para prejudicar candidatos."],
      "Informação falsa sem intenção": ["O conteúdo é falso, mas quem repassou acreditou nele.", "Um parente envia um boato no grupo da família, achando que ajuda."],
      "Fora de contexto": ["O material é real, mas a legenda engana sobre data, lugar ou motivo.", "Foto da enchente de anos atrás publicada como se fosse de hoje."],
      "Deepfake": ["A tecnologia imita rosto ou voz com muita semelhança.", "Áudio com a voz de um chefe pedindo dinheiro. Confirme por outro canal."],
    },
    "Forma de compartilhar": {
      "Com pessoa": ["O acesso fica ligado à conta de quem recebeu.", "Compartilhar a escala só com a colega que vai revisar."],
      "Com grupo": ["Uma permissão vale para todos os membros.", "O grupo do cartório recebe a pasta de modelos."],
      "Por link restrito": ["O link só leva ao arquivo. A permissão continua sendo exigida.", "Quem não tem acesso abre o link e vê um pedido de permissão."],
      "Por link público": ["Dispensa identificar a pessoa. Por isso, não serve para documento sigiloso.", "O link enviado a um grupo foi repassado, e estranhos abriram o arquivo."],
    },
    "Ferramenta": {
      "Microsoft Teams": ["Reúne conversa, arquivos e reunião. Equipes são os grupos, e canais são os assuntos dentro deles.", "Equipe “Delegacia”, com os canais “Escalas” e “Avisos”."],
      "Google Meet": ["Serviço de videochamada do Google. O link pode ser criado junto com o evento na Agenda.", "Criar o evento na Agenda e enviar o convite já com o link."],
      "Zoom": ["Serviço de videochamada. O anfitrião controla a reunião e pode usar a sala de espera.", "O anfitrião só deixa entrar quem está na lista."],
    },
    "Teste rápido": {
      "Protocolo para enviar e-mail?": ["O SMTP cuida do envio. Para receber, usam-se IMAP ou POP3.", "Você clica em “Enviar”: trabalha o SMTP. Abre a caixa de entrada: trabalha o IMAP ou o POP3."],
      "Cco aparece para os outros destinatários?": ["Cco é a cópia oculta: a pessoa recebe a mensagem, e os outros não veem o endereço dela. Em Cc, todos veem.", "Aviso para 50 candidatos: com todos em Cco, ninguém vê o e-mail dos outros."],
      "O que é URL?": ["É o endereço completo que se digita no navegador. Mostra o protocolo, o site e, às vezes, a página.", "Em https://www.gov.br/pf, https é o protocolo, www.gov.br é o site e /pf é a página."],
    },
    ...REDES,
    "Protocolo": {
      "HTTPS (HTTP sobre TLS)": ["É o HTTP dentro de uma camada de criptografia, o TLS.", "Digitar a senha do banco em um endereço que começa com https://."],
      "SFTP (SSH File Transfer)": ["Transfere arquivos por dentro do SSH e usa a mesma porta, 22.", "Se a questão disser “FTP com TLS”, não é ele: é o FTPS."],
      "FTPS (FTP sobre TLS)": ["É o FTP comum com a proteção do TLS.", "Compare: FTPS usa TLS; SFTP usa SSH."],
      "SMTPS / submissão": ["É o envio de e-mail com proteção, do programa do usuário até o servidor.", "O celular envia pela 465 ou pela 587, e não pela 25."],
      "IMAPS": ["É o IMAP com criptografia: lê e sincroniza com proteção.", "O aplicativo de e-mail do celular costuma usar a porta 993."],
      "POP3S": ["É o POP3 com criptografia: baixa com proteção.", "O programa do computador baixa as mensagens pela porta 995."],
      "LDAPS": ["Consulta a lista central de usuários com criptografia.", "O sistema do órgão confere o login sem expor a senha na rede."],
      "DNS sobre TLS (DoT)": ["Esconde de quem está na rede quais nomes de site você consultou.", "No Wi-Fi público, o vizinho não vê os endereços que você pediu."],
      "HTTP": ["Traz a página do site, sem criptografia.", "Endereço que começa com http:// aparece como “não seguro”."],
      "HTTPS": ["Traz a página com criptografia. O cadeado mostra conexão protegida, não site honesto.", "Um site falso também pode ter cadeado."],
      "FTP": ["Envia e baixa arquivos entre computadores.", "Baixar um arquivo grande de um servidor."],
      "SMTP": ["Só envia e-mail. Lembre: “Sua Mensagem Tá Partindo”.", "Clicar em “Enviar”."],
      "POP3": ["Baixa o e-mail e, em geral, tira do servidor.", "Ler sem internet as mensagens já baixadas."],
      "IMAP": ["Lê o e-mail no servidor e mantém tudo igual nos aparelhos.", "Apagou no celular, some também no computador."],
      "DNS": ["É a agenda da internet: dá o número a partir do nome.", "Se o DNS falha, o site não abre pelo nome."],
      "DHCP": ["Distribui endereços IP para quem entra na rede.", "Visitante conecta no Wi-Fi e recebe um IP."],
      "SSH": ["Acesso a outro computador por terminal, com criptografia.", "Administrar um servidor a distância."],
      "TCP/IP": ["É o conjunto de regras que faz a internet funcionar. Não é um só protocolo.", "HTTP, DNS e SMTP funcionam sobre ele."],
    },
    "Ponto": {
      "SMTP": ["Pense em “S” de sair: a mensagem está saindo.", "Enviar um relatório por e-mail."],
      "POP3 / IMAP": ["Os dois recebem. POP3 baixa; IMAP deixa no servidor e sincroniza.", "Usa e-mail em dois aparelhos? IMAP é o indicado."],
      "DNS": ["Recebe o nome do site e devolve o número.", "É como procurar um nome na lista de contatos."],
      "HTTPS": ["Protege os dados entre você e o site.", "A senha digitada não passa aberta pela rede."],
    },
  },
  ti_redes: {
    "Teste rápido": {
      "Quantos bits tem o IPv6?": ["O IPv4 tem 32 bits, e os endereços ficaram poucos. O IPv6 tem 128 e resolve a falta.", "IPv4: 192.168.0.1. IPv6: 2001:db8::1, com letras e dois-pontos."],
      "Porta padrão do HTTPS?": ["Porta é o número que indica o serviço no servidor. O HTTPS é a versão com criptografia.", "HTTP usa a porta 80. HTTPS usa a 443."],
      "Qual equipamento liga redes diferentes?": ["O roteador escolhe o caminho entre redes. O switch liga os aparelhos dentro da mesma rede.", "Em casa, o roteador liga a sua rede à internet."],
    },
    ...REDES,
    "Sigla": {
      "PAN": ["Rede pessoal, em volta de você.", "Fone sem fio ligado ao celular por Bluetooth."],
      "LAN": ["Rede de um local: casa, escritório, escola.", "Os computadores de uma delegacia ligados entre si."],
      "MAN": ["Rede que cobre uma cidade.", "Unidades da prefeitura ligadas em bairros diferentes."],
      "WAN": ["Rede que liga cidades ou países. A internet é a maior delas.", "A matriz em Rio Branco ligada à filial em Brasília."],
    },
    "Objetivo": {
      "Confidencialidade": ["Só as duas pontas conseguem ler.", "Quem captura a rede vê apenas dados embaralhados."],
      "Autenticidade do servidor": ["Garante que o site é de quem diz ser, por meio do certificado.", "O navegador avisa quando o certificado não é válido."],
      "Integridade": ["Mostra se alguém mudou a mensagem no caminho.", "Um valor alterado de 100 para 1.000 seria percebido."],
    },
    "Ponto": {
      "TCP": ["Confirma a entrega e reenvia o que se perdeu.", "Baixar um arquivo: não pode faltar pedaço."],
      "UDP": ["Envia sem confirmar. Ganha velocidade e perde garantia.", "Chamada de vídeo: uma falha rápida é aceitável."],
      "IPv4 / IPv6": ["São duas versões de endereço. O IPv6 nasceu porque os números do IPv4 ficaram poucos.", "192.168.0.1 é IPv4; 2001:db8::1 é IPv6."],
      "Portas": ["Indicam qual serviço do computador deve receber os dados.", "80 HTTP, 443 HTTPS, 53 DNS e 25 SMTP."],
    },
  },
  info_win: {
    "Teste rápido": {
      "Atalho para copiar?": ["O texto ou arquivo vai para a área de transferência e o original continua no lugar. Para colar, use Ctrl + V.", "Ctrl + X recorta: ao colar, o arquivo sai do lugar antigo."],
      "Windows + L faz o quê?": ["A tela fica bloqueada e pede a senha, mas os programas continuam abertos. Não é o mesmo que sair ou desligar.", "Você vai buscar um café: Windows + L impede que outra pessoa use o computador."],
      "Arrastar arquivo para outra pasta na mesma unidade: copia ou move?": ["Na mesma unidade, o Windows só muda o endereço do arquivo. Entre unidades diferentes, ele cria uma cópia.", "De C:\\Provas para C:\\Backup: move. De C: para o pendrive: copia."],
    },
    "Ponto": {
    "Shift + Delete": ["Apaga sem passar pela Lixeira. O Windows pede confirmação.", "Depois disso, “Restaurar” na Lixeira não ajuda."],
    "Alt + Tab": ["Passa de uma janela aberta para outra.", "Do navegador para o editor de texto, sem usar o mouse."],
    "Windows + D": ["Mostra a área de trabalho. Repetir traz as janelas de volta. “D” é de desktop.", "Achar rápido um ícone na tela inicial."],
    "Windows + L": ["Bloqueia a tela sem fechar nada. “L” é de lock (trancar).", "Sair da mesa por um minuto com segurança."],
  } },
  info_word: {
    "Recurso do editor": {
      "Referência cruzada": ["É um campo que aponta para um título, figura ou tabela. Depois de mudar a numeração, atualize os campos.", "“Ver Tabela 2” passa a “Ver Tabela 3” depois da atualização."],
      "Legenda": ["Texto numerado da figura ou tabela, que também permite criar uma lista delas.", "“Figura 1: planta da sala”."],
      "Modelo": ["Guarda a estrutura e a formatação. Ao abrir, cria um documento novo.", "Modelo de ofício com o brasão e o espaço para o texto."],
      "Controle de alterações": ["Registra inclusões e exclusões durante a revisão.", "A chefe corrige o ofício, e você aceita cada mudança."],
      "Comentário": ["Serve para perguntar ou sugerir sem mexer no texto.", "“Confirmar esta data” ao lado do parágrafo."],
      "Comparar documentos": ["Junta duas versões e destaca o que mudou.", "Ver o que mudou entre a minuta de ontem e a de hoje."],
      "Proteção": ["Pode deixar o arquivo só para leitura, liberar apenas alguns trechos ou pedir senha.", "Formulário em que só os campos em branco aceitam texto."],
    },
    "Teste rápido": {
      "Atalho para salvar no Word?": ["No Word em português, a letra vem de uma palavra em português. Por isso muitos atalhos são diferentes do inglês.", "No Word em português, Ctrl + B salva e Ctrl + N deixa em negrito."],
      "Extensão padrão do Writer?": ["O Writer é o editor de texto do LibreOffice. O formato dele, .odt, é aberto. O Word usa .docx.", "O Writer também abre e salva .docx, mas o padrão dele é .odt."],
    },
    "Ponto": {
    "Quebra de seção": ["Divide o documento em partes com formatação própria.", "Uma página deitada no meio de um texto em pé."],
    "Pincel": ["Copia a aparência do texto, não o conteúdo.", "Deixar um título igual ao anterior com um clique."],
    "Extensões": ["Mostram o formato do arquivo. O Writer também abre e salva .docx.", "relatorio.odt foi salvo no formato do LibreOffice."],
  } },
  info_excel: {
    "Teste rápido": {
      "O que retorna =MÉDIA(2;4;6)?": ["O ponto e vírgula separa os valores: soma os três e divide por 3.", "(2 + 4 + 6) ÷ 3 = 4. Já =MÉDIA(A1:A6), com dois pontos, usa o intervalo inteiro."],
      "Que tecla alterna entre tipos de referência no Excel?": ["O cifrão ($) trava a coluna, a linha ou as duas. Cada toque no F4 troca o que está travado.", "A1 vira $A$1, depois A$1, depois $A1 e volta a A1."],
    },
    "Ponto": {
    "Relativa": ["A referência acompanha o lugar para onde a fórmula foi copiada.", "=A1 copiada uma linha para baixo vira =A2."],
    "Absoluta": ["O cifrão trava a coluna e a linha.", "=$A$1 continua =$A$1 em qualquer lugar."],
    "SE": ["Faz uma pergunta e devolve uma resposta para sim e outra para não.", "=SE(A1>=6;\"Passou\";\"Não passou\")."],
    "CONT.SE": ["Conta quantas células atendem a uma condição. Não soma.", "Quantas vezes aparece “Furto” na coluna."],
  } },
  info_seg: {
    "Teste rápido": {
      "Programa que registra o que se digita?": ["O keylogger grava as teclas digitadas e manda para o criminoso. É um espião, por isso faz parte dos spywares.", "A pessoa digita a senha do banco, e o programa copia. O teclado virtual surgiu para dificultar isso."],
      "Worm precisa de hospedeiro?": ["O worm se copia sozinho pela rede. O vírus precisa se prender a um arquivo e que alguém o abra.", "Um computador infectado passa o worm aos outros da rede sem ninguém clicar em nada."],
      "O que garante a integridade de um arquivo?": ["O hash é um código calculado a partir do conteúdo. Se algo mudar no arquivo, o código também muda.", "O perito calcula o hash do vídeo hoje e daqui a um mês. Códigos iguais: o vídeo não mudou."],
    },
    "Ponto": {
    "Ransomware": ["Embaralha os arquivos e pede dinheiro para liberar. A melhor defesa é ter backup separado.", "Os arquivos do órgão não abrem, e surge um aviso de resgate."],
    "Phishing": ["Engana a pessoa para que ela entregue os dados.", "Mensagem falsa do banco com link para “atualizar a senha”."],
    "Vírus x worm": ["O vírus precisa de um arquivo e de alguém que o execute. O worm se espalha sozinho pela rede.", "Abriu o anexo e infectou: vírus. A rede toda caiu sem ninguém clicar: worm."],
    "CID": ["São os três pilares da segurança: só vê quem pode, ninguém altera e está no ar quando se precisa.", "Site fora do ar atinge a disponibilidade."],
  } },
  ti_cripto: {
    "Teste rápido": {
      "Assinatura digital é feita com qual chave?": ["A chave privada só o dono tem. Por isso, se a assinatura confere, foi ele quem assinou. A conferência usa a chave pública dele.", "Ana assina com a chave privada dela. Quem recebe confere com a pública de Ana."],
      "AES é simétrico ou assimétrico?": ["Simétrico usa a mesma chave para fechar e abrir. Assimétrico usa um par: pública e privada.", "AES: uma chave só, como a de um cadeado comum. RSA: duas chaves, uma para cada tarefa."],
      "Hash garante sigilo?": ["Hash não esconde o conteúdo: só mostra se ele mudou. Para esconder, usa-se criptografia.", "Mandar um arquivo com o hash ao lado não impede a leitura. Só permite conferir se chegou igual."],
    },
    "Ponto": {
    "Simétrica": ["A mesma chave fecha e abre. O problema é entregá-la com segurança.", "Um arquivo com senha que você precisa contar ao colega."],
    "Assimétrica": ["São duas chaves: a pública todos têm, a privada só o dono.", "Para mandar segredo a Ana, use a chave pública de Ana."],
    "Assinatura": ["O dono assina com a chave privada, e qualquer um confere com a pública.", "Ana assina o laudo; o juiz confere que foi ela e que nada mudou."],
    "Hash": ["É um resumo de tamanho fixo. Não dá para voltar ao original.", "Mudou uma vírgula do arquivo, o hash fica totalmente diferente."],
  } },
  ti_leis: {
    "Teste rápido": {
      "Prazo de guarda dos registros de conexão?": ["O registro de conexão mostra quando a pessoa entrou e saiu da internet e com qual IP. Quem guarda é o provedor de internet.", "Provedor de internet: 1 ano. Site ou aplicativo: 6 meses, para os registros de acesso."],
      "Qual lei criou o art. 154-A?": ["O art. 154-A do Código Penal pune invadir dispositivo de outra pessoa. A lei ganhou o nome da atriz que teve fotos íntimas copiadas e divulgadas.", "Entrar no celular de alguém sem autorização para copiar fotos."],
    },
    "Ponto": {
    "Marco Civil": ["Lei com os direitos e deveres no uso da internet no Brasil.", "É nela que estão os prazos de guarda de registros."],
    "Conexão": ["Quem liga você à internet guarda os registros de conexão por 1 ano.", "A operadora informa quem usava um IP em certa data."],
    "Aplicação": ["O site ou aplicativo guarda os registros de acesso por 6 meses.", "A rede social informa quando a conta foi acessada."],
    "Invasão": ["É crime invadir dispositivo de outra pessoa para obter, mudar ou destruir dados.", "Instalar programa espião no celular alheio para copiar conversas."],
  } },
  ti_ia: {
    "Teste rápido": {
      "O que é alucinação de IA?": ["A IA monta a resposta mais provável, e não consulta sempre uma fonte. Por isso pode inventar com segurança.", "Ela cita um julgado com número e data, mas ele não existe. É preciso conferir."],
      "Overfitting é bom?": ["Overfitting é decorar os dados de treino em vez de aprender o padrão. Vai bem no treino e mal em dados novos.", "É como decorar o gabarito do simulado e errar quando a pergunta muda."],
    },
    "Técnica": {
      "RAG": ["Antes de responder, o sistema busca textos em uma base e os usa como apoio.", "O assistente procura nas normas do órgão e cita o trecho."],
      "Ajuste fino": ["O modelo passa por novo treino com exemplos de uma área.", "Treinar com milhares de relatórios para imitar o formato."],
    },
    "Ponto": {
      "Alucinação": ["A IA escreve algo falso com aparência de certo. Sempre confira na fonte.", "Cita um artigo de lei que não existe."],
      "Overfitting": ["O modelo vai bem no que já viu e mal no que é novo.", "Como o aluno que decorou as provas antigas e errou a questão diferente."],
      "Prompt": ["É o pedido escrito para a IA. Quanto mais claro, melhor.", "“Resuma este texto em 5 linhas, para leigos.”"],
      "Cuidado": ["Não coloque dados sigilosos em ferramenta não autorizada.", "Nunca cole ali o depoimento de uma testemunha."],
    },
  },
  ti_seg: {
    "Teste rápido": {
      "DDoS ataca qual princípio?": ["O DDoS manda pedidos demais, de muitas máquinas ao mesmo tempo, até o serviço cair. Ele não rouba dados: tira do ar.", "O site da inscrição sai do ar no último dia por causa de milhares de acessos falsos."],
      "Qual backup é mais rápido de restaurar?": ["Completo: usa uma cópia. Diferencial: usa a completa e a última diferencial. Incremental: usa a completa e todas as seguintes.", "Completo no domingo, cópia diária até sexta e falha no sábado: o diferencial usa 2 cópias; o incremental, 6."],
    },
    "Tipo": {
      "Preventivo": ["Age antes, para que o problema não ocorra.", "Exigir senha forte."],
      "Detectivo": ["Age durante ou depois, avisando que algo aconteceu.", "Alarme de acesso às 3h da manhã."],
      "Corretivo": ["Age depois, para voltar ao normal.", "Recuperar os arquivos do backup."],
      "Dissuasivo": ["Faz a pessoa desistir de tentar.", "Aviso de “ambiente monitorado”."],
    },
    "Ponto": {
      "CID": ["Confidencialidade é segredo; integridade é não ser alterado; disponibilidade é estar acessível.", "Alguém mudou uma nota no sistema: feriu a integridade."],
      "Diferencial": ["Copia tudo o que mudou desde o completo. Cresce a cada dia, mas restaura com só dois conjuntos.", "Falha na quinta: use o completo e o diferencial de quarta."],
      "Incremental": ["Copia só o que mudou desde a última cópia. É rápido, mas para restaurar precisa de todos.", "Falha na quinta: use o completo e os de segunda, terça e quarta."],
      "DDoS": ["Muitas máquinas enviam pedidos ao mesmo tempo até o serviço cair. Não rouba dados por si só.", "O site de inscrição sai do ar com milhões de acessos falsos."],
    },
  },
  ti_meta: {
    "Teste rápido": {
      "O que é EXIF?": ["São dados gravados dentro da foto: aparelho, data, hora e, às vezes, o local.", "Uma foto do celular pode trazer a coordenada de onde foi tirada."],
      "Metadado é prova absoluta?": ["Metadado é um dado sobre o arquivo. Dá para mudar com programas simples ou sem querer, ao copiar.", "A foto diz 2020, mas o relógio do celular estava errado. É preciso conferir com outras fontes."],
    },
    "Ponto": {
    "Metadado": ["São as informações sobre o arquivo, e não o conteúdo dele.", "Autor e data de criação de um documento."],
    "EXIF": ["São os metadados gravados na foto pela câmera ou pelo celular.", "A foto traz o modelo do celular e, às vezes, o local."],
    "Valor": ["Ajuda a investigar, mas pode ser alterado. Compare com outras fontes.", "A data da foto pode estar errada porque o relógio estava errado."],
  } },
  ti_bd: {
    "Teste rápido": {
      "CREATE é DDL ou DML?": ["DDL cria ou muda a estrutura. DML mexe nos dados que estão dentro dela.", "CREATE, ALTER e DROP são DDL. INSERT, UPDATE e DELETE são DML."],
      "Chave primária aceita repetição?": ["A chave primária identifica cada linha. Se repetisse, não se saberia qual é qual. Ela também não pode ficar vazia.", "Na tabela de pessoas, o CPF pode ser a chave. O nome não: há muitas pessoas com o mesmo nome."],
    },
    "Família": {
      "DDL (definição)": ["Mexe na estrutura, isto é, na “forma” da tabela.", "CREATE TABLE cria uma tabela nova."],
      "DML (manipulação)": ["Mexe nos dados que estão dentro da tabela.", "INSERT inclui um registro; UPDATE altera."],
      "DCL (controle)": ["Dá ou tira permissão de usuários.", "GRANT SELECT deixa a pessoa consultar."],
      "TCL (transações)": ["Confirma ou desfaz um conjunto de operações.", "Deu erro no meio da transferência: ROLLBACK."],
    },
    "Ponto": {
      "SELECT": ["Consulta os dados sem alterar nada.", "SELECT nome FROM pessoas mostra os nomes."],
      "Chave primária": ["Identifica cada linha: não repete e não fica vazia.", "O número do registro da ocorrência."],
      "Chave estrangeira": ["Aponta para a chave de outra tabela e liga as duas.", "A ocorrência guarda o código da delegacia."],
      "DDL x DML": ["DDL muda a estrutura; DML muda os dados.", "DROP apaga a tabela inteira; DELETE apaga linhas."],
    },
  },
  ti_plan: {
    "Teste rápido": {
      "PROCV busca para a esquerda?": ["O PROCV procura o valor na primeira coluna do intervalo e traz um dado de uma coluna à direita.", "Se o CPF está na coluna C e o nome na A, o PROCV não traz o nome. O PROCX traz."],
      "Função que conta com critério?": ["CONT.SE conta só as células que atendem à condição. CONT.NÚM conta as que têm número.", "=CONT.SE(A1:A50;\"Furto\") mostra quantas vezes aparece “Furto”."],
    },
    "Gráfico": {
      "Colunas / barras": ["Compara tamanhos entre grupos.", "Ocorrências por bairro."],
      "Linhas": ["Mostra a mudança ao longo do tempo.", "Ocorrências de janeiro a dezembro."],
      "Pizza (setores)": ["Mostra as partes de um total de 100%. Fica ruim com muitas fatias.", "Parte de cada tipo de crime no total."],
      "Dispersão": ["Cada ponto traz dois números. Mostra se eles andam juntos.", "Distância da delegacia e tempo de atendimento."],
      "Histograma": ["Mostra quantos valores caem em cada faixa. As barras ficam encostadas.", "Quantas vítimas têm de 18 a 25 anos, de 26 a 35, e assim por diante."],
    },
    "Ponto": {
      "SOMASE": ["Soma só os valores que atendem à condição.", "Somar os valores apreendidos apenas em Rio Branco."],
      "PROCV": ["Procura um valor na primeira coluna e traz o dado de outra, na mesma linha.", "Digita a placa e recebe o nome do dono."],
      "Tabela dinâmica": ["Resume muitos registros sem escrever fórmula.", "Mil ocorrências viram um quadro por bairro e mês."],
      "Filtro": ["Mostra só o que interessa. O resto continua lá.", "Filtrar “Furto” e depois limpar: tudo volta."],
    },
  },
  ti_org: {
    "Teste rápido": {
      "Qual formato de data ordena certo?": ["O computador ordena os nomes da esquerda para a direita. Com o ano primeiro, a ordem do nome é a ordem do tempo.", "2025-12-01 vem antes de 2026-01-15. Com dia primeiro, 01-12-2025 e 15-01-2026 se misturam com outros meses."],
      "Zip perde dados?": ["Sem perda quer dizer que, ao abrir, tudo volta igual. Com perda, parte dos dados some para o arquivo ficar menor.", "Documento em ZIP volta idêntico. Foto em JPG perde detalhes."],
    },
    "Ponto": {
    "Nome": ["Com o ano na frente, a ordem alfabética vira ordem de data.", "2026-05-10_laudo.pdf."],
    "Pastas": ["Separe por caso e depois por tipo de arquivo.", "Caso01 / Fotos, Caso01 / Laudos."],
    "Compactar": ["Junta e diminui arquivos. Ao abrir, eles voltam iguais.", "Dez laudos em um só arquivo .zip."],
  } },
  ti_conc: {
    "Teste rápido": {
      "Memória cache é mais rápida que a RAM?": ["A cache fica junto do processador e guarda o que ele usa mais. É muito rápida, mas pequena.", "Do mais rápido para o mais lento: registrador, cache, RAM e SSD."],
      "SSD perde dados ao desligar?": ["O SSD guarda os dados mesmo sem energia. Memória assim se chama não volátil. A RAM é volátil: perde tudo.", "Desligou sem salvar: o texto que estava só na RAM some. O arquivo salvo no SSD continua."],
    },
    "Ponto": {
    "Dado → informação → conhecimento": ["Dado é o registro solto. Com contexto, vira informação. Usada para decidir, vira conhecimento.", "“38” é dado; “38 furtos em maio” é informação; “reforçar a ronda em maio” usa conhecimento."],
    "RAM": ["Memória rápida de trabalho, que se apaga ao desligar.", "Faltou luz e o texto não salvo se perdeu."],
    "Byte": ["É um grupo de 8 bits. Em textos simples, uma letra ocupa 1 byte.", "Internet de 80 megabits por segundo baixa 10 megabytes por segundo."],
    "1 KB": ["Na conta da prova, cada unidade multiplica por 1.024.", "2 KB = 2.048 bytes."],
  } },
  ti_so: {
    "Teste rápido": {
      "Comando para mostrar a pasta atual no Linux?": ["pwd mostra o caminho completo de onde você está. Não confunda com ls, que lista os arquivos, nem com cd, que muda de pasta.", "Você digita pwd e aparece /home/ana/provas."],
      "O que é kernel?": ["É a parte central, que controla memória, processador e aparelhos. Os programas pedem as coisas a ele.", "Linux, em sentido estrito, é o nome do kernel. O Ubuntu é um sistema feito com ele."],
    },
    "Ponto": {
    "ls / cd / pwd": ["Os três servem para andar pelas pastas no Linux.", "pwd: onde estou? ls: o que há aqui? cd: ir para outra."],
    "chmod": ["Muda quem pode ler, alterar ou executar um arquivo.", "chmod 600 deixa só o dono ler e alterar."],
    "root": ["É o administrador do Linux, que pode tudo. Use só quando for preciso.", "Instalar um programa para todos exige esse poder."],
    "r=4, w=2, x=1": ["Some os números de cada grupo: dono, grupo e outros.", "754: dono 7 (tudo), grupo 5 (ler e executar), outros 4 (só ler)."],
  } },
};
