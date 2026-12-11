#!/usr/bin/env python3
"""Amplia as resoluções das 10 questões de TI/legislação digital (Marco Civil, LGPD, crimes cibernéticos)."""
import json, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
html = qlib.HTML.read_text(encoding="utf-8")
a = html.index("const DATA = ") + len("const DATA = ")
data, end = json.JSONDecoder().raw_decode(html[a:])
Q = data["questions"]
def ex(t): return "<div class='exemplo'><b>No dia a dia:</b> " + t + "</div>"
def put(i, pede, steps, erradas, exp, dica):
    q = Q[i]; q["ps"] = [pede, steps, erradas]; q["exp"] = exp; q["dica"] = dica

put(261, "Qual lei criou o crime de invadir o computador ou o celular de outra pessoa.",
 ["<b>O que a questão descreve:</b> alguém entra, sem permissão, no computador de outra pessoa, <b>furando a proteção</b> (senha, antivírus, bloqueio), para pegar dados privados.",
  "<b>Como o Direito chama isso:</b> <b>invasão de dispositivo informático</b>. Está no <b>art. 154-A do Código Penal</b>.",
  "<b>De onde veio:</b> a <b>Lei 12.737/2012</b>, apelidada de <b>Lei Carolina Dieckmann</b>. A atriz teve fotos íntimas copiadas do computador e divulgadas, e o caso levou o Congresso a criar o crime.",
  "<b>O que precisa existir para o crime:</b> (1) o aparelho é <b>de outra pessoa</b>, esteja ou não ligado à internet; (2) há <b>violação indevida de mecanismo de segurança</b>; (3) a intenção é obter, alterar ou destruir dados, ou instalar vulnerabilidade, <b>sem autorização</b>.",
  "<b>Pena:</b> reclusão de <b>1 a 4 anos</b> e multa (valores atuais, dados pela Lei 14.155/2021). Há aumento de pena se houver prejuízo econômico e se o crime atingir autoridades.",
  "<b>Detalhe de prova:</b> a lei vale mesmo que o aparelho <b>não esteja conectado à rede</b>. O que importa é a quebra da proteção.",
  "<b>Resposta: A.</b> Lei Carolina Dieckmann, que criou o crime de invasão de dispositivo informático."],
 "B: o Marco Civil (Lei 12.965/2014) trata de direitos e deveres na internet, mas não criou esse crime. C: a LGPD protege dados pessoais com sanções administrativas, e não criou crime de vazamento. D: a Lei de Acesso à Informação trata da transparência de dados públicos. E: a Lei Maria da Penha trata de violência doméstica e familiar.",
 "<b>Em uma frase:</b> invadir o dispositivo de outra pessoa, burlando a proteção, é crime desde a Lei 12.737/2012 (Carolina Dieckmann), art. 154-A do Código Penal." + ex("alguém descobre a senha do notebook da colega, entra sem autorização e copia os arquivos dela. Se não houvesse nenhuma proteção a ser vencida, o enquadramento seria discutido de outra forma; a lei exige a violação do mecanismo de segurança."),
 "Carolina Dieckmann = invasão de dispositivo (art. 154-A do CP): precisa quebrar uma proteção.")

