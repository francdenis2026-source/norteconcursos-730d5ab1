import type { VisualCard } from "./visualCards";

/** PC-AC 001/2026, anexo – Arquivologia, item 1 (1.1–1.3).
 * Fontes conferidas em 23/12/2026: Edital de abertura (pp. 49–50),
 * DIBRATE (Arquivo Nacional, 2005), Guia de gestão de documentos (Arquivo Nacional),
 * NOBRADE, Lei 8.159/1991, arts. 1–3 e 26 e Decreto 4.073/2002, arts. 10–12.
 * Exemplos e perguntas de recuperação são originais, não questões oficiais.
 */
export const ARQ_FUNDAMENTOS_TEORIA = `
<p><b>Objetivo:</b> reconhecer o que torna um documento arquivístico, distinguir os princípios que preservam seu contexto e identificar gênero, espécie, tipo, suporte e natureza. Conteúdo dos itens 1.1–1.3 do edital de Oficial Investigador.</p>
<h3>1. Natureza, finalidade e funções dos arquivos</h3>
<p><b>Documento:</b> informação registrada em um suporte. O <b>documento arquivístico</b> é produzido ou recebido durante uma atividade e mantido para ação ou referência. O arquivo resulta dessa acumulação orgânica, independentemente de suporte, formato ou natureza.</p>
<figure class="viz"><figcaption>Como nasce um arquivo: contexto, e não aparência</figcaption><ul class="viz-flow"><li class="viz-box"><b>Produtor</b><span>Órgão, pessoa ou família</span></li><li class="viz-box"><b>Atividade</b><span>Ex.: fiscalização administrativa</span></li><li class="viz-box"><b>Documentos</b><span>Solicitação, relatório, decisão</span></li><li class="viz-box"><b>Arquivo</b><span>Conjunto ligado pela atividade</span></li></ul></figure>
<p><b>Do conjunto à informação:</b> o arquivo reúne documentos, e cada documento registra informações. São três dimensões do mesmo objeto (arquivo, documento e informação), e a banca pode perguntar por qualquer uma delas.</p>
<p><b>Finalidades:</b> apoiar a administração, garantir memória, acesso, direitos e prestação de contas; servir de prova e informação. Arquivo também pode designar a instituição ou serviço responsável pelos documentos, o espaço ou móvel de guarda. O contexto determina o sentido.</p>
<table class="t"><thead><tr><th>Acervo</th><th>Forma de constituição típica</th><th>Exemplo</th></tr></thead><tbody><tr><td>Arquivo</td><td>Produção e recebimento no curso de atividades</td><td>Processos de uma instituição</td></tr><tr><td>Biblioteca</td><td>Seleção de obras para acesso e leitura</td><td>Livros de consulta</td></tr><tr><td>Museu</td><td>Acervo selecionado para preservação, estudo e comunicação</td><td>Objetos históricos e exposição</td></tr><tr><td>Coleção</td><td>Reunião intencional por tema ou interesse</td><td>Fotografias reunidas por colecionador</td></tr></tbody></table>
<p>É a <b>forma de acumulação e o contexto</b>, não o tipo físico do item, que distingue os acervos. Um jornal reunido por um colecionador integra uma coleção; o mesmo jornal recebido e mantido como parte de um processo pode integrar o arquivo.</p>
<h4>Características dos documentos de arquivo — revisão ilustrada</h4>

<div class="exemplo"><b>Questão comentada — conjunto de características arquivísticas</b>
<p>O enunciado fala de documentos produzidos e acumulados durante as atividades de uma pessoa ou instituição. A pista central é o vínculo com a atividade e com o conjunto documental. A alternativa E reúne organicidade, unicidade, naturalidade, autenticidade e imparcialidade.</p></div>
<table class="t"><thead><tr><th>Alternativa</th><th>Como analisar</th></tr></thead><tbody>
<tr><td>A</td><td>Classificação e indexação são procedimentos de organização e recuperação. Autoria e citação podem ocorrer em diversos documentos. A lista não reúne os atributos arquivísticos pedidos.</td></tr>
<tr><td>B</td><td>Periodicidade, atualidade e noticiabilidade remetem à produção jornalística. Documentos de arquivo não precisam ter circulação pública ampla.</td></tr>
<tr><td>C</td><td>Materialidade e valor estético podem caracterizar objetos de museu. Esses aspectos não definem o conjunto de atributos arquivísticos.</td></tr>
<tr><td>D</td><td>Edição, publicação e ISBN relacionam-se à identificação e circulação de publicações. Documentos de arquivo não dependem de ISBN.</td></tr>
<tr><td>E</td><td>Organicidade liga documentos; unicidade indica posição singular; naturalidade explica a acumulação; autenticidade envolve identidade e integridade; imparcialidade refere-se ao registro da atividade.</td></tr>
</tbody></table>
<p><b>Teste de compreensão.</b> Um despacho autêntico contém um erro de data. Ele deixa de ser autêntico? Não necessariamente. Identidade e integridade são verificadas por evidências. A exatidão do conteúdo é uma questão distinta.</p>

<p>Um documento de arquivo é produzido ou recebido no curso de uma atividade e mantido como registro ou referência. Seu contexto explica por que ele existe. O mapa e os post-its do Estudo Visual ajudam a distinguir as características abaixo.</p>
<table class="t"><thead><tr><th>Característica</th><th>Como entender</th><th>Exemplo e cuidado</th></tr></thead><tbody>
<tr><td>Organicidade</td><td>Relações entre documentos decorrentes das atividades.</td><td>Pedido e decisão no mesmo processo. Mesmo assunto, sozinho, não prova vínculo.</td></tr>
<tr><td>Unicidade</td><td>Posição singular de cada documento no seu contexto.</td><td>Vias em processos distintos podem ter relações diferentes. Cópias podem existir.</td></tr>
<tr><td>Naturalidade</td><td>Acumulação progressiva no exercício das atividades.</td><td>Matrículas se acumulam enquanto a escola matricula alunos.</td></tr>
<tr><td>Imparcialidade</td><td>Produção como registro de uma atividade.</td><td>Um despacho registra uma decisão. O conteúdo ainda pode conter erros.</td></tr>
<tr><td>Autenticidade</td><td>Identidade e integridade sustentadas por evidências.</td><td>Metadados e controles ajudam a verificar um despacho eletrônico. Autenticidade não garante veracidade.</td></tr>
</tbody></table>
<p><b>Macete de revisão</b> — relaciona, ocupa, acumula, registra, identifica. Associe cada verbo à característica, depois confira o contexto da questão. A terminologia e a organização dos atributos variam entre autores.</p>
<details class="t-quiz"><summary>Unicidade significa ausência de cópias?</summary><p>Não. A posição e as relações de cada exemplar no conjunto podem ser distintas.</p></details>
<details class="t-quiz"><summary>Um documento autêntico pode conter erro?</summary><p>Sim. Autenticidade diz respeito à identidade e integridade. A veracidade do conteúdo exige verificação própria.</p></details>
<p><small>Fontes: <a href="https://www.gov.br/conarq/pt-br/centrais-de-conteudo/publicacoes/EARQV205MAI2022.pdf">e-ARQ Brasil</a>; <a href="https://www.gov.br/arquivonacional/pt-br/servicos/publicacoes/Guiadegestaodedocumentos.pdf">Guia de gestão de documentos do Arquivo Nacional</a>.</small></p>

<h3>2. Princípios e atributos arquivísticos</h3>

<h4>Reversibilidade — entenda a questão</h4>
<p><b>Reversibilidade</b> é a possibilidade de desfazer uma intervenção arquivística quando necessário e viável. Pense em uma alteração cujo histórico permite recuperar a organização anterior.</p>
<div class="exemplo"><b>Exemplo passo a passo.</b> Um arquivista precisa alterar a classificação de documentos. Antes da mudança, registra os códigos e vínculos anteriores. Se a mudança se mostrar inadequada, o registro ajuda a restaurar a situação anterior. Essa possibilidade ilustra a reversibilidade.</div>
<table class="t"><thead><tr><th>Conceito</th><th>Pergunta-chave</th></tr></thead><tbody>
<tr><td>Reversibilidade</td><td>É possível desfazer a intervenção?</td></tr>
<tr><td>Ordem original</td><td>A organização dada pelo produtor foi preservada?</td></tr>
</tbody></table>
<p><b>Questão — ERRADO.</b> O enunciado afirma que a reversibilidade mantém os documentos como foram acumulados pelo produtor. Essa descrição corresponde ao respeito à ordem original. Reversibilidade trata da possibilidade de reverter um tratamento.</p>
<details class="t-quiz"><summary>Restaurar uma classificação anterior com base no histórico exemplifica qual conceito?</summary><p>Reversibilidade. O histórico permite desfazer a alteração, se viável.</p></details>
<p><small>Referência para ordem original: <a href="https://www.gov.br/arquivonacional/pt-br/servicos/gestao-de-documentos/orientacao-tecnica-1/publicacoes-tecnicas-de-referencia/copy_of_gestao_de_documentos.pdf">Arquivo Nacional, Gestão de Documentos</a>. A reversibilidade depende do tipo de intervenção e de suas condições técnicas.</small></p>


<h4>Ordem original — compreenda o princípio</h4>

<div class="exemplo"><b>Comece pelo conceito.</b> Ordem original é a organização que o produtor deu aos documentos ao trabalhar. Ela mostra quais documentos pertencem a cada atividade ou processo e como se relacionam. A organização pode estar em pastas físicas ou em registros de um sistema.</div>
<p><b>O que a questão pede?</b> Julgue a frase como definição de preservar a ordem original. Pergunte se toda disposição física de um momento anterior representa a organização estabelecida pelo produtor. A resposta é não.</p>
<table class="t"><thead><tr><th>Imagine</th><th>O que significa</th></tr></thead><tbody>
<tr><td>Processo 12 reúne pedido, parecer e decisão.</td><td>O parecer responde ao pedido e a decisão considera o parecer. A organização revela a atividade.</td></tr>
<tr><td>Após uma mudança, caixas ficam empilhadas ao acaso.</td><td>A pilha tem uma posição física anterior, mas isso não demonstra a organização do produtor.</td></tr>
<tr><td>O arquivista mantém os documentos no processo identificado.</td><td>Preserva as relações documentais quando a organização está comprovada pelos registros.</td></tr>
</tbody></table>
<p><b>Por que E?</b> A frase usa a disposição material anterior como definição suficiente. O critério é a organização arquivística dada pelo produtor. A posição física pode coincidir com ela, desde que existam evidências.</p>
<p><b>Teste rápido.</b> Se um sistema digital mantém os vínculos entre as peças de um processo, pode preservar a ordem original? Sim, quando conserva a organização e as relações estabelecidas pelo produtor.</p>

<p>O respeito à ordem original procura conservar a organização estabelecida pelo produtor durante suas atividades e as relações entre os documentos. Essa organização ajuda a entender como o trabalho ocorreu.</p>
<div class="exemplo"><b>Exemplo de processo administrativo.</b> Uma unidade reúne pedido, parecer e decisão no mesmo processo. O parecer responde ao pedido e a decisão considera o parecer. Manter o processo permite compreender essa sequência. Separar todos os pareceres em uma pasta geral pode romper essas relações.</div>
<table class="t"><thead><tr><th>Preservar</th><th>O que observar</th></tr></thead><tbody>
<tr><td>Organização do produtor</td><td>Classificação, sequência e relações estabelecidas no uso dos documentos.</td></tr>
<tr><td>Posição física anterior</td><td>Pode resultar de mudança de sala ou arrumação ocasional. Sozinha, não comprova a ordem original.</td></tr>
<tr><td>Ordem perdida</td><td>Investigue registros, instrumentos de classificação e outros indícios antes de reconstruir o arranjo.</td></tr>
</tbody></table>
<p><b>Questão CEBRASPE — ERRADO.</b> A expressão “ordem material em que se encontravam em momento anterior” reduz o princípio à posição física. O critério é a organização dada pelo produtor e o vínculo entre os documentos. A disposição física pode refletir essa organização, desde que haja evidências.</p>
<details class="t-quiz"><summary>Se caixas foram empilhadas ao acaso, devo preservar essa pilha?</summary><p>Não por ser uma posição anterior. Verifique a organização arquivística estabelecida pelo produtor.</p></details>
<p><small>Referência: Arquivo Nacional, Gestão de Documentos; CONARQ, Criação e desenvolvimento de arquivos públicos municipais.</small></p>

<table class="t"><thead><tr><th>Conceito</th><th>Regra</th><th>Teste prático</th></tr></thead><tbody><tr><td><b>Proveniência</b></td><td>Respeitar a origem; não misturar fundos de produtores distintos.</td><td>Dois órgãos tratam do mesmo assunto: mantenha os contextos de cada fundo.</td></tr><tr><td><b>Ordem original</b></td><td>Preservar o arranjo estabelecido pelo produtor, quando identificável.</td><td>Não desmonte processos para ordenar folhas pela aparência.</td></tr><tr><td><b>Organicidade</b></td><td>Relações naturais entre documentos, decorrentes das atividades.</td><td>Solicitação, parecer e decisão fazem sentido em conjunto.</td></tr><tr><td><b>Unicidade</b></td><td>O documento ocupa posição singular no seu contexto.</td><td>Uma via enviada e outra recebida podem integrar fundos distintos.</td></tr><tr><td><b>Indivisibilidade</b></td><td>Preservar a integridade do fundo e suas relações; evitar dispersão indevida.</td><td>Não retirar peças para formar coleção temática.</td></tr><tr><td><b>Cumulatividade / naturalidade</b></td><td>O arquivo cresce ao longo das atividades, não por seleção artificial.</td><td>Registros acumulam-se conforme processos são executados.</td></tr></tbody></table>
<p><b>Proveniência × pertinência:</b> pela pertinência (ou princípio temático), os documentos seriam reclassificados por assunto, sem levar em conta a origem. É o oposto da proveniência, que é a base da Arquivologia. Se o enunciado reúne papéis de vários órgãos “porque tratam do mesmo tema”, ele descreve a pertinência.</p>
<p><b>Fundo:</b> documentos de uma mesma proveniência. <b>Série:</b> subdivisão ligada à mesma função, atividade, tipo documental ou assunto, conforme o arranjo. <b>Item:</b> unidade documental descrita individualmente. Uma série não se resume a documentos com idêntica aparência.</p>
<figure class="viz"><figcaption>Do conjunto ao documento: hierarquia ilustrativa (pode haver outros níveis)</figcaption><ul class="viz-flow"><li class="viz-box"><b>Fundo</b><span>Órgão A</span></li><li class="viz-box"><b>Série</b><span>Relatórios de fiscalização</span></li><li class="viz-box"><b>Item</b><span>Relatório nº 12</span></li></ul></figure>
<p><b>Imparcialidade</b> no sentido arquivístico relaciona-se à produção como consequência da atividade, não garante neutralidade ou veracidade do autor. <b>Autenticidade</b> e <b>confiabilidade</b> são atributos distintos; um documento autêntico pode conter informações incorretas.</p>

<h4>Fundo de arquivo — entenda o conceito</h4>
<div class="exemplo"><b>Entenda do zero.</b> Uma delegacia registra ocorrências, recebe ofícios e elabora relatórios. Ao longo do trabalho, esses registros se acumulam. O conjunto vinculado à proveniência desse produtor é o fundo. Cada ofício é um documento; o fundo reúne os documentos do produtor em seu contexto.</div>
<table class="t"><thead><tr><th>Conceito</th><th>Exemplo</th></tr></thead><tbody>
<tr><td>Documento</td><td>Um ofício individual.</td></tr>
<tr><td>Fundo</td><td>O conjunto documental da delegacia, conforme sua proveniência.</td></tr>
<tr><td>Coleção</td><td>Fotografias selecionadas intencionalmente por tema.</td></tr>
<tr><td>Arquivo</td><td>Pode designar conjunto documental, serviço ou instituição, conforme o contexto.</td></tr></tbody></table>
<p><b>Teste rápido.</b> A delegacia guarda documentos em papel na sala, documentos antigos no depósito e documentos digitais no sistema. A diferença de suporte ou local, por si só, não cria fundos distintos. Verifique o produtor e o vínculo arquivístico.</p>
<p><b>Post-it.</b> Fundo = documentos + proveniência + atividades. Pergunte quem produziu ou acumulou e em qual contexto.</p>

<p><b>Fundo</b> é o conjunto de documentos produzidos e acumulados por uma entidade, pessoa ou família no desempenho de suas atividades. O que une os documentos é a proveniência e o vínculo arquivístico. A guarda pode estar distribuída.</p>
<p><b>Por que existe um fundo?</b> Uma instituição produz e recebe documentos enquanto trabalha. A delegacia registra ocorrências, recebe ofícios e elabora relatórios. Esses documentos nascem de tarefas reais e se relacionam entre si. O conjunto acumulado no exercício dessas atividades constitui seu fundo, considerada a identidade do produtor.</p>
<p><b>Material</b> significa que há documentos efetivamente registrados. Um relatório em papel e outro nato-digital têm suportes diferentes. A existência material do conjunto não exige que todos estejam reunidos numa sala.</p>
<p><b>Conceitual</b> significa que identificamos a unidade pela proveniência e pela organicidade. A origem é quem produziu ou acumulou os documentos; a organicidade é a relação que surge das atividades. Uma ocorrência, seus anexos e um relatório podem estar relacionados no mesmo processo.</p>
<p><b>Virtual</b> indica a possibilidade de representar e recuperar logicamente o conjunto. Um sistema registra identificadores, produtor, série, localização e relações entre documentos. Assim, pode mostrar referências a documentos em depósitos ou sistemas diferentes. A representação virtual não transforma todo documento em digital.</p>
<div class="exemplo"><b>Teste a regra.</b> A delegacia A e a secretaria B guardam documentos sobre o mesmo assunto no mesmo depósito. A coincidência do assunto ou do lugar não cria um fundo único. Verifique a proveniência de cada conjunto.</div>
<table class="t"><thead><tr><th>Dimensão</th><th>Conceito</th><th>Exemplo</th></tr></thead><tbody>
<tr><td>Material</td><td>Há documentos registrados em suportes físicos ou digitais.</td><td>Ofícios em papel e relatórios eletrônicos.</td></tr>
<tr><td>Conceitual</td><td>A unidade decorre da origem e das relações entre documentos e atividades.</td><td>Pedido, parecer e decisão integram um processo.</td></tr>
<tr><td>Virtual</td><td>O fundo pode ser representado logicamente por descrições e metadados mesmo com documentos dispersos.</td><td>Catálogo relaciona documentos físicos e digitais em locais distintos.</td></tr>
</tbody></table>
<div class="exemplo"><b>Questão CEBRASPE — CERTO.</b> A afirmação admite as três dimensões. Virtual não exige digitalização integral. A proveniência mantém a identidade do conjunto mesmo quando sua guarda está distribuída.</div>
<p><b>Macete:</b> material = documentos; conceitual = vínculo; virtual = representação lógica. Não confunda fundo com coleção temática nem com prédio de arquivo.</p>
<details class="t-quiz"><summary>Dois órgãos guardam documentos no mesmo servidor. É um único fundo?</summary><p>Não necessariamente. A origem e as atividades determinam os fundos; a infraestrutura compartilhada não os unifica.</p></details>
<details class="t-quiz"><summary>Documentos de um fundo estão em papel e em sistema eletrônico. São dois fundos?</summary><p>Não apenas por isso. Suportes diferentes podem integrar o mesmo fundo quando a proveniência é a mesma.</p></details>
<p><small>Referências conceituais: Arquivo Nacional, Dicionário Brasileiro de Terminologia Arquivística (2005); Heloísa Bellotto, Arquivos permanentes. A dimensão virtual é uma forma de representação lógica.</small></p>
<h4>Caracteres externos — como identificar</h4>
<p>Na descrição arquivística, gênero, suporte, formato e forma ajudam a descrever a apresentação do documento. Gênero é a configuração da informação (textual, iconográfica, sonora); suporte é o meio de registro (papel ou mídia); formato é a configuração física ou estrutura do arquivo (folha, livro, PDF); forma distingue original, cópia e minuta.</p>
<div class="exemplo"><b>Exemplo.</b> Um ofício textual em papel, em folha e original. O código da série identifica a classificação, o destinatário indica a quem se dirige e a tramitação registra o percurso. Esses elementos não são os quatro caracteres externos desse esquema. A questão que os apresenta como caracteres externos está errada.</div>
<details class="t-quiz"><summary>O destinatário informa o suporte?</summary><p>Não. Destinatário indica a quem se dirige o documento. Suporte é o meio de registro.</p></details>

<h3>3. Classificação: natureza, espécie, gênero e suporte</h3>
<h4>Espécie e tipo documental — questão PF / CEBRASPE 2009</h4>
<p><b>Espécie documental</b> é a configuração assumida pelo documento conforme a disposição das informações. Ofício, memorando, carta e telegrama são exemplos usuais de espécies de comunicação. <b>Tipo documental</b> é a configuração da espécie segundo a atividade que a gerou. O contexto é indispensável para identificar o tipo.</p>
<table class="t"><thead><tr><th>Espécie</th><th>Atividade</th><th>Tipo</th></tr></thead><tbody>
<tr><td>Ofício</td><td>Solicitar informações</td><td>Ofício de solicitação de informações</td></tr>
<tr><td>Memorando</td><td>Comunicar uma designação</td><td>Memorando de designação</td></tr>
<tr><td>Requerimento</td><td>Solicitar aposentadoria</td><td>Requerimento de aposentadoria</td></tr>
</tbody></table>
<div class="exemplo"><b>Por que E (errado)?</b> O item enumera formas de comunicação sem identificar as atividades que as originaram. Um ofício pode solicitar informações ou comunicar uma decisão. E-mail identifica sobretudo um meio ou forma de comunicação eletrônica; seu tipo depende da atividade e do contexto. A banca não fornece essa especialização.</div>
<p><b>Macete:</b> pergunte qual é a forma e qual atividade a gerou. Se houver só a forma, geralmente falta informação para identificar o tipo. O mesmo documento pode circular por e-mail sem mudar de tipo.</p>
<details class="t-quiz"><summary>“Ofício” e “ofício de cobrança” são equivalentes?</summary><p>Ofício indica a espécie. Ofício de cobrança relaciona a espécie à atividade de cobrar e exemplifica o tipo documental.</p></details>
<h4>Questão CEBRASPE — requerimento de aposentadoria</h4>
<p><b>Espécie</b> identifica a configuração documental, como requerimento, ofício ou portaria. <b>Tipo</b> especializa a espécie conforme a atividade representada. Em muitos exemplos didáticos, pode-se memorizar espécie + atividade.</p>
<table class="t"><thead><tr><th>Espécie</th><th>Atividade</th><th>Tipo documental</th></tr></thead><tbody>
<tr><td>Requerimento</td><td>Aposentadoria</td><td>Requerimento de aposentadoria</td></tr>
<tr><td>Requerimento</td><td>Férias</td><td>Requerimento de férias</td></tr>
<tr><td>Portaria</td><td>Nomeação</td><td>Portaria de nomeação</td></tr>
<tr><td>Auto</td><td>Apreensão</td><td>Auto de apreensão</td></tr>
</tbody></table>
<div class="exemplo"><b>Por que a questão está errada?</b> O enunciado chama o requerimento de aposentadoria de espécie. Requerimento é a espécie. Ao indicar aposentadoria, identifica-se a atividade e, portanto, o tipo documental.</div>
<p><b>Macete:</b> espécie = forma; tipo = espécie contextualizada pela atividade. Um PDF indica formato eletrônico, não espécie.</p>
<details class="t-quiz"><summary>Ofício de solicitação é espécie ou tipo?</summary><p>Ofício é a espécie. Ofício de solicitação identifica o tipo pela atividade.</p></details>
<p><small>Referência: Arquivo Nacional, Dicionário Brasileiro de Terminologia Arquivística, 2005.</small></p>

<p>Um mesmo documento pode receber várias classificações, cada uma respondendo a uma pergunta diferente. <b>Tipo documental</b> é uma especialização da espécie; associar espécie à atividade é um macete útil, não uma definição universal.</p>
<table class="t"><thead><tr><th>Critério</th><th>Pergunta</th><th>Relatório de fiscalização criado em PDF</th></tr></thead><tbody><tr><td>Gênero</td><td>Como se apresenta o conteúdo?</td><td>Textual</td></tr><tr><td>Espécie</td><td>Qual a forma documental?</td><td>Relatório</td></tr><tr><td>Tipo documental</td><td>Qual a especialização da espécie?</td><td>Relatório de fiscalização</td></tr><tr><td>Suporte</td><td>Em que meio há registro?</td><td>Meio eletrônico, mídia de armazenamento</td></tr><tr><td>Formato digital</td><td>Qual a estrutura do arquivo eletrônico?</td><td>PDF</td></tr><tr><td>Natureza do assunto</td><td>Qual o tratamento de acesso aplicável?</td><td>Depende do conteúdo e da norma, não do PDF.</td></tr></tbody></table>
<p><b>Tipologia na rotina policial:</b> alvará é espécie; <b>alvará de soltura</b> é tipo documental. Auto é espécie; <b>auto de apreensão</b> é tipo. A pista é o complemento que revela a atividade.</p>
<p>Exemplos de gêneros: textual (ata), iconográfico (fotografia), cartográfico (mapa), sonoro (áudio), filmográfico/audiovisual (vídeo). A terminologia pode agrupar subgêneros; observe o critério do enunciado. Papel e mídia eletrônica são suportes; PDF não é espécie documental nem torna o conteúdo sigiloso.</p>
<h3>4. Funções arquivísticas e base normativa</h3>

<h4>As sete funções de Rousseau e Couture</h4>
<figure class="arq-study-figure"><img src="/media/visuais/arquivologia/nc-arq-funcoes-rousseau-mapa.webp" alt="Mapa das sete funções arquivísticas com exemplos" loading="lazy"><figcaption>Mapa mental das funções · Arte gerada com GPT · <a href="/dashboard/flashcards?area=arquivologia&amp;assunto=arq_conc&amp;peca=nc-arq-funcoes-rousseau-mapa-gpt">Abrir no Estudo Visual</a></figcaption></figure>
<figure class="arq-study-figure"><img src="/media/visuais/arquivologia/nc-arq-descricao-permanente-postit.webp" alt="Post-it sobre descrição arquivística e gabarito D" loading="lazy"><figcaption>Post-it sobre descrição · Arte gerada com GPT · <a href="/dashboard/flashcards?area=arquivologia&amp;assunto=arq_desc&amp;peca=nc-arq-descricao-permanente-postit-gpt">Abrir no Estudo Visual</a></figcaption></figure>
<p>As funções são grupos de atividades técnicas que ajudam a produzir, organizar, preservar e disponibilizar documentos. Imagine a documentação de uma delegacia ao longo de sua existência. Cada função responde a uma necessidade diferente.</p>
<table class="t"><thead><tr><th>Função</th><th>O que faz</th><th>Exemplo</th></tr></thead><tbody>
<tr><td>Produção / criação</td><td>Orienta a criação e o controle de documentos necessários.</td><td>Padronizar o formulário de ocorrência.</td></tr>
<tr><td>Aquisição</td><td>Trata do ingresso de documentos sob responsabilidade do arquivo.</td><td>Receber acervo recolhido ou doado conforme critérios.</td></tr>
<tr><td>Classificação</td><td>Organiza documentos segundo funções e atividades.</td><td>Vincular processos à classe correspondente.</td></tr>
<tr><td>Avaliação</td><td>Identifica valores, prazos e destinação.</td><td>Definir guarda e eliminação ou preservação permanente.</td></tr>
<tr><td>Conservação / preservação</td><td>Protege os documentos e suas condições de uso.</td><td>Controlar umidade e preservar arquivos digitais.</td></tr>
<tr><td>Descrição</td><td>Representa o contexto, conteúdo e estrutura para identificar e localizar.</td><td>Elaborar guia ou inventário do acervo.</td></tr>
<tr><td>Difusão</td><td>Promove a divulgação e o acesso autorizado.</td><td>Organizar exposição sobre a história institucional.</td></tr>
</tbody></table>
<div class="exemplo"><b>Por que a resposta é D?</b> Um pesquisador procura processos antigos de uma delegacia. Um inventário descreve o conjunto, suas datas, contexto e referências de localização. Elaborar essa representação é descrição. Ela é típica dos arquivos permanentes pela recuperação do acervo de guarda permanente. Pode ser feita também em outras fases.</div>
<p><b>Elimine as alternativas.</b> A avaliação define prazos e destinação. B e E tratam de criação e produção. C classifica segundo funções e atividades. D descreve para identificar, contextualizar e localizar.</p>
<p><b>Atenção à abordagem.</b> Rousseau e Couture tratam as funções de modo integrado ao ciclo documental. A expressão “típica” indica destaque, não exclusividade. A descrição pode começar antes da guarda permanente.</p>
<details class="t-quiz"><summary>Um inventário que informa datas, conteúdo e localização é qual função?</summary><p>Descrição arquivística. O inventário representa o acervo e orienta sua recuperação.</p></details>
<p><small>Referências: <a href="https://www.apers.rs.gov.br/projeto-descricao-arquivistica">Arquivo Público do RS — descrição arquivística</a>; <a href="https://repositorio.unesp.br/server/api/core/bitstreams/5cf54191-b643-443e-a3f8-25cb8202a6fc/content">UNESP — discussão da abordagem integrada</a>.</small></p>

<p>Na tradição didática, as funções incluem produção, aquisição, classificação, avaliação, descrição, preservação e difusão. Classificar organiza; avaliar determina valores, prazos e destinação; descrever oferece identificação e recuperação; preservar protege; difundir amplia o acesso permitido. Não confunda essas funções com as fases do ciclo documental.</p>
<table class="t"><thead><tr><th>Referência</th><th>O que estudar</th></tr></thead><tbody><tr><td>Lei 8.159/1991, arts. 1º a 3º</td><td>Proteção, definição de arquivo e gestão documental.</td></tr><tr><td>Lei 8.159/1991, art. 26</td><td>CONARQ define a política nacional de arquivos.</td></tr><tr><td>Decreto 4.073/2002, arts. 10 a 12</td><td>SINAR implementa a política nacional; CONARQ é seu órgão central; Arquivo Nacional integra o sistema.</td></tr></tbody></table>
<h3>5. Aplicação guiada e pegadinhas</h3>
<div class="exemplo"><b>Caso fictício:</b> dois órgãos guardam documentos sobre a mesma fiscalização no mesmo prédio. Uma fotografia foi recebida pelo órgão A como anexo do relatório, enquanto o órgão B mantém outra via de um ofício relacionado.</div>
<ol><li>Identifique os produtores e o contexto de cada documento.</li><li>Preserve os fundos e as relações do processo; guarda no mesmo prédio não altera a proveniência.</li><li>Classifique conforme o critério pedido: fotografia é gênero iconográfico; ofício é espécie; papel ou mídia eletrônica é suporte.</li><li>Não infira sigilo, autenticidade ou veracidade apenas pelo formato.</li></ol>
<details class="t-quiz"><summary>1. A guarda no mesmo arquivo central autoriza unir os dois fundos?</summary><p>Não. Custódia física comum não elimina a proveniência.</p></details>
<details class="t-quiz"><summary>2. Um PDF de relatório é uma espécie?</summary><p>Não. Relatório é a espécie; PDF é o formato eletrônico.</p></details>
<details class="t-quiz"><summary>3. Uma cópia do ofício torna a outra via automaticamente descartável?</summary><p>Não. A posição documental em cada contexto pode ser distinta; a destinação depende de avaliação.</p></details>
<details class="t-quiz"><summary>4. Qual órgão é central no SINAR?</summary><p>CONARQ, conforme o art. 11 do Decreto 4.073/2002. O Arquivo Nacional integra o sistema (art. 12, I).</p></details>
<h3>6. Revisão ativa e fontes</h3>
<p>Sem consultar a teoria, explique a diferença entre proveniência e organicidade, classifique um relatório em quatro dimensões e diga por que arquivo e coleção não são sinônimos. Depois use as peças do Estudo Visual e refaça os conceitos que errou.</p>
<p><b>Referências oficiais consultadas em 23/12/2026:</b> <a href="https://sead.ac.gov.br/wp-content/uploads/2026/11/Edital-no-001-PCAC-Edital-de-abertura-05-11-2026.pdf" target="_blank" rel="noopener noreferrer">Edital PC-AC 001/2026, p. 49</a>; <a href="https://www.gov.br/conarq/pt-br/centrais-de-conteudo/publicacoes/dicionrio_de_terminologia_arquivistica.pdf" target="_blank" rel="noopener noreferrer">DIBRATE</a>; <a href="https://www.gov.br/arquivonacional/pt-br/canais_atendimento/imprensa/copy_of_noticias/copy_of_Guiadegestaodedocumentos.pdf" target="_blank" rel="noopener noreferrer">Guia de gestão de documentos</a>; <a href="https://www.planalto.gov.br/ccivil_03/leis/l8159.htm" target="_blank" rel="noopener noreferrer">Lei 8.159/1991</a>; <a href="https://www.planalto.gov.br/ccivil_03/decreto/2002/d4073.htm" target="_blank" rel="noopener noreferrer">Decreto 4.073/2002</a>. Exemplos e testes de recuperação elaborados pelo GPT, sem alegação de incidência ou gabarito oficial IDECAN.</p>`;

