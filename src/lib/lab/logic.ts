// Motor do Laboratório de lógica: lê a fórmula, monta a tabela coluna a coluna, nega e classifica.
export type Op = "and" | "or" | "xor" | "if" | "iff";
export type Node = { k: "var"; v: string } | { k: "not"; a: Node } | { k: Op; a: Node; b: Node };

export const CONN: Record<Op, { sym: string; name: string; read: string; rule: string; tip: string }> = {
  and: { sym: "∧", name: "Conjunção", read: "p e q", rule: "Só é V quando as duas são V.", tip: "Basta uma parte falsa para derrubar tudo. “Mas” também vale como “e”." },
  or: { sym: "∨", name: "Disjunção", read: "p ou q", rule: "Só é F quando as duas são F.", tip: "Este “ou” aceita as duas verdadeiras ao mesmo tempo." },
  xor: { sym: "⊻", name: "Disjunção exclusiva", read: "ou p, ou q", rule: "É V quando os valores são diferentes.", tip: "O “ou” repetido avisa: uma ou outra, nunca as duas." },
  if: { sym: "→", name: "Condicional", read: "se p, então q", rule: "Só é F quando a primeira é V e a segunda é F.", tip: "Mnemônico Vera Fischer (V, F): o único caso falso. Se a primeira é F, nem precisa olhar a segunda: o resultado já é V." },
  iff: { sym: "↔", name: "Bicondicional", read: "p se, e somente se, q", rule: "É V quando os valores são iguais.", tip: "V com V dá V, e F com F também dá V." },
};
export const NOT = { sym: "~", name: "Negação", read: "não p", rule: "Troca o valor: V vira F e F vira V.", tip: "Também aparece como ¬p. As duas escritas valem a mesma coisa." };

const LEVEL: Record<Op, number> = { iff: 1, if: 2, or: 3, xor: 3, and: 4 };
const BY_SYM: Record<string, Op> = { "∧": "and", "∨": "or", "⊻": "xor", "→": "if", "↔": "iff" };
const VARS = "pqrs";

/** Lê a fórmula. Ordem sem parênteses: ~, depois ∧, depois ∨ e ⊻, depois →, por último ↔. */
export function parse(source: string): Node {
  const t = [...source.replace(/<->/g, "↔").replace(/->/g, "→").replace(/[¬!]/g, "~").replace(/[&^]/g, "∧").replace(/\|/g, "∨").replace(/\s+/g, "").toLowerCase()];
  if (!t.length) throw new Error("Monte a fórmula com os botões.");
  for (const c of t) if (!(VARS + "~∧∨→↔⊻()").includes(c)) throw new Error(`O símbolo “${c}” não faz parte da fórmula.`);
  let i = 0;
  const level = (n: number): Node => {
    if (n > 4) return unary();
    let left = level(n + 1);
    for (;;) {
      const op = BY_SYM[t[i] ?? ""];
      if (!op || LEVEL[op] !== n) return left;
      i++;
      // A condicional agrupa pela direita; os demais, pela esquerda.
      const right = op === "if" ? level(n) : level(n + 1);
      left = { k: op, a: left, b: right };
    }
  };
  const unary = (): Node => {
    const c = t[i++];
    if (c === "~") return { k: "not", a: unary() };
    if (c === "(") {
      const inside = level(1);
      if (t[i++] !== ")") throw new Error("Falta fechar um parêntese.");
      return inside;
    }
    if (c && VARS.includes(c)) return { k: "var", v: c };
    throw new Error(c ? `Falta uma proposição antes de “${c}”.` : "A fórmula está incompleta: falta uma proposição no fim.");
  };
  const node = level(1);
  if (i < t.length) throw new Error(t[i] === ")" ? "Há um parêntese fechado a mais." : `Falta um conectivo antes de “${t[i]}”.`);
  return node;
}

/** Escreve a fórmula; composta dentro de composta leva parênteses, para não haver dúvida na leitura. */
export function show(n: Node, inner = false): string {
  if (n.k === "var") return n.v;
  if (n.k === "not") return "~" + show(n.a, true);
  const s = `${show(n.a, true)} ${CONN[n.k].sym} ${show(n.b, true)}`;
  return inner ? `(${s})` : s;
}

export type Env = Record<string, boolean>;
export function evaluate(n: Node, e: Env): boolean {
  if (n.k === "var") return !!e[n.v];
  if (n.k === "not") return !evaluate(n.a, e);
  return apply(n.k, evaluate(n.a, e), evaluate(n.b, e));
}
export const apply = (op: Op, a: boolean, b: boolean) =>
  op === "and" ? a && b : op === "or" ? a || b : op === "xor" ? a !== b : op === "if" ? !a || b : a === b;

export const varsOf = (n: Node): string[] => {
  const found = new Set<string>();
  const walk = (x: Node) => { if (x.k === "var") found.add(x.v); else { walk(x.a); if (x.k !== "not") walk(x.b); } };
  walk(n);
  return [...found].sort();
};

