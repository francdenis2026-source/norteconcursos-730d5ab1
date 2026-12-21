import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useAuthStatus } from "@/components/auth/AuthStatusProvider";
import { documentStartup } from "@/lib/startupSequence";
export { finishInitialLoading } from "@/lib/startupSequence";

import { OPENING_CSS } from "@/components/brand/NorthOpening";
import { NorteOpening, NORTE_OPENING_CSS, OPENING_DURATION_MS } from "@/components/brand/NorteOpening";

/** Estilos críticos em linha: a abertura aparece no primeiro quadro, sem esperar JS, fontes ou imagens. */
export const INITIAL_LOADING_CSS = `
html[data-norte-splash=hold]{overflow:hidden;scrollbar-gutter:auto!important;background:#0c0e11}
html[data-norte-splash=hold] #norte-app-content{visibility:hidden;opacity:0;pointer-events:none}
${NORTE_OPENING_CSS}
${OPENING_CSS}
#norte-initial-loading{z-index:10000;display:none}
html[data-norte-splash=hold] #norte-initial-loading{display:grid}
html[data-norte-boot=ready]:not([data-norte-skip-splash]) #norte-initial-loading{display:grid;animation:nop-out .42s cubic-bezier(.4,0,.2,1) forwards;pointer-events:none}
html[data-norte-skip-splash] #norte-initial-loading{display:none!important}
html[data-norte-splash=hold] :is(.platform-signature,.dev-strip){display:none!important}
`;

// Abertura de marca: exclusivamente na primeira entrada pública da sessão.
// Dura apenas o tempo da apresentação e sai assim que o app está pronto; o teto cobre redes lentas.
// Em acessos seguintes da sessão, atualizações e movimento reduzido, o app abre direto, sem espera.
export const INITIAL_LOADING_WATCHDOG = `(() => {
  const root = document.documentElement;
  if (root.dataset.norteStartupClaimed === "1" || root.dataset.norteBoot === "ready") return;
  root.dataset.norteStartupClaimed = "1";
  const params = new URLSearchParams(location.search);
  const navigation = window.performance?.getEntriesByType?.("navigation")?.[0];
  let internal = false;
  try { internal = Boolean(document.referrer) && new URL(document.referrer).origin === location.origin; } catch {}
  const callback = params.has("code") || params.has("error") || /(?:access_token|refresh_token|type=recovery)=?/.test(location.hash || "");
  // "reload" (F5/puxar pra atualizar) não replay a abertura. "back_forward" NÃO entra aqui:
  // celular/tablet descartam a aba em segundo plano por memória com muito mais frequência que
  // desktop, e ao restaurar o navegador classifica isso como "back_forward" (não "navigate")
  // mesmo sendo, pro usuário, uma entrada nova e direta — isso escondia a abertura só nesses
  // aparelhos. A regra de uma vez por sessão (sessionStorage abaixo) já evita repetição de verdade.
  const directHome = location.pathname === "/" && !internal && !callback && navigation?.type !== "reload";
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  const key = "norte-opening:v8";
  let seen = false;
  try { seen = sessionStorage.getItem(key) === "1"; } catch {}
  // Claim before starting: even an interrupted opening cannot replay on the next page.
  try { sessionStorage.setItem(key, "1"); } catch {}
  function reveal() {
    delete root.dataset.norteSplash;
    root.dataset.norteBoot = "ready";
    root.dataset.norteStartupStage = "ready";
  }
  if (!directHome || reduced || seen || params.has("_nc_reload")) {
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
  setTimeout(() => { minDone = true; check(); }, ${OPENING_DURATION_MS});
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
