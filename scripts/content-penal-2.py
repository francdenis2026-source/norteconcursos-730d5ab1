#!/usr/bin/env python3
"""Tortura (Lei 9.455/1997) e Abuso de autoridade (Lei 13.869/2019), cargo Oficial Investigador.
Conferido no texto do Planalto (l9455.htm e l13869.htm). Questões autorais, só na área de estudo (disciplina jurídica).
python3 scripts/content-penal-2.py"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar, lei
L = "penal_leis"

qlib.LEI = [lei("Lei 9.455/1997 (Tortura)", "art. 1º a 2º", "https://www.planalto.gov.br/ccivil_03/leis/l9455.htm")]
# ---------- Tortura ----------
Q(L, "Pela Lei 9.455/1997, constranger alguém com violência ou grave ameaça, causando-lhe sofrimento físico ou mental, a fim de obter informação, declaração ou confissão, é crime com pena de:",
  "reclusão de 2 a 8 anos",
  [("detenção de 1 a 4 anos", "Tortura é punida com reclusão, e a pena-base é de 2 a 8 anos."),
   ("reclusão de 4 a 10 anos", "Essa é a pena quando resulta lesão corporal grave ou gravíssima (§ 3º)."),
   ("reclusão de 8 a 16 anos", "Essa é a pena quando resulta morte (§ 3º)."),
   ("detenção de 6 meses a 2 anos", "É pena de crimes menos graves; não é a da tortura.")],
  ["Art. 1º, I, a, da Lei 9.455/1997: constranger alguém com emprego de violência ou grave ameaça, causando-lhe sofrimento físico ou mental, para obter informação, declaração ou confissão.", "A pena é de reclusão de 2 a 8 anos."],
  "Tortura simples: reclusão de 2 a 8 anos.", "A pena base da tortura.")

Q(L, "Se da tortura resulta morte, a Lei 9.455/1997 prevê pena de:",
  "reclusão de 8 a 16 anos",
  [("reclusão de 2 a 8 anos", "É a pena da tortura simples, sem resultado agravador."),
   ("reclusão de 4 a 10 anos", "É a pena para lesão corporal grave ou gravíssima."),
   ("reclusão de 12 a 30 anos", "Não é a pena da lei de tortura."),
   ("detenção de 1 a 4 anos", "É a pena da omissão (§ 2º).")],
  ["Art. 1º, § 3º: se resulta lesão corporal grave ou gravíssima, reclusão de 4 a 10 anos; se resulta morte, reclusão de 8 a 16 anos.", "Morte: 8 a 16 anos."],
  "Lesão grave: 4 a 10. Morte: 8 a 16.", "A pena da tortura com resultado morte.")

Q(L, "A pena do crime de tortura é aumentada de um sexto até um terço quando o crime é cometido:",
  "por agente público",
  [("por qualquer pessoa, em ambiente doméstico", "O aumento do § 4º é, entre outros casos, para agente público, não para qualquer pessoa."),
   ("contra quem já está condenado", "Não é causa de aumento prevista."),
   ("durante o repouso noturno", "Isso não consta do § 4º da Lei 9.455."),
   ("somente por policial militar", "A causa de aumento vale para agente público em geral.")],
  ["Art. 1º, § 4º: aumenta-se a pena de um sexto até um terço se o crime é cometido por agente público, contra criança, gestante, pessoa com deficiência, adolescente ou maior de 60 anos, ou mediante sequestro.", "Logo, agente público está entre as causas."],
  "Aumento de 1/6 a 1/3: agente público, vítima vulnerável, sequestro.", "Uma causa de aumento da tortura.")

Q(L, "O que a lei de tortura prevê para o agente público que se omite quando tinha o dever de evitar ou apurar a tortura?",
  "detenção de 1 a 4 anos",
  [("reclusão de 2 a 8 anos, igual ao torturador", "A omissão tem pena menor, de detenção."),
   ("apenas sanção administrativa", "Há pena criminal: detenção de 1 a 4 anos."),
   ("nenhuma pena, pois omissão não é crime", "O § 2º tipifica a omissão."),
   ("reclusão de 4 a 10 anos", "Essa é a pena para tortura com lesão grave.")],
  ["Art. 1º, § 2º: quem se omite em face dessas condutas, quando tinha o dever de evitá-las ou apurá-las, incorre em pena de detenção de 1 a 4 anos."],
  "Omissão: detenção de 1 a 4 anos.", "A pena de quem se omite diante da tortura.")

Q(L, "Em relação ao crime de tortura, é correto afirmar:",
  "é inafiançável e insuscetível de graça ou anistia, e a condenação acarreta perda do cargo público e interdição pelo dobro da pena",
  [("é afiançável, pois a lei não proíbe a fiança", "O § 6º diz que é inafiançável."),
   ("é passível de anistia e de graça, como qualquer crime", "O § 6º veda graça e anistia."),
   ("a perda do cargo ocorre somente se o juiz achar conveniente, sem qualquer prazo de interdição", "O § 5º prevê perda do cargo e interdição pelo dobro do prazo da pena aplicada."),
   ("a pena é cumprida inicialmente em regime aberto", "O regime inicial é o fechado, salvo a omissão do § 2º.")],
  ["Art. 1º, § 5º: a condenação acarretará a perda do cargo, função ou emprego público e a interdição para seu exercício pelo dobro do prazo da pena aplicada.", "§ 6º: o crime é inafiançável e insuscetível de graça ou anistia. § 7º: regime inicial fechado, salvo a omissão."],
  "Tortura: inafiançável, sem graça/anistia, perde o cargo (interdição = dobro da pena).", "Efeitos e natureza do crime de tortura.")

Q(L, "A Lei 9.455/1997 pode ser aplicada ainda que a tortura tenha ocorrido fora do território nacional, desde que:",
  "a vítima seja brasileira ou o agente esteja em local sob jurisdição brasileira",
  [("o agente seja estrangeiro e a vítima também", "A lei exige vínculo com o Brasil: vítima brasileira ou agente sob jurisdição brasileira."),
   ("o crime tenha sido noticiado pela imprensa", "A repercussão na imprensa não é o critério."),
   ("o crime seja praticado em avião estrangeiro, sempre", "Não é a regra do art. 2º."),
   ("haja autorização do país onde ocorreu", "A lei não condiciona a aplicação à autorização do outro país.")],
  ["Art. 2º da Lei 9.455/1997: aplica-se ainda quando o crime não tenha sido cometido em território nacional, sendo a vítima brasileira ou encontrando-se o agente em local sob jurisdição brasileira."],
  "Extraterritorialidade: vítima brasileira ou agente sob jurisdição brasileira.", "A condição do art. 2º.")

Q(L, "Submeter pessoa sob sua guarda, poder ou autoridade a intenso sofrimento físico ou mental, como forma de castigo pessoal ou de medida preventiva, configura:",
  "tortura-castigo (art. 1º, II, da Lei 9.455/1997)",
  [("lesão corporal leve, apenas", "Se há intenso sofrimento e relação de guarda/autoridade, o fato se enquadra na tortura-castigo."),
   ("constrangimento ilegal, apenas", "O tipo específico é o da tortura-castigo."),
   ("abuso de autoridade, apenas", "Abuso exige finalidade específica prevista na Lei 13.869; a tortura-castigo tem tipo próprio."),
   ("injúria real", "Injúria real é crime contra a honra; não descreve o sofrimento intenso do art. 1º, II.")],
  ["Art. 1º, II, da Lei 9.455/1997: submeter alguém, sob sua guarda, poder ou autoridade, com emprego de violência ou grave ameaça, a intenso sofrimento físico ou mental, como forma de aplicar castigo pessoal ou medida de caráter preventivo.", "É a chamada tortura-castigo."],
  "Guarda, poder ou autoridade + sofrimento intenso: tortura-castigo.", "A figura típica descrita.")

qlib.LEI = [lei("Lei 13.869/2019 (Abuso de Autoridade)", "arts. 1º a 38", "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13869.htm")]
# ---------- Abuso de autoridade ----------
Q(L, "Para a Lei 13.869/2019 (abuso de autoridade), as condutas descritas só configuram crime quando praticadas com a finalidade específica de:",
  "prejudicar outrem, beneficiar a si mesmo ou a terceiro, ou por mero capricho ou satisfação pessoal",
  [("cumprir ordem superior, em qualquer caso", "Cumprimento de ordem não é a finalidade que o § 1º exige."),
   ("obter promoção na carreira, somente", "A lista do § 1º é mais ampla: prejudicar, beneficiar a si ou a terceiro, ou por capricho/satisfação pessoal."),
   ("tomar decisão unânime de colegiado", "Não é critério do § 1º."),
   ("divulgar informações ao público, somente", "Não é a finalidade exigida.")],
  ["Art. 1º, § 1º: as condutas descritas na lei constituem crime de abuso de autoridade quando praticadas pelo agente com a finalidade específica de prejudicar outrem ou beneficiar a si mesmo ou a terceiro, ou, ainda, por mero capricho ou satisfação pessoal.", "É o chamado dolo específico."],
  "Abuso de autoridade exige finalidade específica (dolo específico).", "O elemento subjetivo especial.")

Q(L, "Segundo o art. 1º, § 2º, da Lei 13.869/2019, a divergência na interpretação de lei ou na avaliação de fatos e provas:",
  "não configura, por si só, abuso de autoridade",
  [("sempre configura abuso de autoridade", "O § 2º afasta o crime nessa hipótese."),
   ("configura abuso apenas se o juiz for superior", "A lei não cria essa distinção."),
   ("configura abuso se o agente for policial", "A regra vale para qualquer agente público."),
   ("configura abuso se o investigado reclamar", "A reclamação do investigado não altera a regra legal.")],
  ["Art. 1º, § 2º: a divergência na interpretação de lei ou na avaliação de fatos e provas não configura abuso de autoridade.", "Logo, não é crime por si só."],
  "Divergência de interpretação não é abuso.", "O efeito da divergência de interpretação.")

Q(L, "Quanto à ação penal nos crimes da Lei 13.869/2019, é correto afirmar:",
  "é pública incondicionada, admitindo-se ação privada subsidiária se a pública não for intentada no prazo legal",
  [("é privada exclusiva, dependendo sempre de queixa", "A ação é pública incondicionada (art. 3º)."),
   ("é pública condicionada à representação", "O art. 3º diz que é incondicionada."),
   ("é pública condicionada à requisição do Ministro da Justiça", "Não há essa condição."),
   ("não admite ação privada subsidiária em nenhuma hipótese", "O § 1º do art. 3º admite a ação privada subsidiária.")],
  ["Art. 3º: os crimes da lei são de ação penal pública incondicionada.", "§ 1º: a ação privada subsidiária da pública é admitida se a pública não for intentada no prazo legal (seis meses, § 2º)."],
  "Abuso: ação pública incondicionada + subsidiária privada.", "A natureza da ação penal.")

Q(L, "Decretar a condução coercitiva de testemunha ou investigado manifestamente descabida, ou sem prévia intimação de comparecimento ao juízo, configura crime de abuso de autoridade, com pena de:",
  "detenção de 1 a 4 anos e multa",
  [("detenção de 6 meses a 2 anos e multa", "Essa é a pena de outros crimes da lei, como o art. 12 ou o 16."),
   ("reclusão de 2 a 8 anos", "Os crimes da Lei 13.869 são punidos com detenção."),
   ("multa apenas", "A lei prevê detenção e multa."),
   ("detenção de 3 meses a 1 ano e multa", "Essa é a pena do art. 15-A (violência institucional).")],
  ["Art. 10 da Lei 13.869/2019: decretar a condução coercitiva de testemunha ou investigado manifestamente descabida, ou sem prévia intimação, é crime.", "Pena: detenção de 1 a 4 anos e multa."],
  "Condução coercitiva ilegal: detenção de 1 a 4 anos.", "A pena do art. 10.")

Q(L, "Constitui crime da Lei 13.869/2019 deixar injustificadamente de comunicar ao juiz, no prazo legal, a prisão em flagrante. A pena é de:",
  "detenção de 6 meses a 2 anos e multa",
  [("detenção de 1 a 4 anos e multa", "Essa é a pena de outros crimes, como o art. 9º ou o 13."),
   ("reclusão de 1 a 4 anos", "Os crimes da lei são punidos com detenção."),
   ("multa apenas", "Há detenção e multa."),
   ("detenção de 3 meses a 1 ano", "Essa é a pena do art. 15-A.")],
  ["Art. 12 da Lei 13.869/2019: deixar injustificadamente de comunicar prisão em flagrante à autoridade judiciária no prazo legal.", "Pena: detenção de 6 meses a 2 anos e multa. O parágrafo único traz condutas afins, como não entregar a nota de culpa em 24 horas."],
  "Não comunicar o flagrante ao juiz: detenção de 6 meses a 2 anos.", "A pena do art. 12.")

Q(L, "Submeter o preso a interrogatório policial durante o período de repouso noturno é crime de abuso de autoridade, salvo:",
  "em caso de flagrante delito ou se o interrogado, devidamente assistido, consentir",
  [("se o delegado considerar conveniente", "A lei não deixa a critério do delegado; ressalva flagrante ou consentimento do assistido."),
   ("sempre que houver mais de um preso", "Não é exceção legal."),
   ("se o preso for reincidente", "Reincidência não afasta a regra."),
   ("se o interrogatório for gravado", "A gravação não afasta o crime.")],
  ["Art. 18 da Lei 13.869/2019: submeter o preso a interrogatório policial durante o período de repouso noturno, salvo se capturado em flagrante delito ou se, devidamente assistido, consentir em prestar declarações.", "Pena: detenção de 6 meses a 2 anos e multa."],
  "Interrogatório noturno: só flagrante ou consentimento assistido.", "A exceção do art. 18.")

Q(L, "Dar cumprimento a mandado de busca e apreensão domiciliar após as 21h ou antes das 5h é, segundo a Lei 13.869/2019:",
  "conduta que configura o crime de invasão de imóvel (art. 22, § 1º, III), com pena de detenção de 1 a 4 anos e multa",
  [("conduta sempre lícita, se houver mandado", "O mandado não autoriza o cumprimento fora do horário do § 1º, III."),
   ("infração apenas administrativa, sem crime", "A lei tipifica como crime."),
   ("conduta lícita se for dia útil", "O critério é o horário, não o dia."),
   ("conduta lícita se a vítima consentir por escrito", "Não é a ressalva da lei.")],
  ["Art. 22, § 1º, III: incorre na mesma pena (detenção de 1 a 4 anos e multa) quem cumpre mandado de busca e apreensão domiciliar após as 21h ou antes das 5h.", "O § 2º exclui o crime se o ingresso for para prestar socorro, ou em caso de flagrante delito ou desastre."],
  "Mandado de busca: só entre 5h e 21h.", "O horário do cumprimento de busca domiciliar.")

Q(L, "Obter prova, em procedimento de investigação ou fiscalização, por meio manifestamente ilícito é crime de abuso de autoridade. O art. 25 também pune quem:",
  "faz uso dessa prova em desfavor do investigado ou fiscalizado, quando tinha conhecimento da sua ilicitude",
  [("guarda a prova em cartório sem usá-la", "A figura do parágrafo único é a do uso da prova com conhecimento da ilicitude."),
   ("destrói a prova ilícita", "A destruição não é a conduta do parágrafo único."),
   ("anula a prova a pedido da defesa", "Anular a prova é decisão processual, não crime."),
   ("registra a prova em ata", "O registro não é a conduta típica.")],
  ["Art. 25 da Lei 13.869/2019: proceder à obtenção de prova, em procedimento de investigação ou fiscalização, por meio manifestamente ilícito.", "Parágrafo único: incorre na mesma pena quem faz uso de prova, em desfavor do investigado ou fiscalizado, com prévio conhecimento de sua ilicitude. Pena: detenção de 1 a 4 anos e multa."],
  "Prova ilícita: quem obtém e quem usa sabendo.", "A figura do parágrafo único do art. 25.")

Q(L, "Quanto aos efeitos da condenação por abuso de autoridade, a perda do cargo e a inabilitação para função pública (art. 4º, II e III):",
  "dependem de reincidência em crime de abuso e não são automáticas, devendo ser declaradas motivadamente",
  [("são automáticas em qualquer condenação", "O parágrafo único do art. 4º afasta o automatismo."),
   ("nunca podem ser aplicadas", "Podem, se houver reincidência e fundamentação."),
   ("dependem apenas de pedido do ofendido", "O pedido do ofendido é para a indenização mínima (inciso I), não para II e III."),
   ("aplicam-se só a juízes e promotores", "O art. 2º inclui servidores e militares.")],
  ["Art. 4º, parágrafo único: os efeitos de inabilitação (1 a 5 anos) e perda do cargo, mandato ou função são condicionados à reincidência em crime de abuso de autoridade e não são automáticos, devendo ser declarados motivadamente na sentença."],
  "Inabilitação e perda do cargo: só com reincidência e motivação.", "Os requisitos dos efeitos II e III.")

salvar()
