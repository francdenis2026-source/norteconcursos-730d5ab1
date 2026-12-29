import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  rankingSearch,
  rankingPositionPage,
  partialRankingPage,
  readRankingPage,
} from "../src/lib/rankingPage.ts";

test("ranking URLs validate page limits, section and search without accepting arbitrary sizes", () => {
  assert.deepEqual(rankingSearch({}), { section: "general", page: 1, size: 20, q: "", period: "all" });
  assert.deepEqual(
    rankingSearch({ section: "questions", page: "12", size: "50", q: " Antônia " }),
    { section: "questions", page: 12, size: 50, q: "Antônia", period: "all" },
  );
  for (const page of [-1, 0, NaN, Infinity, "foo", 1.5])
    assert.equal(rankingSearch({ page }).page, 1);
  assert.equal(rankingSearch({ section: "admin", size: 5000 }).section, "general");
  assert.equal(rankingSearch({ size: 5000 }).size, 20);
  assert.equal(rankingSearch({ q: "x".repeat(500) }).q.length, 100);
});

test("finding my position handles page boundaries without searching all users in the browser", () => {
  assert.equal(rankingPositionPage(1, 20), 1);
  assert.equal(rankingPositionPage(20, 20), 1);
  assert.equal(rankingPositionPage(21, 20), 2);
  assert.equal(rankingPositionPage(234, 20), 12);
});

test("legacy lists are labeled partial and preserve original positions when searched", () => {
  const entries = Array.from({ length: 100 }, (_, i) => ({
    rank_position: i + 1,
    user_id: `u${i}`,
    display_name: i === 72 ? "ANTÔNIA S." : `CANDIDATO ${i}`,
    is_me: i === 72,
  }));
  const result = partialRankingPage(entries, 10, 20, "antonia");
  assert.equal(result.partial, true);
  assert.equal(result.entries[0].rank_position, 73);
  assert.equal(result.page, 1);
  assert.equal(result.total, 1);
  assert.equal(result.participants, 100);
  assert.equal(result.my_entry.user_id, "u72");
  const empty = partialRankingPage(entries, 999, 20, "inexistente");
  assert.equal(empty.page_count, 1);
  assert.equal(empty.entries.length, 0);
});

test("incompatible RPC data fails explicitly instead of crashing or hiding candidates", () => {
  const valid = {
    entries: [],
    my_entry: null,
    total: 0,
    participants: 0,
    page: 1,
    page_size: 20,
    page_count: 1,
  };
  assert.equal(readRankingPage(valid), valid);
  for (const value of [
    null,
    [],
    {},
    { ...valid, participants: -1 },
    { ...valid, page_size: 1000 },
    { ...valid, total: 10 },
    { ...valid, entries: [{ display_name: "Incomplete" }] },
  ])
    assert.throws(() => readRankingPage(value));
});

test("ranking integrity: rejects duplicate candidates and inconsistent ordering", () => {
  const base = {
    entries: [], my_entry: null, total: 2, participants: 2,
    page: 1, page_size: 20, page_count: 1,
  };
  const row = (id, position) => ({
    rank_position: position, user_id: id, display_name: "Candidato",
    points: 10, question_points: 10, simulator_points: 0,
    study_points: 0, extra_points: 0, study_hours: 0,
    questions: 5, accuracy: 80, simulators: 0,
    is_me: false, stars: 1, level_name: "Aspirante",
  });
  assert.deepEqual(readRankingPage({ ...base, entries: [row("a", 1), row("b", 2)] }).entries.map(x => x.rank_position), [1, 2]);
  assert.throws(() => readRankingPage({ ...base, entries: [row("a", 2), row("b", 1)] }));
  assert.equal(readRankingPage({ ...base, entries: [row("a", 1), row("b", 1)] }).entries[1].rank_position, 1);
  assert.throws(() => readRankingPage({ ...base, entries: [row("a", 1), row("a", 2)] }));
});

import { hasScore, levelProgress, RANKING_LEVELS, RANKING_MIN_POINTS } from "../src/lib/rankingPage.ts";

test("só aparece na classificação quem tem a pontuação mínima de 5 pontos", () => {
  assert.equal(RANKING_MIN_POINTS, 5);
  assert.equal(hasScore({ points: 0 }), false);
  assert.equal(hasScore({ points: 1 }), false);
  assert.equal(hasScore({ points: 4 }), false);
  assert.equal(hasScore({ points: 5 }), true);
  assert.equal(hasScore({ points: 86 }), true);
});

test("nível e progresso seguem os mesmos cortes do banco", () => {
  assert.deepEqual(RANKING_LEVELS.map((l) => l.min), [0, 50, 100, 200, 300, 500, 750, 1000, 1500, 2500, 4000, 6000, 10000]);
  const sql = readFileSync(new URL("../supabase/migrations/20261229020000_more_ranking_levels.sql", import.meta.url), "utf8");
  const cuts = [...sql.matchAll(/\((\d+), (\d), '([^']+)'\)/g)].map((m) => ({ name: m[3], min: Number(m[1]), stars: Number(m[2]) }));
  assert.deepEqual(cuts, RANKING_LEVELS.map((l) => ({ ...l })));
  assert.deepEqual(levelProgress(0), { name: "Aspirante", rank: 1, stars: 1, next: { name: "Dedicado", min: 50 }, missing: 50, percent: 0 });
  assert.equal(levelProgress(70).missing, 30);
  assert.equal(levelProgress(70).percent, 40);
  assert.equal(levelProgress(623).name, "Veterano");
  assert.equal(levelProgress(623).missing, 127);
  assert.equal(levelProgress(100).name, "Competidor");
  assert.equal(levelProgress(749).name, "Veterano");
  assert.deepEqual(levelProgress(10000), { name: "Lenda", rank: 13, stars: 5, next: null, missing: 0, percent: 100 });
  assert.equal(levelProgress(-10).name, "Aspirante");
});
