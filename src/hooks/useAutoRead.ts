import { useEffect, useRef, type RefObject } from "react";

const IDLE_MS = 90_000;

/**
 * Reconhece sozinho a parte lida: precisa ficar na tela pelo tempo mínimo de leitura e ter o fim alcançado.
 * Aba escondida ou aluno parado não contam tempo.
 */
export function useAutoRead({ id, seconds, element, box, onRead }: {
  /** Parte na tela; null quando já foi lida ou não deve contar. */
  id: string | null; seconds: number; element: () => HTMLElement | null; box: RefObject<HTMLElement | null>; onRead: () => void;
}) {
  const latest = useRef({ id, seconds, element, onRead });
  useEffect(() => { latest.current = { id, seconds, element, onRead }; });
  useEffect(() => {
    const spent = new Map<string, number>();
    const ended = new Set<string>();
    let active = Date.now();
    const touch = () => { active = Date.now(); };
    const events = ["pointerdown", "pointermove", "keydown", "wheel", "touchmove"] as const;
    for (const name of events) window.addEventListener(name, touch, { passive: true });
    const timer = window.setInterval(() => {
      const now = latest.current;
      if (!now.id || document.hidden || Date.now() - active > IDLE_MS) return;
      const el = now.element(), view = box.current;
      if (!el || !view) return;
      const time = (spent.get(now.id) ?? 0) + 1;
      spent.set(now.id, time);
      if (el.getBoundingClientRect().bottom <= view.getBoundingClientRect().bottom + 32) ended.add(now.id);
      if (time >= now.seconds && ended.has(now.id)) now.onRead();
    }, 1000);
    return () => {
      window.clearInterval(timer);
      for (const name of events) window.removeEventListener(name, touch);
    };
  }, [box]);
}
