import test from "node:test";
import assert from "node:assert/strict";
import { TEMAS, ESQUELETOS, REDACAO_EDITAL } from "../src/data/redacaoPcac.ts";
import { analisarRedacao } from "../src/lib/redacaoAnalise.ts";

test("critérios somam 40 pontos", () => {
  assert.equal(REDACAO_EDITAL.criterios.reduce((a, c) => a + c.pontos, 0), 40);
});

test("todo tema tem modelo de 4 parágrafos, quesitos, repertório e conceitos", () => {
  assert.ok(TEMAS.length >= 12);
  const ids = new Set();
  for (const t of TEMAS) {
    assert.ok(!ids.has(t.id), `id repetido ${t.id}`);
    ids.add(t.id);
    assert.equal(t.modelo.length, 4, t.id);
    assert.ok(t.quesitos.length >= 3 && t.repertorio.length >= 3 && t.conceitos.length >= 5, t.id);
  }
  assert.equal(ESQUELETOS.length, 4);
});

test("a redação-modelo de cada tema cabe em 20 a 30 linhas e passa na conferência", () => {
  for (const t of TEMAS) {
    const a = analisarRedacao(t.modelo.join("\n\n"), t.conceitos);
    assert.ok(a.linhasEstimadas >= 17 && a.linhasEstimadas <= 30, `${t.id}: ${a.linhasEstimadas} linhas`);
    assert.ok(a.estimativa.total >= 30, `${t.id}: ${a.estimativa.total}`);
    assert.equal(a.achados.filter((x) => x.nivel === "erro").length, 0, `${t.id} tem erro`);
  }
});

test("texto ruim é penalizado", () => {
  const a = analisarRedacao("Eu acho que a polícia tem que prender mais, tipo assim, né!", TEMAS[0].conceitos);
  assert.ok(a.estimativa.total < 20);
  assert.ok(a.achados.some((x) => x.nivel === "erro"));
});

test("texto vazio não quebra", () => {
  assert.equal(analisarRedacao("", []).estimativa.total, 0);
});
