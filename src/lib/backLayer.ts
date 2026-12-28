import { useEffect, useRef } from "react";

/**
 * Camadas abertas por cima da página (janela de vídeo, vídeo em tela cheia). Cada uma ocupa uma posição do
 * histórico, então o Voltar do celular, do navegador ou da barra fecha a camada e deixa o aluno na mesma tela.
 */
type Layer = { id: string; at: number; close: () => void };
const open: Layer[] = [];
let skip = 0;
let count = 0;
type State = { norteLayer?: string; __TSR_index?: number } | null;
const state = () => window.history.state as State;

/** Deve ser registrado antes do roteador: para ele, a página não mudou. */
export function onLayerPop(event: Pick<Event, "stopImmediatePropagation">) {
  if (skip) {
    skip--;
    event.stopImmediatePropagation();
    // Janela fechada com o vídeo ampliado: eram duas posições, devolve a outra também.
    if (state()?.norteLayer && !open.some((item) => item.id === state()?.norteLayer)) {
      skip++;
      window.history.back();
    }
    return;
  }
  const top = open[open.length - 1];
  // Só é da camada o Voltar que chega à posição logo abaixo dela; o resto é troca de página, do roteador.
  if (!top || (state()?.__TSR_index ?? 0) !== top.at - 1) return;
  open.pop();
  event.stopImmediatePropagation();
  top.close();
}

/** Fecha a camada do topo pelo histórico; false quando não há nenhuma. */
export function closeTopLayer(): boolean {
  const top = open[open.length - 1];
  if (!top) return false;
  if (state()?.norteLayer === top.id) window.history.back();
  else {
    open.pop();
    top.close();
  }
  return true;
}

export function openLayer(close: () => void): () => void {
  const now = state();
  const reuse = !!now?.norteLayer && !open.some((item) => item.id === now.norteLayer);
  const at = (now?.__TSR_index ?? 0) + (reuse ? 0 : 1);
  const layer: Layer = { id: `v${Date.now()}-${++count}`, at, close };
  open.push(layer);
  // Método nativo: o roteador intercepta o do objeto e trataria a camada como troca de página.
  const next = { ...now, norteLayer: layer.id, key: layer.id, __TSR_key: layer.id, __TSR_index: at };
  History.prototype[reuse ? "replaceState" : "pushState"].call(window.history, next, "");
  return () => {
    const position = open.indexOf(layer);
    if (position < 0) return; // já fechada pelo Voltar
    open.splice(position, 1);
    // Fechada pelo botão da tela: devolve a posição do histórico, a não ser que o aluno já tenha ido a outra página.
    window.setTimeout(() => {
      if (state()?.norteLayer !== layer.id) return;
      skip++;
      window.history.back();
    }, 0);
  };
}

export function useBackLayer(active: boolean, close: () => void) {
  const latest = useRef(close);
  latest.current = close;
  useEffect(() => (active ? openLayer(() => latest.current()) : undefined), [active]);
}
