#!/usr/bin/env python3
"""TI: como diferenciar confidencialidade, integridade, autenticidade, não repúdio e disponibilidade
(com técnicas de memorização, tabela de ferramentas e exemplos) + questões de diferenciação. python3 scripts/content-ti-3.py"""
import sys, pathlib, json
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar

CR = "ti_cripto"
MARK = "Técnica das 5 perguntas"
BLOCO = """<h3>Como diferenciar: confidencialidade, integridade, autenticidade e não repúdio</h3>
<p><b>Técnica das 5 perguntas.</b> Leia o enunciado e pergunte o que aconteceu com a informação:</p>
<table><thead><tr><th>Princípio</th><th>Pergunta-chave</th><th>Ferramenta</th><th>Exemplo do dia a dia</th></tr></thead><tbody>
<tr><td><b>Confidencialidade</b></td><td>Alguém não autorizado pôde <b>ler</b>?</td><td>Criptografia, controle de acesso</td><td>Carta lacrada: só o destinatário abre.</td></tr>
<tr><td><b>Integridade</b></td><td>Alguém <b>alterou</b>?</td><td>Hash, assinatura digital</td><td>Lacre numerado: se mudou, mexeram.</td></tr>
<tr><td><b>Autenticidade</b></td><td>Quem enviou é <b>quem diz ser</b>?</td><td>Assinatura digital, certificado, senha/biometria</td><td>Documento com foto: prova quem você é.</td></tr>
<tr><td><b>Não repúdio</b></td><td>O autor pode <b>negar</b> depois?</td><td>Assinatura digital com certificado de uma AC (e carimbo do tempo)</td><td>Contrato assinado em cartório: não adianta dizer 'não fui eu'.</td></tr>
<tr><td><b>Disponibilidade</b></td><td>Está <b>acessível</b> quando preciso?</td><td>Backup, redundância, nobreak</td><td>Sistema fora do ar na hora da consulta.</td></tr>
</tbody></table>
<div class="exemplo"><b>Macete das palavras:</b> <b>L</b>er = confidencialidade; <b>A</b>lterar = integridade; <b>A</b>utor = autenticidade; <b>N</b>egar = não repúdio; <b>A</b>cessar = disponibilidade. Em prova, ache o verbo do enunciado.</div>
<p><b>O que cada ferramenta garante (e o que NÃO garante):</b></p>
<table><thead><tr><th>Ferramenta</th><th>Garante</th><th>Não garante</th></tr></thead><tbody>
<tr><td><b>Criptografia</b> (cifrar)</td><td>Confidencialidade</td><td>Autoria nem não repúdio</td></tr>
<tr><td><b>Hash</b></td><td>Integridade</td><td>Autoria (qualquer um calcula) e sigilo</td></tr>
<tr><td><b>Assinatura digital</b></td><td>Autenticidade, integridade e não repúdio</td><td><b>Sigilo</b> (o texto continua legível)</td></tr>
<tr><td><b>Certificado digital</b></td><td>Liga a chave pública à identidade (base da autenticidade)</td><td>Não cifra nem assina sozinho</td></tr>
<tr><td><b>Assinar + cifrar</b></td><td>Os quatro: sigilo, integridade, autoria e não repúdio</td><td>Disponibilidade (isso é backup)</td></tr>
</tbody></table>
<p><b>Qual chave usar?</b> Regra do <b>destinatário e do remetente</b>:</p>
<ul><li><b>Sigilo</b> (cifrar): chave <b>pública do destinatário</b>; ele decifra com a <b>privada</b> dele.</li><li><b>Assinatura</b>: chave <b>privada do remetente</b>; qualquer um confere com a <b>pública</b> dele.</li><li>Macete: <b>quem assina usa a privada; quem quer sigilo usa a pública do outro</b>.</li></ul>
<p><b>Exemplos para fixar:</b></p>
<ul><li><b>Só hash.</b> O perito envia o arquivo e o hash. Um interceptador troca o arquivo e recalcula o hash: o hash 'bate'. Conclusão: hash prova que o arquivo é igual ao que gerou o hash, <b>não prova quem enviou</b>. Para isso, o hash precisa ser <b>assinado</b>.</li><li><b>Assinar sem cifrar.</b> PDF assinado por e-mail comum: qualquer um lê (sem sigilo), mas ninguém altera sem quebrar a assinatura e o autor não nega.</li><li><b>Cifrar sem assinar.</b> Mensagem cifrada com a chave pública do delegado: só ele lê, mas qualquer pessoa pode ter enviado (a chave pública é pública). Sem autoria.</li><li><b>Chave simétrica.</b> Os dois lados têm a mesma chave; qualquer um poderia ter gerado a mensagem. Por isso <b>não dá não repúdio</b>.</li></ul>
"""
html = qlib.HTML.read_text(encoding="utf-8")
a = html.index("const DATA = ") + len("const DATA = ")
data, _ = json.JSONDecoder().raw_decode(html[a:])
cur = next(t for s in data["subjects"] for t in (s.get("topics") or []) if t["id"] == CR)
tx = cur["teoria"]
if MARK not in tx:
    assert "<h3>Armadilhas</h3>" in tx
    tx = tx.replace("<h3>Armadilhas</h3>", BLOCO + "<h3>Armadilhas</h3>", 1)
    tx = tx.replace("<li>A assinatura digital usa a chave <b>privada</b> do emissor; a verificação, a <b>pública</b>.</li>",
                    "<li>A assinatura digital usa a chave <b>privada</b> do emissor; a verificação, a <b>pública</b>.</li><li>Assinar <b>não esconde</b> o conteúdo; cifrar <b>não prova</b> quem enviou. Em 'por si só NÃO garante', procure o que a ferramenta não faz.</li>", 1)
