/**
 * No computador a aula ocupa a janela inteira, mas a barra principal pode ficar
 * por cima dela. Mede a sobreposição real (topo e rodapé) e devolve o quanto recuar.
 */
export function lessonPanelFit(panel: HTMLElement, topbar: HTMLElement | null): { top: number; bottom: number } {
  const box = panel.getBoundingClientRect();
  const bar = topbar?.getClientRects().length && getComputedStyle(topbar).visibility !== "hidden" ? topbar.getBoundingClientRect() : null;
  return {
    top: bar && bar.height > 0 ? Math.max(0, Math.ceil(bar.bottom - box.top)) : 0,
    bottom: Math.max(0, Math.ceil(box.bottom - window.innerHeight)),
  };
}
