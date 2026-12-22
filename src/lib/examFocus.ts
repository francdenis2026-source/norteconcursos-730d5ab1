import { canonicalSubject } from "./subjects";

/** Disciplina escolhida em "Prova e banca": continua a mesma ao trocar de aba. */
let focus: { name: string; family: string } | null = null;

const FAMILY: [RegExp, string][] = [
  [/portugu/, "portugues"],
  [/logico|matematica/, "logico"],
  [/analise de dados|estatistica/, "estatistica"],
  [/informatica|tecnologia/, "informatica"],
  [/contabil/, "contabilidade"],
  [/arquivolog/, "arquivologia"],
  [/legislacao institucional|estatuto/, "institucional"],
  [/regiona|realidade|atualidade/, "regional"],
  [/administracao/, "administracao"],
  [/constitucional/, "constitucional"],
  [/direito administrativo|nocoes de direito administrativo/, "administrativo"],
  [/legislacao penal|extravagante/, "especial"],
  [/processual/, "processual"],
  [/direito penal/, "penal"],
  [/medicina legal|criminalistica/, "medicina"],
  [/criminolog/, "criminologia"],
  [/direitos humanos/, "humanos"],
];

/** Família da disciplina: liga "Noções de Informática", "Informática e TI" e "Tecnologia da Informação". */
export function subjectFamily(name: string): string {
  const plain = canonicalSubject(name).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  return FAMILY.find(([pattern]) => pattern.test(plain))?.[1] ?? plain;
}

export const keepFocus = (name: string) => {
  focus = { name, family: subjectFamily(name) };
};

/** Entre as disciplinas da tela, a que corresponde à escolhida antes; sem escolha, a primeira. */
export function focused<T extends { name: string }>(items: T[]): T | undefined {
  const kept = focus;
  if (!kept) return items[0];
  return items.find((item) => item.name === kept.name) ?? items.find((item) => subjectFamily(item.name) === kept.family) ?? items[0];
}

export const percent = (share: number) => {
  const value = share * 100;
  return `${value.toLocaleString("pt-BR", { maximumFractionDigits: value < 10 ? 1 : 0 })}%`;
};
