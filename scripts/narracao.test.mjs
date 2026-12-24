import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import catalog from "../src/data/narracao.json";
import { narrationKey, narrationText, narrationTracks } from "../src/lib/narration.ts";
import { partesDaMateria, pedidos } from "./gerar-narracao.mjs";

const MATERIAS = ["port", "rl", "info", "acre", "const", "dadm", "penal", "leginst", "contabilidade", "estatistica", "arquivologia", "ti", "analise", "adm"];

test("narração: o texto falado sai sem marcação, com pausas e abreviações por extenso", () => {
  assert.equal(narrationText('<h3>Posse × exercício</h3><p>Veja o art. 14, § 2º da <b>LC 39/1993</b></p><details class="info"><p>nota</p></details><svg><text>x</text></svg>'),
    "Posse versus exercício.\nVeja o artigo 14, parágrafo 2º da Lei Complementar 39/1993.");
  assert.equal(narrationText("<table><tr><td>Posse</td><td>30 dias</td></tr></table>"), "Posse; 30 dias.");
});

test("narração: toca só quando todas as partes têm áudio e o texto não mudou", () => {
  const a = "<p>Primeira parte.</p>", b = "<p>Segunda parte.</p>", key = (html) => narrationKey(narrationText(html));
  const from = { voz: "v", base: "/audio", faixas: [key(a)] };
  assert.deepEqual(narrationTracks([a], from), [`/audio/v/${key(a)}.mp3`]);
  assert.equal(narrationTracks([a, b], from), null);
  assert.equal(narrationTracks(["<p>Primeira parte mudou.</p>"], from), null);
  assert.equal(narrationTracks(undefined, from), null);
});

test("narração: todas as aulas cabem em pedidos do Google e não perdem texto", () => {
  const vistos = new Map();
  for (const id of MATERIAS) for (const part of partesDaMateria(id)) {
    assert.ok(part.text, `${id}: ${part.parte}`);
    assert.doesNotMatch(part.text, /<\/?[a-z]|&[a-z]+;/i, `${id}: ${part.parte}`);
    const envio = pedidos(part.text);
    assert.ok(envio.every((t) => Buffer.byteLength(t) <= 4500));
    assert.equal(envio.join("").replace(/\s/g, ""), part.text.replace(/\s/g, ""));
    if (vistos.has(part.key)) assert.equal(vistos.get(part.key), part.text);
    vistos.set(part.key, part.text);
  }
});

test("narração: todo áudio do catálogo existe", () => {
  for (const key of catalog.faixas) assert.ok(existsSync(new URL(`../public${catalog.base}/${catalog.voz}/${key}.mp3`, import.meta.url)), key);
});
