import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const laws = readFileSync(new URL("../src/components/library/PcAcEditalLaws.tsx", import.meta.url), "utf8");

test("leis do edital seguem só o cargo ativado, sem seletor nem lista de cargos", () => {
  assert.match(laws, /useCargoAtivo\(user\?\.id\)/);
  assert.match(laws, /cargo \? `para \$\{cargo\}` : "no edital"/);
  assert.doesNotMatch(laws, /<select|setCargo|pel-chips|"todos"/);
});
