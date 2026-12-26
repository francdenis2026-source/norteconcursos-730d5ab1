import test from "node:test";
import assert from "node:assert/strict";
import { CONN, apply, compare, envs, evaluate, negate, parse, show, table, toWords } from "../src/lib/lab/logic.ts";
import { detect, frac, fracText, paSum, paTerm, permutaRepetida, pgSum, pgTerm, regionsOf, ruleOfThree, SET_OPS, solveVenn, factor } from "../src/lib/lab/math.ts";
import { CLASSIFY, makeDrill } from "../src/lib/lab/drills.ts";
import { truthTable } from "../src/lib/studyTools.ts";

const F = ["p → q", "~(p ∧ q)", "p ∨ q ∧ r", "p → q → r", "p ↔ q ∨ ~r", "(p ⊻ q) → ~p", ...CLASSIFY];
const rng = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;

test("tabelas dos cinco conectivos", () => {
  const col = (op) => [[true, true], [true, false], [false, true], [false, false]].map(([a, b]) => (apply(op, a, b) ? "V" : "F")).join("");
  assert.deepEqual(["and", "or", "xor", "if", "iff"].map(col), ["VFFF", "VVVF", "FVVF", "VFVV", "VFFV"]);
});
test("a leitura e a escrita não mudam o valor, e o resultado bate com o verificador já existente", () => {
  for (const f of F) {
    const t = table(f);
    assert.deepEqual(table(show(parse(f))).result, t.result, f);
    if (f !== "p → q → r") assert.deepEqual(truthTable(f.replaceAll("~", "¬")).rows.map((r) => r.result), t.result, f);
    assert.equal(t.rows.length, 2 ** t.vars.length);
    t.columns.forEach((c, i) => assert.ok(c.from.every((x) => x < i), "cada coluna só usa colunas anteriores"));
  }
  assert.equal(table("p → q → r").columns.at(-1).text, "p → (q → r)");
  for (const ruim of ["", "p ∧", "∧ q", "(p", "p)", "p q", "x"]) assert.throws(() => parse(ruim), ruim);
});
test("a negação dá o valor contrário em todas as linhas e só sobra ~ nas letras", () => {
  for (const f of F) {
    const n = negate(parse(f));
    assert.ok(compare(f, n).opposite, `${f} => ${show(n)}`);
    assert.doesNotMatch(show(n), /~[(~]/, show(n));
  }
  assert.equal(show(negate(parse("p → q"))), "p ∧ ~q");
  assert.equal(show(negate(parse("~p ∨ q"))), "p ∧ ~q");
});
test("equivalências e classificações", () => {
  assert.ok(compare("p → q", "~q → ~p").equal && compare("p → q", "~p ∨ q").equal);
  assert.ok(!compare("p → q", "q → p").equal && !compare("p → q", "~p → ~q").equal);
  assert.equal(table("p ∨ ~p").kind, "tautologia");
  assert.equal(table("p ∧ ~p").kind, "contradição");
  assert.equal(table("p ∧ q").kind, "contingência");
});
test("frases em português", () => {
  const w = { p: { who: "O réu", does: "é culpado" }, q: { who: "Ana", does: "viaja" } };
  assert.equal(toWords(parse("p → ~q"), w), "Se o réu é culpado, então Ana não viaja");
  assert.equal(toWords(parse("~p ∧ q"), w), "O réu não é culpado e Ana viaja");
  assert.equal(toWords(parse("p ⊻ q"), w), "Ou o réu é culpado, ou Ana viaja");
});
test("conjuntos: regiões e problemas de dois e três conjuntos", () => {
  const r = (id) => regionsOf(SET_OPS.find((o) => o.id === id));
  assert.deepEqual(r("uniao"), [1, 2, 3]); assert.deepEqual(r("comp"), [0, 2]); assert.deepEqual(r("nem"), [0]); assert.deepEqual(r("ex2"), [3, 5, 6]);
  assert.deepEqual(solveVenn({ total: 100, a: 60, b: 50, ab: 20, c: 0, ac: 0, bc: 0, abc: 0 }, 2), { regions: [10, 40, 30, 20], union: 90, ok: true });
  const v = solveVenn({ total: 100, a: 40, b: 35, c: 30, ab: 15, ac: 12, bc: 10, abc: 5 }, 3);
  assert.equal(v.union, 40 + 35 + 30 - 15 - 12 - 10 + 5); assert.equal(v.regions.reduce((a, b) => a + b), 100);
  assert.equal(solveVenn({ total: 10, a: 3, b: 3, ab: 5, c: 0, ac: 0, bc: 0, abc: 0 }, 2).ok, false);
});
test("contagem, sequências, porcentagem e regra de três", () => {
  assert.equal(permutaRepetida("ARARA").total, 10n); assert.equal(permutaRepetida("ACRE").total, 24n);
  assert.equal(paTerm(3, 4, 10), 39); assert.equal(paSum(1, 1, 100), 5050);
  assert.equal(pgTerm(2, 3, 4), 54); assert.equal(pgSum(1, 2, 10), 1023); assert.equal(pgSum(5, 1, 4), 20);
  assert.equal(detect([2, 5, 8]).type, "pa"); assert.equal(detect([3, 6, 12]).next, 24); assert.equal(detect([1, 2, 4, 9]).type, "nenhuma"); assert.equal(detect([4, 4, 4]).type, "constante");
  assert.ok(Math.abs(factor([20, -20]) - 0.96) < 1e-9);
  assert.equal(ruleOfThree(12, [{ name: "gente", from: 4, to: 6, inverse: true }]), 8);
  assert.equal(fracText(frac(6, 8)), "3/4");
});
test("exercícios: 400 de cada área com uma única resposta e alternativas diferentes", () => {
  for (const id of ["conectivos", "tabela", "negacao", "equivalencias", "tautologia", "conjuntos", "probabilidade", "contagem", "sequencias", "porcentagem"])
    for (let i = 1; i <= 400; i++) {
      const d = makeDrill(id, rng(i * 7919));
      assert.equal(new Set(d.options).size, d.options.length, id);
      assert.equal(d.options.length, id === "tautologia" ? 3 : 5, `${id}: ${d.ask} ${d.options}`);
      assert.ok(d.answer >= 0 && d.steps.length >= 2, id);
      assert.doesNotMatch(JSON.stringify(d), /NaN|undefined|Infinity/, id);
    }
});
test("exercícios de lógica: só uma alternativa serve", () => {
  for (let i = 1; i <= 400; i++) {
    const d = makeDrill("conectivos", rng(i * 104729));
    const m = /p é ([VF]) e q é ([VF]).*(verdadeira|falsa)/.exec(d.ask);
    if (m) assert.deepEqual(d.options.map((o, k) => (evaluate(parse(o), { p: m[1] === "V", q: m[2] === "V" }) === (m[3] === "verdadeira") ? k : -1)).filter((k) => k >= 0), [d.answer]);
    const t = makeDrill("tabela", rng(i * 1299709));
    if (t.formula) assert.equal(t.options[t.answer], table(t.formula).result.map((v) => (v ? "V" : "F")).join(" "));
  }
  assert.equal(Object.keys(CONN).length, 5); assert.equal(envs(["p", "q", "r"]).length, 8);
});
