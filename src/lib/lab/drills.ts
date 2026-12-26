// Exercícios inéditos gerados na hora: enunciado, alternativas e resolução passo a passo.
import { CONN, evaluate, negate, parse, show, table, toWords, type Op, type Phrase } from "./logic";
import { arranjo, combinacao, compoundInterest, factor, frac, fracText, minus, money, num, paSum, paTerm, permutaRepetida, pgTerm, simpleInterest, times, type Frac } from "./math";

export type Drill = { ask: string; formula?: string; options: string[]; answer: number; steps: string[] };
export type LabId = "conectivos" | "tabela" | "negacao" | "equivalencias" | "tautologia" | "conjuntos" | "probabilidade" | "contagem" | "sequencias" | "porcentagem";
export type Rng = () => number;

const int = (r: Rng, a: number, b: number) => a + Math.floor(r() * (b - a + 1));
const pick = <T,>(r: Rng, list: readonly T[]): T => list[Math.floor(r() * list.length)]!;
function shuffle<T>(r: Rng, list: T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [out[i], out[j]] = [out[j]!, out[i]!]; }
  return out;
}
/** Monta as alternativas sem repetir texto; a certa entra sempre. */
function build(r: Rng, ask: string, right: string, wrong: string[], steps: string[], formula?: string): Drill {
  const others = [...new Set(wrong)].filter((w) => w !== right).slice(0, 4);
  const options = shuffle(r, [right, ...others]);
  return { ask, options, answer: options.indexOf(right), steps, ...(formula ? { formula } : {}) };
}
/** Alternativas numéricas: erros comuns primeiro e, se faltar, vizinhos plausíveis. */
function numeric(r: Rng, ask: string, right: number, wrong: number[], steps: string[], text: (x: number) => string = (x) => num(x)): Drill {
  const list = wrong.filter((x) => Number.isFinite(x) && x > 0).map(text);
  const step = Math.max(1, Math.round(Math.abs(right) / 10));
  for (let i = 1; list.length < 12; i++) { list.push(text(right + i * step)); if (right - i * step > 0) list.push(text(right - i * step)); }
  return build(r, ask, text(right), list, steps);
}
const fractions = (r: Rng, ask: string, right: Frac, wrong: Frac[], steps: string[]) => {
  const ok = wrong.filter((f) => f.n > 0 && f.n <= f.d).map(fracText);
  for (let i = 1; ok.length < 12; i++) { const f = frac(((right.n + i) % right.d) || 1, right.d + (i > right.d ? i : 0)); ok.push(fracText(f)); }
  return build(r, ask, fracText(right), ok, steps);
};

const PEOPLE = ["Ana", "Bruno", "Carla", "Diego", "Elisa", "Fábio"];
const ACTS = ["estuda", "viaja", "trabalha", "corre", "descansa", "canta"];
const phrases = (r: Rng): Record<string, Phrase> => {
  const who = shuffle(r, PEOPLE), does = shuffle(r, ACTS);
  return { p: { who: who[0]!, does: does[0]! }, q: { who: who[1]!, does: does[1]! } };
};
const OPS: Op[] = ["and", "or", "xor", "if", "iff"];
const dot = (s: string) => s + ".";
const val = (v: boolean) => (v ? "V" : "F");

