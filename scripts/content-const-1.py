#!/usr/bin/env python3
"""Direito Constitucional (Oficial Investigador): direitos e garantias fundamentais (art. 5º), administração pública (arts. 37 e 41),
Ministério Público (art. 129) e polícias civis (art. 144, §§ 4º e 5º, sem alteração). Conferido no texto da CF no Planalto em 04/12/2026.
NÃO há questão sobre trechos do art. 144 alterados pela EC 142/2026 (caput, § 1º, §§ 2º, 5º-A, 6º etc.): dependem de conferência própria.
python3 scripts/content-const-1.py"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar, lei
CF = "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"
def base(art): qlib.LEI = [lei("Constituição Federal de 1988", art, CF)]

D = "const_dir"
base("art. 5º, incisos III, X, XI, XII, XXXV a XLIX")
Q(D, "Segundo a CF, a casa é asilo inviolável do indivíduo, e ninguém nela pode penetrar sem consentimento do morador, salvo:",
  "em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial",
  [("durante a noite, por ordem do delegado de polícia", "A CF não autoriza ordem do delegado; a determinação judicial só vale durante o dia."),
   ("a qualquer hora, por determinação judicial", "A exceção da ordem judicial é apenas durante o dia."),
   ("a qualquer hora, com mandado do Ministério Público", "Não há exceção para mandado do MP."),
   ("somente com consentimento, sem exceções", "O inciso XI prevê exceções.")],
  ["Art. 5º, XI, da CF: a casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial.", "Flagrante, desastre e socorro valem a qualquer hora; ordem judicial, só de dia."],
  "Casa: flagrante, desastre e socorro (a qualquer hora); ordem judicial só de dia.", "As exceções à inviolabilidade do domicílio.")

Q(D, "É inviolável o sigilo da correspondência, das comunicações telegráficas, de dados e das comunicações telefônicas. A CF admite a quebra do sigilo das comunicações telefônicas:",
  "por ordem judicial, nas hipóteses e na forma que a lei estabelecer, para fins de investigação criminal ou instrução processual penal",
  [("por requisição do delegado de polícia, sem ordem judicial", "A CF exige ordem judicial."),
   ("por decisão do Ministério Público, em qualquer caso", "A CF exige ordem judicial."),
   ("por simples pedido da vítima", "Não é hipótese constitucional."),
   ("nunca, em nenhuma hipótese", "O inciso XII admite a quebra por ordem judicial nos casos legais.")],
  ["Art. 5º, XII: é inviolável o sigilo da correspondência e das comunicações telegráficas, de dados e das comunicações telefônicas, salvo, no último caso, por ordem judicial, nas hipóteses e na forma que a lei estabelecer para fins de investigação criminal ou instrução processual penal."],
  "Interceptação telefônica: só por ordem judicial, para investigação criminal ou instrução penal.", "A regra do sigilo das comunicações.")

Q(D, "Sobre os crimes de racismo, a CF estabelece que são:",
  "inafiançáveis e imprescritíveis, sujeitos à pena de reclusão",
  [("afiançáveis e prescritíveis", "O art. 5º, XLII, afasta as duas."),
   ("inafiançáveis, mas prescritíveis", "Também são imprescritíveis."),
   ("imprescritíveis, mas afiançáveis", "Também são inafiançáveis."),
   ("sujeitos apenas à pena de multa", "A pena é de reclusão.")],
  ["Art. 5º, XLII: a prática do racismo constitui crime inafiançável e imprescritível, sujeito à pena de reclusão, nos termos da lei."],
  "Racismo: inafiançável e imprescritível.", "A natureza do crime de racismo.")

Q(D, "A CF determina que são inafiançáveis e insuscetíveis de graça ou anistia a prática de:",
  "tortura, tráfico ilícito de entorpecentes e drogas afins, terrorismo e os crimes definidos como hediondos",
  [("furto, roubo e estelionato", "Esses crimes não são os do inciso XLIII."),
   ("racismo e ação de grupos armados", "Esses são inafiançáveis e imprescritíveis (XLII e XLIV)."),
   ("somente homicídio doloso", "O inciso XLIII traz outro rol."),
   ("contravenções penais", "Não são o rol do inciso XLIII.")],
  ["Art. 5º, XLIII: a lei considerará crimes inafiançáveis e insuscetíveis de graça ou anistia a prática da tortura, o tráfico ilícito de entorpecentes e drogas afins, o terrorismo e os definidos como crimes hediondos.", "Respondem por eles os mandantes, os executores e os que, podendo evitá-los, se omitirem."],
  "Inafiançáveis e sem graça/anistia: tortura, tráfico, terrorismo e hediondos (3T + H).", "O rol do art. 5º, XLIII.")

Q(D, "Constitui crime inafiançável e imprescritível, segundo a CF, a ação de grupos armados, civis ou militares, contra:",
  "a ordem constitucional e o Estado Democrático",
  [("o patrimônio público apenas", "O inciso XLIV protege a ordem constitucional e o Estado Democrático."),
   ("a família e a infância", "Não é o objeto do inciso XLIV."),
   ("o meio ambiente", "Não é o objeto do inciso XLIV."),
   ("a economia popular", "Não é o objeto do inciso XLIV.")],
  ["Art. 5º, XLIV: constitui crime inafiançável e imprescritível a ação de grupos armados, civis ou militares, contra a ordem constitucional e o Estado Democrático."],
  "Grupos armados contra a ordem constitucional: inafiançável e imprescritível.", "O crime do inciso XLIV.")

Q(D, "A CF veda penas:",
  "de morte (salvo em caso de guerra declarada), de caráter perpétuo, de trabalhos forçados, de banimento e cruéis",
  [("de multa e de prestação de serviços à comunidade", "Essas penas são admitidas (art. 5º, XLVI)."),
   ("de privação ou restrição da liberdade", "São admitidas."),
   ("de perda de bens", "A perda de bens é admitida (XLVI, b)."),
   ("de suspensão ou interdição de direitos", "São admitidas (XLVI, e).")],
  ["Art. 5º, XLVII: não haverá penas de morte, salvo em caso de guerra declarada; de caráter perpétuo; de trabalhos forçados; de banimento; cruéis."],
  "Vedadas: morte (exceto guerra), perpétua, trabalhos forçados, banimento, cruéis.", "As penas vedadas pelo art. 5º, XLVII.")

Q(D, "Quanto à retroatividade da lei penal, a CF dispõe que ela:",
  "não retroagirá, salvo para beneficiar o réu",
  [("sempre retroage, para beneficiar ou prejudicar", "A lei penal mais gravosa não retroage."),
   ("nunca retroage, nem mesmo para beneficiar", "A lei benéfica retroage."),
   ("retroage somente se a pena for de multa", "Não há essa restrição."),
   ("retroage somente para crimes hediondos", "Não há essa restrição.")],
  ["Art. 5º, XL: a lei penal não retroagirá, salvo para beneficiar o réu.", "Art. 5º, XXXIX: não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal."],
  "Lei penal: só retroage para beneficiar o réu.", "A irretroatividade da lei penal.")

Q(D, "Segundo a CF, ninguém será submetido a tortura nem a:",
  "tratamento desumano ou degradante",
  [("trabalho voluntário", "Não é a vedação do art. 5º, III."),
   ("prisão em flagrante delito", "A prisão em flagrante é permitida."),
   ("interrogatório em dia útil", "Não é a vedação."),
   ("perícia técnica", "Não é a vedação.")],
  ["Art. 5º, III: ninguém será submetido a tortura nem a tratamento desumano ou degradante."],
  "Tortura e tratamento desumano ou degradante: vedados.", "A vedação do inciso III.")

base("art. 5º, incisos LIII a LXXIII")
Q(D, "A CF dispõe que ninguém será preso senão em flagrante delito ou por ordem escrita e fundamentada de:",
  "autoridade judiciária competente, salvo transgressão militar ou crime propriamente militar",
  [("qualquer autoridade policial, sempre", "A prisão fora do flagrante exige ordem judicial escrita e fundamentada."),
   ("promotor de justiça", "A CF exige autoridade judiciária."),
   ("qualquer funcionário público", "A CF exige autoridade judiciária."),
   ("comissão parlamentar, sempre", "A CF exige autoridade judiciária, salvo as exceções militares.")],
  ["Art. 5º, LXI: ninguém será preso senão em flagrante delito ou por ordem escrita e fundamentada de autoridade judiciária competente, salvo nos casos de transgressão militar ou crime propriamente militar, definidos em lei."],
  "Prisão: flagrante ou ordem escrita e fundamentada do juiz.", "A regra da prisão do art. 5º, LXI.")

Q(D, "Segundo a CF, a prisão de qualquer pessoa e o local onde se encontre serão comunicados imediatamente:",
  "ao juiz competente e à família do preso ou à pessoa por ele indicada",
  [("à imprensa", "Não é a comunicação exigida."),
   ("apenas ao Ministério Público", "A CF exige a comunicação ao juiz e à família."),
   ("apenas ao advogado", "A CF exige a comunicação ao juiz e à família."),
   ("somente ao delegado-geral", "Não é a comunicação exigida.")],
  ["Art. 5º, LXII: a prisão de qualquer pessoa e o local onde se encontre serão comunicados imediatamente ao juiz competente e à família do preso ou à pessoa por ele indicada."],
  "Prisão: comunicar já ao juiz e à família.", "A comunicação da prisão.")

Q(D, "O preso será informado de seus direitos, entre os quais o de permanecer calado, sendo-lhe assegurada a assistência:",
  "da família e de advogado",
  [("apenas de testemunha da polícia", "A CF assegura a assistência da família e de advogado."),
   ("somente de intérprete, sempre", "A CF assegura a assistência da família e de advogado."),
   ("apenas do delegado", "A assistência assegurada é da família e de advogado."),
   ("apenas do Ministério Público", "A assistência assegurada é da família e de advogado.")],
  ["Art. 5º, LXIII: o preso será informado de seus direitos, entre os quais o de permanecer calado, sendo-lhe assegurada a assistência da família e de advogado."],
  "Preso: direito ao silêncio, família e advogado.", "A assistência assegurada ao preso.")

Q(D, "O preso tem direito à identificação dos responsáveis por sua prisão ou por seu interrogatório policial, conforme:",
  "o art. 5º, LXIV, da CF",
  [("o art. 5º, XLVII, da CF", "O XLVII trata das penas vedadas."),
   ("o art. 144, § 4º, da CF", "O § 4º trata das polícias civis."),
   ("o art. 37, caput, da CF", "O art. 37 trata dos princípios da administração."),
   ("o art. 129, I, da CF", "O art. 129, I, trata da ação penal pública.")],
  ["Art. 5º, LXIV: o preso tem direito à identificação dos responsáveis por sua prisão ou por seu interrogatório policial."],
  "LXIV: o preso sabe quem o prendeu e quem o interrogou.", "O fundamento do direito à identificação.")

Q(D, "As provas obtidas por meios ilícitos, segundo o art. 5º, LVI, da CF, são:",
  "inadmissíveis no processo",
  [("admissíveis se o juiz concordar", "A CF as declara inadmissíveis."),
   ("admissíveis se favoráveis à acusação", "A CF as declara inadmissíveis."),
   ("admissíveis em qualquer hipótese", "A CF as declara inadmissíveis."),
   ("sempre válidas por se tratar de investigação criminal", "A CF as declara inadmissíveis.")],
  ["Art. 5º, LVI: são inadmissíveis, no processo, as provas obtidas por meios ilícitos."],
  "Prova ilícita: inadmissível.", "A regra do art. 5º, LVI.")

Q(D, "A presunção de não culpabilidade, prevista no art. 5º, LVII, da CF, vigora até:",
  "o trânsito em julgado de sentença penal condenatória",
  [("o recebimento da denúncia", "A presunção vai até o trânsito em julgado."),
   ("a sentença de primeiro grau", "A presunção vai até o trânsito em julgado."),
   ("o indiciamento", "O indiciamento não encerra a presunção."),
   ("a prisão em flagrante", "A prisão em flagrante não encerra a presunção.")],
  ["Art. 5º, LVII: ninguém será considerado culpado até o trânsito em julgado de sentença penal condenatória."],
  "Culpado só após o trânsito em julgado.", "O marco da presunção de não culpabilidade.")

Q(D, "O habeas corpus é concedido sempre que alguém sofrer ou se achar ameaçado de sofrer violência ou coação em sua:",
  "liberdade de locomoção, por ilegalidade ou abuso de poder",
  [("liberdade de expressão, por censura", "Para a liberdade de locomoção o remédio é o habeas corpus; os demais direitos líquidos e certos, o mandado de segurança."),
   ("propriedade, por desapropriação", "O remédio da propriedade é outro."),
   ("privacidade, por quebra de sigilo", "O remédio é outro."),
   ("liberdade de reunião", "O remédio é outro.")],
  ["Art. 5º, LXVIII: conceder-se-á habeas corpus sempre que alguém sofrer ou se achar ameaçado de sofrer violência ou coação em sua liberdade de locomoção, por ilegalidade ou abuso de poder."],
  "Habeas corpus = liberdade de locomoção.", "O objeto do habeas corpus.")

Q(D, "O habeas data é concedido para:",
  "assegurar o conhecimento de informações relativas à pessoa do impetrante, constantes de registros ou bancos de dados de entidades governamentais ou de caráter público, e para retificação de dados",
  [("proteger a liberdade de locomoção", "Isso é habeas corpus."),
   ("anular ato lesivo ao patrimônio público", "Isso é ação popular."),
   ("proteger direito líquido e certo contra ilegalidade de autoridade", "Isso é mandado de segurança."),
   ("suprir a falta de norma regulamentadora", "Isso é mandado de injunção.")],
  ["Art. 5º, LXXII: conceder-se-á habeas data para assegurar o conhecimento de informações relativas à pessoa do impetrante, constantes de registros ou bancos de dados de entidades governamentais ou de caráter público, e para a retificação de dados."],
  "Habeas data: informações sobre mim em bancos de dados públicos.", "O objeto do habeas data.")

Q(D, "A ação popular pode ser proposta por:",
  "qualquer cidadão, para anular ato lesivo ao patrimônio público, à moralidade administrativa, ao meio ambiente ou ao patrimônio histórico e cultural, ficando o autor isento de custas, salvo má-fé",
  [("apenas o Ministério Público", "A ação popular é proposta por qualquer cidadão."),
   ("apenas partidos políticos", "A ação popular é proposta por qualquer cidadão."),
   ("qualquer pessoa, inclusive estrangeiro não eleitor", "O legitimado é o cidadão."),
   ("apenas associações, mediante procuração", "O legitimado é o cidadão.")],
  ["Art. 5º, LXXIII: qualquer cidadão é parte legítima para propor ação popular que vise a anular ato lesivo ao patrimônio público ou de entidade de que o Estado participe, à moralidade administrativa, ao meio ambiente e ao patrimônio histórico e cultural, ficando o autor, salvo comprovada má-fé, isento de custas judiciais e do ônus da sucumbência."],
  "Ação popular: qualquer cidadão, isento de custas (salvo má-fé).", "A legitimidade da ação popular.")

base("arts. 37 e 41")
A = "const_adm"
Q(A, "Segundo o caput do art. 37 da CF, a Administração Pública obedecerá aos princípios de:",
  "legalidade, impessoalidade, moralidade, publicidade e eficiência",
  [("hierarquia, disciplina e especialidade", "Não são os princípios expressos do art. 37."),
   ("autotutela, supremacia e presunção", "São princípios doutrinários, não os expressos do caput."),
   ("legalidade, finalidade e motivação", "Esses são da Lei 9.784, não do caput do art. 37."),
   ("economicidade e lealdade, apenas", "Não são os princípios expressos do caput.")],
  ["Art. 37, caput, da CF (redação da EC 19/1998): a administração pública direta e indireta obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência (LIMPE)."],
  "LIMPE: legalidade, impessoalidade, moralidade, publicidade, eficiência.", "Os princípios expressos do art. 37.")

Q(A, "A investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos, ressalvadas:",
  "as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração",
  [("as nomeações de parentes do administrador", "Não há ressalva para parentes; a Súmula Vinculante 13 veda o nepotismo."),
   ("as nomeações por indicação de partido", "Não é a ressalva constitucional."),
   ("todas as nomeações feitas por ato do governador", "A ressalva é só para cargo em comissão declarado em lei."),
   ("as nomeações de cargos efetivos de nível médio", "Cargo efetivo exige concurso.")],
  ["Art. 37, II: a investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos, de acordo com a natureza e a complexidade do cargo ou emprego, na forma prevista em lei, ressalvadas as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração."],
  "Concurso é regra; exceção: cargo em comissão de livre nomeação.", "A exceção ao concurso público.")

Q(A, "As funções de confiança e os cargos em comissão destinam-se apenas às atribuições de:",
  "direção, chefia e assessoramento",
  [("execução de tarefas operacionais e de rotina", "O art. 37, V, restringe a direção, chefia e assessoramento."),
   ("atividades de nível médio em geral", "O art. 37, V, restringe a direção, chefia e assessoramento."),
   ("qualquer atribuição, sem limite", "O art. 37, V, impõe limite."),
   ("apenas ao serviço de segurança", "O art. 37, V, fala em direção, chefia e assessoramento.")],
  ["Art. 37, V: as funções de confiança, exercidas exclusivamente por servidores ocupantes de cargo efetivo, e os cargos em comissão, a serem preenchidos por servidores de carreira nos casos, condições e percentuais mínimos previstos em lei, destinam-se apenas às atribuições de direção, chefia e assessoramento."],
  "Confiança e comissão: só direção, chefia e assessoramento.", "A finalidade dessas funções.")

Q(A, "Os atos de improbidade administrativa importarão, na forma e gradação previstas em lei, entre outras sanções:",
  "a suspensão dos direitos políticos, a perda da função pública, a indisponibilidade dos bens e o ressarcimento ao erário",
  [("somente advertência verbal", "O art. 37, § 4º, traz sanções mais graves."),
   ("somente multa de natureza civil", "O § 4º prevê mais de uma sanção."),
   ("a pena de morte", "Está vedada pelo art. 5º, XLVII."),
   ("a perda da nacionalidade", "Não é sanção do § 4º.")],
  ["Art. 37, § 4º: os atos de improbidade administrativa importarão a suspensão dos direitos políticos, a perda da função pública, a indisponibilidade dos bens e o ressarcimento ao erário, na forma e gradação previstas em lei, sem prejuízo da ação penal cabível."],
  "Improbidade (CF): suspensão dos direitos políticos, perda da função, indisponibilidade de bens, ressarcimento.", "As sanções do § 4º.")

Q(A, "Pelo art. 37, § 6º, da CF, o Estado responde pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de:",
  "dolo ou culpa",
  [("apenas dolo", "O direito de regresso alcança dolo ou culpa."),
   ("apenas culpa grave", "O texto fala em dolo ou culpa."),
   ("qualquer fato, ainda que sem culpa", "O regresso exige dolo ou culpa do agente."),
   ("somente se o agente for efetivo", "O texto não faz essa distinção.")],
  ["Art. 37, § 6º: as pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa."],
  "Estado responde; regresso contra o agente com dolo ou culpa.", "O direito de regresso.")

Q(A, "São estáveis após três anos de efetivo exercício os servidores nomeados para cargo de provimento efetivo em virtude de concurso público. O servidor estável só perderá o cargo em virtude de:",
  "sentença judicial transitada em julgado, processo administrativo com ampla defesa ou avaliação periódica de desempenho, na forma de lei complementar, assegurada ampla defesa",
  [("simples decisão do chefe imediato", "A CF exige sentença, processo ou avaliação com ampla defesa."),
   ("pedido do vereador", "Não é hipótese constitucional."),
   ("decisão do delegado, sem processo", "A perda exige as hipóteses do art. 41, § 1º."),
   ("apenas sentença criminal, sempre", "O art. 41, § 1º, traz três hipóteses.")],
  ["Art. 41, caput, da CF (EC 19/1998): são estáveis após três anos de efetivo exercício os servidores nomeados para cargo de provimento efetivo em virtude de concurso público.", "Art. 41, § 1º: perda do cargo por sentença judicial transitada em julgado; processo administrativo em que lhe seja assegurada ampla defesa; ou avaliação periódica de desempenho, na forma de lei complementar, assegurada ampla defesa."],
  "Estabilidade: 3 anos. Perda: sentença, processo administrativo, avaliação (S-P-A).", "O prazo e as hipóteses de perda.")

base("arts. 129 e 144, §§ 4º e 5º")
S = "const_seg"
Q(S, "Segundo o art. 144, § 4º, da CF, às polícias civis, dirigidas por delegados de polícia de carreira, incumbem, ressalvada a competência da União:",
  "as funções de polícia judiciária e a apuração de infrações penais, exceto as militares",
  [("o policiamento ostensivo e a preservação da ordem pública", "Isso é da polícia militar (§ 5º)."),
   ("o policiamento das rodovias federais", "Isso é da Polícia Rodoviária Federal."),
   ("a execução penal e a custódia dos presos, exclusivamente", "Não é a atribuição do § 4º."),
   ("a defesa civil, apenas", "Isso é dos corpos de bombeiros militares.")],
  ["Art. 144, § 4º, da CF: às polícias civis, dirigidas por delegados de polícia de carreira, incumbem, ressalvada a competência da União, as funções de polícia judiciária e a apuração de infrações penais, exceto as militares."],
  "Polícia civil: judiciária + apurar infrações penais (menos militares).", "As atribuições das polícias civis.")

Q(S, "Pelo art. 144, § 5º, da CF, às polícias militares cabem:",
  "a polícia ostensiva e a preservação da ordem pública",
  [("a apuração de infrações penais comuns", "Isso é da polícia civil."),
   ("as funções de polícia judiciária", "Isso é da polícia civil."),
   ("a polícia marítima e aeroportuária", "Isso é de órgão federal."),
   ("a investigação de crimes federais", "Isso é da Polícia Federal.")],
  ["Art. 144, § 5º: às polícias militares cabem a polícia ostensiva e a preservação da ordem pública; aos corpos de bombeiros militares, além das atribuições definidas em lei, incumbe a execução de atividades de defesa civil."],
  "PM: ostensiva e ordem pública. Bombeiros: defesa civil.", "As atribuições das polícias militares.")

Q(S, "Compete privativamente ao Ministério Público promover a:",
  "ação penal pública, na forma da lei",
  [("polícia judiciária", "Isso é da polícia."),
   ("execução das penas", "Isso é do Judiciário, com órgãos próprios."),
   ("prisão em flagrante", "O flagrante pode ser feito por qualquer pessoa e deve ser feito pela polícia."),
   ("investigação policial, com exclusividade", "A investigação não é exclusiva do MP.")],
  ["Art. 129, I, da CF: são funções institucionais do Ministério Público promover, privativamente, a ação penal pública, na forma da lei."],
  "MP: privativo na ação penal pública.", "A função privativa do MP.")

Q(S, "Entre as funções institucionais do Ministério Público, a CF inclui exercer o controle externo da atividade policial e:",
  "requisitar diligências investigatórias e a instauração de inquérito policial, indicados os fundamentos jurídicos de suas manifestações processuais",
  [("presidir o inquérito policial", "O inquérito é presidido pelo delegado de polícia."),
   ("prender em flagrante, privativamente", "Não há essa função."),
   ("julgar as infrações penais", "Julgar é função do Judiciário."),
   ("nomear o delegado-geral", "Não é função do MP.")],
  ["Art. 129, VII: exercer o controle externo da atividade policial, na forma da lei complementar. Art. 129, VIII: requisitar diligências investigatórias e a instauração de inquérito policial, indicados os fundamentos jurídicos de suas manifestações processuais."],
  "MP: controle externo da polícia + requisitar diligências e inquérito.", "As funções dos incisos VII e VIII do art. 129.")

salvar()