qlib.THEORY[CR] = {"teoria": tx, "macete": "Ler = confidencialidade; alterar = integridade; autor = autenticidade; negar = não repúdio. Assinar = privada de quem envia; sigilo = pública de quem recebe."}

def Qs(q, right, wrongs, steps, dica, pede):
    Q(CR, q, right, wrongs, steps, dica, pede)
Qs("Um perito envia um arquivo e o seu hash SHA-256 por e-mail. Um interceptador troca o arquivo e recalcula o hash, e o destinatário confere que o hash 'bate'. Esse caso mostra que o hash, sozinho:",
   "não prova quem enviou o arquivo, pois qualquer pessoa pode recalcular o hash; para provar autoria é preciso assinar", [
    ("garante a autenticidade do remetente", "Hash não identifica ninguém: qualquer um o calcula."),
    ("garante o não repúdio", "Sem chave privada do autor, não há prova de autoria."),
    ("garante o sigilo do arquivo", "Hash não esconde o conteúdo; ele só resume."),
    ("só funciona com chave simétrica", "Hash não usa chave.")],
   ["O hash confere se o arquivo é igual ao que gerou aquele resumo.", "Ele não tem chave nem dono, então não identifica o autor.", "Para provar autoria, assina-se o hash com a chave privada."],
   "Hash = integridade, não autoria.", "O limite do hash.")
Qs("Uma mensagem é cifrada com a chave pública do destinatário. Isso garante, por si só:",
   "confidencialidade, pois só a chave privada do destinatário decifra", [
    ("autenticidade do remetente", "A chave pública é de conhecimento geral: qualquer um pode cifrar e enviar."),
    ("não repúdio do remetente", "Sem a assinatura do remetente, ele pode negar o envio."),
    ("disponibilidade da mensagem", "Disponibilidade depende de backup e redundância, não de cifra."),
    ("que o remetente usou a chave privada", "Quem cifra para sigilo usa a pública do destinatário, não a privada.")],
   ["Cifrar com a pública do destinatário impede que outros leiam.", "Só quem tem a privada correspondente decifra.", "Isso é sigilo, não autoria."],
   "Cifrar com a pública do outro = sigilo.", "O que a cifra assimétrica garante.")
Qs("Em uma investigação, o autor de um documento digital afirma que não o enviou. O princípio em risco e o mecanismo que o protege são, respectivamente:",
   "não repúdio; assinatura digital com certificado emitido por uma Autoridade Certificadora", [
    ("confidencialidade; criptografia simétrica", "Sigilo trata de quem lê, não de quem nega a autoria."),
    ("integridade; hash sem assinatura", "O hash sem assinatura não identifica o autor."),
    ("disponibilidade; backup", "O problema não é acesso, é negação de autoria."),
    ("autenticidade; cifrar com a chave pública do destinatário", "Cifrar com a pública do destinatário não prova quem enviou.")],
   ["O verbo do enunciado é 'negar': não repúdio.", "O mecanismo é a assinatura digital, com a chave privada do autor e certificado de uma AC."],
   "Negar = não repúdio = assinatura digital.", "Associar o problema ao mecanismo.")
Qs("Para assinar digitalmente um documento e permitir que qualquer pessoa confira a assinatura, o autor usa, respectivamente:",
   "a sua chave privada para assinar; a sua chave pública (distribuída) para verificar", [
    ("a chave pública do destinatário para assinar; a privada do destinatário para verificar", "Isso descreve o sigilo, não a assinatura."),
    ("a sua chave pública para assinar; a sua privada para verificar", "Invertido: a privada nunca é distribuída."),
    ("uma chave simétrica compartilhada com todos", "Com chave simétrica não há não repúdio."),
    ("a chave privada do destinatário para assinar", "O destinatário não assina pelo remetente.")],
   ["Assinar exige algo que só o autor possui: a chave privada.", "Verificar exige algo que todos possam ter: a chave pública do autor."],
   "Assinatura: privada assina, pública confere.", "Quais chaves entram na assinatura.")
