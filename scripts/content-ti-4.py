#!/usr/bin/env python3
"""TI: reescreve a abertura de 'Segurança da informação' (frase-guia, analogia e pilares) com redação mais clara. python3 scripts/content-ti-4.py"""
import sys, pathlib, json
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import salvar

html = qlib.HTML.read_text(encoding="utf-8")
a = html.index("const DATA = ") + len("const DATA = ")
data, _ = json.JSONDecoder().raw_decode(html[a:])
tx = next(t for s in data["subjects"] for t in (s.get("topics") or []) if t["id"] == "ti_seg")["teoria"]
REPL = [
 ("<p><b>Em uma frase:</b> segurança da informação protege a informação em três pilares: <b>confidencialidade, integridade e disponibilidade</b> (CID).</p>",
  "<p><b>Em uma frase:</b> a segurança da informação protege os dados e os sistemas com base em três pilares: <b>confidencialidade</b>, <b>integridade</b> e <b>disponibilidade</b> (sigla <b>CID</b>).</p>"),
 ("<div class=\"exemplo\"><b>Analogia:</b> um prontuário: só quem deve pode ler (confidencialidade), ninguém pode alterar escondido (integridade) e ele precisa estar à mão quando o médico precisa (disponibilidade).</div>",
  "<div class=\"exemplo\"><b>Analogia:</b> pense no prontuário de um paciente. Somente pessoas autorizadas podem consultá-lo (<b>confidencialidade</b>). Ninguém pode alterá-lo sem autorização, e toda mudança fica registrada (<b>integridade</b>). Ele precisa estar acessível sempre que o médico precisar (<b>disponibilidade</b>).</div>"),
 ("<li><b>Confidencialidade:</b> só acessa quem tem permissão.</li><li><b>Integridade:</b> a informação não é alterada indevidamente.</li><li><b>Disponibilidade:</b> a informação está acessível quando necessária.</li><li><b>Autenticidade:</b> a origem é verdadeira. <b>Não repúdio:</b> o autor não pode negar a autoria.</li>",
  "<li><b>Confidencialidade:</b> somente pessoas autorizadas têm acesso à informação.</li><li><b>Integridade:</b> a informação permanece completa e correta, sem alteração não autorizada.</li><li><b>Disponibilidade:</b> a informação e o sistema estão acessíveis sempre que um usuário autorizado precisar.</li><li><b>Autenticidade:</b> a origem da informação é comprovada, ou seja, quem enviou é realmente quem diz ser.</li><li><b>Não repúdio:</b> o autor não consegue negar que realizou a ação.</li>"),
 ("<li><b>Algo que você sabe</b> (senha), <b>algo que você tem</b> (token, celular), <b>algo que você é</b> (biometria). <b>Autenticação multifator</b> combina categorias diferentes.</li><li><b>Autenticação</b> prova quem é; <b>autorização</b> define o que pode fazer.</li>",
  "<li>Os fatores de autenticação são: <b>algo que você sabe</b> (senha), <b>algo que você tem</b> (token, celular) e <b>algo que você é</b> (biometria). A <b>autenticação multifator</b> exige fatores de categorias diferentes.</li><li>A <b>autenticação</b> confirma quem é o usuário; a <b>autorização</b> define o que ele pode fazer.</li>"),
 ("<li>Ataque que derruba o serviço: ameaça à <b>disponibilidade</b> (DDoS).</li><li>Alteração indevida de dados: ameaça à <b>integridade</b>.</li><li>Vazamento: ameaça à <b>confidencialidade</b>.</li><li>Controles: backup, firewall, antivírus, criptografia, controle de acesso, política de segurança, treinamento.</li>",
  "<li>Ataque que deixa o serviço fora do ar (como o DDoS): afeta a <b>disponibilidade</b>.</li><li>Alteração indevida de dados: afeta a <b>integridade</b>.</li><li>Vazamento de dados: afeta a <b>confidencialidade</b>.</li><li>Controles comuns: backup, firewall, antivírus, criptografia, controle de acesso, política de segurança e treinamento dos usuários.</li>"),
]
for old, new in REPL:
    if old in tx:
        tx = tx.replace(old, new, 1)
    else:
        assert new in tx, "trecho não encontrado: " + old[:60]
qlib.THEORY["ti_seg"] = {"teoria": tx}
salvar()
