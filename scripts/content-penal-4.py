#!/usr/bin/env python3
"""Código Penal, parte geral e parte especial (Oficial Investigador). Texto compilado do Planalto conferido em 04/12/2026:
https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm . Penas conforme a redação vigente (inclui Leis 14.994/2024, 15.397/2026 etc.).
python3 scripts/content-penal-4.py"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar, lei
URL = "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm"
def base(art): qlib.LEI = [lei("Decreto-Lei 2.848/1940 (Código Penal), texto compilado", art, URL)]
def Qs(t, q, right, wrongs, steps, dica, pede):
    """wrongs: lista de 4 strings (motivo padrão) ou tuplas (texto, motivo)."""
    w = [x if isinstance(x, tuple) else (x, "Não corresponde ao texto vigente do dispositivo; veja a regra no gabarito.") for x in wrongs]
    Q(t, q, right, w, steps, dica, pede)
C, E = "penal_crime", "penal_esp"

# ---------- Parte geral ----------
base("arts. 13 a 30")
Qs(C, "Pelo art. 14 do CP, o crime se diz tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente. Salvo disposição em contrário, pune-se a tentativa com a pena do crime consumado:",
   "diminuída de um a dois terços",
   ["aumentada de um sexto a um terço", "aumentada de metade", "sem qualquer alteração", "diminuída de metade, sempre"],
   ["Art. 14, parágrafo único: salvo disposição em contrário, pune-se a tentativa com a pena correspondente ao crime consumado, diminuída de um a dois terços."], "Tentativa: pena do consumado diminuída de 1/3 a 2/3.", "A redução da pena na tentativa.")
Qs(C, "O agente que, voluntariamente, desiste de prosseguir na execução ou impede que o resultado se produza (arts. 15 do CP) responde:",
   "somente pelos atos já praticados",
   ["pela tentativa do crime pretendido", "pelo crime consumado", "por nenhum crime, mesmo que os atos anteriores constituam crime", "com pena aumentada de metade"],
   ["Art. 15: o agente que, voluntariamente, desiste de prosseguir na execução ou impede que o resultado se produza, só responde pelos atos já praticados."], "Desistência voluntária e arrependimento eficaz: responde só pelos atos já praticados.", "A consequência da desistência voluntária.")
Qs(C, "O erro sobre elemento constitutivo do tipo legal de crime (erro de tipo, art. 20 do CP):",
   "exclui o dolo, mas permite a punição por crime culposo, se previsto em lei",
   ["exclui a culpabilidade, e o agente fica sempre isento de pena", "não tem qualquer efeito, pois o desconhecimento da lei é inescusável", "agrava a pena em um terço", "só tem relevância se o erro for sobre a pessoa da vítima"],
   ["Art. 20, caput: o erro sobre elemento constitutivo do tipo legal de crime exclui o dolo, mas permite a punição por crime culposo, se previsto em lei."], "Erro de tipo: exclui o dolo (culpa, se prevista em lei).", "O efeito do erro de tipo.")
Qs(C, "O desconhecimento da lei é inescusável. Mas o erro sobre a ilicitude do fato (erro de proibição, art. 21 do CP), se inevitável, isenta de pena; se evitável:",
   "poderá diminuí-la de um sexto a um terço",
   ["a pena é aumentada de um terço", "não tem efeito algum", "a pena é sempre reduzida à metade", "o agente fica isento de pena do mesmo jeito"],
   ["Art. 21: o desconhecimento da lei é inescusável. O erro sobre a ilicitude do fato, se inevitável, isenta de pena; se evitável, poderá diminuí-la de um sexto a um terço."], "Erro de proibição: inevitável isenta; evitável reduz 1/6 a 1/3.", "O efeito do erro de proibição evitável.")
Qs(C, "Segundo o art. 23 do CP, não há crime quando o agente pratica o fato:",
   "em estado de necessidade, em legítima defesa, em estrito cumprimento de dever legal ou no exercício regular de direito",
   ["em estado de embriaguez voluntária ou culposa", "por motivo de relevante valor social, apenas", "com o consentimento do Ministério Público", "por ordem de qualquer superior hierárquico, sempre"],
   ["Art. 23: não há crime quando o agente pratica o fato em estado de necessidade, em legítima defesa, em estrito cumprimento de dever legal ou no exercício regular de direito.", "O parágrafo único determina que o agente responde pelo excesso doloso ou culposo."], "Excludentes: necessidade, legítima defesa, dever legal, exercício regular de direito.", "As excludentes de ilicitude do art. 23.")
Qs(C, "Entende-se em legítima defesa quem, usando moderadamente dos meios necessários, repele:",
   "injusta agressão, atual ou iminente, a direito seu ou de outrem",
   ["qualquer agressão passada, para vingança", "agressão justa, praticada por agente da lei", "apenas agressão contra a própria vida", "apenas agressão futura e incerta"],
   ["Art. 25: entende-se em legítima defesa quem, usando moderadamente dos meios necessários, repele injusta agressão, atual ou iminente, a direito seu ou de outrem.", "O parágrafo único (Lei 13.964/2019) inclui o agente de segurança pública que repele agressão ou risco de agressão à vítima mantida refém durante a prática de crimes."], "Legítima defesa: moderação + meios necessários + agressão injusta, atual ou iminente.", "O conceito do art. 25.")
Qs(C, "É isento de pena o agente que, por doença mental ou desenvolvimento mental incompleto ou retardado, era, ao tempo da ação, inteiramente incapaz de entender o caráter ilícito do fato. Se a capacidade era apenas reduzida (art. 26, parágrafo único):",
   "a pena pode ser reduzida de um a dois terços",
   ["a pena é aumentada de um terço", "o agente fica isento de pena", "a pena é reduzida de um sexto a um terço", "não há alteração na pena"],
   ["Art. 26, caput: isenção de pena para o inimputável. Parágrafo único: a pena pode ser reduzida de um a dois terços se o agente não era inteiramente capaz de entender o caráter ilícito do fato ou de determinar-se de acordo com esse entendimento."], "Semi-imputável: redução de 1/3 a 2/3.", "A consequência da semi-imputabilidade.")
Qs(C, "Quem, de qualquer modo, concorre para o crime incide nas penas a este cominadas, na medida de sua culpabilidade. Se a participação for de menor importância (art. 29, § 1º), a pena pode ser diminuída:",
   "de um sexto a um terço",
   ["de metade a dois terços", "em um oitavo", "de um a dois terços", "não pode ser diminuída"],
   ["Art. 29, caput: quem, de qualquer modo, concorre para o crime incide nas penas a este cominadas, na medida de sua culpabilidade. § 1º: se a participação for de menor importância, a pena pode ser diminuída de um sexto a um terço."], "Participação de menor importância: redução de 1/6 a 1/3.", "A redução do art. 29, § 1º.")
Qs(C, "As circunstâncias e as condições de caráter pessoal, no concurso de pessoas (art. 30 do CP):",
   "não se comunicam, salvo quando elementares do crime",
   ["sempre se comunicam entre os agentes", "nunca se comunicam, nem as elementares", "só se comunicam ao partícipe", "só se comunicam aos coautores da mesma família"],
   ["Art. 30: não se comunicam as circunstâncias e as condições de caráter pessoal, salvo quando elementares do crime."], "Pessoais não se comunicam, exceto elementares.", "A comunicabilidade do art. 30.")
Qs(C, "No concurso formal (art. 70 do CP), quando o agente, mediante uma só ação ou omissão, pratica dois ou mais crimes, aplica-se a pena mais grave:",
   "aumentada, em qualquer caso, de um sexto até metade",
   ["somada às demais, sem exceção", "sem nenhum aumento", "aumentada de um sexto a dois terços", "aumentada até o triplo"],
   ["Art. 70: quando o agente, mediante uma só ação ou omissão, pratica dois ou mais crimes, idênticos ou não, aplica-se-lhe a mais grave das penas cabíveis ou, se iguais, somente uma delas, mas aumentada, em qualquer caso, de um sexto até metade.", "As penas aplicam-se cumulativamente se a ação ou omissão é dolosa e os crimes concorrentes resultam de desígnios autônomos."], "Concurso formal: 1/6 até 1/2 (ou soma se desígnios autônomos).", "O aumento do concurso formal.")
Qs(C, "No crime continuado (art. 71 do CP), o aumento de pena sobre a mais grave é de:",
   "um sexto a dois terços",
   ["um sexto até metade", "um terço a metade", "dois terços ao triplo, sempre", "metade a dois terços, sempre"],
   ["Art. 71: quando o agente pratica dois ou mais crimes da mesma espécie e, pelas condições de tempo, lugar, maneira de execução e outras semelhantes, devem os subsequentes ser havidos como continuação do primeiro, aplica-se-lhe a pena de um só dos crimes, se idênticas, ou a mais grave, se diversas, aumentada, em qualquer caso, de um sexto a dois terços.", "No parágrafo único, em crimes dolosos com violência ou grave ameaça contra vítimas diferentes, o juiz pode aumentar até o triplo."], "Continuado: 1/6 a 2/3. Formal: 1/6 a 1/2.", "O aumento do art. 71.")

# ---------- Crimes contra a pessoa ----------
base("arts. 121 a 150")
Qs(E, "O homicídio simples (art. 121, caput, do CP) é punido com:",
   "reclusão de 6 a 20 anos",
   ["reclusão de 12 a 30 anos", "detenção de 1 a 3 anos", "reclusão de 20 a 40 anos", "reclusão de 4 a 12 anos"],
   ["Art. 121, caput: matar alguém. Pena: reclusão de 6 a 20 anos.", "O homicídio qualificado (§ 2º) tem pena de 12 a 30 anos; o culposo (§ 3º), detenção de 1 a 3 anos."], "Homicídio simples 6–20; qualificado 12–30; culposo 1–3 (detenção).", "A pena do homicídio simples.")
Qs(E, "O homicídio qualificado (art. 121, § 2º, do CP) tem pena de:",
   "reclusão de 12 a 30 anos",
   ["reclusão de 6 a 20 anos", "reclusão de 20 a 40 anos", "detenção de 3 a 8 anos", "reclusão de 8 a 16 anos"],
   ["Art. 121, § 2º: se o homicídio é cometido nas hipóteses dos incisos (paga ou promessa, motivo torpe, fútil, meio cruel, recurso que dificulte a defesa etc.), a pena é de reclusão de 12 a 30 anos."], "Qualificado: reclusão de 12 a 30 anos.", "A pena do homicídio qualificado.")
Qs(E, "Se o agente comete o homicídio impelido por motivo de relevante valor social ou moral, ou sob domínio de violenta emoção, logo em seguida a injusta provocação da vítima (art. 121, § 1º), o juiz pode:",
   "reduzir a pena de um sexto a um terço",
   ["aumentar a pena de um terço", "isentar o agente de pena em qualquer hipótese", "converter a pena em multa", "aumentar a pena até o dobro"],
   ["Art. 121, § 1º: se o agente comete o crime impelido por motivo de relevante valor social ou moral, ou sob o domínio de violenta emoção, logo em seguida a injusta provocação da vítima, o juiz pode reduzir a pena de um sexto a um terço."], "Homicídio privilegiado: redução de 1/6 a 1/3.", "O efeito do homicídio privilegiado.")
Qs(E, "O feminicídio (art. 121-A do CP, introduzido pela Lei 14.994/2024) é punido com:",
   "reclusão de 20 a 40 anos",
   ["reclusão de 12 a 30 anos", "reclusão de 6 a 20 anos", "reclusão de 8 a 16 anos", "detenção de 3 meses a 1 ano"],
   ["Art. 121-A: matar mulher por razões da condição de sexo feminino. Pena: reclusão de 20 a 40 anos.", "O § 1º considera razões de condição de sexo feminino a violência doméstica e familiar e o menosprezo ou discriminação à condição de mulher."], "Feminicídio (art. 121-A): reclusão de 20 a 40 anos.", "A pena do feminicídio.")
Qs(E, "O homicídio doloso é qualificado, entre outras hipóteses do art. 121, § 2º, quando cometido contra agentes das forças de segurança (policiais) no exercício da função ou em decorrência dela, ou contra seu cônjuge ou parente até o terceiro grau, por essa condição. Essa hipótese:",
   "é a do inciso VII, atualmente com a redação da Lei 15.134/2025",
   ["é a do inciso VI, vigente em sua redação original", "não existe no Código Penal", "é causa de diminuição de pena", "é circunstância atenuante genérica"],
   ["Art. 121, § 2º, VII: homicídio contra autoridade ou agente descrito nos arts. 142 e 144 da CF, integrantes do sistema prisional e da Força Nacional de Segurança Pública, e demais agentes e membros da Justiça listados, no exercício da função ou em decorrência dela, ou contra cônjuge, companheiro ou parente até o terceiro grau, em razão dessa condição (redação da Lei 15.134/2025).", "O inciso VI, do feminicídio, foi revogado pela Lei 14.994/2024 (passou ao art. 121-A)."], "Homicídio de policial por causa da função: qualificadora do § 2º, VII.", "A qualificadora do inciso VII.")
Qs(E, "A lesão corporal de natureza grave (art. 129, § 1º, do CP) tem pena de reclusão de:",
   "1 a 5 anos",
   ["3 meses a 1 ano", "2 a 8 anos", "4 a 12 anos", "6 a 20 anos"],
   ["Art. 129, caput: lesão corporal leve, detenção de 3 meses a 1 ano. § 1º: grave (incapacidade para as ocupações habituais por mais de 30 dias, perigo de vida, debilidade permanente, aceleração de parto), reclusão de 1 a 5 anos.", "§ 2º: gravíssima, reclusão de 2 a 8 anos. § 3º: lesão seguida de morte, reclusão de 4 a 12 anos."], "Lesão: leve 3m–1a; grave 1–5; gravíssima 2–8; seguida de morte 4–12.", "A pena da lesão corporal grave.")
Qs(E, "Na lesão corporal seguida de morte (art. 129, § 3º, do CP), em que as circunstâncias evidenciam que o agente não quis o resultado morte, nem assumiu o risco de produzi-lo, a pena é de:",
   "reclusão de 4 a 12 anos",
   ["reclusão de 1 a 5 anos", "detenção de 3 meses a 1 ano", "reclusão de 6 a 20 anos", "reclusão de 2 a 8 anos"],
   ["Art. 129, § 3º: se resulta morte e as circunstâncias evidenciam que o agente não quis o resultado, nem assumiu o risco de produzi-lo. Pena: reclusão de 4 a 12 anos."], "Lesão seguida de morte (preterdolosa): 4 a 12 anos.", "A pena do art. 129, § 3º.")
Qs(E, "Atribuir falsamente a alguém fato definido como crime é:",
   "calúnia (art. 138), com detenção de 6 meses a 2 anos e multa",
   ["difamação (art. 139), com detenção de 3 meses a 1 ano", "injúria (art. 140), com detenção de 1 a 6 meses", "denunciação caluniosa, com detenção de 6 meses", "ameaça (art. 147), com detenção de 1 a 6 meses"],
   ["Art. 138: caluniar alguém, imputando-lhe falsamente fato definido como crime. Pena: detenção de 6 meses a 2 anos e multa.", "Difamação (art. 139): imputar fato ofensivo à reputação (detenção de 3 meses a 1 ano e multa). Injúria (art. 140): ofender a dignidade ou o decoro (detenção de 1 a 6 meses ou multa)."], "Calúnia: falso fato crime. Difamação: fato ofensivo. Injúria: xingamento (qualidade negativa).", "O crime de calúnia e sua pena.")
Qs(E, "Pela injúria qualificada pelo uso de elementos referentes a raça, cor, etnia, religião, origem ou condição de pessoa idosa ou com deficiência (art. 140, § 3º, do CP), a pena é de:",
   "reclusão de 1 a 3 anos e multa",
   ["detenção de 1 a 6 meses ou multa", "detenção de 3 meses a 1 ano e multa", "reclusão de 2 a 5 anos", "somente multa"],
   ["Art. 140, § 3º: injúria com utilização de elementos referentes a raça, cor, etnia, religião, origem ou condição de pessoa idosa ou com deficiência. Pena: reclusão de 1 a 3 anos e multa (Lei 14.532/2023, no que toca a raça e correlatos)."], "Injúria discriminatória (§ 3º): reclusão de 1 a 3 anos e multa.", "A pena da injúria qualificada.")
Qs(E, "O crime de ameaça (art. 147 do CP) tem pena de detenção de 1 a 6 meses, ou multa. Quando cometido contra a mulher por razões da condição de sexo feminino (§ 1º, Lei 14.994/2024), a pena é:",
   "aplicada em dobro",
   ["aumentada de um terço", "diminuída de metade", "convertida em multa", "aumentada de um sexto"],
   ["Art. 147, caput: detenção de 1 a 6 meses, ou multa. § 1º: se a ameaça é praticada contra a mulher por razões da condição de sexo feminino, aplica-se a pena em dobro.", "§ 2º: a ação penal é pública condicionada à representação, exceto no caso do § 1º."], "Ameaça contra mulher (razões de sexo feminino): pena em dobro.", "O efeito do § 1º do art. 147.")
Qs(E, "O crime de perseguição (stalking, art. 147-A do CP), cometido por quem ameaça a integridade física ou psicológica, restringe a capacidade de locomoção ou invade ou perturba a esfera de liberdade ou privacidade da vítima de forma reiterada, tem pena de:",
   "reclusão de 6 meses a 2 anos e multa",
   ["detenção de 1 a 6 meses", "reclusão de 2 a 5 anos", "reclusão de 1 a 3 anos", "somente multa"],
   ["Art. 147-A: perseguir alguém, reiteradamente e por qualquer meio. Pena: reclusão de 6 meses a 2 anos e multa.", "§ 3º: procede-se mediante representação."], "Stalking: reclusão de 6 meses a 2 anos e multa.", "A pena do art. 147-A.")
Qs(E, "O sequestro ou cárcere privado (art. 148 do CP), na forma simples, é punido com reclusão de 1 a 3 anos. A pena passa a ser de 2 a 5 anos, entre outras hipóteses, se a privação da liberdade dura mais de:",
   "quinze dias",
   ["24 horas", "três dias", "dez dias", "trinta dias"],
   ["Art. 148, caput: reclusão de 1 a 3 anos. § 1º: reclusão de 2 a 5 anos se, entre outras hipóteses, a privação da liberdade dura mais de quinze dias.", "Também se a vítima é menor de 18 anos, ascendente, descendente, cônjuge ou maior de 60, internada em casa de saúde, ou se o crime tem fins libidinosos."], "Cárcere: simples 1–3; qualificado (mais de 15 dias etc.) 2–5.", "Uma qualificadora do sequestro.")
Qs(E, "O crime de violação de domicílio (art. 150 do CP) é punido, na forma simples, com:",
   "detenção de 1 a 3 meses, ou multa",
   ["reclusão de 1 a 4 anos", "detenção de 6 meses a 2 anos", "reclusão de 2 a 5 anos", "detenção de 1 a 3 anos"],
   ["Art. 150: entrar ou permanecer, clandestina ou astuciosamente, ou contra a vontade expressa ou tácita de quem de direito, em casa alheia ou em suas dependências. Pena: detenção de 1 a 3 meses, ou multa.", "§ 1º: se cometido durante a noite, em lugar ermo, com violência ou arma, ou por duas ou mais pessoas, detenção de 6 meses a 2 anos, além da pena da violência."], "Violação de domicílio: 1 a 3 meses (detenção) ou multa.", "A pena do art. 150.")

# ---------- Crimes contra o patrimônio ----------
base("arts. 155 a 180")
Qs(E, "O crime de furto (art. 155, caput, do CP), conforme a redação vigente conferida no texto compilado do Planalto, é punido com:",
   "reclusão de 1 a 6 anos e multa",
   ["detenção de 1 a 3 anos", "reclusão de 6 a 10 anos e multa", "reclusão de 2 a 8 anos e multa", "detenção de 6 meses a 2 anos"],
   ["Art. 155, caput: subtrair, para si ou para outrem, coisa alheia móvel. Pena: reclusão de 1 a 6 anos e multa (redação dada pela Lei 15.397/2026).", "§ 4º (qualificado): reclusão de 2 a 8 anos e multa, por exemplo mediante rompimento de obstáculo, abuso de confiança, fraude, escalada ou destreza, chave falsa ou concurso de duas ou mais pessoas."], "Furto: 1–6 (simples); 2–8 (qualificado).", "A pena do furto, na redação vigente.")
Qs(E, "O furto qualificado pelo concurso de duas ou mais pessoas (art. 155, § 4º, IV, do CP) tem pena de:",
   "reclusão de 2 a 8 anos e multa",
   ["reclusão de 1 a 6 anos", "reclusão de 4 a 10 anos e multa", "detenção de 1 a 3 anos", "reclusão de 6 a 12 anos"],
   ["Art. 155, § 4º, IV: furto cometido mediante concurso de duas ou mais pessoas. Pena: reclusão de 2 a 8 anos e multa."], "Furto qualificado: 2 a 8 anos.", "A pena do furto qualificado.")
Qs(E, "O furto de veículo automotor que venha a ser transportado para outro Estado ou para o exterior (art. 155, § 5º, do CP) tem pena de:",
   "reclusão de 4 a 10 anos e multa",
   ["reclusão de 1 a 6 anos", "reclusão de 2 a 8 anos e multa", "detenção de 1 a 3 anos", "reclusão de 6 a 10 anos"],
   ["Art. 155, § 5º: a pena é de reclusão de 4 a 10 anos e multa, se a subtração for de veículo automotor que venha a ser transportado para outro Estado ou para o exterior (redação vigente)."], "Furto de veículo levado a outro Estado/exterior: 4–10 anos.", "A pena do art. 155, § 5º.")
Qs(E, "O roubo (art. 157, caput, do CP), conforme a redação vigente conferida no texto compilado do Planalto, é punido com:",
   "reclusão de 6 a 10 anos e multa",
   ["reclusão de 1 a 6 anos", "reclusão de 4 a 10 anos e multa", "detenção de 1 a 3 anos", "reclusão de 8 a 15 anos"],
   ["Art. 157, caput: subtrair coisa móvel alheia, para si ou para outrem, mediante grave ameaça ou violência a pessoa, ou depois de havê-la, por qualquer meio, reduzido à impossibilidade de resistência. Pena: reclusão de 6 a 10 anos e multa (redação dada pela Lei 15.397/2026)."], "Roubo: reclusão de 6 a 10 anos e multa (redação vigente).", "A pena do roubo, na redação vigente.")
Qs(E, "No roubo (art. 157 do CP), se da violência resulta morte (latrocínio, § 3º, II), a pena é de:",
   "reclusão de 24 a 30 anos e multa",
   ["reclusão de 12 a 30 anos", "reclusão de 20 a 40 anos", "reclusão de 7 a 18 anos", "reclusão de 6 a 20 anos"],
   ["Art. 157, § 3º: se da violência resulta lesão corporal grave, a pena é de reclusão de 7 a 18 anos e multa; se resulta morte, reclusão de 24 a 30 anos e multa (redação vigente)."], "Roubo: lesão grave 7–18; morte (latrocínio) 24–30.", "A pena do latrocínio.")
Qs(E, "Considerando o roubo (art. 157, § 2º-A), a pena aumenta-se de dois terços se a violência ou ameaça é exercida com emprego de:",
   "arma de fogo",
   ["arma branca, somente", "qualquer objeto", "a mão livre", "telefone celular"],
   ["Art. 157, § 2º-A, I: a pena aumenta-se de 2/3 se a violência ou ameaça é exercida com emprego de arma de fogo.", "A arma branca ensejava aumento de 1/3 até metade (art. 157, § 2º, VII), e o § 2º-B dobra a pena se a arma de fogo for de uso restrito ou proibido."], "Roubo com arma de fogo: +2/3. Arma de fogo restrita/proibida: pena em dobro.", "A causa de aumento do roubo com arma de fogo.")
Qs(E, "Constranger alguém, mediante violência ou grave ameaça, e com o intuito de obter indevida vantagem econômica, a fazer, tolerar que se faça ou deixar de fazer alguma coisa é:",
   "extorsão (art. 158), com reclusão de 4 a 10 anos e multa",
   ["roubo (art. 157), com reclusão de 4 a 10 anos", "furto (art. 155), com reclusão de 1 a 4 anos", "estelionato (art. 171), com reclusão de 4 a 10 anos", "constrangimento ilegal (art. 146), com detenção de 3 meses a 1 ano"],
   ["Art. 158: constranger alguém, mediante violência ou grave ameaça, e com o intuito de obter para si ou para outrem indevida vantagem econômica, a fazer, tolerar que se faça ou deixar de fazer alguma coisa. Pena: reclusão de 4 a 10 anos e multa.", "No roubo, o agente subtrai; na extorsão, a vítima colabora, ainda que forçada."], "Extorsão: reclusão de 4 a 10 anos; exige a colaboração da vítima.", "A distinção entre roubo e extorsão.")
Qs(E, "A extorsão mediante sequestro (art. 159 do CP), na forma simples, tem pena de:",
   "reclusão de 8 a 15 anos",
   ["reclusão de 4 a 10 anos", "reclusão de 6 a 10 anos", "reclusão de 12 a 20 anos", "detenção de 1 a 4 anos"],
   ["Art. 159, caput: sequestrar pessoa com o fim de obter, para si ou para outrem, qualquer vantagem, como condição ou preço do resgate. Pena: reclusão de 8 a 15 anos.", "§ 1º: reclusão de 12 a 20 anos se o sequestro dura mais de 24 horas, se o sequestrado é menor de 18 ou maior de 60 anos, ou se o crime é cometido por bando ou quadrilha."], "Extorsão mediante sequestro: 8–15; qualificada (mais de 24h etc.) 12–20.", "A pena do art. 159.")
Qs(E, "No crime de extorsão mediante sequestro, se o crime é cometido por mais de uma pessoa e um deles o denuncia à autoridade, facilitando a libertação do sequestrado, ele (art. 159, § 4º):",
   "tem a pena reduzida de um a dois terços",
   ["fica isento de pena", "tem a pena aumentada de um terço", "responde por crime autônomo", "não tem qualquer benefício"],
   ["Art. 159, § 4º: se o crime é cometido em concurso, o concorrente que o denunciar à autoridade, facilitando a libertação do sequestrado, terá sua pena reduzida de um a dois terços."], "Delação na extorsão mediante sequestro: redução de 1/3 a 2/3.", "O benefício da delação do art. 159, § 4º.")
Qs(E, "O crime de apropriação indébita (art. 168 do CP) tem pena de reclusão de 1 a 4 anos e multa. A pena é aumentada de um terço quando o agente recebeu a coisa, entre outras hipóteses:",
   "em razão de ofício, emprego ou profissão",
   ["por doação", "por herança", "em empréstimo gratuito entre amigos", "por achado casual"],
   ["Art. 168, caput: apropriar-se de coisa alheia móvel, de que tem a posse ou a detenção. Pena: reclusão de 1 a 4 anos e multa.", "§ 1º: aumento de um terço se o agente recebeu a coisa em depósito necessário; na qualidade de tutor, curador, síndico, liquidatário, inventariante, testamenteiro ou depositário judicial; ou em razão de ofício, emprego ou profissão."], "Apropriação indébita: aumento de 1/3 se por ofício, emprego ou profissão.", "A causa de aumento do § 1º.")
Qs(E, "O estelionato (art. 171, caput, do CP) é punido com:",
   "reclusão de 1 a 5 anos e multa",
   ["reclusão de 2 a 6 anos", "reclusão de 4 a 10 anos", "detenção de 1 a 3 anos", "reclusão de 6 a 10 anos"],
   ["Art. 171: obter, para si ou para outrem, vantagem ilícita, em prejuízo alheio, induzindo ou mantendo alguém em erro, mediante artifício, ardil ou qualquer outro meio fraudulento. Pena: reclusão de 1 a 5 anos e multa.", "A fraude eletrônica (§ 2º-A) tem pena de reclusão de 4 a 8 anos e multa."], "Estelionato: 1 a 5 anos; fraude eletrônica: 4 a 8 anos.", "A pena do estelionato.")
Qs(E, "No estelionato, a fraude eletrônica (art. 171, § 2º-A, do CP), cometida com a utilização de informações fornecidas pela vítima ou por terceiro induzido a erro por meio de redes sociais, contatos telefônicos ou envio de correio eletrônico fraudulento, tem pena de:",
   "reclusão de 4 a 8 anos e multa",
   ["reclusão de 1 a 5 anos", "reclusão de 2 a 6 anos", "detenção de 6 meses a 2 anos", "reclusão de 8 a 15 anos"],
   ["Art. 171, § 2º-A: a pena é de reclusão de 4 a 8 anos e multa, se a fraude é cometida com a utilização de informações fornecidas pela vítima ou por terceiro induzido a erro por meio de redes sociais, contatos telefônicos, envio de correio eletrônico fraudulento ou por qualquer outro meio fraudulento análogo."], "Fraude eletrônica: reclusão de 4 a 8 anos e multa.", "A pena da fraude eletrônica.")
Qs(E, "A receptação simples (art. 180, caput, do CP), conforme a redação vigente conferida no texto compilado do Planalto, é punida com:",
   "reclusão de 2 a 6 anos e multa",
   ["reclusão de 1 a 4 anos e multa", "detenção de 1 mês a 1 ano", "reclusão de 3 a 8 anos e multa", "reclusão de 6 a 10 anos"],
   ["Art. 180, caput: adquirir, receber, transportar, conduzir ou ocultar, em proveito próprio ou alheio, coisa que sabe ser produto de crime, ou influir para que terceiro, de boa-fé, a adquira, receba ou oculte. Pena: reclusão de 2 a 6 anos e multa (redação vigente).", "§ 1º (qualificada, atividade comercial ou industrial): reclusão de 3 a 8 anos e multa. § 3º (receptação culposa): detenção de 1 mês a 1 ano, ou multa, ou ambas."], "Receptação: simples 2–6; qualificada 3–8; culposa detenção de 1 mês a 1 ano.", "A pena da receptação.")
Qs(E, "A receptação é punível, segundo o art. 180, § 4º, do CP, mesmo que:",
   "desconhecido ou isento de pena o autor do crime de que proveio a coisa",
   ["a coisa tenha sido obtida por contravenção penal", "o receptador seja primário", "o crime anterior tenha prescrito há mais de 20 anos", "o receptador seja parente do autor do crime"],
   ["Art. 180, § 4º: a receptação é punível, ainda que desconhecido ou isento de pena o autor do crime de que proveio a coisa."], "Receptação: independe de se conhecer ou punir o autor do crime anterior.", "A autonomia da receptação.")

# ---------- Dignidade sexual e mortos ----------
base("arts. 209 a 218-C")
Qs(E, "O estupro (art. 213, caput, do CP) é punido com reclusão de:",
   "6 a 10 anos",
   ["4 a 8 anos", "8 a 12 anos", "8 a 15 anos", "10 a 18 anos"],
   ["Art. 213: constranger alguém, mediante violência ou grave ameaça, a ter conjunção carnal ou a praticar ou permitir que com ele se pratique outro ato libidinoso. Pena: reclusão de 6 a 10 anos.", "§ 1º: lesão grave ou vítima maior de 14 e menor de 18 anos, reclusão de 8 a 12 anos. § 2º: morte, reclusão de 12 a 30 anos."], "Estupro: 6–10; lesão grave/14–18 anos: 8–12; morte: 12–30.", "A pena do estupro.")
Qs(E, "O estupro de vulnerável (art. 217-A do CP), que consiste em ter conjunção carnal ou praticar outro ato libidinoso com menor de 14 anos, é punido com reclusão de:",
   "10 a 18 anos e multa",
   ["6 a 10 anos", "8 a 12 anos", "12 a 30 anos", "8 a 15 anos"],
   ["Art. 217-A: ter conjunção carnal ou praticar outro ato libidinoso com menor de 14 anos. Pena: reclusão de 10 a 18 anos e multa (redação dada pela Lei 15.280/2025).", "§ 4º-A (Lei 15.353/2026): a vulnerabilidade é presumida de forma absoluta, sem possibilidade de relativização."], "Estupro de vulnerável (menor de 14): reclusão de 10 a 18 anos.", "A pena do art. 217-A.")
Qs(E, "Praticar contra alguém e sem a sua anuência ato libidinoso com o objetivo de satisfazer a própria lascívia ou a de terceiro é crime de importunação sexual (art. 215-A do CP). A pena é de:",
   "reclusão de 1 a 5 anos, se o ato não constitui crime mais grave",
   ["detenção de 1 a 3 meses", "reclusão de 6 a 10 anos", "reclusão de 8 a 12 anos", "somente multa"],
   ["Art. 215-A: praticar contra alguém e sem a sua anuência ato libidinoso com o objetivo de satisfazer a própria lascívia ou a de terceiro. Pena: reclusão de 1 a 5 anos, se o ato não constitui crime mais grave."], "Importunação sexual: reclusão de 1 a 5 anos (subsidiário).", "O crime e a pena do art. 215-A.")
Qs(E, "Oferecer, trocar, disponibilizar, transmitir, vender ou expor à venda cena de estupro ou de nudez ou ato sexual ou libidinoso sem o consentimento da vítima (art. 218-C do CP) é punido com:",
   "reclusão de 4 a 10 anos e multa, se o fato não constitui crime mais grave",
   ["detenção de 1 a 3 meses", "reclusão de 1 a 5 anos", "reclusão de 6 a 10 anos", "somente multa"],
   ["Art. 218-C: pena de reclusão de 4 a 10 anos e multa, se o fato não constitui crime mais grave (redação dada pela Lei 15.280/2025).", "§ 1º: aumento de um terço a dois terços se o agente mantém ou tenha mantido relação íntima de afeto com a vítima ou com o fim de vingança ou humilhação."], "Divulgação de cena de estupro ou nudez sem consentimento: 4–10 anos.", "A pena do art. 218-C.")
Qs(E, "Violar ou profanar sepultura ou urna funerária (art. 210 do CP) é crime punido com:",
   "reclusão de 1 a 3 anos e multa",
   ["detenção de 1 mês a 1 ano", "detenção de 1 a 3 anos", "reclusão de 6 a 10 anos", "somente multa"],
   ["Art. 210: violar ou profanar sepultura ou urna funerária. Pena: reclusão de 1 a 3 anos e multa.", "Art. 209: impedir ou perturbar enterro ou cerimônia funerária (detenção de 1 mês a 1 ano, ou multa). Art. 211: destruir, subtrair ou ocultar cadáver (reclusão de 1 a 3 anos e multa). Art. 212: vilipendiar cadáver ou suas cinzas (detenção de 1 a 3 anos e multa)."], "Mortos: 209 (cerimônia) 1m–1a; 210 (sepultura) 1–3 rec.; 211 (ocultar cadáver) 1–3 rec.; 212 (vilipêndio) 1–3 det.", "A pena do art. 210.")
Qs(E, "O vilipêndio a cadáver ou a suas cinzas (art. 212 do CP) é punido com:",
   "detenção de 1 a 3 anos e multa",
   ["reclusão de 1 a 3 anos e multa", "detenção de 1 mês a 1 ano", "reclusão de 6 a 10 anos", "somente multa"],
   ["Art. 212: vilipendiar cadáver ou suas cinzas. Pena: detenção de 1 a 3 anos e multa."], "Vilipêndio a cadáver: detenção de 1 a 3 anos.", "A pena do art. 212.")

salvar()
