import { test } from "node:test";
import assert from "node:assert/strict";
import { stripQuestionEditorialHeader } from "../src/lib/questionEditorialHeader.ts";

test("remove somente os rótulos editoriais iniciais", () => {
  const stem = "Na teoria das três idades, o arquivo corrente é aquele que reúne documentos:";
  const input = "**Edital:** Arquivologia  \r\n**Subassunto:** teoria das três idades  \r\n**Dificuldade:** média  \r\n**Prioridade:** média-alta\r\n\r\n" + stem + "\n\nA) exemplo";
  assert.equal(stripQuestionEditorialHeader(input), stem + "\n\nA) exemplo");
});

test("preserva enunciados, textos de apoio e rótulos isolados", () => {
  for (const text of [
    "Edital: considere o documento apresentado.",
    "**Dificuldade:** média\nUma questão sobre arquivos.",
    "Texto-base:\n**Edital:** exemplo de documento\n\nJulgue o item.",
    "As fases da gestão documental são produção, utilização e destinação.",
  ]) assert.equal(stripQuestionEditorialHeader(text), text);
});

test("aceita rótulos sem negrito e mantém o restante", () => {
  assert.equal(stripQuestionEditorialHeader("Edital: Arquivologia\nSubassunto: arquivos\n\nJulgue o item."), "Julgue o item.");
});
