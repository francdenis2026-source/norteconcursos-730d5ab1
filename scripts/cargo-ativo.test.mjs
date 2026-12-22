import test from "node:test";
import assert from "node:assert/strict";
import { cargoAtivo } from "../src/lib/cargoAtivo.ts";
import { PC_AC_VERTICAL_CARGO_SUMMARY } from "../src/data/pcAcVerticalCargoSummary.ts";

test("cada cargo da PC-AC é reconhecido pelo próprio nome", () => {
  for (const { id, label } of PC_AC_VERTICAL_CARGO_SUMMARY) assert.equal(cargoAtivo("Polícia Civil do Acre", label), id);
});
test("sem concurso ativado, ou de outro órgão, não há cargo", () => {
  assert.equal(cargoAtivo(null, null), null);
  assert.equal(cargoAtivo("PC-AC 2026", ""), null);
  assert.equal(cargoAtivo("Polícia Civil do Paraná", "Delegado de Polícia"), null);
  assert.equal(cargoAtivo("PC/AC", "Oficial Investigador de Polícia"), "investigador");
});
