import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
const { AGRAVANTES, ATENUANTES, CIRCUNSTANCIAS, CRIME_GROUPS, challenge, crimeRef, linkedLaws, newCase, penalCase, toggleCause } = await import("../src/lib/penalCase.ts");
const { CRIMES } = await import("../src/lib/penalCalc.ts");

const run = (id, patch = {}) => penalCase({ ...newCase(id, "2026-01-10"), ...patch });
const has = (r, name) => r.institutes.find((i) => i.name === name).ok;

test("todo crime do catálogo está em um grupo, uma única vez, e tem artigo", () => {
  const listed = CRIME_GROUPS.flatMap((g) => g.crimes);
  assert.deepEqual([...listed].sort(), CRIMES.map((c) => c.id).sort());
  for (const id of listed) assert.ok(crimeRef(id)?.art, id);
});

test("as três fases somam circunstâncias, agravantes e causas", () => {
  const r = run("cp157", { circ: ["culpabilidade", "motivos"], agr: ["reincidencia"], causes: { "157-2": { num: 1, den: 3 } } });
  assert.equal(r.base, 2520); // 6 anos + 2/8 de 4 anos
  assert.equal(r.second, 2940); // + 1/6
  assert.equal(r.final, 3920); // + 1/3
  assert.equal(r.regime.regime, "Fechado");
});

test("comportamento da vítima não aumenta a pena", () => {
  assert.ok(CIRCUNSTANCIAS.find((c) => c.id === "vitima").off);
  assert.equal(run("cp155", { circ: ["vitima"] }).final, 360);
});

test("atenuante não leva a pena abaixo do mínimo e a tela explica (Súmula 231)", () => {
  const r = run("cp155", { atn: ["confissao"] });
  assert.equal(r.second, 360);
  assert.match(r.notes.join(" "), /Súmula 231/);
});

test("reincidente genérico em crime hediondo não recebe fração inventada", () => {
  const r = run("cp213", { agr: ["reincidencia"] });
  if (r.rec.id === "manual") {
    assert.equal(r.category, null);
    assert.equal(r.progression, null);
  } else assert.ok(r.category);
  assert.equal(penalCase({ ...newCase("manual", "2026-01-10") }).category, null);
});

test("reincidência afasta os acordos e a violência afasta o ANPP", () => {
  assert.equal(has(run("cp155"), "Suspensão do processo"), true);
  assert.equal(has(run("cp155", { agr: ["reincidencia"] }), "Suspensão do processo"), false);
  assert.equal(has(run("cp155"), "Acordo de não persecução penal"), true);
  assert.equal(has(run("cp155", { agr: ["reincidencia"] }), "Acordo de não persecução penal"), false);
  assert.equal(has(run("cp157"), "Acordo de não persecução penal"), false);
});

test("causa de aumento entra na pena mínima da suspensão do processo (Súmula 243/STJ)", () => {
  assert.equal(run("cp155").lowest, 360);
  const up = run("cp155").causes.find((c) => c.kind === "up");
  assert.equal(has(run("cp155", { causes: { [up.id]: up.options[0] } }), "Suspensão do processo"), false);
});

test("ameaça contra a mulher não admite transação", () => {
  assert.equal(has(run("cp147"), "Transação penal"), true);
  assert.equal(has(run("cp147", { agr: ["domestica"] }), "Transação penal"), false);
});

test("tráfico privilegiado deixa de ser equiparado a hediondo (LEP, art. 112, § 5º)", () => {
  assert.equal(run("d33").policy.classification, "equiparado");
  const r = run("d33", { causes: { "d33-4": { num: 2, den: 3 } } });
  assert.equal(r.special, false);
  assert.equal(r.final, 600);
  assert.equal(r.category.id, "base"); // regra geral da LEP com a redação de 2026: 1/6
});

test("perda do cargo: 1 ano no crime funcional, mais de 4 anos nos demais (CP, art. 92, I)", () => {
  assert.equal(run("cp312").jobLoss, true);
  assert.equal(run("cp155").jobLoss, false);
  assert.equal(run("cp157").jobLoss, true);
  assert.equal(run("cp155", { agr: ["cargo"] }).jobLoss, true);
});

test("pena digitada inválida não quebra a janela", () => {
  assert.equal(penalCase({ ...newCase("manual", "2026-01-10"), manualMin: { anos: 9, meses: 0, dias: 0 } }), null);
  assert.equal(run("cp155", { inicio: "" }).progression, null);
});

test("causas do mesmo parágrafo se excluem", () => {
  const a = toggleCause({}, "157-2a", { num: 2, den: 3 });
  const b = toggleCause(a, "157-2b", { num: 1, den: 1 });
  assert.deepEqual(Object.keys(b), ["157-2b"]);
  assert.deepEqual(toggleCause(b, "157-2b", { num: 1, den: 1 }), {});
});

test("o desafio tem sempre uma resposta certa, sem alternativa repetida, em todos os temas", () => {
  for (let kind = 0; kind < 5; kind++) for (let seed = 1; seed < 400; seed++) {
    const c = challenge(seed, "2026-01-10", kind);
    assert.ok(c.answer >= 0 && c.options.length >= 2, `${kind}/${seed}`);
    assert.equal(new Set(c.options).size, c.options.length, c.question);
    assert.ok(!/undefined|NaN|: \?/.test(JSON.stringify(c)), c.question);
  }
});

test("toda lei ligada existe na biblioteca", () => {
  const known = readFileSync("src/lib/legalLibrary.ts", "utf8");
  const slugs = new Set(CRIMES.flatMap((c) => [...linkedLaws(c.id, true), crimeRef(c.id), ...run(c.id).institutes.map((i) => i.ref)]).map((l) => l.slug));
  for (const slug of slugs) assert.ok(known.includes(`"${slug}"`) || known.includes(`${slug}:`), slug);
  assert.equal(new Set([...CIRCUNSTANCIAS, ...AGRAVANTES, ...ATENUANTES].map((m) => m.id)).size, CIRCUNSTANCIAS.length + AGRAVANTES.length + ATENUANTES.length);
});
