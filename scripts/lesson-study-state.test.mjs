import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { autoReadSeconds, studyState } from '../src/lib/lessonStudyState.ts';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('assunto com aula só fica estudado quando todas as partes foram lidas', () => {
  const t = { parts: 7, read: 0, questions: 68, done: 0 };
  assert.equal(studyState(t), 'new');
  assert.equal(studyState({ ...t, done: null }), 'new');
  assert.equal(studyState({ ...t, read: 2 }), 'doing');
  assert.equal(studyState({ ...t, done: 68 }), 'doing');
  assert.equal(studyState({ ...t, read: 7 }), 'done');
});

test('assunto sem aula depende das questões respondidas', () => {
  const t = { parts: 0, read: 0, questions: 5, done: 0 };
  assert.equal(studyState(t), 'new');
  assert.equal(studyState({ ...t, done: 3 }), 'doing');
  assert.equal(studyState({ ...t, done: 5 }), 'done');
  assert.equal(studyState({ ...t, questions: 0 }), 'new');
});

test('a leitura automática pede tempo proporcional ao texto, com piso e teto', () => {
  assert.equal(autoReadSeconds('curto'), 15);
  assert.equal(autoReadSeconds('palavra '.repeat(359) + 'fim'), 60);
  assert.equal(autoReadSeconds('palavra '.repeat(5000)), 120);
});

test('o leitor marca sozinho, exige chegar ao fim e deixa desmarcar', () => {
  const reader = read('src/components/dashboard/TopicTheory.tsx');
  const auto = read('src/hooks/useAutoRead.ts');
  assert.match(reader, /useAutoRead\(\{/);
  assert.match(reader, /unmarkStudied\(userId, id, "investigator-reader"\)/);
  assert.match(auto, /time >= now\.seconds && ended\.has\(now\.id\)/);
  assert.match(auto, /document\.hidden/);
});