put(262, "O que a neutralidade da rede exige de quem transporta os dados.",
 ["<b>A ideia em uma frase:</b> a internet deve tratar <b>todos os dados do mesmo jeito</b>, sem escolher quem passa na frente.",
  "<b>Comparação:</b> a internet é como uma estrada pública. A neutralidade proíbe criar uma pista rápida só para quem paga mais ou só para um aplicativo preferido.",
  "<b>Base legal:</b> o <b>art. 9º do Marco Civil</b> (Lei 12.965/2014) manda tratar de forma <b>isonômica</b> (igual) quaisquer pacotes de dados, <b>sem distinção</b> por conteúdo, origem, destino, serviço, terminal ou aplicação.",
  "<b>Quem se obriga:</b> o responsável pela transmissão, comutação ou roteamento, ou seja, em geral a empresa de telefonia ou de internet.",
  "<b>Proibido também:</b> bloquear, monitorar, filtrar ou analisar o <b>conteúdo</b> dos pacotes. Isso protege a privacidade.",
  "<b>Exceções (só duas):</b> <b>requisitos técnicos</b> indispensáveis à prestação adequada do serviço e <b>priorização de serviços de emergência</b>. Elas são regulamentadas.",
  "<b>Resposta: D.</b> Tratar de forma igual quaisquer pacotes, sem distinção de conteúdo, origem, destino ou serviço."],
 "A: cobrar preço diferente conforme o aplicativo usado é discriminar por serviço, o que a neutralidade veda. B: a operadora não decide sozinha o que é inadequado; isso é papel da lei e da Justiça. C: priorizar quem paga mais por um serviço específico fere a isonomia entre os pacotes. E: guardar o conteúdo das comunicações por tempo indeterminado violaria a privacidade; a lei exige sigilo.",
 "<b>Em uma frase:</b> neutralidade da rede é tratar todos os pacotes de dados de forma igual (art. 9º do Marco Civil)." + ex("o plano de internet não pode deixar o vídeo de uma empresa rápido e o do concorrente lento só porque a operadora fez acordo com a primeira."),
 "Neutralidade (art. 9º) = todos os pacotes iguais; exceções: requisito técnico e emergência.")

put(286, "Qual autorização o site precisa para usar cookies de publicidade.",
 ["<b>O que são cookies:</b> pequenos arquivos que o site grava no seu navegador para lembrar de você. Alguns são necessários (manter você logado); outros servem para <b>rastrear e mostrar anúncios</b>.",
  "<b>Quando viram dado pessoal:</b> se o cookie identifica ou torna identificável uma pessoa, o que acontece no rastreamento publicitário, a <b>LGPD se aplica</b>.",
  "<b>A pergunta a fazer:</b> em que <b>base legal</b> (art. 7º) o site se apoia? Para cookie de rastreamento publicitário, a base usual é o <b>consentimento</b> (art. 7º, I).",
  "<b>Como o consentimento tem de ser:</b> <b>livre</b> (o usuário pode recusar), <b>informado</b> (sabe para que serve) e <b>inequívoco</b> (ação clara). Cabe ao site <b>provar</b> que o obteve (art. 8º).",
  "<b>Revogação:</b> o usuário pode <b>retirar o consentimento a qualquer momento</b>, de forma facilitada.",
  "<b>Cookies essenciais</b> (login, carrinho de compras, segurança) podem ser tratados sem consentimento específico, pois são necessários ao serviço pedido.",
  "<b>Resposta: D.</b> Consentimento livre, informado e inequívoco, que pode ser revogado."],
 "A: simplesmente navegar, sem escolher nada, não prova manifestação clara de vontade. B: cookies que identificam o usuário são dados pessoais. C: a concordância de outra empresa não substitui a do titular dos dados. E: quem decide sobre o tratamento dos dados do usuário é ele, o titular, e não o provedor de internet.",
 "<b>Em uma frase:</b> cookie de publicidade exige consentimento livre, informado, inequívoco e revogável (LGPD, arts. 7º, I e 8º)." + ex("o banner com os botões 'Aceitar todos' e 'Recusar' vale. O aviso 'ao continuar navegando você concorda' sozinho não prova um consentimento válido."),
 "Cookie não essencial = consentimento (livre, informado, inequívoco e revogável).")