const base = { area: "arquivologia", topic: "arq_conc", generatedWith: "gpt" } as const;

/** Peças complementares; as cinco peças ilustradas anteriores mantêm seus IDs. */
export const ARQ_FUNDAMENTOS_COMPLEMENTOS: VisualCard[] = [
  { ...base, id: "nc-arq-fund-conceitos-relacoes", kind: "interativo", title: "Mapa conceitual: produtor, fundo, série e item", order: 6,
    alt: "Relações rotuladas entre produtor, fundo, série e item documental em um cenário fictício.",
    body: [
      { h: "Relações documentais — exemplo fictício",
        p: "Leia cada ligação como uma frase. O fundo acumula documentos de um produtor; a série é uma subdivisão possível do fundo.",
        network: { nodes: [{ name: "Órgão A", type: "Produtor" }, { name: "Fundo do órgão A", type: "Fundo" }, { name: "Fiscalização", type: "Série" }, { name: "Relatório nº 12", type: "Item" }],
          links: [{ relation: "Produz e acumula", source: "Contexto de atividade" }, { relation: "Pode subdividir-se em", source: "Arranjo documental" }, { relation: "Abrange", source: "Unidade documental" }],
          note: "Estrutura ilustrativa: outros níveis podem existir; série não é necessariamente um conjunto de um único tipo." },
        qa: [{ q: "Se outro órgão possui documentos sobre fiscalização, integra o fundo A?", a: "Não por esse motivo. A proveniência determina o fundo." }, { q: "O relatório isolado mantém relação com sua série?", a: "Sim. Seu contexto de produção e organização importa." }] },
    ] },
  { ...base, id: "nc-arq-fund-comparacao-acervos", kind: "tabela", title: "Quadro comparativo: arquivo, biblioteca, museu e coleção", order: 7,
    alt: "Quatro tipos de acervo comparados pela forma de constituição e exemplos.",
    body: [{ h: "Compare pela forma de formação do acervo", table: { head: ["Acervo", "Como se constitui", "Exemplo"], rows: [
      ["Arquivo", "Acumulação no exercício de atividades", "Processos e registros de órgão"],
      ["Biblioteca", "Seleção de obras para consulta e leitura", "Acervo de livros"],
      ["Museu", "Acervo de bens para estudo, preservação e comunicação", "Objetos históricos"],
      ["Coleção", "Reunião intencional por interesse", "Fotografias colecionadas"],
    ] }, alert: "O mesmo suporte pode estar em acervos diferentes. O contexto de constituição é decisivo." }] },
  { ...base, id: "nc-arq-fund-palacio-principios", kind: "mnemonico", title: "Palácio da memória: seis princípios e atributos", order: 8,
    alt: "Percurso imaginário com seis locais e pistas para recordar princípios e atributos arquivísticos.",
    body: [{ h: "Percorra um arquivo fictício", p: "Imagine seis locais na mesma ordem. Feche os olhos, visualize cada pista e tente recuperar a regra. Trata-se de um recurso de memória, não uma definição oficial.",
      steps: [
        "Porta com dois brasões separados → Proveniência: cada fundo conserva sua origem.",
        "Estante com sequência numerada → Ordem original: respeite o arranjo identificável do produtor.",
        "Mesa com peças de um quebra-cabeça → Organicidade: documentos se relacionam pelas atividades.",
        "Dois envelopes iguais em gavetas distintas → Unicidade: cada posição tem contexto próprio.",
        "Caixa com selo intacto → Indivisibilidade: não disperse o fundo indevidamente.",
        "Relógio e caixa que recebe documentos → Cumulatividade: acumulação natural com as atividades.",
      ], qa: [{ q: "Que princípio a estante numerada representa?", a: "Respeito à ordem original." }, { q: "Qual é a pista da organicidade?", a: "O quebra-cabeça de documentos que se explicam em conjunto." }] }] },
  { ...base, id: "nc-arq-fund-classificacao-guiada", kind: "exemplo", title: "Passo a passo: classifique um relatório", order: 9,
    alt: "Exemplo resolvido de classificação do mesmo documento por gênero, espécie, tipo, suporte e formato.",
    body: [{ h: "Caso: relatório de fiscalização em PDF", p: "Antes de responder, descubra qual critério a pergunta pede.",
      steps: ["Forma de registro do conteúdo? Gênero textual.", "Forma documental? Espécie: relatório.", "Especialização da forma? Tipo: relatório de fiscalização.", "Meio de registro? Suporte eletrônico.", "Estrutura do arquivo digital? Formato PDF.", "Natureza do assunto e restrição? Examine conteúdo e regra aplicável; não inferir pelo formato."],
      alert: "Não trate formato eletrônico, gênero e espécie como sinônimos." }] },
  { ...base, id: "nc-arq-fund-evocacao", kind: "interativo", title: "Treino de recuperação: fundamentos", order: 10,
    alt: "Seis perguntas de recuperação com respostas ocultas, relativas aos itens 1.1–1.3.",
    body: [{ h: "Responda sem consultar a teoria", p: "São perguntas autorais de estudo, não reprodução de prova oficial. Revele uma resposta por vez.",
      qa: [
        { q: "Qual o critério que diferencia arquivo de coleção?", a: "O arquivo se acumula no exercício de atividades; a coleção é reunida intencionalmente." },
        { q: "Proveniência e ordem original são iguais?", a: "Não. Proveniência preserva a origem; ordem original preserva o arranjo identificável do produtor." },
        { q: "Documentos iguais em fundos distintos são necessariamente redundantes?", a: "Não. Podem ter contextos próprios; não se deduz descarte da igualdade física." },
        { q: "Qual é a espécie de uma ata de reunião?", a: "Ata. Ata de reunião é o tipo." },
        { q: "Uma fotografia é gênero ou suporte?", a: "Fotografia pertence ao gênero iconográfico; papel fotográfico ou mídia eletrônica são suportes." },
        { q: "Qual o órgão central do SINAR?", a: "CONARQ, art. 11 do Decreto 4.073/2002; o Arquivo Nacional integra o SINAR, art. 12, I." },
      ] }] },
  { ...base, id: "nc-arq-fund-revisao", kind: "checklist", title: "Checklist de domínio: fundamentos", order: 11,
    alt: "Seis objetivos de revisão e critérios para corrigir erros.",
    body: [{ h: "Marque apenas o que consegue explicar sem olhar", check: ["Distinguir documento arquivístico de documento de coleção.", "Explicar os seis princípios e atributos com exemplos.", "Diferenciar fundo, série e item.", "Classificar um documento por natureza, espécie, gênero e suporte.", "Explicar as funções arquivísticas.", "Diferenciar CONARQ, SINAR e Arquivo Nacional."], alert: "O checklist é autoavaliação; não substitui acertos no treino. Volte à teoria do conceito que errou e refaça a recuperação no dia seguinte." }] },
];