const conectivos = (r: Rng): Drill => {
  const w = phrases(r), op = pick(r, OPS);
  const [a, b] = [pick(r, ["p", "~p"]), pick(r, ["q", "~q"])];
  const f = (o: Op, x = a, y = b) => `${x} ${CONN[o].sym} ${y}`;
  if (r() < 0.5) {
    const right = parse(f(op));
    const swap = (x: string) => (x.startsWith("~") ? x.slice(1) : "~" + x);
    return build(r, `Sendo p: “${toWords(parse("p"), w)}” e q: “${toWords(parse("q"), w)}”, a frase “${dot(toWords(right, w))}” em símbolos é:`, show(right),
      [...shuffle(r, OPS.filter((o) => o !== op)).slice(0, 3).map((o) => f(o)), f(op, swap(a), b)],
      [`A ligação da frase é “${CONN[op].read}”, ou seja, ${CONN[op].name.toLowerCase()}: ${CONN[op].sym}.`, `A primeira parte ${a === "p" ? "está afirmada: p" : "tem “não”: ~p"}. A segunda ${b === "q" ? "está afirmada: q" : "tem “não”: ~q"}.`, `Juntando: ${show(right)}.`]);
  }
  const env = { p: r() < 0.5, q: r() < 0.5 };
  // Uma única verdadeira (ou uma única falsa) entre as cinco.
  const forms = shuffle(r, OPS.flatMap((o) => [f(o, "p", "q"), f(o, "~p", "q"), f(o, "p", "~q")]));
  const want = r() < 0.5;
  const right = forms.find((x) => evaluate(parse(x), env) === want)!;
  const wrong = forms.filter((x) => evaluate(parse(x), env) !== want).slice(0, 4);
  const n = parse(right);
  return build(r, `Se p é ${val(env.p)} e q é ${val(env.q)}, qual fórmula é ${want ? "verdadeira" : "falsa"}?`, right, wrong, [
    `Troque as letras pelos valores: p = ${val(env.p)} e q = ${val(env.q)}.`,
    n.k !== "var" && n.k !== "not" ? `Em ${right}, as partes valem ${val(evaluate(n.a, env))} e ${val(evaluate(n.b, env))}. ${CONN[n.k].rule}` : "",
    `Resultado: ${val(want)}. As outras dão ${val(!want)}.`,
  ]);
};

const tabela = (r: Rng): Drill => {
  if (r() < 0.3) {
    const n = int(r, 2, 6);
    return numeric(r, `Uma proposição composta tem ${n} proposições simples diferentes. Quantas linhas tem a tabela-verdade?`, 2 ** n, [2 * n, n * n, 2 ** (n + 1), 2 ** (n - 1)].filter((x) => x !== 2 ** n),
      ["Cada proposição simples pode ser V ou F: 2 possibilidades.", `Multiplique 2 por ele mesmo ${n} vezes: 2^${n} = ${2 ** n}.`]);
  }
  const src = pick(r, ["(p ∧ q) → p", "(p ∨ q) → q", "~p ∨ q", "~(p ∧ q)", "p → ~q", "(p → q) ∧ p", "~p ↔ q", "p ∧ ~q", "(p ⊻ q) ∨ p", "~p → q", "(p ↔ q) ∧ ~q"]);
  const t = table(src), right = t.result.map(val).join(" ");
  const all = Array.from({ length: 16 }, (_, m) => [8, 4, 2, 1].map((b) => val(!!(m & b))).join(" "));
  const diff = (s: string) => s.split(" ").filter((c, i) => c !== right.split(" ")[i]).length;
  const wrong = [...shuffle(r, all.filter((s) => diff(s) === 1)).slice(0, 2), ...shuffle(r, all.filter((s) => diff(s) > 1)).slice(0, 2)];
  return build(r, "Com p e q na ordem VV, VF, FV, FF, qual é a última coluna da tabela?", right, wrong,
    t.columns.slice(t.vars.length).map((c) => `${c.text}: ${c.values.map(val).join(" ")}. ${c.node.k === "not" ? "Troque cada valor." : c.node.k !== "var" ? CONN[c.node.k].rule : ""}`), src);
};

