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
test('hero combines live PCAC countdown, existing artwork and compact historic cube', () => {
  const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
  const intro = read('src/components/landing/HomeIntro.tsx');
  assert.match(intro, /<\/article>\s*<PcacHeroCountdown \/>\s*<HeroBackdropClock \/>\s*<\/section>/);
  const c = read('src/components/landing/PcacHeroCountdown.tsx');
  assert.match(c,/platformNow\(\)/);
  assert.match(c,/visibilitychange/);
  assert.match(c, /<NorteCube size=\{0\.38\} \/>/);
  assert.doesNotMatch(c, /NorteSignatureCube/);
  const cube = read("src/components/landing/NorteCube.tsx");
  assert.match(cube, /matrix3d/);
  assert.match(cube, /const SIZE = 56/);
  assert.match(cube, /done\.reverse\(\)/);
  assert.match(cube, /if \(reduce \|\| paused\) return/);
  const styles = read("src/styles/norte-cube.css");
  assert.match(styles, /emblema\.png/);
  assert.match(styles, /300% 300%/);
  assert.match(styles, /preserve-3d/);
  const hero = read("src/styles/pcac-hero-countdown.css");
  assert.match(hero, /width: min\(52rem,/);
  assert.match(hero, /grid-template-areas: "photo head cube" "photo digits cube" "photo foot cube"/);
  assert.match(hero, /object-position: 80% top/);
  assert.match(c, /landing-pcac\.webp/);
  assert.doesNotMatch(c, /className="north-wrap north-mission"/);
  assert.doesNotMatch(hero, /--ncube-scale: \.86|--ncube-scale: \.78/);
  assert.doesNotMatch(c, /north-mission__pause|cubePaused/);
  assert.doesNotMatch(hero, /north-mission__pause/);
  assert.match(read('src/styles/pcac-hero-countdown.css'),/prefers-reduced-motion: reduce/);
});

test('hero keeps exam before the clock in the mobile reading order and adapts short desktop screens', () => {
  const css = readFileSync(new URL('../src/styles/home-professional-final.css', import.meta.url), 'utf8');
  assert.match(css, /grid-template-areas: "copy clock" "mission clock"/);
  assert.match(css, /grid-template-areas: "copy" "mission" "clock"/);
  assert.match(css, /max-height: 650px/);
  assert.match(css, /#inicio \.north-mission\s*\{/);
});

test('clock artwork is bounded without changing the shared coordinate system and login is secondary', () => {
  const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
  const css = read('src/styles/home-professional-final.css');
  const header = read('src/styles/home-header-footer-polish.css');
  const card = read('src/styles/pcac-hero-countdown.css');
  assert.match(css, /grid-area: clock; align-self: stretch/);
  assert.match(css, /min-height: clamp\(22rem, 31vw, 28rem\); max-height: none; z-index: 0; overflow: hidden/);
  assert.match(css, /height: clamp\(13rem, 57vw, 19rem\); min-height: 0/);
  assert.match(css, /height: calc\(100% - 1\.75rem\)/);
  assert.match(css, /transform: translateX\(-49\.27%\)/);
  assert.doesNotMatch(css, /max-height: 22rem; z-index: 0/);
  assert.match(css, /aspect-ratio: 1926\/816/);
  assert.match(css, /width: 100%; height: 100%; object-fit: contain/);
  assert.match(css, /max-width: 36rem/);
  assert.match(header, /\.north-login \{\s*min-height: 2\.75rem;\s*min-width: 0;[\s\S]*?background: transparent;/);
  assert.match(card, /--ncube-scale: \.32 !important/);
});
