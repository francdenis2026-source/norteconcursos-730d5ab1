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

// A abertura de marca também atende ao primeiro acesso pelo app instalado.
export const INITIAL_LOADING_WATCHDOG = `(() => {
  const root = document.documentElement;
  const path = location.pathname;
  const home = path === "/";
  const standalone = navigator.standalone === true ||
    window.matchMedia?.("(display-mode: standalone), (display-mode: minimal-ui)")?.matches;
  const params = new URLSearchParams(location.search);
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  const pwaLaunch = path === "/dashboard" && (standalone || params.get("source") === "pwa");
  const opening = home || pwaLaunch;
  const introKey = "norte-booted:signature-v2";
  function reveal() {
    delete root.dataset.homeIntro;
    root.dataset.norteBoot = "ready";
    root.dataset.norteStartupStage = "ready";
  }
  let seen = false;
  try { seen = sessionStorage.getItem(introKey) === "1"; } catch {}
  if (reduced || params.has("_nc_reload") || (opening && seen) ||
      (!opening && (standalone || path.startsWith("/dashboard") ||
        window.matchMedia?.("(max-width: 68.75rem), (pointer: coarse)")?.matches))) {
    root.dataset.norteSkipSplash = "true";
    reveal();
    return;
  }
  // A nova marca toca uma vez por sessão, inclusive ao abrir o PWA.
  // O limite absoluto cobre redes lentas e animações que não disparam.
  if (opening) {
    root.dataset.homeIntro = "true";
    let finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      document.removeEventListener("animationend", onEnd);
      window.removeEventListener("norte:boot-ready", finish);
      clearTimeout(timer);
      try { sessionStorage.setItem(introKey, "1"); } catch {}
      reveal();
    }
    function onEnd(event) {
      if (event.animationName === "ncl-brand-resolve" && event.target.closest?.("#norte-initial-loading")) finish();
    }
    const timer = setTimeout(finish, 2400);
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
    if (document.documentElement.dataset["homeIntro"]) return;
    if ((pathname.startsWith("/dashboard") || pathname.startsWith("/auth")) && isLoading && !error) return;
    documentStartup().routeReady(pathname);
  }, [pathname, status, isLoading, error]);
  return null;
}