const negacao = (r: Rng): Drill => {
  if (r() < 0.3) {
    const [a, b] = pick(r, [["policial", "atleta"], ["perito", "calmo"], ["escrivão", "pontual"], ["investigador", "atento"]] as const);
    const forms = { todo: `Todo ${a} é ${b}.`, nenhum: `Nenhum ${a} é ${b}.`, algum: `Algum ${a} é ${b}.`, algumNao: `Algum ${a} não é ${b}.` };
    const key = pick(r, ["todo", "nenhum", "algum", "algumNao"] as const);
    const right = { todo: forms.algumNao, nenhum: forms.algum, algum: forms.nenhum, algumNao: forms.todo }[key];
    return build(r, `A negação de “${forms[key]}” é:`, right, [...Object.values(forms).filter((x) => x !== forms[key] && x !== right), `Todo ${b} é ${a}.`, `Quem não é ${a} não é ${b}.`],
      [{ todo: "Para derrubar “todo”, basta um caso contrário.", nenhum: "Para derrubar “nenhum”, basta existir um.", algum: "Negar que existe algum é dizer que não existe nenhum.", algumNao: "Negar que existe uma exceção é dizer que todos são." }[key], `Então: ${right}`]);
  }
  const w = phrases(r), op = pick(r, ["and", "or", "if", "if", "iff"] as const);
  const [a, b] = [pick(r, ["p", "~p"]), pick(r, ["q", "~q"])];
  const src = parse(`${a} ${CONN[op].sym} ${b}`), steps: { rule: string; text: string }[] = [];
  const right = negate(src, steps);
  const na = show(negate(parse(a))), nb = show(negate(parse(b)));
  const wrong = [`${na} → ${nb}`, `${na} ∨ ${nb}`, `${na} ∧ ${nb}`, `${a} ∧ ${nb}`, `${na} ∧ ${b}`, `${b} → ${a}`, `${a} → ${nb}`]
    .map(parse).filter((x) => table({ k: "iff", a: x, b: right }).kind !== "tautologia").map((x) => dot(toWords(x, w)));
  return build(r, `A negação de “${dot(toWords(src, w))}” é:`, dot(toWords(right, w)), wrong,
    [`Em símbolos: ${show(src)}.`, `${steps[0]!.rule} Fica ${show(right)}.`, `Em português: ${dot(toWords(right, w))}`, "Negar não é trocar tudo por “não”: a negação precisa dar o valor contrário em todas as linhas."]);
};

const equivalencias = (r: Rng): Drill => {
  const w = phrases(r), [a, b] = [pick(r, ["p", "~p"]), pick(r, ["q", "~q"])];
  const na = show(negate(parse(a))), nb = show(negate(parse(b)));
  const src = parse(`${a} → ${b}`), contra = r() < 0.6;
  const right = parse(contra ? `${nb} → ${na}` : `${na} ∨ ${b}`);
  const wrong = [`${b} → ${a}`, `${na} → ${nb}`, `${a} ∧ ${nb}`, `${a} ∨ ${b}`, `${na} ∧ ${b}`].map(parse).filter((x) => table({ k: "iff", a: x, b: src }).kind !== "tautologia");
  return build(r, `É equivalente a “${dot(toWords(src, w))}”:`, dot(toWords(right, w)), wrong.map((x) => dot(toWords(x, w))),
    [`Em símbolos: ${show(src)}.`, contra ? "Contrapositiva: inverta a ordem e negue as duas partes." : "“Se… então” vira “ou”: negue a primeira e mantenha a segunda.", `Fica ${show(right)}: ${dot(toWords(right, w))}`, "Só inverter, ou só negar as duas, não mantém o valor."]);
};

