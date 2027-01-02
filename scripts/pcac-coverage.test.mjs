import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { alignArquivologia } from '../src/data/arquivologiaInvestigador.ts';
import { topicOfQuestion, pointOfQuestion } from '../src/lib/studyPoints.ts';

const rows = JSON.parse(fs.readFileSync(new URL('./fixtures/pcac-coverage-originals.json', import.meta.url)));
const content = alignArquivologia(JSON.parse(fs.readFileSync(new URL('../src/data/estudoPcAcConteudo.json', import.meta.url))));
const lessons = new Map();
for (const s of content.subjects) for (const t of s.topics ?? []) lessons.set(t.id, [s.id, t]);
for (const t of content.topics) lessons.set(t.id, ['estatistica', t]);

test('questões autorais têm cinco opções distintas e cobertura das 14 disciplinas', () => {
  const subjects = new Set(), stems = new Set();
  for (const [id, point, stem, correct, wrong, explanation] of rows) {
    assert.ok(lessons.has(id), id);
    subjects.add(lessons.get(id)[0]);
    assert.equal(wrong.length, 4);
    assert.equal(new Set([correct, ...wrong]).size, 5);
    assert.ok(!stems.has(stem) && explanation.length > 25);
    stems.add(stem);
  }
  assert.equal(subjects.size, 14);
});
test('pontos e aulas reconhecidos pelo painel', () => {
  for (const [id, point] of rows) {
    const [lid, lesson] = lessons.get(id);
    const labels = [point ?? lesson.nome, lesson.nome];
    const mapped = topicOfQuestion(lid, 'new', labels);
    if (mapped) assert.equal(mapped, id);
    if (point) assert.equal(pointOfQuestion(id, 'new', labels)?.nome, point);
  }
});
test('migração corresponde ao catálogo autoral', () => {
  execFileSync(process.execPath, ['--import', './scripts/alias.mjs', 'scripts/build-pcac-coverage.mjs', '--check']);
});
