import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import catalog from "../src/data/narracao.json";
import { narrationKey, narrationText, narrationVoices } from "../src/lib/narration.ts";
import { partesDaMateria } from "./gerar-narracao.mjs";

const MATERIAS = ["port", "rl", "info", "acre", "const", "dadm", "penal", "leginst", "contabilidade", "estatistica", "arquivologia", "ti", "analise", "adm"];

test("narração: o texto falado sai sem marcação, com pausas e abreviações por extenso", () => {
  assert.equal(narrationText('<h3>Posse × exercício</h3><p>Veja o art. 14, § 2º da <b>LC 39/1993</b></p><details class="info"><p>nota</p></details><svg><text>x</text></svg>'),
    "Posse vérsus exercício.\nVeja o artigo 14, parágrafo 2º da Lei Complementar 39 de 1993.");
  assert.equal(narrationText("<p>➡️ Adicional de 1/3 (CF, art. 7º) = <b>férias</b> + abono</p>"), "Adicional de um terço (Constituição Federal, artigo 7º) igual a férias mais abono.");
  assert.equal(narrationText("<p>Zelo no IML e no PAD (art. 4º, XIV; art. 5º, IX), ex.: laudo</p>"), "zêlo no i eme éle e no pádi (artigo 4º, inciso 14; artigo 5º, inciso 9), por exemplo: laudo.");
  assert.equal(narrationText("<p>IP, CMV e inciso VI do século XIX: SO-CI-DI-VA-PLU na PC-AC em 01/06/2024 | scanner</p>"), "i pê, cê eme vê e inciso 6 do século 19: so ci di va plu na PC-AC em 1 de junho de 2024; escâner.");
  assert.equal(narrationText("<p>Em 10/01, pagou R$ 5 mil (Lei 13.869/19; Lei 7.960/89): 30+30</p>"), "Em 10 de janeiro, pagou 5 mil reais (Lei 13.869 de 2019; Lei 7.960 de 1989): 30 mais 30.");
  assert.equal(narrationText("<table><tr><td>Posse</td><td>30 dias</td></tr></table>"), "Posse; 30 dias.");
});

test("narração: toca só quando todas as partes têm áudio e o texto não mudou", () => {
  const a = "<p>Primeira parte.</p>", b = "<p>Segunda parte.</p>", key = (html) => narrationKey(narrationText(html));
  const from = { base: "/audio", vozes: [{ id: "v", nome: "V", faixas: [key(a), key(b)] }, { id: "w", nome: "W", faixas: [key(a)] }] };
  assert.deepEqual(narrationVoices([a], from).map((v) => v.tracks), [[`/audio/v/${key(a)}.mp3`], [`/audio/w/${key(a)}.mp3`]]);
  assert.deepEqual(narrationVoices([a, b], from).map((v) => v.id), ["v"]);
  assert.deepEqual(narrationVoices(["<p>Primeira parte mudou.</p>"], from), []);
  assert.deepEqual(narrationVoices(undefined, from), []);
});

test("narração: todas as aulas viram texto falado limpo, sem duas partes diferentes com a mesma chave", () => {
  const vistos = new Map();
  for (const id of MATERIAS) for (const part of partesDaMateria(id)) {
    assert.ok(part.text, `${id}: ${part.parte}`);
    assert.doesNotMatch(part.text, /<\/?[a-z]|&[a-z]+;/i, `${id}: ${part.parte}`);
    if (vistos.has(part.key)) assert.equal(vistos.get(part.key), part.text);
    vistos.set(part.key, part.text);
  }
});

test("narração: todo áudio do catálogo existe na voz em que está listado", () => {
  for (const { id, faixas } of catalog.vozes) for (const key of faixas) assert.ok(existsSync(new URL(`../public${catalog.base}/${id}/${key}.mp3`, import.meta.url)), `${id}: ${key}`);
});
