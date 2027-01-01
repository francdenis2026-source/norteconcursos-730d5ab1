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
<h4>Características dos documentos de arquivo</h4>
<p>Um documento de arquivo nasce de uma atividade e fica guardado como registro dela. Dessa origem saem cinco características.</p>
<figure class="arq-study-figure"><img src="/media/visuais/arquivologia/nc-arq-caracteristicas-ilustrado-mapa.webp" alt="Mapa das cinco características: organicidade, unicidade, naturalidade, imparcialidade e autenticidade" loading="lazy"><figcaption>As cinco características · Gerado com GPT · <a href="/dashboard/flashcards?area=arquivologia&amp;assunto=arq_conc&amp;peca=nc-arq-caracteristicas-ilustrado-mapa-gpt">Ampliar no Estudo Visual</a></figcaption></figure>
<table class="t"><thead><tr><th>Característica</th><th>Como entender</th><th>Exemplo e cuidado</th></tr></thead><tbody>
<tr><td>Organicidade</td><td>Relações entre documentos decorrentes das atividades.</td><td>Pedido e decisão no mesmo processo. Mesmo assunto, sozinho, não prova vínculo.</td></tr>
<tr><td>Unicidade</td><td>Posição singular de cada documento no seu contexto.</td><td>Vias em processos distintos podem ter relações diferentes. Cópias podem existir.</td></tr>
<tr><td>Naturalidade</td><td>Acumulação progressiva no exercício das atividades.</td><td>Matrículas se acumulam enquanto a escola matricula alunos.</td></tr>
<tr><td>Imparcialidade</td><td>Produção como registro de uma atividade.</td><td>Um despacho registra uma decisão. O conteúdo ainda pode conter erros.</td></tr>
<tr><td>Autenticidade</td><td>Identidade e integridade sustentadas por evidências.</td><td>Metadados e controles ajudam a verificar um despacho eletrônico. Autenticidade não garante veracidade.</td></tr>
</tbody></table>
<p><b>Macete:</b> relaciona, ocupa, acumula, registra, identifica. Um verbo para cada linha da tabela. A lista pode variar um pouco entre autores.</p>
<details class="t-quiz"><summary>Unicidade significa ausência de cópias?</summary><p>Não. Cópias podem existir. Cada exemplar ocupa uma posição própria no seu conjunto.</p></details>
<details class="t-quiz"><summary>Um documento autêntico pode conter erro?</summary><p>Sim. Autenticidade trata de identidade e integridade. Um despacho autêntico pode trazer uma data errada.</p></details>
<details class="t-quiz"><summary>Como caiu (PC-BA 2026): por que a resposta é o grupo organicidade, unicidade, naturalidade, autenticidade e imparcialidade?</summary><table class="t"><thead><tr><th>Alternativa</th><th>Como analisar</th></tr></thead><tbody>
<tr><td>A</td><td>Classificação e indexação são procedimentos de organização e recuperação. Autoria e citação podem ocorrer em diversos documentos. A lista não reúne os atributos arquivísticos pedidos.</td></tr>
<tr><td>B</td><td>Periodicidade, atualidade e noticiabilidade remetem à produção jornalística. Documentos de arquivo não precisam ter circulação pública ampla.</td></tr>
<tr><td>C</td><td>Materialidade e valor estético podem caracterizar objetos de museu. Esses aspectos não definem o conjunto de atributos arquivísticos.</td></tr>
<tr><td>D</td><td>Edição, publicação e ISBN relacionam-se à identificação e circulação de publicações. Documentos de arquivo não dependem de ISBN.</td></tr>
<tr><td>E</td><td>Organicidade liga documentos; unicidade indica posição singular; naturalidade explica a acumulação; autenticidade envolve identidade e integridade; imparcialidade refere-se ao registro da atividade.</td></tr>
</tbody></table></details>
<p><small>Fontes: <a href="https://www.gov.br/conarq/pt-br/centrais-de-conteudo/publicacoes/EARQV205MAI2022.pdf">e-ARQ Brasil</a>; <a href="https://www.gov.br/arquivonacional/pt-br/servicos/publicacoes/Guiadegestaodedocumentos.pdf">Guia de gestão de documentos do Arquivo Nacional</a>.</small></p>

