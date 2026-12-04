#!/usr/bin/env python3
"""Realidade do Acre, Informática e Língua Portuguesa (lote 2): questões autorais, só fatos e regras consolidados.
python3 scripts/content-basicas-2.py"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar
def Qs(t, q, right, wrongs, steps, dica, pede):
    w = [x if isinstance(x, tuple) else (x, "Não corresponde ao fato ou à regra; veja o gabarito.") for x in wrongs]
    Q(t, q, right, w, steps, dica, pede)

# ======================= REALIDADE DO ACRE
H, G, S, E = "acre_hist", "acre_geo", "acre_soc", "acre_eco"
Qs(H, "O Tratado de Petrópolis, assinado em 17 de novembro de 1903, resolveu a questão do Acre entre o Brasil e:",
   "a Bolívia", ["o Peru", "a Colômbia", "o Equador", "a Venezuela"],
   ["O Tratado de Petrópolis (1903) incorporou o território do Acre ao Brasil, encerrando a disputa com a Bolívia.", "O Brasil pagou indenização de 2 milhões de libras esterlinas e assumiu compromissos, como a construção da ferrovia Madeira-Mamoré."], "Petrópolis (1903): Brasil × Bolívia; Acre passa ao Brasil.", "O país com quem o Brasil firmou o tratado.")
Qs(H, "A Revolução Acreana (1902–1903), que levou à incorporação do Acre ao Brasil, teve como principal liderança militar:",
   "José Plácido de Castro", ["Luis Gálvez Rodríguez de Arias", "Barão do Rio Branco, que comandou as tropas", "Chico Mendes", "Marechal Rondon"],
   ["Plácido de Castro liderou os seringueiros em armas na Revolução Acreana.", "Luis Gálvez proclamou, em 1899, o Estado Independente do Acre; o Barão do Rio Branco conduziu a negociação diplomática."], "Plácido de Castro: Revolução Acreana; Barão do Rio Branco: diplomacia.", "O líder militar da revolução.")
Qs(H, "Em 14 de julho de 1899, o espanhol Luis Gálvez Rodríguez de Arias proclamou, em Puerto Alonso (atual Porto Acre), o:",
   "Estado Independente do Acre", ["Território Federal do Acre", "Estado do Acre", "Departamento Boliviano do Acre", "República Acreana do Peru"],
   ["Em 1899, Gálvez proclamou o Estado Independente do Acre, reação à presença boliviana e ao arrendamento do território ao Bolivian Syndicate.", "O Território Federal do Acre foi criado pelo Brasil em 1904."], "1899: Estado Independente do Acre (Gálvez).", "A proclamação de 1899.")
Qs(H, "O Acre foi elevado à categoria de estado pela Lei nº 4.070, de:",
   "15 de junho de 1962", ["17 de novembro de 1903", "14 de julho de 1899", "6 de agosto de 1902", "22 de dezembro de 1988"],
   ["A Lei 4.070, de 15 de junho de 1962, elevou o Acre a estado; essa é a data magna do Acre.", "17/11/1903 é o Tratado de Petrópolis; 6/8/1902 marca o início da Revolução Acreana; 22/12/1988 é a morte de Chico Mendes."], "15 de junho de 1962: Acre vira estado (data magna).", "A data da criação do estado.")
Qs(H, "Antes de ser elevado a estado, o Acre foi, desde 1904, organizado como:",
   "Território Federal", ["Capitania hereditária", "Província do Império", "Estado independente", "Departamento boliviano"],
   ["Após o Tratado de Petrópolis, o Acre foi organizado como Território Federal (1904), situação que durou até a elevação a estado, em 1962."], "1904–1962: Território Federal; 1962: estado.", "A condição do Acre antes de 1962.")
Qs(H, "O assassinato do seringueiro e líder sindical Chico Mendes, em 22 de dezembro de 1988, ocorreu no município de:",
   "Xapuri", ["Rio Branco", "Cruzeiro do Sul", "Feijó", "Sena Madureira"],
   ["Chico Mendes foi assassinado em Xapuri, onde viveu e liderou a luta dos seringueiros em defesa da floresta.", "A Reserva Extrativista Chico Mendes foi criada em 1990."], "Chico Mendes: Xapuri, 22/12/1988; Resex Chico Mendes (1990).", "O local do crime.")
Qs(H, "O ciclo da borracha, que atraiu migrantes nordestinos ao Acre, baseou-se na extração do látex da seringueira e na organização dos seringais, em que predominava o sistema de:",
   "aviamento, no qual o seringueiro adquiria mercadorias a crédito no barracão do seringalista", ["salário mínimo fixo e carteira assinada", "arrendamento de terras sem endividamento", "cooperativas de seringueiros sem patrão", "agricultura de subsistência comunitária"],
   ["No seringal, o seringueiro recebia mercadorias a crédito do barracão e pagava com borracha, o que o mantinha endividado (aviamento)."], "Aviamento: endividamento do seringueiro no barracão.", "O sistema de trabalho nos seringais.")
Qs(H, "Durante a Segunda Guerra Mundial, o Brasil mobilizou trabalhadores, em sua maioria nordestinos, para a extração de borracha na Amazônia. Esses trabalhadores ficaram conhecidos como:",
   "soldados da borracha", ["pracinhas", "bandeirantes", "garimpeiros", "retirantes do café"],
   ["A mobilização de trabalhadores para a Amazônia na Segunda Guerra, para abastecer os Aliados com borracha, formou os chamados soldados da borracha."], "Soldados da borracha: Segunda Guerra, látex para os Aliados.", "A denominação dos trabalhadores.")
Qs(H, "O Bolivian Syndicate, mencionado na história do Acre, foi:",
   "um consórcio de empresas anglo-americanas a quem a Bolívia arrendou a administração do território acreano, em 1901", ["um partido político acreano", "uma cooperativa de seringueiros", "o exército que lutou ao lado de Plácido de Castro", "um sindicato de professores"],
   ["Em 1901, a Bolívia arrendou o Acre ao Bolivian Syndicate, consórcio anglo-americano, o que acirrou o conflito com os seringalistas brasileiros."], "Bolivian Syndicate: arrendamento do Acre pela Bolívia (1901).", "O que foi o Bolivian Syndicate.")
Qs(G, "A capital do estado do Acre, banhada pelo rio Acre, é:",
   "Rio Branco", ["Cruzeiro do Sul", "Tarauacá", "Brasiléia", "Feijó"],
   ["Rio Branco é a capital do Acre e está às margens do rio Acre."], "Capital do Acre: Rio Branco.", "A capital do estado.")
Qs(G, "O estado do Acre é dividido em quantos municípios?",
   "22", ["15", "18", "26", "30"],
   ["O Acre tem 22 municípios."], "Acre: 22 municípios.", "O número de municípios.")
Qs(G, "O Acre faz fronteira com os estados do Amazonas e de Rondônia e com os países:",
   "Peru e Bolívia", ["Colômbia e Venezuela", "Guiana e Suriname", "Paraguai e Argentina", "Equador e Chile"],
   ["O Acre limita-se com o Amazonas (norte), Rondônia (leste), o Peru (sul e oeste) e a Bolívia (sul e sudeste)."], "Fronteiras: AM, RO, Peru e Bolívia.", "Os países vizinhos.")
Qs(G, "O Parque Nacional da Serra do Divisor, unidade de conservação de grande relevância ambiental, localiza-se:",
   "no extremo oeste do Acre, na região do Vale do Juruá, na fronteira com o Peru", ["no sudeste do Acre, na fronteira com a Bolívia", "no extremo leste do Acre, na divisa com Rondônia", "ao norte, na divisa com o Amazonas", "na capital, Rio Branco"],
   ["A Serra do Divisor fica no extremo oeste do Acre, na fronteira com o Peru, na região do Vale do Juruá (Cruzeiro do Sul)."], "Serra do Divisor: oeste do Acre, fronteira com o Peru.", "A localização do parque.")
Qs(G, "O clima predominante no Acre é:",
   "equatorial, quente e úmido, com estação chuvosa e estação mais seca", ["semiárido, com secas prolongadas", "temperado, com quatro estações bem definidas", "subtropical, com geadas frequentes", "desértico"],
   ["O Acre tem clima equatorial, quente e úmido, com chuvas abundantes e um período mais seco (verão amazônico)."], "Clima: equatorial quente e úmido.", "O clima do Acre.")
Qs(G, "Cruzeiro do Sul, segunda maior cidade do Acre, localiza-se às margens do rio:",
   "Juruá", ["Acre", "Madeira", "Negro", "Tocantins"],
   ["Cruzeiro do Sul está às margens do rio Juruá, na região do Vale do Juruá, no oeste do estado."], "Cruzeiro do Sul: rio Juruá.", "O rio de Cruzeiro do Sul.")
Qs(G, "As rodovias BR-364 e BR-317 são importantes para o Acre porque:",
   "ligam Rio Branco a outras regiões do estado e do País e à fronteira com o Peru e a Bolívia", ["ligam o Acre exclusivamente ao litoral nordestino", "foram construídas apenas para o transporte de passageiros", "ligam o estado apenas à Venezuela", "são ferrovias"],
   ["A BR-364 liga Rio Branco a Cruzeiro do Sul e a Rondônia; a BR-317 liga Rio Branco ao Peru e à Bolívia (Assis Brasil), compondo a rota para o Pacífico."], "BR-364 e BR-317: integração do Acre e saída para o Pacífico.", "A importância das rodovias.")
Qs(G, "O Acre é conhecido por abrigar o ponto extremo ocidental do Brasil, localizado:",
   "na Serra da Contamana (nascente do rio Moa)", ["na Serra do Mar", "no Pico da Neblina", "na Ilha de Marajó", "no Chuí"],
   ["O ponto extremo oeste do território brasileiro é a nascente do rio Moa, na Serra da Contamana, no Acre."], "Extremo oeste do Brasil: Serra da Contamana, no Acre.", "O ponto extremo oeste.")
Qs(S, "Entre os povos indígenas que vivem no Acre estão:",
   "os Huni Kuin (Kaxinawá), os Ashaninka, os Yawanawá e os Jaminawa", ["os Guarani-Kaiowá e os Xavante", "os Yanomami e os Ticuna", "os Tupinambá e os Pataxó", "os Xokleng e os Kaingang"],
   ["No Acre vivem, entre outros, Huni Kuin (Kaxinawá), Ashaninka, Yawanawá, Jaminawa, Katukina e Apurinã."], "Povos do Acre: Huni Kuin, Ashaninka, Yawanawá, Jaminawa...", "Os povos indígenas acreanos.")
Qs(S, "Uma característica da formação da população acreana foi:",
   "a migração, no ciclo da borracha, de grande contingente de nordestinos que se somou aos povos indígenas locais", ["a colonização exclusivamente por imigrantes japoneses", "o povoamento por colonos alemães no século XVIII", "a ausência de populações indígenas", "a migração apenas de gaúchos"],
   ["O ciclo da borracha atraiu grande migração de nordestinos ao Acre, que se uniu às populações indígenas e ribeirinhas."], "Formação: indígenas + nordestinos do ciclo da borracha.", "A formação da população.")
Qs(S, "Os seringueiros, população tradicional do Acre, são ligados:",
   "à extração do látex da seringueira e à vida na floresta, em colocações dentro dos seringais", ["à pesca marítima no litoral", "à mineração de ouro em garimpos", "à pecuária extensiva exclusivamente", "à indústria têxtil"],
   ["Seringueiros vivem da extração do látex da seringueira e da floresta, em colocações nos seringais; muitos hoje vivem em reservas extrativistas."], "Seringueiros: látex e floresta (reservas extrativistas).", "A atividade dos seringueiros.")
Qs(S, "As Reservas Extrativistas (Resex), como a Chico Mendes, são áreas destinadas:",
   "ao uso sustentável dos recursos naturais por populações extrativistas tradicionais", ["à proteção integral, sem presença humana", "à mineração industrial", "à pecuária em larga escala", "à construção de condomínios"],
   ["As Resex são unidades de conservação de uso sustentável, nas quais populações extrativistas tradicionais exploram os recursos de modo sustentável."], "Resex: uso sustentável por populações extrativistas.", "A finalidade das reservas extrativistas.")
Qs(E, "Entre os produtos do extrativismo vegetal de grande importância histórica e econômica para o Acre estão:",
   "a borracha (látex) e a castanha-do-brasil", ["o carvão mineral e o petróleo", "o café e a laranja", "a soja e o trigo", "o sal e o algodão"],
   ["A borracha e a castanha-do-brasil são produtos extrativistas tradicionais do Acre."], "Extrativismo acreano: borracha e castanha.", "Os produtos do extrativismo.")
Qs(E, "A BR-317 e a rodovia que a prolonga no Peru fazem parte do corredor conhecido como Rodovia Interoceânica, cujo objetivo é:",
   "ligar o Brasil aos portos do Oceano Pacífico, ampliando a integração econômica do Acre com o Peru", ["ligar o Acre ao Oceano Atlântico pelo Nordeste", "substituir o transporte fluvial no rio Madeira", "ligar o Acre ao Chile apenas por ferrovia", "ligar o Acre à Argentina"],
   ["A Interoceânica liga o Brasil (pelo Acre) a portos peruanos do Pacífico, abrindo rota para exportações."], "Interoceânica: Acre → Peru → portos do Pacífico.", "O objetivo da Rodovia Interoceânica.")
Qs(E, "No Acre, as áreas de livre comércio (como a de Brasiléia/Epitaciolândia e a de Cruzeiro do Sul) têm como objetivo:",
   "estimular o desenvolvimento regional por meio de incentivos fiscais ao comércio", ["proibir qualquer atividade comercial", "isolar o estado do restante do País", "limitar a produção extrativista", "substituir a fronteira com o Peru"],
   ["As áreas de livre comércio oferecem incentivos fiscais para estimular o comércio e o desenvolvimento regional na fronteira."], "ALC: incentivos fiscais para o comércio regional.", "O objetivo das áreas de livre comércio.")
Qs(E, "A economia acreana contemporânea combina, entre outras atividades:",
   "extrativismo (castanha, borracha, madeira manejada), agropecuária, comércio e serviços, com forte peso do setor público", ["siderurgia pesada e indústria naval", "petróleo em águas profundas", "produção de soja em larga escala como principal base", "indústria automobilística"],
   ["Na economia do Acre se combinam extrativismo, agropecuária, comércio e serviços, com forte participação do setor público."], "Economia do Acre: extrativismo, agropecuária, comércio/serviços e setor público.", "A base da economia.")

# ======================= INFORMÁTICA
IW, ID, IE, IN, IS = "info_win", "info_word", "info_excel", "info_net", "info_seg"
Qs(IW, "No Windows, o atalho Ctrl + C é usado para:",
   "copiar o item selecionado para a área de transferência", ["recortar o item selecionado", "colar o conteúdo copiado", "desfazer a última ação", "imprimir o documento"],
   ["Ctrl + C copia; Ctrl + X recorta; Ctrl + V cola; Ctrl + Z desfaz."], "Ctrl+C copiar, Ctrl+X recortar, Ctrl+V colar, Ctrl+Z desfazer.", "O atalho de copiar.")
Qs(IW, "No Windows, para alternar entre os programas abertos, utiliza-se o atalho:",
   "Alt + Tab", ["Ctrl + Tab, sempre", "Alt + F4", "Windows + D", "Ctrl + Alt + Del apenas"],
   ["Alt + Tab alterna entre janelas abertas; Alt + F4 fecha a janela ativa; Windows + D mostra a área de trabalho."], "Alt+Tab alterna janelas; Alt+F4 fecha.", "O atalho para alternar programas.")
Qs(IW, "No Windows, o atalho Windows + L:",
   "bloqueia o computador", ["abre o Explorador de Arquivos", "abre a caixa Executar", "minimiza todas as janelas", "abre as configurações"],
   ["Windows + L bloqueia a sessão; Windows + E abre o Explorador de Arquivos; Windows + R abre o Executar; Windows + D mostra a área de trabalho; Windows + I abre as Configurações."], "Win+L bloqueia; Win+E Explorador; Win+R Executar; Win+D área de trabalho.", "O atalho do Windows + L.")
Qs(IW, "No Explorador de Arquivos do Windows, ao pressionar a tecla Delete sobre um arquivo (sem Shift), ele é:",
   "enviado para a Lixeira, de onde pode ser restaurado", ["excluído permanentemente, sem possibilidade de recuperação", "copiado para o pen drive", "movido para a área de trabalho", "compactado"],
   ["Delete envia o arquivo para a Lixeira; Shift + Delete exclui sem passar pela Lixeira (permanentemente)."], "Delete → Lixeira; Shift+Delete → exclusão direta.", "O destino do arquivo excluído.")
Qs(IW, "No Windows, a tecla de função F2, em um arquivo selecionado no Explorador de Arquivos, serve para:",
   "renomear o arquivo", ["abrir a ajuda", "atualizar a janela", "excluir o arquivo", "pesquisar"],
   ["F2 renomeia o item selecionado; F1 abre a ajuda; F5 atualiza; F3 pesquisa."], "F2 renomeia.", "A função da tecla F2.")
Qs(ID, "No Word em português, o atalho Ctrl + I aplica ao texto selecionado:",
   "itálico", ["negrito", "sublinhado", "centralização", "justificação"],
   ["Em português: Ctrl + I = itálico; Ctrl + N = negrito; Ctrl + S = sublinhado; Ctrl + E = centralizar."], "No Word em português: Ctrl+I itálico, Ctrl+N negrito.", "O atalho de itálico.")
Qs(ID, "Em um editor de textos, o recurso de 'Localizar e substituir' serve para:",
   "encontrar uma palavra ou expressão no documento e trocá-la por outra", ["alterar apenas a fonte do documento", "excluir todas as páginas", "inserir uma tabela", "salvar o arquivo em PDF"],
   ["Localizar e substituir encontra um texto e o troca por outro em todo o documento ou nas ocorrências escolhidas."], "Localizar e substituir: troca textos.", "A função do recurso.")
Qs(ID, "No Word, o atalho Ctrl + Z:",
   "desfaz a última ação realizada", ["refaz a última ação desfeita", "salva o documento", "seleciona todo o texto", "fecha o programa"],
   ["Ctrl + Z desfaz; Ctrl + Y refaz; Ctrl + A seleciona tudo; Ctrl + S salva."], "Ctrl+Z desfaz; Ctrl+Y refaz.", "O atalho de desfazer.")
Qs(ID, "No Word, o atalho Ctrl + A tem a função de:",
   "selecionar todo o conteúdo do documento", ["abrir um novo documento", "alinhar à esquerda", "adicionar uma página", "abrir o arquivo"],
   ["Ctrl + A seleciona tudo."], "Ctrl+A: selecionar tudo.", "O atalho de selecionar tudo.")
Qs(IE, "No Excel, uma fórmula sempre começa com o sinal:",
   "de igual (=)", ["de mais (+) obrigatoriamente", "de arroba (@) obrigatoriamente", "de interrogação (?)", "de cerquilha (#)"],
   ["No Excel, as fórmulas iniciam com o sinal de igual (=)."], "Toda fórmula no Excel começa com =.", "O início da fórmula.")
Qs(IE, "No Excel, a função =SOMA(A1:A5) calcula:",
   "a soma dos valores das células de A1 até A5", ["a média dos valores de A1 e A5", "o maior valor entre A1 e A5", "a contagem de células vazias", "o produto dos valores"],
   ["O operador ':' indica um intervalo; SOMA soma todos os valores do intervalo A1:A5."], "SOMA(A1:A5): soma do intervalo.", "A função SOMA.")
Qs(IE, "No Excel, a função =MÉDIA(B1:B4), com B1=2, B2=4, B3=6 e B4=8, retorna:",
   "5", ["4", "6", "20", "8"],
   ["Soma: 2 + 4 + 6 + 8 = 20.", "Média = 20 ÷ 4 = 5."], "MÉDIA = soma ÷ quantidade.", "O resultado da média.")
Qs(IE, "No Excel, a referência $A$1:",
   "é absoluta: não muda quando a fórmula é copiada para outras células", ["é relativa e muda sempre", "é mista, fixando só a linha", "é mista, fixando só a coluna", "refere-se a outra planilha"],
   ["O símbolo $ fixa a coluna e/ou a linha. $A$1 fixa as duas (referência absoluta)."], "$A$1: absoluta; A1: relativa; $A1 e A$1: mistas.", "O tipo de referência.")
Qs(IE, "No Excel, a função =SE(A1>=7;\"Aprovado\";\"Reprovado\"), com A1 = 6, retorna:",
   "Reprovado", ["Aprovado", "7", "6", "Erro #VALOR!"],
   ["A condição A1>=7 é falsa (6 < 7).", "SE retorna o terceiro argumento quando a condição é falsa: Reprovado."], "SE(condição; se verdadeiro; se falso).", "O resultado da função SE.")
Qs(IE, "No Excel, a função =MÁXIMO(C1:C5) retorna:",
   "o maior valor do intervalo", ["o menor valor", "a soma", "a média", "a contagem de células"],
   ["MÁXIMO devolve o maior valor; MÍNIMO, o menor."], "MÁXIMO: maior valor; MÍNIMO: menor.", "A função MÁXIMO.")
Qs(IN, "O protocolo HTTPS, usado na navegação segura, diferencia-se do HTTP porque:",
   "transmite os dados de forma criptografada (com TLS/SSL)", ["transmite os dados sempre sem criptografia", "só funciona em redes sem fio", "é usado apenas para e-mail", "dispensa o uso de navegador"],
   ["HTTPS é o HTTP sobre TLS/SSL, que cifra a comunicação entre navegador e servidor."], "HTTPS = HTTP + criptografia (TLS/SSL).", "A diferença entre HTTP e HTTPS.")
Qs(IN, "O protocolo usado para o ENVIO de mensagens de correio eletrônico é o:",
   "SMTP", ["POP3", "IMAP", "FTP", "DNS"],
   ["SMTP envia e-mails; POP3 e IMAP recebem/acessam mensagens no servidor."], "SMTP envia; POP3 e IMAP recebem.", "O protocolo de envio.")
Qs(IN, "No e-mail, o campo 'Cco' (cópia oculta) serve para:",
   "enviar a mensagem a destinatários sem que os demais vejam seus endereços", ["anexar arquivos grandes", "marcar a mensagem como importante", "criptografar o texto", "agendar o envio"],
   ["Os destinatários em Cco recebem a mensagem, mas os outros destinatários não veem seus endereços."], "Cco: destinatários ocultos.", "A função do Cco.")
Qs(IN, "O serviço que traduz nomes de domínio (como www.exemplo.com.br) em endereços IP é o:",
   "DNS", ["DHCP", "FTP", "SMTP", "HTTP"],
   ["O DNS (Domain Name System) resolve nomes de domínio para endereços IP; o DHCP distribui endereços IP automaticamente."], "DNS: nome → IP; DHCP: atribui IP.", "O serviço de resolução de nomes.")
Qs(IN, "Um navegador, quando configurado para a navegação anônima (ou privada), em geral:",
   "não guarda no aparelho o histórico de navegação e os cookies da sessão, mas não torna o usuário invisível para sites e provedores", ["torna o usuário totalmente anônimo na internet", "impede qualquer rastreamento pelo provedor", "bloqueia todos os vírus", "apaga os arquivos baixados"],
   ["A navegação anônima não salva histórico e cookies localmente ao final da sessão, mas sites, provedor e empregador ainda podem identificar o acesso."], "Navegação anônima: não guarda histórico local; não é invisibilidade.", "O que faz a navegação anônima.")
Qs(IS, "Phishing é uma técnica em que o golpista:",
   "se passa por instituição confiável, por e-mail ou mensagem, para induzir a vítima a fornecer dados ou clicar em links maliciosos", ["criptografa os arquivos e exige resgate", "bloqueia o sistema por excesso de acessos", "copia a si mesmo pela rede sem ação do usuário", "monitora o teclado sem ser percebido, apenas"],
   ["Phishing é engenharia social por mensagens falsas; o sequestro de dados com resgate é ransomware."], "Phishing: isca por mensagem falsa.", "O conceito de phishing.")
Qs(IS, "O malware que criptografa os arquivos da vítima e exige pagamento (resgate) para devolver o acesso é o:",
   "ransomware", ["spyware", "adware", "keylogger", "rootkit"],
   ["Ransomware sequestra os dados por criptografia e cobra resgate."], "Ransomware: sequestra e cobra resgate.", "O tipo de malware.")
Qs(IS, "Um worm (verme) é um malware que:",
   "se propaga automaticamente pelas redes, sem depender de um arquivo hospedeiro", ["só infecta arquivos executáveis quando o usuário os abre, dependendo sempre de hospedeiro", "apenas exibe propagandas", "só registra as teclas digitadas", "é um tipo de firewall"],
   ["O worm se replica sozinho pela rede; o vírus depende de um arquivo hospedeiro e da execução pelo usuário."], "Worm: autorreplicação por rede; vírus: precisa de hospedeiro.", "A característica do worm.")
Qs(IS, "O firewall, em segurança da informação, é:",
   "um mecanismo que filtra o tráfego de rede, permitindo ou bloqueando conexões conforme regras", ["um programa que apenas apaga vírus de arquivos", "um tipo de backup", "um protocolo de e-mail", "uma senha forte"],
   ["O firewall controla entradas e saídas de rede conforme regras definidas; não é antivírus."], "Firewall: filtra tráfego por regras.", "A função do firewall.")
Qs(IS, "Um backup (cópia de segurança) é eficaz quando:",
   "é feito regularmente e mantido em local separado do original, de preferência com cópia fora do local principal", ["fica no mesmo disco do original, sem outra cópia", "é feito uma única vez, e nunca testado", "dispensa cópia em outra mídia", "é feito só quando o sistema falha"],
   ["Para proteger contra falhas, ataques e desastres, o backup deve ser regular, testado e guardado separado do original."], "Backup: regular, testado e separado do original.", "A boa prática de backup.")
Qs(IS, "A autenticação em dois fatores (2FA) aumenta a segurança porque exige:",
   "dois elementos de verificação distintos, como algo que o usuário sabe (senha) e algo que ele possui (código no celular)", ["apenas uma senha mais longa", "duas senhas iguais", "somente o nome de usuário", "que o usuário compartilhe a senha com um colega"],
   ["O 2FA combina fatores diferentes (conhecimento, posse, característica), reduzindo o risco de acesso indevido por senha vazada."], "2FA: senha + segundo fator (posse/biometria).", "O conceito de autenticação em dois fatores.")

# ======================= LÍNGUA PORTUGUESA
PC, PR, PP, PS = "port_conc", "port_reg", "port_pont", "port_sem"
Qs(PC, "Assinale a alternativa em que a concordância verbal está de acordo com a norma-padrão:",
   "Faz dois anos que o inquérito foi instaurado.", ["Fazem dois anos que o inquérito foi instaurado.", "Houveram muitas denúncias no período.", "Existe vários processos em andamento.", "Devem haver provas suficientes."],
   ["O verbo 'fazer', indicando tempo decorrido, é impessoal e fica na 3ª pessoa do singular: Faz dois anos.", "'Haver' no sentido de existir é impessoal: Houve muitas denúncias. 'Existir' concorda com o sujeito: Existem vários processos."], "Fazer (tempo) e haver (existir) são impessoais.", "A concordância correta.")
Qs(PC, "Em \"Houve muitas denúncias no período\", o verbo haver está no singular porque:",
   "no sentido de existir ou ocorrer, é impessoal e fica sempre na 3ª pessoa do singular", ["concorda com o sujeito 'denúncias'", "é verbo auxiliar", "tem sujeito oculto", "é verbo transitivo indireto"],
   ["'Haver' com sentido de existir, ocorrer ou tempo decorrido é impessoal: não tem sujeito e fica no singular."], "Haver impessoal: singular (Houve denúncias; Havia testemunhas).", "O porquê do singular.")
Qs(PC, "Assinale a concordância correta:",
   "Fazem parte do grupo os investigadores e os escrivães.", ["Faz parte do grupo os investigadores e os escrivães.", "Fazem dois anos que ele chegou.", "Houveram problemas na operação.", "Existem uma dúvida sobre o caso."],
   ["'Fazer parte' tem sujeito (os investigadores e os escrivães), então o verbo concorda com ele: Fazem parte.", "Fazer (tempo) é impessoal; haver (existir) é impessoal; existir concorda: Existe uma dúvida."], "Fazer parte tem sujeito; fazer tempo e haver são impessoais.", "A alternativa correta.")
Qs(PC, "Em \"A maioria dos agentes participou da operação\", a concordância do verbo no singular:",
   "é correta, pois o núcleo do sujeito é o substantivo coletivo 'maioria'", ["é incorreta, pois deve ir ao plural", "é incorreta, pois 'agentes' exige o plural", "só seria correta com artigo definido", "só seria correta se a frase fosse negativa"],
   ["Com 'a maioria de + plural', a norma aceita singular (concorda com 'maioria') ou plural (concordância ideológica). O singular é plenamente correto."], "A maioria dos agentes participou/participaram: ambos aceitos.", "A concordância com coletivo.")
Qs(PC, "Em \"Seguem anexos os documentos solicitados\", o adjetivo 'anexos' está:",
   "no plural, concordando com 'documentos'", ["no singular, por ser invariável", "no feminino, por concordar com 'seguem'", "no singular, por concordar com 'seguem'", "invariável sempre"],
   ["'Anexo' é adjetivo e concorda em gênero e número com o substantivo a que se refere: os documentos anexos."], "Anexo, incluso, mesmo e próprio concordam com o substantivo.", "A concordância nominal.")
Qs(PC, "Assinale a alternativa correta quanto à concordância nominal:",
   "É proibida a entrada de estranhos.", ["É proibido a entrada de estranhos.", "Obrigado, disse a policial.", "Seguem anexo as fotos.", "Era meio-dia e meia: os policiais estavam meio nervosa."],
   ["'É proibida a entrada': com artigo definido (a entrada), o adjetivo concorda com o substantivo; sem artigo (É proibido entrada) fica no masculino singular.", "'Obrigada, disse a policial' (feminino). 'Seguem anexas as fotos'."], "É proibido entrada / É proibida a entrada.", "A concordância nominal correta.")
Qs(PR, "Assinale a alternativa em que o emprego do acento indicativo de crase está correto:",
   "Entreguei o relatório à delegada.", ["Entreguei o relatório à ele.", "Fui à pé até a delegacia.", "Refiro-me à qualquer suspeito.", "Cheguei à uma hora da tarde."],
   ["Crase = preposição 'a' + artigo 'a'. Antes de palavra feminina determinada ('a delegada'), há crase.", "Não há crase diante de pronome masculino (ele), de 'pé', de 'qualquer' ou de 'uma' (artigo indefinido)."], "Crase: a + a (palavra feminina com artigo).", "O emprego correto da crase.")
Qs(PR, "No trecho \"Aspiro ____ cargo de investigador\", a lacuna é preenchida corretamente com:",
   "ao", ["o", "a", "ao, mas aspirar é transitivo direto", "no"],
   ["No sentido de almejar, 'aspirar' é transitivo indireto e exige a preposição 'a': Aspiro ao cargo.", "No sentido de respirar/inalar, é transitivo direto: Aspirou o ar."], "Aspirar (almejar) rege 'a'.", "A regência de aspirar.")
Qs(PR, "O verbo 'assistir', no sentido de ver, presenciar, é:",
   "transitivo indireto, exigindo a preposição 'a' (Assisti ao julgamento)", ["transitivo direto (Assisti o julgamento)", "intransitivo", "de ligação", "sempre pronominal"],
   ["'Assistir' no sentido de ver/presenciar rege 'a': Assisti ao julgamento.", "No sentido de ajudar, prestar assistência, é transitivo direto: O médico assistiu o paciente."], "Assistir (ver): a; assistir (ajudar): direto.", "A regência de assistir.")
Qs(PR, "Assinale a alternativa em que a regência verbal está de acordo com a norma-padrão:",
   "O delegado chamou o investigador para a reunião; o investigador obedeceu às ordens.", ["Preferiu mais o inquérito do que o processo.", "O investigador obedeceu as ordens.", "Informei ao delegado de que o prazo vencera.", "Prefiro cinema do que teatro."],
   ["Obedecer rege 'a': obedeceu às ordens. Preferir rege 'a': prefiro o inquérito ao processo.", "Visar (almejar) rege 'a': visaram ao cargo. Informar: informei o delegado de que... / informei ao delegado que..."], "Obedecer e preferir regem 'a'; visar (almejar) rege 'a'.", "A regência correta.")
Qs(PP, "Em \"Os agentes, que chegaram cedo, iniciaram a diligência\", a oração entre vírgulas é:",
   "explicativa, pois se refere a todos os agentes", ["restritiva, pois limita um subconjunto dos agentes", "substantiva subjetiva", "adverbial temporal", "coordenada assindética"],
   ["Entre vírgulas, a oração adjetiva é explicativa: atribui a característica a todos os agentes.", "Sem vírgulas (Os agentes que chegaram cedo...), seria restritiva e limitaria um subconjunto."], "Adjetiva entre vírgulas: explicativa; sem vírgulas: restritiva.", "A função da oração adjetiva.")
Qs(PP, "Assinale a alternativa em que o emprego da vírgula está correto:",
   "Na manhã de ontem, o delegado instaurou o inquérito.", ["O delegado, instaurou o inquérito.", "O delegado instaurou, o inquérito.", "O delegado instaurou o inquérito, ontem de manhã, por isso.", "Na manhã de ontem o delegado, instaurou o inquérito."],
   ["O adjunto adverbial deslocado ('Na manhã de ontem') é separado por vírgula.", "Não se separa o sujeito do verbo nem o verbo do complemento por vírgula."], "Vírgula: isola adjunto adverbial deslocado; não separa sujeito de verbo.", "O emprego correto da vírgula.")
Qs(PP, "Em \"Eis o resultado: o suspeito confessou\", os dois-pontos introduzem:",
   "um esclarecimento ou explicação do que foi anunciado", ["uma enumeração obrigatória", "uma vocação", "uma pergunta direta", "um aposto distributivo"],
   ["Os dois-pontos anunciam esclarecimento, enumeração ou citação; aqui introduzem a explicação do 'resultado'."], "Dois-pontos: esclarecimento, enumeração, citação.", "A função dos dois-pontos.")
Qs(PS, "Assinale a alternativa que contém apenas paroxítonas terminadas em ditongo crescente, todas acentuadas:",
   "polícia, história, notícia", ["café, sofá, jacaré", "cadáver, útil, fácil", "saída, país, baú", "órgão, órfão, bênção"],
   ["Polícia, história e notícia são paroxítonas terminadas em ditongo crescente (-ia, -ia, -ia), por isso acentuadas.", "Café, sofá e jacaré são oxítonas terminadas em a/e; saída, país, baú têm hiato."], "Paroxítonas terminadas em ditongo crescente levam acento.", "A regra de acentuação.")
Qs(PS, "Assinale a alternativa em que o uso de 'mal' ou 'mau' está correto:",
   "O mau policial foi afastado; ele agiu mal na operação.", ["O mal policial foi afastado; ele agiu mau na operação.", "O mau policial foi afastado; ele agiu mau.", "O mal policial foi afastado; ele agiu mal.", "Nenhuma está correta."],
   ["'Mau' é adjetivo (oposto de bom): mau policial. 'Mal' é advérbio (oposto de bem): agiu mal."], "Mau = adjetivo (oposto de bom); mal = advérbio (oposto de bem).", "O uso de mal e mau.")
Qs(PS, "Assinale a alternativa em que a palavra está grafada corretamente:",
   "exceção", ["excessão", "execeção", "esceção", "exceçao"],
   ["'Exceção' escreve-se com 'xc' e 'ç' (de exceto)."], "exceção (xc).", "A grafia correta.")
Qs(PS, "Os termos 'a fim' e 'afim' são empregados corretamente em:",
   "Interrogou o suspeito a fim de esclarecer os fatos; tinham interesses afins.", ["Interrogou o suspeito afim de esclarecer os fatos; tinham interesses a fins.", "Interrogou o suspeito a fim de esclarecer os fatos; tinham interesses a fins.", "Interrogou o suspeito afim de esclarecer; tinham interesses afins.", "Nenhuma está correta."],
   ["'A fim de' indica finalidade; 'afim' é adjetivo (semelhante, com afinidade): interesses afins."], "a fim de = finalidade; afim = semelhante.", "A diferença entre a fim e afim.")
Qs(PS, "Em \"A testemunha, apesar de nervosa, prestou um depoimento claro\", a expressão 'apesar de' estabelece relação de:",
   "concessão", ["causa", "condição", "conclusão", "finalidade"],
   ["'Apesar de' introduz uma ideia que se opõe sem impedir o resultado (concessão), como 'embora' e 'ainda que'."], "Apesar de, embora, ainda que: concessão.", "A relação de sentido.")
salvar()