put(2674, "O prazo que o provedor de conexão guarda os registros de conexão.",
 ["<b>Duas figuras diferentes:</b> o <b>provedor de conexão</b> é a empresa que dá a você o acesso à internet (a operadora). O <b>provedor de aplicações</b> é o site ou aplicativo que você usa (rede social, e-mail, loja).",
  "<b>O que é o registro de conexão:</b> o conjunto de informações sobre <b>data e hora de início e término</b> da conexão e o <b>endereço IP</b> usado. Não inclui o que você acessou.",
  "<b>Regra do provedor de conexão (art. 13):</b> guardar esses registros, <b>sob sigilo, em ambiente controlado e seguro</b>, por <b>1 ano</b>.",
  "<b>Regra do provedor de aplicações (art. 15):</b> o site ou aplicativo, quando é empresa que atua de forma organizada, profissional e com fins econômicos, guarda os <b>registros de acesso à aplicação</b> por <b>6 meses</b>.",
  "<b>Limite importante (art. 14):</b> o provedor de conexão <b>não pode guardar</b> os registros de acesso a aplicações, ou seja, a operadora não pode anotar quais sites você visitou.",
  "<b>Se a polícia precisar de mais tempo:</b> autoridade policial, administrativa ou o Ministério Público podem pedir <b>cautelarmente</b> que a guarda dure mais. Nesse caso, o requerente tem <b>60 dias</b> para pedir ordem judicial de acesso.",
  "<b>Resposta: C.</b> 1 ano."],
 "A: 6 meses é o prazo do provedor de <b>aplicações</b>, não o do provedor de conexão. B: a lei não prevê um prazo de 30 dias para essa guarda. D: 5 anos não aparece no Marco Civil para esses registros. E: a guarda não é indeterminada; a lei fixa prazo, e prazo maior depende de requerimento e ordem judicial.",
 "<b>Em uma frase:</b> conexão guarda 1 ano; aplicações guardam 6 meses." + ex("a operadora que dá internet em casa guarda por 1 ano a data, a hora e o IP de cada conexão sua. O aplicativo de mensagens guarda por 6 meses os registros de acesso a ele. A operadora, porém, não pode anotar quais sites você abriu."),
 "Conexão = 1 ano (art. 13). Aplicações = 6 meses (art. 15). Conexão não guarda acesso a aplicações (art. 14).")

put(2675, "O que o Marco Civil diz sobre os registros de acesso a aplicações de internet.",
 ["<b>Primeiro, o que é:</b> o registro de acesso a aplicações é o conjunto de informações sobre <b>data e hora</b> em que alguém usou um site ou aplicativo, com o <b>IP</b>. É o rastro digital mínimo de quem acessou.",
  "<b>Quem guarda (art. 15):</b> o provedor de aplicações que seja <b>pessoa jurídica</b>, exerça a atividade de forma <b>organizada, profissional e com fins econômicos</b>. A guarda é <b>por 6 meses</b>, em ambiente controlado e seguro, sob sigilo.",
  "<b>Quem não é obrigado:</b> quem não se encaixa nesse perfil, como um blog pessoal sem fins econômicos, não tem essa obrigação por regra, embora possa ser <b>ordenado</b> a guardar.",
  "<b>Como a polícia ou a parte interessada obtém:</b> pede ao <b>juiz</b>, que ordena o fornecimento dos registros para formar <b>prova</b> em processo cível ou penal (<b>art. 22</b>).",
  "<b>Regra de ouro do sigilo:</b> o <b>conteúdo</b> de comunicações privadas só é entregue por <b>ordem judicial</b>. Os dados cadastrais (nome, filiação, endereço) seguem regra própria e podem ser requisitados por autoridades com competência legal.",
  "<b>Resposta: A.</b> O provedor de aplicações, pessoa jurídica com atividade organizada, profissional e econômica, mantém por 6 meses."],
 "B: o provedor de conexão guarda registros de <b>conexão</b> por 1 ano e é proibido de guardar registros de acesso a aplicações. C: podem, sim, ser fornecidos à Justiça, por ordem judicial. D: a regra geral exige ordem judicial; só os dados cadastrais têm regime próprio. E: a lei manda guardar; apagar no mesmo dia descumpriria a obrigação.",
 "<b>Em uma frase:</b> a empresa dona do aplicativo guarda os registros de acesso por 6 meses, e a entrega depende de ordem judicial (arts. 15 e 22)." + ex("uma ofensa foi publicada numa rede social. A vítima pede ao juiz que mande a empresa informar o IP e a hora do acesso, para provar quem escreveu."),
 "Aplicações: 6 meses, empresa organizada com fins econômicos; fornecimento por ordem judicial.")

