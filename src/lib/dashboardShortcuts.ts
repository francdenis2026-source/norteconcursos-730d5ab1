/** Desktop has six shortcuts; mobile keeps its compact four plus a saved favorite. */
const CORE_SHORTCUTS = [
  "/dashboard/question-trainer",
  "/dashboard/mock-exams",
  "/dashboard/errors",
  "/dashboard/media",
] as const;

const WEB_SHORTCUTS = ["/dashboard/flashcards", "/dashboard/ranking"] as const;
const DEFAULT_SHORTCUTS: readonly string[] = [...CORE_SHORTCUTS, ...WEB_SHORTCUTS];

export function dashboardShortcuts(favorite: string, available: readonly string[]) {
  const saved = available.includes(favorite) ? favorite : "";
  // An older favorite (e.g. Materiais) occupies a secondary slot rather than
  // adding a seventh card. The four primary study destinations never disappear.
  const paths = [...new Set([...(saved ? [saved] : []), ...DEFAULT_SHORTCUTS])]
    .filter((path) => available.includes(path))
    .slice(0, DEFAULT_SHORTCUTS.length);

  return paths.map((path) => ({
    path,
    webOnly: path !== saved && !(CORE_SHORTCUTS as readonly string[]).includes(path),
  }));
}
