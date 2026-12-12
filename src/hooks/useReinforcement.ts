// Tentativas de reforço (questões refeitas): servem para acompanhar a recuperação de erros,
// mas nunca contam para ranking, medalhas ou limite diário. A 1ª resposta é a oficial.
import * as React from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { fetchAllRows } from "@/lib/catalog";
import { readOptionalTable } from "@/lib/optionalTable";
import { lockedKey } from "@/hooks/useLockedAnswers";

export type Reinforced = { lastCorrect: boolean; attempts: number };
type Row = { question_id: string; question_source: string; is_correct: boolean };
const EMPTY = new Map<string, Reinforced>();

export function useReinforcement(userId: string | undefined, enabled: boolean) {
  const client = useQueryClient();
  // React Query: cache/dedupe entre Treinador e demais telas, sem rebaixar
  // o histórico de reforço a cada montagem.
  const result = useQuery({
    queryKey: ["question-reinforcement", userId],
    enabled: enabled && !!userId,
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: 1,
    queryFn: async () => {
      const rows = await readOptionalTable("question_reinforcement_attempts", () =>
        fetchAllRows<Row>((from, to) =>
          supabase
            .from("question_reinforcement_attempts")
            .select("question_id,question_source,is_correct")
            .eq("user_id", userId!)
            .order("created_at", { ascending: true })
            .range(from, to),
        ),
      );
      const next = new Map<string, Reinforced>();
      for (const r of rows ?? []) {
        const k = lockedKey(r.question_source, r.question_id);
        next.set(k, { lastCorrect: r.is_correct, attempts: (next.get(k)?.attempts ?? 0) + 1 });
      }
      return next;
    },
  });
  const mark = React.useCallback(
    (source: string, id: string, correct: boolean) => {
      client.setQueryData<Map<string, Reinforced>>(
        ["question-reinforcement", userId],
        (prev) => {
          const copy = new Map(prev ?? EMPTY);
          const k = lockedKey(source, id);
          copy.set(k, { lastCorrect: correct, attempts: (copy.get(k)?.attempts ?? 0) + 1 });
          return copy;
        },
      );
    },
    [client, userId],
  );
  return { reinforced: result.data ?? EMPTY, markReinforced: mark };
}
