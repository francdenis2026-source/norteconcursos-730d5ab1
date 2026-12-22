import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useAuthStatus } from "@/components/auth/AuthStatusProvider";
import { documentStartup } from "@/lib/startupSequence";
export { finishInitialLoading } from "@/lib/startupSequence";

import { OPENING_CSS } from "@/components/brand/NorthOpening";
import { STYLES_READY_ID } from "@/lib/openingFirstHtml";
import { NorteOpening, NORTE_OPENING_CSS, OPENING_DURATION_MS, OPENING_EMBLEM } from "@/components/brand/NorteOpening";

/** Estilos críticos em linha: a abertura aparece no primeiro quadro, sem esperar JS, fontes ou imagens. */
export const INITIAL_LOADING_CSS = `
html[data-norte-splash=hold]{overflow:hidden;scrollbar-gutter:auto!important;background:#0b1116}
html[data-norte-splash=hold] #norte-app-content{visibility:hidden;opacity:0;pointer-events:none}
#norte-initial-loading .nop-shield img{transition:opacity .3s ease-out}
html[data-norte-emblem=wait] #norte-initial-loading .nop-shield img{opacity:0}
html[data-norte-css=wait] #norte-app-content{visibility:hidden}
${NORTE_OPENING_CSS}
${OPENING_CSS}
#norte-initial-loading{z-index:10000;display:none}
html[data-norte-splash=hold] #norte-initial-loading{display:grid}
html[data-norte-boot=ready]:not([data-norte-skip-splash]) #norte-initial-loading{display:grid;animation:nop-veil .46s .14s ease-in-out forwards;pointer-events:none}
html[data-norte-boot=ready] #norte-initial-loading :is(.nop-stage,.nop-credit){animation:nop-leave .24s ease-in forwards}
html[data-norte-boot=ready] #norte-initial-loading .nop-wait{display:none}
html[data-norte-skip-splash] #norte-initial-loading{display:none!important}
html[data-norte-splash=hold] :is(.platform-signature,.dev-strip){display:none!important}
`;

// Abertura de marca: toca sempre que a homepage é aberta direto ou atualizada (F5).
// Navegação entre páginas do site, login, painel e movimento reduzido abrem sem ela.
// Dura o tempo da apresentação e sai quando o app está pronto; o teto de 8s cobre redes lentas
// sem revelar a página antes de ela estar pronta (o que parecia carregar duas vezes).
export const INITIAL_LOADING_WATCHDOG = `(() => {
  const root = document.documentElement;
  if (root.dataset.norteStartupClaimed === "1" || root.dataset.norteBoot === "ready") return;
  root.dataset.norteStartupClaimed = "1";
  const params = new URLSearchParams(location.search);
  const navigation = window.performance?.getEntriesByType?.("navigation")?.[0];
  let internal = false;
  try { internal = Boolean(document.referrer) && new URL(document.referrer).origin === location.origin; } catch {}
  const callback = params.has("code") || params.has("error") || /(?:access_token|refresh_token|type=recovery)=?/.test(location.hash || "");
  const directHome = location.pathname === "/" && !internal && !callback;
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  function reveal() {
    delete root.dataset.norteSplash;
    root.dataset.norteBoot = "ready";
    root.dataset.norteStartupStage = "ready";
  }
  if (!directHome || reduced || params.has("_nc_reload")) {
    root.dataset.norteSkipSplash = "true";
    const t = setTimeout(reveal, 4000);
    window.addEventListener("norte:app-ready", () => { clearTimeout(t); reveal(); }, { once: true });
    window.addEventListener("norte:boot-ready", () => clearTimeout(t), { once: true });
    return;
  }
  root.dataset.norteSplash = "hold";
  // Em rede lenta o brasão aparece inteiro, nunca em faixas enquanto baixa.
  if (window.Image) {
    root.dataset.norteEmblem = "wait";
    const emblem = new window.Image();
    emblem.onload = emblem.onerror = () => { root.dataset.norteEmblem = "ready"; };
    emblem.src = "${OPENING_EMBLEM}";
  }
  let minDone = false, appReady = root.dataset.norteAppReady === "1", done = false;
  function release() {
    if (done) return;
    // Nunca mostra a página antes de os estilos chegarem.
    if (root.dataset.norteCss === "wait") { window.addEventListener("norte:css-ready", release, { once: true }); return; }
    done = true;
    clearTimeout(cap);
    reveal();
  }
  function check() { if (minDone && appReady) release(); }
  setTimeout(() => { minDone = true; check(); }, ${OPENING_DURATION_MS});
  const cap = setTimeout(release, 8000);
  window.addEventListener("norte:app-ready", () => { appReady = true; check(); });
})();`;

/** Roda depois das folhas de estilo (ver openingFirstHtml): o navegador só a executa com elas prontas. */
const STYLES_READY_SCRIPT = `document.documentElement.dataset.norteCss="ready";window.dispatchEvent(new Event("norte:css-ready"));`;

export function InitialLoadingScreen() {
  return (
    <>
      <NorteOpening id="norte-initial-loading" status="Preparando sua área de estudos" />
      <script id={STYLES_READY_ID} dangerouslySetInnerHTML={{ __html: STYLES_READY_SCRIPT }} />
    </>
  );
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
