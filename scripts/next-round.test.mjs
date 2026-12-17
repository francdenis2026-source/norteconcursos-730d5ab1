import test from "node:test";
import assert from "node:assert/strict";
import { planNextRound } from "../src/lib/nextRound.ts";

const q = (id, topic) => ({ id, topic });
const base = { idOf: (x) => x.id, topicOf: (x) => x.topic };

test("reforça o assunto errado, completa com novas e devolve as puladas no fim", () => {
  const pool = [q("1", "a"), q("2", "b"), q("3", "b"), q("4", "a"), q("5", "b"), q("6", "c")];
  const answers = new Map([["1", { isCorrect: true }], ["2", { isCorrect: false }]]);
  const plan = planNextRound({ ...base, pool, round: new Set(["1", "2", "3"]), answers, skipped: new Set(["3"]), size: 50 });
  assert.deepEqual(plan, { ids: ["5", "4", "6", "3"], reinforced: 1, skipped: 1 });
});
test("nunca repete questão respondida e respeita o tamanho da rodada", () => {
  const pool = [q("1", "a"), q("2", "a"), q("3", "a"), q("4", "a")];
  const answers = new Map([["1", { isCorrect: false }]]);
  const plan = planNextRound({ ...base, pool, round: new Set(["1", "2"]), answers, skipped: new Set(["2"]), size: 2 });
  assert.deepEqual(plan.ids, ["3", "2"]);
  const all = new Map(pool.map((x) => [x.id, { isCorrect: true }]));
  assert.equal(planNextRound({ ...base, pool, round: new Set(), answers: all, skipped: new Set(), size: 2 }).ids.length, 0);
});
