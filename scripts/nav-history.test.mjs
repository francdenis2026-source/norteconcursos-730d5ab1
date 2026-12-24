import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { panelUp, recordVisit, stepsBack } from "../src/lib/navHistory.ts";

test("previous screen is the entry one step back; without a known entry there is none", () => {
  recordVisit(1, "/dashboard/material");
  recordVisit(2, "/dashboard/library/lei-x?back=1");
  assert.equal(stepsBack(2), 1);
  assert.equal(stepsBack(0), 0);
  assert.equal(stepsBack(1), 0); // entrada 0 nunca foi registrada
});
test("login and checkout are never a back target, public pages are", () => {
  recordVisit(5, "/auth");
  recordVisit(6, "/dashboard/disciplinas");
  assert.equal(stepsBack(6), 0);
  recordVisit(7, "/desafio-diario");
  recordVisit(8, "/dashboard/ranking");
  assert.equal(stepsBack(8), 1);
  recordVisit(9, "//evil.example");
  recordVisit(10, "/dashboard/errors");
  assert.equal(stepsBack(10), 0);
});
test("repeated entries of the same address are skipped", () => {
  recordVisit(20, "/dashboard/material");
  recordVisit(21, "/dashboard/ctb");
  recordVisit(22, "/dashboard/ctb");
  assert.equal(stepsBack(22), 2);
});
test("back arrows of full-window areas use the real history instead of a fixed link to the panel", () => {
  for (const [file, cls] of [["src/components/dashboard/InvestigadorPanel.tsx", "pnl-home"], ["src/routes/dashboard/material.tsx", "mtp-home"], ["src/routes/dashboard/ctb.tsx", "ct-back"]]) {
    const source = readFileSync(new URL("../" + file, import.meta.url), "utf8");
    assert.match(source, new RegExp(`<SmartBackLink [^>]*className="[^"]*${cls}`), file);
  }
});

test("painel de estudo: Voltar sobe da aula à disciplina, dela ao menu, e o menu sai do painel sem cair de novo na aula", () => {
  const panel = "/dashboard/painel-investigador";
  assert.deepEqual(panelUp(`${panel}?d=arquivologia&a=arq_conc&s=2#x`), { d: "arquivologia" });
  assert.deepEqual(panelUp(`${panel}?d=arquivologia`), { d: undefined });
  assert.equal(panelUp(panel), null);
  assert.equal(panelUp("/dashboard/material?d=x"), null);
  [["/dashboard/material"], [panel], [`${panel}?d=x`], [`${panel}?d=x&a=y`], [`${panel}?d=x`], [panel]].forEach(([href], i) => recordVisit(30 + i, href));
  assert.equal(stepsBack(35), 5);
});
