import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const lesson = read('src/components/dashboard/EstudoPcAcNativo.tsx');
const panel = read('src/components/dashboard/TopicPanel.tsx');
const bar = read('src/components/dashboard/LessonCommandBar.tsx');
const css = read('src/styles/estudo-lesson-workspace.css');

test('aula não monta treino por padrão e alterna entre leitura e questões', () => {
  assert.match(lesson, /\[trainingTopic, setTrainingTopic\] = useState<string \| null>\(null\)/);
  assert.match(lesson, /\{training \? \(\s*<section className="en-train-panel"[\s\S]*?<TopicPanel[\s\S]*?\) : \(\s*<section className="en-reading-body"/);
  assert.match(lesson, /onTrain=\{training \? leaveTraining : startTraining\}/);
  assert.match(lesson, /const leaveTraining = \(\) => \{ setTrainingTopic\(null\)/);
  assert.match(bar, /p.training \? "Voltar à aula" : "Treinar"/);
});

test('cronômetros aguardam enunciados, histórico e sessão ativa', () => {
  assert.match(panel, /hydrateQuestionTexts\(candidates\)/);
  assert.match(panel, /q.text.trim\(\) && !!parseQuestion\(q.text\).stem.trim\(\)/);
  assert.match(panel, /const ready = .*?!loadingTexts.*?!historyLoading.*?!catalogError/);
  assert.match(panel, /const active = ready && !!q .*?!theoryOpen && !desk\?\.paused && !paused && !showReport/);
  assert.match(panel, /useQuestionResponseClock\(id, active && !past && !saving/);
  assert.match(panel, /onPause=\{pause\} onExit=\{desk\?\.onExit \? askExit : undefined\}/);
  assert.match(panel, /trustedClock = !desk\?\.compact \|\| !!selection \|\| kept\?\.explicitStart/);
});

test('a janela tem áreas retráteis, rolagem interna e proteção de altura', () => {
  assert.match(lesson, /<details className="en-support"/);
  assert.match(lesson, /<details className="en-local-exercises"/);
  assert.match(panel, /<details className="tpn-map"/);
  assert.match(css, /\.en-reading-body,\.en-train-panel\)[\s\S]*?overflow-y: auto/);
  assert.match(css, /grid-template-rows: auto minmax\(0,1fr\) auto/);
  assert.match(lesson, /window.visualViewport\?\.addEventListener\("resize", size\)/);
});
