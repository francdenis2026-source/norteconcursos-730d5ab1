import * as React from "react";

/**
 * Aba deslizante (uma das 10 animações de assinatura): mede a aba ativa dentro do container
 * (TabsList) e devolve o estilo de uma barrinha que desliza até ela, em vez de só trocar de cor
 * na hora. Usado em telas isoladas de abas, fora do topo do painel/Treinador (CSS frágil demais
 * para um indicador medido por posição).
 *
 * Observa `data-state` com MutationObserver, então funciona tanto com `Tabs` controlado
 * (`value`/`onValueChange`) quanto descontrolado (`defaultValue`) — `activeValue` é opcional, só
 * para forçar uma remedição imediata quando o chamador já sabe o valor atual.
 */
export function useSlidingTabIndicator(
  containerRef: React.RefObject<HTMLElement | null>,
  activeValue?: string,
) {
  const [style, setStyle] = React.useState<React.CSSProperties>({ opacity: 0 });

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const active = container.querySelector<HTMLElement>('[data-state="active"]');
      if (!active) {
        setStyle({ opacity: 0 });
        return;
      }
      const containerBox = container.getBoundingClientRect();
      const activeBox = active.getBoundingClientRect();
      setStyle({
        opacity: 1,
        transform: `translate(${activeBox.left - containerBox.left}px, ${activeBox.bottom - containerBox.top - 2}px)`,
        width: activeBox.width,
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    const mo = new MutationObserver(measure);
    mo.observe(container, { attributes: true, attributeFilter: ["data-state"], subtree: true });
    return () => {
      ro.disconnect();
      mo.disconnect();
    };
  }, [containerRef, activeValue]);

  return style;
}
