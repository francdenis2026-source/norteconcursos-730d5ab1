#!/usr/bin/env python3
"""Código Penal (cargo Oficial Investigador): fé pública, crimes de funcionário público e contra a administração da justiça.
Penas e elementos conferidos no texto compilado (Planalto: https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm).
python3 scripts/content-penal-3.py"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar, lei
F = "penal_func"

qlib.LEI = [lei("Decreto-Lei 2.848/1940 (Código Penal), texto compilado", "arts. 297 a 347", "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm")]
def alt(*xs): return list(xs)

Q(F, "Apropriar-se o funcionário público de bem de que tem a posse em razão do cargo, em proveito próprio ou alheio, é o crime de:",
  "peculato (art. 312), com reclusão de 2 a 12 anos e multa",
  [("concussão (art. 316), com detenção de 3 meses a 1 ano", "Concussão é exigir vantagem indevida; a pena é reclusão de 2 a 12 anos."),
   ("prevaricação (art. 319), com reclusão de 2 a 12 anos", "Prevaricação é retardar ou deixar de praticar ato por interesse pessoal; a pena é detenção de 3 meses a 1 ano."),
   ("corrupção ativa (art. 333), com detenção de 1 ano", "Corrupção ativa é de quem oferece vantagem ao funcionário."),
   ("advocacia administrativa (art. 321), com reclusão de 2 a 12 anos", "Advocacia administrativa é patrocinar interesse privado na administração; pena de detenção.")],
  ["Art. 312: apropriar-se o funcionário público de dinheiro, valor ou outro bem móvel, público ou particular, de que tem a posse em razão do cargo, ou desviá-lo, em proveito próprio ou alheio.", "Pena: reclusão de 2 a 12 anos e multa."],
  "Peculato: posse em razão do cargo + apropriar/desviar.", "O crime descrito.")

Q(F, "No peculato culposo, a reparação do dano antes da sentença irrecorrível:",
  "extingue a punibilidade; se posterior, reduz de metade a pena imposta",
  [("é irrelevante para a pena", "O art. 312, § 3º, prevê efeitos: extinção da punibilidade ou redução."),
   ("sempre aumenta a pena", "A reparação beneficia o agente, não o prejudica."),
   ("extingue a punibilidade mesmo se posterior à sentença irrecorrível", "Depois da sentença irrecorrível, só reduz a pena pela metade."),
   ("só tem efeito no peculato doloso", "O § 3º trata do peculato culposo.")],
  ["Art. 312, § 2º: peculato culposo é de detenção de 3 meses a 1 ano.", "§ 3º: se a reparação do dano precede a sentença irrecorrível, extingue a punibilidade; se posterior, reduz de metade a pena imposta."],
  "Peculato culposo: repara antes da sentença = extingue; depois = metade.", "Efeito da reparação do dano no peculato culposo.")

Q(F, "Exigir, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida é:",
  "concussão (art. 316), com reclusão de 2 a 12 anos e multa",
  [("corrupção passiva (art. 317), porque é a única hipótese em que o funcionário exige", "Na corrupção passiva o verbo é solicitar, receber ou aceitar promessa; exigir é a concussão."),
   ("prevaricação (art. 319), com detenção de 3 meses a 1 ano", "Prevaricação é retardar ou deixar de praticar ato por interesse pessoal."),
   ("peculato (art. 312), com detenção de 3 meses a 1 ano", "Peculato é apropriar-se ou desviar bem de que tem a posse."),
   ("corrupção ativa (art. 333), com reclusão de 1 a 3 anos", "Corrupção ativa é oferecer ou prometer vantagem a funcionário.")],
  ["Art. 316 do CP: exigir, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida.", "Pena: reclusão de 2 a 12 anos e multa (redação da Lei 13.964/2019)."],
  "Concussão = exigir. Corrupção passiva = solicitar, receber ou aceitar promessa.", "O crime e sua pena.")

Q(F, "Na corrupção passiva (art. 317), a pena é aumentada em um terço quando, em consequência da vantagem ou promessa, o funcionário:",
  "retarda ou deixa de praticar qualquer ato de ofício, ou o pratica infringindo dever funcional",
  [("apenas comunica o fato ao superior", "Comunicar o fato não é causa de aumento."),
   ("devolve a vantagem antes de qualquer ato", "A devolução não gera aumento."),
   ("é advertido por escrito", "A advertência não é causa de aumento."),
   ("trabalha em horário extraordinário", "Não é causa de aumento.")],
  ["Art. 317, § 1º: a pena é aumentada de um terço se, em consequência da vantagem ou promessa, o funcionário retarda ou deixa de praticar qualquer ato de ofício ou o pratica infringindo dever funcional.", "Pena do caput: reclusão de 2 a 12 anos e multa."],
  "Corrupção passiva: aumento de 1/3 se retarda, omite ou infringe dever.", "A causa de aumento do § 1º.")

Q(F, "Praticar o funcionário público, a pedido ou influência de outrem, ato de ofício com infração de dever funcional (corrupção privilegiada, art. 317, § 2º) tem pena de:",
  "detenção de 3 meses a 1 ano, ou multa",
  [("reclusão de 2 a 12 anos e multa", "É a pena do caput da corrupção passiva."),
   ("reclusão de 3 a 8 anos", "É a pena do excesso de exação (art. 316, § 1º)."),
   ("detenção de 6 meses a 2 anos", "Não é a pena do § 2º."),
   ("somente advertência", "Há pena criminal.")],
  ["Art. 317, § 2º: se o funcionário pratica, deixa de praticar ou retarda ato de ofício, com infração de dever funcional, cedendo a pedido ou influência de outrem.", "Pena: detenção de 3 meses a 1 ano, ou multa."],
  "Corrupção privilegiada (cede a pedido): detenção de 3 meses a 1 ano, ou multa.", "A pena do art. 317, § 2º.")

Q(F, "Retardar ou deixar de praticar, indevidamente, ato de ofício, ou praticá-lo contra disposição expressa de lei, para satisfazer interesse ou sentimento pessoal, é o crime de:",
  "prevaricação (art. 319), com detenção de 3 meses a 1 ano e multa",
  [("concussão (art. 316), com reclusão de 2 a 12 anos", "Concussão exige vantagem indevida."),
   ("corrupção passiva (art. 317), com reclusão de 2 a 12 anos", "Aqui não há vantagem; o motivo é interesse ou sentimento pessoal."),
   ("peculato (art. 312), com reclusão de 2 a 12 anos", "Peculato é apropriar-se ou desviar bem."),
   ("condescendência criminosa (art. 320), com detenção de 15 dias a 1 mês", "Condescendência criminosa é deixar de responsabilizar subordinado por indulgência.")],
  ["Art. 319 do CP: retardar ou deixar de praticar, indevidamente, ato de ofício, ou praticá-lo contra disposição expressa de lei, para satisfazer interesse ou sentimento pessoal.", "Pena: detenção de 3 meses a 1 ano e multa."],
  "Prevaricação: ato de ofício por interesse ou sentimento pessoal, sem vantagem.", "O crime descrito.")

Q(F, "O funcionário público que, por indulgência, deixa de responsabilizar subordinado que cometeu infração no exercício do cargo, comete:",
  "condescendência criminosa (art. 320)",
  [("prevaricação (art. 319)", "Prevaricação é por interesse ou sentimento pessoal; aqui é por indulgência (tolerância) com subordinado."),
   ("advocacia administrativa (art. 321)", "Advocacia administrativa é patrocinar interesse privado."),
   ("violência arbitrária (art. 322)", "Violência arbitrária é praticar violência no exercício da função."),
   ("peculato culposo (art. 312, § 2º)", "Não há apropriação ou desvio.")],
  ["Art. 320: deixar o funcionário, por indulgência, de responsabilizar subordinado que cometeu infração no exercício do cargo ou, quando lhe falte competência, não levar o fato ao conhecimento da autoridade competente.", "Pena: detenção de 15 dias a 1 mês, ou multa."],
  "Indulgência com subordinado: condescendência criminosa.", "O crime descrito.")

Q(F, "Praticar violência no exercício da função ou a pretexto de exercê-la é o crime de violência arbitrária (art. 322), cuja pena é de:",
  "detenção de 6 meses a 3 anos, além da pena correspondente à violência",
  [("reclusão de 2 a 12 anos", "Não é a pena do art. 322."),
   ("detenção de 3 meses a 1 ano, absorvendo a violência", "O art. 322 soma-se à pena da violência."),
   ("apenas multa", "Há pena de detenção."),
   ("detenção de 15 dias a 1 mês", "Essa é a pena da condescendência criminosa.")],
  ["Art. 322 do CP: praticar violência, no exercício de função ou a pretexto de exercê-la.", "Pena: detenção de 6 meses a 3 anos, além da pena correspondente à violência."],
  "Violência arbitrária: pena + pena da violência.", "A pena do art. 322.")

Q(F, "Revelar fato de que o funcionário tem ciência em razão do cargo e que deva permanecer em segredo, ou facilitar-lhe a revelação, configura:",
  "violação de sigilo funcional (art. 325)",
  [("prevaricação (art. 319)", "Não há ato de ofício retardado; o núcleo é a revelação."),
   ("falso testemunho (art. 342)", "Falso testemunho é afirmação falsa em processo."),
   ("corrupção passiva (art. 317)", "Não há vantagem indevida."),
   ("desobediência (art. 330)", "Desobediência é descumprir ordem legal de funcionário.")],
  ["Art. 325: revelar fato de que tem ciência em razão do cargo e que deva permanecer em segredo, ou facilitar-lhe a revelação.", "Pena: detenção de 6 meses a 2 anos, ou multa, se o fato não constitui crime mais grave. Se resulta dano à Administração ou a outrem, reclusão de 2 a 6 anos e multa (§ 2º)."],
  "Sigilo funcional: revelou ou facilitou revelar segredo do cargo.", "O crime do art. 325.")

Q(F, "Para fins penais, considera-se funcionário público quem exerce cargo, emprego ou função pública:",
  "ainda que transitoriamente ou sem remuneração",
  [("somente se for efetivo e estável", "O art. 327 é amplo: inclui transitório e não remunerado."),
   ("somente se receber remuneração", "A lei diz \"ainda que... sem remuneração\"."),
   ("somente se for concursado", "O conceito não exige concurso."),
   ("somente se for da administração direta", "O § 1º equipara quem atua em entidade paraestatal e em empresa contratada para atividade típica.")],
  ["Art. 327, caput: considera-se funcionário público, para os efeitos penais, quem, embora transitoriamente ou sem remuneração, exerce cargo, emprego ou função pública.", "O § 1º equipara quem exerce cargo em entidade paraestatal e quem trabalha em empresa prestadora de serviço contratada para atividade típica da Administração. O § 2º aumenta a pena em um terço para ocupantes de cargos em comissão ou funções de direção ou assessoramento."],
  "Funcionário público (penal): conceito amplo, até sem remuneração.", "O conceito do art. 327.")

Q(F, "Opor-se à execução de ato legal, mediante violência ou ameaça ao funcionário competente para executá-lo ou a quem lhe esteja prestando auxílio, é o crime de:",
  "resistência (art. 329), com detenção de 2 meses a 2 anos",
  [("desobediência (art. 330), com detenção de 15 dias a 6 meses", "Desobediência não exige violência ou ameaça; é descumprir ordem legal."),
   ("desacato (art. 331), com detenção de 6 meses a 2 anos", "Desacato é ofender o funcionário no exercício da função."),
   ("coação no curso do processo (art. 344), com reclusão de 1 a 4 anos", "Coação é contra quem atua em processo, para favorecer interesse."),
   ("violência arbitrária (art. 322), com detenção de 6 meses a 3 anos", "Violência arbitrária é cometida pelo funcionário, não contra ele.")],
  ["Art. 329: opor-se à execução de ato legal, mediante violência ou ameaça a funcionário competente para executá-lo ou a quem lhe esteja prestando auxílio.", "Pena: detenção de 2 meses a 2 anos. Se o ato não se executa em razão da resistência, reclusão de 1 a 3 anos (§ 1º). As penas somam-se às da violência (§ 2º)."],
  "Resistência = violência/ameaça contra quem executa ato legal.", "O crime descrito.")

Q(F, "Desobedecer a ordem legal de funcionário público, sem violência ou ameaça, configura:",
  "desobediência (art. 330), com detenção de 15 dias a 6 meses e multa",
  [("resistência (art. 329)", "A resistência exige violência ou ameaça."),
   ("desacato (art. 331)", "Desacato é ofender o funcionário, não descumprir ordem."),
   ("prevaricação (art. 319)", "Prevaricação é crime de funcionário, por interesse pessoal."),
   ("coação no curso do processo (art. 344)", "A coação exige violência ou grave ameaça.")],
  ["Art. 330: desobedecer a ordem legal de funcionário público.", "Pena: detenção de 15 dias a 6 meses e multa."],
  "Desobediência: descumprir ordem legal, sem violência.", "O crime descrito.")

Q(F, "Desacatar funcionário público no exercício da função ou em razão dela é crime previsto no art. 331 do CP, com pena de:",
  "detenção de 6 meses a 2 anos, ou multa",
  [("reclusão de 2 a 5 anos", "Essa é a pena do tráfico de influência."),
   ("detenção de 15 dias a 6 meses e multa", "É a pena da desobediência."),
   ("reclusão de 1 a 4 anos", "Não é a pena do desacato."),
   ("detenção de 2 meses a 2 anos", "É a pena da resistência.")],
  ["Art. 331 do CP: desacatar funcionário público no exercício da função ou em razão dela. Pena: detenção de 6 meses a 2 anos, ou multa.", "O dispositivo segue constante do texto compilado do Código Penal."],
  "Desacato: detenção de 6 meses a 2 anos, ou multa.", "A pena do art. 331.")

Q(F, "Solicitar, exigir, cobrar ou obter, para si ou para outrem, vantagem ou promessa de vantagem, a pretexto de influir em ato praticado por funcionário público no exercício da função, é:",
  "tráfico de influência (art. 332), com reclusão de 2 a 5 anos e multa",
  [("corrupção passiva (art. 317), com reclusão de 2 a 12 anos", "Na corrupção passiva o agente é o funcionário que age em razão da função; no tráfico, o agente alega influência sobre o funcionário."),
   ("corrupção ativa (art. 333)", "Corrupção ativa é oferecer ou prometer vantagem ao funcionário."),
   ("advocacia administrativa (art. 321)", "Advocacia administrativa é do funcionário que patrocina interesse privado."),
   ("concussão (art. 316)", "Concussão é a exigência feita pelo funcionário em razão da função.")],
  ["Art. 332: solicitar, exigir, cobrar ou obter vantagem ou promessa de vantagem a pretexto de influir em ato praticado por funcionário público no exercício da função.", "Pena: reclusão de 2 a 5 anos e multa. A pena aumenta da metade se o agente alega ou insinua que a vantagem também se destina ao funcionário."],
  "Tráfico de influência: \"a pretexto de influir\" no funcionário.", "O crime descrito.")

Q(F, "Oferecer ou prometer vantagem indevida a funcionário público para determiná-lo a praticar, omitir ou retardar ato de ofício é:",
  "corrupção ativa (art. 333), com reclusão de 2 a 12 anos e multa",
  [("corrupção passiva (art. 317), porque o funcionário não participa", "Quem oferece é o particular: corrupção ativa."),
   ("concussão (art. 316)", "Concussão é a exigência feita pelo funcionário."),
   ("tráfico de influência (art. 332)", "No tráfico, o agente vende a suposta influência."),
   ("advocacia administrativa (art. 321)", "Não se trata de patrocínio de interesse privado por funcionário.")],
  ["Art. 333 do CP: oferecer ou prometer vantagem indevida a funcionário público, para determiná-lo a praticar, omitir ou retardar ato de ofício.", "Pena: reclusão de 2 a 12 anos e multa; aumenta de um terço se o funcionário retarda ou omite o ato, ou o pratica infringindo dever funcional."],
  "Ativa = oferece/promete. Passiva = solicita, recebe, aceita.", "O crime descrito.")

# ---------- Fé pública ----------
Q(F, "Falsificar, no todo ou em parte, documento público, ou alterar documento público verdadeiro, é o crime de falsificação de documento público (art. 297), cuja pena é de:",
  "reclusão de 2 a 6 anos e multa",
  [("reclusão de 1 a 5 anos e multa", "É a pena da falsificação de documento particular (art. 298)."),
   ("detenção de 3 meses a 1 ano", "É a pena da falsa identidade (art. 307)."),
   ("reclusão de 1 a 3 anos", "É a pena da falsidade ideológica de documento particular."),
   ("reclusão de 2 a 12 anos", "Não é a pena do art. 297.")],
  ["Art. 297: falsificar, no todo ou em parte, documento público, ou alterar documento público verdadeiro.", "Pena: reclusão de 2 a 6 anos e multa. Se o agente é funcionário público e comete o crime prevalecendo-se do cargo, a pena aumenta de sexta parte (§ 1º)."],
  "Documento público: 2 a 6 anos. Particular: 1 a 5 anos.", "A pena do art. 297.")

Q(F, "A diferença essencial entre falsificação de documento (art. 297) e falsidade ideológica (art. 299) é que, na falsidade ideológica:",
  "o documento é formalmente verdadeiro, mas contém declaração falsa ou omissão de declaração que deveria constar",
  [("o documento é fisicamente adulterado ou criado", "Isso é falsidade material (arts. 297 e 298)."),
   ("só se pune quando o autor é funcionário público", "Qualquer pessoa pode cometê-la."),
   ("não é necessário o dolo de prejudicar direito ou alterar a verdade", "O art. 299 exige a finalidade de prejudicar direito, criar obrigação ou alterar a verdade sobre fato juridicamente relevante."),
   ("a pena é sempre de detenção", "A pena é de reclusão.")],
  ["Art. 299: omitir, em documento público ou particular, declaração que dele devia constar, ou nele inserir ou fazer inserir declaração falsa ou diversa da que devia ser escrita, com o fim de prejudicar direito, criar obrigação ou alterar a verdade sobre fato juridicamente relevante.", "Pena: reclusão de 1 a 5 anos e multa, se público; de 1 a 3 anos e multa, se particular."],
  "Material: mexe no papel. Ideológica: o papel é verdadeiro, o conteúdo é falso.", "A distinção entre falsidade material e ideológica.")

Q(F, "Atribuir-se ou atribuir a terceiro falsa identidade, para obter vantagem em proveito próprio ou alheio, ou para causar dano a outrem, é o crime de:",
  "falsa identidade (art. 307), com detenção de 3 meses a 1 ano, ou multa, se o fato não constitui elemento de crime mais grave",
  [("falsificação de documento público (art. 297), com reclusão de 2 a 6 anos", "Não há falsificação de documento; o crime é atribuir falsa identidade."),
   ("uso de documento falso (art. 304), com a mesma pena da falsificação", "Exige uso de documento falsificado."),
   ("uso de documento de identidade alheia (art. 308), com detenção de 4 meses a 2 anos e multa", "Exige usar documento de identidade de outra pessoa."),
   ("estelionato (art. 171), com reclusão de 1 a 5 anos", "Não é o tipo da falsa identidade.")],
  ["Art. 307: atribuir-se ou atribuir a terceiro falsa identidade para obter vantagem, em proveito próprio ou alheio, ou para causar dano a outrem.", "Pena: detenção de 3 meses a 1 ano, ou multa, se o fato não constitui elemento de crime mais grave."],
  "Falsa identidade: atribui a si ou a outro uma identidade que não é a real.", "O crime e sua pena.")

Q(F, "Usar como próprio passaporte, título de eleitor, caderneta de reservista ou qualquer documento de identidade alheia, ou ceder a outrem para que dele se utilize, é:",
  "uso de documento de identidade alheia (art. 308), com detenção de 4 meses a 2 anos e multa, se não for crime mais grave",
  [("falsa identidade (art. 307), com reclusão de 2 a 6 anos", "A falsa identidade é atribuir-se identidade falsa, e a pena é detenção de 3 meses a 1 ano, ou multa."),
   ("falsificação de documento público (art. 297)", "O documento não é falsificado: é verdadeiro, mas alheio."),
   ("falsidade ideológica (art. 299)", "Não há declaração falsa inserida em documento."),
   ("uso de documento falso (art. 304), com a pena do art. 297", "O documento não foi falsificado nem alterado.")],
  ["Art. 308: usar, como próprio, passaporte, título de eleitor, caderneta de reservista ou qualquer documento de identidade alheia ou ceder a outrem, para que dele se utilize, documento dessa natureza, próprio ou de terceiro.", "Pena: detenção de 4 meses a 2 anos e multa, se o fato não constitui elemento de crime mais grave."],
  "Documento verdadeiro de outra pessoa: art. 308.", "O crime descrito.")

Q(F, "Quem faz uso de documento público falsificado por outra pessoa, sabendo que é falso, comete:",
  "uso de documento falso (art. 304), com a mesma pena da falsificação do documento usado",
  [("nenhum crime, pois não foi quem falsificou", "O art. 304 pune quem faz uso do documento falsificado."),
   ("falsa identidade (art. 307), sempre", "Depende do caso; o uso de documento falso é o art. 304."),
   ("uso de documento de identidade alheia (art. 308)", "O documento é falso, não verdadeiro e alheio."),
   ("fraude processual (art. 347)", "Exige inovação artificiosa na pendência de processo.")],
  ["Art. 304: fazer uso de qualquer dos papéis falsificados ou alterados a que se referem os arts. 297 a 302.", "Pena: a cominada à falsificação ou à alteração."],
  "Uso de documento falso: mesma pena de quem falsificou.", "O crime do art. 304.")

Q(F, "Adulterar ou remarcar número de chassi ou qualquer sinal identificador de veículo automotor, de seus componentes ou equipamentos é crime do art. 311 do CP, com pena de:",
  "reclusão de 3 a 6 anos e multa",
  [("detenção de 3 meses a 1 ano", "Não é a pena do art. 311."),
   ("reclusão de 1 a 4 anos e multa", "Essa é a pena do art. 311-A (fraude em certame)."),
   ("reclusão de 2 a 12 anos", "Não é a pena do art. 311."),
   ("detenção de 4 meses a 2 anos", "Não é a pena do art. 311.")],
  ["Art. 311: adulterar ou remarcar número de chassi ou qualquer sinal identificador de veículo automotor, de seu componente ou equipamento.", "Pena: reclusão de 3 a 6 anos e multa. O § 3º, quando os incisos II e III são em atividade comercial ou industrial, prevê reclusão de 4 a 8 anos e multa."],
  "Adulteração de chassi: reclusão de 3 a 6 anos.", "A pena do art. 311.")

Q(F, "Utilizar ou divulgar, indevidamente, com o fim de beneficiar a si ou a outrem, conteúdo sigiloso de concurso público, de avaliação ou exame públicos, de processo seletivo para ingresso no ensino superior ou de exame ou processo seletivo previstos em lei, configura:",
  "fraude em certame de interesse público (art. 311-A), com reclusão de 1 a 4 anos e multa",
  [("falsidade ideológica (art. 299)", "Não há inserção de declaração falsa."),
   ("violação de sigilo funcional (art. 325)", "O art. 311-A trata de certames; o 325 trata de segredo do cargo."),
   ("estelionato (art. 171)", "O tipo específico é o do art. 311-A."),
   ("peculato (art. 312)", "Não há apropriação de bem por funcionário.")],
  ["Art. 311-A, incluído pela Lei 12.550/2011: utilizar ou divulgar indevidamente conteúdo sigiloso de concurso público, de avaliação ou de exame públicos, com o fim de beneficiar a si ou a outrem, ou de comprometer a credibilidade do certame.", "Pena: reclusão de 1 a 4 anos e multa. Se resulta dano à administração pública, reclusão de 2 a 6 anos e multa (§ 2º); se o agente é funcionário público, aumenta de um terço (§ 3º)."],
  "Cola em concurso (conteúdo sigiloso): art. 311-A.", "O crime descrito.")

# ---------- Contra a administração da justiça ----------
Q(F, "No crime de falso testemunho ou falsa perícia (art. 342), o fato deixa de ser punível se, antes da sentença no processo em que ocorreu o ilícito, o agente:",
  "se retrata ou declara a verdade",
  [("pede perdão judicial ao juiz", "Não é a hipótese do § 2º."),
   ("paga multa em dobro", "A lei não prevê isso."),
   ("fica em silêncio até o fim do processo", "O silêncio não afasta a punibilidade no § 2º."),
   ("apresenta documento novo", "O que afasta o crime é a retratação ou a declaração da verdade.")],
  ["Art. 342, § 2º: o fato deixa de ser punível se, antes da sentença no processo em que ocorreu o ilícito, o agente se retrata ou declara a verdade.", "Pena do caput: reclusão de 2 a 4 anos e multa."],
  "Falso testemunho: retratação antes da sentença extingue a punição.", "A hipótese de não punição do § 2º.")

Q(F, "A pena do falso testemunho (art. 342) é aumentada de um sexto a um terço se o crime é cometido:",
  "mediante suborno, ou com o fim de obter prova destinada a produzir efeito em processo penal, ou em processo civil em que for parte entidade da administração pública direta ou indireta",
  [("em horário de expediente", "Não é causa de aumento."),
   ("por testemunha que é parente da parte", "Não é a causa de aumento do § 1º."),
   ("por testemunha estrangeira", "Não é a causa de aumento."),
   ("somente se o juiz considerar conveniente", "É causa legal, não discricionária.")],
  ["Art. 342, § 1º: as penas aumentam-se de um sexto a um terço se o crime é praticado mediante suborno ou com o fim de obter prova destinada a produzir efeito em processo penal, ou em processo civil em que for parte entidade da administração pública direta ou indireta."],
  "Falso testemunho: suborno ou processo penal aumentam a pena de 1/6 a 1/3.", "A causa de aumento do § 1º.")

Q(F, "Inovar artificiosamente, na pendência de processo civil ou administrativo, o estado de lugar, de coisa ou de pessoa, com o fim de induzir a erro o juiz ou o perito, é o crime de:",
  "fraude processual (art. 347), com detenção de 3 meses a 2 anos e multa",
  [("falso testemunho (art. 342)", "Falso testemunho é afirmação falsa por testemunha, perito etc."),
   ("coação no curso do processo (art. 344)", "A coação exige violência ou grave ameaça."),
   ("falsidade ideológica (art. 299)", "Não é inserção de declaração falsa em documento."),
   ("favorecimento pessoal (art. 348)", "Favorecimento pessoal é auxiliar quem cometeu crime a subtrair-se à ação da autoridade.")],
  ["Art. 347: inovar artificiosamente, na pendência de processo civil ou administrativo, o estado de lugar, de coisa ou de pessoa, com o fim de induzir a erro o juiz ou o perito.", "Pena: detenção de 3 meses a 2 anos e multa. Se a inovação se destina a produzir efeito em processo penal, ainda que não iniciado, as penas aplicam-se em dobro."],
  "Fraude processual: mexer em lugar, coisa ou pessoa para enganar juiz ou perito (em dobro se for processo penal).", "O crime descrito.")

Q(F, "Usar de violência ou grave ameaça, com o fim de favorecer interesse próprio ou alheio, contra autoridade, parte ou outra pessoa que funciona ou é chamada a intervir em processo judicial, policial ou administrativo, é:",
  "coação no curso do processo (art. 344), com reclusão de 1 a 4 anos e multa, além da pena correspondente à violência",
  [("resistência (art. 329)", "Resistência é contra quem executa ato legal."),
   ("falso testemunho (art. 342)", "Não há afirmação falsa."),
   ("fraude processual (art. 347)", "Não há inovação artificiosa."),
   ("desobediência (art. 330)", "Desobediência é descumprir ordem legal, sem violência.")],
  ["Art. 344: usar de violência ou grave ameaça, com o fim de favorecer interesse próprio ou alheio, contra autoridade, parte ou qualquer outra pessoa que funciona ou é chamada a intervir em processo judicial, policial ou administrativo.", "Pena: reclusão de 1 a 4 anos e multa, além da pena correspondente à violência. O parágrafo único aumenta a pena em crimes contra a dignidade sexual (Lei 14.245/2021)."],
  "Coação no curso do processo: violência/ameaça contra quem atua no processo.", "O crime descrito.")

salvar()
