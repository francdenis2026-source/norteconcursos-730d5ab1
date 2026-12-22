import test from "node:test";
import assert from "node:assert/strict";
import { answerColumns, chartPeriodOf, rulerMarks } from "../src/lib/metricSeries.ts";

test("colunas cobrem todos os dias e separam acertos de erros no dia do Acre", () => {
  const rows = [
    { created_at: "2026-12-22T15:00:00Z", is_correct: true },
    { created_at: "2026-12-22T03:00:00Z", is_correct: false }, // 22h do dia 21 no Acre
    { created_at: "2026-11-01T15:00:00Z", is_correct: true }, // fora do período
  ];
  const columns = answerColumns(rows, "7d", "2026-12-22", "2026-12-22");
  assert.equal(columns.length, 7);
  assert.deepEqual(columns.at(-1), { date: "2026-12-22", correct: 1, wrong: 0 });
  assert.deepEqual(columns.at(-2), { date: "2026-12-21", correct: 0, wrong: 1 });
  assert.equal(columns.reduce((n, c) => n + c.correct + c.wrong, 0), 2);
  assert.ok(answerColumns(rows, "6m", "2026-12-22", "2026-12-22").every((c) => c.date.length === 7));
  assert.equal(chartPeriodOf("day"), "7d");
  assert.equal(chartPeriodOf("all"), "30d");
});
test("disciplinas com taxas próximas não se cobrem na régua", () => {
  const marks = rulerMarks([{ subject: "B", accuracy: 51 }, { subject: "A", accuracy: 50 }, { subject: "C", accuracy: 80 }, { subject: "D", accuracy: 50 }]);
  assert.deepEqual(marks.map((m) => [m.subject, m.row]), [["A", 0], ["D", 1], ["B", 2], ["C", 0]]);
});