Qs("O delegado quer enviar um relatório ao promotor de modo que (I) somente o promotor possa lê-lo e (II) o promotor tenha certeza de que foi o delegado quem o enviou. O procedimento adequado é:",
   "assinar com a chave privada do delegado e cifrar com a chave pública do promotor", [
    ("cifrar apenas com a chave privada do delegado", "Qualquer um decifra com a pública do delegado: não há sigilo."),
    ("cifrar apenas com a chave pública do promotor", "Dá sigilo, mas não prova que foi o delegado."),
    ("anexar o hash do relatório sem assinar", "Hash sem assinatura não identifica o autor nem dá sigilo."),
    ("assinar com a chave pública do promotor", "A assinatura exige a chave privada do autor.")],
   ["Para (II) autoria: assinatura com a privada do delegado.", "Para (I) sigilo: cifra com a pública do promotor.", "Os dois juntos atendem I e II."],
   "Assina com a sua privada; cifra com a pública do outro.", "Combinar sigilo e autoria.")
Qs("A alteração indevida do valor de um boleto antes do pagamento compromete, principalmente, a:",
   "integridade", [("confidencialidade", "Ninguém leu o que não devia; o dado foi alterado."), ("disponibilidade", "O boleto continuou acessível."), ("não repúdio", "O problema não é negar a autoria."), ("autenticação do usuário", "Autenticação trata de provar quem acessa o sistema.")],
   ["O verbo é 'alterar': integridade."], "Alterar = integridade.", "Identificar o princípio afetado.")
Qs("O certificado digital, por si só:",
   "vincula uma chave pública a um titular, servindo de base à autenticidade, mas não cifra nem assina o documento sozinho", [
    ("garante o sigilo de qualquer arquivo anexado", "Sigilo depende de cifrar o conteúdo."),
    ("comprova que o documento não foi alterado", "Integridade vem do hash e da assinatura."),
    ("substitui a chave privada do titular", "O certificado é público; a privada continua sendo secreta."),
    ("impede o repúdio mesmo sem uso da chave privada", "Sem a assinatura feita com a privada, não há prova de autoria.")],
   ["O certificado associa a chave pública ao titular e é assinado pela AC.", "Ele sustenta a autenticidade; o ato de assinar é outro."],
   "Certificado liga chave a identidade.", "O papel do certificado.")
Qs("A criptografia simétrica, na qual remetente e destinatário compartilham a mesma chave, não é adequada para garantir o não repúdio porque:",
   "ambos possuem a mesma chave, então qualquer um dos dois poderia ter produzido a mensagem", [
    ("a chave é grande demais", "O tamanho da chave não tem relação com o não repúdio."),
    ("ela não garante nenhum tipo de sigilo", "Garante sigilo; o limite é a autoria."),
    ("ela exige uma Autoridade Certificadora em todas as mensagens", "A AC é típica da criptografia assimétrica."),
    ("ela só funciona com arquivos de texto", "Funciona com qualquer dado.")],
   ["Não repúdio exige que só o autor consiga produzir a prova.", "Com chave compartilhada, o outro lado também consegue.", "Por isso usa-se assinatura com chave privada."],
   "Chave compartilhada: ninguém prova quem foi.", "Por que simétrica não dá não repúdio.")
Qs("Assinale a associação CORRETA entre mecanismo e garantia:",
   "hash: integridade; assinatura digital: autenticidade, integridade e não repúdio; criptografia: confidencialidade", [
    ("hash: confidencialidade; assinatura digital: disponibilidade; criptografia: integridade", "Troca todos os princípios."),
    ("hash: não repúdio; assinatura digital: sigilo; criptografia: autenticidade", "O hash não prova autoria e a assinatura não dá sigilo."),
    ("hash: autenticidade; assinatura digital: disponibilidade; criptografia: não repúdio", "Nenhuma das associações é verdadeira."),
    ("hash: sigilo; assinatura digital: sigilo; criptografia: integridade", "Hash e assinatura não escondem o conteúdo.")],
   ["Hash resume e confere: integridade.", "Assinatura soma autoria e não repúdio à integridade.", "Criptografia protege contra leitura: confidencialidade."],
   "Hash confere; assinatura prova; cifra esconde.", "Mapa mecanismo → garantia.")
salvar()
