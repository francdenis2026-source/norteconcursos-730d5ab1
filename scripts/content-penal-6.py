#!/usr/bin/env python3
"""Lei 15.358/2026 (Marco Legal do Combate ao Crime Organizado, Lei Raul Jungmann), de 24/03/2026. Texto lido por inteiro no Planalto em 04/12/2026:
https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/Lei/L15358.htm  (vigência na publicação, art. 44; vetados: art. 2º, § 3º, art. 33 inc. II do art. 91 do CP e art. 43).
python3 scripts/content-penal-6.py"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar, lei
qlib.LEI = [lei("Lei 15.358/2026 (Marco Legal do Combate ao Crime Organizado)", "arts. 1º a 44", "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/Lei/L15358.htm")]
def Qs(q, right, wrongs, steps, dica, pede, t="penal_leis"):
    w = [x if isinstance(x, tuple) else (x, "Não corresponde ao texto da Lei 15.358/2026; veja a regra no gabarito.") for x in wrongs]
    Q(t, q, right, w, steps, dica, pede)
Qs("O crime de domínio social estruturado (art. 2º da Lei 15.358/2026), praticado por integrante de organização criminosa ultraviolenta, grupo paramilitar ou milícia privada, tem pena de:",
   "reclusão de 20 a 40 anos, sem prejuízo das sanções por ameaça, violência ou outros crimes",
   ["reclusão de 12 a 20 anos e multa", "reclusão de 6 a 20 anos", "detenção de 1 a 4 anos", "reclusão de 2 a 8 anos"],
   ["Art. 2º: pratica o crime o integrante de organização criminosa ultraviolenta, grupo paramilitar ou milícia privada que realize uma das condutas dos incisos I a X (controle territorial, uso de armas, barricadas contra a polícia, controle de atividade econômica etc.). Pena: reclusão de 20 a 40 anos."], "Domínio social estruturado: reclusão de 20 a 40 anos.", "A pena do art. 2º.")
Qs("Para a Lei 15.358/2026, considera-se organização criminosa ultraviolenta (facção criminosa) o agrupamento de:",
   "3 ou mais pessoas que emprega violência, grave ameaça ou coação para impor controle territorial ou social, entre outras finalidades",
   ["2 ou mais pessoas, sem violência", "10 ou mais pessoas, apenas", "qualquer pessoa jurídica", "apenas servidores públicos"],
   ["Art. 2º, § 2º: organização criminosa ultraviolenta, denominada facção criminosa, é o agrupamento de 3 ou mais pessoas que emprega violência, grave ameaça ou coação para impor controle territorial ou social, entre outras finalidades."], "Facção ultraviolenta: 3 ou mais pessoas + violência para controle territorial ou social.", "O conceito do art. 2º, § 2º.")
Qs("Os crimes de domínio social estruturado (art. 2º da Lei 15.358/2026) são insuscetíveis de:",
   "anistia, graça, indulto, fiança e livramento condicional",
   ["apenas fiança", "apenas anistia", "somente livramento condicional", "nenhuma dessas vedações"],
   ["Art. 2º, § 4º: os crimes do artigo são insuscetíveis de anistia, graça, indulto, fiança e livramento condicional."], "Art. 2º: sem anistia, graça, indulto, fiança e livramento condicional.", "As vedações do art. 2º, § 4º.")
Qs("Havendo indícios concretos de liderança ou de núcleo de comando da organização, a pena ou a custódia cautelar (art. 2º, § 7º, da Lei 15.358/2026) deve ser cumprida:",
   "obrigatoriamente em estabelecimento penal federal de segurança máxima, nos termos da Lei 11.671/2008",
   ["em delegacia comum, sempre", "em prisão domiciliar", "em qualquer unidade estadual, a critério do preso", "em regime aberto"],
   ["Art. 2º, § 7º: havendo indícios concretos de liderança ou núcleo de comando, a pena ou a custódia é cumprida obrigatoriamente em estabelecimento penal federal de segurança máxima, nos termos da Lei 11.671/2008."], "Lideranças: presídio federal de segurança máxima.", "O local de cumprimento para lideranças.")
Qs("A prática dos crimes do art. 2º da Lei 15.358/2026, segundo o seu § 9º:",
   "é causa suficiente para a decretação de prisão preventiva",
   ["impede a prisão preventiva", "exige sempre a prisão domiciliar", "só autoriza prisão temporária", "não tem relação com a prisão cautelar"],
   ["Art. 2º, § 9º: a prática dos crimes previstos neste artigo é causa suficiente para a decretação da prisão preventiva."], "Domínio social estruturado: causa suficiente para preventiva.", "O efeito prisional do § 9º.")
Qs("O crime de favorecimento ao domínio social estruturado (art. 3º da Lei 15.358/2026), que pune, por exemplo, quem promove, funda, adere ou apoia a organização ou cede local para ela, tem pena de:",
   "reclusão de 12 a 20 anos e multa",
   ["reclusão de 20 a 40 anos", "reclusão de 1 a 3 anos", "detenção de 6 meses a 2 anos", "reclusão de 6 a 10 anos"],
   ["Art. 3º: favorecimento ao domínio social estruturado. Pena: reclusão de 12 a 20 anos e multa, aplicando-se os §§ 4º a 8º do art. 2º."], "Favorecimento: reclusão de 12 a 20 anos e multa.", "A pena do art. 3º.")
Qs("Os crimes do art. 2º (caput e §§ 1º e 3º) e do art. 3º da Lei 15.358/2026 são:",
   "hediondos, para todos os fins, e formas especiais de organização criminosa (aplicando-se, no que couber, a Lei 12.850/2013)",
   ["crimes comuns, sem qualquer tratamento especial", "contravenções penais", "crimes de menor potencial ofensivo", "somente crimes militares"],
   ["Art. 4º: os crimes são hediondos, para todos os fins. Parágrafo único: as condutas são formas especiais de organização criminosa, aplicando-se, no que couber, a Lei 12.850/2013 e o art. 288-A do CP.", "O art. 34 acrescentou o inciso VIII ao parágrafo único do art. 1º da Lei 8.072/1990."], "Domínio social estruturado e favorecimento: hediondos.", "A natureza dos crimes do art. 4º.")
Qs("O inquérito policial referente aos crimes da Lei 15.358/2026 deve ser concluído, segundo o art. 5º, em:",
   "90 dias, se o indiciado estiver preso, e 270 dias, se estiver solto, prorrogáveis por igual período",
   ["10 dias, se preso, e 30 dias, se solto", "30 dias, se preso, e 90 dias, se solto", "15 dias, prorrogáveis por mais 15", "um ano, qualquer que seja a situação"],
   ["Art. 5º: o inquérito será concluído em 90 dias, se o indiciado estiver preso, e em 270 dias, se estiver solto, prorrogável por igual período.", "§ 4º: o descumprimento dos prazos não gera relaxamento automático da prisão."], "Inquérito (Lei 15.358): 90 dias preso; 270 dias solto.", "Os prazos do inquérito.")
Qs("Segundo o art. 5º, § 4º, da Lei 15.358/2026, o descumprimento dos prazos do inquérito:",
   "não gera relaxamento automático da prisão",
   ["relaxa automaticamente a prisão", "anula todo o inquérito", "extingue a punibilidade", "obriga o arquivamento imediato"],
   ["Art. 5º, § 4º: o descumprimento dos prazos previstos neste artigo não gera relaxamento automático da prisão."], "Estouro do prazo do inquérito: sem relaxamento automático.", "O efeito do descumprimento do prazo.")
Qs("Entre as medidas assecuratórias do art. 9º da Lei 15.358/2026 estão o sequestro, o arresto e o bloqueio de bens, inclusive ativos digitais e bens no exterior, bem como:",
   "a proibição de Pix e de operações com criptoativos sem autorização judicial expressa, e a comunicação obrigatória ao Coaf, ao Banco Central, à CVM, à Susep e à Receita Federal",
   ["apenas a prisão do investigado", "somente a apreensão de passaporte", "apenas a multa administrativa", "nenhuma medida patrimonial"],
   ["Art. 9º, I a X: sequestro, arresto, bloqueio ou indisponibilidade de bens (inclusive ativos digitais e no exterior); suspensão de atividades econômicas; bloqueio de acesso a sistemas financeiros e plataformas; proibição de Pix e de cripto sem autorização judicial expressa; comunicação ao Coaf, BC, CVM, Susep e Receita; afastamento do cargo, com remuneração; proibição de saída do país e apreensão de passaporte; inidoneidade cautelar para contratar com o poder público."], "Assecuratórias: bloqueio de bens, Pix/cripto, comunicação ao Coaf etc.", "Medidas assecuratórias do art. 9º.")
Qs("O investigado atingido pelas medidas assecuratórias do art. 9º da Lei 15.358/2026 tem prazo para demonstrar a origem lícita dos bens de:",
   "10 dias",
   ["24 horas", "5 dias", "30 dias", "90 dias"],
   ["Art. 9º, § 6º: prazo de 10 dias para provar a origem lícita. § 7º: liberação se comprovada a origem lícita, exceto armas. § 12: devolução em 3 dias úteis, com juros, se absolvido."], "Prova da origem lícita: 10 dias. Devolução se absolvido: 3 dias úteis.", "O prazo do art. 9º, § 6º.")
Qs("Como medida cautelar sobre pessoa jurídica beneficiada por organização criminosa, o art. 10 da Lei 15.358/2026 prevê a intervenção judicial, e o interventor é nomeado por:",
   "6 meses, prorrogáveis por períodos iguais e sucessivos",
   ["5 dias, improrrogáveis", "30 dias, improrrogáveis", "10 anos", "prazo indeterminado, sem prestação de contas"],
   ["Art. 10, § 3º: o interventor atua por 6 meses, prorrogáveis por períodos iguais e sucessivos. §§ 5º a 7º: suspensão de contratos públicos e prestação de contas trimestral."], "Intervenção em pessoa jurídica: 6 meses, prorrogáveis.", "O prazo do interventor.")
Qs("Após o trânsito em julgado, a Lei 15.358/2026 (art. 11) prevê, entre as medidas definitivas, o confisco ampliado de bens incompatíveis com a renda declarada nos:",
   "5 anos anteriores",
   ["30 dias anteriores", "10 dias anteriores", "20 anos anteriores", "últimos 6 meses"],
   ["Art. 11, II: confisco ampliado de bens incompatíveis com a renda declarada nos 5 anos anteriores.", "Art. 11, VI: proibição de contratar com o poder público por 12 a 15 anos."], "Confisco ampliado: 5 anos anteriores; proibição de contratar: 12 a 15 anos.", "O período do confisco ampliado.")
Qs("A ação civil autônoma de perdimento de bens prevista no art. 12 da Lei 15.358/2026 é:",
   "imprescritível, e a perda ocorre sem indenização",
   ["prescritível em 1 ano", "prescritível em 5 anos", "dependente de condenação criminal prévia", "só cabível contra pessoas jurídicas"],
   ["Art. 12: ação civil autônoma de perdimento de bens, sem indenização. § 2º: perda de valor equivalente quando os bens não forem encontrados ou estiverem no exterior. § 3º: a ação é imprescritível."], "Perdimento civil: imprescritível e sem indenização.", "A prescritibilidade da ação do art. 12.")
Qs("O colaborador (terceiro não réu) que contribuir para a ação de perdimento (art. 28 da Lei 15.358/2026) pode receber retribuição de até:",
   "5% do produto da liquidação, fixada na sentença",
   ["50% do produto da liquidação", "1% do salário mínimo", "100% dos bens", "nenhuma retribuição"],
   ["Art. 28: a retribuição ao colaborador, terceiro não réu, é de até 5% do produto da liquidação, fixada na sentença."], "Colaborador não réu: até 5% do produto da liquidação.", "O limite da retribuição do art. 28.")
Qs("A Lei 15.358/2026 incluiu no Código Penal o art. 121, § 2º-D. O homicídio doloso praticado por integrante de organização criminosa ultraviolenta, grupo paramilitar ou milícia privada tem pena de:",
   "reclusão de 20 a 40 anos",
   ["reclusão de 6 a 20 anos", "reclusão de 12 a 30 anos", "detenção de 1 a 3 anos", "reclusão de 8 a 16 anos"],
   ["Art. 33 da Lei 15.358/2026, que altera o Código Penal: art. 121, § 2º-D, homicídio doloso por integrante: reclusão de 20 a 40 anos. Art. 129, § 3º-A, lesão grave: reclusão de 20 a 40 anos."], "Homicídio por integrante (art. 121, § 2º-D): 20 a 40 anos.", "A pena do art. 121, § 2º-D.")
Qs("Pela Lei 15.358/2026, no roubo cometido por integrante de organização criminosa ultraviolenta ou milícia (art. 157, § 4º, do CP), a pena é:",
   "triplicada, desprezadas as demais causas de aumento",
   ["reduzida à metade", "aumentada de um sexto", "convertida em multa", "mantida, sem qualquer alteração"],
   ["Art. 33 da Lei 15.358/2026: art. 157, § 4º, do CP: pena em triplo, desprezadas as demais causas de aumento, no roubo por integrante. Se há morte (§ 5º): reclusão de 20 a 40 anos e multa. Extorsão (art. 158, § 4º): pena também triplicada."], "Roubo por integrante de facção ou milícia: pena em triplo.", "O efeito do art. 157, § 4º.")
Qs("A Lei 15.358/2026 (art. 36) acrescentou o art. 40-A à Lei de Drogas (Lei 11.343/2006), segundo o qual as penas dos arts. 33 a 37, quando o crime for praticado por integrante dessas organizações, são aplicadas:",
   "em dobro",
   ["pela metade", "reduzidas de um terço", "sem alteração", "substituídas por multa"],
   ["Art. 36 da Lei 15.358/2026: inclui o art. 40-A na Lei 11.343/2006: as penas dos arts. 33 a 37 são aplicadas em dobro se o crime for praticado por integrante. Se houver arma de fogo, aplica-se o concurso material."], "Drogas por integrante de facção: pena em dobro (art. 40-A).", "O efeito do art. 40-A da Lei 11.343.")
Qs("A Lei 15.358/2026 entrou em vigor:",
   "na data de sua publicação (art. 44), sendo datada de 24 de março de 2026",
   ["180 dias após a publicação", "em 1º de janeiro de 2027", "um ano após a publicação", "somente após regulamentação"],
   ["Art. 44: esta Lei entra em vigor na data de sua publicação. A lei é datada de 24 de março de 2026 (DOU de 25.3.2026)."], "Lei 15.358/2026: vigência imediata.", "A vigência da lei.")
salvar()
