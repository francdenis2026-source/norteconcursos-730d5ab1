import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { investigatorStudyDestination, INVESTIGATOR_LOCAL_IDS } from '../src/lib/investigatorStudyRoutes.ts';
import { readingPartIds, importedPartIds } from '../src/lib/lessonReadingProgress.ts';
const file = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('todos os atalhos das 14 disciplinas conduzem ao leitor principal, sem perder o assunto', () => {
  assert.equal(Object.keys(INVESTIGATOR_LOCAL_IDS).length, 14);
  for (const [discipline, local] of Object.entries(INVESTIGATOR_LOCAL_IDS)) {
    assert.deepEqual(investigatorStudyDestination(local, 'topico-1', false), { d: discipline, a: 'topico-1' });
    assert.equal(investigatorStudyDestination(local, 'topico-1', true), null);
  }
  assert.deepEqual(investigatorStudyDestination(undefined, undefined, false), { d: undefined });
  assert.equal(investigatorStudyDestination('unknown', 'x', false), null);
});

test('inserir novo material não altera as marcações das partes existentes', () => {
  const previous = readingPartIds('arquivologia', 'arq_ciclo', ['Para começar', 'Três idades', 'Teste rápido', 'Teste rápido']);
  const current = readingPartIds('arquivologia', 'arq_ciclo', ['Para começar', 'Foco no edital', 'Três idades', 'Teste rápido', 'Teste rápido']);
  assert.deepEqual(importedPartIds([0, 1, 2, 3, 3, -1, 50, '2', 0.5], previous, current), previous);
  assert.ok(!importedPartIds([0, 1, 2, 3], previous, current).includes(current[1]));
  assert.notEqual(previous[2], previous[3]);
  assert.notEqual(previous[0], readingPartIds('portugues', 'arq_ciclo', ['Para começar'])[0]);
  assert.deepEqual(importedPartIds(null, previous, current), []);
});

test('leitor principal só monta questões após acionamento e usa conteúdo atualizado', () => {
  const panel = file('src/components/dashboard/InvestigadorPanel.tsx');
  const reader = file('src/components/dashboard/TopicTheory.tsx');
  assert.match(panel, /const subjects = alignArquivologia\(originalSubjects\)/);
  assert.match(panel, /\{training \? \(<[\s\S]*?<StudyPool[\s\S]*?\) : parts.length \? <TopicTheory/);
  assert.match(panel, /compact: true, onExit:/);
  assert.doesNotMatch(panel, /hidden=\{!onTraining\}/);
  assert.match(reader, /markStudied\(userId, id, "investigator-reader"\)/);
  assert.match(reader, /subscribeStudyProgress\(refresh\)/);
  assert.match(reader, /leitura: "continua"/);
  assert.match(reader, /<MaterialSignature \/>/);
  assert.match(reader, /data-outline=\{open\.outline\}/);
  assert.match(reader, /data-support=\{open\.tips\}/);
});

test('arquivos TSX modificados têm sintaxe válida quando TypeScript está instalado', async t => {
  let ts;
  try { ts = (await import('typescript')).default; } catch { t.skip('TypeScript não está instalado no ambiente local'); return; }
  for (const name of ['InvestigadorPanel','TopicTheory','TopicPanel','EstudoPcAcNativo','InvestigatorDesk']) {
    const source = file('src/components/dashboard/' + name + '.tsx');
    const result = ts.transpileModule(source, { fileName: name + '.tsx', reportDiagnostics: true, compilerOptions: { jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 } });
    assert.deepEqual((result.diagnostics ?? []).filter(d => d.category === ts.DiagnosticCategory.Error).map(d => ts.flattenDiagnosticMessageText(d.messageText, '\n')), [], name);
  }
});
