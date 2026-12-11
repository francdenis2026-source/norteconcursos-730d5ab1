import type { Question } from "./questionFormat";
import { matchesQuestionContest, matchesQuestionCareer } from "./questionFilterIdentity";
import { needsMissingSupportText } from "./questionText";
import { canonicalBoard } from "./subjects";

export type ExamAvailabilityIdentity = {
  contest: string;
  year: string;
  board: string;
  roles: readonly string[];
};

/** Lightweight identity filter before downloading statements, support texts and legal metadata. */
export function matchesOfficialExamRow(row: Record<string, unknown>, exam: ExamAvailabilityIdentity) {
  const contest = String(row["contest_name"] ?? "");
  const year = String(row["exam_year"] ?? "");
  return year === exam.year &&
    matchesQuestionContest(contest, exam.contest) &&
    canonicalBoard(String(row["exam_board"] ?? "")) === exam.board &&
    exam.roles.some((role) => matchesQuestionCareer(String(row["career_name"] ?? ""), contest, year, role, exam.contest, exam.year));
}
/** The input is the eligible catalog used by the trainer; never count archived raw rows. */
export function examAvailableCounts(catalog: Question[], exam: ExamAvailabilityIdentity) {
  return exam.roles.map(
    (role) =>
      new Set(
        catalog
          .filter(
            (q) =>
              matchesQuestionContest(q.contest, exam.contest) &&
              q.year === exam.year &&
              matchesQuestionCareer(q.career, q.contest, q.year, role, exam.contest, exam.year) &&
              q.board === exam.board &&
              q.source === "official" &&
              !needsMissingSupportText(q),
          )
          .map((q) => q.itemNumber ?? q.id),
      ).size,
  );
}
