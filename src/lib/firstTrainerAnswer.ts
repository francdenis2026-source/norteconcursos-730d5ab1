import { supabase } from "@/integrations/supabase/client";
import { TRAINER_ANSWER_SAVED } from "./trainerAnswerQueue";
import type { TrainerAnswerRow } from "./trainerAnswerQueue";
import type { Answer } from "./questionFormat";

export type FirstTrainerAnswer = { selected: Answer; isCorrect: boolean; previous: boolean };

/** The server returns the existing answer if another tab already saved it. */
export async function saveFirstTrainerAnswer(row: TrainerAnswerRow): Promise<FirstTrainerAnswer> {
  const { data, error } = await supabase.rpc("save_first_trainer_answer" as never, {
    p_id: row.id, p_table: row.question_table, p_source: row.question_source,
    p_question: row.question_id, p_selected: row.selected_answer, p_seconds: row.response_seconds,
    p_contest: row.contest_name ?? null, p_subject: row.subject ?? null, p_topic: row.topic ?? null,
  } as never);
  if (error) throw error;
  const result = data as unknown as FirstTrainerAnswer;
  if (!result || !/^[A-E]$/.test(result.selected) || typeof result.isCorrect !== "boolean")
    throw new Error("Resposta do servidor inválida");
  if (typeof window !== "undefined")
    window.dispatchEvent(new CustomEvent(TRAINER_ANSWER_SAVED, { detail: { userId: row.user_id } }));
  return result;
}
