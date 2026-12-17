import { useQuestionResponseClock } from "./useQuestionResponseClock";

/** Mounted per question: use the same monotonic, visibility and idle policy as logged-in study. */
export function useGuestQuestionTimer(completed: boolean) {
  const clock = useQuestionResponseClock("guest-question", !completed);
  return { seconds: clock.seconds, paused: clock.paused };
}
