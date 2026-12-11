import test from 'node:test';
import assert from 'node:assert/strict';
import { createOptionalTableReader } from '../src/lib/optionalTable.ts';
import { matchesOfficialExamRow } from '../src/lib/examAvailability.ts';
import { PCPR_EXAM } from '../src/lib/pcprExam.ts';

test('missing reinforcement table is requested once, even across different consumers', async () => {
  const read = createOptionalTableReader();
  let requests = 0;
  const load = async () => { requests++; throw { code: 'PGRST205' }; };
  assert.equal(await read('question_reinforcement_attempts', load), null);
  assert.equal(await read('question_reinforcement_attempts', load), null);
  assert.equal(requests, 1);
  assert.deepEqual(await read('question_training_responses', async () => [42]), [42]);
});

test('network and permission failures do not disable subsequent reinforcement requests', async () => {
  for (const error of [new TypeError('network'), { code: '42501' }]) {
    const read = createOptionalTableReader();
    await assert.rejects(read('question_reinforcement_attempts', async () => { throw error; }));
    assert.deepEqual(await read('question_reinforcement_attempts', async () => [7]), [7]);
  }
});

test('full question content is selected only for Paraná 2026 and its configured roles', () => {
  const row = { id: 'one', contest_name: PCPR_EXAM.contest, exam_year: 2026, exam_board: 'FGV', career_name: 'Papiloscopista Policial' };
  assert.equal(matchesOfficialExamRow(row, PCPR_EXAM), true);
  assert.equal(matchesOfficialExamRow({ ...row, contest_name: 'Polícia Civil do Piauí' }, PCPR_EXAM), false);
  assert.equal(matchesOfficialExamRow({ ...row, exam_year: 2025 }, PCPR_EXAM), false);
  assert.equal(matchesOfficialExamRow({ ...row, exam_board: 'Cebraspe' }, PCPR_EXAM), false);
  assert.equal(matchesOfficialExamRow({ ...row, career_name: 'Perito Criminal' }, PCPR_EXAM), false);
  assert.equal(matchesOfficialExamRow({ ...row, contest_name: 'Polícia Civil do Paraná – Papiloscopista Policial' }, PCPR_EXAM), true);
});