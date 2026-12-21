/** Desktop: six destinations. Mobile/tablet: ranking replaces the error notebook. */
const WEB_DEFAULTS = [
  "/dashboard/question-trainer", "/dashboard/mock-exams", "/dashboard/errors",
  "/dashboard/media", "/dashboard/flashcards", "/dashboard/ranking",
] as const;
const MOBILE_DEFAULTS: readonly string[] = [
  "/dashboard/question-trainer", "/dashboard/mock-exams", "/dashboard/ranking", "/dashboard/media",
];
export const COMPACT_SHORTCUT_QUERY = "(max-width: 1023px), (max-width: 1180px) and (pointer: coarse)";

export function dashboardShortcuts(favorite: string, available: readonly string[], compact = false) {
  const saved = available.includes(favorite) ? favorite : "";
  const mobileSaved = saved === "/dashboard/errors" ? "" : saved;
  // Preserve the existing favorite on desktop, but never remove Ranking when
  // it is needed by the compact layout. A saved Materiais replaces Estudo visual.
  const web = saved && !(WEB_DEFAULTS as readonly string[]).includes(saved)
    ? WEB_DEFAULTS.filter(path => path !== "/dashboard/flashcards")
    : WEB_DEFAULTS;
  const defaults = compact ? MOBILE_DEFAULTS : web;
  const pinned = compact ? mobileSaved : saved;
  return [...new Set([...(pinned ? [pinned] : []), ...defaults])]
    .filter(path => available.includes(path))
    .map(path => ({
      path,
      webOnly: path !== mobileSaved && !MOBILE_DEFAULTS.includes(path),
    }));
}
