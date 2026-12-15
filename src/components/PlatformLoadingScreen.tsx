import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useAuthStatus } from "@/components/auth/AuthStatusProvider";
import { documentStartup } from "@/lib/startupSequence";
export { finishInitialLoading } from "@/lib/startupSequence";

import { OPENING_CSS } from "@/components/brand/NorthOpening";
import { CompassLoader, COMPASS_LOADER_CSS } from "@/components/brand/CompassLoader";

/** Inline critical styles keep the initial server-rendered screen independent of route JS/fonts.
 */
export const INITIAL_LOADING_CSS = `
html:not([data-norte-boot=ready]){overflow:hidden;scrollbar-gutter:auto!important;background:#0b141b}
html:not([data-norte-boot=ready]) #norte-app-content{visibility:hidden;opacity:0;pointer-events:none}
${COMPASS_LOADER_CSS}
${OPENING_CSS}
#norte-initial-loading{z-index:10000}
html[data-norte-skip-splash] #norte-initial-loading,
html[data-norte-boot=ready] #norte-initial-loading{display:none!important}
html:not([data-norte-boot=ready]) :is(.platform-signature,.dev-strip){display:none!important}
`;

// O app instalado já tem a tela nativa do sistema. Durante a validação
// do painel, mantenha apenas o indicador compartilhado de sessão.
export const INITIAL_LOADING_WATCHDOG = `(() => {
  const root = document.documentElement;
  const path = location.pathname;
  const home = path === "/";
  const direct = path === "/dashboard" || path.startsWith("/dashboard/") ||
    window.matchMedia?.("(display-mode: standalone), (prefers-reduced-motion: reduce)")?.matches ||
    (!home && window.matchMedia?.("(max-width: 68.75rem), (pointer: coarse)")?.matches) ||
    navigator.standalone === true;
  function reveal() {
    delete root.dataset.homeIntro;
    root.dataset.norteBoot = "ready";
    root.dataset.norteStartupStage = "ready";
  }
  let seen = false;
  try {
    seen = sessionStorage.getItem("norte-booted") === "1";
    sessionStorage.setItem("norte-booted", "1");
  } catch {}
  if (direct || seen || new URLSearchParams(location.search).has("_nc_reload")) {
    root.dataset.norteSkipSplash = "true";
    reveal();
    return;
  }
  // O HTML da home já está pronto no servidor. A assinatura da marca é breve
  // e não depende da sessão, da rede ou da hidratação do React.
  if (home) {
    root.dataset.homeIntro = "true";
    // As folhas de estilo podem atrasar o primeiro quadro. Contar a partir da
    // animação real e limitar a espera se ela não disparar.
    function finish() {
      document.removeEventListener("animationend", onEnd);
      clearTimeout(timer);
      reveal();
    }
    function onEnd(event) {
      if (event.animationName === "ncl-brand-resolve" && event.target.closest?.("#norte-initial-loading")) finish();
    }
    const timer = setTimeout(finish, 1600);
    document.addEventListener("animationend", onEnd);
    window.addEventListener("norte:boot-ready", finish, { once: true });
    return;
  }
  const timeout = setTimeout(reveal, 6000);
  window.addEventListener("norte:boot-ready", () => clearTimeout(timeout), { once: true });
})();`;

export function InitialLoadingScreen() {
  return <CompassLoader id="norte-initial-loading" intro status="Preparando sua área de estudos…" />;
}

export function InitialLoadingReady() {
  const { isLoading, error } = useAuthStatus();
  const { pathname, status } = useRouterState({ select: state => ({ pathname: state.location.pathname, status: state.status }) });
  useEffect(() => {
    if (status === "pending") return;
    if (pathname === "/" && document.documentElement.dataset["homeIntro"]) return;
    if ((pathname.startsWith("/dashboard") || pathname.startsWith("/auth")) && isLoading && !error) return;
    documentStartup().routeReady(pathname);
  }, [pathname, status, isLoading, error]);
  return null;
}