put(2676, "Qual crime é acessar sem permissão o computador de outra pessoa para copiar arquivos.",
 ["<b>Leia o fato:</b> uma pessoa instala um programa, entra no computador de terceiro, que está <b>protegido por senha</b>, e copia fotos <b>sem autorização</b>.",
  "<b>Pergunta-chave:</b> qual é o <b>bem protegido</b>? Aqui é a <b>segurança e a privacidade dos dados</b> guardados no aparelho. O crime que protege isso é o de <b>invasão de dispositivo informático</b>.",
  "<b>Base legal:</b> <b>art. 154-A do Código Penal</b>, criado pela Lei 12.737/2012 (Carolina Dieckmann): invadir dispositivo informático alheio, conectado ou não à rede, <b>mediante violação indevida de mecanismo de segurança</b>, para obter, adulterar ou destruir dados sem autorização.",
  "<b>A senha é o mecanismo de segurança:</b> o programa instalado serve justamente para driblá-la. Está preenchido o elemento do tipo penal.",
  "<b>Pena:</b> reclusão de <b>1 a 4 anos</b> e multa. Se a invasão causar prejuízo econômico, a pena aumenta. Se houver obtenção de conteúdo de comunicações privadas, segredos comerciais ou industriais, ou controle remoto não autorizado, a pena é maior.",
  "<b>Ação penal:</b> em regra, depende de <b>representação</b> da vítima, salvo se o crime for contra a administração pública.",
  "<b>Resposta: B.</b> Invasão de dispositivo informático (art. 154-A do CP)."],
 "A: o estelionato exige fraude que induz a vítima a entregar vantagem; aqui não há enganação da vítima. C: dano é destruir, inutilizar ou deteriorar coisa alheia; aqui o centro é o acesso indevido. D: injúria ofende a dignidade ou o decoro de alguém. E: violação de domicílio protege a casa, e não o dispositivo informático.",
 "<b>Em uma frase:</b> burlar a senha de outra pessoa para ver ou copiar dados é invasão de dispositivo informático (art. 154-A do CP)." + ex("entrar no celular de alguém sem permissão, descobrindo o código de desbloqueio, e copiar as fotos. Quem só acha o celular desbloqueado sobre a mesa e olha não violou nenhuma proteção; o enquadramento seria outro."),
 "Violou a senha ou a proteção para acessar ou copiar dados = invasão (art. 154-A CP).")

