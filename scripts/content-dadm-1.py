#!/usr/bin/env python3
"""Direito Administrativo (Oficial Investigador): improbidade (Lei 8.429/1992 com Lei 14.230/2021), processo administrativo (Lei 9.784/1999),
regime disciplinar (Lei 8.112/1990) e LINDB (arts. 20 a 30). Conferido no texto do Planalto em 04/12/2026.
python3 scripts/content-dadm-1.py"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar, lei
P = "https://www.planalto.gov.br/ccivil_03/"

# ---------- Improbidade ----------
qlib.LEI = [lei("Lei 8.429/1992 (Improbidade Administrativa), com a redação da Lei 14.230/2021", "arts. 1º a 12", P + "leis/l8429.htm")]
I = "dadm_imp"
Q(I, "Após a Lei 14.230/2021, para a Lei de Improbidade Administrativa (Lei 8.429/1992), são atos de improbidade apenas as condutas:",
  "dolosas, tipificadas nos arts. 9º, 10 e 11",
  [("dolosas ou culposas, indistintamente", "A culpa deixou de ser típica; o art. 1º, § 1º, exige dolo."),
   ("culposas, em qualquer caso", "Não: o dolo é indispensável."),
   ("que causem qualquer prejuízo, mesmo sem previsão legal", "O art. 1º, § 1º, só admite as condutas tipificadas nos arts. 9º, 10 e 11."),
   ("praticadas somente por servidores efetivos", "O art. 2º inclui agentes políticos, servidores e quem exerce função, ainda que transitoriamente ou sem remuneração.")],
  ["Art. 1º, § 1º: consideram-se atos de improbidade as condutas dolosas tipificadas nos arts. 9º, 10 e 11.", "O dolo é a vontade livre e consciente de alcançar o resultado ilícito (art. 1º, § 2º); a mera voluntariedade não basta."],
  "Improbidade hoje exige dolo e tipificação nos arts. 9º, 10 e 11.", "O elemento subjetivo da improbidade.")

Q(I, "Na Lei de Improbidade, o ato que importa enriquecimento ilícito (art. 9º) é aquele em que o agente:",
  "obtém vantagem patrimonial indevida em razão do exercício do cargo, mandato, função, emprego ou atividade",
  [("causa perda patrimonial por erro de gestão, sem dolo", "Sem dolo não há improbidade; e a perda patrimonial é o art. 10."),
   ("viola princípios sem qualquer proveito", "Violação de princípios é o art. 11."),
   ("pratica ato legal e regular", "Ato legal e regular não é improbidade."),
   ("apenas deixa de prestar contas por esquecimento", "Sem dolo, não configura o art. 9º.")],
  ["Art. 9º: auferir, mediante a prática de ato doloso, qualquer tipo de vantagem patrimonial indevida em razão do exercício de cargo, mandato, função, emprego ou atividade nas entidades referidas no art. 1º.", "O rol é exemplificativo (\"notadamente\")."],
  "Art. 9º: enriquecimento. Art. 10: dano ao erário. Art. 11: princípios.", "O conceito do art. 9º.")

Q(I, "Segundo o art. 10 da Lei 8.429/1992, o ato de improbidade que causa lesão ao erário exige que a perda patrimonial seja:",
  "efetiva e comprovada, decorrente de ação ou omissão dolosa",
  [("meramente presumida", "O art. 10 exige perda efetiva e comprovada."),
   ("decorrente de simples culpa", "A modalidade culposa deixou de ser típica."),
   ("irrelevante, bastando a violação de um princípio", "Sem perda patrimonial efetiva, não há o dano do art. 10."),
   ("sempre superior a mil salários mínimos", "A lei não fixa piso de valor.")],
  ["Art. 10: constitui ato de improbidade que causa lesão ao erário qualquer ação ou omissão dolosa que enseje, efetiva e comprovadamente, perda patrimonial, desvio, apropriação, malbaratamento ou dilapidação dos bens ou haveres das entidades.", "§ 1º: sem perda patrimonial efetiva, não há ressarcimento."],
  "Dano ao erário: dolo + perda efetiva e comprovada.", "Os requisitos do art. 10.")

Q(I, "Em relação ao art. 11 da Lei de Improbidade (atentado aos princípios da administração), após a Lei 14.230/2021:",
  "o rol de condutas é taxativo e exige dolo com finalidade de obter proveito ou benefício indevido",
  [("o rol é meramente exemplificativo, admitindo qualquer violação de princípio", "A redação atual indica rol taxativo (\"caracterizada por uma das seguintes condutas\")."),
   ("basta a conduta culposa", "É exigido dolo."),
   ("dispensa a demonstração objetiva da ilegalidade", "O § 3º exige demonstração objetiva da prática de ilegalidade."),
   ("a nomeação política, por si só, sempre é improbidade", "O § 5º afasta a improbidade na nomeação política sem dolo com finalidade ilícita.")],
  ["Art. 11: ação ou omissão dolosa que viole os deveres de honestidade, imparcialidade e legalidade, caracterizada por uma das condutas descritas.", "§ 1º: exige fim de obter proveito ou benefício indevido; § 3º: demonstração objetiva da ilegalidade; § 4º: lesividade relevante."],
  "Art. 11: rol taxativo, dolo e finalidade de proveito indevido.", "A natureza do rol do art. 11.")

Q(I, "Sobre as sanções do art. 12 da Lei 8.429/1992, para o ato de enriquecimento ilícito (art. 9º), a suspensão dos direitos políticos pode chegar a:",
  "14 anos",
  [("5 anos", "Não é o limite do art. 9º."),
   ("8 anos", "Não é o limite do art. 9º."),
   ("12 anos", "É o limite para o dano ao erário (art. 10)."),
   ("20 anos", "Não é o limite previsto.")],
  ["Art. 12, I (ato do art. 9º): perda dos bens acrescidos, perda da função, suspensão dos direitos políticos até 14 anos, multa equivalente ao acréscimo e proibição de contratar com o poder público por prazo não superior a 14 anos.", "Para o art. 10 (inciso II), o limite é de 12 anos."],
  "Art. 9º: até 14 anos. Art. 10: até 12 anos. Art. 11: sem suspensão dos direitos políticos.", "O limite da suspensão dos direitos políticos no art. 9º.")

Q(I, "Para o ato de improbidade do art. 11 (violação a princípios), o art. 12, III, prevê, entre as sanções:",
  "multa civil de até 24 vezes o valor da remuneração percebida e proibição de contratar com o poder público por até 4 anos",
  [("suspensão dos direitos políticos por até 14 anos", "Esse é o limite do art. 9º; para o art. 11 não há suspensão dos direitos políticos."),
   ("perda da função pública, sempre", "Para o art. 11 não há perda da função."),
   ("prisão de 1 a 4 anos", "A improbidade tem sanções de natureza civil/administrativa."),
   ("apenas advertência", "O art. 12, III, prevê multa e proibição de contratar.")],
  ["Art. 12, III: para o art. 11, pagamento de multa civil de até 24 vezes o valor da remuneração percebida pelo agente e proibição de contratar com o poder público ou receber incentivos por prazo não superior a 4 anos.", "Não há suspensão dos direitos políticos nem perda da função nesse inciso."],
  "Art. 11: multa até 24x a remuneração + proibição de contratar até 4 anos.", "As sanções do art. 12, III.")

Q(I, "Segundo o art. 3º da Lei 8.429/1992, o particular responde por ato de improbidade quando:",
  "induz ou concorre dolosamente para a prática do ato",
  [("apenas se for sócio de empresa pública", "O art. 3º alcança o terceiro que induz ou concorre dolosamente, não depende da condição de sócio."),
   ("age por culpa, sem dolo", "O art. 3º exige dolo."),
   ("é parente de agente público", "O parentesco, por si, não é critério."),
   ("nunca responde, pois a lei só alcança agentes públicos", "A lei alcança o terceiro que concorre dolosamente.")],
  ["Art. 3º: as disposições da lei são aplicáveis, no que couber, àquele que, mesmo não sendo agente público, induza ou concorra dolosamente para a prática do ato de improbidade.", "§ 1º: sócios, cotistas, diretores e colaboradores de pessoa jurídica privada só respondem quando verificada a participação e o benefício direto."],
  "Particular: responde se induz ou concorre dolosamente.", "A responsabilidade do terceiro.")

# ---------- Processo administrativo ----------
qlib.LEI = [lei("Lei 9.784/1999 (Processo Administrativo Federal)", "arts. 2º, 12 a 14, 18 a 21, 49, 54 e 59", P + "leis/l9784.htm")]
Q("dadm_princ", "Entre os princípios que a Lei 9.784/1999 manda observar na Administração Pública estão:",
  "legalidade, finalidade, motivação, razoabilidade, proporcionalidade, moralidade, ampla defesa, contraditório, segurança jurídica, interesse público e eficiência",
  [("somente legalidade e publicidade", "O art. 2º traz uma lista bem maior."),
   ("somente moralidade e impessoalidade", "A Lei 9.784 não se limita a esses."),
   ("hierarquia, disciplina e obediência", "Esses são princípios militares, não a lista do art. 2º."),
   ("autotutela e especialidade, apenas", "A lista do art. 2º é a transcrita no gabarito.")],
  ["Art. 2º, caput, da Lei 9.784/1999: a Administração Pública obedecerá, dentre outros, aos princípios da legalidade, finalidade, motivação, razoabilidade, proporcionalidade, moralidade, ampla defesa, contraditório, segurança jurídica, interesse público e eficiência."],
  "Lei 9.784: legalidade, finalidade, motivação, razoabilidade, proporcionalidade, moralidade, ampla defesa, contraditório, segurança jurídica, interesse público, eficiência.", "Os princípios do art. 2º.")

Q("dadm_atos", "O direito da Administração de anular os atos administrativos de que decorram efeitos favoráveis para os destinatários decai em:",
  "5 anos, contados da data em que foram praticados, salvo comprovada má-fé",
  [("2 anos, em qualquer hipótese", "O prazo do art. 54 é de 5 anos."),
   ("10 anos, em qualquer hipótese", "O prazo é de 5 anos."),
   ("30 dias, sem exceção", "Esse é o prazo de decisão do art. 49, não de decadência."),
   ("não decai nunca", "Há decadência, salvo má-fé comprovada.")],
  ["Art. 54 da Lei 9.784/1999: o direito da Administração de anular os atos administrativos de que decorram efeitos favoráveis para os destinatários decai em cinco anos, contados da data em que foram praticados, salvo comprovada má-fé.", "§ 1º: no caso de efeitos patrimoniais contínuos, o prazo conta-se da percepção do primeiro pagamento."],
  "Anulação de ato favorável: decai em 5 anos (salvo má-fé).", "O prazo de decadência do art. 54.")

Q("dadm_atos", "Concluída a instrução de processo administrativo, a Administração tem o dever de emitir decisão no prazo de até:",
  "30 dias, salvo prorrogação por igual período expressamente motivada",
  [("5 dias, improrrogáveis", "Não é o prazo do art. 49."),
   ("15 dias, sem prorrogação", "Não é o prazo do art. 49."),
   ("60 dias, sem necessidade de motivar a prorrogação", "A prorrogação por igual período exige motivação expressa."),
   ("1 ano, sempre", "Não há esse prazo na regra do art. 49.")],
  ["Art. 49 da Lei 9.784/1999: concluída a instrução, a Administração tem o prazo de até trinta dias para decidir, salvo prorrogação por igual período expressamente motivada."],
  "Decidir: 30 dias, prorrogáveis por igual período com motivação.", "O prazo do art. 49.")

Q("dadm_atos", "Segundo a Lei 9.784/1999, salvo disposição legal específica, é de ______ o prazo para interposição de recurso administrativo, contado da ciência ou divulgação oficial da decisão:",
  "10 dias",
  [("5 dias", "Esse é o prazo de reconsideração (art. 56, § 1º) e de outras manifestações."),
   ("15 dias", "Não é o prazo do art. 59."),
   ("30 dias", "Esse é o prazo de decisão do recurso (art. 59, § 1º)."),
   ("60 dias", "Não é o prazo do art. 59.")],
  ["Art. 59 da Lei 9.784/1999: salvo disposição legal específica, é de dez dias o prazo para interposição de recurso administrativo, contado a partir da ciência ou divulgação oficial da decisão recorrida.", "§ 1º: o recurso será decidido no prazo máximo de trinta dias, a partir do recebimento dos autos, salvo se a lei específica fixar prazo diferente."],
  "Recurso: 10 dias para recorrer, 30 para decidir.", "O prazo do art. 59.")

Q("dadm_org", "A Lei 9.784/1999 não admite a delegação de competência para:",
  "a edição de atos de caráter normativo, a decisão de recursos administrativos e as matérias de competência exclusiva do órgão ou autoridade",
  [("a prática de atos de mero expediente", "Atos de mero expediente podem ser delegados."),
   ("qualquer ato, sem exceção", "O art. 12 admite delegação quando houver conveniência; as vedações são as do art. 13."),
   ("atos de natureza individual e concreta", "Não é vedação do art. 13."),
   ("atos com participação de mais de um servidor", "Não é vedação do art. 13.")],
  ["Art. 12: o órgão administrativo e seu titular poderão, se não houver impedimento legal, delegar parte da sua competência quando for conveniente, em razão de circunstâncias de índole técnica, social, econômica, jurídica ou territorial.", "Art. 13: não podem ser objeto de delegação a edição de atos de caráter normativo, a decisão de recursos administrativos e as matérias de competência exclusiva do órgão ou autoridade."],
  "Não se delega: normatizar, decidir recurso, competência exclusiva.", "As vedações do art. 13.")

Q("dadm_ag", "Está impedido de atuar em processo administrativo o servidor ou autoridade que:",
  "tenha interesse direto ou indireto na matéria, ou participado como perito, testemunha ou representante, ou seja cônjuge ou parente até o terceiro grau do interessado",
  [("seja apenas colega de trabalho do interessado", "Colega de trabalho não gera impedimento por si só."),
   ("seja amigo íntimo do interessado", "Amizade íntima gera suspeição (art. 20), não impedimento."),
   ("já tenha decidido processo semelhante", "Decisão anterior semelhante não é hipótese do art. 18."),
   ("tenha o mesmo cargo do interessado", "Não é hipótese do art. 18.")],
  ["Art. 18 da Lei 9.784/1999: é impedido de atuar em processo administrativo o servidor ou autoridade que tenha interesse direto ou indireto na matéria; que tenha participado ou venha a participar como perito, testemunha ou representante, ou se tais situações ocorrem quanto ao cônjuge, companheiro ou parente e afins até o terceiro grau; ou que esteja litigando judicial ou administrativamente com o interessado ou respectivo cônjuge ou companheiro.", "Amizade íntima e inimizade notória geram suspeição (art. 20)."],
  "Impedimento: interesse na matéria, perito/testemunha/representante, parente até 3º grau, litígio.", "As hipóteses de impedimento.")

# ---------- Regime disciplinar (Lei 8.112) ----------
qlib.LEI = [lei("Lei 8.112/1990 (Regime Jurídico dos Servidores Civis da União), texto compilado", "arts. 127 e 142", P + "leis/l8112cons.htm")]
Q("dadm_ag", "A ação disciplinar prescreverá em cinco anos quanto às infrações puníveis com:",
  "demissão, cassação de aposentadoria ou disponibilidade e destituição de cargo em comissão",
  [("advertência, em dois anos", "Advertência prescreve em 180 dias."),
   ("suspensão, em cinco anos", "Suspensão prescreve em dois anos."),
   ("somente multa", "A Lei 8.112 não prevê multa como penalidade disciplinar."),
   ("qualquer penalidade, em 5 anos", "Os prazos variam: 5 anos, 2 anos e 180 dias.")],
  ["Art. 142 da Lei 8.112/1990: a ação disciplinar prescreverá em cinco anos quanto às infrações puníveis com demissão, cassação de aposentadoria ou disponibilidade e destituição de cargo em comissão; em dois anos quanto à suspensão; em 180 dias quanto à advertência."],
  "Prescrição disciplinar: 5 anos, 2 anos, 180 dias.", "Os prazos do art. 142.")

Q("dadm_ag", "São penalidades disciplinares previstas no art. 127 da Lei 8.112/1990:",
  "advertência, suspensão, demissão, cassação de aposentadoria ou disponibilidade, destituição de cargo em comissão e destituição de função comissionada",
  [("multa, advertência e prisão administrativa", "Multa e prisão administrativa não constam do art. 127."),
   ("apenas advertência e demissão", "O rol tem seis penalidades."),
   ("rebaixamento de classe e perda de salário", "Não constam do art. 127."),
   ("censura pública e suspensão", "Censura pública não consta do art. 127.")],
  ["Art. 127: advertência; suspensão; demissão; cassação de aposentadoria ou disponibilidade; destituição de cargo em comissão; destituição de função comissionada."],
  "Seis penalidades: advertência, suspensão, demissão, cassação, destituição de cargo, destituição de função.", "O rol do art. 127.")

# ---------- LINDB ----------
qlib.LEI = [lei("Decreto-Lei 4.657/1942 (LINDB), arts. 20 a 30, redação da Lei 13.655/2018", "arts. 20 a 30", P + "decreto-lei/del4657compilado.htm")]
Q("dadm_resp", "Segundo o art. 28 da LINDB, o agente público responderá pessoalmente por suas decisões ou opiniões técnicas em caso de:",
  "dolo ou erro grosseiro",
  [("qualquer erro, mesmo escusável", "O art. 28 exige dolo ou erro grosseiro."),
   ("culpa leve", "Culpa leve não basta."),
   ("mera divergência de interpretação", "Divergência interpretativa não gera responsabilidade pessoal nesse artigo."),
   ("somente se houver condenação criminal", "A regra do art. 28 independe de condenação criminal.")],
  ["Art. 28 da LINDB: o agente público responderá pessoalmente por suas decisões ou opiniões técnicas em caso de dolo ou erro grosseiro."],
  "LINDB art. 28: dolo ou erro grosseiro.", "A responsabilidade pessoal do agente.")

Q("dadm_atos", "Pelo art. 20 da LINDB, nas esferas administrativa, controladora e judicial, não se decidirá com base em valores jurídicos abstratos sem que sejam consideradas:",
  "as consequências práticas da decisão",
  [("apenas a opinião da imprensa", "O art. 20 exige as consequências práticas, não a opinião da imprensa."),
   ("apenas a tradição administrativa", "A norma exige consideração das consequências práticas."),
   ("o interesse do órgão julgador", "Não é critério legal."),
   ("somente o menor custo, sempre", "O custo não é o critério único; é a análise das consequências práticas.")],
  ["Art. 20 da LINDB: não se decidirá com base em valores jurídicos abstratos sem que sejam consideradas as consequências práticas da decisão.", "Parágrafo único: a motivação demonstrará a necessidade e a adequação da medida imposta, inclusive em face das possíveis alternativas."],
  "Valores abstratos exigem análise das consequências práticas.", "A exigência do art. 20.")

salvar()
