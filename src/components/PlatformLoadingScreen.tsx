import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useAuthStatus } from "@/components/auth/AuthStatusProvider";
import { documentStartup } from "@/lib/startupSequence";
export { finishInitialLoading } from "@/lib/startupSequence";

import { OPENING_CSS } from "@/components/brand/NorthOpening";
import { NorteOpening, NORTE_OPENING_CSS, OPENING_DURATION_MS } from "@/components/brand/NorteOpening";

/** Estilos críticos em linha: a abertura aparece no primeiro quadro, sem esperar JS, fontes ou imagens. */
export const INITIAL_LOADING_CSS = `
html:not([data-norte-boot=ready]){overflow:hidden;scrollbar-gutter:auto!important;background:#0c0e11}
html:not([data-norte-boot=ready]) #norte-app-content{visibility:hidden;opacity:0;pointer-events:none}
${NORTE_OPENING_CSS}
${OPENING_CSS}
#norte-initial-loading{z-index:10000}
html[data-norte-boot=ready] #norte-initial-loading{animation:nop-out .42s cubic-bezier(.4,0,.2,1) forwards;pointer-events:none}
html[data-norte-skip-splash] #norte-initial-loading{display:none!important}
html:not([data-norte-boot=ready]) :is(.platform-signature,.dev-strip){display:none!important}
`;

// Abertura de marca: uma vez por sessão, em qualquer aparelho e página.
// Dura apenas o tempo da apresentação e sai assim que o app está pronto; o teto cobre redes lentas.
// Em acessos seguintes da sessão, atualizações e movimento reduzido, o app abre direto, sem espera.
export const INITIAL_LOADING_WATCHDOG = `(() => {
  const root = document.documentElement;
  const params = new URLSearchParams(location.search);
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  const key = "norte-opening:v8";
  let seen = false;
  try { seen = sessionStorage.getItem(key) === "1"; } catch {}
  function reveal() {
    delete root.dataset.norteSplash;
    root.dataset.norteBoot = "ready";
    root.dataset.norteStartupStage = "ready";
  }
  if (reduced || seen || params.has("_nc_reload")) {
    root.dataset.norteSkipSplash = "true";
    const t = setTimeout(reveal, 4000);
    window.addEventListener("norte:app-ready", () => { clearTimeout(t); reveal(); }, { once: true });
    window.addEventListener("norte:boot-ready", () => clearTimeout(t), { once: true });
    return;
  }
  root.dataset.norteSplash = "hold";
  let minDone = false, appReady = root.dataset.norteAppReady === "1", done = false;
  function release() {
    if (done) return;
    done = true;
    clearTimeout(cap);
    try { sessionStorage.setItem(key, "1"); } catch {}
    reveal();
  }
  function check() { if (minDone && appReady) release(); }
  const minimum = setTimeout(() => { minDone = true; check(); }, ${OPENING_DURATION_MS});
  // The SSR button works even before React hydrates; skipping never exposes an unready route.
  window.addEventListener("click", (event) => {
    if (done || !event.target?.closest?.("#norte-initial-loading [data-norte-skip]")) return;
    clearTimeout(minimum);
    root.dataset.norteSplashSkipped = "true";
    minDone = true;
    check();
  });
  const cap = setTimeout(release, 5000);
  window.addEventListener("norte:app-ready", () => { appReady = true; check(); });
})();`;

export function InitialLoadingScreen() {
  return <NorteOpening id="norte-initial-loading" status="Preparando sua área de estudos" />;
}

export function InitialLoadingReady() {
  const { isLoading, error } = useAuthStatus();
  const { pathname, status } = useRouterState({ select: state => ({ pathname: state.location.pathname, status: state.status }) });
  useEffect(() => {
    if (status === "pending") return;
    if ((pathname.startsWith("/dashboard") || pathname.startsWith("/auth")) && isLoading && !error) return;
    documentStartup().routeReady(pathname);
  }, [pathname, status, isLoading, error]);
  return null;
}
