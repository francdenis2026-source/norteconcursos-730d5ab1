import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
import vm from 'node:vm';

const compile = (path) => {
  const module = { exports: {} };
  const code = ts.transpileModule(readFileSync(path, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  vm.runInNewContext(code, { module, exports: module.exports });
  return module.exports;
};

const { normalizeInlineStudyHeadings } = compile('src/lib/studyMarkdownHeadings.ts');

test('título colado no parágrafo anterior e no corpo vira título de seção', () => {
  const source =
    'Não reduza o tema a uma biografia: a banca pode cobrar a relação entre organização social e desenvolvimento regional. ' +
    '## 2. Reservas extrativistas (RESEX) Reserva Extrativista é categoria de unidade de conservação de uso sustentável.';
  const out = normalizeInlineStudyHeadings(source);
  assert.match(out, /desenvolvimento regional\.\n\n## 2\. Reservas extrativistas \(RESEX\)\n\nReserva Extrativista é categoria/);
  assert.doesNotMatch(out, /regional\. ##/);
});

test('título numerado emendado no texto seguinte separa título e parágrafo', () => {
  const source =
    '## 1. Movimento dos seringueiros e Chico Mendes A economia da borracha estruturou a ocupação de áreas do Acre e atraiu trabalhadores para os seringais.';
  const out = normalizeInlineStudyHeadings(source);
  assert.equal(
    out,
    '## 1. Movimento dos seringueiros e Chico Mendes\n\n' +
      'A economia da borracha estruturou a ocupação de áreas do Acre e atraiu trabalhadores para os seringais.',
  );
});

test('título já correto, hashtag e código no texto ficam intactos', () => {
  const source = [
    '## 4. Centros regionais e integração',
    '',
    'Rio Branco concentra funções político-administrativas e serviços.',
    '',
    'A Lei nº 9.985/2000 usa o código #SNUC apenas como referência interna do material.',
  ].join('\n');
  assert.equal(normalizeInlineStudyHeadings(source), source);
});

test('níveis profundos, recuo, citação e negrito numerado viram título', () => {
  const source = [
    '#### Detalhe do tema',
    '',
    '  ## 3. Fronteira e divisa',
    '',
    '> ## 5. Revisão aplicada',
    '',
    '**6. Pegadinhas de prova**',
  ].join('\n');
  const out = normalizeInlineStudyHeadings(source);
  assert.match(out, /^### Detalhe do tema$/m);
  assert.match(out, /^## 3\. Fronteira e divisa$/m);
  assert.match(out, /^## 5\. Revisão aplicada$/m);
  assert.match(out, /^## 6\. Pegadinhas de prova$/m);
});

test('formatos que escapavam: entidade, NBSP, citação dupla e negrito com marcador', () => {
  const nbsp = ' ';
  const source = [
    '> > ## 1. Movimento dos seringueiros e Chico Mendes A economia da borracha estruturou a ocupação de áreas do Acre e atraiu trabalhadores para os seringais.',
    '',
    'desenvolvimento regional. &#35;&#35;' + nbsp + '2. Reservas extrativistas (RESEX) Reserva Extrativista é categoria de unidade de conservação de uso sustentável.',
  ].join('\n');
  const out = normalizeInlineStudyHeadings(source);
  assert.match(out, /^## 1\. Movimento dos seringueiros e Chico Mendes\n\nA economia da borracha/m);
  assert.match(out, /desenvolvimento regional\.\n\n## 2\. Reservas extrativistas \(RESEX\)\n\nReserva Extrativista é categoria/);
  assert.doesNotMatch(out, /## 1\..*A economia/);
});
