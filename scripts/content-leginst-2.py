#!/usr/bin/env python3
"""Legislação Institucional (Oficial Investigador): LC 129/2004 (Lei Orgânica da PC-AC, com alterações até a LC 496/2025) e
Lei 2.250/2009 (PCCR, com alterações até a LC 303/2015). Texto lido no portal oficial Legisla-e da Assembleia Legislativa do Acre
(https://app.al.ac.leg.br/legisla-e/) em 05/12/2026; usadas só as redações vigentes que aparecem sem ressalva.
Não consta no portal a LC 526/2026: não há questão que dependa dela.
python3 scripts/content-leginst-2.py"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar, lei
def Qs(t, q, right, wrongs, steps, dica, pede):
    w = [x if isinstance(x, tuple) else (x, "Não corresponde ao texto da lei; veja a regra no gabarito.") for x in wrongs]
    Q(t, q, right, w, steps, dica, pede)
LC, PC = "leginst_lc", "leginst_pccr"
def base129(art): qlib.LEI = [lei("Lei Complementar Estadual nº 129/2004 (Lei Orgânica da Polícia Civil do Acre), portal Legisla-e", art, "https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/6614")]
def base2250(art): qlib.LEI = [lei("Lei Estadual nº 2.250/2009 (PCCR da Polícia Civil do Acre), portal Legisla-e", art, "https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/5556")]

# ------------------------------------------------ LC 129/2004
base129("art. 43")
Qs(LC, "Segundo a LC 129/2004, com a redação da LC 496/2025, a carreira policial civil, composta por cargos de caráter técnico, científico e multidisciplinar, compreende, entre as suas categorias funcionais:",
   "perito criminal, perito médico-legista, oficial investigador de polícia, papiloscopista policial e auxiliar de necropsia",
   ["somente agente e escrivão de polícia civil", "apenas delegado e motorista oficial", "agente de telecomunicações e auxiliar de perito criminal, apenas", "somente policial militar e bombeiro"],
   ["Art. 43 (redação da LC 496/2025): a carreira policial civil compreende, entre outras, as categorias de perito criminal, perito médico-legista, oficial investigador de polícia, papiloscopista policial e auxiliar de necropsia.", "O cargo de oficial investigador de polícia foi incluído pela LC 496, de 31/07/2025."], "Carreira policial civil (LC 496/2025): inclui o oficial investigador de polícia.", "As categorias da carreira.")
base129("arts. 105 a 106-C")
Qs(LC, "Pela LC 129/2004, o policial civil responde civil, penal e administrativamente pelo exercício irregular de suas atribuições, e essas sanções:",
   "podem cumular-se, sendo independentes entre si",
   ["são excludentes: a punição em uma afasta as demais", "dependem sempre de decisão do Conselho Superior", "somente podem ser aplicadas se houver condenação criminal", "são aplicadas apenas em caso de dolo"],
   ["Art. 105: o policial civil responde civil, penal e administrativamente pelo exercício irregular de suas atribuições.", "Art. 106-C: as sanções civis, penais e administrativas poderão cumular-se, sendo independentes entre si."], "Responsabilidades civil, penal e administrativa: cumuláveis e independentes.", "A relação entre as responsabilidades.")
Qs(LC, "A indenização por responsabilidade civil do policial civil (art. 106, parágrafo único, da LC 129/2004) é descontada dos subsídios e não excederá:",
   "a décima parte do valor do subsídio",
   ["a metade do subsídio", "o valor integral do subsídio", "um terço do subsídio", "dois salários mínimos"],
   ["Art. 106, parágrafo único: a importância da indenização será descontada dos subsídios e não excederá a décima parte do valor deste."], "Indenização descontada: no máximo 1/10 do subsídio.", "O limite do desconto.")
base129("arts. 107 a 110")
Qs(LC, "São penas disciplinares principais previstas na LC 129/2004:",
   "advertência, suspensão e demissão (as acessórias são a cassação do porte de arma e o tratamento psicológico)",
   ["multa, prisão administrativa e rebaixamento", "somente advertência e demissão", "censura pública, multa e suspensão", "perda de patente e detenção"],
   ["Art. 107: penas principais: advertência, suspensão e demissão. Penas acessórias: cassação do porte de arma e tratamento psicológico (redação da LC 208/2010)."], "Penas: advertência, suspensão, demissão; acessórias: cassação do porte de arma e tratamento psicológico.", "O rol de penas.")
Qs(LC, "A pena de advertência, segundo a LC 129/2004, é aplicada nos casos de transgressão disciplinar do primeiro grupo e:",
   "por escrito, em livro próprio, ciente o infrator por assinatura aposta no final",
   ["verbalmente, sem registro", "por publicação em jornal oficial, sempre", "somente após processo administrativo disciplinar", "por decisão judicial"],
   ["Art. 108: a pena de advertência será aplicada nos casos de transgressão disciplinar do primeiro grupo. Parágrafo único: será aplicada por escrito, em livro próprio, ciente dela, por assinatura aposta no final, o infrator."], "Advertência: 1º grupo; por escrito, em livro próprio.", "A forma da advertência.")
Qs(LC, "Na LC 129/2004, a pena de suspensão aplicada à reincidência de falta do primeiro grupo não pode ser superior a 30 dias. Nas transgressões do segundo grupo o limite é de 60 dias, e nas do terceiro grupo, de:",
   "90 dias",
   ["15 dias", "30 dias", "120 dias", "180 dias"],
   ["Art. 109, § 1º: reincidência do primeiro grupo, até 30 dias. § 2º: segundo grupo, até 60 dias. § 3º: terceiro grupo, até 90 dias.", "§ 4º: durante a suspensão, o policial civil perde o subsídio e as vantagens pecuniárias de ordem pessoal."], "Suspensão: 30 (reincidência do 1º), 60 (2º grupo) e 90 dias (3º grupo).", "Os limites da suspensão.")
Qs(LC, "A pena de demissão a bem do serviço público é aplicada, segundo o art. 110 da LC 129/2004, nos casos de:",
   "reincidência das hipóteses do terceiro grupo e de prática das transgressões disciplinares do quarto grupo",
   ["qualquer transgressão do primeiro grupo", "primeira falta do segundo grupo", "faltas justificadas por atestado", "apenas condenação criminal transitada em julgado"],
   ["Art. 110: aplicar-se-á a pena de demissão, a bem do serviço público, nos casos de reincidência das hipóteses do terceiro grupo e de prática das transgressões disciplinares do quarto grupo.", "O parágrafo único do art. 107 afasta essa pena em condutas integralmente culposas."], "Demissão: reincidência do 3º grupo ou transgressões do 4º grupo.", "As hipóteses de demissão.")
base129("arts. 113 e 118")
Qs(LC, "Será considerado reabilitado, segundo o art. 113 da LC 129/2004, o policial civil punido disciplinarmente com pena de advertência, após:",
   "um ano da sua aplicação",
   ["seis meses", "dois anos", "quatro anos", "cinco anos"],
   ["Art. 113: reabilitado o policial civil punido com advertência após um ano; com suspensão de até 30 dias, após dois anos; com suspensão superior a 30 dias, após quatro anos."], "Reabilitação: advertência 1 ano; suspensão até 30 dias, 2 anos; acima de 30 dias, 4 anos.", "O prazo de reabilitação após advertência.")
Qs(LC, "A prescrição da falta disciplinar na LC 129/2004 ocorre em seis meses, para a falta sujeita a advertência; em dois anos, para a sujeita a suspensão; e em:",
   "cinco anos, para a sujeita a demissão a bem do serviço público, cassação de aposentadoria ou disponibilidade",
   ["um ano, para a sujeita a demissão", "dez anos, para a sujeita a demissão", "três anos, para qualquer falta", "não prescreve, nunca"],
   ["Art. 118: extingue-se a punibilidade pela prescrição: I, falta sujeita a advertência, em 6 meses; II, falta sujeita a suspensão, em 2 anos; III, falta sujeita a demissão a bem do serviço público, cassação de aposentadoria ou disponibilidade, em 5 anos; IV, falta prevista em lei como infração penal, no mesmo prazo da prescrição penal.", "O prazo se inicia no dia em que a autoridade toma conhecimento da falta e se interrompe pela abertura de sindicância ou do processo administrativo disciplinar."], "Prescrição: advertência 6 meses; suspensão 2 anos; demissão 5 anos.", "Os prazos prescricionais.")
base129("arts. 120 a 133")
Qs(LC, "O afastamento preventivo do policial civil (art. 120, parágrafo único, da LC 129/2004) pode ser de até:",
   "trinta dias, prorrogável por igual período, findo o qual cessam os efeitos, ainda que não concluído o procedimento disciplinar",
   ["60 dias, prorrogável por 60", "15 dias, improrrogáveis", "90 dias, sem prorrogação", "180 dias, sem prorrogação"],
   ["Art. 120, parágrafo único: o afastamento preventivo poderá ser de até trinta dias, prorrogável por igual período, findo o qual cessarão os efeitos, ainda que não concluído o procedimento disciplinar.", "Art. 121: durante o afastamento preventivo, o policial civil não perde seus vencimentos e suas prerrogativas."], "Afastamento preventivo (policial civil do Acre): 30 + 30 dias, sem perda de vencimentos.", "O prazo do afastamento preventivo.")
Qs(LC, "Na apuração das infrações disciplinares da Polícia Civil do Acre (art. 124, § 3º, da LC 129/2004), na busca da verdade real:",
   "não são admitidas provas ilícitas nem denúncia anônima, e o silêncio do policial não pode ser interpretado em desfavor de sua defesa",
   ["a denúncia anônima basta para a punição", "o silêncio do policial é prova de culpa", "as provas ilícitas são aceitas se forem úteis", "a defesa não pode ser apresentada"],
   ["Art. 124, § 3º: na busca da verdade real ou sabida, não serão admitidas provas ilícitas ou denúncia anônima, e nem o silêncio do policial civil poderá ser interpretado em desfavor de sua defesa."], "Disciplinar PC-AC: sem prova ilícita, sem denúncia anônima, silêncio não prejudica.", "As garantias do art. 124, § 3º.")
Qs(LC, "A sindicância, na LC 129/2004 (art. 127), deve ser concluída dentro de:",
   "trinta dias, a contar da portaria inaugural ou da lavratura do auto de constatação, prorrogáveis mediante solicitação fundamentada",
   ["10 dias, improrrogáveis", "60 dias, sem prorrogação", "90 dias, improrrogáveis", "um ano"],
   ["Art. 127 (redação da LC 293/2014): a sindicância deverá ser concluída dentro de trinta dias, a contar da data da portaria inaugural ou da lavratura do auto de constatação de infração, prorrogáveis, mediante solicitação fundamentada a quem determinou a sua abertura."], "Sindicância (PC-AC): 30 dias, prorrogáveis.", "O prazo da sindicância.")
Qs(LC, "Concluída a produção de provas na sindicância (art. 128 da LC 129/2004), o sindicado é intimado para apresentar defesa escrita em:",
   "dez dias; da decisão da sindicância cabe recurso ao Conselho Superior da Polícia Civil, no prazo de quinze dias da publicação",
   ["48 horas; sem possibilidade de recurso", "30 dias; recurso ao juiz em 5 dias", "5 dias; recurso ao Delegado-Geral em 10 dias", "60 dias; sem recurso"],
   ["Art. 128, § 1º: concluída a produção de provas, o sindicado será intimado para, dentro de dez dias, oferecer defesa escrita.", "§ 3º: cabe ao Delegado-Geral a decisão da sindicância. § 4º: da decisão cabe recurso ao Conselho Superior, no prazo de quinze dias da publicação."], "Sindicância: defesa em 10 dias; recurso em 15 dias ao Conselho Superior.", "Os prazos do art. 128.")
Qs(LC, "O processo administrativo disciplinar (art. 129 da LC 129/2004) é obrigatório quando a infração, por sua natureza:",
   "possa determinar pena de demissão a bem do serviço público",
   ["for apenas atraso ao serviço", "possa ensejar somente advertência", "for infração do primeiro grupo", "não tiver autoria definida"],
   ["Art. 129: será obrigatório o processo administrativo disciplinar quando a infração disciplinar, por sua natureza, possa determinar pena de demissão a bem do serviço público.", "Art. 126: a sindicância é preliminar do PAD quando não estiver caracterizada a infração ou a autoria, ou quando o PAD não for obrigatório."], "PAD obrigatório: quando a infração puder levar à demissão.", "Quando o PAD é obrigatório.")
Qs(LC, "A Comissão Especial do processo administrativo disciplinar (art. 131 da LC 129/2004) é designada pelo Delegado-Geral e integrada por:",
   "três membros, sendo o corregedor-geral o presidente, salvo as situações do art. 12, inciso III",
   ["cinco membros, presididos pelo acusado", "um único membro, escolhido pelo acusado", "dois membros, presididos pelo escrivão", "sete membros, sendo três do Ministério Público"],
   ["Art. 131, § 1º (redação da LC 208/2010): a Comissão Especial será integrada por três membros, sendo o corregedor geral da Polícia Civil o presidente, salvo as situações previstas no art. 12, inciso III.", "Art. 132: não pode integrar a comissão parente até o 3º grau, cônjuge do denunciante ou acusado, nem subordinado do acusado."], "Comissão do PAD: 3 membros; presidente, o corregedor-geral.", "A composição da comissão.")
Qs(LC, "O processo administrativo disciplinar da Polícia Civil do Acre (art. 133 da LC 129/2004) deve ser concluído no prazo de:",
   "sessenta dias, prorrogável por igual prazo, a contar da data da publicação",
   ["30 dias, improrrogáveis", "10 dias, prorrogáveis por 10", "180 dias, improrrogáveis", "um ano, prorrogável por mais um"],
   ["Art. 133 (redação da LC 208/2010): o processo administrativo deverá ser concluído no prazo de sessenta dias, prorrogável por igual prazo, a contar da data da publicação."], "PAD (PC-AC): 60 dias, prorrogáveis por 60.", "O prazo do PAD.")
Qs(LC, "Quem é competente para determinar a abertura de processo administrativo disciplinar na Polícia Civil do Acre (art. 130 da LC 129/2004)?",
   "o Delegado-Geral da Polícia Civil",
   ["qualquer policial civil", "o Ministério Público", "o Governador, exclusivamente", "o acusado"],
   ["Art. 130: é competente para determinar a abertura de processo administrativo disciplinar o Delegado-Geral da Polícia Civil.", "Em caso de recusa do Delegado-Geral, há recurso ex officio, em cinco dias, ao Conselho Superior da Polícia Civil, para reexame."], "Abertura do PAD: Delegado-Geral.", "A competência para abrir o PAD.")

# ------------------------------------------------ Lei 2.250/2009 (PCCR)
base2250("arts. 7º a 19-A")
Qs(PC, "Segundo a Lei 2.250/2009 (PCCR da Polícia Civil do Acre), os cargos do quadro de pessoal são constituídos por:",
   "cinco classes (I a IV e Especial), com três referências salariais para cada uma",
   ["três classes, com cinco referências cada", "quatro classes, com duas referências cada", "dez classes, sem referências", "uma única classe, com doze referências"],
   ["Art. 7º: os cargos que compõem o quadro de pessoal são constituídos por cinco classes, com três referências salariais para cada uma das classes.", "Parágrafo único: as classes são organizadas em nível crescente de I a IV e Especial, e as referências em nível crescente de 1 a 3."], "PCCR: 5 classes (I a IV e Especial) e 3 referências por classe.", "A estrutura de classes e referências.")
Qs(PC, "O ingresso no quadro de pessoal da polícia civil, segundo a Lei 2.250/2009, dá-se por:",
   "nomeação mediante prévia habilitação em concurso público, de provas ou de provas e títulos, de caráter competitivo, eliminatório e classificatório",
   ["indicação do Governador, sem concurso", "sorteio entre os candidatos inscritos", "contratação temporária renovável", "promoção de servidores de outras carreiras"],
   ["Art. 8º: o ingresso dar-se-á por nomeação mediante prévia habilitação em concurso público, nas referências iniciais dos cargos.", "Art. 9º: o concurso será de provas ou de provas e títulos, sempre de caráter competitivo, eliminatório e classificatório, podendo ser realizado em etapas."], "Ingresso: concurso (provas ou provas e títulos), competitivo, eliminatório e classificatório.", "A forma de ingresso.")
Qs(PC, "Durante o estágio probatório, segundo o art. 10 da Lei 2.250/2009 (redação da LC 293/2014), o servidor nomeado:",
   "não poderá ser afastado da sua unidade de lotação inicial, salvo em caso de interesse da administração",
   ["pode ser transferido livremente a qualquer momento", "só pode ser afastado por decisão do Ministério Público", "não pode ser afastado em nenhuma hipótese, nem por interesse da administração", "pode escolher a unidade a cada mês"],
   ["Art. 10 (redação da LC 293/2014): durante o estágio probatório, o servidor nomeado não poderá ser afastado da sua unidade de lotação inicial, salvo em caso de interesse da administração."], "Estágio probatório: fica na lotação inicial, salvo interesse da administração.", "A regra do estágio probatório.")
Qs(PC, "Na Lei 2.250/2009, a progressão é a passagem do servidor:",
   "de uma referência salarial para outra imediatamente superior, dentro da mesma classe, com interstício de trinta e seis meses em cada referência",
   ["de uma classe para outra, sem interstício", "de um cargo para outro, por concurso", "de uma unidade para outra, por remoção", "da ativa para a aposentadoria"],
   ["Art. 15: a progressão é a passagem do servidor de uma referência salarial para outra, imediatamente superior, dentro da mesma classe.", "Parágrafo único: dependerá do cumprimento do interstício de trinta e seis meses em cada referência salarial, observado o art. 12."], "Progressão: referência → referência (mesma classe), 36 meses.", "O conceito e o interstício da progressão.")
Qs(PC, "A promoção, na Lei 2.250/2009 (art. 16), é:",
   "a elevação do servidor de uma classe para a primeira referência salarial da classe imediatamente superior, dependendo do preenchimento dos requisitos legais e regulamentares",
   ["a passagem de uma referência para outra dentro da mesma classe", "a mudança de cargo por concurso público", "a mudança de lotação a pedido", "o aumento geral do subsídio de toda a carreira"],
   ["Art. 16: promoção é a elevação do servidor de uma classe para a primeira referência salarial da classe imediatamente superior, dependendo do preenchimento dos requisitos fixados nesta lei e dos critérios constantes em regulamento."], "Promoção: classe → classe (primeira referência da superior).", "O conceito de promoção.")
Qs(PC, "Entre as condições do art. 12 da Lei 2.250/2009 para a progressão ou a promoção, o servidor não pode ter sofrido penalidade disciplinar:",
   "nos doze meses anteriores à promoção ou à progressão",
   ["nos últimos cinco anos", "nos últimos trinta dias", "em toda a carreira, sem exceção", "nos últimos três anos"],
   ["Art. 12, V: não ter sofrido penalidade disciplinar nos doze meses anteriores à promoção ou à progressão.", "Também: efetivo exercício, não estar em disponibilidade, não estar no último nível, não estar cumprindo pena de reclusão por infração penal."], "Progressão/promoção: sem penalidade disciplinar nos 12 meses anteriores.", "A condição disciplinar do art. 12.")
Qs(PC, "Para a promoção à Classe II dos cargos do grupo ocupacional 2 (art. 18 da Lei 2.250/2009), exigem-se, entre outros requisitos, trinta e seis meses de efetivo exercício na Classe I e:",
   "aprovação da conduta pelo Conselho Superior, pontuação média igual ou superior a oitenta pontos no triênio e participação em cursos com somatório de no mínimo cento e vinte horas nos três últimos anos",
   ["apenas o tempo de serviço, sem avaliação", "somente curso de pós-graduação com 360 horas", "somente indicação do chefe imediato", "apenas aprovação em concurso externo"],
   ["Art. 18, I (redação da Lei 2.690/2013): promoção para a Classe II exige 36 meses de efetivo exercício na Classe I; aprovação da conduta pelo Conselho Superior da Polícia Civil; pontuação média no triênio igual ou superior a 80 pontos; e participação em cursos ou eventos de capacitação com no mínimo 120 horas nos três últimos anos."], "Promoção à Classe II: 36 meses + conduta aprovada + média ≥ 80 + 120 horas de cursos.", "Os requisitos da promoção à Classe II.")
Qs(PC, "Para os efeitos da progressão e da promoção, a Lei 2.250/2009 (art. 19-A, incluído pela LC 293/2014) considera de efetivo exercício, entre outros, os afastamentos por:",
   "férias, licença-prêmio, casamento (até oito dias consecutivos), doação de sangue (até quatro dias ao ano) e licença à gestante, adotante e paternidade",
   ["abandono de cargo", "suspensão disciplinar de qualquer duração", "licença para tratar de interesses particulares, sempre", "falta injustificada"],
   ["Art. 19-A: serão considerados de efetivo exercício, para todos os efeitos legais, inclusive promoção ou progressão, os afastamentos em virtude de férias; licença-prêmio; casamento, até oito dias consecutivos; falecimento de familiares, até oito dias; doação de sangue, até quatro dias ao ano; licença à gestante, adotante e paternidade; entre outros."], "Efetivo exercício: férias, licença-prêmio, casamento, luto, doação de sangue (4 dias/ano), licença gestante/paternidade.", "Os afastamentos que contam como efetivo exercício.")
salvar()
