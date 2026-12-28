/** Edital PC-AC 001/2026, Arquivologia 5.1–5.6 (p. 50).
 * Fontes oficiais abertas em 23/12/2026: Dicionário Brasileiro de Terminologia Arquivística (Arquivo Nacional, 2005);
 * e-ARQ Brasil versão 2 (Resolução CONARQ 50/2022); Decreto 10.278/2020; Lei 12.527/2011, art. 4º.
 * Casos e perguntas são autorais.
 */
export const ARQ_DIGITAIS_TEORIA = `
<p><b>Objetivo:</b> dizer o que é documento digital, reconhecer uma digitalização válida e separar três qualidades que a banca troca: autenticidade, integridade e confiabilidade. A aula segue os itens 5.1 a 5.6 do edital.</p>
<h3>5.1 Conceitos fundamentais de documentos digitais</h3>
<p><b>Documento digital</b> é o documento codificado em dígitos binários e acessível por meio de sistema computacional (Dicionário Brasileiro de Terminologia Arquivística). Ele pode ter nascido assim ou ter sido convertido do papel.</p>
<figure class="viz"><figcaption>Dois caminhos até o documento digital</figcaption><ul class="viz-cards"><li class="viz-box"><b>Nato-digital</b><span>Já nasce em meio digital: relatório feito no sistema</span></li><li class="viz-box"><b>Digitalizado</b><span>Representante digital de um documento em papel que passou pelo scanner</span></li></ul></figure>
<table class="t"><thead><tr><th>Par que confunde</th><th>Diferença</th></tr></thead><tbody>
<tr><td>Digital × digitalizado</td><td>Não são opostos. O digitalizado também é digital. O contraste correto é <b>nato-digital × digitalizado</b>.</td></tr>
<tr><td>Eletrônico × digital</td><td>Todo documento digital é eletrônico, mas nem todo eletrônico é digital: uma fita com gravação analógica depende de aparelho eletrônico e não usa dígitos binários.</td></tr>
<tr><td>Suporte × formato de arquivo</td><td>Pen drive e disco são suportes. PDF e DOCX são formatos de arquivo.</td></tr>
</tbody></table>
<p><b>Documento arquivístico digital</b> é o documento digital produzido ou recebido no curso de uma atividade e tratado como documento de arquivo. O meio não muda o conceito: continuam valendo a organicidade e a proveniência.</p>
<div class="t-case"><b>Caso:</b> um laudo em papel é digitalizado e salvo em PDF. O PDF é documento digital? <b>Sim.</b> É digital e digitalizado. Só não é nato-digital.</div>
<h3>5.2 Digitalização de documentos</h3>
<p>O Decreto 10.278/2020 define a técnica e os requisitos para que o documento digitalizado produza os <b>mesmos efeitos legais do original</b>. Digitalizar, portanto, é mais do que gerar uma imagem.</p>
<table class="t"><thead><tr><th>Ponto</th><th>Regra do Decreto 10.278/2020</th></tr></thead><tbody>
<tr><td>Perante órgão público (art. 5º)</td><td>Assinatura digital ICP-Brasil, padrões técnicos do Anexo I e metadados do Anexo II.</td></tr>
<tr><td>Entre particulares (art. 6º)</td><td>Vale outro meio de comprovar autoria, integridade e, se preciso, confidencialidade, quando as partes concordam.</td></tr>
<tr><td>Antes de digitalizar (art. 7º)</td><td>Avaliar os conjuntos documentais: não faz sentido digitalizar o que já pode ser eliminado.</td></tr>
<tr><td>Depois de digitalizar (art. 9º)</td><td>O papel pode ser descartado se tudo foi cumprido, <b>salvo o que tem valor histórico</b>.</td></tr>
<tr><td>Fora do alcance (art. 2º, parágrafo único)</td><td>Entre outros: nato-digitais, microfilme, audiovisuais, documentos de identificação e de porte obrigatório.</td></tr>
</tbody></table>
<p>Padrão do Anexo I para texto: <b>300 dpi</b> e PDF/A. Para plantas e mapas, 600 dpi. Não decore a tabela inteira: guarde o par texto, 300 dpi, PDF/A.</p>
<ul class="t-trap"><li>“Digitalizou, pode jogar fora.” Errado: exige o cumprimento dos requisitos e nunca alcança o documento de valor histórico. Em órgão público, a tabela de temporalidade continua valendo (art. 12).</li><li>“O decreto disciplina também o documento nato-digital.” Errado: ele o exclui.</li></ul>
<h3>5.3 Sistemas informatizados de gestão arquivística (SIGAD)</h3>
<p>O <b>SIGAD</b> é um sistema que cuida do documento do nascimento ao destino final. Ele não só guarda: sabe de que atividade o documento veio, por onde passou, até quando fica e para onde vai.</p>
<p>Na linguagem da prova, é a solução informatizada que controla o ciclo de vida dos documentos, da produção à destinação final, segundo os princípios da gestão arquivística. Pode ser <b>um software ou vários integrados</b>, comprados ou feitos sob encomenda.</p>
<figure class="arq-study-figure is-poster"><img src="/media/visuais/claude/claude-arquivologia-sigad-letras.svg" alt="SIGAD letra por letra: Sistema, Informatizado, Gestão, Arquivística, Documentos. A sigla tem um S só." loading="lazy"><figcaption>SIGAD, letra por letra · Gerado com Claude · <a href="/dashboard/flashcards?area=arquivologia&amp;assunto=arq_dig&amp;peca=claude-arquivologia-sigad-letras">Ampliar no Estudo Visual</a></figcaption></figure>
<h4>O que ele faz</h4>
<figure class="arq-study-figure"><img src="/media/visuais/arquivologia/nc-arq-sigad-ilustrado.webp" alt="Captura, classificação, tramitação, avaliação e destinação ilustradas em sequência." loading="lazy"><figcaption>As operações do SIGAD · Gerado com GPT · <a href="/dashboard/flashcards?area=arquivologia&amp;assunto=arq_dig&amp;peca=nc-arq-sigad-ilustrado">Ampliar no Estudo Visual</a></figcaption></figure>
<div class="exemplo"><b>Siga um requerimento.</b> Ele chega e o sistema registra o documento e seus metadados. Recebe a classe do plano de classificação. Cada passagem de setor fica anotada. O prazo vem da tabela de temporalidade. Vencido o prazo, o sistema aponta que o documento pode ser avaliado, e a destinação segue os procedimentos autorizados.</div>
<p>As operações podem acontecer de modo integrado, sem ordem rígida. O sistema <b>apoia</b> a decisão; quem avalia e autoriza são as pessoas responsáveis.</p>
<h4>Por que uma pasta de PDFs não basta</h4>
<p>Uma pasta compartilhada guarda o arquivo, mas não mostra sozinha a atividade que o gerou, o caminho, os prazos nem a parte que ficou em papel.</p>
<figure class="arq-study-figure is-poster"><img src="/media/visuais/claude/claude-arquivologia-sigad-pasta.svg" alt="Pasta compartilhada e SIGAD comparados em cinco perguntas: atividade, tramitação, trilha, prazo e parte em papel." loading="lazy"><figcaption>Pasta de PDFs não é SIGAD · Gerado com Claude · <a href="/dashboard/flashcards?area=arquivologia&amp;assunto=arq_dig&amp;peca=claude-arquivologia-sigad-pasta">Ampliar no Estudo Visual</a></figcaption></figure>
<h4>Papel e digital no mesmo sistema</h4>
<figure class="viz"><figcaption>O que o SIGAD guarda em cada caso</figcaption><ul class="viz-cards"><li class="viz-box"><b>Documento digital</b><span>O próprio documento e seus metadados</span></li><li class="viz-box"><b>Documento em papel</b><span>Só a referência: metadados e onde ele está</span></li><li class="viz-box"><b>Processo híbrido</b><span>Liga a parte em papel à parte digital</span></li></ul></figure>
<div class="t-case"><b>Caso:</b> a unidade ainda tem processos em papel. Um SIGAD serve? <b>Sim.</b> Para o papel, ele registra os metadados e a localização. Para o digital, guarda também o próprio documento.</div>
<h4>Quem é quem: SIGAD, GED, e-ARQ Brasil e RDC-Arq</h4>
<figure class="arq-study-figure is-poster"><img src="/media/visuais/claude/claude-arquivologia-sigad-quem-e-quem.svg" alt="e-ARQ Brasil é a planta, SIGAD é o arquivo funcionando, GED é o armário digital, RDC-Arq é o cofre." loading="lazy"><figcaption>Quem é quem no digital · Gerado com Claude · <a href="/dashboard/flashcards?area=arquivologia&amp;assunto=arq_dig&amp;peca=claude-arquivologia-sigad-quem-e-quem">Ampliar no Estudo Visual</a></figcaption></figure>
<p>O par mais cobrado é SIGAD × GED. O GED trata os documentos de forma <b>compartimentada</b>; o SIGAD parte da <b>relação orgânica</b>, isto é, do vínculo entre documentos que nasceram da mesma atividade.</p>
<table class="t"><thead><tr><th>Critério</th><th>SIGAD</th><th>GED</th></tr></thead><tbody>
<tr><td>Ponto de partida</td><td>Gestão arquivística e relação orgânica</td><td>Organização de informação não estruturada</td></tr>
<tr><td>Ciclo de vida</td><td>Controla prazos e destinação</td><td>Nem sempre incorpora</td></tr>
<tr><td>Documentos alcançados</td><td>Digitais, não digitais e híbridos</td><td>Depende da ferramenta</td></tr>
</tbody></table>
<p><b>e-ARQ Brasil</b> é o modelo de requisitos que um SIGAD deve cumprir. A versão 2 foi aprovada pela Resolução CONARQ 50/2022. É um padrão a seguir, não um programa para instalar.</p>
<p><b>RDC-Arq</b> é o repositório arquivístico digital confiável. O SIGAD pode trabalhar em conjunto com ele para armazenar os documentos de guarda longa e os de guarda permanente.</p>
<ul class="t-trap"><li>“Comprar o sistema resolve a gestão documental.” Errado: o sucesso do SIGAD depende de um <b>programa de gestão arquivística</b> implantado antes.</li><li>“O SIGAD substitui a tabela de temporalidade.” Errado: ele aplica a tabela.</li><li>“SIGAD e GED são a mesma coisa.” Errado: o GED nem sempre incorpora o ciclo de vida dos documentos.</li><li>“O SIGAD só alcança documento digital.” Errado: alcança também os não digitais e os híbridos.</li></ul>
<h4>Requisitos do SIGAD: obrigatório, desejável ou facultativo</h4>
<p>O e-ARQ Brasil lista o que um SIGAD precisa ter. Cada requisito traz o seu grau de exigência, e o verbo entrega a resposta.</p>
<figure class="arq-study-figure is-poster"><img src="/media/visuais/claude/claude-arquivologia-sigad-requisitos.svg" alt="Pôster dos requisitos do SIGAD: tem que, é altamente desejável e pode; e a diferença entre funcional e não funcional" loading="lazy"><figcaption>Requisitos do SIGAD · Gerado com Claude · <a href="/dashboard/flashcards?area=arquivologia&amp;assunto=arq_dig&amp;peca=claude-arquivologia-sigad-requisitos">Ampliar no Estudo Visual</a></figcaption></figure>
<table class="t"><thead><tr><th>Grau</th><th>Como o e-ARQ escreve</th><th>Exemplo do e-ARQ</th></tr></thead><tbody>
<tr><td><b>Obrigatório (O)</b></td><td>“O SIGAD <b>tem que</b>…”</td><td>Restringir as funções de destinação a usuários autorizados</td></tr>
<tr><td><b>Altamente desejável (AD)</b></td><td>“É <b>altamente desejável</b> que…”</td><td>Verificar vírus ou pragas antes da captura</td></tr>
<tr><td><b>Facultativo (F)</b></td><td>“O SIGAD <b>pode</b>…”</td><td>Definir os metadados a serem impressos</td></tr>
</tbody></table>
<p><b>Funcional ou não funcional?</b> O <b>funcional</b> é uma função que o sistema realiza para o usuário. O <b>não funcional</b> não é uma função direta, mas importa para o sistema funcionar bem.</p>
<table class="t"><thead><tr><th>Funcionais</th><th>Não funcionais</th></tr></thead><tbody>
<tr><td>Organização dos documentos, captura, avaliação, recuperação, elaboração, tramitação, <b>segurança</b> e <b>preservação</b></td><td><b>Armazenamento</b>, funções administrativas, conformidade com a lei, usabilidade, interoperabilidade, disponibilidade, desempenho e escalabilidade</td></tr>
</tbody></table>
<div class="exemplo"><b>Como caiu (CEBRASPE, PC-PE 2024): armazenamento.</b> A questão pedia o grupo de requisitos não funcionais. Avaliação, captura, segurança e preservação são grupos funcionais.</div>
<div class="exemplo"><b>Como caiu (CEBRASPE, PC-DF 2025): ERRADO.</b> O item dizia que restringir a destinação a usuários autorizados é “altamente desejável, ainda que não obrigatório”. É obrigatório: o SIGAD tem que restringir.</div>
<div class="exemplo"><b>Como caiu (CEBRASPE, PC-DF 2025): CERTO.</b> Verificar vírus ou pragas antes da captura é requisito de segurança, na parte de <b>autoproteção</b>: a capacidade de o sistema se defender de erros, falhas ou ataques.</div>
<p><b>Macete:</b> tem que = obrigatório; desejável = quase obrigatório, com exceção justificada; pode = opcional.</p>
<details class="t-quiz"><summary>Usabilidade é requisito funcional?</summary><p>Não. É não funcional: diz se o sistema é fácil de usar, sem ser uma função sobre o documento.</p></details>
<p><small>Fonte: <a href="https://www.gov.br/conarq/pt-br/centrais-de-conteudo/publicacoes/EARQV205MAI2022.pdf">e-ARQ Brasil, versão 2</a>, introdução da Parte II e requisitos 3.1.7, 4.3.10 e 7.11.1, conferidos em 28/12/2026.</small></p>
<h4>Como cai: a questão do setor que adquiriu um SIGAD</h4>
<p><b>Gabarito cadastrado E.</b> O sistema aplica os procedimentos da gestão arquivística. A tabela continua necessária (A); documentos em papel também podem ser controlados por metadados e localização (B); segurança e acesso são requisitos (C); armazenamento isolado não garante gestão da tramitação e dos prazos (D).</p>
<details class="t-quiz"><summary>Ver o post-it da questão e o mapa das operações</summary>
<figure class="arq-study-figure is-poster"><img src="/media/visuais/arquivologia/nc-arq-sigad-postit.svg" alt="Post-it da questão do SIGAD: por que a alternativa E está certa e as demais erradas." loading="lazy"><figcaption>Post-it da questão do SIGAD · Gerado com GPT · <a href="/dashboard/flashcards?area=arquivologia&amp;assunto=arq_dig&amp;peca=nc-arq-sigad-postit">Ampliar no Estudo Visual</a></figcaption></figure>
<figure class="arq-study-figure is-poster"><img src="/media/visuais/arquivologia/nc-arq-sigad-mapa.svg" alt="Mapa das operações do SIGAD: captura, classificação, tramitação, avaliação e destinação." loading="lazy"><figcaption>Mapa das operações do SIGAD · Gerado com GPT · <a href="/dashboard/flashcards?area=arquivologia&amp;assunto=arq_dig&amp;peca=nc-arq-sigad-mapa">Ampliar no Estudo Visual</a></figcaption></figure>
</details>
<p><b>Macete:</b> SIGAD = documento + contexto + fluxo + prazo + destinação. Se faltou prazo e destinação, desconfie: pode ser só GED.</p>
<details class="t-quiz"><summary>Um sistema digitaliza, indexa e localiza arquivos por palavra, mas não controla prazos nem destinação. É um SIGAD?</summary><p>Não com esses recursos. A descrição combina com GED. Para ser SIGAD, precisa aplicar o plano de classificação e a tabela de temporalidade e manter a relação orgânica.</p></details>
<h3>5.4 Metadados e indexação documental</h3>
<p><b>Metadados</b> são dados estruturados que descrevem o documento, seu contexto e sua gestão: produtor, data, classe, prazo de guarda, eventos. <b>Indexação</b> é a atribuição de termos para recuperar o documento, de preferência com vocabulário controlado.</p>
<div class="exemplo"><b>Exemplo fictício:</b> no Relatório 12/2026, “produtor: Delegacia A” e “data: 03/03/2026” são metadados. Atribuir os termos “furto” e “veículo” para a busca é indexar.</div>
<p>Na digitalização, o Anexo II do Decreto 10.278/2020 pede, no mínimo, assunto, autor, data e local, identificador, responsável, título, tipo documental e o hash da imagem. Órgãos públicos acrescentam classe, prazo de guarda e destinação prevista, entre outros.</p>
<p><b>Não confunda:</b> classificar liga o documento à função que o gerou; indexar cria pontos de busca. Um não substitui o outro.</p>
<h3>5.5 Autenticidade, integridade e confiabilidade da informação</h3>
<table class="t"><thead><tr><th>Qualidade</th><th>Pergunta</th><th>Onde se apoia</th></tr></thead><tbody>
<tr><td><b>Confiabilidade</b></td><td>O conteúdo sustenta o fato que atesta?</td><td>No momento da <b>produção</b>: documento completo e procedimento controlado (e-ARQ)</td></tr>
<tr><td><b>Autenticidade</b></td><td>O documento é o que diz ser, sem adulteração?</td><td>Na <b>transmissão, preservação e custódia</b> (e-ARQ)</td></tr>
<tr><td><b>Integridade</b></td><td>A informação foi modificada?</td><td>Informação não modificada, inclusive quanto à origem, trânsito e destino (LAI, art. 4º, VIII)</td></tr>
</tbody></table>
<p><b>Autêntico não quer dizer verdadeiro.</b> Pelo e-ARQ, um documento não completamente confiável, mas preservado sem adulteração, é autêntico. Na LAI (art. 4º, VII), autenticidade é a qualidade da informação produzida, expedida, recebida ou modificada por determinado indivíduo, equipamento ou sistema.</p>
<p><b>Hash</b> ajuda a <b>verificar</b> se o arquivo mudou: comparam-se os resultados de antes e de depois. Ele não impede a alteração, não revela o autor e não prova que o conteúdo é verdadeiro. A assinatura digital acrescenta a identificação de quem assinou.</p>
<div class="t-case"><b>Caso:</b> um boletim traz informação falsa dada pelo comunicante e foi guardado sem nenhuma alteração. É autêntico? <b>Pode ser autêntico e íntegro</b>, embora o fato narrado não seja verdadeiro.</div>
<h3>5.6 Controle de versões e rastreabilidade documental</h3>
<p><b>Controle de versões</b> identifica cada estado do documento e a relação entre eles: minuta, versão revisada, documento final. <b>Trilha de auditoria</b> é o conjunto de informações registradas que permite rastrear intervenções, ou tentativas de intervenção, no documento ou no sistema: quem fez, quando e o quê.</p>
<figure class="viz"><figcaption>O que a trilha responde</figcaption><ul class="viz-flow"><li class="viz-box"><b>Quem</b><span>usuário identificado</span></li><li class="viz-box"><b>Quando</b><span>data e hora</span></li><li class="viz-box"><b>O quê</b><span>consulta, alteração, tentativa</span></li></ul></figure>
<p>Pelo e-ARQ, a própria trilha é documento arquivístico: também é avaliada e tem prazo de guarda e destinação.</p>
<p><b>Preservação digital</b> enfrenta a obsolescência de equipamentos, programas e formatos. <b>Migração</b> converte ou transfere para tecnologia atual; <b>emulação</b> recria o ambiente antigo; <b>atualização de suporte</b> copia para mídia nova. Backup é cópia de segurança e não substitui esse planejamento.</p>
<h3>Resumo e teste rápido</h3>
<ul><li>Nato-digital e digitalizado são os dois tipos de documento digital.</li><li>Digitalização com efeito legal: Decreto 10.278/2020; valor histórico não se descarta.</li><li>SIGAD segue plano e tabela; e-ARQ é o modelo de requisitos.</li><li>Confiabilidade nasce na produção; autenticidade se mantém na custódia.</li></ul>
<details class="t-quiz"><summary>1. O e-ARQ Brasil é o software oficial de gestão de documentos?</summary><p>Não. É um modelo de requisitos que os sistemas (SIGAD) devem atender.</p></details>
<details class="t-quiz"><summary>2. O hash do arquivo prova quem é o autor?</summary><p>Não. Ele serve para verificar se houve mudança. Autoria depende de outros elementos, como a assinatura digital.</p></details>
<details class="t-quiz"><summary>3. Fazer backup diário já garante a preservação digital?</summary><p>Não. O backup permite recuperar uma cópia, mas o formato pode ficar ilegível com o tempo. É preciso planejar, por exemplo, a migração.</p></details>
<p><small>Fontes conferidas em 23/12/2026, com nova leitura do e-ARQ Brasil (p. 19 a 22) em 28/12/2026: Dicionário Brasileiro de Terminologia Arquivística; e-ARQ Brasil, versão 2; Decreto 10.278/2020; Lei 12.527/2011, art. 4º. Casos e perguntas autorais.</small></p>`;
