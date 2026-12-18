import { useEffect, useRef, useState } from "react";
import { idleSeconds, IDLE_PAUSE_SECONDS, startActivityTracking } from "@/lib/activity";
import { activeQuestionIntervalMs } from "@/lib/questionTrainerTiming";

/** Visible reading time, reset on each question visit. Browser timing is advisory, not proof of integrity. */
export const MIN_QUESTION_MS = 4000;
export const questionSeconds = (ms: number) => Math.min(86399, Math.max(0, Math.floor(ms / 1000)));
export function useQuestionResponseClock(key: string, running = true, startMs = 0) {
  const current = useRef({ key, elapsed: startMs, since: null as number | null });
  const [, redraw] = useState(0);
  useEffect(() => {
    if (current.current.key !== key) current.current = { key, elapsed: startMs, since: null };
    const state = current.current;
    const stopActivity = running ? startActivityTracking() : undefined;
    // Keep the precise clock for validation, but repaint only visible changes.
    let shownSecond = -1;
    let wasPaused = false;
    let wasReady = false;
    const sync = () => {
      const now = performance.now();
      if (state.since !== null) state.elapsed += activeQuestionIntervalMs(state.since, now, idleSeconds(), IDLE_PAUSE_SECONDS);
      state.since = running && !document.hidden && idleSeconds() < IDLE_PAUSE_SECONDS ? now : null;
      const second = questionSeconds(state.elapsed);
      const paused = state.since === null && running;
      const ready = running && state.elapsed >= MIN_QUESTION_MS;
      if (second !== shownSecond || paused !== wasPaused || ready !== wasReady) {
        shownSecond = second;
        wasPaused = paused;
        wasReady = ready;
        redraw(n => n + 1);
      }
    };
    sync();
    const interval = running ? window.setInterval(sync, 250) : undefined;
    document.addEventListener("visibilitychange", sync);
    return () => {
      if (interval !== undefined) window.clearInterval(interval);
      document.removeEventListener("visibilitychange", sync);
      stopActivity?.();
      if (state.since !== null) state.elapsed += activeQuestionIntervalMs(state.since, performance.now(), idleSeconds(), IDLE_PAUSE_SECONDS);
      state.since = null;
    };
    // startMs só vale na chegada a uma nova chave (retomada de sessão guardada).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, running]);
  const milliseconds = () => {
    const state = current.current;
    if (state.key !== key) return 0;
    return state.elapsed + (state.since === null ? 0 : activeQuestionIntervalMs(state.since, performance.now(), idleSeconds(), IDLE_PAUSE_SECONDS));
  };
  const ms = milliseconds();
  return {
    seconds: questionSeconds(ms),
    remaining: Math.max(0, Math.ceil((MIN_QUESTION_MS - ms) / 1000)),
    ready: running && ms >= MIN_QUESTION_MS,
    paused: current.current.since === null && running,
    canAnswer: () => running && !document.hidden && idleSeconds() < IDLE_PAUSE_SECONDS && milliseconds() >= MIN_QUESTION_MS,
    readSeconds: () => questionSeconds(milliseconds()),
  };
}
