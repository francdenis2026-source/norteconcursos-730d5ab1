#!/usr/bin/env python3
"""Direito Constitucional: Emenda Constitucional 142/2026 (promulgada em 03/12/2026, DOU extra), segurança pública (art. 144, 144-A, 144-B).
Texto lido no Planalto em 04/12/2026: https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc142.htm
O Planalto não indica a PEC de origem. Não há questão sobre §§ 4º, 5º, 7º e 8º do art. 144 (não constam do texto da EC).
python3 scripts/content-const-2.py"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar, lei
qlib.LEI = [lei("Emenda Constitucional 142/2026 (altera o art. 144 e cria os arts. 144-A e 144-B da CF)", "arts. 1º a 6º da EC; CF arts. 144, 144-A e 144-B; ADCT arts. 139 e 140", "https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc142.htm")]
def Qs(t, q, right, wrongs, steps, dica, pede):
    w = [x if isinstance(x, tuple) else (x, "Não corresponde ao texto da EC 142/2026; veja a regra no gabarito.") for x in wrongs]
    Q(t, q, right, w, steps, dica, pede)
S = "const_seg"
Qs(S, "A Emenda Constitucional 142/2026, que alterou o art. 144 da CF e criou os arts. 144-A e 144-B, entrou em vigor:",
   "na data de sua publicação (art. 6º), em 3 de dezembro de 2026, em edição extra do Diário Oficial",
   ["180 dias após a publicação", "em 1º de janeiro de 2027", "um ano após a publicação", "somente após lei regulamentadora"],
   ["Art. 6º da EC 142/2026: a emenda entra em vigor na data de sua publicação.", "O texto do Planalto indica publicação no DOU de 3.12.2026, edição extra."], "EC 142/2026: vigência imediata (publicada em 03/12/2026).", "A vigência da EC 142/2026.")
Qs(S, "A EC 142/2026 revogou, no art. 144 da CF:",
   "o inciso III do caput (polícia ferroviária federal) e o § 3º",
   ["o § 4º (polícias civis)", "o inciso IV (polícias civis)", "o § 5º (polícias militares)", "o art. 144 inteiro"],
   ["Art. 5º da EC 142/2026: revoga o inciso III do caput do art. 144 e o § 3º do art. 144 da CF.", "A polícia ferroviária federal deixou de integrar o rol do art. 144 (os profissionais passam à Polícia Rodoviária Federal, art. 3º da EC)."], "Revogados: inciso III e § 3º (polícia ferroviária federal).", "O que a EC 142/2026 revogou.")
Qs(S, "Pelo art. 144, § 2º, da CF, na redação da EC 142/2026, a Polícia Rodoviária Federal, órgão permanente, organizado e mantido pela União e estruturado em carreira, destina-se ao patrulhamento ostensivo das:",
   "rodovias, ferrovias e hidrovias federais",
   ["rodovias federais, apenas", "rodovias estaduais e municipais", "fronteiras terrestres, apenas", "áreas urbanas dos municípios"],
   ["Art. 144, § 2º: a Polícia Rodoviária Federal destina-se, na forma da lei, ao patrulhamento ostensivo das rodovias, ferrovias e hidrovias federais.", "Os profissionais de segurança pública ferroviária passam aos quadros da PRF (art. 3º da EC 142/2026)."], "PRF: rodovias, ferrovias e hidrovias federais.", "A área de atuação da PRF após a EC 142.")
Qs(S, "O art. 144, § 2º-A, da CF (EC 142/2026) prevê que o emprego da Polícia Rodoviária Federal pode ser autorizado ou determinado pela União, entre outras situações:",
   "para proteger bens da União, para auxiliar órgãos estaduais e distritais a pedido dos governadores e em casos de calamidade ou desastre",
   ["para substituir as polícias civis, em qualquer caso", "para investigar crimes comuns em todo o território", "para aplicar penas aos presos", "somente em operações de guerra"],
   ["Art. 144, § 2º-A (incluído pela EC 142/2026): o emprego da PRF pode ser autorizado ou determinado pela União para proteger bens federais (I), auxiliar órgãos estaduais ou distritais a pedido dos governadores (II) e atuar em calamidade ou desastre (III)."], "PRF empregada pela União: bens federais, apoio a estados a pedido do governador, calamidade.", "O emprego da PRF no § 2º-A.")
Qs(S, "Segundo o art. 144, § 1º, I, da CF, a Polícia Federal apura infrações penais:",
   "contra a ordem política e social ou em detrimento de bens, serviços e interesses da União, e as de repercussão interestadual ou internacional",
   ["apenas as cometidas em território de um só Estado", "somente as militares", "apenas as contravenções penais", "somente os crimes de trânsito"],
   ["Art. 144, § 1º, I: a Polícia Federal apura infrações penais contra a ordem política e social ou em detrimento de bens, serviços e interesses da União (alínea a) e infrações de repercussão interestadual ou internacional (alínea b), conforme redação dada pela EC 142/2026."], "PF: ordem política e social, interesses da União e repercussão interestadual/internacional.", "A competência da Polícia Federal no § 1º, I.")
Qs(S, "A EC 142/2026 incluiu no art. 144 da CF a previsão de que as polícias penais federal, estaduais e distrital, órgãos civis de carreira, cabem:",
   "a custódia, a ordem e a disciplina e a segurança dos estabelecimentos penais",
   ["o policiamento ostensivo das ruas", "a investigação de infrações penais comuns", "a defesa civil", "o controle externo da atividade policial"],
   ["Art. 144, § 5º-A (redação da EC 142/2026): às polícias penais, órgãos civis de carreira, cabem a custódia, a ordem e a disciplina e a segurança dos estabelecimentos penais."], "Polícia penal: custódia, ordem, disciplina e segurança dos estabelecimentos penais.", "As atribuições das polícias penais.")
Qs(S, "O art. 144, § 6º, da CF (EC 142/2026) dispõe que as polícias militares e os corpos de bombeiros militares, além das polícias civis, das polícias penais e dos órgãos socioeducativos estaduais e distritais:",
   "subordinam-se aos Governadores dos Estados e do Distrito Federal",
   ["subordinam-se ao Ministério da Justiça", "subordinam-se aos Prefeitos", "subordinam-se ao Ministério Público", "são autônomos, sem qualquer subordinação"],
   ["Art. 144, § 6º (redação da EC 142/2026): as polícias militares e os corpos de bombeiros militares, forças auxiliares e reserva do Exército, juntamente com as polícias civis, as polícias penais e os órgãos socioeducativos estaduais e distritais, subordinam-se, aos Governadores dos Estados, do Distrito Federal e dos Territórios."], "Estaduais (inclui polícias civis): subordinados ao Governador.", "A subordinação das polícias estaduais.")
Qs(S, "Pelo art. 144, § 8º-A, da CF, os Municípios podem constituir polícias municipais civis, em carreira, para:",
   "policiamento ostensivo e comunitário, observados requisitos como a acreditação periódica pelo conselho estadual de segurança pública e a vedação de órgão municipal com atribuições sobrepostas",
   ["investigar crimes e exercer a polícia judiciária", "substituir as polícias civis estaduais", "cumprir penas de prisão", "atuar apenas em rodovias federais"],
   ["Art. 144, § 8º-A (incluído pela EC 142/2026): os Municípios podem constituir polícias municipais civis, em carreira, para policiamento ostensivo e comunitário, observados acreditação periódica pelo conselho estadual, requisitos de elegibilidade e a vedação de coexistência, no mesmo Município, de órgão municipal com atribuições sobrepostas."], "Polícia municipal civil: policiamento ostensivo e comunitário (não é polícia judiciária).", "A finalidade das polícias municipais.")
Qs(S, "As guardas municipais e as polícias municipais estão sujeitas, segundo o art. 144, § 8º-B, da CF, ao:",
   "controle externo do Ministério Público",
   ["controle exclusivo do Poder Executivo municipal, sem controle externo", "controle do Tribunal de Justiça apenas", "controle do Exército", "nenhum controle externo"],
   ["Art. 144, § 8º-B (incluído pela EC 142/2026): as guardas municipais e as polícias municipais estão sujeitas ao controle externo pelo Ministério Público.", "O art. 144, §§ 13 e 14, exige corregedorias com autonomia e ouvidorias autônomas."], "Guardas e polícias municipais: controle externo do MP.", "O controle externo das polícias municipais.")
Qs(S, "O Sistema Único de Segurança Pública (art. 144-A da CF) articula os órgãos de segurança pública em cooperação federativa e tem entre suas diretrizes:",
   "a atuação em força-tarefa intergovernamental ou interinstitucional, a interoperabilidade de sistemas, o compartilhamento de informações e a atuação articulada na produção e no intercâmbio de provas",
   ["a extinção das polícias estaduais", "a unificação de todas as polícias em um só órgão", "a proibição de compartilhar dados entre órgãos", "o fim do controle externo da atividade policial"],
   ["Art. 144-A, caput (incluído pela EC 142/2026): os órgãos de segurança pública articulam-se, em cooperação federativa, pelo Sistema Único de Segurança Pública, com diretrizes de força-tarefa (I), interoperabilidade de sistemas (II), compartilhamento de informações (III) e atuação articulada na produção e intercâmbio de provas e informações (IV).", "§ 1º: os atos funcionais dos integrantes de força-tarefa valem em todo o território de atuação."], "SUSP: força-tarefa, interoperabilidade, compartilhamento de informações, provas.", "As diretrizes do SUSP.")
Qs(S, "A investidura em cargos de segurança pública e de inteligência exige, segundo o art. 144-A, § 3º, da CF, requisitos especiais, como:",
   "pesquisa social e exame psicológico, na forma da lei",
   ["apenas a idade mínima de 25 anos", "somente a prova de títulos", "somente a indicação política", "nenhum requisito além do concurso"],
   ["Art. 144-A, § 3º (incluído pela EC 142/2026): a investidura em cargos de segurança pública e de inteligência exigirá requisitos especiais, como pesquisa social e exame psicológico, na forma da lei."], "Segurança pública e inteligência: pesquisa social e exame psicológico.", "Os requisitos especiais do art. 144-A, § 3º.")
Qs(S, "Pelo art. 144-A, § 5º, da CF, os órgãos dos incisos I a VI do caput do art. 144 (entre eles as polícias civis) devem, na forma da lei, prevenir e reprimir as infrações penais praticadas por:",
   "organizações criminosas e milícias privadas, e os crimes contra o meio ambiente",
   ["apenas contravenções penais", "somente crimes de trânsito", "apenas crimes contra a honra", "somente crimes eleitorais"],
   ["Art. 144-A, § 5º: os órgãos de segurança pública dos incisos I a VI do caput do art. 144 devem prevenir e reprimir infrações penais praticadas por organizações criminosas e milícias privadas e crimes contra o meio ambiente, na forma da lei."], "Art. 144-A, § 5º: organizações criminosas, milícias privadas e crimes ambientais.", "O dever do § 5º do art. 144-A.")
Qs(S, "O Sistema de Políticas Penais (art. 144-B da CF) é exercido, em cada ente federativo:",
   "pelo Poder Executivo, por meio da respectiva polícia penal, observado o art. 144, § 5º-A",
   ["pelo Ministério Público de cada Estado", "pela polícia civil de cada Estado", "pela Polícia Federal, exclusivamente", "pelos Municípios, exclusivamente"],
   ["Art. 144-B (incluído pela EC 142/2026): o Sistema de Políticas Penais reúne órgãos, instituições e políticas públicas de custódia, ordem, disciplina, correição, reeducação e integração social das pessoas apenadas, e cabe ao Poder Executivo de cada ente, por meio da respectiva polícia penal."], "Políticas penais: Executivo de cada ente, via polícia penal.", "Quem exerce o Sistema de Políticas Penais.")
Qs(S, "Segundo o art. 144, § 15, da CF, são competências comuns de todos os órgãos de segurança pública:",
   "encaminhar ao Judiciário os registros de infrações de menor potencial ofensivo, conduzir presos à autoridade de polícia judiciária e conduzir pessoa que descumpra medida cautelar",
   ["presidir inquéritos policiais", "decretar a prisão preventiva", "julgar infrações de menor potencial ofensivo", "promover a ação penal pública"],
   ["Art. 144, § 15 (EC 142/2026): competências comuns de todos os órgãos de segurança pública: I, encaminhar registros de infrações de menor potencial ofensivo ao Judiciário; II, conduzir presos à autoridade de polícia judiciária; III, conduzir pessoa que descumpra medida cautelar."], "Competências comuns: registro de menor potencial ofensivo, conduzir presos à polícia judiciária, conduzir quem descumpre cautelar.", "As competências do § 15.")
Qs(S, "O art. 144, § 12, da CF prevê a transferência obrigatória, aos Estados e ao Distrito Federal, de:",
   "50% dos recursos do Fundo Nacional de Segurança Pública e 50% do Fundo Penitenciário Nacional",
   ["10% de cada fundo", "100% dos fundos, sem exceção", "25% dos fundos, apenas aos Municípios", "nenhuma transferência obrigatória"],
   ["Art. 144, § 11: a União instituirá o Fundo Nacional de Segurança Pública e o Fundo Penitenciário Nacional. § 12: transferência obrigatória de 50% do FNSP e 50% do FUNPEN aos Estados e ao DF, ressalvadas as despesas de custeio e investimento do órgão executivo da política penitenciária nacional."], "Fundos: 50% do FNSP e 50% do FUNPEN para Estados e DF.", "A transferência obrigatória dos fundos.")
Qs(S, "O art. 140 do ADCT, incluído pela EC 142/2026, destina aos fundos do art. 144, § 11, da CF, a cada exercício, uma parcela do superávit financeiro do Fundo Social. Essa parcela e o cronograma são:",
   "10% do superávit, com aplicação em 1/3 ao ano a partir de 2027, atingindo a integralidade em 2029",
   ["50% do superávit, a partir de 2026", "5% do superávit, a partir de 2030", "100% do superávit, imediatamente", "nenhum percentual definido"],
   ["Art. 140 do ADCT: a cada exercício, 10% do superávit financeiro do Fundo Social, apurado até 31/12 do exercício anterior, será destinado aos fundos do § 11 do art. 144, de forma não reembolsável.", "§ 2º: aplicação à proporção de 1/3 ao ano a partir de 2027, atingindo a integralidade em 2029."], "ADCT 140: 10% do superávit do Fundo Social; 1/3 ao ano de 2027 a 2029.", "A destinação do art. 140 do ADCT.")
salvar()
