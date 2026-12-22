import test from "node:test";
import assert from "node:assert/strict";
import { friendlyFirstName, streakWeek } from "../src/lib/streakWeek.ts";

const marks = (...args) => streakWeek(...args).map((d) => (d.done ? "x" : "-")).join("");

test("a semana termina hoje e marca só os dias da sequência", () => {
  const week = streakWeek("2026-12-22", 2, "2026-12-22");
  assert.equal(week.map((d) => d.letter).join(""), "QQSSDST");
  assert.equal(marks("2026-12-22", 2, "2026-12-22"), "-----xx");
  assert.equal(week.at(-1).today, true);
  assert.equal(marks("2026-12-22", 0), "-------");
  assert.equal(marks("2026-12-22", 40), "xxxxxxx");
});
test("último acesso anterior a hoje não marca hoje, e a virada do ano é respeitada", () => {
  assert.equal(marks("2026-12-22", 2, "2026-12-20"), "---xx--");
  assert.equal(marks("2027-01-01", 3), "----xxx");
});
test("nome gravado em maiúsculas vira nome próprio", () => {
  assert.equal(friendlyFirstName("  FEIJÓ DA SILVA"), "Feijó");
  assert.equal(friendlyFirstName(""), "");
});
