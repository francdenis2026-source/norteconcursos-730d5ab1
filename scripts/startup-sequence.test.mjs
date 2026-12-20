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

test('current opening respects reduced motion and bounded startup', async () => {
 const {readFileSync}=await import('node:fs');
 const loader=readFileSync(new URL('../src/components/brand/NorteOpening.tsx',import.meta.url),'utf8');
 const boot=readFileSync(new URL('../src/components/PlatformLoadingScreen.tsx',import.meta.url),'utf8');
 assert.match(loader,/prefers-reduced-motion:reduce/);
 assert.match(boot,/<NorteOpening/);
 assert.match(boot,/setTimeout\(release, 5000\)/);
 assert.match(boot,/minDone = true; check\(\); \}, \$\{OPENING_DURATION_MS\}\)/);
 assert.match(loader,/OPENING_DURATION_MS = 3400/);
});
test('opening is consistent across desktop, mobile and installed PWA', async () => {
 const {readFileSync}=await import('node:fs');
 const {runInNewContext}=await import('node:vm');
 const file=readFileSync(new URL('../src/components/PlatformLoadingScreen.tsx',import.meta.url),'utf8');
 const source=file.split('export const INITIAL_LOADING_WATCHDOG = `')[1].split('`;')[0].replace('${OPENING_DURATION_MS}', '3400');
 function boot({pathname='/',search='',standalone=false,reduced=false,seen=false,coarse=false}={}) {
  const dataset={}, storage=new Map([['norte-booted','1']]), events=new Map(), timers=new Map();
  if(seen) storage.set('norte-opening:v8','1');
  runInNewContext(source,{
   document:{documentElement:{dataset}},location:{pathname,search},URLSearchParams,
   navigator:{standalone},window:{matchMedia:q=>({matches:q.includes('reduced-motion')?reduced:coarse}),addEventListener:(k,v)=>events.set(k,v)},
   sessionStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},
   setTimeout:(fn,ms)=>(timers.set(ms,fn),ms),clearTimeout:ms=>timers.delete(ms)
  });
  return {dataset,storage,events,timers};
 }
 for(const options of [{},{coarse:true},{standalone:true,pathname:'/dashboard'},{pathname:'/auth'}]){
  const s=boot(options);
  assert.equal(s.dataset.norteSplash,'hold');
  s.events.get('norte:app-ready')();
  assert.equal(s.dataset.norteBoot,undefined);
  s.timers.get(3400)();
  assert.equal(s.dataset.norteBoot,'ready');
  assert.equal(s.storage.get('norte-opening:v8'),'1');
 }
 for(const options of [{seen:true},{reduced:true},{search:'?_nc_reload=1'}]){
  const s=boot(options);
  assert.equal(s.dataset.norteSkipSplash,'true');
  s.events.get('norte:app-ready')();
  assert.equal(s.dataset.norteBoot,'ready');
 }
 const skip=boot();
 skip.events.get('click')({target:{closest:()=>true}});
 assert.equal(skip.dataset.norteSplashSkipped,'true');
 assert.equal(skip.dataset.norteBoot,undefined);
 skip.events.get('norte:app-ready')();
 assert.equal(skip.dataset.norteBoot,'ready');
 const readySkip=boot();
 readySkip.events.get('norte:app-ready')();
 readySkip.events.get('click')({target:{closest:()=>true}});
 assert.equal(readySkip.dataset.norteBoot,'ready');
 const fallback=boot();fallback.timers.get(5000)();
 assert.equal(fallback.dataset.norteBoot,'ready');
 const skipped=boot({seen:true});skipped.timers.get(4000)();
 assert.equal(skipped.dataset.norteBoot,'ready');
});
