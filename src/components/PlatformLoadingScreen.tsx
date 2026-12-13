import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useAuthStatus } from "@/components/auth/AuthStatusProvider";
import { documentStartup } from "@/lib/startupSequence";
export { finishInitialLoading } from "@/lib/startupSequence";

import { NorthOpening, OPENING_CSS } from "@/components/brand/NorthOpening";
import { COMPASS_LOADER_CSS } from "@/components/brand/CompassLoader";

/** Inline critical styles keep the initial server-rendered screen independent of route JS/fonts.
 */
export const INITIAL_LOADING_CSS = `
html:not([data-norte-boot=ready]){overflow:hidden;scrollbar-gutter:auto!important;background:#0b141b}
html:not([data-norte-boot=ready]) #norte-app-content{visibility:hidden;opacity:0;pointer-events:none}
${COMPASS_LOADER_CSS}
${OPENING_CSS}
#norte-initial-loading{z-index:10000;opacity:1;visibility:visible;transition:opacity .15s ease,visibility .15s ease;pointer-events:auto}
html[data-norte-boot=ready] #norte-initial-loading{opacity:0;visibility:hidden;pointer-events:none}
html[data-norte-skip-splash] #norte-initial-loading{display:none!important}
@media(prefers-reduced-motion:reduce){#norte-initial-loading{transition:none}}
`;

// O app instalado já tem a tela nativa do sistema. Durante a validação
// do painel, mantenha apenas o indicador compartilhado de sessão.
export const INITIAL_LOADING_WATCHDOG = `(() => {
  const root = document.documentElement;
  const path = location.pathname;
  const direct = path === "/" || path === "/dashboard" || path.startsWith("/dashboard/") ||
    window.matchMedia?.("(display-mode: standalone), (max-width: 68.75rem), (pointer: coarse)")?.matches ||
    navigator.standalone === true;
  function reveal() {
    root.dataset.norteBoot = "ready";
    root.dataset.norteStartupStage = "ready";
  }
  let seen = false;
  try {
    seen = sessionStorage.getItem("norte-booted") === "1";
    sessionStorage.setItem("norte-booted", "1");
  } catch {}
  if (direct || seen) {
    root.dataset.norteSkipSplash = "true";
    reveal();
    return;
  }
  const timeout = setTimeout(reveal, 6000);
  window.addEventListener("norte:boot-ready", () => clearTimeout(timeout), { once: true });
})();`;

export function InitialLoadingScreen() {
  return <NorthOpening boot />;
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
