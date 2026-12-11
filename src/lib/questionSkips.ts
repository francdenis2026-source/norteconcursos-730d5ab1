import { supabase } from "@/integrations/supabase/client";

export type QuestionSkipRow = {
  id: string;
  user_id: string;
  question_id: string;
  question_source: string;
  question_table?: string | undefined;
  contest_name?: string | null | undefined;
  subject?: string | null | undefined;
  topic?: string | null | undefined;
  seconds_before_skip: number;
};

const queueKey = (userId: string) => `trainer-pending-skips:${userId}`;

function read(userId: string): QuestionSkipRow[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(queueKey(userId)) || "[]");
    return Array.isArray(parsed) ? (parsed as QuestionSkipRow[]) : [];
  } catch {
    return [];
  }
}
function write(userId: string, rows: QuestionSkipRow[]) {
  try {
    if (rows.length) localStorage.setItem(queueKey(userId), JSON.stringify(rows.slice(-200)));
    else localStorage.removeItem(queueKey(userId));
  } catch {
    /* armazenamento indisponível: o pulo só não será reenviado */
  }
}

async function insert(row: QuestionSkipRow) {
  const { error } = await supabase
    .from("question_skips")
    .upsert(row, { onConflict: "id", ignoreDuplicates: true });
  return error;
}

let flushing = false;
/** Reenvia pulos que não chegaram ao servidor (sem rede, tabela ainda não criada etc.). */
export async function flushPendingSkips(userId: string) {
  if (flushing) return;
  flushing = true;
  try {
    const remaining: QuestionSkipRow[] = [];
    for (const row of read(userId)) if (await insert(row)) remaining.push(row);
    write(userId, remaining);
  } finally {
    flushing = false;
  }
}

/** Registra o pulo sem nunca atrapalhar o treino: falha vira fila local. */
export async function recordQuestionSkip(row: QuestionSkipRow) {
  try {
    const error = await insert(row);
    if (error) write(row.user_id, [...read(row.user_id).filter((r) => r.id !== row.id), row]);
  } catch {
    write(row.user_id, [...read(row.user_id).filter((r) => r.id !== row.id), row]);
  }
}
