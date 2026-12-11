#!/usr/bin/env python3
"""Reescreve a resolução da questão da LGPD (art. 4º, III) com linguagem simples e exemplos do dia a dia."""
import json, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
html = qlib.HTML.read_text(encoding="utf-8")
a = html.index("const DATA = ") + len("const DATA = ")
data, end = json.JSONDecoder().raw_decode(html[a:])
Q = next(q for q in data["questions"] if q["q"].startswith("Sobre a aplicação da LGPD ao tratamento de dados para fins exclusivos de segurança pública"))
steps = [
 "<b>O que a questão pergunta:</b> a LGPD (lei que protege dados pessoais) vale quando a polícia usa dados de uma pessoa para investigar um crime? Isto é uma <b>exceção</b> da lei, e é isso que se cobra.",
 "<b>Regra geral:</b> a LGPD vale para quase todo uso de dados pessoais, por empresas e também pelo poder público. Pense no mercado que pede seu CPF no caixa: ele precisa seguir a LGPD.",
 "<b>A exceção (art. 4º, III):</b> a LGPD <b>não se aplica</b> quando os dados são usados <b>só</b> para quatro finalidades: <b>segurança pública</b>, <b>defesa nacional</b>, <b>segurança do Estado</b> ou <b>investigação e repressão de crimes</b>.",
 "<b>Por que existe:</b> imagine que o delegado precisasse pedir autorização ao suspeito para usar o nome, o endereço e o telefone dele na investigação. Ele diria não e nenhum crime seria apurado. Por isso, aqui <b>não se exige consentimento</b>.",
 "<b>Mas não é liberdade total:</b> esse tratamento será regido por <b>legislação específica</b>, com medidas <b>proporcionais e estritamente necessárias</b>, respeitando o devido processo legal e os direitos do titular. A polícia não pode usar os dados como quiser.",
 "<b>Cuidado com a palavra \"exclusivos\":</b> se a própria delegacia usa dados para fins comuns, como cadastrar visitantes ou pagar servidores, isso <b>não é investigação</b> e a LGPD <b>se aplica</b>. A exceção vale só para a finalidade de segurança pública e investigação.",
 "<b>Resposta: C.</b> A LGPD não se aplica a esse tratamento, que é regido por legislação específica com medidas proporcionais e necessárias.",
]
Q["ps"][1] = steps
Q["exp"] = ("<b>Em uma frase:</b> a LGPD tem uma exceção para investigação e segurança pública, e ali quem manda é uma lei específica. "
 "Passo 1: regra geral, a LGPD vale para quase tudo. Passo 2: art. 4º, III: ela <b>não se aplica</b> ao tratamento de dados <b>exclusivamente</b> para segurança pública, defesa nacional, segurança do Estado ou investigação e repressão de infrações penais. "
 "Passo 3: esse tratamento segue legislação específica, com medidas proporcionais e estritamente necessárias. Resposta: <b>C</b>."
 "<div class='exemplo'><b>No dia a dia:</b> (1) O delegado consulta o endereço de um suspeito no sistema e <b>não precisa do consentimento</b> dele: é investigação, fora da LGPD. "
 "(2) O mercado que guarda seu CPF para dar desconto <b>precisa seguir a LGPD</b>. "
 "(3) A mesma delegacia, ao cadastrar visitantes na portaria, faz uso administrativo e <b>deve seguir a LGPD</b>.</div>")
Q["dica"] = "LGPD não vale para uso exclusivo em investigação e segurança pública (art. 4º, III), mas a lei específica deve ser proporcional e necessária. Uso administrativo continua dentro da LGPD."
Q["ps"][2] = ("A: o art. 4º exclui esse tratamento da lei geral, então não se aplica integralmente. "
 "B: consentimento do investigado não é exigido; senão seria impossível investigar. "
 "D: a LGPD não proíbe a polícia de tratar dados; remete a uma lei específica. "
 "E: a LGPD vale também para o poder público; a exceção é só para finalidades como esta.")
qlib.HTML.write_text(html[:a] + json.dumps(data, ensure_ascii=False) + html[a + end:], encoding="utf-8")
print("ok")
