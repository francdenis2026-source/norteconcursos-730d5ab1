#!/usr/bin/env python3
"""Legislação Institucional (Oficial Investigador): Estatuto dos Servidores Públicos Civis do Acre (LC 39/1993).
Texto vigente lido no portal oficial Legisla-e da Assembleia Legislativa do Acre
(https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/6548) em 05/12/2026; só redações que aparecem sem ressalva.
Não há questão sobre estabilidade em anos nem estágio probatório (o texto da LC diverge da CF, art. 41).
python3 scripts/content-leginst-3.py"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar, lei
def Qs(t, q, right, wrongs, steps, dica, pede):
    w = [x if isinstance(x, tuple) else (x, "Não corresponde ao texto da lei; veja a regra no gabarito.") for x in wrongs]
    Q(t, q, right, w, steps, dica, pede)
E = "leginst_est"
def b(art): qlib.LEI = [lei("Lei Complementar Estadual nº 39/1993 (Estatuto dos Servidores Públicos Civis do Acre), portal Legisla-e", art, "https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/6548")]

b("arts. 5º a 8º")
Qs(E, "Entre os requisitos básicos para o ingresso no serviço público estadual (art. 6º da LC 39/1993), estão a idade mínima de:",
   "dezoito anos, a nacionalidade brasileira e a prévia aprovação em concurso público",
   ["vinte e um anos, sem exigência de concurso", "dezesseis anos, com autorização dos pais", "dezoito anos, dispensada a quitação eleitoral", "vinte e cinco anos, apenas para cargos de nível superior"],
   ["Art. 6º: nacionalidade brasileira; gozo dos direitos políticos; quitação com as obrigações militares e eleitorais; nível de escolaridade exigido; idade mínima de dezoito anos; aptidão física e mental; prévia aprovação em concurso público."], "Ingresso: 18 anos + nacionalidade brasileira + concurso.", "Os requisitos básicos de ingresso.")
Qs(E, "Segundo o art. 8º da LC 39/1993, é forma de provimento de cargo público:",
   "a reintegração",
   ["a licença-prêmio", "a suspensão", "a disponibilidade", "a progressão salarial"],
   ["Art. 8º: formas de provimento: nomeação, ascensão funcional, readaptação, reversão, reintegração, recondução e aproveitamento."], "Provimento: nomeação, ascensão, readaptação, reversão, reintegração, recondução, aproveitamento.", "O rol de formas de provimento.")
b("arts. 13 a 16")
Qs(E, "A posse em cargo público, no Estatuto dos Servidores do Acre, ocorre no prazo máximo de:",
   "trinta dias, contados da publicação do ato de provimento",
   ["três dias úteis da publicação", "quinze dias da publicação", "sessenta dias da publicação", "noventa dias da publicação"],
   ["Art. 14, § 1º: a posse ocorrerá no prazo máximo de trinta dias, contados da publicação do ato de provimento.", "§ 6º: será tornado sem efeito o ato de provimento se a posse não ocorrer nesse prazo."], "Posse: até 30 dias da publicação do ato.", "O prazo da posse.")
Qs(E, "O prazo máximo para o servidor empossado entrar em exercício, segundo o art. 16, § 1º, da LC 39/1993, é de:",
   "três dias úteis, contados da data da posse",
   ["trinta dias corridos da posse", "dez dias úteis da posse", "quinze dias corridos da publicação", "vinte e quatro horas da posse"],
   ["Art. 16, § 1º: é de três dias úteis o prazo máximo para o servidor entrar em exercício, contados da data da posse.", "§ 2º: será exonerado o servidor empossado que não entrar em exercício nesse prazo."], "Exercício: 3 dias úteis após a posse; senão, exoneração.", "O prazo do exercício.")
Qs(E, "A posse em cargo público depende, segundo o art. 15 da LC 39/1993, de:",
   "prévia inspeção médica oficial, só podendo ser empossado quem for julgado apto física e mentalmente",
   ["declaração de saúde assinada pelo próprio candidato", "aprovação do Conselho Superior em todos os casos", "apenas da apresentação do diploma", "nenhuma avaliação médica"],
   ["Art. 15: a posse dependerá de prévia inspeção médica oficial. Parágrafo único: só poderá ser empossado aquele que for julgado apto física e mentalmente."], "Posse: inspeção médica oficial prévia; só toma posse o apto.", "A exigência médica na posse.")
Qs(E, "Pelo art. 20 da LC 39/1993, o ocupante de cargo de provimento efetivo fica sujeito, salvo se a lei estabelecer duração diversa, a:",
   "quarenta horas semanais de trabalho",
   ["trinta horas semanais", "vinte horas semanais", "quarenta e quatro horas semanais", "sessenta horas semanais"],
   ["Art. 20: o ocupante de cargo de provimento efetivo fica sujeito a quarenta horas semanais de trabalho, salvo quando a lei estabelecer duração diversa."], "Jornada: 40 horas semanais (salvo lei diversa).", "A jornada de trabalho.")
b("arts. 31 a 38")
Qs(E, "A reintegração, no Estatuto dos Servidores do Acre, é a reinvestidura do servidor estável:",
   "no cargo anteriormente ocupado, quando invalidada a sua demissão por decisão administrativa ou judicial, com ressarcimento das vantagens",
   ["em cargo diferente, sem direito a vantagens", "no cargo ocupado, por decisão do chefe imediato apenas", "após aposentadoria por invalidez, qualquer que seja a causa", "somente em cargo em comissão"],
   ["Art. 31: a reintegração é a reinvestidura do servidor estável no cargo anteriormente ocupado, ou no cargo resultante de sua transformação, quando invalidada a sua demissão por decisão administrativa ou judicial, com ressarcimento de todas as vantagens."], "Reintegração: volta do estável ao cargo após demissão invalidada, com ressarcimento.", "O conceito de reintegração.")
Qs(E, "A disponibilidade, conforme o art. 33 da LC 39/1993, é o afastamento do servidor por motivo de extinção do cargo ou de declaração de sua desnecessidade:",
   "por prazo indeterminado, sem prejuízo do vencimento e das vantagens do cargo",
   ["por prazo máximo de seis meses, sem remuneração", "por trinta dias, com redução de vencimento", "como pena disciplinar", "somente para quem está em estágio probatório"],
   ["Art. 33: disponibilidade é o afastamento do servidor por motivo de extinção do seu cargo ou declarado a sua desnecessidade, por prazo indeterminado, sem prejuízo do vencimento e vantagens do cargo."], "Disponibilidade: extinção/desnecessidade do cargo, prazo indeterminado, com vencimento.", "O conceito de disponibilidade.")
Qs(E, "É causa de vacância do cargo público, segundo o art. 38 da LC 39/1993:",
   "a posse em outro cargo inacumulável",
   ["a licença para tratamento de saúde", "o gozo de férias", "a advertência por escrito", "a transferência de unidade de lotação"],
   ["Art. 38: a vacância decorrerá de exoneração, demissão, ascensão, readaptação, aposentadoria, posse em outro cargo inacumulável, falecimento e recondução."], "Vacância: exoneração, demissão, ascensão, readaptação, aposentadoria, posse em outro cargo inacumulável, falecimento, recondução.", "As hipóteses de vacância.")
b("art. 100 e art. 105")
Qs(E, "No Estatuto dos Servidores do Acre (art. 100), o servidor faz jus a férias de:",
   "trinta dias consecutivos, que podem ser acumuladas até o máximo de dois períodos, por necessidade de serviço",
   ["quinze dias por semestre, sem acumulação", "quarenta e cinco dias por ano", "vinte dias consecutivos, sempre indenizáveis", "trinta dias, acumuláveis sem limite"],
   ["Art. 100: o servidor fará jus a trinta dias consecutivos de férias, que podem ser acumuladas, até o máximo de dois períodos, no caso de necessidade de serviço, ressalvadas as hipóteses em que haja legislação específica."], "Férias: 30 dias; acumulam até 2 períodos por necessidade de serviço.", "O período e a acumulação de férias.")
Qs(E, "As férias do servidor somente poderão ser interrompidas, segundo o art. 103 da LC 39/1993, por motivo de:",
   "calamidade pública, comoção interna, convocação para júri, serviço militar ou eleitoral ou superior interesse público",
   ["conveniência pessoal do chefe imediato", "qualquer demanda ordinária do setor", "pedido de colega de trabalho", "simples ausência de substituto"],
   ["Art. 103: as férias somente poderão ser interrompidas por motivo de calamidade pública, comoção interna, convocação para júri, serviço militar ou eleitoral ou por motivo de superior interesse público."], "Interrupção de férias: só em hipóteses excepcionais do art. 103.", "Quando as férias podem ser interrompidas.")
Qs(E, "Entre as licenças que o art. 105 da LC 39/1993 prevê ao servidor está a licença:",
   "para tratar de interesses particulares",
   ["por infração disciplinar", "por abandono de cargo", "para cumprimento de pena de suspensão", "por desídia"],
   ["Art. 105: concede-se licença a tratamento de saúde; à gestante, adotante e paternidade; por acidente em serviço; por doença em pessoa da família; por afastamento do cônjuge; para o serviço militar; para atividade política; prêmio; para tratar de interesses particulares; para desempenho de mandato classista; para o servidor estudante; e para o servidor atleta."], "Licenças do art. 105: saúde, gestante/paternidade, acidente, família, cônjuge, militar, política, prêmio, interesses particulares, classista, estudante, atleta.", "O rol de licenças.")
b("art. 166")
Qs(E, "É dever do servidor, nos termos do art. 166 da LC 39/1993:",
   "cumprir as ordens superiores, exceto quando manifestamente ilegais",
   ["cumprir qualquer ordem superior, ainda que manifestamente ilegal", "recusar-se a prestar informações ao público, em todos os casos", "dispensar a assiduidade quando houver convocação extraordinária", "manter em segredo as irregularidades de que tiver ciência"],
   ["Art. 166, IV: cumprir as ordens superiores, exceto quando manifestamente ilegais.", "Art. 166, VI: levar ao conhecimento da autoridade superior as irregularidades de que tiver ciência em razão do cargo."], "Dever: cumprir ordens, salvo as manifestamente ilegais.", "Os deveres do servidor.")
Qs(E, "Entre os deveres do servidor previstos no art. 166 da LC 39/1993 está:",
   "levar ao conhecimento da autoridade superior as irregularidades de que tiver ciência em razão do cargo",
   ["omitir as irregularidades para preservar a repartição", "revelar sigilo de assunto da repartição quando solicitado por particular", "tratar os colegas com urbanidade, mas não o público", "comparecer ao serviço apenas em horário ordinário"],
   ["Art. 166, VI: levar ao conhecimento da autoridade superior as irregularidades de que tiver ciência em razão do cargo.", "Art. 166, VIII: guardar sigilo sobre assunto da repartição; XI: tratar com urbanidade as pessoas; X: ser assíduo e pontual, inclusive comparecendo em horário extraordinário, quando convocado."], "Dever de comunicar irregularidades à autoridade superior.", "O dever de comunicação.")
b("art. 167")
Qs(E, "É proibido ao servidor, segundo o art. 167 da LC 39/1993:",
   "valer-se do cargo para lograr proveito pessoal ou de outrem, em detrimento da dignidade da função pública",
   ["tratar o público com urbanidade", "cumprir ordens superiores legais", "comparecer ao serviço com assiduidade", "levar irregularidades ao conhecimento da autoridade"],
   ["Art. 167, IX: é proibido valer-se do cargo para lograr proveito pessoal ou de outrem, em detrimento da dignidade da função pública.", "As demais alternativas descrevem deveres (art. 166), e não proibições."], "Proibição: usar o cargo para proveito pessoal.", "As proibições do servidor.")
Qs(E, "Segundo o art. 167, X, da LC 39/1993, é proibido ao servidor participar de gerência ou administração de empresa privada, de sociedade civil ou exercer o comércio, exceto na qualidade de:",
   "acionista, cotista ou comanditário",
   ["administrador, em qualquer caso", "sócio-gerente com autorização do chefe imediato", "procurador da empresa", "diretor, se o horário for compatível"],
   ["Art. 167, X: é proibido participar de gerência ou administração de empresa privada, de sociedade civil ou exercer o comércio, exceto na qualidade de acionista, cotista ou comanditário."], "Vedado gerir empresa ou comerciar; permitido ser acionista, cotista ou comanditário.", "A exceção da proibição de gerência.")
Qs(E, "É proibido ao servidor, nos termos do art. 167, XII, da LC 39/1993:",
   "receber propina, comissão, presente ou vantagem de qualquer espécie, em razão de suas atribuições",
   ["aceitar elogio verbal do público", "receber o próprio vencimento", "prestar informações ao público", "atender ordens legais"],
   ["Art. 167, XII: é proibido receber propina, comissão, presente ou vantagem de qualquer espécie, em razão de suas atribuições.", "A demissão por infringência do art. 167, XII, impede o retorno ao serviço público estadual (art. 187, parágrafo único)."], "Proibido receber propina, comissão, presente ou vantagem em razão do cargo.", "A vedação a vantagens indevidas.")
Qs(E, "O assédio moral no ambiente de trabalho é proibido ao servidor pelo art. 167 da LC 39/1993 (inciso XX, incluído pela LC 377/2020). Segundo o texto, a reincidência nessa prática é causa de:",
   "demissão (art. 182, XIV)",
   ["simples advertência verbal", "arquivamento automático", "multa em dinheiro apenas", "perdão da falta"],
   ["Art. 167, XX: é proibido praticar assédio moral no ambiente de trabalho.", "Art. 182, XIV: a demissão será aplicada na reincidência de prática de assédio moral."], "Assédio moral: proibição (art. 167, XX); reincidência leva à demissão (art. 182, XIV).", "A consequência da reincidência do assédio moral.")
b("arts. 171 a 176")
Qs(E, "No regime do Estatuto dos Servidores do Acre, as sanções civis, penais e administrativas decorrentes do exercício irregular das atribuições:",
   "podem cumular-se, sendo independentes entre si",
   ["são excludentes entre si", "só se aplicam se houver condenação criminal", "dependem sempre de ação popular", "prescrevem em trinta dias"],
   ["Art. 171: o servidor responde civil, penal e administrativamente pelo exercício irregular de suas atribuições.", "Art. 175: as sanções civis, penais e administrativas poderão cumular-se, sendo independentes entre si."], "Responsabilidades civil, penal e administrativa: cumuláveis e independentes (art. 175).", "A relação entre as esferas.")
Qs(E, "Pelo art. 176 da LC 39/1993, a responsabilidade civil-administrativa do servidor é afastada no caso de absolvição criminal que:",
   "negue a existência do fato ou sua autoria",
   ["reconheça apenas a insuficiência de provas", "decorra de prescrição", "seja proferida em qualquer circunstância", "seja posterior à demissão"],
   ["Art. 176: a responsabilidade civil-administrativa do servidor será afastada no caso de absolvição criminal que negue a existência do fato ou sua autoria."], "Absolvição que nega fato ou autoria afasta a responsabilidade civil-administrativa.", "O reflexo da absolvição criminal.")
b("arts. 177 a 182")
Qs(E, "São penalidades disciplinares previstas no art. 177 da LC 39/1993:",
   "advertência, suspensão, demissão, cassação de aposentadoria ou disponibilidade, destituição de cargo em comissão e de função gratificada",
   ["somente advertência e demissão", "multa, prisão administrativa e censura pública", "rebaixamento e perda de classe", "suspensão e remoção compulsória, apenas"],
   ["Art. 177: advertência; suspensão; demissão; cassação de aposentadoria ou disponibilidade; destituição de cargo em comissão; destituição de função gratificada."], "Penalidades: advertência, suspensão, demissão, cassação, destituição de cargo e de função.", "O rol de penalidades.")
Qs(E, "Na aplicação das penalidades disciplinares, o art. 178 da LC 39/1993 manda considerar:",
   "a natureza e a gravidade da infração, os danos ao serviço, as circunstâncias agravantes ou atenuantes e os antecedentes funcionais",
   ["apenas o cargo ocupado", "somente a opinião do chefe imediato", "unicamente o tempo de serviço", "exclusivamente a vontade do infrator"],
   ["Art. 178: na aplicação das penalidades serão consideradas a natureza e a gravidade da infração cometida, os danos que dela provierem para o serviço, as circunstâncias agravantes ou atenuantes e os antecedentes funcionais."], "Dosimetria: natureza, gravidade, danos, agravantes/atenuantes, antecedentes.", "Os critérios para aplicar a penalidade.")
Qs(E, "A pena de suspensão, segundo o art. 180 da LC 39/1993, não pode exceder:",
   "noventa dias",
   ["trinta dias", "sessenta dias", "cento e vinte dias", "cento e oitenta dias"],
   ["Art. 180: a suspensão será aplicada em caso de reincidência das faltas punidas com advertência e de violação das demais proibições que não tipifiquem infração sujeita a demissão, não podendo exceder de noventa dias."], "Suspensão: até 90 dias.", "O limite da suspensão.")
Qs(E, "Os registros das penalidades de advertência e de suspensão são cancelados, segundo o art. 181 da LC 39/1993, após o decurso de, respectivamente:",
   "três e cinco anos de efetivo exercício, se o servidor não praticar nova infração disciplinar",
   ["seis meses e um ano", "um e dois anos", "cinco e dez anos", "dois e quatro anos"],
   ["Art. 181: as penalidades de advertência e de suspensão terão seus registros cancelados, após o decurso de três e cinco anos de efetivo exercício, respectivamente, se o servidor não houver, nesse período, praticado nova infração disciplinar.", "Parágrafo único: o cancelamento não surtirá efeitos retroativos."], "Cancelamento do registro: advertência 3 anos; suspensão 5 anos.", "Os prazos de cancelamento dos registros.")
Qs(E, "Constitui causa de demissão, conforme o art. 182 da LC 39/1993:",
   "o abandono de cargo",
   ["a primeira ausência justificada", "a licença-prêmio", "o exercício regular de férias", "a progressão funcional"],
   ["Art. 182: a demissão será aplicada, entre outros casos, por crime contra a Administração Pública, abandono de cargo, inassiduidade habitual, improbidade administrativa, corrupção e acumulação ilegal de cargos."], "Demissão: crime contra a Administração, abandono, inassiduidade habitual, improbidade, corrupção…", "As causas de demissão.")
b("arts. 187 a 189")
Qs(E, "Configura abandono de cargo, nos termos do art. 188 da LC 39/1993:",
   "a ausência intencional do servidor ao serviço por mais de trinta dias consecutivos",
   ["a ausência por três dias úteis", "a falta por sessenta dias intercalados em doze meses", "a ausência justificada por atestado médico", "qualquer atraso ao expediente"],
   ["Art. 188: configura abandono de cargo a ausência intencional do servidor ao serviço por mais de trinta dias consecutivos.", "A falta por sessenta dias intercalados em doze meses é a inassiduidade habitual (art. 189)."], "Abandono de cargo: mais de 30 dias consecutivos, intencional.", "O conceito de abandono de cargo.")
Qs(E, "Entende-se por inassiduidade habitual, segundo o art. 189 da LC 39/1993:",
   "a falta ao serviço, sem causa justificada, por sessenta dias intercalados, durante o período de doze meses",
   ["a falta por mais de trinta dias consecutivos", "três atrasos no mesmo mês", "qualquer falta justificada por doença", "a falta de cinco dias seguidos"],
   ["Art. 189: entende-se por inassiduidade habitual a falta ao serviço, sem causa justificada, por sessenta dias intercalados, durante o período de doze meses."], "Inassiduidade habitual: 60 dias intercalados em 12 meses, sem justificativa.", "O conceito de inassiduidade habitual.")
Qs(E, "O servidor demitido por infringência do art. 167, incisos IX, XII e XVI, da LC 39/1993 (proveito pessoal do cargo, propina e uso de recursos da repartição em serviços particulares):",
   "não poderá retornar ao serviço público estadual",
   ["poderá ser nomeado de novo no dia seguinte", "fica impedido por apenas seis meses", "fica impedido por um ano", "volta ao cargo após cinco anos, automaticamente"],
   ["Art. 187, parágrafo único: não poderá retornar ao serviço público estadual o servidor demitido ou destituído por infringência do art. 167, incisos IX, XII e XVI.", "Para outras infrações listadas no caput do art. 187, a incompatibilização é de cinco anos."], "IX, XII e XVI: vedação definitiva de retorno ao serviço público estadual.", "A consequência da demissão por infrações graves.")
b("art. 193")
Qs(E, "A ação disciplinar prescreve, segundo o art. 193 da LC 39/1993, em cinco anos para infrações puníveis com demissão, em dois anos para a suspensão e em:",
   "cento e oitenta dias, para a advertência",
   ["um ano, para a advertência", "três anos, para a advertência", "trinta dias, para a advertência", "cinco anos, para a advertência"],
   ["Art. 193: a ação disciplinar prescreverá em cinco anos (demissão, cassação, destituição de cargo em comissão); em dois anos (suspensão); em cento e oitenta dias (advertência).", "§ 1º: o prazo começa a contar da data em que o fato se tornou conhecido. § 3º: a abertura de sindicância ou de PAD interrompe a prescrição."], "Prescrição: demissão 5 anos; suspensão 2 anos; advertência 180 dias.", "Os prazos prescricionais.")
Qs(E, "Pelo art. 193 da LC 39/1993, a abertura de sindicância ou a instauração de processo administrativo disciplinar:",
   "interrompe a prescrição, até a decisão final proferida por autoridade competente",
   ["não produz efeito sobre a prescrição", "suspende a prescrição por trinta dias", "extingue a punibilidade", "reinicia o prazo no ato de abertura sem limite"],
   ["Art. 193, § 3º: a abertura de sindicância ou a instauração de processo administrativo disciplinar interrompe a prescrição, até a decisão final proferida por autoridade competente.", "§ 4º: interrompido o curso, o prazo começa a contar a partir do dia em que cessar a interrupção."], "Sindicância ou PAD interrompe a prescrição.", "O efeito da apuração sobre a prescrição.")
b("arts. 194 a 207")
Qs(E, "Pelo art. 194 da LC 39/1993, a autoridade que tiver ciência de irregularidade no serviço público:",
   "é obrigada a promover a sua apuração imediata, mediante sindicância ou processo administrativo disciplinar, assegurada ao acusado ampla defesa",
   ["pode arquivar a notícia sem apuração", "deve esperar condenação criminal", "só apura se houver denúncia anônima", "deve aguardar o fim do estágio probatório do acusado"],
   ["Art. 194: a autoridade que tiver ciência de irregularidade no serviço público é obrigada a promover a sua apuração imediata, mediante sindicância ou processo administrativo disciplinar, assegurada ao acusado ampla defesa."], "Irregularidade: apuração imediata e obrigatória, com ampla defesa.", "O dever de apurar.")
Qs(E, "As denúncias sobre irregularidades são objeto de apuração, segundo o art. 195 da LC 39/1993, desde que:",
   "contenham a identificação e o endereço do denunciante e sejam formuladas por escrito, confirmada a autenticidade",
   ["sejam anônimas e verbais", "venham sempre do Ministério Público", "sejam feitas por três servidores", "sejam publicadas em jornal"],
   ["Art. 195: as denúncias sobre irregularidades serão objeto de apuração, desde que contenham a identificação e o endereço do denunciante e sejam formuladas por escrito, confirmada a autenticidade."], "Denúncia: por escrito, com identificação e endereço do denunciante.", "Os requisitos da denúncia.")
Qs(E, "Da sindicância poderá resultar, nos termos do art. 196 da LC 39/1993:",
   "arquivamento, advertência ou suspensão de até trinta dias, ou instauração de processo administrativo disciplinar",
   ["demissão, diretamente", "cassação de aposentadoria", "suspensão de até noventa dias", "destituição de cargo em comissão, diretamente"],
   ["Art. 196: da sindicância poderá resultar arquivamento do processo; aplicação de advertência ou suspensão de até trinta dias; e instauração de processo administrativo disciplinar."], "Sindicância: arquivamento, advertência, suspensão até 30 dias ou PAD.", "Os resultados possíveis da sindicância.")
Qs(E, "O processo administrativo disciplinar é obrigatório, segundo o art. 197 da LC 39/1993, quando o ilícito ensejar:",
   "suspensão por mais de trinta dias, demissão, cassação de aposentadoria ou disponibilidade ou destituição do cargo em comissão",
   ["advertência por escrito", "suspensão de até quinze dias", "arquivamento da denúncia", "qualquer penalidade, inclusive advertência verbal"],
   ["Art. 197: sempre que o ilícito ensejar suspensão por mais de trinta dias, demissão, cassação de aposentadoria ou disponibilidade, ou destituição do cargo em comissão, será obrigatória a instauração de PAD."], "PAD obrigatório: suspensão > 30 dias, demissão, cassação, destituição.", "Quando o PAD é obrigatório.")
Qs(E, "Como medida cautelar, a autoridade instauradora do PAD pode determinar o afastamento do servidor do exercício do cargo (art. 198 da LC 39/1993) pelo prazo de até:",
   "sessenta dias, sem prejuízo da remuneração",
   ["trinta dias, sem remuneração", "noventa dias, com metade da remuneração", "cento e oitenta dias, sem remuneração", "quinze dias, com perda do cargo"],
   ["Art. 198: o afastamento será de até sessenta dias, sem prejuízo da remuneração, para que o servidor não influa na apuração.", "Parágrafo único: o afastamento poderá ser prorrogado por igual prazo, findo o qual cessarão os seus efeitos, ainda que não concluído o processo."], "Afastamento preventivo: até 60 dias (+60), sem prejuízo da remuneração.", "O prazo do afastamento preventivo.")
Qs(E, "O prazo para conclusão da sindicância, segundo o art. 202 da LC 39/1993, não excederá trinta dias, contados da publicação do ato, admitida a sua prorrogação:",
   "por igual prazo, quando as circunstâncias o exigirem",
   ["por até cento e oitenta dias", "por tempo indeterminado", "por mais cinco dias apenas", "sem possibilidade de prorrogação"],
   ["Art. 202: o prazo para conclusão da sindicância não excederá a trinta dias, contados da data da publicação do ato que determinar a apuração dos fatos, admitida a sua prorrogação por igual prazo, quando as circunstâncias o exigirem."], "Sindicância: 30 dias, prorrogáveis por igual prazo.", "O prazo da sindicância.")
Qs(E, "A comissão do processo administrativo disciplinar é composta, segundo o art. 203 da LC 39/1993, por:",
   "três servidores estáveis, hierarquicamente iguais, equivalentes ou superiores ao indiciado, que a autoridade designa, indicando entre eles o presidente",
   ["um único servidor em estágio probatório", "cinco membros, todos do Ministério Público", "dois servidores comissionados", "o próprio chefe imediato do acusado"],
   ["Art. 203: o PAD será conduzido por uma comissão composta de três servidores estáveis, hierarquicamente iguais, equivalentes ou superiores ao indiciado, designados pela autoridade competente, que indicará entre eles seu presidente."], "Comissão de PAD: 3 servidores estáveis, de hierarquia igual ou superior à do indiciado.", "A composição da comissão.")
Qs(E, "Segundo o art. 207 da LC 39/1993, o PAD não excederá sessenta dias, contados da publicação do ato que constituiu a comissão, admitida sua prorrogação:",
   "por igual prazo, quando as circunstâncias o exigirem",
   ["por até um ano", "por trinta dias apenas", "sem limite", "por noventa dias obrigatórios"],
   ["Art. 207: o prazo para a conclusão do PAD não excederá sessenta dias, contados da data de publicação do ato que constituiu a comissão, admitida a sua prorrogação por igual prazo, quando as circunstâncias o exigirem."], "PAD: 60 dias, prorrogáveis por igual prazo.", "O prazo do PAD.")
Qs(E, "Pelo art. 206 da LC 39/1993, o processo administrativo disciplinar se desenvolve nas seguintes fases:",
   "instauração; instrução, defesa e relatório; julgamento",
   ["denúncia, sentença e apelação", "sindicância, sorteio e execução", "instrução, aposentadoria e arquivamento", "defesa prévia, tréplica e recurso ao STF"],
   ["Art. 206: I, instauração, com a publicação do ato que constituiu a comissão; II, instrução, defesa e relatório; III, julgamento."], "PAD: instauração → instrução, defesa e relatório → julgamento.", "As fases do PAD.")
Qs(E, "O servidor que responder a PAD só poderá ser exonerado a pedido, ou aposentado voluntariamente, segundo o art. 225 da LC 39/1993:",
   "após a conclusão do processo e o cumprimento da penalidade, acaso aplicada",
   ["a qualquer momento, sem restrição", "após dez dias da instauração", "somente se o presidente da comissão autorizar", "depois de um ano do julgamento"],
   ["Art. 225: o servidor que responder a PAD só poderá ser exonerado a pedido, ou aposentado voluntariamente, após a conclusão do processo e o cumprimento da penalidade, acaso aplicada."], "Quem responde a PAD só sai (exoneração a pedido/aposentadoria voluntária) depois do fim do processo.", "A restrição à exoneração durante o PAD.")
Qs(E, "A revisão do processo administrativo disciplinar pode ser feita, segundo o art. 227 da LC 39/1993:",
   "a qualquer tempo, a pedido ou de ofício, quando se aduzirem fatos novos ou circunstâncias que possam justificar a inocência do punido ou a inadequação da penalidade",
   ["somente em até trinta dias da decisão", "apenas por alegação de injustiça da pena", "somente por decisão judicial", "uma única vez em cinco anos"],
   ["Art. 227: o PAD poderá ser revisto, a qualquer tempo, a pedido ou de ofício, quando se aduzirem fatos novos ou circunstâncias suscetíveis de justificar a inocência do punido ou a inadequação da penalidade aplicada.", "Art. 229: a simples alegação de injustiça da penalidade não constitui fundamento para a revisão. Art. 228: o ônus da prova cabe ao requerente."], "Revisão: a qualquer tempo, com fatos novos; ônus da prova do requerente.", "Os requisitos da revisão do PAD.")
salvar()
