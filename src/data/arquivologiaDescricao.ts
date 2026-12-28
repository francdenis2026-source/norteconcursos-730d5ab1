/** Apoio ao item 6.2 do edital PC-AC 001/2026 (recuperação da informação arquivística).
 * O edital não nomeia a NOBRADE; ela apareceu em provas de 2025 e 2026 (ver arquivologiaCobranca.ts).
 * Fontes oficiais abertas em 23/12/2026: NOBRADE (CONARQ, 2006) e Dicionário Brasileiro de Terminologia Arquivística (2005).
 */
export const ARQ_DESCRICAO_TEORIA = `
<p><b>Objetivo:</b> saber que instrumento usar para achar um documento e reconhecer a NOBRADE. É apoio ao item 6.2 do edital (recuperação da informação). Classificação, avaliação e temporalidade estão na aula <b>Gestão documental</b>; o SIGAD, em <b>Documentos digitais</b>.</p>
<h3>1. Arranjo e descrição: organizar e representar</h3>
<figure class="arq-study-figure"><img src="/media/visuais/arquivologia/nc-arq-descricao-permanente-postit.webp" alt="Post-it sobre descrição arquivística e gabarito D" loading="lazy"><figcaption>Post-it sobre descrição · Arte gerada com GPT · <a href="/dashboard/flashcards?area=arquivologia&amp;assunto=arq_desc&amp;peca=nc-arq-descricao-permanente-postit-gpt">Abrir no Estudo Visual</a></figcaption></figure>
<p><b>Arranjo</b> é a sequência de operações intelectuais e físicas que organiza os documentos de um arquivo ou coleção, conforme um plano ou quadro. <b>Descrição</b> é o conjunto de procedimentos que usa elementos formais e de conteúdo para elaborar instrumentos de pesquisa.</p>
<table class="t"><thead><tr><th>Termo</th><th>O que faz</th><th>Onde é mais usado</th></tr></thead><tbody>
<tr><td>Classificação</td><td>Liga o documento à função que o gerou</td><td>Corrente</td></tr>
<tr><td>Arranjo</td><td>Organiza o fundo, respeitando a proveniência</td><td>Permanente</td></tr>
<tr><td>Descrição</td><td>Representa o conjunto para que seja encontrado</td><td>Permanente, embora possa ocorrer em todas as fases</td></tr>
</tbody></table>
<h3>2. Instrumentos de pesquisa</h3>
<table class="t"><thead><tr><th>Instrumento</th><th>O que oferece</th><th>Palavra-chave</th></tr></thead><tbody>
<tr><td><b>Guia</b></td><td>Informações gerais sobre fundos e coleções de um ou mais arquivos</td><td>Visão geral</td></tr>
<tr><td><b>Inventário</b></td><td>Descreve, de forma sumária ou analítica, as unidades de arquivamento de um fundo ou parte dele</td><td>Um fundo</td></tr>
<tr><td><b>Catálogo</b></td><td>Descrição individualizada de documentos, por tema, data, nome ou lugar, de um ou mais fundos</td><td>Documento a documento</td></tr>
<tr><td><b>Repertório</b></td><td>Descreve em detalhe documentos <b>selecionados</b> por critérios prévios</td><td>Seleção</td></tr>
<tr><td><b>Índice</b></td><td>Lista de nomes, lugares, assuntos ou datas com a referência para localizar</td><td>Remissão</td></tr>
</tbody></table>
<div class="exemplo"><b>Analogia:</b> numa cidade, o guia é o mapa turístico; o inventário é a relação das casas de um bairro; o catálogo é a ficha de cada casa; o índice é a lista de moradores com o endereço. <b>Onde falha:</b> os documentos de um fundo têm relação orgânica entre si, e as casas de um bairro não precisam ter.</div>
<div class="t-case"><b>Caso:</b> alguém nunca visitou o arquivo e quer saber quais fundos existem. Que instrumento entregar primeiro? <b>O guia.</b></div>
<h3>3. NOBRADE: a norma brasileira de descrição</h3>
<p>A NOBRADE (Norma Brasileira de Descrição Arquivística, CONARQ, 2006) adapta as normas internacionais à realidade brasileira. Vale para qualquer documento, seja qual for o suporte ou o gênero. Tem <b>8 áreas</b> e <b>28 elementos</b>, dos quais <b>7 são obrigatórios</b>.</p>
<figure class="viz"><figcaption>Os sete elementos obrigatórios</figcaption><ul class="viz-cards"><li class="viz-box"><b>1. Código de referência</b><span>identifica a unidade</span></li><li class="viz-box"><b>2. Título</b><span>nome da unidade</span></li><li class="viz-box"><b>3. Data(s)</b><span>de produção, por exemplo</span></li><li class="viz-box"><b>4. Nível de descrição</b><span>fundo, série, item</span></li><li class="viz-box"><b>5. Dimensão e suporte</b><span>quanto e em que material</span></li><li class="viz-box"><b>6. Nome do produtor</b><span>quem acumulou</span></li><li class="viz-box"><b>7. Condições de acesso</b><span>obrigatório só nos níveis 0 e 1</span></li></ul></figure>
<h3>4. Descrição em vários níveis, do geral ao particular</h3>
<figure class="viz"><figcaption>Os seis níveis principais da NOBRADE</figcaption><ul class="viz-flow"><li class="viz-box"><b>0</b><span>Acervo da entidade custodiadora</span></li><li class="viz-box"><b>1</b><span>Fundo ou coleção</span></li><li class="viz-box"><b>2</b><span>Seção</span></li><li class="viz-box"><b>3</b><span>Série</span></li><li class="viz-box"><b>4</b><span>Dossiê ou processo</span></li><li class="viz-box"><b>5</b><span>Item documental</span></li></ul></figure>
<p>Descreve-se do geral para o particular, sem repetir no nível de baixo o que já foi dito no de cima. Nem todos os níveis precisam ser usados. Existem níveis intermediários, como a subseção (2,5) e a subsérie (3,5).</p>
<h3>Pegadinhas</h3>
<ul class="t-trap"><li>“A NOBRADE obriga a preencher os 28 elementos.” Errado: 7 são obrigatórios.</li><li>“Inventário e catálogo são a mesma coisa.” Errado: o inventário descreve unidades de arquivamento de um fundo; o catálogo descreve documentos individualmente.</li><li>“Descrever é classificar.” Errado: a classificação liga à função; a descrição representa para a busca.</li></ul>
<h3>Teste rápido</h3>
<details class="t-quiz"><summary>1. Um instrumento descreve em detalhe só os documentos sobre a seca, escolhidos em vários fundos. Qual é?</summary><p>Repertório. A pista é a seleção por critério prévio.</p></details>
<details class="t-quiz"><summary>2. Qual é o nível 3 da NOBRADE?</summary><p>Série. Antes vêm acervo (0), fundo ou coleção (1) e seção (2).</p></details>
<p><small>Fontes conferidas em 23/12/2026: NOBRADE (CONARQ, 2006) e Dicionário Brasileiro de Terminologia Arquivística. Casos e perguntas autorais.</small></p>`;
