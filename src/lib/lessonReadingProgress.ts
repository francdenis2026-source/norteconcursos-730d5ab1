/** Stable part identity: inserting a new section does not move a student's existing marks. */
export function readingPartIds(discipline: string, topic: string, labels: string[]): string[] {
  const occurrences = new Map<string, number>();
  return labels.map(label => {
    const key = label.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "parte";
    const count = (occurrences.get(key) ?? 0) + 1;
    occurrences.set(key, count);
    return `pcac-parte:${discipline}:${topic}:${key}:${count}`;
  });
}

/** Import the previous index-based marks against the old ordering, never the amended lesson. */
export function importedPartIds(raw: unknown, previous: string[], current: string[]): string[] {
  if (!Array.isArray(raw)) return [];
  const allowed = new Set(current);
  return [...new Set(raw.filter((n): n is number => Number.isInteger(n) && n >= 0 && n < previous.length)
    .map(n => previous[n]!).filter(id => allowed.has(id)))];
}
