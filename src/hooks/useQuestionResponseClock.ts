import { useEffect, useRef, useState } from "react";

/** Visible reading time, reset on each question visit. Browser timing is advisory, not proof of integrity. */
export const MIN_QUESTION_MS = 4000;
export const questionSeconds = (ms: number) => Math.min(86399, Math.max(0, Math.floor(ms / 1000)));
export function useQuestionResponseClock(key: string, running = true) {
  const current = useRef({ key, elapsed: 0, since: null as number | null });
  const [, redraw] = useState(0);
  useEffect(() => {
    if (current.current.key !== key) current.current = { key, elapsed: 0, since: null };
    const state = current.current;
    const sync = () => {
      const now = performance.now();
      if (state.since !== null) state.elapsed += Math.max(0, now - state.since);
      state.since = running && !document.hidden ? now : null;
      redraw(n => n + 1);
    };
    sync();
    const interval = running ? window.setInterval(sync, 200) : undefined;
    document.addEventListener("visibilitychange", sync);
    return () => {
      if (interval !== undefined) window.clearInterval(interval);
      document.removeEventListener("visibilitychange", sync);
      if (state.since !== null) state.elapsed += Math.max(0, performance.now() - state.since);
      state.since = null;
    };
  }, [key, running]);
  const milliseconds = () => {
    const state = current.current;
    if (state.key !== key) return 0;
    return state.elapsed + (state.since === null ? 0 : Math.max(0, performance.now() - state.since));
  };
  const ms = milliseconds();
  return {
    seconds: questionSeconds(ms),
    remaining: Math.max(0, Math.ceil((MIN_QUESTION_MS - ms) / 1000)),
    ready: running && ms >= MIN_QUESTION_MS,
    canAnswer: () => running && !document.hidden && milliseconds() >= MIN_QUESTION_MS,
    readSeconds: () => questionSeconds(milliseconds()),
  };
}