put(2677, "Como a lei trata o golpe aplicado por meios eletrônicos.",
 ["<b>O cenário:</b> um golpista usa e-mail falso, mensagem, rede social ou telefone para fazer a vítima <b>entregar sozinha</b> senhas, códigos ou dinheiro. É o que se chama de <b>golpe digital</b> ou <b>phishing</b>.",
  "<b>Que crime é:</b> <b>estelionato</b> (art. 171 do Código Penal), que é obter vantagem ilícita enganando alguém. O Código tem uma versão mais grave para o meio eletrônico.",
  "<b>A versão grave (art. 171, § 2º-A):</b> <b>fraude eletrônica</b>, quando a fraude usa informações fornecidas pela vítima ou por terceiro induzido a erro por <b>redes sociais, telefone, e-mail fraudulento</b> ou meio parecido.",
  "<b>Pena:</b> reclusão de <b>4 a 8 anos</b> e multa. É bem mais alta que a do estelionato simples (1 a 5 anos), pois o golpe digital alcança muita gente.",
  "<b>Aumento extra (§ 2º-B):</b> a pena sobe de um terço a dois terços se o crime é praticado com servidor de informática fora do território nacional.",
  "<b>De onde vem:</b> a <b>Lei 14.155/2021</b>, que endureceu os crimes cometidos por meios eletrônicos.",
  "<b>Resposta: D.</b> Estelionato qualificado (fraude eletrônica), reclusão de 4 a 8 anos e multa."],
 "A: a pena não é só multa; é de reclusão e alta. B: não é apenas ilícito civil, é crime. C: não se trata de contravenção penal. E: não é crime de dano; é estelionato, que em regra exige representação da vítima, com exceções.",
 "<b>Em uma frase:</b> golpe por e-mail, rede social ou telefone é fraude eletrônica, com reclusão de 4 a 8 anos (art. 171, § 2º-A, CP)." + ex("o golpista se passa pelo banco, manda um link falso e a vítima digita a senha e o código no site clonado. O dinheiro some da conta: fraude eletrônica."),
 "Golpe por e-mail, rede social ou telefone = fraude eletrônica (art. 171, § 2º-A): 4 a 8 anos.")

put(2678, "O que a LGPD chama de dado pessoal sensível.",
 ["<b>Comece pelo dado pessoal:</b> é toda informação ligada a uma <b>pessoa natural</b> identificada ou identificável (art. 5º, I). Nome, CPF, e-mail e telefone são exemplos.",
  "<b>O que o torna sensível:</b> é o dado pessoal que, se mal usado, pode levar a <b>discriminação</b> ou a danos mais graves. Por isso tem proteção reforçada.",
  "<b>Lista do art. 5º, II:</b> origem <b>racial ou étnica</b>; <b>convicção religiosa</b>; <b>opinião política</b>; <b>filiação a sindicato</b> ou a organização de caráter religioso, filosófico ou político; dado referente à <b>saúde</b> ou à <b>vida sexual</b>; dado <b>genético</b> ou <b>biométrico</b>, quando vinculado a uma pessoa natural.",
  "<b>Macete:</b> pense em quem pode ser tratado de forma injusta: <b>raça, fé, política, sindicato, saúde, sexo, DNA e digital</b>.",
  "<b>Regra mais rígida (art. 11):</b> o tratamento exige, em regra, <b>consentimento específico e destacado</b>, para finalidades determinadas, ou se encaixa em hipóteses legais sem consentimento, como cumprimento de obrigação legal ou tutela da saúde.",
  "<b>Dado anonimizado:</b> aquele que não permite identificar o titular. Em regra, <b>não é dado pessoal</b> (art. 12), a não ser que a anonimização possa ser revertida com esforço razoável.",
  "<b>Resposta: A.</b> Origem racial ou étnica, religião, opinião política, saúde, vida sexual, genético ou biométrico."],
 "B: nome e e-mail são dados pessoais comuns, não sensíveis. C: a LGPD protege dados de <b>pessoa natural</b>, e não de empresas. D: dado anonimizado não identifica o titular e, em regra, não é dado pessoal. E: CEP e profissão são dados pessoais comuns.",
 "<b>Em uma frase:</b> dado sensível é o dado pessoal ligado a raça, religião, política, sindicato, saúde, vida sexual, genética ou biometria (art. 5º, II)." + ex("a digital que o funcionário usa no ponto eletrônico é dado biométrico, portanto sensível. Já o nome dele no crachá é dado pessoal comum."),
 "Sensível = o que pode gerar discriminação: raça, religião, política, sindicato, saúde, sexo, genética, biometria.")

