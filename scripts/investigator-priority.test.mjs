import test from "node:test";
import assert from "node:assert/strict";
import { historicalIncidence, reviewNeed } from "../src/lib/investigatorPriority.ts";

const q = (over = {}) => ({ source: "official", board: "IDECAN", contest: "Polícia Civil AC", career: "Investigador", year: "2026", ...over });

test("incidência ignora autorais e limita a contribuição do mesmo caderno", () => {
  const a = historicalIncidence(Array.from({length: 3}, () => q()), 2027);
  const b = historicalIncidence([...Array.from({length: 8}, () => q()), q({source: "curated"})], 2027);
  assert.deepEqual(a, b);
});
test("provas recentes e IDECAN recebem maior peso", () => {
  const score = (over) => historicalIncidence([q(over)], 2027).score;
  assert.ok(score({}) > score({year: "2017"}));
  assert.ok(score({}) > score({board: "FGV"}));
  assert.equal(historicalIncidence([q(), q({career: "Escrivão"})], 2027).papers, 2);
});
test("revisão considera erros e reduz confiança em amostras pequenas", () => {
  assert.equal(reviewNeed(null, null), 0);
  assert.equal(reviewNeed(10, 10), 0);
  assert.equal(reviewNeed(10, 5), 0.5);
  assert.ok(reviewNeed(1, 0) < reviewNeed(10, 0));
});