export const CLASSIFY = ["p ∨ ~p", "p ∧ ~p", "p → q", "(p ∧ q) → p", "p → (p ∨ q)", "(p → q) ↔ (~q → ~p)", "(p → q) ↔ (~p ∨ q)", "~(p ∧ q) ↔ (~p ∨ ~q)", "(p ∧ q) ∧ ~p", "~(p → (p ∨ q))", "(p ∨ q) ∧ (~p ∧ ~q)", "(p → q) ∧ (p ∧ ~q)", "(p ∨ q) → p", "p ↔ ~p", "(p → q) → q", "p ∧ q", "(p ∧ (p → q)) → q", "p ⊻ p", "(p → q) ↔ (q → p)"] as const;
const tautologia = (r: Rng): Drill => {
  const wanted = pick(r, ["tautologia", "contradição", "contingência"] as const);
  const src = pick(r, CLASSIFY.filter((f) => table(f).kind === wanted)), t = table(src);
  const names = ["Tautologia", "Contradição", "Contingência"], answer = names.findIndex((n) => n.toLowerCase() === t.kind);
  return { ask: "Classifique a proposição:", formula: src, options: names, answer, steps: [
    `Última coluna: ${t.result.map(val).join(" ")}.`,
    t.kind === "tautologia" ? "Só deu V, em todas as linhas: tautologia." : t.kind === "contradição" ? "Só deu F, em todas as linhas: contradição." : "Deu V em umas linhas e F em outras: contingência.",
  ] };
};

const conjuntos = (r: Rng): Drill => {
  const both = int(r, 5, 20), a = both + int(r, 10, 40), b = both + int(r, 10, 40), none = int(r, 5, 25), total = a + b - both + none;
  const [x, y] = pick(r, [["informática", "contabilidade"], ["português", "lógica"], ["estatística", "arquivologia"]] as const);
  const intro = `Em um grupo de ${total} candidatos, ${a} estudam ${x}, ${b} estudam ${y} e ${both} estudam as duas.`;
  const union = `União: ${a} + ${b} − ${both} = ${a + b - both}. Os ${both} das duas matérias foram contados duas vezes, por isso saem uma vez.`;
  const kind = int(r, 0, 2);
  if (kind === 0) return numeric(r, `${intro} Quantos não estudam nenhuma das duas?`, none, [total - a, Math.abs(total - a - b), total - b, none + both], [union, `Nenhuma: ${total} − ${a + b - both} = ${none}.`]);
  if (kind === 1) return numeric(r, `${intro} Quantos estudam só ${x}?`, a - both, [a, a + both, b - both, total - b], [`Dos ${a} de ${x}, ${both} também estudam ${y}.`, `Só ${x}: ${a} − ${both} = ${a - both}.`]);
  return numeric(r, `Em um grupo de ${total} candidatos, ${a} estudam ${x}, ${b} estudam ${y} e ${none} não estudam nenhuma. Quantos estudam as duas?`, both, [none, a + b - total, total - a, total - b, both + none],
    [`Pelo menos uma: ${total} − ${none} = ${total - none}.`, `Soma dos dois: ${a} + ${b} = ${a + b}. O que passou foi contado em dobro.`, `As duas: ${a + b} − ${total - none} = ${both}.`]);
};

