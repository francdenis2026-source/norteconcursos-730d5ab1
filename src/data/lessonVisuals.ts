import { addInfos } from "./lessonInfos.ts";
/** Exemplos visuais curtos, colocados logo abaixo da explicação que ilustram. Só repetem o que a teoria já ensina. */
const box = (title: string, text: string, icon = "") => `<li class="viz-box">${icon ? `<span class="viz-icon" aria-hidden="true">${icon}</span>` : ""}<b>${title}</b><span>${text}</span></li>`;
const figure = (caption: string, kind: "flow" | "cards", items: string[]) =>
  `<figure class="viz"><figcaption>Exemplo visual: ${caption}</figcaption><ul class="viz-${kind}">${items.join("")}</ul></figure>`;

/** Dois conjuntos com 10 e 8 elementos e 3 em comum. */
const venn = `<figure class="viz"><figcaption>Exemplo visual: A tem 10, B tem 8 e 3 estão nos dois</figcaption><svg class="viz-venn" viewBox="0 0 300 160" role="img" aria-label="Só A: 7. Nos dois: 3. Só B: 5. Total: 15."><circle cx="115" cy="80" r="68"/><circle cx="185" cy="80" r="68"/><text x="80" y="86">7</text><text x="150" y="86">3</text><text x="220" y="86">5</text><text x="30" y="20">A</text><text x="270" y="20">B</text></svg><p>União: 10 + 8 − 3 = <strong>15</strong></p></figure>`;

/** Explicação extra de Arquivologia: vira partes próprias no roteiro da aula. */
const tabela = (head: string[], rows: string[][]) => `<table class="t"><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i ? c : `<b>${c}</b>`}</td>`).join("")}</tr>`).join("")}</table>`;
const caso = (pergunta: string, resposta: string) => `<details class="t-quiz"><summary>${pergunta}</summary><p>${resposta}</p></details>`;

const produtorFundoSerie = `<h4>Entenda sem complicação: produtor, fundo e série</h4>
<p>Pense em um armário da delegacia. <b>Produtor</b> é <b>quem</b> gera e recebe os papéis ao trabalhar. <b>Fundo</b> é <b>tudo</b> o que esse produtor acumulou. <b>Série</b> é cada <b>pilha do mesmo tipo</b> dentro desse tudo.</p>
${figure("do produtor ao documento", "flow", [box("Produtor", "a Polícia Civil, que faz o trabalho", "👮"), box("Fundo", "todos os documentos dela", "🗄️"), box("Série", "só os boletins de ocorrência", "📚"), box("Documento", "o boletim nº 125", "📄")])}
${tabela(["Palavra", "Pergunta que responde", "Na polícia", "Na escola", "Na sua casa"], [
  ["Produtor", "Quem fez ou recebeu?", "A Polícia Civil", "A escola", "Sua família"],
  ["Fundo", "Qual é o conjunto inteiro dele?", "Todo o arquivo da Polícia Civil", "Todo o arquivo da escola", "Todos os documentos da família"],
  ["Série", "Qual grupo do mesmo tipo?", "Boletins de ocorrência; inquéritos; ofícios", "Diários de classe; históricos", "Contas de luz; recibos de aluguel"],
])}
<p><b>Macete:</b> fundo é o <b>armário inteiro</b>; série é a <b>gaveta</b>; documento é a <b>folha</b>.</p>
${caso("Os boletins de ocorrência da Polícia Civil formam um fundo ou uma série?", "Uma <b>série</b>: são documentos do mesmo tipo dentro do fundo da Polícia Civil.")}
${caso("Dois órgãos tratam do mesmo assunto. Junta-se tudo em um fundo só?", "Não. São dois produtores, portanto dois fundos (proveniência).")}`;

