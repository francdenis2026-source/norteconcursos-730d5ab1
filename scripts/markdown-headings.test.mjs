import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
import vm from 'node:vm';

const compile = (path) => {
  const module = { exports: {} };
  const code = ts.transpileModule(readFileSync(path, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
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

test('material inteiro corrido: título, destaques e listas voltam a ser estrutura', () => {
  const source =
    'Um texto afirma que Chico Mendes defendia a substituição integral da floresta. A afirmação está correta? ' +
    '**Não.** Chico Mendes tornou-se símbolo da organização dos seringueiros e da defesa de formas de uso sustentável da floresta. ' +
    '**Como resolver:** identifique se o enunciado apresenta uma falsa oposição entre conservação e atividade tradicional. ' +
    '## 1. Movimento dos seringueiros e Chico Mendes A economia da borracha estruturou a ocupação de áreas do Acre e atraiu trabalhadores para os seringais. ' +
    '**Não reduza o tema a uma biografia:** a banca pode cobrar a relação entre organização social e desenvolvimento regional. ' +
    '## 2. Reservas extrativistas (RESEX) Reserva Extrativista é categoria de unidade de conservação de uso sustentável do Sistema Nacional de Unidades de Conservação (Lei nº 9.985/2000). ' +
    '**Compare:** - Unidade de Proteção Integral: preserva a natureza com uso indireto dos recursos. - Unidade de Uso Sustentável: compatibiliza conservação e uso sustentável. ' +
    '**Cuidado:** fronteira internacional não é sinônimo de divisa estadual. ' +
    '## Questões autorais Um texto afirma que as reservas foram criadas para impedir qualquer atividade econômica.';
  const out = normalizeInlineStudyHeadings(source);
  assert.match(out, /\n\n\*\*Não\.\*\* Chico Mendes/);
  assert.match(out, /\n\n\*\*Como resolver:\*\* identifique/);
  assert.match(out, /^## 1\. Movimento dos seringueiros e Chico Mendes\n\nA economia da borracha/m);
  assert.match(out, /\n\n\*\*Não reduza o tema a uma biografia:\*\* a banca/);
  assert.match(out, /^## 2\. Reservas extrativistas \(RESEX\)\n\nReserva Extrativista é categoria/m);
  assert.match(out, /\*\*Compare:\*\*\n\n- Unidade de Proteção Integral:/);
  assert.match(out, /\n- Unidade de Uso Sustentável:/);
  assert.match(out, /\n\n\*\*Cuidado:\*\* fronteira internacional/);
  assert.match(out, /^## Questões autorais\n\nUm texto afirma/m);
  assert.doesNotMatch(out, /## \d+\.[^\n]*\bA economia\b/);
});

test('lista numerada corrida vira lista ordenada; decimal e lei ficam intactos', () => {
  const source =
    'São três regras de leitura: 1. Identifique a divisão que o enunciado solicita no texto da questão. ' +
    '2. Confira o ano da regionalização citada pela banca na prova. 3. Não misture nomes de sistemas diferentes.';
  const out = normalizeInlineStudyHeadings(source);
  assert.match(out, /regras de leitura:\n\n1\. Identifique/);
  assert.match(out, /\n2\. Confira/);
  assert.match(out, /\n3\. Não misture/);
  const law = 'A Lei nº 9.985/2000, no art. 18, trata da reserva extrativista e do uso sustentável.';
  assert.equal(normalizeInlineStudyHeadings(law), law);
});

test('material bem formatado não regride', () => {
  const source = [
    '## 4. Centros regionais e integração',
    '',
    'Rio Branco concentra funções político-administrativas e serviços.',
    '',
    '- Primeiro item da lista já formatada.',
    '- Segundo item da lista já formatada.',
    '',
    '1. Primeiro passo já formatado.',
    '2. Segundo passo já formatado.',
  ].join('\n');
  assert.equal(normalizeInlineStudyHeadings(source), source);
});
