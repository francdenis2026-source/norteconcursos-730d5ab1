// Acompanhamento por assunto: cruza o acervo do treinador (mesmo recorte por disciplina e assunto)
// com o histórico de respostas já registrado. Não grava nada; só lê.
import * as React from "react";
import { useQuestionCatalog } from "@/hooks/useQuestionCatalog";
import { useLockedAnswers } from "@/hooks/useLockedAnswers";
import { materialPracticePool, materialTopic } from "@/lib/materialPractice";
import { questionIdentity } from "@/lib/questionIdentity";

export type TopicPracticeStats = { total: number; answered: number; correct: number };

export function useTopicPracticeStats(
  userId: string | undefined,
  enabled: boolean,
  subject: string | null,
  topics: { id: string; label: string }[],
) {
  const { catalog, loading: catalogLoading } = useQuestionCatalog(userId, enabled && !!subject);
  const { locked, loading: historyLoading } = useLockedAnswers(userId, enabled && !!subject, catalog);
  const stats = React.useMemo(() => {
    const out: Record<string, TopicPracticeStats> = {};
    if (!subject) return out;
    for (const t of topics) {
      const pool = materialPracticePool(catalog, { subject, topic: materialTopic(subject, t.label) });
      let answered = 0;
      let correct = 0;
      for (const q of pool) {
        const past = locked.get(questionIdentity(q));
        if (!past) continue;
        answered += 1;
        if (past.isCorrect) correct += 1;
      }
      out[t.id] = { total: pool.length, answered, correct };
    }
    return out;
  }, [subject, topics, catalog, locked]);
  return { stats, loading: catalogLoading || historyLoading };
}
