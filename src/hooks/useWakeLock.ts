import { useCallback, useEffect, useRef, useState } from "react";

type WakeLockSentinel = { release: () => Promise<void>; addEventListener: (type: "release", listener: () => void) => void };
type WakeLockNavigator = Navigator & { wakeLock?: { request: (type: "screen") => Promise<WakeLockSentinel> } };

/**
 * Mantém a tela acesa (API Wake Lock). O navegador solta o bloqueio sozinho quando a aba
 * perde visibilidade (troca de app, bloqueio do aparelho); ao voltar visível, pede de novo
 * se ainda estava ativo — sem isso, o Modo TV apagaria a tela no primeiro minuto parado.
 */
export function useWakeLock() {
  const [active, setActive] = useState(false);
  const sentinel = useRef<WakeLockSentinel | null>(null);
  const wanted = useRef(false);

  const request = useCallback(async () => {
    wanted.current = true;
    const nav = navigator as WakeLockNavigator;
    if (!nav.wakeLock) return false;
    try {
      const lock = await nav.wakeLock.request("screen");
      if (!wanted.current) {
        void lock.release().catch(() => {});
        return false;
      }
      sentinel.current = lock;
      setActive(true);
      lock.addEventListener("release", () => {
        sentinel.current = null;
        setActive(false);
      });
      return true;
    } catch {
      return false;
    }
  }, []);

  const release = useCallback(() => {
    wanted.current = false;
    const lock = sentinel.current;
    sentinel.current = null;
    setActive(false);
    if (lock) void lock.release().catch(() => {});
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      if (wanted.current && document.visibilityState === "visible" && !sentinel.current) void request();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [request]);

  useEffect(() => () => release(), [release]);

  return { active, supported: typeof navigator !== "undefined" && "wakeLock" in navigator, request, release };
}
