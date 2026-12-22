import test from "node:test";
import assert from "node:assert/strict";
import { legalRubrics, splitTrailingRubric } from "../src/lib/legalRubric.ts";

test("the heading stored at the end of an article moves to the next one", () => {
  const units = [
    { id: "a", unit_key: "art-1", body_text: "Art. 1º - Não há crime sem lei anterior que o defina. (Redação dada pela Lei nº 7.209, de 11.7.1984)\n\nLei penal no tempo" },
    { id: "b", unit_key: "art-2", body_text: "Art. 2º - Ninguém pode ser punido por fato que lei posterior deixa de considerar crime." },
  ];
  const { titles, bodies } = legalRubrics(units);
  assert.equal(titles.get("b"), "Lei penal no tempo");
  assert.ok(bodies.get("a").endsWith("11.7.1984)"));
  assert.equal(bodies.has("b"), false);
});

test("normative text is never taken for a heading", () => {
  for (const body of [
    "Art. 1º Regra.\nPena - reclusão",
    "Art. 1º São direitos:\nI - a vida",
    "Art. 1º São direitos:\na) a vida",
    "Art. 1º Regra.\n§ 1º Outra regra",
    "Art. 1º O juiz poderá\nAplicar a pena de multa",
    "Art. 1º Regra.\nBrasília, 7 de dezembro de 1940",
    "Lugar do crime",
  ]) assert.deepEqual(splitTrailingRubric(body), { body });
});

test("the last article keeps its whole text", () => {
  const unit = { id: "z", unit_key: "art-9", body_text: "Art. 9 Regra.\nDisposições finais" };
  assert.equal(legalRubrics([unit]).bodies.size, 0);
});
