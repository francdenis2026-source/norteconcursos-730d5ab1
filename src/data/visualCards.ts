/**
 * Acervo visual (flashcards em imagem, dicas, mnemônicos, esquemas…).
 * Cada peça aponta para uma área e, se houver, um assunto do Estudo PC-AC
 * (chaves de ESTUDO_PCAC_INDEX), para abrir o conteúdo e as questões ligadas.
 *
 * Para publicar uma peça: salve a imagem em public/media/visuais/<area>/ e
 * acrescente um item abaixo. Flashcards podem ter frente e verso.
 */
export type VisualKind = "resumo" | "flashcard" | "dica" | "mnemonico" | "esquema" | "comparativo" | "linha";

export interface VisualCard {
  id: string;
  kind: VisualKind;
  title: string;
  /** Chave da área (ex.: "port", "penal"). */
  area: string;
  /** Id do assunto em ESTUDO_PCAC_INDEX (ex.: "port_crase"). */
  topic?: string;
  /** Imagem principal (frente). */
  image: string;
  /** Verso do flashcard, se existir. */
  back?: string;
  /** Descrição da imagem para leitores de tela. */
  alt: string;
  /** Legenda curta mostrada no visualizador. */
  caption?: string;
}

const R = "/media/resumos/";
export const VISUAL_CARDS: VisualCard[] = [
  { id: "escada-colorida", kind: "resumo", title: "Escada do lucro", area: "contabilidade", topic: "cont_dem", image: `${R}escada-do-lucro-colorida.png`, alt: "Escada do lucro: da receita bruta ao lucro líquido", caption: "Da receita bruta ao lucro líquido, com o exemplo da padaria." },
  { id: "escada-escura", kind: "resumo", title: "Escada do lucro (fundo escuro)", area: "contabilidade", topic: "cont_dem", image: `${R}escada-do-lucro-escura.png`, alt: "Escada do lucro em fundo escuro", caption: "Mesma escada com fundo escuro, para estudar à noite." },
  { id: "escada-imprimir", kind: "resumo", title: "Escada do lucro (para imprimir)", area: "contabilidade", topic: "cont_dem", image: `${R}escada-do-lucro-imprimir.png`, alt: "Escada do lucro em preto e branco", caption: "Preto e branco, gasta pouca tinta para imprimir." },
  { id: "escada-exercicio", kind: "flashcard", title: "Monte a escada sozinho", area: "contabilidade", topic: "cont_dem", image: `${R}escada-exercicio-em-branco.png`, back: `${R}escada-exercicio-respostas.png`, alt: "Escada do lucro com os resultados em branco", caption: "Preencha os resultados e vire o cartão para conferir." },
  { id: "formulas-resultado", kind: "dica", title: "Fórmulas rápidas do resultado", area: "contabilidade", topic: "cont_dem", image: `${R}formulas-rapidas.png`, alt: "As cinco fórmulas do resultado", caption: "As 5 contas que resolvem qualquer questão de lucro." },
  { id: "crase-3-casos", kind: "resumo", title: "Crase em 3 casos", area: "port", topic: "port_reg", image: `${R}crase-3-casos.webp`, alt: "Crase obrigatória, proibida e facultativa, com exemplos", caption: "Obrigatória, proibida e facultativa, com exemplos do dia a dia policial." },
  { id: "crase-macetes", kind: "dica", title: "Dois testes que resolvem a crase", area: "port", topic: "port_reg", image: `${R}crase-macetes.webp`, alt: "Testes da troca pelo masculino e do volto da ou volto de", caption: "Troque por masculino; para lugares, use “volto da / volto de”." },
  { id: "crase-treino", kind: "flashcard", title: "Treine a crase", area: "port", topic: "port_reg", image: `${R}crase-treino-frente.webp`, back: `${R}crase-treino-verso.webp`, alt: "Seis frases para completar com a, à ou a/à", caption: "Complete as frases e vire o cartão para ver o motivo de cada resposta." },
  { id: "logica-negacoes", kind: "comparativo", title: "Negações e equivalências", area: "rl", topic: "rl_prop", image: `${R}logica-negacoes.webp`, alt: "Tabela de negações e equivalências dos conectivos e quantificadores", caption: "e, ou, se… então, ou… ou, se e somente se, todo, nenhum e algum numa só tabela." },
  { id: "logica-tabela-verdade", kind: "mnemonico", title: "Tabela-verdade em uma frase", area: "rl", topic: "rl_cond", image: `${R}logica-tabela-verdade.webp`, alt: "Quando cada conectivo é verdadeiro ou falso e como negar", caption: "Diferentes = verdadeiro no ou… ou; V → F = F na condicional." },
  { id: "logica-treino", kind: "flashcard", title: "Negue a proposição", area: "rl", topic: "rl_prop", image: `${R}logica-treino-frente.webp`, back: `${R}logica-treino-verso.webp`, alt: "Seis proposições para negar", caption: "Escreva a negação e vire o cartão para conferir a regra usada." },
];

export const VISUAL_KINDS: { id: VisualKind; label: string; hint: string }[] = [
  { id: "resumo", label: "Resumos", hint: "O assunto inteiro numa imagem." },
  { id: "flashcard", label: "Flashcards", hint: "Pergunta na frente, resposta no verso." },
  { id: "dica", label: "Dicas", hint: "O detalhe que a banca costuma cobrar." },
  { id: "mnemonico", label: "Mnemônicos", hint: "Frases e siglas para memorizar listas." },
  { id: "esquema", label: "Mapas mentais", hint: "Conceitos ligados num mapa." },
  { id: "comparativo", label: "Comparativos", hint: "Institutos parecidos lado a lado." },
  { id: "linha", label: "Linhas do tempo", hint: "Prazos, etapas e sequências." },
];

export const VISUAL_AREAS: { id: string; label: string; color: string }[] = [
  { id: "port", label: "Língua Portuguesa", color: "#4c8dff" },
  { id: "rl", label: "Raciocínio Lógico", color: "#9a7bff" },
  { id: "info", label: "Noções de Informática", color: "#2aa7c4" },
  { id: "acre", label: "Realidade do Acre", color: "#3fb27f" },
  { id: "const", label: "Direito Constitucional", color: "#e5654f" },
  { id: "dadm", label: "Direito Administrativo", color: "#f08a3c" },
  { id: "penal", label: "Direito Penal e Processual Penal", color: "#d94f8a" },
  { id: "leginst", label: "Legislação Institucional", color: "#c9a227" },
  { id: "contabilidade", label: "Contabilidade e Análise Financeira", color: "#2fae78" },
  { id: "estatistica", label: "Estatística", color: "#5c7cfa" },
  { id: "arquivologia", label: "Arquivologia", color: "#b07a4f" },
  { id: "ti", label: "TI e Segurança da Informação", color: "#22b8cf" },
  { id: "analise", label: "Análise de Dados", color: "#e8b93c" },
  { id: "adm", label: "Noções de Administração", color: "#8c9ab0" },
];
