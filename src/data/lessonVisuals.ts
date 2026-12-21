/** Exemplos visuais curtos, colocados logo abaixo da explicação que ilustram. Só repetem o que a teoria já ensina. */
const box = (title: string, text: string, icon = "") => `<li class="viz-box">${icon ? `<span class="viz-icon" aria-hidden="true">${icon}</span>` : ""}<b>${title}</b><span>${text}</span></li>`;
const figure = (caption: string, kind: "flow" | "cards", items: string[]) =>
  `<figure class="viz"><figcaption>Exemplo visual: ${caption}</figcaption><ul class="viz-${kind}">${items.join("")}</ul></figure>`;

/** Chave: id do assunto → número do título da teoria ("1." em "1. Conceitos"). */
export const lessonVisuals: Record<string, Record<number, string>> = {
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
    1: figure("do geral ao específico", "flow", [box("Gênero", "textual", "🔤"), box("Espécie", "relatório", "📄"), box("Tipo documental", "relatório de fiscalização", "🔎")]),
    2: figure("proveniência: cada origem no seu fundo", "cards", [box("Fundo do órgão A", "só documentos do órgão A", "🗂️"), box("Fundo do órgão B", "só documentos do órgão B", "🗂️")]),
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

export function addVisuals(topicId: string, html: string): string {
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
