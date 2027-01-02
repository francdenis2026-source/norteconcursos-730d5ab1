import { useEffect, useState } from "react";

/**
 * Modo TV: liga o foco de workspace já existente (tela cheia real + esconde menus, ver
 * `useWorkspaceFullscreen`) uma vez, ao ativar, e soma o marcador `data-tv-mode` (letras
 * maiores, ver `tv-mode.css`). Fica ligado entre navegações até o aluno apertar "Sair do Modo
 * TV" (ou o controle flutuante em `DashboardLayout`) — de propósito não desliga sozinho se a
 * tela cheia sair por outro caminho (ex.: o Treinador restaura o menu ao abrir a configuração),
 * senão a tela sempre acesa e as letras grandes cairiam no meio da prática.
 */
const EVENT = "norte:tv-mode-change";
let active = false;

function apply(next: boolean) {
  active = next;
  if (next) document.documentElement.dataset["tvMode"] = "true";
  else delete document.documentElement.dataset["tvMode"];
  document.dispatchEvent(new CustomEvent<boolean>(EVENT, { detail: next }));
}

export function isTvModeActive() {
  return active;
}

export function enterTvMode() {
  if (active) return;
  apply(true);
  document.dispatchEvent(new Event("norte:workspace-enter"));
}

export function exitTvMode() {
  if (!active) return;
  apply(false);
  document.dispatchEvent(new Event("norte:workspace-exit"));
}

export function useTvMode() {
  const [state, setState] = useState(active);
  useEffect(() => {
    const sync = (event: Event) => setState((event as CustomEvent<boolean>).detail);
    document.addEventListener(EVENT, sync);
    return () => document.removeEventListener(EVENT, sync);
  }, []);
  return { active: state, enter: enterTvMode, exit: exitTvMode };
}
