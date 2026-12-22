import * as React from "react";

/**
 * Segurar pra confirmar: em vez de disparar `onConfirm` no clique, exige que o usuário
 * mantenha o toque/clique por `durationMs` — usado em ações que hoje disparam sem nenhuma
 * confirmação (ex.: sair da conta como admin).
 */
export function useHoldToConfirm(onConfirm: () => void, durationMs = 650) {
  const [holding, setHolding] = React.useState(false);
  const timer = React.useRef<number | null>(null);

  const clear = React.useCallback(() => {
    if (timer.current != null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
    setHolding(false);
  }, []);

  const start = React.useCallback(() => {
    if (timer.current != null) return;
    setHolding(true);
    timer.current = window.setTimeout(() => {
      timer.current = null;
      setHolding(false);
      onConfirm();
    }, durationMs);
  }, [onConfirm, durationMs]);

  React.useEffect(() => clear, [clear]);

  const handlers = React.useMemo(
    () => ({
      onPointerDown: (event: React.PointerEvent) => {
        if (event.button !== undefined && event.button !== 0) return;
        start();
      },
      onPointerUp: clear,
      onPointerLeave: clear,
      onPointerCancel: clear,
      onKeyDown: (event: React.KeyboardEvent) => {
        if ((event.key === "Enter" || event.key === " ") && timer.current == null) start();
      },
      onKeyUp: clear,
      onBlur: clear,
    }),
    [clear, start],
  );

  return { holding, handlers };
}
