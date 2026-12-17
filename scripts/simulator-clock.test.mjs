import test from 'node:test';
import assert from 'node:assert/strict';
import { simulatorClock } from '../src/lib/simulatorClock.ts';
test('exam clock catches up after a throttled or background interval', () => {
 assert.deepEqual(simulatorClock(100000,120,160000),{elapsed:60,remaining:60});
});
test('exam clock caps elapsed time at the deadline', () => {
 assert.deepEqual(simulatorClock(100000,120,300000),{elapsed:120,remaining:0});
});
test('clock never yields negative elapsed time', () => {
 assert.deepEqual(simulatorClock(100000,120,99999),{elapsed:0,remaining:120});
});

import { readFileSync } from 'node:fs';
test('individual reading gate is exactly four seconds and guards both clicks and submission', () => {
 const clock = readFileSync(new URL('../src/hooks/useQuestionResponseClock.ts',import.meta.url),'utf8');
 assert.match(clock,/MIN_QUESTION_MS = 4000/);
 assert.match(clock,/Math\.floor\(ms \/ 1000\)/);
 assert.match(clock,/performance\.now\(\)/);
 assert.match(clock,/!document\.hidden/);
 assert.match(clock,/idleSeconds\(\) < IDLE_PAUSE_SECONDS/);
 for (const path of [
 'routes/dashboard/question-trainer.tsx','routes/dashboard/mock-exams.tsx',
 'components/dashboard/EstudoPcAcNativo.tsx','components/library/MaterialPractice.tsx',
 'components/questions/QuestionCodeLookup.tsx','routes/desafio-diario.tsx'
 ]) {
 const source = readFileSync(new URL('../src/'+path,import.meta.url),'utf8');
 assert.match(source,/useQuestionResponseClock/);
 assert.match(source,/\.canAnswer\(\)/);
 assert.match(source,/\.ready/);
 }
});
test('historical per-question timing is nullable and is not backfilled', () => {
 const sql = readFileSync(new URL('../supabase/migrations/20261215015209_question_timing_and_answer_journey.sql',import.meta.url),'utf8');
 assert.match(sql,/simulator_responses ADD COLUMN response_seconds integer CHECK/);
 assert.match(sql,/pcac_study_responses ADD COLUMN response_seconds integer CHECK/);
 assert.match(sql,/WHERE j.user_id=\(select auth.uid\(\)\)/);
 assert.match(sql,/REVOKE ALL ON nc_catalog_internal.student_answer_journey_v1 FROM PUBLIC,anon,authenticated/);
 assert.doesNotMatch(sql,/UPDATE public\.(simulator_responses|pcac_study_responses)/i);
});

import { activeQuestionIntervalMs } from '../src/lib/questionTrainerTiming.ts';
test('delayed question timer excludes time after the idle cutoff', () => {
 assert.equal(activeQuestionIntervalMs(0,200000,200,120),120000);
 assert.equal(activeQuestionIntervalMs(190000,200000,200,120),0);
 assert.equal(activeQuestionIntervalMs(0,1000,1,120),1000);
 assert.equal(activeQuestionIntervalMs(1000,0,0,120),0);
 assert.equal(activeQuestionIntervalMs(0,5000,Infinity,120),0);
});
