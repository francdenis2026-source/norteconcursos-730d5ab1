import { CONECTIVOS } from "@/data/redacaoPcac";

export interface Achado {
  nivel: "ok" | "atencao" | "erro";
  criterio: "formal" | "textual" | "tecnico";
  texto: string;
}

export interface AnaliseRedacao {
  palavras: number;
  linhasEstimadas: number;
  paragrafos: number;
  conectivosDistintos: number;
  achados: Achado[];
  /** Estimativa didática de pontos por critério (não é a nota oficial). */
  estimativa: { formal: number; textual: number; tecnico: number; total: number };
  conceitosCobertos: string[];
  conceitosFaltantes: string[];
}

/** Média de palavras por linha manuscrita (estimativa para converter texto em linhas). */
export const PALAVRAS_POR_LINHA = 13;

const COLOQUIAIS: { re: RegExp; nome: string }[] = [
  { re: /\btipo assim\b/i, nome: "tipo assim" },
  { re: /\ba gente\b/i, nome: "a gente" },
  { re: /\bné\b/i, nome: "né" },
  { re: /\bpra\b/i, nome: "pra" },
  { re: /\btá\b/i, nome: "tá" },
  { re: /\bmeio que\b/i, nome: "meio que" },
  { re: /\bmó\b/i, nome: "mó" },
  { re: /\bgalera\b/i, nome: "galera" },
  { re: /\bbeleza\b/i, nome: "beleza" },
];

const PRIMEIRA_PESSOA = [/\beu\b/i, /\bacho que\b/i, /\bpenso que\b/i, /\bna minha opinião\b/i, /\bacredito que\b/i, /\bnós\b/i];

const VICIOS: { re: RegExp; msg: string }[] = [
  { re: /\ba nível de\b/i, msg: "'a nível de' é evitado; prefira 'em nível de' ou 'no âmbito de'." },
  { re: /\bhaja visto\b/i, msg: "O correto é 'haja vista'." },
  { re: /\bhouveram\b/i, msg: "'Houve' (verbo haver, sentido de existir) não vai ao plural." },
  { re: /\bvou estar \w+ando\b|\bvamos estar \w+ando\b/i, msg: "Gerundismo ('vou estar fazendo'): troque por 'farei'." },
  { re: /\bentre eu\b/i, msg: "Depois de preposição, use 'mim': 'entre mim e ...'." },
  { re: /\bao nível de\b/i, msg: "Confira se 'ao nível de' tem sentido de altura; para 'quanto a', use 'em nível de'." },
  { re: /\bmais do que nunca\b/i, msg: "Expressão de efeito sem informação: substitua por dado ou argumento." },
  { re: /!/, msg: "Evite ponto de exclamação em texto dissertativo." },
];

const norm = (t: string) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

function contaConectivos(texto: string): number {
  const t = norm(texto);
  let n = 0;
  for (const g of CONECTIVOS) {
    for (const c of g.itens) {
      const re = new RegExp(`(^|[^a-z])${norm(c).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z]|$)`);
      if (re.test(t)) n += 1;
    }
  }
  return n;
}

