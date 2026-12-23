/** Edital PC-AC 001/2026, Arquivologia 6.1–6.5 (p. 50).
 * Fontes oficiais abertas em 23/12/2026: Lei 12.527/2011 (LAI) e Lei 8.159/1991, textos atualizados da Câmara;
 * Lei 13.709/2018 (LGPD), art. 26; Resolução CONARQ 54/2023, art. 4º; e-ARQ Brasil versão 2;
 * Dicionário Brasileiro de Terminologia Arquivística. Casos e perguntas são autorais.
 */
export const ARQ_ACESSO_TEORIA = `
<p><b>Objetivo:</b> organizar para encontrar, encontrar para dar acesso e saber quando o acesso é restrito. O item 6 do edital tem cinco partes, e a Lei de Acesso à Informação (LAI, Lei 12.527/2011) é a base legal das três últimas.</p>
<figure class="viz"><figcaption>As cinco partes do item 6, na ordem do trabalho</figcaption><ul class="viz-flow"><li class="viz-box"><b>Organizar</b><span>acervo físico e digital</span></li><li class="viz-box"><b>Recuperar</b><span>achar o documento</span></li><li class="viz-box"><b>Controlar</b><span>quem pode ver</span></li><li class="viz-box"><b>Proteger</b><span>sigilosos e pessoais</span></li><li class="viz-box"><b>Compartilhar</b><span>só o que cabe</span></li></ul></figure>
<h3>6.1 Organização de acervos físicos e digitais</h3>
<p><b>Gestão da informação</b> cuida do fluxo da informação na instituição: produzir, organizar, recuperar, proteger e usar. A gestão de documentos trata do documento de arquivo e do seu ciclo de vida. As duas se apoiam, mas não são sinônimos.</p>
<table class="t"><thead><tr><th>Necessidade</th><th>Acervo físico</th><th>Acervo digital</th></tr></thead><tbody>
<tr><td>Saber a que função pertence</td><td colspan="2">O mesmo plano de classificação para os dois</td></tr>
<tr><td>Saber onde está</td><td>Depósito, estante, caixa, pasta</td><td>Identificador único e repositório</td></tr>
<tr><td>Identificar por fora</td><td>Etiqueta e notação</td><td>Metadados</td></tr>
<tr><td>Proteger</td><td>Chave, vigilância, ambiente controlado</td><td>Perfis de acesso, trilha de auditoria, cópias de segurança</td></tr>
</tbody></table>
<p><b>Processo híbrido</b> tem parte em papel e parte digital. As duas partes recebem a mesma classificação e ficam vinculadas entre si.</p>
<h3>6.2 Recuperação da informação arquivística</h3>
<p>Recuperar é localizar o documento certo a partir de uma necessidade. Isso depende do que foi feito antes: classificação, registro, metadados e indexação.</p>
<table class="t"><thead><tr><th>Caminho</th><th>Pergunta que responde</th></tr></thead><tbody>
<tr><td>Classificação</td><td>Que atividade gerou este documento?</td></tr>
<tr><td>Indexação</td><td>Que nomes, lugares ou assuntos ele contém?</td></tr>
<tr><td>Instrumento de pesquisa</td><td>O que existe no acervo e como chegar lá?</td></tr>
</tbody></table>
<p>A busca por palavra encontra o termo escrito, mas pode trazer documentos fora do contexto ou deixar de fora os que usam outra palavra. Por isso o vocabulário controlado ajuda. Guia, inventário, catálogo e índice estão na aula <b>Descrição e instrumentos de pesquisa</b>.</p>
<h3>6.3 Controle de acesso documental</h3>
<table class="t"><thead><tr><th>Etapa</th><th>Pergunta</th><th>Exemplo fictício</th></tr></thead><tbody>
<tr><td>Identificação</td><td>Quem diz ser?</td><td>O servidor informa a matrícula.</td></tr>
<tr><td>Autenticação</td><td>É mesmo essa pessoa?</td><td>Senha e código no celular.</td></tr>
<tr><td>Autorização</td><td>O que pode fazer?</td><td>Pode consultar, mas não excluir.</td></tr>
<tr><td>Auditoria</td><td>O que fez?</td><td>O sistema registra a consulta das 14h10.</td></tr>
</tbody></table>
<p>Na informação classificada como sigilosa, a LAI exige <b>necessidade de conhecer</b> e <b>credenciamento</b> (art. 25, § 1º). Ter cargo elevado, sozinho, não basta. Quem obtém o acesso assume a obrigação de resguardar o sigilo.</p>
<div class="t-case"><b>Caso:</b> um servidor entrou no sistema com a própria senha e abriu um processo que não tinha relação com o seu trabalho. O que falhou? <b>A autorização</b> estava ampla demais. A autenticação funcionou, e a auditoria permite apurar.</div>
<h3>6.4 Proteção de documentos sigilosos</h3>
<p>Pela LAI, a publicidade é a regra e o sigilo é a exceção (art. 3º, I). A informação pode ser classificada quando sua divulgação põe em risco a segurança da sociedade ou do Estado, nas hipóteses do art. 23. Uma delas é comprometer atividades de inteligência, investigação ou fiscalização em andamento (inciso VIII).</p>
<table class="t"><thead><tr><th>Grau (art. 24)</th><th>Prazo máximo</th></tr></thead><tbody>
<tr><td>Ultrassecreta</td><td>25 anos, com uma única renovação possível (art. 35)</td></tr>
<tr><td>Secreta</td><td>15 anos</td></tr>
<tr><td>Reservada</td><td>5 anos</td></tr>
</tbody></table>
<p>O prazo conta da <b>produção</b> da informação, não da data em que alguém a classificou. Vencido o prazo ou ocorrido o evento que o encerra, o acesso passa a ser público <b>automaticamente</b> (art. 24, § 4º). Entre graus possíveis, usa-se o critério <b>menos restritivo</b> (§ 5º).</p>
<table class="t"><thead><tr><th></th><th>Informação classificada</th><th>Informação pessoal (art. 31)</th></tr></thead><tbody>
<tr><td>O que protege</td><td>Sociedade e Estado</td><td>Intimidade, vida privada, honra e imagem</td></tr>
<tr><td>Precisa de ato de classificação?</td><td>Sim</td><td>Não</td></tr>
<tr><td>Prazo</td><td>Até 5, 15 ou 25 anos</td><td>Prazo <b>máximo</b> de 100 anos</td></tr>
</tbody></table>
<p>Outras hipóteses legais de sigilo e de segredo de justiça continuam valendo (art. 22). Não são graus da LAI. O sigilo do inquérito, por exemplo, vem do processo penal.</p>
<ul class="t-trap"><li>“Confidencial” não é grau de sigilo da LAI: são só três.</li><li>“Dado pessoal fica sob sigilo por 100 anos.” Errado: 100 anos é o teto, e a lei prevê consentimento e exceções.</li><li>“Toda informação policial é sigilosa.” Errado: depende de hipótese legal.</li></ul>
<h3>6.5 Compartilhamento seguro de informações institucionais</h3>
<figure class="viz"><figcaption>Antes de enviar</figcaption><ul class="viz-flow"><li class="viz-box"><b>Finalidade</b><span>para quê, com base legal</span></li><li class="viz-box"><b>Conteúdo</b><span>só o necessário</span></li><li class="viz-box"><b>Destinatário</b><span>autorizado a receber</span></li><li class="viz-box"><b>Canal</b><span>institucional e protegido</span></li><li class="viz-box"><b>Registro</b><span>o que saiu, quando e para quem</span></li></ul></figure>
<p><b>Entre órgãos públicos:</b> o uso compartilhado de dados pessoais deve atender a finalidades específicas de políticas públicas e atribuição legal, respeitados os princípios da LGPD (Lei 13.709/2018, art. 26).</p>
<p><b>Com o cidadão:</b> o pedido precisa de identificação e da especificação do que se quer (LAI, art. 10). É <b>vedado exigir os motivos</b> (§ 3º). O acesso é imediato; se não for possível, a resposta vem em até <b>20 dias, prorrogáveis por mais 10</b> com justificativa (art. 11). Negado o acesso, cabe recurso em 10 dias (art. 15).</p>
<p><b>Documento com parte sigilosa:</b> não se nega tudo. Entrega-se a parte livre por certidão, extrato ou cópia com ocultação do trecho sigiloso (art. 7º, § 2º).</p>
<div class="t-case"><b>Caso:</b> pedem um relatório de 10 páginas, e só uma traz informação classificada. Nega-se? <b>Não.</b> Fornecem-se as demais, com a parte sigilosa ocultada.</div>
<p><b>Arquivo permanente:</b> guardar documentos históricos com dados pessoais é compatível com a proteção de dados. A Resolução CONARQ 54/2023 trata disso no art. 4º, e o acesso para pesquisa observa as restrições legais.</p>
<h3>Resumo e teste rápido</h3>
<ul><li>Autenticar confirma quem é; autorizar define o que pode fazer.</li><li>Reservada 5, secreta 15, ultrassecreta 25 anos, sempre a partir da produção.</li><li>Informação pessoal: até 100 anos, sem depender de classificação.</li><li>Pedido de acesso não exige motivo; resposta em 20 dias, mais 10.</li></ul>
<details class="t-quiz"><summary>1. Todos os graus de sigilo podem ser renovados?</summary><p>Não. Só a ultrassecreta, uma única vez, nos termos do art. 35 da LAI.</p></details>
<details class="t-quiz"><summary>2. Encontrar um documento no sistema autoriza divulgá-lo?</summary><p>Não. Recuperar é localizar. Divulgar depende das regras de acesso.</p></details>
<details class="t-quiz"><summary>3. O órgão pode exigir que o cidadão explique por que quer a informação?</summary><p>Não. O art. 10, § 3º, veda exigências sobre os motivos do pedido de informação de interesse público.</p></details>
<p><small>Fontes conferidas em 23/12/2026: Leis 12.527/2011, 8.159/1991 e 13.709/2018; Resolução CONARQ 54/2023; e-ARQ Brasil, versão 2. Casos e perguntas autorais. Regras de autoridade classificadora do art. 27 valem para a administração pública federal.</small></p>`;
