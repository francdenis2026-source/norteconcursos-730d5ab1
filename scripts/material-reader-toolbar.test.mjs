import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (name) => readFileSync(new URL("../" + name, import.meta.url), "utf8");
const route = read("src/routes/dashboard/library.$slug.tsx");
const audio = read("src/components/study/MaterialAudio.tsx");
const toc = read("src/components/library/ReadingToc.tsx");
const portuguese = read("src/components/library/PortugueseStudyReading.tsx");
const css = read("src/styles/material-reader-toolbar.css");

test("biblioteca: áudio e índice ficam na barra, não no corpo da leitura", () => {
  const body = route.slice(route.indexOf("const MaterialBody"), route.indexOf("export const Route"));
  assert.doesNotMatch(body, /<MaterialAudio|<MaterialPrintButton|<ReadingToc/);
  assert.match(body, /<PortugueseStudyReading[^>]*externalIndex/);
  assert.match(route, /lr-bar--unified[\s\S]*?\{readingControls\}[\s\S]*?<\/header>/);
  assert.match(route, /fm\.focus && readingControls/);
  assert.match(route, /compact host=\{audioHost\}/);
  assert.match(route, /targetRef=\{sheetRef\}/);
  assert.equal((route.match(/<MaterialAudio\b/g) ?? []).length, 1);
});

test("índice não duplica o painel de Português; abre seções recolhidas", () => {
  assert.match(portuguese, /!externalIndex && !indexOpen/);
  assert.match(portuguese, /!externalIndex && <nav/);
  assert.match(toc, /aria-label="Índice do material"/);
  assert.match(toc, /node instanceof HTMLDetailsElement\) node.open = true/);
  assert.match(toc, /prefers-reduced-motion/);
});

test("controles compactos preservam áudio, PDF, navegação por teclado e modo foco", () => {
  assert.match(audio, /createPortal\(controls, host\)/);
  assert.match(audio, /speechSynthesis\.pause\(\)/);
  assert.match(audio, /speechSynthesis\.resume\(\)/);
  assert.match(audio, /aria-label="Velocidade da leitura"/);
  assert.match(audio, /aria-label="Parar áudio"/);
  assert.match(css, /flex-wrap: wrap/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /\.nc-audio--compact[\s\S]*?margin: 0 !important/);
});

test("ouvir e imprimir compactos são ícones com nomes acessíveis; roteiro usa o mesmo cabeçalho", () => {
  const print = read("src/components/study/MaterialPrint.tsx");
  const topic = read("src/components/dashboard/TopicTheory.tsx");
  const topicCss = read("src/styles/topic-audio-toolbar.css");
  assert.match(audio, /compact \? <Volume2/);
  assert.match(audio, /aria-label=\{status === "done" \? "Ouvir de novo" : "Ouvir o material"\}/);
  assert.match(print, /aria-label="Imprimir ou salvar como PDF"/);
  assert.match(print, /!compact && <span>Imprimir \/ PDF<\/span>/);
  const toolbar = topic.slice(topic.indexOf('<div className="tst-tools">'), topic.indexOf('{backTo !== null &&'));
  assert.match(toolbar, /<MaterialAudio\s+compact/);
  assert.match(toolbar, /<MaterialPrintButton\s+compact/);
  assert.equal((topic.match(/<MaterialAudio\b/g) ?? []).length, 1);
  assert.match(topicCss, /\.tst-tools > \.nc-audio--compact/);
  assert.doesNotMatch(topicCss, /\.tst-page > \.nc-audio/);
});
