import test from 'node:test';
import assert from 'node:assert/strict';
import { readingFor } from '../src/lib/editalReading.ts';
import { prepSteps } from '../src/lib/pcAcOverview.ts';
import { DESK_SUBJECTS, deskSubject, deskVideos } from '../src/lib/enemDesk.ts';
import { groupLaws, LAW_FAMILIES } from '../src/lib/lawFamilies.ts';
import { findTerms, practiceQueue, areaOf, GLOSSARY_AREAS } from '../src/lib/glossaryDesk.ts';
import { GLOSSARY } from '../src/lib/glossary.ts';
import { pcAcVerticalCargos } from '../src/data/pcAcreVerticalizado.ts';

test('item do edital leva ao assunto certo e não a um parecido', () => {
  const labels = ['Crase', 'Concordância verbal', 'Regência', 'Pontuação', 'Interpretação'];
  assert.deepEqual(readingFor('Emprego do sinal indicativo de crase.', labels).map((i) => labels[i]), ['Crase']);
  assert.deepEqual(readingFor('Regência verbal e nominal.', labels).map((i) => labels[i]), ['Regência']);
  assert.deepEqual(readingFor('Significação das palavras: sinônimos e antônimos.', labels), []);
});

test('a trilha de cada cargo cobre todas as disciplinas, uma vez cada', () => {
  for (const cargo of pcAcVerticalCargos) {
    const all = cargo.blocks.flatMap((b) => b.disciplines.map((d) => d.id)).sort();
    assert.deepEqual(prepSteps(cargo).flatMap((s) => s.ids).sort(), all, cargo.id);
  }
});

test('nomes separados do ENEM chegam à disciplina da prova', () => {
  assert.equal(deskSubject('Inglês'), 'Línguas Estrangeiras');
  assert.equal(deskSubject('Sociologia'), 'Filosofia e Sociologia');
  assert.equal(deskSubject('matematica'), 'Matemática');
  assert.equal(deskSubject('Direito Penal'), null);
  for (const s of DESK_SUBJECTS) assert.equal(deskVideos({}, s).total, 0);
});

test('cada lei aparece uma vez, na ordem das famílias', () => {
  const rows = [['a', ['codigos']], ['b', ['drogas-armas', 'investigacao']], ['c', []], ['d', ['tema-novo']]].map(([slug, themes]) => ({ slug, themes }));
  const groups = groupLaws(rows);
  assert.deepEqual(groups.flatMap((g) => g.rows.map((r) => r.slug)), ['b', 'a', 'c', 'd']);
  assert.equal(new Set(LAW_FAMILIES.flatMap((f) => f.themes)).size, LAW_FAMILIES.flatMap((f) => f.themes).length);
});

test('a busca do dicionário mostra o nome antes do significado', () => {
  assert.match(findTerms('peculato', '')[0].term, /^peculato/i);
  assert.equal(findTerms('zzzz', '').length, 0);
  assert.equal(GLOSSARY_AREAS.reduce((n, a) => n + findTerms('', a.id).length, 0), GLOSSARY.length);
  assert.ok(findTerms('', 'Direito').every((e) => areaOf(e) === 'Direito'));
});

test('a prática começa pelo que pediu revisão e deixa o que já sabe para o fim', () => {
  const some = GLOSSARY.slice(0, 5);
  const queue = practiceQueue(some, { [some[3].term]: 'rever', [some[0].term]: 'sei' });
  assert.equal(queue[0], some[3]);
  assert.equal(queue.at(-1), some[0]);
  assert.equal(queue.length, 5);
});