const probabilidade = (r: Rng): Drill => {
  const kind = int(r, 0, 3);
  if (kind === 0) {
    const both = int(r, 2, 8), a = both + int(r, 5, 15), b = both + int(r, 5, 15), total = a + b - both + int(r, 4, 20);
    return fractions(r, `De ${total} servidores, ${a} falam inglês, ${b} falam espanhol e ${both} falam os dois. Sorteado um, qual a probabilidade de falar inglês ou espanhol?`, frac(a + b - both, total),
      [frac(a + b, total), frac(both, total), frac(a + b - 2 * both, total), frac(a, total)], [`P(A ∪ B) = P(A) + P(B) − P(A ∩ B).`, `(${a} + ${b} − ${both})/${total} = ${a + b - both}/${total}.`, `Simplificando: ${fracText(frac(a + b - both, total))}.`]);
  }
  if (kind === 1) {
    const both = int(r, 3, 12), b = both + int(r, 4, 15), a = both + int(r, 4, 15), total = a + b - both + int(r, 5, 20);
    return fractions(r, `De ${total} policiais, ${a} têm curso de tiro, ${b} têm curso de direção e ${both} têm os dois. Sorteado um que tem curso de direção, qual a probabilidade de ter também o de tiro?`, frac(both, b),
      [frac(both, total), frac(both, a), frac(a, total), frac(b, total)], [`A informação “tem curso de direção” reduz o total para ${b}.`, `Desses ${b}, ${both} têm também o de tiro: ${both}/${b}.`, `Resposta: ${fracText(frac(both, b))}.`]);
  }
  const red = int(r, 2, 7), blue = int(r, 2, 7), all = red + blue;
  if (kind === 2) {
    const p = times(frac(red, all), frac(red - 1, all - 1));
    return fractions(r, `Uma urna tem ${red} bolas vermelhas e ${blue} azuis. Tiram-se duas, sem reposição. Qual a probabilidade de as duas serem vermelhas?`, p, [times(frac(red, all), frac(red, all)), frac(red, all), frac(2, all), times(frac(blue, all), frac(blue - 1, all - 1))],
      [`Primeira vermelha: ${red}/${all}.`, `Sem reposição, sobram ${red - 1} vermelhas em ${all - 1}: ${red - 1}/${all - 1}.`, `Multiplique: ${red}/${all} × ${red - 1}/${all - 1} = ${fracText(p)}.`]);
  }
  const miss = frac(blue, all), n = int(r, 2, 3), none = Array.from({ length: n - 1 }).reduce<Frac>((f) => times(f, miss), miss), p = minus({ n: 1, d: 1 }, none);
  return fractions(r, `Uma urna tem ${red} bolas vermelhas e ${blue} azuis. Tiram-se ${n}, com reposição. Qual a probabilidade de sair pelo menos uma vermelha?`, p, [none, frac(red, all), times(frac(red, all), frac(red, all)), minus({ n: 1, d: 1 }, times(frac(red, all), frac(red, all)))],
    ["“Pelo menos uma” fica mais fácil pelo contrário: 1 − P(nenhuma).", `Nenhuma vermelha: ${n} azuis seguidas, ${fracText(none)}.`, `1 − ${fracText(none)} = ${fracText(p)}.`]);
};

const contagem = (r: Rng): Drill => {
  const kind = int(r, 0, 4), big = (x: bigint) => Number(x);
  if (kind === 0) {
    const n = int(r, 6, 10), k = int(r, 2, 4);
    return numeric(r, `Quantas equipes de ${k} pessoas podem ser formadas com ${n} investigadores?`, big(combinacao(n, k)), [big(arranjo(n, k)), n * k, n ** k, big(combinacao(n - 1, k))],
      ["Trocar a ordem das pessoas não muda a equipe: combinação.", `C(${n},${k}) = ${Array.from({ length: k }, (_, i) => n - i).join(" × ")} ÷ (${Array.from({ length: k }, (_, i) => k - i).join(" × ")}) = ${num(combinacao(n, k))}.`]);
  }
  if (kind === 1) {
    const n = int(r, 5, 9);
    return numeric(r, `De quantas formas ${n} candidatos podem ocupar o 1º, o 2º e o 3º lugar?`, big(arranjo(n, 3)), [big(combinacao(n, 3)), n ** 3, 3 * n, n * (n - 1)],
      ["A posição faz diferença: arranjo.", `1º: ${n} opções. 2º: ${n - 1}. 3º: ${n - 2}.`, `${n} × ${n - 1} × ${n - 2} = ${num(arranjo(n, 3))}.`]);
  }
  if (kind === 2) {
    const k = int(r, 3, 4), repeat = r() < 0.5, right = repeat ? 10 ** k : big(arranjo(10, k));
    return numeric(r, `Quantas senhas de ${k} algarismos existem ${repeat ? "podendo repetir" : "sem repetir"} algarismos?`, right, [repeat ? big(arranjo(10, k)) : 10 ** k, big(combinacao(10, k)), 9 ** k, 10 * k],
      [repeat ? "Pode repetir: cada posição tem sempre 10 opções." : "Não pode repetir: cada posição perde uma opção.", `${Array.from({ length: k }, (_, i) => (repeat ? 10 : 10 - i)).join(" × ")} = ${num(right)}.`]);
  }
  if (kind === 3) {
    const word = pick(r, ["ACRE", "PROVA", "BANCA", "ARARA", "PERITO", "CASA", "NORTE", "XAPURI", "MATA"]), p = permutaRepetida(word), all = big(permutaRepetida("ABCDEFGH".slice(0, p.n)).total);
    return numeric(r, `Quantos anagramas tem a palavra ${word}?`, big(p.total), [all, p.n ** 2, all / p.n, big(p.total) * 2],
      [`São ${p.n} letras: ${p.n}! = ${num(all)}.`, p.repeats.length ? `Há letra repetida (${p.repeats.map(([l, n]) => `${l} aparece ${n} vezes`).join(", ")}): divida por ${p.repeats.map(([, n]) => `${n}!`).join(" × ")}.` : "Nenhuma letra se repete: não há o que dividir.", `Total: ${num(p.total)}.`]);
  }
  const n = int(r, 7, 20), d = int(r, 1, 2), right = d === 1 ? n : n * (n - 1);
  return numeric(r, `O valor de ${n}! ÷ ${n - d}! é:`, right, [d, n - d, d === 1 ? n * (n - 1) : n, n * n],
    [`Abra o maior até chegar no menor: ${n}! = ${Array.from({ length: d }, (_, i) => n - i).join(" × ")} × ${n - d}!.`, `Corte ${n - d}! em cima e embaixo. Sobra ${num(right)}.`]);
};

