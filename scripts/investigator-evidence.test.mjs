import test from "node:test";
import assert from "node:assert/strict";
import { recentPoliceEvidence } from "../src/lib/investigatorPriority.ts";
import { reviewedStudyTopic, matchesReviewedStudyLesson } from "../src/lib/investigatorStudyAliases.ts";
import { matchesMaterialScope } from "../src/lib/materialPractice.ts";

test("amostra policial conta cadernos distintos recentes e exclui autorais", () => {
  const q = { source: "official", board: "IDECAN", contest: "Polícia Civil do Acre", career: "Investigador", year: "2026" };
  assert.deepEqual(recentPoliceEvidence([q, q, { ...q, year: "2010" }, { ...q, source: "curated" },
    { ...q, board: "FGV", career: "Escrivão" }], 2027), { police: 2, idecan: 1 });
});
test("rótulos revisados ligam painel e material sem cruzar disciplinas", () => {
  assert.equal(reviewedStudyTopic("penal", ["Cadeia de custódia"]), "penal_prova");
  assert.equal(reviewedStudyTopic("port", ["Cadeia de custódia"]), undefined);
  assert.equal(matchesReviewedStudyLesson("Direito Processual Penal", ["Cadeia de custódia"], "Prova, perícia e identificação criminal"), true);
  assert.equal(matchesMaterialScope({ subject: "Direito Processual Penal", testedTopic: "Cadeia de custódia" },
    { subject: "Direito Processual Penal", topic: "Prova, perícia e identificação criminal" }), true);
  assert.equal(matchesReviewedStudyLesson("Direito Processual Penal", ["Cadeia de custódia"], "Inquérito policial"), false);
});
