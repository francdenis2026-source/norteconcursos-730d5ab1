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
