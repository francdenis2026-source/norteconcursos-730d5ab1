/** Aprofundamento e casos resolvidos das aulas de Arquivologia (itens 1 a 6 do edital PC-AC 001/2026).
 * Cada bloco entra no fim da parte indicada, sem trocar o texto que já existe na aula.
 * Conferido em 23/12/2026: Lei 8.159/1991 e Lei 12.527/2011 (Câmara dos Deputados), CPP, art. 158-A,
 * e os conceitos do Dicionário Brasileiro de Terminologia Arquivística. Casos fictícios, de autoria própria.
 */
type Bloco = { parte: string; html: string };
const caso = (html: string) => `<div class="t-case"><b>Na prática:</b> ${html}</div>`;
const teste = (q: string, a: string) => `<details class="t-quiz"><summary>${q}</summary><p>${a}</p></details>`;

export const ARQ_PRATICA: Record<string, Bloco[]> = {
  arq_conc: [
    { parte: "Os princípios juntos", html: caso(`a Delegacia A foi desativada e seus documentos foram levados para o prédio da Delegacia B. Veja o que cada princípio manda fazer.
<ul><li><b>Proveniência:</b> os documentos da A continuam sendo o fundo da A. O novo endereço não muda quem os produziu.</li><li><b>Ordem original:</b> se a A guardava os inquéritos por número, essa ordem é mantida.</li><li><b>Organicidade:</b> portaria, depoimentos e relatório do mesmo inquérito ficam juntos, porque só se explicam em conjunto.</li><li><b>Unicidade:</b> o ofício enviado pela A e a via recebida pela B são iguais no texto, mas cada um tem lugar próprio no seu fundo.</li></ul>`)
      + teste("Um servidor quer juntar todos os documentos sobre furto das delegacias A e B em uma única pasta de assunto. Qual princípio ele fere?", "O da proveniência. Reunir pelo tema, sem olhar a origem, é a lógica da pertinência. Para achar tudo sobre furto, usa-se um índice, sem misturar os fundos.") },
    { parte: "Natureza do assunto", html: `<p><b>Natureza do assunto:</b> é a classificação que olha para o acesso, e tem só duas respostas.</p>
<table class="t"><thead><tr><th>Natureza</th><th>O que significa</th><th>Exemplo</th></tr></thead><tbody><tr><td><b>Ostensivo</b> (ou ordinário)</td><td>Não tem restrição de acesso. Sua divulgação não prejudica a instituição nem terceiros.</td><td>Edital de concurso, portaria publicada</td></tr><tr><td><b>Sigiloso</b></td><td>O conteúdo exige acesso restrito e medidas especiais de guarda.</td><td>Relatório de investigação em andamento</td></tr></tbody></table>
<p>“Ostensivo” não quer dizer importante nem armado: em Arquivologia, quer dizer <b>aberto</b>. Reservado, secreto e ultrassecreto são graus dentro do sigilo e estão na aula <b>Gestão da informação arquivística</b>.</p>`
      + `<table class="t"><caption>Quatro documentos da rotina policial, critério por critério</caption><thead><tr><th>Documento</th><th>Gênero</th><th>Espécie</th><th>Suporte</th></tr></thead><tbody><tr><td>Ata de reunião impressa</td><td>Textual</td><td>Ata</td><td>Papel</td></tr><tr><td>Fotografia revelada do local</td><td>Iconográfico</td><td>Fotografia</td><td>Papel fotográfico</td></tr><tr><td>Planta impressa do imóvel</td><td>Cartográfico</td><td>Planta</td><td>Papel</td></tr><tr><td>Vídeo de depoimento em DVD</td><td>Audiovisual</td><td>Gravação</td><td>Disco óptico</td></tr></tbody></table>
<p>A natureza não entra na tabela de propósito: ela depende do conteúdo de cada documento, e não da aparência.</p>`
      + teste("“Todo documento em papel timbrado da polícia é sigiloso.” Certo ou errado?", "Errado. A natureza depende do conteúdo e da regra de acesso. Uma portaria publicada, por exemplo, é ostensiva.") },
    { parte: "As sete funções", html: `<table class="t"><caption>Lei 8.159/1991: os artigos que viram questão</caption><thead><tr><th>Artigo</th><th>Regra</th><th>Troca comum na prova</th></tr></thead><tbody><tr><td>7º</td><td>São públicos os documentos produzidos e recebidos por órgãos federais, estaduais, do Distrito Federal e municipais, no exercício de suas atividades. Também os de <b>entidades privadas encarregadas de serviços públicos</b> (§ 1º).</td><td>Dizer que empresa privada nunca produz arquivo público</td></tr><tr><td>10</td><td>Documentos de valor permanente são <b>inalienáveis e imprescritíveis</b>.</td><td>Trocar por “alienáveis com autorização”</td></tr><tr><td>11</td><td>Arquivo privado: documentos de pessoas físicas ou jurídicas, em decorrência de suas atividades.</td><td>Limitar a empresas</td></tr><tr><td>13</td><td>Arquivo privado <b>de interesse público e social</b> não pode ser vendido com dispersão nem ir para o exterior.</td><td>Dizer que não pode ser vendido em nenhum caso</td></tr><tr><td>18</td><td>O Arquivo Nacional cuida dos documentos do <b>Poder Executivo Federal</b>.</td><td>Estender a todos os poderes e estados</td></tr><tr><td>25</td><td>Destruir ou desfigurar documento permanente gera responsabilidade <b>penal, civil e administrativa</b>.</td><td>Citar só a administrativa</td></tr></tbody></table>`
      + caso("uma empresa contratada para administrar um serviço público encerra o contrato e quer levar os registros do serviço. Os documentos produzidos nessa atividade são públicos (art. 7º, § 1º). Os papéis internos da empresa, como a compra do próprio mobiliário, continuam privados.") },
  ],
  arq_ciclo: [
    { parte: "2. Valor", html: caso("um processo de compra de viaturas serve primeiro para conferir o contrato e prestar contas: é o <b>valor primário</b>. Anos depois, se a avaliação reconhecer que ele ajuda a contar como a polícia se equipou, passa a ter <b>valor secundário</b>. O papel é o mesmo; muda o motivo de guardar.") },
    { parte: "3. Avaliação", html: caso(`o servidor abre uma tabela fictícia e lê: “Controle de uso de viatura | conta do fim do ano | corrente 1 ano | intermediário 4 anos | eliminação”.
<ol><li>O evento inicial é o <b>fim do ano</b>, e não o dia em que cada folha foi preenchida.</li><li>Folhas de 2026: a contagem começa no fim de 2026.</li><li>Corrente até o fim de 2027; intermediário até o fim de 2031.</li><li>Cumpridos os 5 anos, confere impedimentos e segue o procedimento de eliminação. O prazo vencido não autoriza jogar fora.</li></ol>`) },
    { parte: "4. Transferência", html: `<table class="t"><caption>Que operação é esta?</caption><thead><tr><th>Situação fictícia</th><th>Operação</th><th>Pista</th></tr></thead><tbody><tr><td>Processos encerrados vão do cartório para o depósito, à espera do prazo</td><td><b>Transferência</b></td><td>Sai do corrente, vai para o intermediário</td></tr><tr><td>Livros antigos avaliados como permanentes vão para o arquivo público</td><td><b>Recolhimento</b></td><td>Entra na guarda definitiva</td></tr><tr><td>Formulários sem valor são destruídos após autorização e registro</td><td><b>Eliminação</b></td><td>Fim regular, com autorização</td></tr></tbody></table>
<p><b>Para lembrar:</b> <b>T</b>ransferência é <b>t</b>emporária; <b>R</b>ecolhimento é para o <b>r</b>esto da vida.</p>` },
  ],
  arq_gest: [
    { parte: "3.2 Protocolo", html: caso(`chega à delegacia um ofício do Ministério Público pedindo informações. O protocolo, passo a passo:
<ol><li><b>Recebe</b> e confere se os anexos citados vieram.</li><li><b>Registra</b>: número, data, origem e assunto.</li><li><b>Classifica</b> conforme o plano da instituição.</li><li><b>Distribui</b> ao setor que vai responder.</li><li><b>Acompanha</b> a tramitação até a resposta ser <b>expedida</b>.</li></ol>
Se alguém perguntar onde está o ofício, a resposta vem do controle de tramitação, sem procurar mesa por mesa.`)
      + teste("O setor de protocolo também decide por quanto tempo o ofício será guardado?", "Não. O prazo de guarda vem da tabela de temporalidade, resultado da avaliação. O protocolo registra, distribui e controla o andamento.") },
    { parte: "Plano de classificação", html: `<table class="t"><caption>Plano de classificação fictício: do geral ao específico</caption><thead><tr><th>Nível</th><th>Código</th><th>Nome</th></tr></thead><tbody><tr><td>Classe (função)</td><td>100</td><td>Investigação criminal</td></tr><tr><td>Subclasse (atividade)</td><td>110</td><td>Apuração de crimes</td></tr><tr><td>Grupo</td><td>111</td><td>Inquéritos policiais</td></tr></tbody></table>
<p>O código 111 já conta de que função veio o documento. Dentro do 111, os inquéritos são <b>ordenados</b> por número e ano: primeiro classificar, depois ordenar.</p>` },
    { parte: "3.5 Avaliação", html: caso("faltou espaço no depósito e a chefia mandou descartar as caixas mais antigas. Está errado por três motivos: idade não é critério de eliminação; ninguém consultou a tabela; e a eliminação de documento público exige <b>autorização da instituição arquivística pública</b> competente (Lei 8.159/1991, art. 9º).") },
  ],
  arq_pres: [
    { parte: "2. Acondicionamento", html: caso(`o arquivo recebe 40 inquéritos antigos, dobrados e presos com clipes enferrujados.
<ol><li>Separa os que têm sinais de mofo ou insetos e chama a equipe técnica, para não contaminar os demais.</li><li>Nos que estão firmes, uma pessoa orientada retira os clipes, que oxidam e mancham o papel. Nos frágeis, espera avaliação.</li><li>Coloca cada inquérito em pasta adequada e a pasta em caixa sem excesso: é o <b>acondicionamento</b>.</li><li>Põe as caixas em estante, longe do chão e de parede úmida: é o <b>armazenamento</b>.</li></ol>`) },
    { parte: "5. Reprodução", html: caso("um livro de registros de 1950 é consultado toda semana e as folhas estão rasgando. Digitalizar e oferecer a cópia para consulta <b>reduz o manuseio</b>. O livro continua guardado e, se houver dano, a restauração é decidida por especialista. A cópia protege o original, mas não o substitui.")
      + teste("Digitalizar um documento rasgado é uma forma de restauração?", "Não. A digitalização reproduz a imagem. Restaurar é intervir no próprio documento danificado.") },
  ],
  arq_dig: [
    { parte: "5.2 Digitalização", html: caso(`a delegacia vai digitalizar inquéritos antigos.
<ol><li>Antes, consulta a tabela: o que já pode ser eliminado não precisa ser digitalizado.</li><li>Digitaliza no padrão do decreto e preenche os metadados.</li><li>Assina com certificado ICP-Brasil e confere a qualidade das imagens.</li><li>Só então avalia o destino do papel. Os de <b>valor histórico</b> ficam guardados, mesmo com cópia perfeita.</li></ol>`) },
    { parte: "5.6 Controle", html: caso("o relatório tem três arquivos: “relatorio”, “relatorio_final” e “relatorio_final2”. Ninguém sabe qual foi enviado ao juiz. Com controle de versões, cada estado recebe número, data e autor (1.0 minuta, 1.1 revisão, 2.0 assinado), e a trilha mostra quem mudou o quê.")
      + `<p><b>Guarda de longo prazo:</b> o <b>SIGAD</b> gerencia o documento enquanto ele é produzido e usado. O <b>repositório arquivístico digital confiável (RDC-Arq)</b> preserva e dá acesso ao documento ao longo do tempo, mantendo-o autêntico, íntegro e legível.</p>
<table class="t"><caption>“Cadeia de custódia” tem dois sentidos</caption><thead><tr><th>Em Arquivologia</th><th>No processo penal (CPP, art. 158-A)</th></tr></thead><tbody><tr><td>Sequência ininterrupta de responsáveis pela guarda do documento. Sustenta a <b>autenticidade</b>.</td><td>Procedimentos que documentam a história do <b>vestígio</b>, do reconhecimento ao descarte.</td></tr></tbody></table>
<p>O enunciado diz qual é: se fala de documento e guarda, é o primeiro; se fala de vestígio e local de crime, é o segundo.</p>` },
  ],
  arq_info: [
    { parte: "6.1 Organização", html: caso("um inquérito começou em papel e continuou no sistema. O volume em papel está na estante 4, caixa 12; o restante, no sistema. As duas partes recebem a <b>mesma classificação</b>, e o registro digital informa onde está o papel. Quem consulta uma parte fica sabendo da outra.") },
    { parte: "6.2 Recuperação", html: caso("a busca por “moto” trouxe 3 relatórios, mas havia 9. Os outros usavam “motocicleta” e “veículo de duas rodas”. Com vocabulário controlado, todos seriam indexados com o mesmo termo, e a busca traria os 9.") },
    { parte: "6.5 Compartilhamento", html: `<table class="t"><thead><tr><th>Transparência</th><th>Quem começa</th><th>Exemplo</th></tr></thead><tbody><tr><td><b>Ativa</b></td><td>O órgão divulga sem ninguém pedir (LAI, art. 8º)</td><td>Contratos e despesas no portal</td></tr><tr><td><b>Passiva</b></td><td>O cidadão pede e o órgão responde (LAI, arts. 10 e 11)</td><td>Pedido pelo serviço de informação</td></tr></tbody></table>`
      + teste("O órgão publica suas estatísticas no site todo mês, por conta própria. É transparência ativa ou passiva?", "Ativa: a divulgação independe de pedido.") },
  ],
  arq_desc: [
    { parte: "1. Arranjo", html: caso("os documentos permanentes de uma delegacia extinta chegaram em caixas misturadas. Separar por setor e por série e pôr em ordem é <b>arranjo</b>. Escrever que a série “Inquéritos policiais” vai de 1950 a 1975 e ocupa 60 caixas é <b>descrição</b>.") },
    { parte: "4. Descrição", html: caso(`um mesmo laudo visto nos níveis da norma (exemplo fictício):
<ul><li><b>Fundo (1):</b> Polícia Civil</li><li><b>Seção (2):</b> Delegacia de Feijó</li><li><b>Série (3):</b> Inquéritos policiais</li><li><b>Dossiê ou processo (4):</b> Inquérito nº 12</li><li><b>Item (5):</b> Laudo pericial da folha 30</li></ul>
Se o fundo já informa que o produtor é a Polícia Civil, o item não precisa repetir.`) },
  ],
};

/** Põe cada bloco no fim da parte dele, antes do próximo título. */
export function comPratica(topicId: string, teoria: string): string {
  return (ARQ_PRATICA[topicId] ?? []).reduce((html, { parte, html: bloco }) => {
    const inicio = Math.max(html.indexOf(`<h3>${parte}`), html.indexOf(`<h4>${parte}`));
    if (inicio < 0) return html;
    // Para no próximo título, principal ou interno, para o bloco não cair em outro assunto.
    const passo = html.slice(inicio + 4).search(/<h[34]>/);
    const fim = passo < 0 ? html.length : inicio + 4 + passo;
    return html.slice(0, fim) + bloco + html.slice(fim);
  }, teoria);
}