<h3>2. Princípios e atributos arquivísticos</h3>
<p>Primeiro a visão geral. Os princípios mais cobrados são explicados um a um nas próximas partes.</p>
<table class="t"><thead><tr><th>Conceito</th><th>Regra</th><th>Teste prático</th></tr></thead><tbody><tr><td><b>Proveniência</b></td><td>Respeitar a origem; não misturar fundos de produtores distintos.</td><td>Dois órgãos tratam do mesmo assunto: mantenha os contextos de cada fundo.</td></tr><tr><td><b>Ordem original</b></td><td>Preservar o arranjo estabelecido pelo produtor, quando identificável.</td><td>Não desmonte processos para ordenar folhas pela aparência.</td></tr><tr><td><b>Organicidade</b></td><td>Relações naturais entre documentos, decorrentes das atividades.</td><td>Solicitação, parecer e decisão fazem sentido em conjunto.</td></tr><tr><td><b>Unicidade</b></td><td>O documento ocupa posição singular no seu contexto.</td><td>Uma via enviada e outra recebida podem integrar fundos distintos.</td></tr><tr><td><b>Indivisibilidade</b></td><td>Preservar a integridade do fundo e suas relações; evitar dispersão indevida.</td><td>Não retirar peças para formar coleção temática.</td></tr><tr><td><b>Cumulatividade / naturalidade</b></td><td>O arquivo cresce ao longo das atividades, não por seleção artificial.</td><td>Registros acumulam-se conforme processos são executados.</td></tr></tbody></table>
<p><b>Imparcialidade</b>, na Arquivologia, quer dizer que o documento foi produzido como consequência da atividade. Ela não garante que o autor seja neutro. <b>Autenticidade</b> e <b>confiabilidade</b> também são coisas distintas.</p>

<h4>Proveniência: o princípio central</h4>
<p>O arquivo produzido por uma entidade, pessoa ou família não deve ser misturado aos arquivos de outros produtores. Esse princípio também se chama <b>respeito aos fundos</b>.</p>
<div class="exemplo"><b>Exemplo.</b> A Delegacia A e a Secretaria B guardam papéis sobre a mesma operação. Mesmo que o assunto seja igual, cada conjunto continua separado, porque os produtores são diferentes.</div>
<table class="t"><thead><tr><th>Critério</th><th>Pergunta</th><th>O que faz</th></tr></thead><tbody>
<tr><td><b>Proveniência</b></td><td>Quem produziu ou acumulou?</td><td>Mantém juntos os documentos do mesmo produtor. É a base da Arquivologia.</td></tr>
<tr><td><b>Pertinência</b> (temático)</td><td>Sobre qual assunto?</td><td>Reúne por tema e deixa a origem de lado.</td></tr>
</tbody></table>
<p><b>Pista de prova:</b> se o enunciado junta papéis de vários órgãos “porque tratam do mesmo tema”, ele descreve a pertinência.</p>
<details class="t-quiz"><summary>Um arquivo recebe a doação de um gabinete e mantém os documentos agrupados pelo produtor. Qual princípio aplicou?</summary><p>Proveniência. A origem definiu o agrupamento.</p></details>
<details class="t-quiz"><summary>Respeito aos fundos e proveniência são princípios diferentes?</summary><p>Não. O Dicionário de Terminologia Arquivística trata os dois nomes como o mesmo princípio.</p></details>

<h4>Ordem original: a organização que o produtor deu</h4>
<p>A proveniência separa os arquivos de produtores diferentes. A <b>ordem original</b> cuida do que está dentro de cada arquivo: conserva o arranjo dado por quem o produziu.</p>
<figure class="arq-study-figure"><img src="/media/visuais/arquivologia/nc-arq-ordem-original-mapa.webp" alt="Mapa da ordem original: organização do produtor, vínculos, exemplo do processo e cuidado com a posição física" loading="lazy"><figcaption>Ordem original em um olhar · Gerado com GPT · <a href="/dashboard/flashcards?area=arquivologia&amp;assunto=arq_conc&amp;peca=nc-arq-ordem-original-mapa-gpt">Ampliar no Estudo Visual</a></figcaption></figure>
<div class="exemplo"><b>Exemplo.</b> O processo 12 reúne pedido, parecer e decisão. O parecer responde ao pedido, e a decisão considera o parecer. Tirar todos os pareceres para uma pasta geral quebraria essa ligação.</div>
<table class="t"><thead><tr><th>Situação</th><th>É ordem original?</th></tr></thead><tbody>
<tr><td>Processo mantido como o setor o montou</td><td>Sim. Mostra como a atividade aconteceu.</td></tr>
<tr><td>Caixas empilhadas ao acaso depois de uma mudança</td><td>Não. É só uma posição física anterior.</td></tr>
<tr><td>Ordem perdida</td><td>Procure registros e indícios antes de reconstruir o arranjo.</td></tr>
</tbody></table>
<div class="exemplo"><b>Como caiu (CEBRASPE, PC-DF 2025): ERRADO.</b> O item dizia que preservar a ordem original é manter a “ordem material” de um momento anterior. O critério é a organização dada pelo produtor. A posição física, sozinha, não prova essa organização.</div>
<details class="t-quiz"><summary>Um sistema digital que mantém ligadas as peças do processo pode preservar a ordem original?</summary><p>Sim, quando conserva a organização e as relações estabelecidas pelo produtor.</p></details>

