import test from "node:test";
import assert from "node:assert/strict";
import { questionCode, questionIdentity, simulatorReference } from "../src/lib/questionIdentity.ts";

test("physical sources with the same primary key never share a permanent code", () => {
  const id = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa";
  const tables = ["official_exam_questions", "board_exam_questions", "curated_question_catalog", "question_bank"];
  const refs = tables.map(table => ({ id, table, source: "official" }));
  assert.equal(new Set(refs.map(questionIdentity)).size, 4);
  assert.equal(new Set(refs.map(questionCode)).size, 4);
  for (const ref of refs) assert.ok(questionCode(ref).endsWith(id));
});

test("trainer, saved snapshot and simulator expose exactly the same code", () => {
  const question = { id: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa", source: "official", table: "board_exam_questions" };
  const sim = { id: `${question.table}:${question.id}`, originalId: question.id, sourceKind: "official" };
  assert.equal(questionCode(question), questionCode(simulatorReference(sim)));
  assert.equal(questionCode(question), questionCode(JSON.parse(JSON.stringify(question))));
  assert.equal(questionCode({ ...question, index: 99, text: "Edited commentary" }), questionCode(question));
});

test("unknown legacy origin remains explicit instead of claiming an official table", () => {
  assert.match(questionCode({ id: "same", source: "official" }), /LEG-official/);
  assert.throws(() => simulatorReference({ id: "unknown:same", originalId: "same", sourceKind: "official" }));
});

import { parseQuestionCode, parseQuestionRef, questionRef } from "../src/lib/questionIdentity.ts";
import { searchQuestionCatalog } from "../src/lib/questionBank.ts";

const UUID = "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d";
const sample = (extra = {}) => ({
  id: UUID,
  source: "official",
  table: "board_exam_questions",
  contest: "Polícia Civil do Estado do Paraná",
  board: "FGV",
  career: "Agente",
  year: "2026",
  subject: "Informática",
  ...extra,
});

test("the code is the full primary key with the physical table prefix", () => {
  assert.equal(questionCode(sample()), `NC-BA-${UUID}`);
  assert.equal(questionRef(sample()), `board_exam_questions:${UUID}`);
});

test("codes and references round-trip, tolerating case, spaces and missing dashes", () => {
  const parsed = parseQuestionCode(` nc ba ${UUID.toUpperCase()} `);
  assert.deepEqual(parsed, { table: "board_exam_questions", id: UUID });
  assert.deepEqual(parseQuestionCode(`NC-BA-${UUID.replace(/-/g, "")}`), parsed);
  assert.equal(parseQuestionCode(`NC-XX-${UUID}`), null);
  assert.equal(parseQuestionCode("NC-BA-1234"), null);
  assert.equal(parseQuestionCode(`NC-LEG-official-${UUID}`), null);
  assert.deepEqual(parseQuestionRef(questionRef(sample())), { table: "board_exam_questions", id: UUID });
  assert.equal(parseQuestionRef("legacy-official:abc"), null);
});

test("the permanent code finds exactly one question in the catalog search", () => {
  const other = sample({ id: "aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee" });
  const sameIdOtherTable = sample({ table: "official_exam_questions" });
  const catalog = [sample(), other, sameIdOtherTable];
  assert.deepEqual(searchQuestionCatalog(catalog, `nc-ba-${UUID}`), [catalog[0]]);
  assert.deepEqual(searchQuestionCatalog(catalog, `NC-OF-${UUID}`), [sameIdOtherTable]);
  assert.equal(searchQuestionCatalog(catalog, "FGV").length, 3);
});


test("audited cross-table equivalents keep codes and propagate existing progress", async () => {
  const { dedupeAuditedQuestions, expandAuditedAnswers } = await import("../src/lib/auditedQuestionEquivalence.ts");
  const curated = { id: "01234f3d-f4eb-4768-b727-e36557c47dc2", source: "curated", table: "curated_question_catalog", answer: "C" };
  const official = { id: "b1480a5b-c0e4-4de6-9d59-2dd95b36f672", source: "official", table: "official_exam_questions", answer: "C" };
  assert.deepEqual(dedupeAuditedQuestions([curated, official]), [official]);
  assert.deepEqual(dedupeAuditedQuestions([curated]), [curated]);
  const changed = { ...official, answer: "E" };
  assert.equal(dedupeAuditedQuestions([curated, changed]).length, 2);
  assert.notEqual(questionIdentity(official), questionIdentity(curated));
  assert.notEqual(questionCode(official), questionCode(curated));
  const previous = { selected: "C", isCorrect: true };
  const expanded = expandAuditedAnswers(new Map([[questionIdentity(curated), previous]]));
  assert.equal(expanded.get(questionIdentity(official)), previous);
  const other = { selected: "E", isCorrect: false };
  assert.equal(expandAuditedAnswers(new Map([[questionIdentity(curated), previous], [questionIdentity(official), other]])).get(questionIdentity(official)), other);
});


test("trainer counters share the session identity and preserve answer conflicts", async () => {
  const { trainerPracticeKey, trainerFilterFacets } = await import("../src/lib/trainerFilters.ts");
  const a = sample({ answer: "C", text: "Enunciado", difficulty: "medium", board: "AUTORAL — estilo IDECAN" });
  const b = { ...a, id: "aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee", board: "AUTORAL (adaptação)" };
  const aliases = new Map([[questionIdentity(b), questionIdentity(a)]]);
  const filters = Object.fromEntries(["area", "topic", "contest", "board", "career", "year", "appliedExam", "subject", "source", "reviewed", "difficulty", "state", "category"].map(key => [key, "all"]));
  assert.equal(trainerPracticeKey(a, aliases), trainerPracticeKey(b, aliases));
  assert.notEqual(trainerPracticeKey(a, aliases), trainerPracticeKey({ ...b, answer: "E" }, aliases));
  assert.notEqual(trainerPracticeKey(a, aliases, true), trainerPracticeKey(b, aliases, true));
  const facets = trainerFilterFacets([a, b], filters, new Map(), aliases);
  assert.equal(facets.totals.board, 1);
  assert.equal(facets.counts.board.get("AUTORAL"), 1);
});
