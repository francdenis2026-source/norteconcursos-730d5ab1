import test from 'node:test';
import assert from 'node:assert/strict';
import { rhythmInsights } from '../src/lib/rhythmInsights.ts';

const s = (subject, total, accuracy, avgSeconds) => ({ subject, total, correct: Math.round((total * accuracy) / 100), accuracy, avgSeconds });

test('cruza acerto e tempo médio para apontar pontos fortes e fracos', () => {
  const { items, overallSeconds } = rhythmInsights([
    s('Português', 20, 90, 60), s('Constitucional', 20, 85, 100), s('Penal', 20, 40, 30), s('Informática', 20, 45, 120), s('Contabilidade', 20, 70, 62),
  ]);
  const by = Object.fromEntries(items.map((i) => [i.subject, i.kind]));
  assert.ok(overallSeconds > 0);
  assert.equal(by['Português'], 'strong');
  assert.equal(by['Constitucional'], 'strong-slow');
  assert.equal(by['Penal'], 'weak-fast');
  assert.equal(by['Informática'], 'weak-slow');
  assert.equal(by['Contabilidade'], 'neutral');
  assert.equal(items[0].kind, 'weak-slow', 'o que mais precisa de atenção vem primeiro');
});

test('amostra pequena não gera conclusão', () => {
  assert.equal(rhythmInsights([s('X', 3, 0, 10)]).items.length, 0);
});

test('dashboard workspace keeps resume items independent and rhythm content bounded', async () => {
  const { readFileSync } = await import('node:fs');
  const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
  const route = read('src/routes/dashboard/index.tsx');
  const css = read('src/styles/student-desktop-workspace.css');
  const chart = read('src/components/dashboard/WeeklyRhythmChart.tsx');
  const legacy = read('src/styles/student-home-v3.css');
  assert.match(route,/dashboard-resume-grid/);
  assert.match(route,/dashboard-resume-stack/);
  assert.match(css,/repeat\(auto-fit,minmax\(min\(100%,235px\),1fr\)\)/);
  assert.match(css,/\.dashboard-resume-stack > \.student-desk__sessions \{ display:contents!important/);
  assert.match(route,/dashboard-rhythm-grid/);
  assert.doesNotMatch(route,/<WeeklyRhythmChart\s+fill\b/);
  // Só o espaço reservado ao gráfico é medido; sem preenchimento, a altura é fixa.
  assert.match(chart,/useRhythmPlotHeight\(plotSlotRef, fill, view === "chart"\)/);
  assert.match(chart,/chartHeight \?\? \(fill \? measuredHeight : 170\)/);
  assert.match(route,/formatDuration=\{shortDuration\}/);
  assert.match(css,/\.dashboard-rhythm-cta img \{\s*width:64px; height:54px/);
  assert.match(css,/@media\(min-width:1001px\)/);
  assert.match(legacy,/min-height:var\(--desktop-metric-min,120px\)/);
  assert.match(css,/--desktop-metric-min:92px/);
});
