import { useQuery } from "@tanstack/react-query";
import { useCargoAtivo } from "@/hooks/useCargoAtivo";
import { useStudentObjective } from "@/hooks/useStudentObjective";
import { withCatalogCache } from "@/lib/catalogCache";
import { loadIdecanTopicGroups } from "@/lib/idecanTopicGroups";

const LIMIT = 4000;

/**
 * Assuntos mais cobrados para o cargo da PC-AC que o aluno ativou; sem cargo ativado, nada é buscado.
 * As provas de 2026 vêm no próprio aplicativo: se o banco demorar ou falhar, elas bastam.
 */
export function useMaterialFocus(userId: string | undefined) {
  const cargoId = useCargoAtivo(userId);
  const objective = useStudentObjective(userId);
  const focus = useQuery({
    queryKey: ["material-focus", userId, cargoId],
    enabled: !!userId && !!cargoId,
    staleTime: Infinity,
    structuralSharing: false,
    queryFn: async () => {
      const [{ buildMaterialFocus }, groups] = await Promise.all([
        import("@/lib/materialFocus"),
        Promise.race([
          withCatalogCache(`idecan-topics:dedup-v2:${userId}`, loadIdecanTopicGroups).catch(() => []),
          new Promise<[]>((resolve) => setTimeout(() => resolve([]), LIMIT)),
        ]),
      ]);
      return buildMaterialFocus(cargoId!, groups);
    },
  });
  return { cargoId, focus: focus.data ?? null, checking: cargoId ? focus.isLoading : objective.isLoading };
}
