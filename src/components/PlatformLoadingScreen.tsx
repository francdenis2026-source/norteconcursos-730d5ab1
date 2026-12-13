import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useAuthStatus } from "@/components/auth/AuthStatusProvider";
import { documentStartup } from "@/lib/startupSequence";
export { finishInitialLoading } from "@/lib/startupSequence";

import { CompassLoader, COMPASS_LOADER_CSS } from "@/components/brand/CompassLoader";

/** Inline critical styles keep the initial server-rendered screen independent of route JS/fonts.
 *  Tela única de carregamento (bússola apontando para o Norte), sem foto: pinta na hora e não pisca. */
export const INITIAL_LOADING_CSS = `
html:not([data-norte-boot=ready]){overflow:hidden;scrollbar-gutter:auto!important;background:#0b141b}
html:not([data-norte-boot=ready]) #norte-app-content{visibility:hidden;opacity:0;pointer-events:none}
${COMPASS_LOADER_CSS}
#norte-initial-loading{z-index:10000;opacity:1;visibility:visible;transition:opacity .15s ease,visibility .15s ease;pointer-events:auto}
html[data-norte-boot=ready] #norte-initial-loading{opacity:0;visibility:hidden;pointer-events:none}
html[data-norte-skip-splash] #norte-initial-loading{display:none!important}
@media(prefers-reduced-motion:reduce){#norte-initial-loading{transition:none}}
`;

// If hydration fails entirely, reveal SSR/error content instead of trapping the visitor.
// Roda no <head>, antes de qualquer pintura: se a abertura já foi vista nesta
// sessão, ela nem chega a aparecer. Na primeira vez, marca como vista de
// imediato — assim, mesmo um recarregamento forçado (ex.: versão nova
// publicada com a aba aberta) nunca repete a animação ao clicar num menu.
export const INITIAL_LOADING_WATCHDOG = `(()=>{var d=document.documentElement;try{if(sessionStorage.getItem('norte-booted')==='1'){d.dataset.norteSkipSplash='true';d.dataset.norteBoot='ready';d.dataset.norteStartupStage='ready';return}sessionStorage.setItem('norte-booted','1')}catch(e){}const t=setTimeout(()=>{d.dataset.norteBoot='ready';try{sessionStorage.setItem('norte-booted','1')}catch(e){}},6000);window.addEventListener('norte:boot-ready',()=>clearTimeout(t),{once:true})})();`;

export function InitialLoadingScreen() {
  return <CompassLoader id="norte-initial-loading" intro status="Preparando seu ambiente" label="Preparando a plataforma Norte Concursos" />;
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
