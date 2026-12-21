import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { lessonSections } from "../src/lib/lessonSections.ts";

test("outline preserves source lesson HTML and indexes every section, including repeated headings", () => {
  const html = "<p>Em uma frase: conceito.</p><h2>Conceitos</h2><p>Texto.</p><h3>Exemplos</h3><p>A</p><h3>Exemplos</h3><p>B</p>";
  const sections = lessonSections(html);
  assert.equal(sections.length, 4);
  assert.deepEqual(sections.map(s => s.index), [0,1,2,3]);
  assert.deepEqual(sections.map(s => s.label), ["Conceito inicial","Conceitos","Exemplos","Exemplos"]);
  assert.equal(sections.map(s => s.chunk).join(""), html);
  assert.equal(sections[2].tone, "example");
  assert.deepEqual(lessonSections(""), []);
});
test("lesson has one command bar and one outline; practice still uses the same topic and subject", () => {
  const read = path => readFileSync(new URL(path, import.meta.url), "utf8");
  const lesson = read("../src/components/dashboard/EstudoPcAcNativo.tsx");
  const bar = read("../src/components/dashboard/LessonCommandBar.tsx");
  assert.match(lesson, /<LessonCommandBar/);
  assert.match(lesson, /showOutline=\{false\}/);
  assert.doesNotMatch(lesson, /className="en-art-head"|className="en-lesson-outline"/);
  assert.match(lesson, /TopicPanel key=\{aberto.id\}/);
  assert.match(bar, /onClick=\{p.onTrain\}/);
  assert.match(lesson, /onTrain=\{\(\) => contentRef.current\?\.querySelector\("\.en-train-panel"\)/);
  assert.match(lesson, /className="en-train-panel"/);
  assert.match(bar, /onJump\(s.index\)/);
  assert.match(bar, /aria-expanded=\{detailsOpen\}/);
  assert.match(bar, /hidden=\{!detailsOpen\}/);
});

test("lesson scrollbars are hidden without disabling vertical reading or clipping table text", () => {
  const read = path => readFileSync(new URL(path, import.meta.url), "utf8");
  const css = read("../src/styles/lesson-command-bar.css");
  const lesson = read("../src/components/dashboard/EstudoPcAcNativo.tsx");
  assert.match(css, /scrollbar-width: none !important/);
  assert.match(css, /overflow-x: hidden !important;\s*overflow-y: auto !important/);
  assert.match(css, /\.en\[data-lesson\] \.en-main \{ overflow: visible !important/);
  assert.match(css, /table-layout: fixed !important/);
  assert.match(css, /overflow-wrap: anywhere !important/);
  assert.match(lesson, /tabIndex=\{aberto \? 0 : undefined\}/);
});
