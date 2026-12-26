// Contas do Laboratório: conjuntos, probabilidade, contagem, sequências e porcentagem.
import { arranjo, combinacao, fat } from "@/lib/studyTools";
export { arranjo, combinacao, fat };

export const num = (x: number | bigint, max = 2) => (x as number).toLocaleString("pt-BR", { maximumFractionDigits: max as 2 });
export const money = (x: number) => x.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }).replace(/\u00a0/g, " ");
export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));

// ───────── Frações ─────────
export type Frac = { n: number; d: number };
export const frac = (n: number, d: number): Frac => { const g = gcd(n, d) || 1; return { n: n / g, d: d / g }; };
export const times = (a: Frac, b: Frac) => frac(a.n * b.n, a.d * b.d);
export const minus = (a: Frac, b: Frac) => frac(a.n * b.d - b.n * a.d, a.d * b.d);
export const same = (a: Frac, b: Frac) => a.n * b.d === b.n * a.d;
export const fracText = (f: Frac) => (f.d === 1 ? String(f.n) : `${f.n}/${f.d}`);
export const pct = (f: Frac) => `${num((100 * f.n) / f.d)}%`;

// ───────── Conjuntos: cada região é um número (A = 1, B = 2, C = 4; 0 é fora de todos) ─────────
export type SetOp = { id: string; label: string; words: string; sets: 2 | 3; test: (a: boolean, b: boolean, c: boolean) => boolean };
const count = (...x: boolean[]) => x.filter(Boolean).length;
export const SET_OPS: SetOp[] = [
  { id: "uniao", label: "A ∪ B", words: "União: está em A, em B ou nos dois.", sets: 2, test: (a, b) => a || b },
  { id: "inter", label: "A ∩ B", words: "Interseção: está em A e também em B.", sets: 2, test: (a, b) => a && b },
  { id: "a-b", label: "A − B", words: "Diferença: está em A e não está em B.", sets: 2, test: (a, b) => a && !b },
  { id: "b-a", label: "B − A", words: "Diferença: está em B e não está em A.", sets: 2, test: (a, b) => b && !a },
  { id: "comp", label: "Aᶜ", words: "Complementar: tudo o que não está em A, inclusive o que está fora dos dois.", sets: 2, test: (a) => !a },
  { id: "nem", label: "(A ∪ B)ᶜ", words: "Nem A, nem B: só o que ficou fora dos dois.", sets: 2, test: (a, b) => !a && !b },
  { id: "sim", label: "A △ B", words: "Diferença simétrica: está em um só, não nos dois.", sets: 2, test: (a, b) => a !== b },
  { id: "u3", label: "A ∪ B ∪ C", words: "Pelo menos um dos três.", sets: 3, test: (a, b, c) => a || b || c },
  { id: "i3", label: "A ∩ B ∩ C", words: "Os três ao mesmo tempo.", sets: 3, test: (a, b, c) => a && b && c },
  { id: "abc", label: "(A ∩ B) − C", words: "Está em A e em B, mas não em C.", sets: 3, test: (a, b, c) => a && b && !c },
  { id: "so-a", label: "A − (B ∪ C)", words: "Somente A.", sets: 3, test: (a, b, c) => a && !b && !c },
  { id: "dist", label: "A ∩ (B ∪ C)", words: "Está em A e em pelo menos um dos outros.", sets: 3, test: (a, b, c) => a && (b || c) },
  { id: "ex1", label: "Exatamente um", words: "Está em um conjunto só.", sets: 3, test: (a, b, c) => count(a, b, c) === 1 },
  { id: "ex2", label: "Exatamente dois", words: "Está em dois conjuntos, mas não nos três.", sets: 3, test: (a, b, c) => count(a, b, c) === 2 },
];
export const regionsOf = (op: SetOp): number[] =>
  Array.from({ length: op.sets === 2 ? 4 : 8 }, (_, r) => r).filter((r) => op.test(!!(r & 1), !!(r & 2), !!(r & 4)));
export const REGION_NAME: Record<2 | 3, string[]> = {
  2: ["Fora dos dois", "Só A", "Só B", "A e B"],
  3: ["Fora dos três", "Só A", "Só B", "Só A e B", "Só C", "Só A e C", "Só B e C", "A, B e C"],
};
export type VennInput = { total: number; a: number; b: number; c: number; ab: number; ac: number; bc: number; abc: number };
/** Preenche o diagrama de dentro para fora. Região negativa significa dados impossíveis. */
export function solveVenn(v: VennInput, sets: 2 | 3): { regions: number[]; union: number; ok: boolean } {
  let regions: number[];
  if (sets === 2) {
    const both = v.ab, onlyA = v.a - both, onlyB = v.b - both;
    regions = [v.total - onlyA - onlyB - both, onlyA, onlyB, both];
  } else {
    const ab = v.ab - v.abc, ac = v.ac - v.abc, bc = v.bc - v.abc;
    const a = v.a - ab - ac - v.abc, b = v.b - ab - bc - v.abc, c = v.c - ac - bc - v.abc;
    regions = [v.total - (a + b + c + ab + ac + bc + v.abc), a, b, ab, c, ac, bc, v.abc];
  }
  return { regions, union: v.total - regions[0]!, ok: regions.every((x) => x >= 0) };
}

// ───────── Contagem ─────────
export const permutaRepetida = (word: string) => {
  const letters = [...word];
  const groups = new Map<string, number>();
  for (const l of letters) groups.set(l, (groups.get(l) ?? 0) + 1);
  const repeats = [...groups].filter(([, n]) => n > 1);
  return { n: letters.length, repeats, total: repeats.reduce((acc, [, n]) => acc / fat(n), fat(letters.length)) };
};

// ───────── Sequências ─────────
export const paTerm = (a1: number, r: number, n: number) => a1 + (n - 1) * r;
export const paSum = (a1: number, r: number, n: number) => ((a1 + paTerm(a1, r, n)) * n) / 2;
export const pgTerm = (a1: number, q: number, n: number) => a1 * q ** (n - 1);
export const pgSum = (a1: number, q: number, n: number) => (q === 1 ? a1 * n : (a1 * (q ** n - 1)) / (q - 1));
const near = (a: number, b: number) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
export function detect(seq: number[]): { type: "pa" | "pg" | "constante" | "nenhuma"; step?: number; next?: number } {
  if (seq.length < 3) return { type: "nenhuma" };
  const r = seq[1]! - seq[0]!, last = seq[seq.length - 1]!;
  const pa = seq.every((x, i) => !i || near(x - seq[i - 1]!, r));
  if (pa) return { type: r === 0 ? "constante" : "pa", step: r, next: last + r };
  if (seq[0]) {
    const q = seq[1]! / seq[0];
    if (q && seq.every((x, i) => !i || near(x, seq[i - 1]! * q))) return { type: "pg", step: q, next: last * q };
  }
  return { type: "nenhuma" };
}

// ───────── Porcentagem ─────────
export const factor = (changes: number[]) => changes.reduce((f, c) => f * (1 + c / 100), 1);
export const simpleInterest = (c: number, i: number, t: number) => c * (1 + (i / 100) * t);
export const compoundInterest = (c: number, i: number, t: number) => c * (1 + i / 100) ** t;
export type Magnitude = { name: string; from: number; to: number; inverse: boolean };
/** Regra de três simples ou composta: cada grandeza multiplica direta ou inversamente. */
export const ruleOfThree = (x: number, list: Magnitude[]) => list.reduce((acc, g) => acc * (g.inverse ? g.from / g.to : g.to / g.from), x);
