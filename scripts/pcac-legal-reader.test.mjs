import test from "node:test";
import assert from "node:assert/strict";
import { PCAC_LEGAL_READING, PCAC_READING_GROUPS } from "../src/data/pcAcLegalReading.ts";

test("cada área possui leis com identificadores únicos", () => {
  assert.equal(new Set(PCAC_LEGAL_READING.map(law => law.id)).size, PCAC_LEGAL_READING.length);
  for (const group of PCAC_READING_GROUPS) {
    assert.ok(PCAC_LEGAL_READING.some(law => law.group === group.id));
  }
});
test("cada lei possui fonte e pontos didáticos identificados", () => {
  for (const law of PCAC_LEGAL_READING) {
    assert.match(law.source, /^https:\/\//);
    assert.ok(law.points.length >= 2, law.id);
    assert.equal(new Set(law.points.map(point => point.article)).size, law.points.length);
    for (const point of law.points) {
      for (const field of ["article", "title", "explanation", "example", "caution"]) {
        assert.ok(point[field]?.length, law.id + ": " + field);
      }
    }
  }
});
test("as quatro normas institucionais do edital estão disponíveis", () => {
  assert.deepEqual(PCAC_LEGAL_READING.filter(law => law.group === "institucional").map(law => law.id),
    ["lonpc", "lc129", "pccr", "estatuto"]);
});
