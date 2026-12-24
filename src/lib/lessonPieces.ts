import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import type { VisualCard } from "@/data/visualCards";
import { useRemovedVisualPieces } from "@/lib/visualRemovals";

/** Peças do Estudo Visual da disciplina. O acervo é grande: só é baixado quando uma aula aparece. */
export function useLessonPieces(area: string) {
  const removed = useRemovedVisualPieces();
  const { data, isPending } = useQuery({
    queryKey: ["lesson-visuals", area],
    staleTime: Infinity,
    queryFn: async () => {
      const [{ VISUAL_CARDS }, { PACKAGE_CARDS }] = await Promise.all([import("@/data/visualCards"), import("@/data/visualPackages")]);
      return [...VISUAL_CARDS, ...PACKAGE_CARDS].filter((c) => c.area === area) as VisualCard[];
    },
  });
  const pieces = useMemo(() => (data ?? []).filter((c) => !removed.has(c.id)), [data, removed]);
  return { pieces, loading: isPending };
}
