import { useEffect, useState } from "react";
import { readDoneStudyIds, subscribeStudyProgress } from "@/lib/studyProgress";

/** Itens já estudados pelo aluno, sempre em dia (inclusive o que chega de outro aparelho). */
export function useStudiedIds(userId: string): Set<string> {
  const [ids, setIds] = useState<Set<string>>(() => readDoneStudyIds(userId));
  useEffect(() => {
    const refresh = () => setIds(readDoneStudyIds(userId));
    refresh();
    return subscribeStudyProgress(refresh);
  }, [userId]);
  return ids;
}
