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
<h3>5.3 Sistemas de gestão eletrônica de documentos (SIGAD)</h3>
<figure class="arq-study-figure"><img src="/media/visuais/arquivologia/nc-arq-sigad-ilustrado.webp" alt="Pôster ilustrado do SIGAD" loading="lazy"><figcaption>Pôster ilustrado do SIGAD · Arte gerada com GPT · <a href="/dashboard/flashcards?area=arquivologia&amp;assunto=arq_dig&amp;peca=nc-arq-sigad-ilustrado">Abrir no Estudo Visual</a></figcaption></figure>
<figure class="arq-study-figure"><img src="/media/visuais/arquivologia/nc-arq-sigad-mapa.svg" alt="Mapa das operações do SIGAD" loading="lazy"><figcaption>Mapa das operações do SIGAD · Arte gerada com GPT · <a href="/dashboard/flashcards?area=arquivologia&amp;assunto=arq_dig&amp;peca=nc-arq-sigad-mapa">Abrir no Estudo Visual</a></figcaption></figure>
<figure class="arq-study-figure"><img src="/media/visuais/arquivologia/nc-arq-sigad-postit.svg" alt="Post-it da questão do SIGAD" loading="lazy"><figcaption>Post-it da questão do SIGAD · Arte gerada com GPT · <a href="/dashboard/flashcards?area=arquivologia&amp;assunto=arq_dig&amp;peca=nc-arq-sigad-postit">Abrir no Estudo Visual</a></figcaption></figure>
<div class="exemplo"><b>Imagine um requerimento.</b> O sistema registra o documento e seus metadados, aplica a classe do plano, registra encaminhamentos e acompanha os prazos da tabela de temporalidade. A destinação segue a avaliação e os procedimentos autorizados. Uma pasta compartilhada que só armazena PDFs não executa necessariamente essas operações.</div>
<p><b>Questão do setor que adquiriu um SIGAD — gabarito cadastrado E.</b> O sistema aplica os procedimentos da gestão arquivística. A tabela continua necessária (A); documentos em papel também podem ser controlados por metadados e localização (B); segurança e acesso são requisitos (C); armazenamento isolado não garante gestão da tramitação e dos prazos (D).</p>
<p><b>Macete:</b> SIGAD = documento + contexto + fluxo + prazo + destinação. As operações podem ocorrer de modo integrado, sem sequência rígida. O sistema apoia a avaliação e a destinação segundo os instrumentos e autorizações aplicáveis.</p>

<p><b>SIGAD</b> é o sistema informatizado de gestão arquivística de documentos. Controla o documento da produção à destinação final, segundo o plano de classificação e a tabela de temporalidade. Pode ser um software ou vários integrados.</p>
<table class="t"><thead><tr><th>Critério</th><th>SIGAD</th><th>GED</th></tr></thead><tbody>
<tr><td>Ponto de partida</td><td>Gestão arquivística e relação orgânica</td><td>Organização de informação não estruturada</td></tr>
<tr><td>Ciclo de vida</td><td>Controla prazos e destinação</td><td>Nem sempre incorpora</td></tr>
<tr><td>Documentos alcançados</td><td>Digitais, não digitais e híbridos</td><td>Depende da ferramenta</td></tr>
</tbody></table>
<p><b>e-ARQ Brasil</b> é o modelo de requisitos que um SIGAD deve cumprir. A versão 2 foi aprovada pela Resolução CONARQ 50/2022. É um padrão a seguir, não um programa para instalar.</p>
<div class="t-case"><b>Caso:</b> a unidade ainda tem processos em papel. Um SIGAD serve? <b>Sim.</b> Para o papel, ele registra os metadados e a localização. Para o digital, guarda também o próprio documento.</div>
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
<p><small>Fontes conferidas em 23/12/2026: Dicionário Brasileiro de Terminologia Arquivística; e-ARQ Brasil, versão 2; Decreto 10.278/2020; Lei 12.527/2011, art. 4º. Casos e perguntas autorais.</small></p>`;