<h4>Fundo de arquivo: o conjunto de um mesmo produtor</h4>
<p><b>Fundo</b> é o conjunto de documentos de uma mesma proveniência. Uma delegacia registra ocorrências, recebe ofícios e faz relatórios: tudo isso, reunido pelo mesmo produtor, forma o fundo da delegacia.</p>
<figure class="arq-study-figure"><img src="/media/visuais/arquivologia/nc-arq-fundo-mapa.webp" alt="Mapa do fundo de arquivo: dimensões material, conceitual e virtual, com exemplo de uma delegacia" loading="lazy"><figcaption>Fundo de arquivo · Gerado com GPT · <a href="/dashboard/flashcards?area=arquivologia&amp;assunto=arq_conc&amp;peca=nc-arq-fundo-mapa-gpt">Ampliar no Estudo Visual</a></figcaption></figure>
<table class="t"><thead><tr><th>Dimensão</th><th>Conceito</th><th>Exemplo</th></tr></thead><tbody>
<tr><td>Material</td><td>Há documentos registrados em suportes físicos ou digitais.</td><td>Ofícios em papel e relatórios eletrônicos.</td></tr>
<tr><td>Conceitual</td><td>A unidade decorre da origem e das relações entre documentos e atividades.</td><td>Pedido, parecer e decisão integram um processo.</td></tr>
<tr><td>Virtual</td><td>O fundo pode ser representado logicamente por descrições e metadados mesmo com documentos dispersos.</td><td>Catálogo relaciona documentos físicos e digitais em locais distintos.</td></tr>
</tbody></table>
<div class="exemplo"><b>Como caiu (CEBRASPE, PC-DF 2025): CERTO.</b> “O fundo de arquivo é uma entidade material, mas também conceitual e virtual.” Virtual aqui é a representação lógica do conjunto. Não significa que tudo foi digitalizado.</div>
<p>Dentro do fundo há divisões. <b>Série</b> reúne documentos ligados à mesma função, atividade, tipo ou assunto. <b>Item</b> é a unidade documental descrita individualmente.</p>
<figure class="viz"><figcaption>Do conjunto ao documento: hierarquia ilustrativa (pode haver outros níveis)</figcaption><ul class="viz-flow"><li class="viz-box"><b>Fundo</b><span>Órgão A</span></li><li class="viz-box"><b>Série</b><span>Relatórios de fiscalização</span></li><li class="viz-box"><b>Item</b><span>Relatório nº 12</span></li></ul></figure>
<details class="t-quiz"><summary>Dois órgãos guardam documentos no mesmo servidor. É um único fundo?</summary><p>Não por isso. Quem define o fundo é a proveniência.</p></details>
<details class="t-quiz"><summary>Parte dos documentos está em papel e parte em sistema. São dois fundos?</summary><p>Não por isso. Suportes diferentes podem integrar o mesmo fundo quando o produtor é o mesmo.</p></details>

<h4>Fundo aberto e fundo fechado</h4>
<p>A diferença está no produtor: ele continua funcionando ou não?</p>
<table class="t"><thead><tr><th>Fundo</th><th>Situação do produtor</th><th>Recebe novos documentos?</th><th>Exemplo fictício</th></tr></thead><tbody>
<tr><td><b>Aberto</b></td><td>Continua em atividade</td><td>Pode receber</td><td>Fundo de uma delegacia em funcionamento</td></tr>
<tr><td><b>Fechado</b></td><td>Encerrou as atividades</td><td>Não recebe acréscimos</td><td>Fundo de uma secretaria extinta</td></tr>
</tbody></table>
<div class="exemplo"><b>Como caiu (CEBRASPE, PF 2009): ERRADO.</b> O item dizia que o tamanho e a complexidade do acervo definem se o fundo é aberto ou fechado. O que define é a atividade do produtor.</div>
<p><b>Macete:</b> produtor aberto, fundo aberto. Produtor fechou, fundo fechou.</p>
<details class="t-quiz"><summary>Um órgão pequeno, com poucas caixas, continua funcionando. O fundo é fechado?</summary><p>Não. É aberto, porque o produtor segue em atividade. O tamanho não importa.</p></details>

