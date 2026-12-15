import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pcacCountdown, PCAC_EXAM_DAY_START, PCAC_EXAM_DATE } from '../src/lib/pcacCountdown.ts';
test('PCAC countdown uses the retified date at midnight in Acre', () => {
  assert.equal(PCAC_EXAM_DATE, '2027-02-28');
  assert.equal(new Date(PCAC_EXAM_DAY_START).toISOString(), '2027-02-28T05:00:00.000Z');
  assert.deepEqual(pcacCountdown(PCAC_EXAM_DAY_START - 90061000), {days:1,hours:1,minutes:1,seconds:1,reached:false,today:false});
  assert.equal(pcacCountdown(PCAC_EXAM_DAY_START - 1).seconds, 1);
  assert.deepEqual(pcacCountdown(PCAC_EXAM_DAY_START), {days:0,hours:0,minutes:0,seconds:0,reached:true,today:true});
  assert.equal(pcacCountdown(PCAC_EXAM_DAY_START + 86400000).today,false);
  assert.equal(pcacCountdown(NaN),null);
});
test('hero mounts live countdown and official original cube', () => {
  const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
  assert.match(read('src/components/landing/HomeIntro.tsx'), /<PcacHeroCountdown \/>/);
  const c = read('src/components/landing/PcacHeroCountdown.tsx');
  assert.match(c,/platformNow\(\)/);
  assert.match(c,/visibilitychange/);
  assert.match(c,/<NorteCube size=\{1\.12\}/);
  assert.match(c,/paused=\{cubePaused\}/);
  assert.match(read('src/styles/pcac-hero-countdown.css'),/prefers-reduced-motion: reduce/);
});
