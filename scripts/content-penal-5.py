#!/usr/bin/env python3
"""Processo penal (Oficial Investigador): prova e cadeia de custódia, prisões e medidas cautelares, fiança, busca, prisão temporária,
identificação criminal e Lei 12.830/2013. Texto vigente conferido no Planalto em 04/12/2026 (CPP compilado e leis citadas).
python3 scripts/content-penal-5.py"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar, lei
P = "https://www.planalto.gov.br/ccivil_03/"
CPP = P + "decreto-lei/Del3689Compilado.htm"
def base(nome, art, url): qlib.LEI = [lei(nome, art, url)]
def Qs(t, q, right, wrongs, steps, dica, pede):
    w = [x if isinstance(x, tuple) else (x, "Não corresponde ao texto vigente do dispositivo; veja a regra no gabarito.") for x in wrongs]
    Q(t, q, right, w, steps, dica, pede)
V, B = "penal_prova", "penal_pris"

base("Decreto-Lei 3.689/1941 (CPP), texto compilado", "arts. 155 a 184 e 6º", CPP)
Qs(V, "Havendo vestígios, o exame de corpo de delito (art. 158 do CPP) é:",
   "indispensável, e não pode ser suprido pela confissão do acusado",
   ["dispensável, bastando a confissão", "facultativo, a critério do delegado", "necessário apenas em crimes hediondos", "obrigatório só se o juiz determinar"],
   ["Art. 158: quando a infração deixar vestígios, será indispensável o exame de corpo de delito, direto ou indireto, não podendo supri-lo a confissão do acusado."], "Vestígios: corpo de delito indispensável; confissão não supre.", "A exigência do art. 158.")
Qs(V, "Segundo o art. 158-A do CPP, considera-se cadeia de custódia:",
   "o conjunto de todos os procedimentos utilizados para manter e documentar a história cronológica do vestígio coletado em locais ou em vítimas de crimes, para rastrear sua posse e manuseio, do reconhecimento até o descarte",
   ["apenas o transporte do vestígio ao laboratório", "a lista de testemunhas do crime", "o registro de antecedentes do réu", "a guarda dos autos do inquérito no cartório"],
   ["Art. 158-A (incluído pela Lei 13.964/2019): cadeia de custódia é o conjunto de todos os procedimentos utilizados para manter e documentar a história cronológica do vestígio coletado em locais ou em vítimas de crimes, para rastrear sua posse e manuseio a partir de seu reconhecimento até o descarte."], "Cadeia de custódia: documentar o vestígio do reconhecimento ao descarte.", "O conceito de cadeia de custódia.")
Qs(V, "Quantas são as etapas da cadeia de custódia previstas no art. 158-B do CPP?",
   "dez: reconhecimento, isolamento, fixação, coleta, acondicionamento, transporte, recebimento, processamento, armazenamento e descarte",
   ["cinco", "oito", "doze", "três: coleta, perícia e descarte"],
   ["Art. 158-B: o rastreamento do vestígio é dividido nas etapas de reconhecimento, isolamento, fixação, coleta, acondicionamento, transporte, recebimento, processamento, armazenamento e descarte (dez etapas)."], "Cadeia de custódia: 10 etapas (Ri-Is-Fi-Co-Ac-Tr-Re-Pr-Ar-De).", "O número e a ordem das etapas.")
Qs(V, "O recipiente que acondiciona o vestígio, segundo o art. 158-D do CPP, deve ser:",
   "lacrado, com numeração individualizada, e só pode ser aberto pelo perito que vai analisá-lo, ou por pessoa autorizada de modo motivado",
   ["aberto por qualquer policial para conferência", "deixado sem lacre, para facilitar a perícia", "guardado em local indicado pela parte interessada", "aberto livremente pelo investigador"],
   ["Art. 158-D: o recipiente para acondicionamento do vestígio será determinado pela natureza do material, devendo ser lacrado com numeração individualizada.", "Apenas o perito que vai realizar a análise, o seu auxiliar ou pessoa autorizada pode abrir o lacre, de modo motivado, e cada rompimento deve ser registrado."], "Vestígio: recipiente lacrado e numerado; abertura só pelo perito ou pessoa autorizada.", "As regras do art. 158-D.")
Qs(V, "Segundo o CPP (art. 159), o exame de corpo de delito e outras perícias serão realizados, em regra, por:",
   "perito oficial, portador de diploma de curso superior",
   ["qualquer policial, independentemente de formação", "duas pessoas leigas, sempre", "o delegado de polícia, pessoalmente", "advogado das partes"],
   ["Art. 159, caput: o exame de corpo de delito e outras perícias serão realizados por perito oficial, portador de diploma de curso superior.", "§ 1º: na falta de perito oficial, o exame será realizado por 2 pessoas idôneas, portadoras de diploma de curso superior preferencialmente na área específica, escolhidas entre as que tiverem habilitação técnica relacionada com a natureza do exame."], "Perícia: 1 perito oficial; na falta, 2 pessoas idôneas com diploma superior.", "Quem realiza a perícia.")
Qs(V, "Havendo divergência entre os peritos, a autoridade nomeará, segundo o art. 180 do CPP:",
   "um terceiro; se este divergir de ambos, poderá mandar proceder a novo exame por outros peritos",
   ["o delegado como árbitro, sem novo perito", "o escrivão, para desempate", "o mais antigo dos dois, definitivamente", "nenhum novo perito, pois o laudo é inalterável"],
   ["Art. 180: se houver divergência entre os peritos, serão consignadas no auto do exame as declarações e respostas de um e de outro, ou cada um redigirá separadamente o seu laudo, e a autoridade nomeará um terceiro; se este divergir de ambos, a autoridade poderá mandar proceder a novo exame por outros peritos."], "Divergência de peritos: terceiro perito; se divergir dos dois, novo exame.", "A solução da divergência pericial.")
Qs(V, "Quanto ao laudo pericial, o art. 182 do CPP dispõe que o juiz:",
   "não fica adstrito ao laudo, podendo aceitá-lo ou rejeitá-lo, no todo ou em parte",
   ["está sempre obrigado a aceitá-lo", "só pode rejeitá-lo se o delegado concordar", "deve rejeitá-lo se houver assistente técnico", "só pode aceitá-lo se o MP concordar"],
   ["Art. 182: o juiz não ficará adstrito ao laudo, podendo aceitá-lo ou rejeitá-lo, no todo ou em parte."], "Juiz não é vinculado ao laudo.", "A força do laudo pericial.")
Qs(V, "A autoridade policial, ao tomar conhecimento da prática da infração penal, deve, segundo o art. 6º, I e II, do CPP:",
   "preservar o local até a chegada dos peritos criminais e apreender os objetos que tiverem relação com o fato, após liberados pelos peritos",
   ["apreender os objetos antes de qualquer liberação pelos peritos", "liberar o local imediatamente", "aguardar ordem do juiz para preservar o local", "fotografar o local e retirar os vestígios"],
   ["Art. 6º, I: dirigir-se ao local, providenciando para que não se alterem o estado e conservação das coisas até a chegada dos peritos criminais. II: apreender os objetos que tiverem relação com o fato, após liberados pelos peritos criminais."], "Local: preservar até os peritos; apreender depois que liberarem.", "As primeiras providências do art. 6º.")

base("Decreto-Lei 3.689/1941 (CPP), texto compilado", "arts. 282 a 350 e 240 a 250", CPP)
Qs(B, "As medidas cautelares (art. 282 do CPP) devem ser aplicadas observando a:",
   "necessidade para aplicação da lei penal, investigação ou instrução criminal, e adequação à gravidade do crime, circunstâncias do fato e condições pessoais do indiciado",
   ["conveniência política e a opinião pública", "pena máxima, apenas", "vontade do delegado de polícia", "preferência da vítima"],
   ["Art. 282, I e II: necessidade (aplicação da lei penal, investigação ou instrução, e evitar a prática de infrações) e adequação (gravidade do crime, circunstâncias do fato e condições pessoais do indiciado ou acusado)."], "Cautelares: necessidade + adequação.", "Os critérios do art. 282.")
Qs(B, "Os fundamentos da prisão preventiva, segundo o art. 312 do CPP, são:",
   "a garantia da ordem pública ou econômica, a conveniência da instrução criminal ou a asseguração da aplicação da lei penal, com prova da existência do crime e indício suficiente de autoria e perigo gerado pela liberdade do imputado",
   ["apenas o clamor popular", "apenas a gravidade abstrata do crime", "somente a vontade do ofendido", "apenas a reincidência"],
   ["Art. 312: a prisão preventiva poderá ser decretada como garantia da ordem pública, da ordem econômica, por conveniência da instrução criminal ou para assegurar a aplicação da lei penal, quando houver prova da existência do crime e indício suficiente de autoria e de perigo gerado pelo estado de liberdade do imputado.", "§ 4º (Lei 15.272/2025 incluiu critérios no § 3º): a decisão deve ser motivada em fatos concretos e contemporâneos."], "Preventiva: ordem pública/econômica, instrução, aplicação da lei + prova do crime, indício de autoria, perigo da liberdade.", "Os fundamentos da preventiva.")
Qs(B, "Segundo o art. 316, parágrafo único, do CPP, decretada a prisão preventiva, o órgão emissor da decisão deve revisar a necessidade da sua manutenção, de ofício, a cada:",
   "90 dias, mediante decisão fundamentada, sob pena de tornar a prisão ilegal",
   ["30 dias", "60 dias", "180 dias", "um ano"],
   ["Art. 316, parágrafo único: decretada a prisão preventiva, deverá o órgão emissor da decisão revisar a necessidade de sua manutenção a cada 90 (noventa) dias, mediante decisão fundamentada, de ofício, sob pena de tornar a prisão ilegal."], "Preventiva: revisão de ofício a cada 90 dias.", "O prazo de revisão da preventiva.")
Qs(B, "Em regra, a prisão preventiva é admitida nos crimes dolosos punidos com pena privativa de liberdade máxima superior a:",
   "quatro anos",
   ["dois anos", "um ano", "seis anos", "oito anos"],
   ["Art. 313, I: nos crimes dolosos punidos com pena privativa de liberdade máxima superior a 4 (quatro) anos.", "Também em caso de reincidência em crime doloso, em violência doméstica contra vulneráveis para garantir medidas protetivas, e em outras hipóteses legais."], "Preventiva: dolosos com pena máxima superior a 4 anos.", "O limite de pena para a preventiva.")
Qs(B, "O art. 319 do CPP elenca as medidas cautelares diversas da prisão. Entre elas estão:",
   "comparecimento periódico em juízo, proibição de acesso a determinados lugares, proibição de contato com pessoa determinada, proibição de ausentar-se da comarca, recolhimento domiciliar noturno, suspensão do exercício de função pública, internação provisória, fiança e monitoração eletrônica",
   ["somente a fiança e o recolhimento em casa", "multa e prestação de serviços à comunidade", "perda do cargo e interdição de direitos", "somente a monitoração eletrônica"],
   ["Art. 319, I a IX: comparecimento periódico em juízo; proibição de acesso ou frequência a determinados lugares; proibição de manter contato com pessoa determinada; proibição de ausentar-se da comarca; recolhimento domiciliar no período noturno e nos dias de folga; suspensão do exercício de função pública ou de atividade econômica ou financeira; internação provisória; fiança; monitoração eletrônica."], "Art. 319: 9 medidas (I a IX).", "O rol do art. 319.")
Qs(B, "A autoridade policial pode conceder fiança, segundo o art. 322 do CPP, nos casos de infração cuja pena privativa de liberdade máxima não seja superior a:",
   "quatro anos",
   ["dois anos", "seis anos", "oito anos", "um ano"],
   ["Art. 322: a autoridade policial somente poderá conceder fiança nos casos de infração cuja pena privativa de liberdade máxima não seja superior a 4 (quatro) anos.", "Nos demais casos, a fiança será requerida ao juiz, que decidirá em 48 horas."], "Delegado concede fiança até 4 anos de pena máxima; acima, o juiz (48 horas).", "O limite de fiança pela polícia.")
Qs(B, "Não será concedida fiança, nos termos do art. 323 do CPP, nos crimes de:",
   "racismo, tortura, tráfico ilícito de entorpecentes, terrorismo, hediondos e ação de grupos armados contra a ordem constitucional e o Estado Democrático",
   ["furto e estelionato", "dano e injúria", "ameaça e lesão leve", "contravenções penais"],
   ["Art. 323: não será concedida fiança nos crimes de racismo; de tortura, tráfico ilícito de entorpecentes e drogas afins, terrorismo e nos definidos como crimes hediondos; e nos crimes cometidos por grupos armados, civis ou militares, contra a ordem constitucional e o Estado Democrático."], "Sem fiança: racismo, tortura, tráfico, terrorismo, hediondos, grupos armados.", "Os crimes inafiançáveis do CPP.")
Qs(B, "Os valores da fiança (art. 325 do CPP) são de:",
   "1 a 100 salários mínimos se a pena máxima não for superior a 4 anos, e de 10 a 200 salários mínimos se superior a 4 anos",
   ["10 a 20 salários mínimos em qualquer caso", "1 a 10 salários mínimos, sempre", "50 a 500 salários mínimos, sempre", "valor livre, sem limites"],
   ["Art. 325: o valor da fiança será fixado pela autoridade que a conceder: de 1 a 100 salários mínimos, quando se tratar de infração cuja pena privativa de liberdade, no grau máximo, não for superior a 4 anos; de 10 a 200 salários mínimos, quando o máximo for superior a 4 anos.", "§ 1º: conforme a situação econômica, a fiança pode ser dispensada, reduzida até 2/3 ou aumentada até 1.000 vezes."], "Fiança: 1–100 SM (até 4 anos); 10–200 SM (acima de 4 anos).", "Os valores do art. 325.")
Qs(B, "O mandado de busca domiciliar, segundo o art. 245 do CPP, deve ser cumprido:",
   "de dia, salvo consentimento do morador, e o executor deve mostrar e ler o mandado ao morador, intimando-o a abrir a porta",
   ["a qualquer hora, sem exceção", "somente à noite", "sem leitura do mandado", "com arrombamento imediato, em qualquer caso"],
   ["Art. 245: as buscas domiciliares serão executadas de dia, salvo se o morador consentir que se realizem à noite, e, antes de penetrarem na casa, os executores mostrarão e lerão o mandado ao morador, ou a quem o represente, intimando-o, em seguida, a abri-la.", "Em caso de desobediência, será arrombada a porta e forçada a entrada."], "Busca domiciliar: dia (ou consentimento), ler o mandado, intimar a abrir.", "As regras do art. 245.")
Qs(B, "A busca pessoal independe de mandado (art. 244 do CPP) no caso de:",
   "prisão, ou quando houver fundada suspeita de que a pessoa esteja na posse de arma proibida ou de objetos ou papéis que constituam corpo de delito, ou quando a medida for determinada no curso de busca domiciliar",
   ["mera curiosidade do policial", "denúncia anônima, sozinha", "aparência suspeita genérica", "qualquer ordem do delegado, sempre"],
   ["Art. 244: a busca pessoal independerá de mandado no caso de prisão ou quando houver fundada suspeita de que a pessoa esteja na posse de arma proibida ou de objetos ou papéis que constituam corpo de delito, ou quando a medida for determinada no curso de busca domiciliar."], "Busca pessoal sem mandado: prisão, fundada suspeita, ou durante busca domiciliar.", "A dispensa de mandado na busca pessoal.")

base("Lei 7.960/1989 (Prisão Temporária) e Lei 8.072/1990 (Crimes Hediondos)", "art. 2º da Lei 7.960 e art. 2º, § 4º, da Lei 8.072", P + "leis/l7960.htm")
Qs(B, "A prisão temporária (Lei 7.960/1989) é decretada pelo juiz, a requerimento da autoridade policial ou do Ministério Público, e tem prazo de:",
   "5 dias, prorrogável por igual período em caso de extrema e comprovada necessidade",
   ["30 dias, prorrogável por mais 30, em qualquer crime", "10 dias, improrrogáveis", "90 dias, sempre", "24 horas"],
   ["Art. 2º da Lei 7.960/1989: a prisão temporária terá o prazo de 5 dias, prorrogável por igual período em caso de extrema e comprovada necessidade.", "Nos crimes hediondos e equiparados (Lei 8.072/1990, art. 2º, § 4º), o prazo é de 30 dias, prorrogável por igual período em caso de extrema e comprovada necessidade."], "Temporária: 5+5 dias; hediondos: 30+30 dias.", "O prazo da prisão temporária.")
Qs(B, "Nos crimes hediondos e equiparados, a prisão temporária tem prazo de:",
   "30 dias, prorrogável por igual período em caso de extrema e comprovada necessidade",
   ["5 dias, prorrogável por 5", "10 dias, prorrogável por 10", "15 dias, sem prorrogação", "60 dias, improrrogáveis"],
   ["Art. 2º, § 4º, da Lei 8.072/1990: a prisão temporária, sobre a qual dispõe a Lei 7.960/1989, nos crimes previstos neste artigo, terá o prazo de 30 dias, prorrogável por igual período em caso de extrema e comprovada necessidade."], "Hediondos: temporária de 30 dias (+30).", "O prazo da temporária nos hediondos.")

base("Lei 12.037/2009 (Identificação Criminal)", "arts. 2º, 3º, 5º e 6º", P + "_ato2007-2010/2009/lei/l12037.htm")
Qs(V, "O civilmente identificado não será submetido a identificação criminal, salvo, entre outras hipóteses do art. 3º da Lei 12.037/2009, quando:",
   "o documento apresentar rasura ou tiver indício de falsificação",
   ["o investigado for primário", "o investigado pedir", "o investigado tiver apenas um documento", "o delegado desejar, sem fundamento"],
   ["Art. 3º, I: embora apresentado documento de identificação, poderá ocorrer identificação criminal quando o documento apresentar rasura ou tiver indício de falsificação.", "Outras hipóteses: documento insuficiente, documentos distintos com informações conflitantes, identificação essencial às investigações por despacho judicial, uso de nomes ou qualificações diferentes, ou estado de conservação que impeça a identificação."], "Identificação criminal mesmo com documento: rasura/falsificação, insuficiência, conflito, ordem judicial, nomes diversos, conservação.", "Uma hipótese do art. 3º.")
Qs(V, "A identificação criminal (art. 5º da Lei 12.037/2009) compreende:",
   "o processo datiloscópico e o fotográfico",
   ["apenas o interrogatório", "apenas o reconhecimento por testemunhas", "apenas o exame de DNA, sempre", "a folha de antecedentes apenas"],
   ["Art. 5º: a identificação criminal incluirá o processo datiloscópico e fotográfico, que serão juntados aos autos da comunicação da prisão em flagrante, ou do inquérito policial ou outra forma de investigação."], "Identificação criminal: datiloscópica e fotográfica.", "O conteúdo da identificação criminal.")

base("Lei 12.830/2013 (Investigação Criminal pelo Delegado de Polícia)", "arts. 2º e 3º", P + "_ato2011-2014/2013/lei/l12830.htm")
Qs(V, "Segundo a Lei 12.830/2013, o indiciamento, privativo do delegado de polícia, deve ser feito:",
   "por ato fundamentado, mediante análise técnico-jurídica do fato, que deverá indicar a autoria, a materialidade e suas circunstâncias",
   ["por ordem verbal do juiz, sem motivação", "pelo Ministério Público, a requerimento da vítima", "por qualquer policial", "sem fundamentação, por ser ato interno"],
   ["Art. 2º, § 6º, da Lei 12.830/2013: o indiciamento, privativo do delegado de polícia, dar-se-á por ato fundamentado, mediante análise técnico-jurídica do fato, que deverá indicar a autoria, materialidade e suas circunstâncias."], "Indiciamento: privativo do delegado, fundamentado.", "As regras do indiciamento.")
Qs(V, "Durante a investigação criminal, cabe ao delegado de polícia a requisição de perícia, informações, documentos e dados que interessem à apuração dos fatos. Isso é previsto no:",
   "art. 2º, § 2º, da Lei 12.830/2013",
   ["art. 2º, § 6º, da Lei 12.830/2013", "art. 5º da CF", "art. 1º da Lei 9.455/1997", "art. 129, I, da CF"],
   ["Art. 2º, § 2º, da Lei 12.830/2013: durante a investigação criminal, cabe ao delegado de polícia a requisição de perícia, informações, documentos e dados que interessem à apuração dos fatos."], "Delegado requisita perícia, informações, documentos e dados (art. 2º, § 2º).", "A fonte da requisição pelo delegado.")
Qs(V, "A avocação ou a redistribuição de inquérito policial, segundo a Lei 12.830/2013 (art. 2º, § 4º), só pode ser feita:",
   "por despacho fundamentado do superior hierárquico, por motivo de interesse público ou nas hipóteses de inobservância dos procedimentos previstos em regulamento da corporação que prejudique a eficácia da investigação",
   ["por ordem verbal de qualquer autoridade", "pelo Ministério Público, a qualquer tempo", "por simples conveniência do delegado-geral, sem motivação", "pelo juiz, de ofício"],
   ["Art. 2º, § 4º: o inquérito policial ou outro procedimento previsto em lei em curso somente poderá ser avocado ou redistribuído por superior hierárquico, mediante despacho fundamentado, por motivo de interesse público ou nas hipóteses de inobservância dos procedimentos previstos em regulamento da corporação que prejudique a eficácia da investigação."], "Avocação do inquérito: superior hierárquico, despacho fundamentado.", "A regra da avocação.")

salvar()