<h4>Reversibilidade: poder voltar atrás</h4>
<p>Pelo <b>princípio da reversibilidade</b>, todo procedimento ou tratamento feito em arquivos pode ser revertido, se necessário.</p>
<figure class="arq-study-figure"><img src="/media/visuais/arquivologia/nc-arq-reversibilidade-mapa.webp" alt="Mapa da reversibilidade: conceito, exemplo da reclassificação e diferença para a ordem original" loading="lazy"><figcaption>Reversibilidade e ordem original · Gerado com GPT · <a href="/dashboard/flashcards?area=arquivologia&amp;assunto=arq_conc&amp;peca=nc-arq-reversibilidade-mapa-gpt">Ampliar no Estudo Visual</a></figcaption></figure>
<div class="exemplo"><b>Exemplo.</b> Antes de mudar a classificação, o arquivista registra os códigos antigos. Se a mudança der errado, ele consegue voltar.</div>
<div class="exemplo"><b>Como caiu (CEBRASPE, PF 2018): ERRADO.</b> O item dizia que a reversibilidade mantém os documentos como o produtor os acumulou. Isso é ordem original.</div>
<details class="t-quiz"><summary>Restaurar uma classificação anterior com base no histórico exemplifica qual conceito?</summary><p>Reversibilidade. O histórico permite desfazer a alteração.</p></details>
<p><small>Fonte das definições desta seção: Arquivo Nacional, <a href="https://www.gov.br/conarq/pt-br/centrais-de-conteudo/publicacoes/dicionrio_de_terminologia_arquivistica.pdf">Dicionário Brasileiro de Terminologia Arquivística</a> (2005), verbetes conferidos em 28/12/2026. Exemplos autorais.</small></p>

<h4>Os princípios juntos, em um caso</h4>
<h3>3. Classificação: natureza, espécie, gênero e suporte</h3>
<p>O mesmo documento recebe várias classificações. Cada uma responde a uma pergunta diferente.</p>
<table class="t"><thead><tr><th>Critério</th><th>Pergunta</th><th>Relatório de fiscalização criado em PDF</th></tr></thead><tbody><tr><td>Gênero</td><td>Como se apresenta o conteúdo?</td><td>Textual</td></tr><tr><td>Espécie</td><td>Qual a forma documental?</td><td>Relatório</td></tr><tr><td>Tipo documental</td><td>Qual a especialização da espécie?</td><td>Relatório de fiscalização</td></tr><tr><td>Suporte</td><td>Em que meio há registro?</td><td>Meio eletrônico, mídia de armazenamento</td></tr><tr><td>Formato digital</td><td>Qual a estrutura do arquivo eletrônico?</td><td>PDF</td></tr><tr><td>Natureza do assunto</td><td>Qual o tratamento de acesso aplicável?</td><td>Depende do conteúdo e da norma, não do PDF.</td></tr></tbody></table>
<p>Exemplos de gêneros: textual (ata), iconográfico (fotografia), cartográfico (mapa), sonoro (áudio), filmográfico/audiovisual (vídeo). A terminologia pode agrupar subgêneros; observe o critério do enunciado. Papel e mídia eletrônica são suportes; PDF não é espécie documental nem torna o conteúdo sigiloso.</p>

