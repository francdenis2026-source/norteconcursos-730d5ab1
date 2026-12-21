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
  const dataset = {};
  runInNewContext(CHUNK_RECOVERY_SCRIPT, {
    document: { documentElement: { dataset } },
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
  dataset.norteBoot = 'ready';
  storage.clear();
  listeners.unhandledrejection({ reason: new Error('Failed to fetch dynamically imported module') });
  assert.equal(redirects.length, 1, 'background import after hydration cannot reload the app');
});

test('current opening respects reduced motion and bounded startup', async () => {
 const {readFileSync}=await import('node:fs');
 const loader=readFileSync(new URL('../src/components/brand/NorteOpening.tsx',import.meta.url),'utf8');
 const boot=readFileSync(new URL('../src/components/PlatformLoadingScreen.tsx',import.meta.url),'utf8');
 assert.match(loader,/prefers-reduced-motion:reduce/);
 assert.match(boot,/<NorteOpening/);
 assert.match(boot,/setTimeout\(release, 8000\)/);
 assert.match(boot,/minDone = true; check\(\); \}, \$\{OPENING_DURATION_MS\}\)/);
 assert.match(loader,/OPENING_DURATION_MS = 3400/);
});
test('opening is homepage-only and replays on refresh, including blocked storage and menu navigation', async () => {
 const {readFileSync}=await import('node:fs');
 const {runInNewContext}=await import('node:vm');
 const file=readFileSync(new URL('../src/components/PlatformLoadingScreen.tsx',import.meta.url),'utf8');
 const source=file.split('export const INITIAL_LOADING_WATCHDOG = `')[1].split('`;')[0].replace('${OPENING_DURATION_MS}', '3400');
 function boot({pathname='/',search='',hash='',referrer='',navType='navigate',reduced=false,seen=false,blocked=false,existing={}}={}) {
  const dataset={...existing}, storage=new Map(), events=new Map(), timers=new Map();
  if(seen) storage.set('norte-opening:v8','1');
  const runtime={
   document:{documentElement:{dataset},referrer},location:{pathname,search,hash,origin:'https://norteconcursos.xyz'},URL,URLSearchParams,
   window:{performance:{getEntriesByType:()=>[{type:navType}]},matchMedia:()=>({matches:reduced}),addEventListener:(k,v)=>events.set(k,v)},
   sessionStorage:{getItem:k=>{if(blocked)throw Error('blocked');return storage.get(k)},setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)}},
   setTimeout:(fn,ms)=>(timers.set(ms,fn),ms),clearTimeout:ms=>timers.delete(ms)
  };
  runInNewContext(source,runtime);
  return {dataset,storage,events,timers,rerun:()=>runInNewContext(source,runtime)};
 }
 const first=boot();
 assert.equal(first.dataset.norteSplash,'hold');
 assert.equal(first.events.has('click'),false,'no intro skip control');
 first.events.get('norte:app-ready')();
 assert.equal(first.dataset.norteBoot,undefined);
 first.timers.get(3400)();
 assert.equal(first.dataset.norteBoot,'ready');
 first.rerun();
 assert.equal(first.dataset.norteSplash,undefined);
 for(const options of [{reduced:true},{search:'?_nc_reload=1'},{pathname:'/dashboard'},{pathname:'/dashboard/ranking',blocked:true},{pathname:'/auth'},{pathname:'/desafio-diario'},{referrer:'https://norteconcursos.xyz/dashboard',blocked:true},{search:'?code=abc'},{hash:'#access_token=abc'}]){
  const s=boot(options);
  assert.equal(s.dataset.norteSkipSplash,'true',JSON.stringify(options));
  assert.equal(s.dataset.norteSplash,undefined);
  s.events.get('norte:app-ready')();
  assert.equal(s.dataset.norteBoot,'ready');
 }
 // Celular/tablet descartam a aba em segundo plano por memória com muita frequência; ao
 // restaurar, o navegador classifica a entrada como "back_forward", não "navigate" — mesmo
 // sendo, pro usuário, uma visita nova e direta. Isso não pode esconder a abertura.
 const restored=boot({navType:'back_forward'});
 assert.equal(restored.dataset.norteSplash,'hold','back_forward on a direct homepage entry still plays the opening');
 assert.equal(restored.dataset.norteSkipSplash,undefined);
 const fallback=boot();fallback.timers.get(8000)();
 assert.equal(fallback.dataset.norteBoot,'ready');
 const refreshed=boot({navType:'reload'});
 assert.equal(refreshed.dataset.norteSplash,'hold','F5 na homepage repete a abertura');
 const skipped=boot({reduced:true});skipped.timers.get(4000)();
 assert.equal(skipped.dataset.norteBoot,'ready');
 const loader=readFileSync(new URL('../src/components/brand/NorteOpening.tsx',import.meta.url),'utf8');
 assert.doesNotMatch(loader,/Pular abertura|data-norte-skip/);
});

test('only the homepage startup can play automatically; login and dashboard never replay it', async () => {
  const { readFileSync } = await import('node:fs');
  for (const path of ['../src/components/brand/CompassLoader.tsx', '../src/components/dashboard/DashboardLayout.tsx', '../src/routes/auth.tsx']) {
    const source = readFileSync(new URL(path, import.meta.url), 'utf8');
    assert.doesNotMatch(source, /LoginOpening|norte-opening:login|onSkip=|Pular abertura/, path);
  }
});
