import test from "node:test";
import assert from "node:assert/strict";
import { memoText } from "../src/lib/memoText.ts";
import { canonicalSubject } from "../src/lib/subjects.ts";

test("texto repetido é normalizado uma vez só, e cada argumento tem a própria resposta", () => {
  let calls = 0;
  const join = memoText((a, b) => (calls++, `${a}|${b}`));
  assert.equal(join("x", 1), "x|1");
  assert.equal(join("x", 1), "x|1");
  assert.equal(join("x", "1"), "x|1");
  assert.equal(calls, 2);
});

test("nulo, vazio e resultado indefinido não se misturam", () => {
  let calls = 0;
  const kind = memoText((v) => (calls++, v === null ? "nulo" : v === "" ? undefined : v));
  assert.equal(kind(null), "nulo");
  assert.equal(kind("null"), "null");
  assert.equal(kind(""), undefined);
  assert.equal(kind(""), undefined);
  assert.equal(calls, 3);
});

test("usar direto em map ignora índice e lista", () => {
  let calls = 0;
  const once = memoText((v) => (calls++, v));
  assert.deepEqual(["a", "a", "a"].map(once), ["a", "a", "a"]);
  assert.equal(calls, 1);
  assert.deepEqual(["Noções de Informática"].map(canonicalSubject), ["Informática"]);
});