<h4>Espécie e tipo documental</h4>
<p><b>Espécie</b> é a forma do documento: ofício, requerimento, portaria. <b>Tipo</b> é a espécie ligada à atividade que a gerou.</p>
<figure class="arq-study-figure"><img src="/media/visuais/arquivologia/nc-arq-especie-tipo-mapa.webp" alt="Mapa que separa espécie, como requerimento, de tipo, como requerimento de aposentadoria" loading="lazy"><figcaption>Espécie e tipo · Gerado com GPT · <a href="/dashboard/flashcards?area=arquivologia&amp;assunto=arq_conc&amp;peca=nc-arq-especie-tipo-mapa-gpt">Ampliar no Estudo Visual</a></figcaption></figure>
<table class="t"><thead><tr><th>Espécie</th><th>Atividade</th><th>Tipo documental</th></tr></thead><tbody>
<tr><td>Requerimento</td><td>Aposentadoria</td><td>Requerimento de aposentadoria</td></tr>
<tr><td>Ofício</td><td>Solicitar informações</td><td>Ofício de solicitação de informações</td></tr>
<tr><td>Portaria</td><td>Nomeação</td><td>Portaria de nomeação</td></tr>
<tr><td>Auto</td><td>Apreensão</td><td>Auto de apreensão</td></tr>
<tr><td>Alvará</td><td>Soltura</td><td>Alvará de soltura</td></tr>
</tbody></table>
<p><b>Macete:</b> tipo = espécie + atividade. Se o enunciado só deu a forma, você só tem a espécie.</p>
<div class="exemplo"><b>Como caiu (CEBRASPE, PC-DF 2025): ERRADO.</b> “Requerimento de aposentadoria é uma espécie documental.” A espécie é requerimento. Com a atividade, virou tipo.</div>
<div class="exemplo"><b>Como caiu (CEBRASPE, PF 2009): ERRADO.</b> “Ofícios, memorandos, cartas, telegramas e e-mails são tipologias documentais.” O item só lista formas, sem dizer a atividade de cada uma.</div>
<details class="t-quiz"><summary>Ofício de cobrança é espécie ou tipo?</summary><p>Tipo. Ofício é a espécie, e cobrança é a atividade.</p></details>

<h4>Caracteres externos do documento</h4>
<p>São os dados da apresentação do documento, aquilo que se percebe olhando para ele: <b>gênero, suporte, formato e forma</b>.</p>
<figure class="arq-study-figure"><img src="/media/visuais/arquivologia/nc-arq-caracteres-externos-mapa.webp" alt="Mapa dos caracteres externos: gênero, suporte, formato e forma, com exemplos" loading="lazy"><figcaption>Caracteres externos · Gerado com GPT · <a href="/dashboard/flashcards?area=arquivologia&amp;assunto=arq_conc&amp;peca=nc-arq-caracteres-externos-mapa-gpt">Ampliar no Estudo Visual</a></figcaption></figure>
<p><b>Macete GSFF:</b> gênero (textual, sonoro), suporte (papel, mídia), formato (folha, livro), forma (original, cópia, minuta).</p>
<div class="exemplo"><b>Como caiu (CEBRASPE, PF 2018): ERRADO.</b> O item chamou de caracteres externos o código da série, o destinatário e a tramitação. Esses dados falam da classificação, de quem recebe e do percurso.</div>
<details class="t-quiz"><summary>O destinatário informa o suporte?</summary><p>Não. Destinatário é a quem o documento se dirige. Suporte é o meio de registro.</p></details>
<h4>Natureza do assunto: ostensivo ou sigiloso</h4>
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

