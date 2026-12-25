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

test('dicas rápidas: aulas existentes, sem repetição, crédito e player oficial', async () => {
  const { DICAS_RAPIDAS, tipLength, tipUrl } = await import('../src/data/dicasRapidas.ts');
  const conteudo = JSON.parse(read('src/data/estudoPcAcConteudo.json'));
  const aulas = new Set([...conteudo.topics, ...conteudo.subjects.flatMap(s => s.topics ?? [])].map(t => t.id));
  const dicas = Object.values(DICAS_RAPIDAS).flat();
  for (const id of Object.keys(DICAS_RAPIDAS)) assert.ok(aulas.has(id), id);
  assert.equal(new Set(dicas.map(d => d.id)).size, dicas.length);
  for (const d of dicas) { assert.match(tipUrl(d), /^https:\/\/www\.tiktok\.com\/@[\w.]+\/video\/\d{19}$/); assert.ok(d.author && d.title && d.seconds > 0); }
  assert.equal(tipLength(53), '53 s');
  assert.equal(tipLength(1007), '16 min 47 s');
  assert.match(DICAS_RAPIDAS.arq_dig[0].note, /nato-digital/);
  assert.match(DICAS_RAPIDAS.const_dir[0].note, /Tema 280/);
  assert.match(DICAS_RAPIDAS.dispersao[0].note, /n − 1/);
  const { STUDY_TOPIC_NAMES } = await import('../src/lib/studyTopicNames.ts');
  for (const id of Object.keys(DICAS_RAPIDAS)) assert.ok(STUDY_TOPIC_NAMES[id], `sem nome: ${id}`);
  assert.match(read('src/routes/dashboard/media.tsx'), /value="dicas"[\s\S]*<QuickTipsLibrary \/>/);
  assert.match(read('src/components/media/QuickTipsLibrary.tsx'), /d: D_OF\[open\.area\]/);
  const tela = read('src/components/dashboard/QuickTips.tsx');
  assert.match(tela, /event\.origin !== PLAYER/);
  assert.match(tela, /if \(!quiet\.current\)[^\n]*command\("unMute"\)/);
  assert.match(tela, /modal=\{false\}[\s\S]*data-dialog-drag/);
  assert.match(tela, /\/player\/v1\//);
});
