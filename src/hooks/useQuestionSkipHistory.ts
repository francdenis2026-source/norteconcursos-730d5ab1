// Identidades de questões já puladas pelo aluno no Treinador (tabela question_skips), para não
// oferecê-las de novo como "novas" em toda bateria seguinte. Pular não é responder (não entra em
// useLockedAnswers), mas também não deve insistir pra sempre: uma vez pulada, só volta
// explicitamente (ex.: "incluir respondidas"), nunca sozinha na seleção padrão de questões novas.
import * as React from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { fetchAllRows } from "@/lib/catalog";

type SkipIdentityRow = { question_id: string; question_table: string | null; question_source: string };

export function useQuestionSkipHistory(userId: string | undefined, enabled: boolean) {
  const client = useQueryClient();
  const key = ["question-skipped-identities", userId];
  const result = useQuery({
    queryKey: key,
    enabled: enabled && !!userId,
    staleTime: 60_000,
    retry: 1,
    retryDelay: 1000,
    refetchOnWindowFocus: false,
    queryFn: async ({ signal }) => {
      const withTimeout = () => AbortSignal.any([signal, AbortSignal.timeout(20000)]);
      try {
        return await fetchAllRows<SkipIdentityRow>(
          (from, to) =>
            supabase
              .from("question_skips")
              .select("question_id,question_table,question_source")
              .eq("user_id", userId!)
              .order("created_at")
              .range(from, to)
              .abortSignal(withTimeout()),
          1000,
        );
      } catch {
        // Tabela ainda não migrada em algum ambiente, ou sem rede: não trava o treino.
        return [];
      }
    },
  });
  const markSkipped = React.useCallback(
    (row: SkipIdentityRow) => {
      client.setQueryData<SkipIdentityRow[]>(key, (previous) => [...(previous ?? []), row]);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps -- key é derivado só de userId
    [client, userId],
  );
  const skipped = React.useMemo(
    () =>
      new Set(
        (result.data ?? []).map((row) => `${row.question_table ?? `legacy-${row.question_source}`}:${row.question_id}`),
      ),
    [result.data],
  );
  return { skipped, markSkipped };
}