const principiosNaPratica = `<h4>Princípios na prática: mais exemplos</h4>
${tabela(["Princípio", "Em palavras simples", "Certo", "Errado"], [
  ["Proveniência", "Cada produtor, o seu fundo", "Guardar separado o que é da Polícia Civil e o que é do Detran", "Juntar tudo sobre um acidente numa pasta única, misturando os dois órgãos"],
  ["Ordem original", "Respeitar a arrumação feita por quem produziu", "Manter o processo na sequência em que foi montado", "Soltar as folhas e reorganizar por assunto"],
  ["Organicidade", "Os documentos conversam entre si", "Manter ligados a portaria, os depoimentos e o relatório", "Guardar o relatório sem ligação com o que o originou"],
  ["Unicidade", "Cada documento tem seu papel no contexto", "Tratar a via do processo como parte dele, mesmo havendo cópia", "Descartar só porque existe cópia em outro setor, sem avaliação"],
  ["Indivisibilidade", "O fundo fica inteiro", "Recolher o fundo completo do órgão", "Distribuir partes do fundo entre pessoas ou coleções"],
  ["Cumulatividade", "O arquivo cresce com o trabalho", "Documentos entram à medida que as atividades acontecem", "Escolher peças “interessantes” para formar uma coleção"],
])}
<p class="t-hint">Qual é o princípio? Responda mentalmente e toque para conferir.</p>
${caso("O servidor juntou no mesmo conjunto documentos da Polícia Civil e da Polícia Militar.", "Feriu a <b>proveniência</b>.")}
${caso("Alguém desmontou um inquérito e separou as folhas por cor de papel.", "Feriu a <b>ordem original</b>.")}
${caso("Parte do fundo de um órgão extinto foi entregue a colecionadores.", "Feriu a <b>indivisibilidade</b> (integridade).")}
${caso("Um relatório só faz sentido quando lido junto da portaria e dos depoimentos.", "É a <b>organicidade</b>.")}`;

