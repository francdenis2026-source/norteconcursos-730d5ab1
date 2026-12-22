import * as React from "react";

/**
 * Botão ímã: no desktop (ponteiro de precisão, sem toque), os botões escolhidos dentro do
 * container "puxam" levemente na direção do cursor quando ele se aproxima, e voltam ao lugar
 * quando ele se afasta. Não faz nada no celular/tablet (toque não tem hover) nem com movimento
 * reduzido.
 */
export function useMagneticButtons(selector: string, maxPull = 10, radius = 90) {
  const containerRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = Array.from(container.querySelectorAll<HTMLElement>(selector));
    if (!targets.length) return;

    const reset = (el: HTMLElement) => {
      el.style.transform = "";
    };

    const onMove = (event: PointerEvent) => {
      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = event.clientX - cx;
        const dy = event.clientY - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > radius) {
          reset(el);
          continue;
        }
        const pull = (1 - dist / radius) * maxPull;
        const angle = Math.atan2(dy, dx);
        el.style.transform = `translate(${Math.cos(angle) * pull}px, ${Math.sin(angle) * pull}px)`;
      }
    };

    const onLeave = () => targets.forEach(reset);

    container.addEventListener("pointermove", onMove);
    container.addEventListener("pointerleave", onLeave);
    return () => {
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
      targets.forEach(reset);
    };
  }, [selector, maxPull, radius]);

  return containerRef;
}
