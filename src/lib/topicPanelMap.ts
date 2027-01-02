export type TopicMapState = "ok" | "erro" | "skip" | "pend";
export type TopicMapFilter = "all" | "unanswered" | "wrong" | "skipped";

export function matchesTopicMapFilter(state: TopicMapState, filter: TopicMapFilter): boolean {
  if (filter === "all") return true;
  if (filter === "unanswered") return state === "pend" || state === "skip";
  if (filter === "wrong") return state === "erro";
  return state === "skip";
}

export function nextUnansweredTopicMapIndex(states: readonly TopicMapState[], current: number): number {
  // Prioriza questões ainda não puladas, seguindo a ordem circular da rodada.
  for (const target of ["pend", "skip"] as const) {
    for (let step = 1; step <= states.length; step++) {
      const i = (current + step) % states.length;
      if (states[i] === target) return i;
    }
  }
  return -1;
}
