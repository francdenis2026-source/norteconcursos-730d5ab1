import test from "node:test";
import assert from "node:assert/strict";
import { matchesTopicMapFilter, nextUnansweredTopicMapIndex } from "../src/lib/topicPanelMap.ts";

test("sem resposta inclui pendentes e puladas, sem incluir tentativas", () => {
  assert.deepEqual(["ok", "erro", "skip", "pend"].map(s => matchesTopicMapFilter(s, "unanswered")), [false, false, true, true]);
  assert.equal(matchesTopicMapFilter("erro", "wrong"), true);
  assert.equal(matchesTopicMapFilter("skip", "skipped"), true);
});
test("navegação circular prioriza pendentes e volta às puladas", () => {
  assert.equal(nextUnansweredTopicMapIndex(["pend", "ok", "skip", "erro"], 3), 0);
  assert.equal(nextUnansweredTopicMapIndex(["ok", "skip", "erro"], 2), 1);
  assert.equal(nextUnansweredTopicMapIndex(["ok", "erro"], 0), -1);
  assert.equal(nextUnansweredTopicMapIndex([], 0), -1);
  assert.equal(nextUnansweredTopicMapIndex(["ok", "pend"], 1), 1);
});