export type Kind = "tautologia" | "contradição" | "contingência";
export type Column = { node: Node; text: string; values: boolean[]; from: number[] };
/** Linhas na ordem clássica das provas: a primeira proposição muda mais devagar, começando por V. */
export function envs(vars: string[]): Env[] {
  return Array.from({ length: 1 << vars.length }, (_, m) =>
    Object.fromEntries(vars.map((v, i) => [v, !(m & (1 << (vars.length - 1 - i)))])));
}
export function table(source: string | Node) {
  const root = typeof source === "string" ? parse(source) : source;
  const vars = varsOf(root);
  const rows = envs(vars);
  const columns: Column[] = [];
  const index = new Map<string, number>();
  const add = (n: Node): number => {
    const text = show(n);
    const known = index.get(text);
    if (known !== undefined) return known;
    const from = n.k === "var" ? [] : n.k === "not" ? [add(n.a)] : [add(n.a), add(n.b)];
    columns.push({ node: n, text, from, values: rows.map((e) => evaluate(n, e)) });
    index.set(text, columns.length - 1);
    return columns.length - 1;
  };
  for (const v of vars) add({ k: "var", v });
  const last = add(root);
  const values = columns[last]!.values;
  const kind: Kind = values.every(Boolean) ? "tautologia" : values.some(Boolean) ? "contingência" : "contradição";
  return { root, vars, rows, columns, kind, result: values };
}

/** Compara duas fórmulas usando todas as proposições que aparecem em qualquer uma delas. */
export function compare(a: string | Node, b: string | Node) {
  const x = typeof a === "string" ? parse(a) : a, y = typeof b === "string" ? parse(b) : b;
  const vars = [...new Set([...varsOf(x), ...varsOf(y)])].sort();
  const rows = envs(vars).map((env) => ({ env, a: evaluate(x, env), b: evaluate(y, env) }));
  return { vars, rows, equal: rows.every((r) => r.a === r.b), opposite: rows.every((r) => r.a !== r.b) };
}

export type NegationStep = { rule: string; text: string };
const RULE: Record<Op, string> = {
  and: "Troque o sinal (De Morgan): negue as duas partes e troque “e” por “ou”.",
  or: "Troque o sinal (De Morgan): negue as duas partes e troque “ou” por “e”.",
  if: "Mantenha a primeira, troque “se… então” por “e” e negue a segunda.",
  iff: "Os valores precisam ser diferentes: vira “ou…, ou…”.",
  xor: "Os valores precisam ser iguais: vira “se, e somente se”.",
};
/** Nega até só restar ~ nas letras, registrando cada regra usada. */
export function negate(n: Node, steps: NegationStep[] = []): Node {
  if (n.k === "var") return { k: "not", a: n };
  if (n.k === "not") {
    if (n.a.k !== "var") steps.push({ rule: "Duas negações se cancelam.", text: show(n.a) });
    return n.a.k === "var" ? n.a : simplify(n.a, steps);
  }
  const next: Node =
    n.k === "and" ? { k: "or", a: { k: "not", a: n.a }, b: { k: "not", a: n.b } }
    : n.k === "or" ? { k: "and", a: { k: "not", a: n.a }, b: { k: "not", a: n.b } }
    : n.k === "if" ? { k: "and", a: n.a, b: { k: "not", a: n.b } }
    : n.k === "iff" ? { k: "xor", a: n.a, b: n.b }
    : { k: "iff", a: n.a, b: n.b };
  steps.push({ rule: RULE[n.k], text: show(next) });
  return simplify(next, steps);
}
/** Leva a negação para dentro dos parênteses. */
function simplify(n: Node, steps: NegationStep[]): Node {
  if (n.k === "var") return n;
  if (n.k === "not") return n.a.k === "var" ? n : negate(n.a, steps);
  return { k: n.k, a: simplify(n.a, steps), b: simplify(n.b, steps) };
}

// ───────── Frases ─────────
export type Phrase = { who: string; does: string };
const LOWER = /^(O|A|Os|As|Um|Uma|Este|Esta|Esse|Essa|Meu|Minha|Todo|Toda)\s/;
const sentence = (p: Phrase, no: boolean) => `${p.who.trim()} ${no ? "não " : ""}${p.does.trim()}`.replace(/\s+/g, " ").trim();
const mid = (s: string) => (LOWER.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
/** Fórmula em português, sem ponto final. Uma parte composta entra entre parênteses. */
export function toWords(n: Node, words: Record<string, Phrase>): string {
  const part = (x: Node): string => {
    if (x.k === "var") return mid(sentence(words[x.v]!, false));
    if (x.k === "not") return x.a.k === "var" ? mid(sentence(words[x.a.v]!, true)) : `não é verdade que (${body(x.a)})`;
    return `(${body(x)})`;
  };
  const body = (x: Node): string =>
    x.k === "var" || x.k === "not" ? part(x)
    : x.k === "and" ? `${part(x.a)} e ${part(x.b)}`
    : x.k === "or" ? `${part(x.a)} ou ${part(x.b)}`
    : x.k === "xor" ? `ou ${part(x.a)}, ou ${part(x.b)}`
    : x.k === "if" ? `se ${part(x.a)}, então ${part(x.b)}`
    : `${part(x.a)} se, e somente se, ${part(x.b)}`;
  const s = body(n);
  return s.charAt(0).toUpperCase() + s.slice(1);
}
