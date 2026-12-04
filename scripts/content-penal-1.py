#!/usr/bin/env python3
"""Direito Processual Penal (cargo Oficial Investigador): inquérito policial e prisão em flagrante.
Base conferida no texto compilado do CPP (Planalto: https://www.planalto.gov.br/ccivil_03/decreto-lei/Del3689Compilado.htm),
arts. 4º a 23 e 301 a 310. Questões autorais; não entram no banco global (disciplina jurídica).
python3 scripts/content-penal-1.py"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar, lei

IP, PR = "penal_ip", "penal_pris"

qlib.LEI = [lei("Decreto-Lei 3.689/1941 (CPP), texto compilado", "arts. 4º a 23", "https://www.planalto.gov.br/ccivil_03/decreto-lei/Del3689Compilado.htm")]
# ---------- Inquérito policial (CPP arts. 4º a 23) ----------
Q(IP, "Segundo o CPP, a polícia judiciária é exercida pelas autoridades policiais e tem por fim:",
  "a apuração das infrações penais e da sua autoria",
  [("julgar as infrações penais de menor potencial ofensivo", "Julgar é função do Judiciário, não da polícia judiciária."),
   ("promover a ação penal pública", "A ação penal pública é promovida pelo Ministério Público."),
   ("executar as penas aplicadas pelo juiz", "A execução penal é do Judiciário, com órgãos próprios."),
   ("patrulhar o território para prevenir crimes", "Isso é polícia ostensiva/preventiva; a judiciária atua depois, apurando o fato.")],
  ["Art. 4º do CPP: a polícia judiciária é exercida pelas autoridades policiais, nas suas circunscrições.", "Sua finalidade é apurar as infrações penais e a autoria."],
  "Polícia judiciária = depois do crime: apura infração e autoria.", "A finalidade da polícia judiciária.")

Q(IP, "Nos crimes de ação penal pública, o inquérito policial pode ser iniciado:",
  "de ofício, por requisição do juiz ou do Ministério Público, ou a requerimento do ofendido",
  [("somente por requisição do Ministério Público", "O art. 5º prevê mais de uma forma de início, inclusive de ofício."),
   ("somente por determinação do juiz", "O juiz pode requisitar, mas não é a única via."),
   ("somente depois de denúncia recebida", "O inquérito é anterior à denúncia; ele a embasa."),
   ("apenas com autorização do delegado-geral", "Não há essa exigência legal para o início.")],
  ["Art. 5º, I e II: de ofício (portaria ou auto de prisão em flagrante) ou mediante requisição da autoridade judiciária ou do MP, ou a requerimento do ofendido ou de quem o represente.", "Logo, há várias formas de iniciar."],
  "Ação pública: de ofício, requisição (juiz/MP) ou requerimento do ofendido.", "As formas de instauração do inquérito.")

Q(IP, "Qualquer pessoa do povo que souber da existência de infração penal de ação pública pode comunicá-la à autoridade policial. Essa comunicação se chama:",
  "delatio criminis simples",
  [("representação do ofendido", "Representação é condição de procedibilidade feita pelo ofendido ou representante, em crimes que a exigem."),
   ("requisição ministerial", "Requisição parte do juiz ou do MP, não de qualquer pessoa."),
   ("notitia criminis de cognição coercitiva", "Essa é a que decorre do flagrante, não da comunicação de qualquer pessoa."),
   ("queixa-crime", "Queixa é a peça inicial da ação penal privada.")],
  ["Art. 5º, § 3º: qualquer pessoa do povo pode provocar a autoridade, verbalmente ou por escrito, comunicando infração de ação pública.", "A doutrina chama de delatio criminis simples."],
  "Qualquer um comunica: delatio criminis simples.", "O nome da comunicação feita por qualquer pessoa.")

Q(IP, "O prazo para conclusão do inquérito policial, como regra do CPP, é de:",
  "10 dias se o indiciado estiver preso e 30 dias se estiver solto",
  [("30 dias se estiver preso e 10 dias se estiver solto", "Está invertido: preso tem prazo menor."),
   ("15 dias, prorrogáveis uma vez, para preso e solto", "Esse é o prazo do inquérito na Justiça Federal para preso, não a regra do CPP."),
   ("60 dias, qualquer que seja a situação", "Não há prazo único de 60 dias no CPP."),
   ("90 dias se estiver solto", "O CPP fixa 30 dias para o indiciado solto.")],
  ["Art. 10 do CPP: o inquérito terminará no prazo de 10 dias, se o indiciado tiver sido preso em flagrante ou preventivamente.", "Se estiver solto, o prazo é de 30 dias."],
  "Preso: 10 dias. Solto: 30 dias.", "O prazo do art. 10.")

Q(IP, "A autoridade policial, ao terminar o inquérito, pode determinar o seu arquivamento?",
  "Não: a autoridade policial não pode mandar arquivar autos de inquérito",
  [("Sim, se não houver indício de autoria", "Mesmo sem indício, a decisão sobre arquivamento não é da autoridade policial."),
   ("Sim, se o prazo de 30 dias terminar", "O fim do prazo não autoriza arquivar; o delegado relata e remete."),
   ("Sim, por despacho do delegado-geral", "Não há essa previsão: o art. 17 veda o arquivamento pela autoridade policial."),
   ("Sim, se o ofendido concordar", "A concordância do ofendido não transfere o poder de arquivar à polícia.")],
  ["Art. 17 do CPP: a autoridade policial não poderá mandar arquivar autos de inquérito.", "Ela conclui, faz o relatório e remete ao juízo; o arquivamento segue o rito do Judiciário/MP."],
  "Delegado não arquiva (art. 17).", "Quem pode arquivar o inquérito.")

Q(IP, "Ao tomar conhecimento da prática de infração penal, a autoridade policial deve, entre outras providências do art. 6º do CPP:",
  "dirigir-se ao local e providenciar para que não se alterem o estado e a conservação das coisas até a chegada dos peritos",
  [("aguardar o requerimento do Ministério Público para qualquer diligência", "A polícia atua de ofício nas providências do art. 6º."),
   ("liberar o local imediatamente para não prejudicar o trânsito", "O local deve ser preservado até a perícia."),
   ("ouvir apenas o indiciado, dispensando testemunhas", "Devem ser ouvidos o ofendido, o indiciado e as testemunhas."),
   ("destruir objetos apreendidos sem valor", "Os objetos que tiverem relação com o fato devem ser apreendidos e periciados, não destruídos.")],
  ["Art. 6º, I: dirigir-se ao local, providenciando para que não se alterem o estado e conservação das coisas, até a chegada dos peritos.", "As demais providências incluem apreender objetos, colher provas e ouvir ofendido, indiciado e testemunhas."],
  "Primeiro passo: preservar o local.", "A primeira providência do art. 6º.")

Q(IP, "Sobre as peças do inquérito policial, o CPP determina que elas devem ser:",
  "reduzidas a escrito ou datilografadas e, neste caso, rubricadas pela autoridade",
  [("apenas verbais, sem registro", "O inquérito é escrito (art. 9º)."),
   ("assinadas somente pelo escrivão, sem a autoridade", "O art. 9º prevê a rubrica da autoridade."),
   ("mantidas em sigilo absoluto, inclusive do juiz", "O sigilo é necessário à elucidação, mas não se opõe ao juiz e ao MP."),
   ("juntadas apenas por determinação do ofendido", "A juntada decorre da condução da autoridade, não da vontade do ofendido.")],
  ["Art. 9º do CPP: todas as peças do inquérito serão, num só processado, reduzidas a escrito ou datilografadas e, neste caso, rubricadas pela autoridade.", "Logo, a forma é escrita e rubricada."],
  "Inquérito é escrito (art. 9º).", "A forma das peças do inquérito.")

Q(IP, "O ofendido, o seu representante legal ou o indiciado requerem uma diligência à autoridade policial. Segundo o art. 14 do CPP, ela será:",
  "realizada ou não, a juízo da autoridade",
  [("sempre realizada, sem exceção", "O art. 14 deixa a decisão à autoridade."),
   ("sempre negada, por ser inquérito inquisitivo", "A autoridade pode deferir; o inquérito não veda requerimentos."),
   ("realizada somente se o juiz autorizar", "Não depende de autorização judicial."),
   ("realizada somente se o Ministério Público requerer", "O requerimento pode vir do ofendido ou do indiciado e a decisão é da autoridade.")],
  ["Art. 14 do CPP: o ofendido, ou seu representante legal, e o indiciado poderão requerer qualquer diligência, que será realizada, ou não, a juízo da autoridade.", "É o juízo de conveniência da autoridade policial."],
  "Requerer pode; deferir é a juízo da autoridade.", "O efeito do requerimento de diligência.")

qlib.LEI = [lei("Decreto-Lei 3.689/1941 (CPP), texto compilado", "arts. 301 a 310", "https://www.planalto.gov.br/ccivil_03/decreto-lei/Del3689Compilado.htm")]
# ---------- Prisão em flagrante (CPP arts. 301 a 310) ----------
Q(PR, "Quanto à prisão em flagrante, o CPP dispõe que:",
  "qualquer do povo poderá, e as autoridades policiais e seus agentes deverão, prender quem seja encontrado em flagrante delito",
  [("somente as autoridades policiais podem prender em flagrante", "O art. 301 prevê flagrante facultativo para qualquer pessoa."),
   ("as autoridades policiais podem escolher se prendem ou não", "Para a polícia, o flagrante é obrigatório (deverão prender)."),
   ("somente o juiz pode determinar a prisão em flagrante", "Flagrante dispensa ordem judicial."),
   ("só é possível com mandado do Ministério Público", "Não há mandado do MP para flagrante.")],
  ["Art. 301: qualquer do povo poderá e as autoridades policiais e seus agentes deverão prender quem quer que seja encontrado em flagrante delito.", "Para o povo é facultativo; para a polícia é obrigatório."],
  "Povo: poderá (facultativo). Polícia: deverá (obrigatório).", "Quem pode e quem deve prender em flagrante.")

Q(PR, "Considera-se em flagrante delito quem:",
  "é perseguido, logo após, pela autoridade, pelo ofendido ou por qualquer pessoa, em situação que faça presumir ser autor da infração",
  [("é apontado como suspeito em uma denúncia anônima feita há uma semana", "Denúncia antiga não é a situação de flagrante do art. 302."),
   ("é encontrado semanas depois com o produto do crime", "O art. 302, IV, exige que seja encontrado logo depois, não semanas depois."),
   ("confessa o crime ao delegado dias depois", "A confissão posterior, por si só, não configura flagrante."),
   ("é alvo de mandado de busca expedido pelo juiz", "Mandado de busca não cria flagrante.")],
  ["Art. 302, III: considera-se em flagrante quem é perseguido, logo após, pela autoridade, pelo ofendido ou por qualquer pessoa, em situação que faça presumir ser autor da infração.", "Os outros itens exigem proximidade temporal que as alternativas não têm."],
  "Flagrante: cometendo, acabou de cometer, perseguido logo após, encontrado logo depois.", "A hipótese de flagrante do art. 302.")

Q(PR, "Nos crimes permanentes, o CPP considera que o agente está em flagrante delito:",
  "enquanto não cessar a permanência",
  [("apenas no primeiro minuto após a consumação", "No crime permanente a consumação se prolonga."),
   ("apenas até 24 horas após a consumação", "Não há esse limite; o critério é a cessação da permanência."),
   ("nunca, pois o crime permanente exige mandado", "Em crime permanente, o flagrante é possível durante a permanência."),
   ("somente se houver confissão", "A confissão não é condição.")],
  ["Art. 303 do CPP: nas infrações permanentes, entende-se o agente em flagrante delito enquanto não cessar a permanência.", "Exemplo: sequestro; a vítima continua privada de liberdade."],
  "Crime permanente: flagrante enquanto durar a permanência.", "O flagrante nos crimes permanentes.")

Q(PR, "Efetuada a prisão em flagrante, o CPP determina que ela deve ser comunicada imediatamente:",
  "ao juiz competente, ao Ministério Público e à família do preso ou à pessoa por ele indicada",
  [("somente ao Ministério Público", "O art. 306 manda comunicar também o juiz e a família."),
   ("somente à imprensa, para dar publicidade", "Não há essa previsão legal."),
   ("somente ao advogado do preso, se houver", "A comunicação alcança juiz, MP e família; a defesa também é informada."),
   ("somente ao delegado-geral", "Não é a comunicação exigida pelo art. 306.")],
  ["Art. 306 do CPP: a prisão de qualquer pessoa e o local onde se encontre serão comunicados imediatamente ao juiz competente, ao Ministério Público e à família do preso ou à pessoa por ele indicada.", "Logo, a comunicação é a esses três destinatários."],
  "Comunicar já: juiz, MP e família.", "Os destinatários da comunicação do flagrante.")

Q(PR, "Em até quantas horas após a prisão em flagrante deve ser encaminhado ao juiz o auto de prisão em flagrante (art. 306, § 1º)?",
  "24 horas",
  [("12 horas", "O prazo legal é de 24 horas."),
   ("48 horas", "Não é 48 horas."),
   ("72 horas", "Não é 72 horas."),
   ("5 dias", "O prazo é de horas, não de dias.")],
  ["Art. 306, § 1º: em até 24 horas após a realização da prisão, será encaminhado ao juiz competente o auto de prisão em flagrante.", "Se o autuado não informar o nome de seu advogado, a cópia também vai à Defensoria Pública."],
  "Flagrante: auto ao juiz em 24 horas.", "O prazo do auto de prisão em flagrante.")

Q(PR, "Ao receber o auto de prisão em flagrante, o juiz deverá, fundamentadamente (art. 310), na audiência de custódia, que deve ocorrer em até 24 horas da prisão:",
  "relaxar a prisão ilegal, converter o flagrante em prisão preventiva ou conceder liberdade provisória, com ou sem fiança",
  [("apenas manter a prisão por tempo indeterminado, sem decidir", "O juiz deve decidir entre as medidas do art. 310."),
   ("apenas arquivar o inquérito", "Arquivamento não é uma das decisões do art. 310."),
   ("apenas condenar o preso", "Condenação exige processo; o art. 310 trata da análise da prisão."),
   ("apenas determinar a prisão domiciliar em qualquer hipótese", "A prisão domiciliar é medida cautelar possível, mas as decisões do art. 310 são as três descritas.")],
  ["Art. 310, I a III: o juiz deverá relaxar a prisão ilegal, converter o flagrante em preventiva (quando presentes os requisitos do art. 312 e se insuficientes as medidas cautelares) ou conceder liberdade provisória, com ou sem fiança.", "A audiência de custódia ocorre em até 24 horas da prisão."],
  "Custódia: relaxa, converte em preventiva ou dá liberdade provisória.", "As decisões possíveis do juiz no art. 310.")

Q(PR, "Quando a pessoa presa em flagrante apresenta o chamado auto de prisão, a autoridade policial, depois de ouvir o condutor, deve:",
  "colher as declarações das testemunhas, interrogar o conduzido e lavrar o auto",
  [("liberar o conduzido sem ouvir ninguém", "O art. 304 exige a oitiva e a lavratura do auto."),
   ("apenas ouvir o conduzido, dispensando condutor e testemunhas", "O condutor e as testemunhas são ouvidos."),
   ("aguardar ordem judicial para lavrar o auto", "O auto é lavrado pela autoridade policial, sem ordem prévia."),
   ("encaminhar o conduzido ao juiz sem lavrar o auto", "O auto é lavrado e depois encaminhado ao juiz.")],
  ["Art. 304: apresentado o preso à autoridade competente, ouvirá esta o condutor e colherá, desde logo, sua assinatura, entregando-lhe cópia do termo e recibo de entrega do preso.", "Em seguida, ouvirá as testemunhas e interrogará o acusado sobre a imputação, lavrando o auto."],
  "Flagrante: condutor, testemunhas, interrogatório, auto.", "A sequência do auto de prisão em flagrante.")

salvar()
