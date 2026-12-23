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

test("Gestão documental: seis subitens, métodos e autorização de eliminação", () => {
  const data = { subjects: [{ id: "arquivologia", topics: [{ id: "arq_gest", item: "3.3", teoria: "Original" }] }] };
  const topic = alignArquivologia(data).subjects[0].topics[0];
  assert.equal(topic.item, "3");
  for (let i = 1; i <= 6; i++) assert.match(topic.teoria, new RegExp("<h3>3\\." + i + " "));
  assert.match(topic.teoria, /56 → 34 → 12/);
  assert.match(topic.teoria, /art\. 9º da Lei 8\.159\/1991 exige autorização/);
  assert.match(topic.teoria, /não prazos legais/);
  const cards = ARQUIVOLOGIA_CARDS.filter(c => c.topic === "arq_gest");
  assert.equal(cards.length, 15);
  for (const name of ["mapa", "postit", "caderno", "resumo", "ficha"]) assert.ok(cards.some(c => c.id === "nc-arq-pcac-gest-" + name));
  assert.equal(new Set(ARQUIVOLOGIA_CARDS.map(c => c.id)).size, ARQUIVOLOGIA_CARDS.length);
  assert.ok(cards.filter(c => c.id.startsWith("nc-arq-gest-")).every(c => c.generatedWith === "gpt" && (c.body?.length || c.image)));
});

test("Preservação: teoria dos itens 4.1–4.2 e nove novas peças vinculadas", () => {
  const data = { subjects: [{ id: "arquivologia", topics: [{ id: "arq_pres", item: "3.4", teoria: "Material anterior" }] }] };
  const topic = alignArquivologia(data).subjects[0].topics[0];
  assert.equal(topic.item, "4");
  assert.match(topic.teoria, /item 4\.1/);
  assert.match(topic.teoria, /item 4\.2/);
  assert.match(topic.teoria, /Conservação interventiva/);
  assert.match(topic.teoria, /não existe um par universal/);
  assert.match(topic.teoria, /não autoriza eliminação/);
  const cards = ARQUIVOLOGIA_CARDS.filter(c => c.topic === "arq_pres");
  assert.equal(cards.length, 14);
  for (const name of ["mapa", "postit", "caderno", "resumo", "ficha"]) assert.ok(cards.some(c => c.id === "nc-arq-pcac-pres-" + name));
  assert.equal(new Set(ARQUIVOLOGIA_CARDS.map(c => c.id)).size, ARQUIVOLOGIA_CARDS.length);
  assert.ok(cards.filter(c => c.id.startsWith("nc-arq-pres-")).every(c => c.generatedWith === "gpt" && (c.body?.length || c.image)));
});
