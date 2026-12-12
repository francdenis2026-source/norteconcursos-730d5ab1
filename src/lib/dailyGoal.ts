/** Fonte única da meta diária de questões definida pelo aluno (cartão de metas e gráfico de Desempenho).
 * O valor padrão continua sendo o histórico (20); trocar o padrão é decisão de produto, não deste módulo. */
export const DAILY_GOAL_STORAGE_KEY = "norte_study_goals";
export const DEFAULT_QUESTIONS_PER_DAY = 20;
export const DEFAULT_MINUTES_PER_DAY = 60;

export type StudyGoals = { questionsPerDay: number; minutesPerDay: number };

export function readStudyGoals(): StudyGoals {
  try {
    const raw = localStorage.getItem(DAILY_GOAL_STORAGE_KEY);
    if (!raw) return { questionsPerDay: DEFAULT_QUESTIONS_PER_DAY, minutesPerDay: DEFAULT_MINUTES_PER_DAY };
    const parsed = JSON.parse(raw) as Partial<StudyGoals>;
    return {
      questionsPerDay:
        typeof parsed.questionsPerDay === "number" && parsed.questionsPerDay > 0
          ? parsed.questionsPerDay
          : DEFAULT_QUESTIONS_PER_DAY,
      minutesPerDay:
        typeof parsed.minutesPerDay === "number" && parsed.minutesPerDay > 0
          ? parsed.minutesPerDay
          : DEFAULT_MINUTES_PER_DAY,
    };
  } catch {
    return { questionsPerDay: DEFAULT_QUESTIONS_PER_DAY, minutesPerDay: DEFAULT_MINUTES_PER_DAY };
  }
}

export function writeStudyGoals(goals: StudyGoals) {
  try {
    localStorage.setItem(DAILY_GOAL_STORAGE_KEY, JSON.stringify(goals));
    window.dispatchEvent(new Event("norte:study-goals"));
  } catch {
    /* sem armazenamento local, a meta vale só nesta tela */
  }
}
