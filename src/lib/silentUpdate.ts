/** Telas em que recarregar atrapalharia: treino, prova, redação e cronômetro. */
const BUSY = /\/(?:mock-exams|student-exams|question-trainer|questions|exercicios|bateria-idecan|essays|timer|study-room|enem|flashcards|admin)|[?&]v=(?:%22)?treino/;

export const canRefreshBetween = (from: string, to: string) => to.startsWith("/dashboard") && !BUSY.test(from) && !BUSY.test(to);
