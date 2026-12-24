/** O que o aluno já estudou em um assunto, a partir do que ficou registrado (partes lidas e questões respondidas). */
export type StudyState = "done" | "doing" | "new";

export const STUDY_LABEL: Record<StudyState, string> = { done: "Estudado", doing: "Em andamento", new: "Por estudar" };

/** Com aula, o assunto está estudado quando todas as partes foram lidas; sem aula, quando todas as questões foram respondidas. */
export function studyState(t: { parts: number; read: number; questions: number; done: number | null }): StudyState {
  const done = t.done ?? 0;
  if (t.parts > 0 ? t.read >= t.parts : t.questions > 0 && done >= t.questions) return "done";
  return t.read > 0 || done > 0 ? "doing" : "new";
}

/** Tempo mínimo com a parte na tela para contar como lida sozinha: metade do tempo de leitura, entre 15 s e 2 min. */
export const autoReadSeconds = (text: string) =>
  Math.min(120, Math.max(15, Math.round((text.split(/\s+/).length / 180) * 60 * 0.5)));

export const pieceProgressId = (id: string) => `peca:${id}`;
