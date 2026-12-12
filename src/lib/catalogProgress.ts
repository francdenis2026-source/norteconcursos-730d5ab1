// Progresso do download do acervo de questões: permite mostrar a tela do Treinador já na abertura,
// com uma barra real, em vez de bloquear tudo atrás de um carregamento sem informação.
import * as React from "react";

let loaded = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((fn) => fn());

export const catalogProgress = {
  reset() {
    loaded = 0;
    emit();
  },
  add(rows: number) {
    loaded += rows;
    emit();
  },
  get: () => loaded,
  subscribe(fn: () => void) {
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  },
};

/** Número de linhas do acervo já baixadas na carga em andamento. */
export function useCatalogProgress(): number {
  return React.useSyncExternalStore(catalogProgress.subscribe, catalogProgress.get, () => 0);
}
