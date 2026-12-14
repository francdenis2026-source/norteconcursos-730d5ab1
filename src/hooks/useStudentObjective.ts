import { useQuery } from "@tanstack/react-query";
import { MockService } from "@/services/mockService";

/** A barra e a página compartilham o mesmo concurso e a mesma leitura do perfil. */
export function useStudentObjective(userId: string | undefined, enabled = true) {
  return useQuery({
    queryKey: ["student-home", "objective", userId],
    enabled: enabled && !!userId && userId !== "demo-user",
    staleTime: 300_000,
    refetchOnMount: "always",
    refetchInterval: 600_000,
    refetchOnWindowFocus: true,
    retry: 1,
    queryFn: async () => (await MockService.getFocusedContest()) ?? null,
  });
}