/** Chave: id do assunto → número do título da teoria ("1." em "1. Conceitos"). */
export const lessonVisuals: Record<string, Record<number, string>> = {
  acre_hist: {
    1: figure("a linha do tempo", "flow", [box("Séc. XIX", "borracha e migração", "🌳"), box("1899", "Estado Independente (Gálvez)", "🏴"), box("1902–1903", "Plácido de Castro", "⚔️"), box("1903", "Tratado de Petrópolis", "📜")]),
  },
  acre_geo: {
    1: figure("quem faz limite", "cards", [box("Norte", "Amazonas", "⬆️"), box("Leste", "Rondônia", "➡️"), box("Sul e sudeste", "Bolívia", "⬇️"), box("Sul e oeste", "Peru", "⬅️")]),
  },
  acre_soc: {
    2: figure("modos de vida", "cards", [box("Seringueiro", "látex", "🌳"), box("Extrativista", "castanha e açaí", "🌰"), box("Ribeirinho", "vida ligada aos rios", "🛶")]),
  },
  acre_eco: {
    2: figure("ligações do Acre", "cards", [box("BR-317", "rumo ao Peru e ao Pacífico", "🛣️"), box("ZPE", "em Senador Guiomard", "🏭"), box("Fronteira", "comércio com Peru e Bolívia", "🤝")]),
  },
  adm_funcoes: {
    1: figure("o ciclo PODC", "flow", [box("Planejar", "definir o objetivo"), box("Organizar", "dividir o trabalho"), box("Dirigir", "liderar a equipe"), box("Controlar", "comparar e corrigir")]),
  },
  adm_plan: {
    1: figure("três níveis", "flow", [box("Estratégico", "toda a organização, longo prazo"), box("Tático", "por área, médio prazo"), box("Operacional", "tarefas, curto prazo")]),
  },
  adm_org: {
    1: figure("amplitude de controle", "cards", [box("Ampla", "muitos subordinados, estrutura achatada", "↔️"), box("Estreita", "poucos subordinados, estrutura alta", "↕️")]),
  },
  adm_dir: {
    2: figure("pirâmide de Maslow, da base ao topo", "flow", [box("Fisiológicas", "base"), box("Segurança", "2º"), box("Sociais", "3º"), box("Estima", "4º"), box("Autorrealização", "topo")]),
  },
  adm_ctrl: {
    1: figure("etapas do controle", "flow", [box("Padrão", "definir a meta"), box("Medir", "o desempenho"), box("Comparar", "meta x realizado"), box("Corrigir", "o desvio")]),
  },
  adm_qual: {
    1: figure("ciclo PDCA", "flow", [box("P", "planejar"), box("D", "executar"), box("C", "verificar"), box("A", "agir e corrigir")]),
  },
  const_dir: {
    1: figure("qual remédio usar", "cards", [box("Prenderam ilegalmente", "habeas corpus", "🚶"), box("Dado pessoal em banco público", "habeas data", "🗂️"), box("Direito líquido e certo", "mandado de segurança", "⚖️"), box("Falta norma regulamentadora", "mandado de injunção", "📄")]),
  },
  const_adm: {
    2: figure("LIMPE", "cards", [box("L", "Legalidade"), box("I", "Impessoalidade"), box("M", "Moralidade"), box("P", "Publicidade"), box("E", "Eficiência")]),
  },
  const_pf: {
    2: figure("fundamentos (art. 1º): SO-CI-DI-VA-PLU", "cards", [box("SO", "Soberania"), box("CI", "Cidadania"), box("DI", "Dignidade"), box("VA", "Valores do trabalho e livre iniciativa"), box("PLU", "Pluralismo político")]),
  },
  const_dp: {
    2: figure("militar que quer se candidatar", "cards", [box("Menos de 10 anos", "afasta-se da atividade", "1️⃣"), box("Mais de 10 anos", "é agregado; se eleito, vai para a inatividade", "2️⃣")]),
  },
  const_os: {
    2: figure("seguridade social", "cards", [box("Saúde", "de todos", "🏥"), box("Previdência", "quem contribui", "🧓"), box("Assistência", "quem precisa", "🤝")]),
  },
  dadm_pod: {
    2: figure("ciclo do poder de polícia", "flow", [box("Ordem", "a lei limita o barulho"), box("Consentimento", "alvará do bar"), box("Fiscalização", "fiscal mede o som"), box("Sanção", "multa, se descumprir")]),
  },
  dadm_atos: {
    2: figure("requisitos: CO-FI-FOR-MO-OB", "cards", [box("CO", "Competência"), box("FI", "Finalidade"), box("FOR", "Forma"), box("MO", "Motivo"), box("OB", "Objeto")]),
  },
  dadm_imp: {
    2: figure("improbidade exige dolo", "cards", [box("Art. 9", "ganhou vantagem indevida", "💰"), box("Art. 10", "causou perda ao erário", "📉"), box("Art. 11", "violou princípios", "⚖️")]),
  },
  dadm_resp: {
    2: figure("quem paga a quem", "flow", [box("Dano", "agente causa prejuízo"), box("Estado indeniza", "sem a vítima provar culpa"), box("Regresso", "cobra o agente se houve dolo ou culpa")]),
  },
  dadm_org: {
    2: figure("direta e indireta", "cards", [box("Direta", "União, Estados, DF e Municípios", "🏛️"), box("Indireta: A-F-E-S", "autarquias, fundações, empresas públicas e economia mista", "🏢")]),
  },
  dadm_ag: {
    2: figure("quatro grupos", "cards", [box("Políticos", "governador", "🗳️"), box("Servidores", "concursado", "🪪"), box("Colaboradores", "jurado, mesário", "🤝"), box("Militares", "policial militar", "🎖️")]),
  },
  penal_crime: {
    1: figure("as três perguntas do crime", "flow", [box("Fato típico?", "a lei descreve a conduta"), box("Ilícito?", "sem justificativa, como legítima defesa"), box("Culpável?", "dá para reprovar o autor")]),
  },
  penal_esp: {
    1: figure("homicídio", "cards", [box("Simples", "matar alguém", "⚖️"), box("Privilegiado", "violenta emoção: pena menor", "⬇️"), box("Qualificado", "motivo fútil, emboscada: pena maior", "⬆️")]),
  },
  penal_func: {
    2: figure("olhe o verbo", "cards", [box("Peculato", "apropriar-se ou desviar", "💼"), box("Concussão", "exigir vantagem", "✋"), box("Corrupção passiva", "solicitar, receber ou aceitar promessa", "🤲")]),
  },
  penal_leis: {
    1: figure("só há abuso com finalidade específica", "cards", [box("Há abuso", "agir para prejudicar, beneficiar-se ou por capricho", "⚠️"), box("Não há", "mera divergência na interpretação da lei", "✅")]),
  },
  penal_ip: {
    2: figure("prazo comum do inquérito", "cards", [box("Indiciado preso", "10 dias", "🔒"), box("Indiciado solto", "30 dias, prorrogável", "🚶")]),
  },
  penal_prova: {
    1: figure("as 10 etapas (art. 158-B)", "flow", [box("1", "reconhecimento"), box("2", "isolamento"), box("3", "fixação"), box("4", "coleta"), box("5", "acondicionamento"), box("6", "transporte"), box("7", "recebimento"), box("8", "processamento"), box("9", "armazenamento"), box("10", "descarte")]),
  },
  penal_pris: {
    2: figure("não confunda", "cards", [box("Preventiva", "em qualquer fase, sem prazo fixado", "⏳"), box("Temporária", "só no inquérito: 5 + 5 dias; hediondos 30 + 30", "⏱️")]),
  },
  leginst_lc: {
    1: figure("qual norma vem antes", "flow", [box("CF, art. 144", "função da polícia civil"), box("Constituição do Acre", "no Estado"), box("LC 129/2004", "lei da Polícia Civil"), box("LC 39/1993", "servidores, no que faltar")]),
  },
  leginst_pccr: {
    1: figure("progressão x promoção", "cards", [box("Progressão", "muda a referência na mesma classe", "➡️"), box("Promoção", "muda de classe", "⬆️")]),
  },
  const_seg: {
    1: `<div class="exemplo"><b>O que vale nesta prova:</b> o texto desta aula. O edital é de 05/11/2026 e, no item 11.5.5, não cobra mudanças posteriores. A Emenda Constitucional 142, de 03/12/2026, tirou a Polícia Ferroviária Federal do art. 144 e incluiu as polícias municipais: isso só vale para concursos com edital depois dessa data.</div>`,
  },
  cont_dem: {
    1: figure("Ativo = Passivo + Patrimônio Líquido", "flow", [box("Ativo", "R$ 100 mil: o que tem", "💼"), box("Passivo", "R$ 60 mil: o que deve", "🧾"), box("PL", "R$ 40 mil: o que sobra", "🪙")]),
  },
  cont_conc: {
    2: figure("compare bens com dívidas", "cards", [box("PL positivo", "ativo 100, passivo 60", "🟢"), box("PL zero", "ativo 100, passivo 100", "🟡"), box("Passivo a descoberto", "ativo 100, passivo 130", "🔴")]),
  },
  cont_escrit: {
    1: figure("compra de mercadoria à vista por R$ 500", "cards", [box("Débito: Estoques", "+ 500, o ativo aumenta", "📦"), box("Crédito: Caixa", "− 500, o ativo diminui", "💵")]),
  },
  cont_contas: {
    1: figure("o que fica e o que zera no fim do exercício", "cards", [box("Patrimoniais", "caixa, empréstimos, capital: permanecem", "🏛️"), box("Resultado", "vendas, salários: são encerradas", "🔁")]),
  },
  ti_cripto: {
    1: figure("quantas chaves", "cards", [box("Simétrica", "a mesma chave fecha e abre", "🔑"), box("Assimétrica", "a pública cifra, a privada decifra", "🔐")]),
    2: figure("hash confere integridade", "flow", [box("Arquivo", "original", "📄"), box("Hash", "resumo de tamanho fixo", "#️⃣"), box("Mudou 1 bit?", "o resumo muda", "⚠️")]),
  },
  ti_seg: {
    1: figure("os três pilares", "cards", [box("Confidencialidade", "só quem pode vê", "🔒"), box("Integridade", "sem alteração indevida", "✅"), box("Disponibilidade", "acessível quando preciso", "🟢")]),
    2: figure("fatores de autenticação", "cards", [box("Sabe", "senha", "🧠"), box("Tem", "token, celular", "📱"), box("É", "biometria", "👆")]),
  },
  ti_meta: {
    1: figure("dados escondidos numa foto", "cards", [box("Quando", "data e hora", "🕒"), box("Com o quê", "modelo da câmera", "📷"), box("Onde", "coordenadas GPS, se ativadas", "📍")]),
  },
  ti_bd: {
    2: figure("lendo uma consulta", "flow", [box("SELECT nome", "o que mostrar"), box("FROM suspeitos", "de qual tabela"), box("WHERE cidade = 'Rio Branco'", "qual filtro")]),
  },
  ti_conc: {
    1: figure("do dado ao conhecimento", "flow", [box("Dado", "68"), box("Informação", "DDD 68 é do Acre"), box("Conhecimento", "usar isso para decidir")]),
    2: figure("ciclo de processamento", "flow", [box("Entrada", "digitar", "⌨️"), box("Processamento", "calcular", "⚙️"), box("Saída", "mostrar", "🖥️")]),
  },
  ana_met: {
    1: figure("não confunda", "flow", [box("Fato", "a porta está arrombada", "📌"), box("Inferência", "alguém forçou a entrada", "💭"), box("Hipótese", "foi furto; falta testar", "❓")]),
  },
  ana_vinc: {
    1: figure("vínculo direto e indireto (A, B, C)", "flow", [box("A", "liga para B", "👤"), box("B", "intermediário", "👤"), box("C", "ligado a A por meio de B", "👤")]),
  },
  ana_tempo: {
    2: figure("converta o fuso antes de comparar", "flow", [box("UTC 18h", "registro do sistema", "🖥️"), box("Brasília 15h", "UTC−3"), box("Acre 13h", "UTC−5", "📍")]),
  },
  ana_cruz: {
    1: figure("comparando duas listas pela placa", "cards", [box("Nas duas", "interseção", "🔗"), box("Só na lista 1", "diferença", "1️⃣"), box("Só na lista 2", "diferença", "2️⃣")]),
  },
  ana_geo: {
    2: figure("escala 1:100.000", "flow", [box("No mapa", "3 cm", "🗺️"), box("Multiplique", "3 × 100.000 cm"), box("No terreno", "3 km", "📏")]),
  },
  ana_conc: {
    2: figure("origem da informação", "cards", [box("Primária", "testemunha presencial", "👁️"), box("Secundária", "notícia que conta o fato", "📰")]),
  },
  port_conc: {
    1: figure("o verbo acompanha o sujeito", "cards", [box("Um agente", "O agente chegou."), box("Vários agentes", "Os agentes chegaram."), box("Coletivo no singular", "A equipe chegou.")]),
    2: figure("“meio” muda ou não muda", "cards", [box("= um pouco", "Ela está meio cansada."), box("= metade", "Esperou meia hora.")]),
  },
  port_reg: {
    1: figure("o sentido muda a regência", "cards", [box("Assistir = ver", "assisti <strong>ao</strong> depoimento", "👀"), box("Assistir = ajudar", "assistiu <strong>o</strong> ferido", "🩺")]),
    2: figure("teste da troca por masculino", "flow", [box("ao delegado", "apareceu “ao” no masculino"), box("à delegada", "no feminino há crase")]),
    3: figure("sem crase", "cards", [box("Antes de masculino", "a pé"), box("Antes de verbo", "começou a falar"), box("Palavras repetidas", "frente a frente")]),
  },
  port_pont: {
    1: figure("onde a vírgula entra", "cards", [box("Enumeração", "celulares, armas e documentos"), box("Vocativo", "Agentes, atenção."), box("Aposto", "João, delegado da região, falou.")]),
    2: figure("não separe o que anda junto", "cards", [box("Errado", "Os agentes, chegaram.", "❌"), box("Certo", "Os agentes chegaram.", "✅")]),
  },
  port_interp: {
    1: figure("do texto à conclusão", "flow", [box("Está escrito", "“Choveu a noite toda.”"), box("Inferência", "a rua deve estar molhada")]),
  },
  port_sem: {
    1: figure("literal ou figurado", "cards", [box("Denotação", "coração: o órgão", "🫀"), box("Conotação", "coração de pedra: insensível", "🪨")]),
  },
  port_red: {
    2: figure("o verbo fica na 3ª pessoa", "cards", [box("Certo", "Vossa Excelência decidirá.", "✅"), box("Errado", "Vossa Excelência decidireis.", "❌")]),
  },
  port_sint: {
    1: figure("desmonte a frase", "flow", [box("Sujeito", "O agente"), box("Verbo", "entregou"), box("Objeto direto", "o relatório"), box("Objeto indireto", "ao juiz")]),
  },
  port_coesao: {
    1: figure("para onde a palavra aponta", "cards", [box("Anáfora ←", "Maria estudou. <strong>Ela</strong> passou."), box("Catáfora →", "Só quero <strong>isto</strong>: passar.")]),
  },
  port_coloc: {
    1: figure("três posições do pronome", "cards", [box("Próclise (antes)", "Não <strong>se</strong> conformou."), box("Ênclise (depois)", "Conformou-<strong>se</strong>."), box("Mesóclise (meio)", "Dir-<strong>lhe</strong>-ei.")]),
  },
  port_figuras: {
    1: figure("com ou sem o “como”", "cards", [box("Comparação", "Ele é como um leão.", "🦁"), box("Metáfora", "Ele é um leão.", "🦁")]),
  },
  port_tempos: {
    1: figure("o mesmo verbo nos três modos", "cards", [box("Indicativo", "Ele estuda.", "📌"), box("Subjuntivo", "Espero que ele estude.", "💭"), box("Imperativo", "Estude!", "📣")]),
    2: figure("linha do tempo do passado", "flow", [box("Mais-que-perfeito", "ele já saíra"), box("Perfeito", "quando cheguei"), box("Agora", "conto o fato")]),
  },
  rl_prop: {
    1: figure("quando é verdadeira (V) ou falsa (F)", "cards", [box("P e Q", "V só com as duas V"), box("P ou Q", "F só com as duas F"), box("Não P", "troca V por F")]),
    2: figure("negar uma frase com “e”", "flow", [box("Frase", "Estudo e trabalho."), box("Negação", "Não estudo <strong>ou</strong> não trabalho.")]),
  },
  rl_cond: {
    1: figure("três frases equivalentes", "cards", [box("Se P, então Q", "Se chove, a rua molha."), box("Contrapositiva", "Se a rua não molha, não chove."), box("Forma com “ou”", "Não chove ou a rua molha.")]),
    2: figure("negar o “se... então”", "flow", [box("Frase", "Se chove, a rua molha."), box("Negação", "Chove <strong>e</strong> a rua não molha.")]),
  },
  rl_conj: {
    1: venn,
  },
  rl_comb: {
    1: figure("3 camisas e 2 calças", "flow", [box("Camisa", "3 opções", "👕"), box("Calça", "2 opções", "👖"), box("Combinações", "3 × 2 = 6")]),
    3: figure("um dado comum", "flow", [box("Favoráveis", "tirar par: 2, 4, 6"), box("Possíveis", "6 faces", "🎲"), box("Probabilidade", "3 ÷ 6 = 50%")]),
  },
  rl_seq: {
    1: figure("PA de razão 3", "flow", [box("2", "início"), box("5", "+3"), box("8", "+3"), box("11", "+3")]),
    2: figure("PG de razão 3", "flow", [box("2", "início"), box("6", "×3"), box("18", "×3"), box("54", "×3")]),
  },
  rl_pct: {
    1: figure("+20% e depois −20% não volta ao início", "flow", [box("100", "valor inicial"), box("120", "× 1,2"), box("96", "× 0,8")]),
  },
  info_win: {
    1: figure("para onde vai o arquivo excluído", "cards", [box("Delete no disco", "vai para a Lixeira e pode ser restaurado", "🗑️"), box("Shift + Delete", "não passa pela Lixeira", "❌"), box("Pen drive ou rede", "em geral não vai para a Lixeira", "💾")]),
    2: figure("copiar e colar em três toques", "flow", [box("Ctrl + C", "copia (o original fica)", "📋"), box("Ctrl + V", "cola no destino", "📌"), box("Ctrl + Z", "desfaz, se errou", "↩️")]),
  },
  info_word: {
    1: figure("o que cada recurso muda", "cards", [box("Fonte", "as letras: <strong>negrito</strong>, <em>itálico</em>", "🔤"), box("Parágrafo", "o bloco: alinhamento, espaçamento, recuo", "📝"), box("Estilos", "Título 1, Título 2 → sumário automático", "📑")]),
  },
  info_excel: {
    1: figure("A1 = 10, A2 = 20, A3 = 30", "flow", [box("Célula", "A1 guarda 10"), box("Intervalo", "A1:A3 pega as três"), box("Fórmula", "=SOMA(A1:A3) resulta 60")]),
    3: figure("copiando uma fórmula uma linha para baixo", "cards", [box("A1", "vira A2 (relativa)"), box("$A$1", "continua $A$1 (absoluta)", "🔒"), box("$A1", "vira $A2 (coluna fixa)"), box("A$1", "continua A$1 (linha fixa)")]),
  },
  info_net: {
    1: figure("as partes de um endereço", "flow", [box("https://", "protocolo, versão criptografada", "🔒"), box("www.exemplo.gov.br", "domínio", "🌐"), box("/noticias", "caminho", "📂")]),
    2: figure("quem faz o quê no e-mail", "cards", [box("SMTP", "envia", "📤"), box("POP3", "baixa para o computador", "📥"), box("IMAP", "mantém no servidor e sincroniza", "🔄")]),
  },
  info_seg: {
    1: figure("reconheça pela atitude", "cards", [box("Vírus", "precisa de um arquivo hospedeiro", "🦠"), box("Worm", "se replica sozinho pela rede", "🪱"), box("Trojan", "parece útil, esconde código malicioso", "🎁"), box("Ransomware", "criptografa e exige resgate", "🔐")]),
    2: figure("regra 3-2-1 de backup", "cards", [box("3 cópias", "dos mesmos dados", "📚"), box("2 mídias", "diferentes, ex.: HD e nuvem", "💽"), box("1 fora", "do local principal", "🏠")]),
  },
  arq_conc: {
    1: figure("do geral ao específico", "flow", [box("Gênero", "textual", "🔤"), box("Espécie", "relatório", "📄"), box("Tipo documental", "relatório de fiscalização", "🔎")]) + produtorFundoSerie,
    2: figure("proveniência: cada origem no seu fundo", "cards", [box("Fundo do órgão A", "só documentos do órgão A", "🗂️"), box("Fundo do órgão B", "só documentos do órgão B", "🗂️")]) + principiosNaPratica,
  },
  arq_ciclo: {
    1: figure("o caminho do documento", "flow", [box("Corrente", "uso frequente, no setor produtor", "🗃️"), box("Intermediária", "chega por transferência; uso eventual", "📦"), box("Permanente", "chega por recolhimento; guarda definitiva", "🏛️")]),
    2: figure("a avaliação decide o destino", "cards", [box("Guarda permanente", "o documento é preservado", "🏛️"), box("Eliminação", "só com autorização e registro", "✂️")]),
  },
  arq_gest: {
    1: figure("rotina do protocolo", "flow", [box("Recebe", "o documento entra", "📥"), box("Registra", "ganha número", "🔢"), box("Classifica", "por atividade ou assunto", "🏷️"), box("Distribui", "vai ao setor", "📤"), box("Controla", "acompanha a tramitação", "📍")]),
    2: figure("o mesmo acervo, ordens diferentes", "cards", [box("Alfabético", "Ana, Bruno, Carla"), box("Numérico", "001, 002, 003"), box("Geográfico", "Feijó, Rio Branco, Tarauacá"), box("Assunto", "Compras, Pessoal, Transporte"), box("Cronológico", "2024, 2025, 2026")]),
  },
  arq_desc: {
    1: figure("plano hierárquico", "flow", [box("Classe", "Pessoal"), box("Subclasse", "Vida funcional"), box("Grupo", "Afastamentos"), box("Subgrupo", "Férias")]),
  },
  arq_pres: {
    1: figure("o que ataca o acervo", "cards", [box("Físicos", "luz, calor, umidade", "☀️"), box("Químicos", "acidez e poluição", "🧪"), box("Biológicos", "fungos, insetos, roedores", "🐛"), box("Humanos", "mau manuseio", "✋"), box("Catástrofes", "incêndio, inundação", "🔥")]),
  },
  arq_dig: {
    1: figure("duas origens do documento digital", "cards", [box("Nato-digital", "ofício criado direto no computador", "💻"), box("Digitalizado", "ofício em papel que passou pelo scanner", "🖨️")]),
  },
  arq_info: {
    1: figure("prazo máximo de sigilo por grau", "cards", [box("Reservada", "5 anos", "🔒"), box("Secreta", "15 anos", "🔒"), box("Ultrassecreta", "25 anos", "🔒")]),
  },
};