export function analisarRedacao(texto: string, conceitos: readonly string[] = []): AnaliseRedacao {
  const limpo = texto.trim();
  const palavrasArr = limpo ? limpo.split(/\s+/) : [];
  const palavras = palavrasArr.length;
  const linhasEstimadas = Math.ceil(palavras / PALAVRAS_POR_LINHA);
  const paragrafos = limpo ? limpo.split(/\n\s*\n|\n/).filter((p) => p.trim().length > 20).length : 0;
  const conectivosDistintos = contaConectivos(limpo);
  const achados: Achado[] = [];
  const add = (nivel: Achado["nivel"], criterio: Achado["criterio"], t: string) =>
    achados.push({ nivel, criterio, texto: t });

  // Extensão
  if (palavras === 0) {
    return {
      palavras,
      linhasEstimadas,
      paragrafos,
      conectivosDistintos,
      achados: [{ nivel: "erro", criterio: "formal", texto: "Escreva o texto para receber a conferência." }],
      estimativa: { formal: 0, textual: 0, tecnico: 0, total: 0 },
      conceitosCobertos: [],
      conceitosFaltantes: [...conceitos],
    };
  }
  let formal = 12;
  let textual = 12;
  let tecnico = 16;

  if (linhasEstimadas < 20) {
    add("erro", "formal", `Texto curto: cerca de ${linhasEstimadas} linhas. Com menos de 20 linhas a nota é zero. Desenvolva mais um argumento.`);
    formal -= 4;
  } else if (linhasEstimadas > 30) {
    add("erro", "formal", `Texto longo: cerca de ${linhasEstimadas} linhas. O que passar da linha 30 é desconsiderado, inclusive a conclusão. Corte repetições.`);
    formal -= 3;
  } else {
    add("ok", "formal", `Extensão adequada: cerca de ${linhasEstimadas} linhas.`);
  }

  // Paragrafação
  if (paragrafos < 3) {
    add("erro", "textual", "Use pelo menos 3 parágrafos: introdução, desenvolvimento e conclusão (o ideal é 4).");
    textual -= 4;
  } else if (paragrafos > 5) {
    add("atencao", "textual", "Muitos parágrafos para 30 linhas. Agrupe ideias parecidas.");
    textual -= 1;
  } else {
    add("ok", "textual", `${paragrafos} parágrafos: boa organização.`);
  }

  // Conectivos
  if (conectivosDistintos < 4) {
    add("atencao", "textual", "Poucos conectivos. Use ao menos 5 de funções diferentes (adição, oposição, causa, conclusão).");
    textual -= 3;
  } else {
    add("ok", "textual", `${conectivosDistintos} conectivos diferentes: boa articulação.`);
  }

  // Primeira pessoa e registro
  if (PRIMEIRA_PESSOA.some((r) => r.test(limpo))) {
    add("erro", "textual", "Há primeira pessoa ('eu', 'acho que', 'nós'). Prefira construções impessoais.");
    textual -= 2;
  }
  const tn = ` ${norm(limpo)} `;
  const col = COLOQUIAIS.filter((c) => c.re.test(limpo));
  if (col.length) {
    add("erro", "formal", `Registro informal: ${col.map((c) => `"${c.nome}"`).join(", ")}. Use norma culta.`);
    formal -= 3;
  }
  for (const v of VICIOS) {
    if (v.re.test(limpo)) {
      add("atencao", "formal", v.msg);
      formal -= 1;
    }
  }

  // Repetição de palavras longas
  const freq = new Map<string, number>();
  for (const w of palavrasArr) {
    const k = norm(w.replace(/[^\p{L}]/gu, ""));
    if (k.length >= 7) freq.set(k, (freq.get(k) ?? 0) + 1);
  }
  const repetidas = [...freq.entries()].filter(([, v]) => v >= 5).map(([k]) => k);
  if (repetidas.length) {
    add("atencao", "textual", `Palavras muito repetidas: ${repetidas.slice(0, 4).join(", ")}. Varie com sinônimos ou pronomes.`);
    textual -= 1;
  }

  // Frases muito longas
  const frases = limpo.split(/(?<=[.!?])\s+/);
  const longas = frases.filter((f) => f.split(/\s+/).length > 45).length;
  if (longas > 0) {
    add("atencao", "formal", `${longas} período(s) com mais de 45 palavras: divida para reduzir erros de pontuação e concordância.`);
    formal -= 1;
  }

  // Base legal
  const temLei = /\b(lei|art\.|artigo|constitui[cç][aã]o|cf\/88|cpp|c[oó]digo|decreto|resolu[cç][aã]o|s[uú]mula)\b/i.test(limpo);
  if (!temLei) {
    add("atencao", "tecnico", "Nenhuma base legal ou normativa citada. Citar só não pontua (item 11.4.6), mas uma lei que sustenta o argumento ajuda.");
    tecnico -= 1;
  } else {
    add("ok", "tecnico", "Há base legal citada.");
  }

  // Proposta
  const temProposta = /\b(deve|devem|cabe|cabem|compete|precisa|precisam|propõe-se|é necess[aá]rio)\b/i.test(limpo);
  const temFinalidade = /\b(a fim de|com o objetivo de|para que|visando|com a finalidade de)\b/i.test(limpo);
  if (!temProposta) {
    add("erro", "tecnico", "Falta proposta clara (agente + ação). Use 'cabe ao ... [ação]'.");
    tecnico -= 4;
  } else if (!temFinalidade) {
    add("atencao", "tecnico", "A proposta não tem finalidade. Feche com 'a fim de ...'.");
    tecnico -= 2;
  } else {
    add("ok", "tecnico", "Proposta com agente, ação e finalidade.");
  }

  // Tese / conclusão
  const temConclusao = /\b(portanto|logo|em suma|conclui-se|diante disso|assim sendo|dessa forma)\b/i.test(limpo.slice(-500));
  if (!temConclusao) {
    add("atencao", "textual", "A conclusão não tem marcador claro. Use 'Portanto,' ou 'Em suma,' ao retomar a tese.");
    textual -= 1;
  }

  // Conceitos do tema
  const cobertos: string[] = [];
  const faltantes: string[] = [];
  for (const c of conceitos) (tn.includes(norm(c)) ? cobertos : faltantes).push(c);
  if (conceitos.length) {
    const prop = cobertos.length / conceitos.length;
    if (prop < 0.35) {
      add("erro", "tecnico", `Poucos conceitos do tema (${cobertos.length}/${conceitos.length}). Aprofunde o domínio do assunto.`);
      tecnico -= 5;
    } else if (prop < 0.6) {
      add("atencao", "tecnico", `Conceitos do tema em ${cobertos.length}/${conceitos.length}. Acrescente os que faltam.`);
      tecnico -= 2;
    } else {
      add("ok", "tecnico", `Bom domínio do tema (${cobertos.length}/${conceitos.length} conceitos).`);
    }
  }

  const clamp = (v: number, max: number) => Math.max(0, Math.min(max, v));
  formal = clamp(formal, 12);
  textual = clamp(textual, 12);
  tecnico = clamp(tecnico, 16);
  return {
    palavras,
    linhasEstimadas,
    paragrafos,
    conectivosDistintos,
    achados,
    estimativa: { formal, textual, tecnico, total: formal + textual + tecnico },
    conceitosCobertos: cobertos,
    conceitosFaltantes: faltantes,
  };
}
