export type StartupStage = 'preparing' | 'ready';

/** Reveal the application as soon as its route has hydrated; no intro media blocks startup. */
export function createStartupSequence(_homeDocument: boolean, reveal: () => void, publish: (stage: StartupStage) => void = () => {}) {
  // Keep startup flags in one object so every callback reads the same live state,
  // avoiding stale or missing closure bindings during preview hot updates.
  const state = { routeReady: false, revealed: false };
  const complete = () => {
    if (state.revealed || !state.routeReady) return;
    state.revealed = true;
    publish('ready');
    reveal();
  };
  return {
    routeReady(_pathname: string) {
      state.routeReady = true;
      complete();
    },
    prepareIntro() { return false; },
    showIntro() { return false; },
    settleIntro() { complete(); },
    forceReveal() { state.routeReady = true; complete(); },
  };
}

const sequences = new WeakMap<Document, ReturnType<typeof createStartupSequence>>();

export function finishInitialLoading() {
  if (typeof document === 'undefined' || document.documentElement.dataset['norteBoot'] === 'ready') return;
  // Durante a abertura de marca o app só avisa que está pronto; quem libera a tela é a própria abertura.
  if (document.documentElement.dataset['norteSplash'] === 'hold') {
    document.documentElement.dataset['norteAppReady'] = '1';
    window.dispatchEvent(new Event('norte:app-ready'));
    return;
  }
  document.documentElement.dataset['norteBoot'] = 'ready';
  document.documentElement.dataset['norteStartupStage'] = 'ready';
  // A abertura animada só toca na primeira carga da sessão; atualizações (F5, deploy novo) abrem direto.
  try { sessionStorage.setItem('norte-booted', '1'); } catch { /* storage is optional */ }
  window.dispatchEvent(new Event('norte:boot-ready'));
}

export function documentStartup() {
  let sequence = sequences.get(document);
  if (!sequence) {
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    let homeDocument = false;
    try { homeDocument = new URL(navigation?.name ?? window.location.href).pathname === '/'; } catch { /* reveal without film */ }
    sequence = createStartupSequence(homeDocument, finishInitialLoading, stage => {
      document.documentElement.dataset['norteStartupStage'] = stage;
    });
    sequences.set(document, sequence);
  }
  // A watchdog or error boundary may already have revealed the application.
  if (document.documentElement.dataset['norteBoot'] === 'ready') sequence.forceReveal();
  return sequence;
}
