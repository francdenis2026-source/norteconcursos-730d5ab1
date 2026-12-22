import { acreDateKey } from "./acreTime";
import { studyPeriodSummary, type StudyPeriod } from "./dailyStudyActivity";

export type AnswerColumn = { date: string; correct: number; wrong: number };

/** Período do gráfico: um dia só ganha a semana em volta; o histórico completo mostra os 30 dias recentes. */
export const chartPeriodOf = (period: StudyPeriod | "all"): StudyPeriod =>
  period === "all" ? "30d" : period === "day" ? "7d" : period;

/** Acertos e erros por dia (ou por mês nos períodos longos), sem pular os dias vazios. */
export function answerColumns(
  rows: { created_at: string; is_correct: boolean }[],
  period: StudyPeriod,
  day: string,
  today: string,
): AnswerColumn[] {
  const { buckets, monthly } = studyPeriodSummary([], 0, today, day, period);
  const byKey = new Map(buckets.map((b) => [b.date, { date: b.date, correct: 0, wrong: 0 }]));
  for (const row of rows) {
    const date = acreDateKey(new Date(row.created_at));
    const column = byKey.get(monthly ? date.slice(0, 7) : date);
    if (column) column[row.is_correct ? "correct" : "wrong"]++;
  }
  return [...byKey.values()];
}

/** Marcações da régua de 0 a 100%: disciplinas próximas sobem uma linha em vez de se cobrirem. */
export function rulerMarks<T extends { subject: string; accuracy: number }>(subjects: T[], gap = 4): (T & { row: number })[] {
  const ends: number[] = [];
  return [...subjects]
    .sort((a, b) => a.accuracy - b.accuracy || a.subject.localeCompare(b.subject))
    .map((s) => {
      let row = ends.findIndex((end) => s.accuracy - end >= gap);
      if (row < 0) row = ends.length;
      ends[row] = s.accuracy;
      return { ...s, row };
    });
}

/** Quantos dias as setas do período avançam ou voltam. */
export const PERIOD_STEP: Record<StudyPeriod, number> = { day: 1, week: 7, "7d": 7, "15d": 15, "30d": 30, "6m": 182, "1y": 365 };
