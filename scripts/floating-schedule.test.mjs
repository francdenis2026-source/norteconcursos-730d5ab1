import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

const code = ts.transpileModule(readFileSync('src/lib/floatingSchedule.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText;
const module = { exports: {} };
new Function('module', 'exports', 'require', code)(module, module.exports, () => ({}));
const { nextStudyDay } = module.exports;

const block = (start, nome) => ({ start, nome });

test('nextStudyDay: amanhã quando o dia seguinte tem estudo', () => {
  const week = { 1: [block('19:00', 'Direito Penal')], 2: [block('19:00', 'Português')] };
  assert.deepEqual(nextStudyDay(week, 1), { offset: 1, weekday: 2, start: '19:00', nome: 'Português' });
});

test('nextStudyDay: pula dias sem estudo e atravessa o fim da semana', () => {
  const week = { 1: [block('06:30', 'Informática')], 3: [] };
  // sábado (6) -> domingo (0) sem bloco -> segunda (1) tem bloco: 2 dias à frente
  assert.deepEqual(nextStudyDay(week, 6), { offset: 2, weekday: 1, start: '06:30', nome: 'Informática' });
});

test('nextStudyDay: sem nenhum dia programado devolve null', () => {
  assert.equal(nextStudyDay({}, 3), null);
  assert.equal(nextStudyDay({ 2: [] }, 3), null);
});

test('nextStudyDay: se hoje é o único dia, volta só na semana seguinte (offset 7)', () => {
  const week = { 4: [block('20:00', 'Constitucional')] };
  assert.deepEqual(nextStudyDay(week, 4), { offset: 7, weekday: 4, start: '20:00', nome: 'Constitucional' });
});
