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

const law = (id) => { const c = CRIMES.find((x) => x.id === id); return [c.min.anos, c.max.anos]; };

test("leis de 2026 entram com a pena da publicação oficial", () => {
  assert.deepEqual(law("af2"), [20, 40]); // Lei 15.358, art. 2º
  assert.deepEqual(law("af3"), [12, 20]); // Lei 15.358, art. 3º
  assert.deepEqual(law("cp121b"), [20, 40]); // Lei 15.384
  assert.deepEqual(law("cp155c"), [4, 10]); // Lei 15.517
  assert.deepEqual([law("eca240"), law("eca241b"), law("eca241c")], [[4, 10], [3, 6], [3, 5]]); // Lei 15.487
});

test("todo crime calcula, com mínimo menor que o máximo, e usa artigo no formato da biblioteca", () => {
  assert.equal(new Set(CRIMES.map((c) => c.id)).size, CRIMES.length);
  for (const c of CRIMES) {
    const r = run(c.id);
    assert.ok(r && r.minD > 0 && r.minD < r.maxD, c.id);
    assert.ok(r.category && r.progression, c.id);
    assert.match(c.law.art, /^art-\d+(-[a-z])?$/, c.id);
    assert.ok(!/undefined/.test(c.label), c.label);
  }
});

test("facção: hediondo, sem livramento e sem acordo", () => {
  for (const id of ["af2", "af3"]) {
    const r = run(id);
    assert.equal(r.policy.classification, "hediondo");
    assert.equal(r.paroleOk, false);
    assert.equal(r.category.id, "v");
    assert.equal(has(r, "Livramento condicional"), false);
    assert.equal(has(r, "Fiança"), false);
  }
  assert.equal(run("cp288a").category.id, "vic");
});

test("feminicídio tem hipótese própria de progressão e veda o livramento", () => {
  const r = run("cp121a");
  assert.equal(r.category.id, "vid");
  assert.equal(r.paroleOk, false);
  assert.equal(run("cp157m").category.id, "via");
});

test("crimes do ECA e da pessoa idosa ficam fora da Lei 9.099", () => {
  for (const id of ["eca232", "eca244b", "id96", "id102", "hb25"]) {
    assert.equal(has(run(id), "Transação penal"), false, id);
    assert.equal(has(run(id), "Suspensão do processo"), false, id);
  }
  assert.equal(has(run("cp319"), "Transação penal"), true);
});

test("racismo não prescreve, não tem fiança nem ANPP", () => {
  const r = run("ra2a");
  assert.equal(r.imprescriptible, true);
  assert.equal(has(r, "Fiança"), false);
  assert.equal(has(r, "Acordo de não persecução penal"), false);
});

test("crime culposo e crime de atentado não têm tentativa", () => {
  const tries = (id) => run(id).causes.some((c) => c.id === "tentativa");
  for (const id of ["cp121c", "ct302", "cp359m", "cp352", "cp319a"]) assert.equal(tries(id), false, id);
  assert.equal(tries("cp155"), true);
});

test("culposo aceita pena alternativa; com embriaguez no trânsito, não (CTB, art. 312-B)", () => {
  assert.equal(has(run("ct302"), "Penas restritivas de direitos"), true);
  assert.equal(has(run("ct302a"), "Penas restritivas de direitos"), false);
});

test("associação para o tráfico não é hedionda, mas exige 2/3 para o livramento", () => {
  const r = run("d35");
  assert.equal(r.special, false);
  assert.equal(r.paroleRule.id, "doistercos");
  assert.equal(has(r, "Fiança"), false);
  assert.equal(has(r, "Suspensão da pena (sursis)"), false);
  assert.equal(run("d33", { causes: { "d33-4": { num: 2, den: 3 } } }).paroleRule.id, "terco");
});

test("crime funcional tem o aumento do art. 327, § 2º, e avisa sobre reparar o dano", () => {
  for (const id of ["cp312", "cp316", "cp319"]) assert.ok(run(id).causes.some((c) => c.id === "327-2"), id);
  assert.match(run("cp316").rec.note, /reparar o dano/);
});

test("abuso de autoridade: perda do cargo só na reincidência (Lei 13.869, art. 4º)", () => {
  assert.equal(run("ab9").jobLoss, false);
  assert.equal(run("ab9", { agr: ["reincidencia"] }).jobLoss, true);
  assert.equal(run("to1").jobLoss, true);
});

test("a LEP aparece como regra de cumprimento em todos os crimes", () => {
  for (const c of CRIMES) assert.ok(linkedLaws(c.id, false).some((l) => l.slug === "lep"), c.id);
});

test("todo crime da lista tem explicação, caso prático e penalidades na janela (i)", async () => {
  const { PENAL_SCENARIOS } = await import("../src/data/penalScenarios.ts");
  const { PENAL_STORIES } = await import("../src/data/penalStories.ts");
  for (const c of CRIMES) {
    const story = PENAL_SCENARIOS[c.id]?.story ?? PENAL_STORIES[c.id];
    assert.ok(story && story.length > 45, `sem caso prático: ${c.id}`);
    assert.ok(PENAL_SCENARIOS[c.id]?.key ?? c.note, `sem explicação: ${c.id}`);
  }
  for (const id of Object.keys(PENAL_STORIES)) assert.ok(CRIMES.some((c) => c.id === id), `caso sem crime: ${id}`);
  assert.equal(new Set(Object.values(PENAL_STORIES)).size, Object.keys(PENAL_STORIES).length);
});

test("o guia de prisão e liberdade está completo e os rótulos da calculadora têm balão", async () => {
  const { PENAL_GUIDE } = await import("../src/data/penalGuide.ts");
  const { findTerm, annotate } = await import("../src/lib/glossary.ts");
  for (const t of PENAL_GUIDE) assert.ok(t.when.length > 1 && t.refs.length && [t.what, t.how, t.example, t.trap].every((x) => x.length > 40), t.id);
  assert.equal(new Set(PENAL_GUIDE.map((t) => t.id)).size, PENAL_GUIDE.length);
  for (const term of ["livramento condicional", "progressão de regime", "regime inicial", "regime fechado", "regime semiaberto", "regime aberto", "réu primário", "reincidência", "reclusão", "detenção", "agravante", "atenuante", "causa de aumento", "causa de diminuição", "circunstâncias judiciais", "pena-base", "prescrição", "remição", "detração", "fiança", "saída temporária", "sursis", "penas restritivas de direitos", "perda do cargo público", "crime hediondo", "equiparado a hediondo", "indulto", "acordo de não persecução penal", "suspensão condicional do processo"]) assert.ok(findTerm(term), `sem verbete: ${term}`);
  assert.equal(annotate("O motivo primário do texto.", { discipline: "Direito Penal" }).some((p) => p.entry), false);
});