// Classificação doutrinária: LexCult (TRF2), “Vertentes classificatórias da Constituição”.
// CF/88, preâmbulo e art. 60, § 2º, conferidos no Planalto em 26/12/2026.
const classificacaoCF = `<h3>Classificação da Constituição de 1988</h3>
<p><b>FORMAL de PEDRA</b> ajuda a lembrar seis critérios. Quanto ao conteúdo, a Constituição é <b>formal</b>: o que conta é a inclusão da norma no texto constitucional, independentemente do assunto.</p>
<ul>
<li><b>P — Promulgada (origem):</b> representantes eleitos elaboraram o texto na Assembleia Nacional Constituinte.</li>
<li><b>E — Escrita (forma):</b> as normas estão reunidas em um documento constitucional.</li>
<li><b>D — Dogmática (elaboração):</b> o texto foi elaborado em um momento histórico definido, com base nas ideias e nos princípios da época.</li>
<li><b>R — Rígida (estabilidade):</b> mudar a Constituição exige um procedimento mais rigoroso que o de uma lei ordinária. A proposta de emenda precisa de três quintos dos votos dos membros de cada Casa, em dois turnos (art. 60, § 2º).</li>
<li><b>A — Analítica (extensão):</b> trata de muitos temas em detalhe, como a organização do Estado e a seguridade social.</li>
</ul>
<p><b>Na prova:</b> se a ordem for origem, forma, extensão e estabilidade, use P, E, A e R. A ordem do enunciado prevalece sobre a do macete.</p>
<p><a href="https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art60" target="_blank" rel="noopener noreferrer">CF/88, art. 60</a> · <a href="https://lexcultccjf.trf2.jus.br/index.php/LexCult/pt_BR/article/download/291/202/#page=15" target="_blank" rel="noopener noreferrer">Classificação doutrinária (LexCult)</a></p>`;

