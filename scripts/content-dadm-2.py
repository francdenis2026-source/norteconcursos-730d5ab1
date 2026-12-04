#!/usr/bin/env python3
"""Direito Administrativo: regime disciplinar e processo administrativo disciplinar (Lei 8.112/1990), só artigos lidos literalmente no Planalto em 04/12/2026.
https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm
python3 scripts/content-dadm-2.py"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar, lei
qlib.LEI = [lei("Lei 8.112/1990 (Regime Jurídico dos Servidores Civis da União), texto compilado", "arts. 129 a 132, 138, 139, 141, 143 a 152, 161, 167 e 174", "https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm")]
def Qs(t, q, right, wrongs, steps, dica, pede):
    w = [x if isinstance(x, tuple) else (x, "Não corresponde ao texto da Lei 8.112; veja a regra no gabarito.") for x in wrongs]
    Q(t, q, right, w, steps, dica, pede)
A = "dadm_ag"
Qs(A, "Segundo o art. 130 da Lei 8.112/1990, a penalidade de suspensão não pode exceder:",
   "90 dias",
   ["15 dias", "30 dias", "60 dias", "180 dias"],
   ["Art. 130: a suspensão será aplicada em caso de reincidência das faltas punidas com advertência e de violação das demais proibições que não tipifiquem infração sujeita a penalidade de demissão, não podendo exceder de 90 (noventa) dias."], "Suspensão: no máximo 90 dias.", "O limite da suspensão.")
Qs(A, "Pelo art. 131 da Lei 8.112/1990, o registro da penalidade de advertência e o da suspensão são cancelados, após o decurso de, respectivamente:",
   "3 anos e 5 anos de efetivo exercício, se o servidor não houver, nesse período, praticado nova infração disciplinar",
   ["1 ano e 2 anos", "5 anos e 10 anos", "6 meses e 1 ano", "180 dias e 2 anos"],
   ["Art. 131: as penalidades de advertência e de suspensão terão seus registros cancelados, após o decurso de 3 (três) e 5 (cinco) anos de efetivo exercício, respectivamente, se o servidor não houver, nesse período, praticado nova infração disciplinar."], "Cancelamento do registro: advertência 3 anos; suspensão 5 anos.", "Os prazos do art. 131.")
Qs(A, "Configura abandono de cargo (art. 138 da Lei 8.112/1990) a ausência intencional do servidor ao serviço por mais de:",
   "trinta dias consecutivos",
   ["cinco dias consecutivos", "quinze dias consecutivos", "sessenta dias consecutivos", "noventa dias consecutivos"],
   ["Art. 138: configura abandono de cargo a ausência intencional do servidor ao serviço por mais de trinta dias consecutivos."], "Abandono de cargo: mais de 30 dias consecutivos.", "O prazo do abandono de cargo.")
Qs(A, "A inassiduidade habitual (art. 139 da Lei 8.112/1990) caracteriza-se pela falta ao serviço, sem causa justificada, por:",
   "sessenta dias, interpoladamente, durante o período de doze meses",
   ["trinta dias consecutivos", "dez dias, interpoladamente, em um mês", "noventa dias, interpoladamente, em dois anos", "quinze dias seguidos"],
   ["Art. 139: entende-se por inassiduidade habitual a falta ao serviço, sem causa justificada, por sessenta dias, interpoladamente, durante o período de doze meses."], "Inassiduidade habitual: 60 dias interpolados em 12 meses.", "O critério da inassiduidade habitual.")
Qs(A, "Entre as hipóteses de demissão do art. 132 da Lei 8.112/1990 estão:",
   "crime contra a administração pública, abandono de cargo, inassiduidade habitual, improbidade administrativa, corrupção e lesão aos cofres públicos",
   ["atraso de 5 minutos e falta justificada", "desentendimento com colega e uso de celular", "recusa de férias e pedido de licença", "advertência prévia por escrito, apenas"],
   ["Art. 132: a demissão será aplicada nos seguintes casos: I crime contra a administração pública; II abandono de cargo; III inassiduidade habitual; IV improbidade administrativa; V incontinência pública e conduta escandalosa, na repartição; VI insubordinação grave em serviço; VII ofensa física em serviço, a servidor ou a particular; VIII aplicação irregular de dinheiros públicos; IX revelação de segredo apropriado em razão do cargo; X lesão aos cofres públicos e dilapidação do patrimônio nacional; XI corrupção; XII acumulação ilegal de cargos, empregos ou funções públicas; XIII transgressão dos incisos IX a XVI do art. 117."], "Demissão (art. 132): 13 hipóteses; abandono, inassiduidade, improbidade e corrupção são as mais cobradas.", "As hipóteses de demissão.")
Qs(A, "Segundo o art. 143 da Lei 8.112/1990, a autoridade que tiver ciência de irregularidade no serviço público:",
   "é obrigada a promover a sua apuração imediata, mediante sindicância ou processo administrativo disciplinar, assegurada ao acusado ampla defesa",
   ["pode, a seu critério, arquivar sem qualquer apuração", "só apura se houver requisição do Ministério Público", "só apura se houver denúncia identificada", "aguarda decisão judicial para agir"],
   ["Art. 143: a autoridade que tiver ciência de irregularidade no serviço público é obrigada a promover a sua apuração imediata, mediante sindicância ou processo administrativo disciplinar, assegurada ao acusado ampla defesa."], "Irregularidade: apuração imediata e obrigatória (sindicância ou PAD).", "O dever de apurar do art. 143.")
Qs(A, "O prazo para conclusão da sindicância (art. 145, parágrafo único, da Lei 8.112/1990) é de:",
   "30 dias, podendo ser prorrogado por igual período, a critério da autoridade superior",
   ["10 dias, improrrogáveis", "60 dias, prorrogáveis por 60", "90 dias, improrrogáveis", "15 dias, prorrogáveis por 15"],
   ["Art. 145, parágrafo único: o prazo para conclusão da sindicância não excederá 30 dias, podendo ser prorrogado por igual período, a critério da autoridade superior."], "Sindicância: 30 dias + 30.", "O prazo da sindicância.")
Qs(A, "Como medida cautelar e a fim de que o servidor não venha a influir na apuração da irregularidade, a autoridade instauradora do processo disciplinar poderá determinar o seu afastamento do exercício do cargo (art. 147 da Lei 8.112/1990) pelo prazo de até:",
   "60 dias, com direito à remuneração, podendo ser prorrogado por igual prazo",
   ["15 dias, improrrogáveis", "30 dias, sem remuneração", "90 dias, sem remuneração", "180 dias, improrrogáveis"],
   ["Art. 147: como medida cautelar e a fim de que o servidor não venha a influir na apuração da irregularidade, a autoridade instauradora do processo disciplinar poderá determinar o seu afastamento do exercício do cargo, pelo prazo de até 60 dias, sem prejuízo da remuneração.", "Parágrafo único: o afastamento poderá ser prorrogado por igual prazo, findo o qual cessarão os seus efeitos, ainda que não concluído o processo."], "Afastamento preventivo: até 60 dias com remuneração, prorrogável por 60.", "O afastamento preventivo.")
Qs(A, "O processo administrativo disciplinar é conduzido por comissão composta de:",
   "três servidores estáveis, designados pela autoridade competente, que indicará, entre eles, o presidente",
   ["um único servidor, de livre escolha", "cinco membros do Ministério Público", "dois servidores comissionados", "qualquer número de servidores, inclusive não estáveis"],
   ["Art. 149: o processo disciplinar será conduzido por comissão composta de três servidores estáveis designados pela autoridade competente, que indicará, dentre eles, o seu presidente, que deverá ser ocupante de cargo efetivo superior ou de mesmo nível, ou ter nível de escolaridade igual ou superior ao do indiciado."], "PAD: comissão de 3 servidores estáveis.", "A composição da comissão processante.")
Qs(A, "O prazo para a conclusão do processo disciplinar (art. 152 da Lei 8.112/1990) não excederá:",
   "60 dias, contados da data de publicação do ato que constituir a comissão, admitida a prorrogação por igual prazo, quando as circunstâncias o exigirem",
   ["30 dias, improrrogáveis", "90 dias, sem prorrogação", "180 dias, sem prorrogação", "um ano, sempre"],
   ["Art. 152: o prazo para a conclusão do processo disciplinar não excederá 60 (sessenta) dias, contados da data de publicação do ato que constituir a comissão, admitida a sua prorrogação por igual prazo, quando as circunstâncias o exigirem."], "PAD: 60 dias, prorrogáveis por 60.", "O prazo do PAD.")
Qs(A, "Com a citação do indiciado, o prazo para apresentar defesa escrita (art. 161, §§ 1º e 2º, da Lei 8.112/1990) é de:",
   "10 dias, assegurada vista do processo na repartição; se houver dois ou mais indiciados, o prazo é comum e de 20 dias",
   ["3 dias, improrrogáveis", "30 dias, sempre", "5 dias, sem vista do processo", "60 dias, sempre"],
   ["Art. 161, § 1º: o prazo de defesa será de 10 dias, assegurada vista do processo na repartição. § 2º: havendo dois ou mais indiciados, o prazo será comum e de 20 dias.", "§ 3º: o prazo de defesa poderá ser prorrogado pelo dobro, para diligências reputadas indispensáveis."], "Defesa: 10 dias; vários indiciados: 20 dias comuns.", "O prazo de defesa do indiciado.")
Qs(A, "No prazo de ______, contados do recebimento do processo, a autoridade julgadora proferirá a sua decisão (art. 167 da Lei 8.112/1990):",
   "20 dias",
   ["5 dias", "10 dias", "60 dias", "90 dias"],
   ["Art. 167: no prazo de 20 dias, contados do recebimento do processo, a autoridade julgadora proferirá a sua decisão.", "Se a penalidade a ser aplicada exceder a alçada da autoridade instauradora, o processo será encaminhado à autoridade competente, que decidirá em igual prazo (§ 1º)."], "Julgamento do PAD: 20 dias.", "O prazo de julgamento.")
Qs(A, "A revisão do processo disciplinar (art. 174 da Lei 8.112/1990) pode ser requerida:",
   "a qualquer tempo, a pedido ou de ofício, quando se aduzirem fatos novos ou circunstâncias suscetíveis de justificar a inocência do punido ou a inadequação da penalidade aplicada",
   ["somente no prazo de 5 dias da decisão", "somente uma vez, no prazo de 1 ano", "somente pelo Ministério Público", "nunca, em nenhuma hipótese"],
   ["Art. 174: o processo disciplinar poderá ser revisto, a qualquer tempo, a pedido ou de ofício, quando se aduzirem fatos novos ou circunstâncias suscetíveis de justificar a inocência do punido ou a inadequação da penalidade aplicada."], "Revisão disciplinar: a qualquer tempo, com fatos novos.", "A possibilidade de revisão.")
Qs(A, "A penalidade de advertência será aplicada por escrito nos casos de violação de proibição constante do art. 117, incisos I a VIII e XIX, e de inobservância de dever funcional previsto em lei, regulamentação ou norma interna, que não justifique imposição de penalidade mais grave, conforme:",
   "o art. 129 da Lei 8.112/1990",
   ["o art. 127 da Lei 8.112/1990", "o art. 130 da Lei 8.112/1990", "o art. 132 da Lei 8.112/1990", "o art. 143 da Lei 8.112/1990"],
   ["Art. 129: a advertência será aplicada por escrito, nos casos de violação de proibição constante do art. 117, incisos I a VIII e XIX, e de inobservância de dever funcional previsto em lei, regulamentação ou norma interna, que não justifique imposição de penalidade mais grave."], "Art. 129: advertência por escrito (violações leves).", "O artigo que trata da advertência.")
salvar()
