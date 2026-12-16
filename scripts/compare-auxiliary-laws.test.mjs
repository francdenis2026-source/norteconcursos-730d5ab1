import test from "node:test";
import assert from "node:assert/strict";
import { extractArticles, compareArticles } from "./compare-auxiliary-laws.mjs";

test("extracts ordinary and compound article identifiers", () => {
  const articles = extractArticles("**Art. 1º** Texto.\n\nArt. 359-M-A. Texto.\n\n**Art. 359-M-B.** Texto.");
  assert.deepEqual([...articles.keys()], ["art-1", "art-359-m-a", "art-359-m-b"]);
});

test("OCR anomaly is flagged rather than approved", () => {
  const report = compareArticles("Art. l97. Texto.", [{unit_key:"art-197",body_text:"Art. 197. Texto.",content_status:"current"}]);
  assert.equal(report.rows[0].result, "transcription_warning");
  assert.equal(report.legalValidation, false);
});

test("classifies exact, changed, missing, ambiguous and additional articles", () => {
  const markdown = "**Art. 1º** Texto.\n**Art. 2º** Novo.\n**Art. 4º** A.\n**Art. 4º** B.\n**Art. 5º** Extra.";
  const units = [1,2,3,4].map(n => ({unit_key:"art-"+n,body_text:"Art. "+n+"º Texto.",content_status:"current"}));
  const report = compareArticles(markdown, units);
  assert.deepEqual(report.rows.map(r=>r.result), ["normalized_equal","review_difference","missing","ambiguous"]);
  assert.deepEqual(report.extra, ["art-5"]);
  assert.equal(report.legalValidation, false);
});
