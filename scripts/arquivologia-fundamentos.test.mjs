import { test } from "node:test";
import assert from "node:assert/strict";
import { alignArquivologia } from "../src/data/arquivologiaInvestigador.ts";
import { ARQUIVOLOGIA_CARDS } from "../src/data/visualArquivologia.ts";
import { ARQ_FUNDAMENTOS_TEORIA, ARQ_FUNDAMENTOS_COMPLEMENTOS } from "../src/data/arquivologiaFundamentos.ts";

test("Fundamentos: corrige o item do edital e o órgão central do SINAR", () => {
  const data = { subjects: [{ id: "arquivologia", topics: [
    { id: "arq_conc", item: "3.1", teoria: "<p>Arquivo Nacional (órgão central)</p>" },
    { id: "arq_ciclo", teoria: "<p>Original</p>" },
  ] }] };
  const [topic, other] = alignArquivologia(data).subjects[0].topics;
  assert.equal(topic.item, "1");
  assert.equal(topic.teoria, ARQ_FUNDAMENTOS_TEORIA);
  assert.match(topic.teoria, /CONARQ.{0,160}art\. 11/);
  assert.doesNotMatch(topic.teoria, /Arquivo Nacional \(órgão central/);
  assert.equal((topic.teoria.match(/<h3>/g) || []).length, 6);
  assert.match(other.teoria, /Três idades/);
  assert.equal(other.item, "2");
});
test("Fundamentos: preserva os cinco IDs das peças anteriores e acrescenta seis", () => {
  const cards = ARQUIVOLOGIA_CARDS.filter(c => c.topic === "arq_conc");
  assert.equal(cards.length, 11);
  assert.equal(new Set(ARQUIVOLOGIA_CARDS.map(c => c.id)).size, ARQUIVOLOGIA_CARDS.length);
  for (const name of ["mapa", "postit", "caderno", "resumo", "ficha"]) {
    assert.ok(cards.some(c => c.id === "nc-arq-pcac-conc-" + name));
  }
  assert.equal(ARQ_FUNDAMENTOS_COMPLEMENTOS.length, 6);
  assert.ok(ARQ_FUNDAMENTOS_COMPLEMENTOS.every(c => c.generatedWith === "gpt" && c.body?.length));
});

test("Ciclo documental: preserva cinco peças e acrescenta seis, com destinação não obrigatória", () => {
  const cards = ARQUIVOLOGIA_CARDS.filter(c => c.topic === "arq_ciclo");
  assert.equal(cards.length, 11);
  assert.equal(new Set(ARQUIVOLOGIA_CARDS.map(c => c.id)).size, ARQUIVOLOGIA_CARDS.length);
  assert.ok(cards.some(c => c.id === "nc-arq-ciclo-fluxograma" && c.image));
  const data = { subjects: [{ id: "arquivologia", topics: [{ id: "arq_ciclo", teoria: "Original" }] }] };
  const topic = alignArquivologia(data).subjects[0].topics[0];
  assert.match(topic.teoria, /recolhimento também pode ocorrer diretamente/);
  assert.match(topic.teoria, /prazos legais/);
});
