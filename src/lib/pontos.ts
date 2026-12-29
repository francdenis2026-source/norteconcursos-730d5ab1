import type { Subtema } from "@/data/arqSubtemas";

/** Divisão de uma disciplina em pontos, a mesma na aula e nas questões. */
export type Pontos = {
  /** Assunto (chave com "+" = complementar, fora das aulas do edital) → pontos, na ordem da aula. */
  subtemas: Record<string, Subtema[]>;
  /** Nome de cada aula, sem acento → assunto: rótulo igual ao nome da aula diz o assunto, não o ponto. */
  nomes: Record<string, string>;
  /** Nome do tema da questão → ponto; "@assunto" quando o nome só diz o assunto; null quando não diz nada. Vale a primeira que servir. */
  regras: [RegExp, string | null][];
  /** Ponto → questões classificadas pela leitura do enunciado (começo do id). */
  lidas: Record<string, string>;
};

const fold = (v: string) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();

export function disciplina(d: Pontos) {
  const assunto = new Map(Object.entries(d.subtemas).flatMap(([a, pontos]) => pontos.map((p) => [p.id, a] as const)));
  const lidas = new Map(Object.entries(d.lidas).flatMap(([ponto, ids]) => ids.split(" ").map((id) => [id, ponto] as const)));
  return { ...d, lidas, assuntoDe: (alvo: string | null) => (alvo?.startsWith("@") ? alvo.slice(1) : assunto.get(alvo ?? "")) };
}
export type Disciplina = ReturnType<typeof disciplina>;

/** Procura nos nomes do tema; com o assunto já conhecido, só valem as regras que levam a ele. */
function peloNome(d: Disciplina, labels: string[], assunto?: string): { assunto?: string | undefined; ponto?: string | undefined } {
  let geral = assunto;
  for (const label of labels) {
    const nome = fold(label);
    if (d.nomes[nome]) { geral ??= d.nomes[nome]; continue; }
    const regra = d.regras.find(([re, alvo]) => (!assunto || d.assuntoDe(alvo) === assunto) && re.test(nome));
    if (!regra) continue;
    const alvo = regra[1];
    return { assunto: d.assuntoDe(alvo) ?? geral, ponto: alvo && !alvo.startsWith("@") ? alvo : undefined };
  }
  return { assunto: geral };
}

/** Assunto da questão: a leitura do enunciado vale mais que o vínculo gravado, e o vínculo mais que o nome do tema. */
export function lugarDe(d: Disciplina, questionId: string, labels: string[], vinculo?: string | null): string | undefined {
  const lida = d.lidas.get(questionId.slice(0, 8));
  if (lida) return d.assuntoDe(lida);
  return vinculo || peloNome(d, labels).assunto;
}

/** Ponto que a questão cobra dentro do assunto; undefined quando nem a leitura nem o nome dizem. */
export function pontoDe(d: Disciplina, assunto: string, questionId: string, labels: string[]): Subtema | undefined {
  const id = d.lidas.get(questionId.slice(0, 8)) ?? peloNome(d, labels, assunto).ponto;
  return d.subtemas[assunto]?.find((p) => p.id === id);
}