const clausulasPetreas = `<h3>Cláusulas pétreas</h3>
<p>O art. 60, § 4º, impede que o Congresso delibere sobre uma proposta de emenda que tenda a abolir qualquer uma destas quatro proteções. Use as pedras de <b>FVSD</b> para lembrar a ordem dos incisos:</p>
<ul>
<li><b>F — Forma federativa de Estado</b> (I).</li>
<li><b>V — Voto direto, secreto, universal e periódico</b> (II).</li>
<li><b>S — Separação dos Poderes</b> (III).</li>
<li><b>D — Direitos e garantias individuais</b> (IV).</li>
</ul>
<p><b>Na prova:</b> uma proposta que torne o voto indireto como regra atinge o inciso II. Já a obrigatoriedade do voto, prevista no art. 14, § 1º, não aparece na lista do § 4º do art. 60.</p>
<p><a href="https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art60" target="_blank" rel="noopener noreferrer">CF/88, art. 60, § 4º</a></p>`;

const direitosPoliticos = `<h3>Perda ou suspensão de direitos políticos</h3>
<p>O art. 15 proíbe a cassação de direitos políticos. O mnemônico <b>RICCI + P</b> reúne as seis hipóteses de perda ou suspensão. As letras seguem a ordem do macete, não a dos incisos:</p>
<ul>
<li><b>R — Recusa</b> de cumprir obrigação a todos imposta ou prestação alternativa, nos termos do art. 5º, VIII (IV).</li>
<li><b>I — Improbidade administrativa</b>, nos termos do art. 37, § 4º (V).</li>
<li><b>C — Cancelamento da naturalização</b> por sentença transitada em julgado (I).</li>
<li><b>C — Condenação criminal</b> transitada em julgado, enquanto durarem seus efeitos (III).</li>
<li><b>I — Incapacidade civil absoluta</b> (II).</li>
<li><b>P — Prisão provisória</b>, durante o período de recolhimento (III-A, incluído pela EC 142/2026).</li>
</ul>
<p><b>Na prova:</b> a condenação criminal do inciso III exige trânsito em julgado. A prisão provisória tem previsão própria no inciso III-A, limitada ao período de recolhimento.</p>
<p><b>Atenção ao edital da PC-AC:</b> a EC 142/2026 é de 03/12/2026, posterior ao edital, e não será cobrada (item 11.5.5). Para esta prova, fique com <b>RICCI</b>, sem o P.</p>
<p><a href="https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art15" target="_blank" rel="noopener noreferrer">CF/88, art. 15</a> · <a href="https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc142.htm" target="_blank" rel="noopener noreferrer">EC 142/2026</a></p>`;

const revisoesConstitucionais: Record<string, string> = {
  const_pf: classificacaoCF + clausulasPetreas,
  const_dp: direitosPoliticos,
};

export function addVisuals(topicId: string, source: string): string {
  const revisao = revisoesConstitucionais[topicId];
  const html = addInfos(topicId, revisao
    ? source.replace("<h3>Resumo para revisão</h3>", revisao + "<h3>Resumo para revisão</h3>")
    : source);
  const visuals = lessonVisuals[topicId];
  if (!visuals) return html;
  const used = new Set<number>();
  return html.split(/(?=<h[234](?:\s[^>]*)?>)/i).map(chunk => {
    const n = Number(chunk.match(/^<h[234](?:\s[^>]*)?>\s*(\d+)\./i)?.[1]);
    const visual = visuals[n];
    if (!visual || used.has(n)) return chunk;
    used.add(n);
    return chunk + visual;
  }).join("");
}
