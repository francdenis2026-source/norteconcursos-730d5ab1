/** Stable physical identity of one imported booklet. Do not canonicalize SQL values. */
export type ExamPaperScope = {
  table: "board_exam_questions" | "official_exam_questions";
  contest: string;
  career: string;
  board: string;
  year: number;
  book: string | null;
};

export function examPaperFromRow(table: ExamPaperScope["table"], row: Record<string, unknown>): ExamPaperScope {
  return {
    table, contest: String(row["contest_name"] ?? ""), career: String(row["career_name"] ?? ""),
    board: String(row[table === "board_exam_questions" ? "board" : "exam_board"] ?? ""),
    year: Number(row["exam_year"]),
    book: table === "board_exam_questions" && typeof row["source_url"] === "string" ? row["source_url"] : null,
  };
}

export const examPaperKey = (paper: ExamPaperScope) => JSON.stringify([paper.table, paper.contest, paper.career, paper.board, paper.year, paper.book]);

export function parseExamPaperKey(value: unknown): ExamPaperScope | null {
  if (typeof value !== "string" || value.length > 3000) return null;
  try {
    const parts: unknown = JSON.parse(value);
    if (!Array.isArray(parts) || parts.length !== 6) return null;
    const [table, contest, career, board, year, book] = parts;
    if (table !== "board_exam_questions" && table !== "official_exam_questions") return null;
    if (![contest, career, board].every(v => typeof v === "string" && v.length > 0 && v.length <= 500)) return null;
    if (!Number.isInteger(year) || year < 1900 || year > 2100) return null;
    if (book !== null && (table !== "board_exam_questions" || typeof book !== "string" || book.length > 1500)) return null;
    return { table, contest, career, board, year, book };
  } catch { return null; }
}

export function examPaperMatchesRow(paper: ExamPaperScope, row: Record<string, unknown>) {
  return examPaperKey(paper) === examPaperKey(examPaperFromRow(paper.table, row));
}

/** Group physical booklets instead of merging all parts for one contest/career. */
export function groupExamPapers<T extends { examPaper?: ExamPaperScope | undefined; subject: string }>(rows: readonly T[]) {
  const groups = new Map<string, { key: string; question: T; questions: T[]; count: number; subjects: Set<string> }>();
  for (const q of rows) {
    if (!q.examPaper) continue;
    const key = examPaperKey(q.examPaper);
    const group = groups.get(key) ?? { key, question: q, questions: [], count: 0, subjects: new Set<string>() };
    group.questions.push(q);
    group.count++;
    group.subjects.add(q.subject);
    groups.set(key, group);
  }
  return [...groups.values()];
}

export function examItemOrder<T extends { itemNumber?: number | undefined; id: string }>(rows: readonly T[]) {
  return [...rows].sort((a, b) => (a.itemNumber ?? Infinity) - (b.itemNumber ?? Infinity) || a.id.localeCompare(b.id));
}

/** Library metadata may describe a booklet even when some or all items are withheld. */
export function examPaperTrainingSummary<T extends { subject: string; examTrainingEligible?: boolean | undefined }>(questions: readonly T[]) {
  const eligible = questions.filter(q => q.examTrainingEligible !== false);
  return { registered: questions.length, eligible: eligible.length, subjects: [...new Set(eligible.map(q => q.subject))] };
}