put(2680, "Quem é o encarregado (DPO) e como se diferencia das outras figuras da LGPD.",
 ["<b>Quem aparece numa operação com dados:</b> o <b>titular</b> (a pessoa dona dos dados), o <b>controlador</b>, o <b>operador</b> e o <b>encarregado</b>.",
  "<b>Titular (art. 5º, V):</b> a pessoa natural a quem os dados se referem. É você, quando preenche um cadastro.",
  "<b>Controlador (art. 5º, VI):</b> quem <b>decide</b> como e para que os dados serão tratados. Pode ser empresa ou órgão público.",
  "<b>Operador (art. 5º, VII):</b> quem <b>executa</b> o tratamento em nome do controlador, seguindo as instruções dele.",
  "<b>Encarregado (art. 5º, VIII e art. 41):</b> a pessoa indicada para ser o <b>canal de comunicação</b> entre o controlador, os titulares e a <b>ANPD</b>. Recebe reclamações, presta esclarecimentos e orienta a equipe.",
  "<b>Quem fiscaliza:</b> a <b>ANPD</b> (Autoridade Nacional de Proteção de Dados), e não o encarregado nem o juiz, que atua em caso de disputa.",
  "<b>Resposta: B.</b> O encarregado é o canal de comunicação entre controlador, titulares e ANPD."],
 "A: quem decide sobre o tratamento é o <b>controlador</b>. C: quem trata em nome do controlador é o <b>operador</b>. D: o titular é a pessoa a quem os dados se referem. E: a fiscalização administrativa é da ANPD; o juiz atua em disputas.",
 "<b>Em uma frase:</b> o controlador decide, o operador executa e o encarregado (DPO) é o canal de comunicação." + ex("uma loja virtual (controlador) usa uma empresa de nuvem (operador) para guardar o cadastro dos clientes e indica uma pessoa (encarregado) para responder a quem pede acesso aos seus dados e a conversar com a ANPD."),
 "Controlador decide; operador executa; encarregado é o canal de comunicação (titular e ANPD).")

put(2681, "O que o controlador deve fazer quando ocorre um incidente de segurança com dados pessoais.",
 ["<b>O que é incidente de segurança:</b> evento que compromete os dados, como vazamento, acesso indevido, perda ou ataque hacker, e que pode atingir pessoas.",
  "<b>Quando o dever aparece (art. 48):</b> se o incidente <b>puder acarretar risco ou dano relevante</b> aos titulares.",
  "<b>Quem deve avisar:</b> o <b>controlador</b>, ou seja, quem decide sobre os dados, e não o operador sozinho.",
  "<b>Para quem:</b> <b>dois destinatários</b>: a <b>ANPD</b> e o <b>titular</b> dos dados.",
  "<b>O que o aviso traz:</b> a descrição da <b>natureza dos dados</b> afetados, os titulares envolvidos, as medidas de segurança usadas, os <b>riscos</b> e as medidas adotadas para reverter ou reduzir o dano.",
  "<b>Prazo:</b> a lei diz <b>prazo razoável</b>. A ANPD regulamentou o tema e fixou, como regra, <b>3 dias úteis</b> para a comunicação (Resolução CD/ANPD nº 15/2024).",
  "<b>Resposta: E.</b> Comunicar a ANPD e o titular, em prazo razoável."],
 "A: a comunicação não depende de decisão judicial. B: a lei exige comunicar a ANPD e o titular, e não a imprensa. C: mesmo com os dados já copiados, o dever de informar e de agir continua. D: apagar os registros dificultaria a apuração e esconderia o fato, o oposto do que a lei pede.",
 "<b>Em uma frase:</b> houve incidente com risco relevante? O controlador avisa a ANPD e o titular em prazo razoável (art. 48)." + ex("uma clínica sofre um ataque e os exames dos pacientes vazam. Ela precisa avisar a ANPD e os pacientes, explicando o que vazou e o que está fazendo para reduzir o dano."),
 "Vazou com risco? Avise a ANPD e o titular (art. 48), sem esconder.")

qlib.HTML.write_text(html[:a] + json.dumps(data, ensure_ascii=False) + html[a + end:], encoding="utf-8")
print("ok")