const sequencias = (r: Rng): Drill => {
  const kind = int(r, 0, 3), a1 = int(r, 2, 12);
  if (kind === 3) {
    const q = int(r, 2, 3), n = int(r, 4, 6), right = pgTerm(a1, q, n);
    return numeric(r, `Na sequência ${[1, 2, 3].map((i) => pgTerm(a1, q, i)).join(", ")}, …, qual é o ${n}º termo?`, right, [a1 * q ** n, a1 * q * n, paTerm(a1, a1 * q - a1, n), pgTerm(a1, q, n - 1)],
      [`Cada termo é o anterior vezes ${q}: PG de razão ${q}.`, `aₙ = a₁ × q^(n − 1) = ${a1} × ${q}^${n - 1}.`, `Resultado: ${num(right)}.`]);
  }
  const d = int(r, 2, 9), n = int(r, 10, 30), an = paTerm(a1, d, n);
  if (kind === 0) return numeric(r, `Na PA ${[1, 2, 3].map((i) => paTerm(a1, d, i)).join(", ")}, …, qual é o ${n}º termo?`, an, [a1 + n * d, an - d * 2, n * d, a1 * n], [`Razão: ${paTerm(a1, d, 2)} − ${a1} = ${d}.`, `aₙ = a₁ + (n − 1) × r = ${a1} + ${n - 1} × ${d}.`, `Resultado: ${num(an)}. Do 1º ao ${n}º há ${n - 1} passos, não ${n}.`]);
  if (kind === 1) return numeric(r, `Um candidato resolve ${a1} questões no primeiro dia e aumenta ${d} por dia. Quantas terá resolvido ao todo em ${n} dias?`, paSum(a1, d, n), [an, (a1 + an) * n, a1 * n, paSum(a1, d, n - 1)],
    [`No dia ${n}: ${a1} + ${n - 1} × ${d} = ${an}.`, `Soma = (primeiro + último) × quantidade ÷ 2 = (${a1} + ${an}) × ${n} ÷ 2.`, `Total: ${num(paSum(a1, d, n))}.`]);
  return numeric(r, `Uma PA começa em ${a1}, termina em ${an} e tem razão ${d}. Quantos termos ela tem?`, n, [n - 1, n + 1, Math.round(an / d), n + 2], [`Da primeira à última: ${an} − ${a1} = ${an - a1}.`, `Passos: ${an - a1} ÷ ${d} = ${n - 1}.`, `Termos = passos + 1 = ${n}.`]);
};

