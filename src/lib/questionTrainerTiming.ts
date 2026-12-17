export type QuestionTimerState = {
  startedAt: number;
  pausedMs: number;
  pausedAt: number | null;
};

export function elapsedQuestionSeconds(state: QuestionTimerState, now: number): number {
  const pausedUntil = state.pausedAt ?? now;
  const activeMs = Math.max(0, pausedUntil - state.startedAt - state.pausedMs);
  return Math.floor(activeMs / 1000);
}

/** Only count the portion of a delayed timer callback before the inactivity threshold. */
export function activeQuestionIntervalMs(since: number, now: number, idle: number, limit: number): number {
  if (![since, now, idle, limit].every(Number.isFinite) || limit <= 0) return 0;
  const elapsed = Math.max(0, now - since);
  const overdue = Math.max(0, idle - limit) * 1000;
  return Math.min(limit * 1000, Math.max(0, elapsed - overdue));
}
