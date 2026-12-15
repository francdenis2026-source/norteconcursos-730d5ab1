import test from 'node:test';
import assert from 'node:assert/strict';
import { createStartupSequence } from '../src/lib/startupSequence.ts';

test('homepage reveals immediately after route hydration without waiting for an intro',()=>{
  let reveals=0;const stages=[];
  const s=createStartupSequence(true,()=>reveals++,stage=>stages.push(stage));
  assert.equal(s.prepareIntro(),false);
  assert.equal(s.showIntro(),false);
  assert.equal(reveals,0);
  s.routeReady('/');
  assert.equal(reveals,1);
  assert.deepEqual(stages,['ready']);
  s.settleIntro();s.settleIntro();s.routeReady('/');
  assert.equal(reveals,1);
});

test('route content remains covered until the router confirms hydration',()=>{
  let reveals=0;const s=createStartupSequence(true,()=>reveals++);
  assert.equal(reveals,0);
  s.settleIntro();
  assert.equal(reveals,0);
  s.routeReady('/');
  assert.equal(reveals,1);
});

test('direct login, dashboard and public routes reveal as soon as they are ready',()=>{
  for(const path of ['/','/auth','/dashboard','/dashboard/profile']){
    let reveals=0;const s=createStartupSequence(path==='/',()=>reveals++);
    s.routeReady(path);
    assert.equal(reveals,1,path);
    assert.equal(s.prepareIntro(),false);
    assert.equal(s.showIntro(),false);
    s.routeReady('/');
    assert.equal(reveals,1);
  }
});

test('watchdog and error recovery reveal once; a late intro cannot reopen the loader',()=>{
  let reveals=0;const stages=[];
  const s=createStartupSequence(true,()=>reveals++,stage=>stages.push(stage));
  s.forceReveal();
  assert.equal(reveals,1);
  assert.equal(s.showIntro(),false);
  s.settleIntro();
  s.routeReady('/');
  assert.equal(reveals,1);
  assert.deepEqual(stages,['ready']);
});

test('a skipped or unavailable intro has no effect on first paint',()=>{
  let reveals=0;const s=createStartupSequence(true,()=>reveals++);
  s.routeReady('/');
  assert.equal(reveals,1);
  s.settleIntro();
  assert.equal(reveals,1);
});

test('speculative modulepreload failure does not reload the homepage, failed entry retries once', async () => {
  const { CHUNK_RECOVERY_SCRIPT } = await import('../src/lib/chunkRecovery.ts');
  const { runInNewContext } = await import('node:vm');
  const listeners = {};
  const redirects = [];
  const storage = new Map();
  runInNewContext(CHUNK_RECOVERY_SCRIPT, {
    URL,
    navigator: { onLine: true },
    sessionStorage: { getItem: k => storage.get(k), setItem: (k,v) => storage.set(k,v) },
    location: { href: 'https://norteconcursos.xyz/', replace: url => redirects.push(url) },
    window: { addEventListener(name, handler) { listeners[name] = handler; } },
  });
  listeners.error({ target: { tagName: 'LINK', rel: 'modulepreload' } });
  listeners.error({ target: { tagName: 'IMG' } });
  assert.equal(redirects.length, 0);
  const failure = { target: { tagName: 'SCRIPT', type: 'module' } };
  listeners.error(failure);
  listeners.error(failure);
  assert.equal(redirects.length, 1);
  assert.match(redirects[0], /_nc_reload=/);
});

test('brand opening retains original assets and completes within the watchdog budget', async () => {
  const { readFileSync } = await import('node:fs');
  const loader = readFileSync(new URL('../src/components/brand/CompassLoader.tsx', import.meta.url), 'utf8');
  const boot = readFileSync(new URL('../src/components/PlatformLoadingScreen.tsx', import.meta.url), 'utf8');
  assert.match(loader, /norte-identity\/emblema\.svg/);
  assert.match(loader, /norte-identity\/nome-escuro\.svg/);
  const seconds = Number(loader.match(/\.ncl-brand-lockup\{[^}]*animation:ncl-brand-resolve ([\d.]+)s/)?.[1]);
  const watchdogMs = Number(boot.match(/setTimeout\(finish, (\d+)\)/)?.[1]);
  assert.ok(seconds > 0 && seconds * 1000 < watchdogMs);
  assert.match(boot, /event\.animationName === "ncl-brand-resolve"/);
  assert.match(loader, /prefers-reduced-motion:reduce/);
  const intro = loader.slice(loader.indexOf("  if (intro) {"), loader.indexOf("  return (\n    <div", loader.indexOf("  if (intro) {")));
  assert.match(intro, /ncl-brand-emblem/);
  assert.doesNotMatch(intro, /ncl-ring|ncl-bar|ncl-topo/);
  assert.match(boot, /norte-booted/);
  assert.match(boot, /_nc_reload/);
});