const porcentagem = (r: Rng): Drill => {
  const kind = int(r, 0, 4), signed = (x: number) => `${num(x)}%`;
  if (kind === 0) {
    const up = pick(r, [10, 20, 25, 30, 40, 50]), down = pick(r, [10, 20, 25, 30, 40]), f = factor([up, -down]), net = Math.round((f - 1) * 1e4) / 100;
    const text = (x: number) => (Math.abs(x) < 1e-9 ? "Não mudou" : `${x > 0 ? "Aumento" : "Redução"} de ${signed(Math.abs(x))}`);
    return build(r, `Um preço subiu ${up}% e depois caiu ${down}%. No fim, o que aconteceu com ele?`, text(net), [text(up - down), text(-net), text(net + 5), text(net - 5), text(up + down), text(net + 10)],
      [`Aumento de ${up}%: multiplique por ${num(1 + up / 100)}. Queda de ${down}%: por ${num(1 - down / 100)}.`, `${num(1 + up / 100)} × ${num(1 - down / 100)} = ${num(f, 4)}.`, `Comparado a 1: ${text(net).toLowerCase()}. Porcentagens seguidas não se somam.`]);
  }
  if (kind === 1) {
    const p = pick(r, [10, 20, 25, 50]), before = int(r, 4, 40) * 20, after = before * (1 + p / 100);
    return numeric(r, `Depois de um aumento de ${p}%, um curso passou a custar ${money(after)}. Quanto custava antes?`, before, [after * (1 - p / 100), after - p, before + 20, after * (1 + p / 100)],
      [`O preço novo é ${100 + p}% do antigo: antigo × ${num(1 + p / 100)}.`, `Antigo = ${money(after)} ÷ ${num(1 + p / 100)} = ${money(before)}.`, `Tirar ${p}% do preço novo dá errado: os ${p}% eram do antigo.`], money);
  }
  if (kind < 4) {
    const c = int(r, 1, 10) * 1000, i = pick(r, [1, 2, 5, 10]), t = kind === 2 ? int(r, 3, 12) : 2, simple = kind === 2;
    const right = simple ? simpleInterest(c, i, t) : compoundInterest(c, i, t), other = simple ? compoundInterest(c, i, t) : simpleInterest(c, i, t);
    return numeric(r, `${money(c)} aplicados a juros ${simple ? "simples" : "compostos"} de ${i}% ao mês viram quanto em ${t} meses?`, right, [other, right - c, c * (1 + i / 100), c + i * t],
      simple ? [`Juros por mês, sempre sobre o valor inicial: ${money((c * i) / 100)}.`, `Em ${t} meses: ${money((c * i * t) / 100)}.`, `Montante: ${money(right)}.`]
        : [`A cada mês multiplique por ${num(1 + i / 100)}.`, `${money(c)} × ${num(1 + i / 100)}² = ${money(right)}.`, "O segundo mês rende também sobre os juros do primeiro."], money);
  }
  const w1 = int(r, 2, 6) * 2, days = int(r, 3, 9) * 2, w2 = pick(r, [w1 / 2, w1 * 2]), right = (w1 * days) / w2;
  return numeric(r, `${w1} servidores organizam um arquivo em ${days} dias. No mesmo ritmo, ${w2} servidores levam quantos dias?`, right, [(days * w2) / w1, days, days + Math.abs(w2 - w1), right + 2],
    ["Mais gente, menos dias: grandezas inversamente proporcionais.", `Total de trabalho: ${w1} × ${days} = ${w1 * days}.`, `${w1 * days} ÷ ${w2} = ${num(right)} dias.`]);
};

const MAKERS: Record<LabId, (r: Rng) => Drill> = { conectivos, tabela, negacao, equivalencias, tautologia, conjuntos, probabilidade, contagem, sequencias, porcentagem };
export const makeDrill = (id: LabId, r: Rng = Math.random): Drill => { const d = MAKERS[id](r); return { ...d, steps: d.steps.filter(Boolean) }; };