<p>Não confunda as sete funções com as fases do ciclo documental. A base legal que vale saber:</p>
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
<p><b>Referências oficiais consultadas em 23/12/2026:</b> <a href="https://sead.ac.gov.br/wp-content/uploads/2026/11/Edital-no-001-PCAC-Edital-de-abertura-05-11-2026.pdf" target="_blank" rel="noopener noreferrer">Edital PC-AC 001/2026, p. 49</a>; <a href="https://www.gov.br/conarq/pt-br/centrais-de-conteudo/publicacoes/dicionrio_de_terminologia_arquivistica.pdf" target="_blank" rel="noopener noreferrer">DIBRATE</a>; <a href="https://www.gov.br/arquivonacional/pt-br/canais_atendimento/imprensa/copy_of_noticias/copy_of_Guiadegestaodedocumentos.pdf" target="_blank" rel="noopener noreferrer">Guia de gestão de documentos</a>; <a href="https://www.planalto.gov.br/ccivil_03/leis/l8159.htm" target="_blank" rel="noopener noreferrer">Lei 8.159/1991</a>; <a href="https://www.planalto.gov.br/ccivil_03/decreto/2002/d4073.htm" target="_blank" rel="noopener noreferrer">Decreto 4.073/2002</a>. Exemplos e testes de recuperação elaborados pelo GPT, sem alegação de incidência ou gabarito oficial IDECAN.</p>
<h4>Características do documento arquivístico no e-ARQ Brasil</h4><p>O programa de gestão arquivística deve preservar relação orgânica, unicidade, confiabilidade, autenticidade e acessibilidade. Cada característica corresponde a exigências próprias. A prova pode trocar os nomes e manter a descrição de outra característica.</p>
<figure class="arq-study-figure"><img src="/media/visuais/arquivologia/gpt-caracteristicas-arquivisticas.webp" alt="Cinco características do documento arquivístico com objetos ilustrativos" loading="lazy"><figcaption>Características do documento arquivístico · Arte gerada com GPT · <a href="/dashboard/flashcards?area=arquivologia&amp;assunto=arq_conc&amp;peca=gpt-caracteristicas-arquivisticas">Abrir no Estudo Visual</a></figcaption></figure><h5>Relação orgânica</h5><p>Vínculo do documento com outros produzidos na mesma atividade.</p><div class="exemplo"><b>Exemplo.</b> Requerimento, parecer e decisão de um processo mantêm suas relações.</div><p><b>Exigência de gestão.</b> Registrar relações e sequência por plano de classificação. <b>Na questão.</b> C descreve relação orgânica.</p><h5>Unicidade</h5><p>Cada documento ocupa lugar próprio no conjunto, mesmo havendo cópias.</p><div class="exemplo"><b>Exemplo.</b> A mesma cópia de um ofício pode integrar dois processos com contextos distintos.</div><p><b>Exigência de gestão.</b> Identificar individualmente cada documento sem perder as relações do conjunto. <b>Na questão.</b> B descreve unicidade.</p><h5>Confiabilidade</h5><p>Capacidade de sustentar os fatos atestados, ligada à produção e à completeza.</p><div class="exemplo"><b>Exemplo.</b> Uma ata produzida no momento do ato por agente autorizado, com elementos necessários.</div><p><b>Exigência de gestão.</b> Controlar a produção por pessoas autorizadas no momento da ação ou logo após, com a completeza exigida. <b>Na questão.</b> A descreve confiabilidade.</p><h5>Autenticidade</h5><p>O documento é aquilo que declara ser e foi mantido sem adulteração indevida.</p><div class="exemplo"><b>Exemplo.</b> Um ofício genuíno preservado sem alterações pode conter informação incorreta.</div><p><b>Exigência de gestão.</b> Proteger identidade e integridade na transmissão e custódia, documentando controles. <b>Na questão.</b> E descreve autenticidade.</p><h5>Acessibilidade</h5><p>Possibilidade de localizar, recuperar, apresentar e interpretar o documento.</p><div class="exemplo"><b>Exemplo.</b> Um processo digital migrado continua recuperável e com suas funcionalidades preservadas.</div><p><b>Exigência de gestão.</b> Garantir transmissão a outros sistemas sem perda de informação e funcionalidade, com controles de acesso aplicáveis. <b>Na questão.</b> D associa corretamente a exigência à acessibilidade.</p><details class="t-quiz"><summary>Um documento genuíno contém um erro de informação. Ele deixa de ser autêntico?</summary><p>Não necessariamente. Autenticidade depende da identidade e integridade. A confiabilidade se relaciona à produção e à capacidade de sustentar os fatos.</p></details>
<p><small>Fonte · e-ARQ Brasil, versão 2, seção 7.1. <a href="https://www.gov.br/conarq/pt-br/legislacao-arquivistica/resolucoes-do-conarq/resolucao-no-50-de-06-de-maio-de-2022">Resolução CONARQ 50/2022</a>. Questão e exemplos analisados para fins didáticos.</small></p>
`;

const base = { area: "arquivologia", topic: "arq_conc", generatedWith: "gpt" } as const;

/** Peças complementares; as cinco peças ilustradas anteriores mantêm seus IDs. */
export const ARQ_FUNDAMENTOS_COMPLEMENTOS: VisualCard[] = [
  { ...base, id:"gpt-caracteristicas-arquivisticas", kind:"resumo", title:"Características do documento arquivístico", order:12, image:"/media/visuais/arquivologia/gpt-caracteristicas-arquivisticas.webp", alt:"Relação orgânica, unicidade, confiabilidade, autenticidade e acessibilidade.", caption:"Arte gerada com GPT. Consulte a teoria para exigências, exemplos e diferenças conforme o e-ARQ Brasil." },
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
