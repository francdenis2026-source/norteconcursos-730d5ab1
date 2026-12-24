import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const panel = read('src/components/dashboard/TopicPanel.tsx');

test('cronômetros aguardam enunciados, histórico e sessão ativa', () => {
  assert.match(panel, /hydrateQuestionTexts\(candidates\)/);
  assert.match(panel, /q.text.trim\(\) && !!parseQuestion\(q.text\).stem.trim\(\)/);
  assert.match(panel, /const ready = .*?!loadingTexts.*?!historyLoading.*?!catalogError/);
  assert.match(panel, /const active = ready && !!q .*?!theoryOpen && !desk\?\.paused && !paused && !showReport/);
  assert.match(panel, /useQuestionResponseClock\(id, active && !past && !saving/);
  assert.match(panel, /onPause=\{pause\} onExit=\{desk\?\.onExit \? askExit : undefined\}/);
  assert.match(panel, /trustedClock = !desk\?\.compact \|\| !!selection \|\| kept\?\.explicitStart/);
});

test('o mapa de questões do treino é retrátil', () => {
  assert.match(panel, /<details className="tpn-map"/);
});

test('sem lista pronta, o painel sempre busca os enunciados (aula e disciplina inteira)', () => {
  assert.match(panel, /const fullCatalog = !selection \? prepared\.data/);
  assert.match(panel, /enabled: enabled && !selection && !catalogLoading/);
  assert.match(panel, /const active = ready && !!q && !!q\.text\.trim\(\)/);
});
