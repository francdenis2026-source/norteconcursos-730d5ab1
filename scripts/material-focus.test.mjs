import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMaterialFocus } from '../src/lib/materialFocus.ts';
import { studyOrder, topicTitle } from '../src/lib/topicOrder.ts';
import { editalPlace } from '../src/lib/investigadorSyllabus.ts';
import { boardView, countTraps, isAuthored, shortContest, subjectTopics } from '../src/lib/boardStats.ts';
import { crossExams, selectExams } from '../src/lib/exams2026.ts';
import { subjectFamily } from '../src/lib/examFocus.ts';

test('os assuntos mais cobrados mudam com o cargo ativado', () => {
  const agente = buildMaterialFocus('investigador', []);
  const delegado = buildMaterialFocus('delegado', []);
  assert.ok(agente.weights.has('contabilidade-analise-financeira'));
  assert.ok(!delegado.weights.has('contabilidade-analise-financeira'));
  assert.ok(Math.abs([...agente.weights.values()].reduce((a, b) => a + b, 0) - 1) < 1e-9);
  const topics = ['Prisões e medidas cautelares', 'Inquérito policial'];
  assert.notDeepEqual(agente.rank('Direito Processual Penal', topics), delegado.rank('Direito Processual Penal', topics));
});

test('o nível acompanha a parte das provas em que o assunto caiu', () => {
  const focus = buildMaterialFocus('investigador', []);
  const [pontuacao, crase, nada] = focus.rank('Língua Portuguesa', ['Pontuação', 'Regência e crase', 'Assunto inexistente']);
  assert.equal(pontuacao.level, 3);
  assert.ok(pontuacao.exams > crase.exams && crase.exams > 0);
  assert.deepEqual([nada.level, nada.exams], [0, 0]);
  assert.ok(focus.rank('Física', ['Mecânica']).every((c) => c.level === 0));
});

test('questões do banco de outro cargo não entram na conta', () => {
  const row = (career, n) => ({ contest: 'Polícia Civil do Ceará', career, year: 2025, subject: 'Língua Portuguesa', topic: 'Pontuação', n });
  const base = buildMaterialFocus('investigador', []).rank('Língua Portuguesa', ['Pontuação'])[0];
  assert.equal(buildMaterialFocus('investigador', [row('Delegado', 4)]).rank('Língua Portuguesa', ['Pontuação'])[0].exams, base.exams);
  assert.equal(buildMaterialFocus('investigador', [row('Inspetor', 4)]).rank('Língua Portuguesa', ['Pontuação'])[0].exams, base.exams + 1);
});

test('sem edital, a lista segue a ordem de estudo', () => {
  const list = ['CFC 2020.1 e simulado', '10. Goodwill', '2. Contas', 'Conceitos e finalidades', '7.2 Conciliação', 'Patrimônio', '7. Análise'].map((label) => ({ label }));
  assert.deepEqual(studyOrder(list).map((t) => topicTitle(t.label)), ['Conceitos e finalidades', 'Contas', 'Análise', 'Conciliação', 'Goodwill', 'Patrimônio', 'CFC 2020.1 e simulado']);
});

test('cada cargo tem as suas disciplinas; sem cargo vale o de Investigador', () => {
  assert.equal(editalPlace('Contabilidade')?.block, 2);
  assert.equal(editalPlace('Contabilidade', 'delegado'), null);
  assert.equal(editalPlace('Direito Processual Penal', 'delegado')?.id, 'direito-processual-penal');
  assert.equal(editalPlace('Direito Processual Penal')?.id, 'nocoes-penal-processual');
  assert.equal(editalPlace('Criminologia', 'delegado')?.block, 2);
});

test('histórico da banca conta a mesma questão uma vez e ignora exercício autoral', () => {
  const row = (x) => ({ board: 'IDECAN', contest: 'Polícia Civil do Ceará', career: 'Inspetor', rawCareer: 'Inspetor', org: 'Polícia Civil', year: 2021, subject: 'Direito Penal', topic: 'Teoria do crime', answer: 'A', item: null, text: 'q1', edital: true, traps: null, ...x });
  const view = boardView([row({}), row({}), row({ text: 'q2', topic: 'Penas' })]);
  assert.equal(view.rows.length, 2);
  assert.equal(subjectTopics(view.rows, 'Direito Penal').length, 2);
  assert.ok(isAuthored('Exercícios autorais') && isAuthored('Questão autoral') && !isAuthored('Polícia Civil do Ceará'));
  assert.equal(shortContest('Polícia Civil do Ceará - Inspetor'), 'PC CE');
  assert.deepEqual(countTraps('Assinale a incorreta', { A: 'nunca', B: 'x', C: 'todos' }, 'A'), [1, 2, 1, 1]);
});

test('provas de 2026: os pesos somam a prova inteira e as famílias ligam as telas', () => {
  const total = crossExams(selectExams('A')).subjects.reduce((sum, s) => sum + s.share, 0);
  assert.ok(total > 0.9 && total <= 1.0001, String(total));
  assert.equal(subjectFamily('Informática e TI'), subjectFamily('Noções de Informática'));
});
