import test from "node:test";
import assert from "node:assert/strict";
import { buildRoadmap } from "../src/lib/cronogramaRoadmap.ts";

const cfg = (weeklyHours = 15) => ({
  discs: [
    { id: "a", nome: "Penal", peso: 2, topicos: Array.from({ length: 40 }, (_, i) => ({ id: `a${i}`, t: `t${i}` })) },
    { id: "b", nome: "Português", peso: 1, topicos: Array.from({ length: 20 }, (_, i) => ({ id: `b${i}`, t: `t${i}` })) },
  ],
  days: [1, 2, 3, 4, 5, 6], startTime: "19:00", weeklyHours, simulado: true, essay: true,
});

test("com prova futura, a trilha vai de hoje até a prova e inclui redação e todas as disciplinas", () => {
  const r = buildRoadmap(cfg(), {}, "2027-02-28", "2026-12-22");
  assert.equal(r.mode, "prova");
  assert.equal(r.daysLeft, 68);
  assert.equal(r.phases[0].start, "2026-12-22");
  assert.equal(r.phases.at(-1).key, "revisao");
  assert.equal(r.phases.at(-1).end, "2027-02-27");
  assert.equal(r.disciplines.length, 2);
  assert.ok(r.weekly.essayMin > 0 && r.weekly.simuladoMin > 0);
});

test("se as horas não bastam, sugere o ritmo necessário", () => {
  const r = buildRoadmap(cfg(5), {}, "2027-02-28", "2026-12-22");
  assert.equal(r.fits, false);
  assert.ok(r.requiredWeeklyHours > 5);
});

test("prova já realizada ou sem data: ciclos de longo prazo com estimativa", () => {
  for (const exam of [null, "2026-01-10"]) {
    const r = buildRoadmap(cfg(), {}, exam, "2026-12-22");
    assert.equal(r.mode, "longo-prazo");
    assert.ok(r.weeksToFinish >= 1 && r.phases.length >= 1);
    assert.ok(r.endDate > "2026-12-22");
  }
});

test("conteúdo concluído reduz o que falta", () => {
  const full = buildRoadmap(cfg(), {}, null, "2026-12-22");
  const done = buildRoadmap(cfg(), Object.fromEntries(Array.from({ length: 20 }, (_, i) => [`b${i}`, { video: true, pdf: true, podcast: false, qtde: 5, acertos: 4, revPdf: false, revQuestoes: false }])), null, "2026-12-22");
  assert.ok(done.remainingTopics < full.remainingTopics);
});
