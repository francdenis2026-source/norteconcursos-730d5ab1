import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const html = readFileSync(new URL('../src/estudo/estudo-pc-acre.html', import.meta.url), 'utf8');
function setup() {
  const context = vm.createContext({ ANA: { p: 'ontem', sub: 'all', bloco: 'all', modo: 'all' }, ANA_DAY: 864e5, Date });
  vm.runInContext(html.slice(html.indexOf('function anaRange('), html.indexOf('function anaBars(')), context);
  return context;
}
test('Ontem contém só o dia anterior, incluindo meia-noite e excluindo hoje', () => {
  const c = setup(), now = new Date(2026, 11, 13, 0, 10);
  const [a, b] = c.anaRange('ontem', now);
  assert.equal(a, new Date(2026, 11, 12).getTime());
  assert.equal(b, new Date(2026, 11, 13).getTime());
  const rows = [{ t: a - 1 }, { t: a }, { t: b - 1 }, { t: b }];
  assert.deepEqual(Array.from(c.anaFilt(rows, a, b)), rows.slice(1, 3));
});
test('Ontem respeita a virada de mês e ano no calendário local', () => {
  const c = setup();
  const [a, b] = c.anaRange('ontem', new Date(2027, 0, 1, 22));
  assert.equal(a, new Date(2026, 11, 31).getTime());
  assert.equal(b, new Date(2027, 0, 1).getTime());
});
test('Ontem combina disciplina, bloco e modo, sem alterar as respostas', () => {
  const c = setup(), [a, b] = c.anaRange('ontem', new Date(2026, 11, 13));
  c.ANA.sub = 'port'; c.ANA.bloco = 'basicos'; c.ANA.modo = 'estudo';
  const rows = [{ t: a, sid: 'port', bl: 'basicos', m: 'estudo' }, { t: a, sid: 'penal', bl: 'basicos', m: 'estudo' }, { t: a, sid: 'port', bl: 'basicos', m: 'simulado' }];
  assert.deepEqual(Array.from(c.anaFilt(rows, a, b)), [rows[0]]);
  assert.equal(rows.length, 3);
});
test('Ontem agrupa as respostas pelas 24 horas, preservando acertos e erros', () => {
  const c = setup();
  c.dkey = t => String(t);
  const [a, b] = c.anaRange('ontem', new Date());
  const result = c.anaSeries([{ t: a, ok: true }, { t: a, ok: false }], a, b);
  assert.equal(result.mode, 'h');
  assert.equal(result.items.length, 24);
  assert.equal(result.items[0].a, 1); assert.equal(result.items[0].e, 1);
});
test('Meu desempenho entrega a mesma seleção aos indicadores, histórico e evolução sem modificar LOG', () => {
  const start = html.indexOf('const range = anaRange(DASH_PERIOD)'), end = html.indexOf('const periodLabel', start);
  const c = vm.createContext({ DASH_PERIOD: 'ontem', window: {}, LOG: [{ t: 9, ok: true }, { t: 10, ok: true }, { t: 19, ok: false }, { t: 20, ok: true }], anaRange: () => [10, 20] });
  vm.runInContext(html.slice(start, end) + 'globalThis.result = { n, ok, L };', c);
  assert.equal(c.result.n, 2); assert.equal(c.result.ok, 1);
  assert.deepEqual(Array.from(c.window.DASH_ROWS), Array.from(c.result.L));
  assert.equal(c.LOG.length, 4);
});
