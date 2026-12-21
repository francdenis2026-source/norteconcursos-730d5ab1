import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

/**
 * Contagem pública de usuários cadastrados + o instante do último cadastro, para a
 * homepage (sem login) mostrar um selo ao vivo com uma animação discreta a cada
 * novo cadastro. A contagem vem de get_public_user_count() (só o número, sem
 * nenhum dado pessoal); o "pulso" vem da tabela public.signup_pulses, que só
 * guarda (id, created_at) por cadastro — ver a migração 20261113270000.
 */
export function usePlatformSignupPulse(enabled = true) {
  const queryClient = useQueryClient();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["public-signup-count"],
    enabled,
    staleTime: 60_000,
    refetchInterval: 60_000,
    retry: 1,
    queryFn: async () => {
      const { data, error } = await supabase.rpc("get_public_user_count");
      if (error) throw error;
      const raw: unknown = data;
      const count = typeof raw === "number" ? raw : typeof raw === "string" && raw.trim() ? Number(raw) : NaN;
      if (!Number.isSafeInteger(count) || count < 0) throw new Error("Total de cadastrados indisponível");
      return count;
    },
  });

  const [pulseKey, setPulseKey] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    const channel = supabase
      .channel(`signup-pulse-live-${Math.random().toString(36).slice(2, 8)}`)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "signup_pulses" },
        () => {
          // Reconsulta o total oficial: não soma eventos que podem ser duplicados.
          void queryClient.invalidateQueries({ queryKey: ["public-signup-count"] });
          setPulseKey((key) => key + 1);
        },
      )
      .subscribe();
    return () => {
      void supabase.removeChannel(channel);
    };
  }, [enabled, queryClient]);

  return {
    count: !isError && typeof data === "number" ? data : null,
    isLoading,
    /** Muda a cada novo cadastro; o componente usa isso para disparar a animação. */
    pulseKey,
  };
}
