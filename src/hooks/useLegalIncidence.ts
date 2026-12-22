import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type LegalIncidence = { slug: string; title: string; artigo: string; n: number };

const pageUrl = (url: string) => (url.split("#")[0] ?? "").toLowerCase();

/** Artigos mais citados nas provas da IDECAN para Oficial Investigador; exercícios autorais ficam fora. */
export function useLegalIncidence(userId: string | undefined) {
  return useQuery({
    queryKey: ["pcac-idecan-legal-incidence-historical-v2", userId],
    enabled: !!userId,
    staleTime: 15 * 60 * 1000,
    queryFn: async (): Promise<LegalIncidence[]> => {
      const { data: laws, error: lawError } = await supabase.from("legal_courses").select("slug,title,source_url").eq("status", "active");
      if (lawError) throw lawError;
      const byUrl = new Map((laws ?? []).map((law) => [pageUrl(law.source_url), law]));
      const counts = new Map<string, { slug: string; title: string; artigo: string; ids: Set<string> }>();
      for (let offset = 0; ; ) {
        const { data, error } = await supabase.from("board_exam_questions")
          .select("id,legal_basis,review_note").eq("board", "IDECAN").eq("career_category", "Polícia Civil")
          .eq("career_name", "Oficial Investigador").eq("content_status", "active")
          .not("legal_basis", "is", null).order("id").range(offset, offset + 199);
        if (error) throw error;
        if (!data?.length) break;
        for (const question of data) {
          const note = String(question.review_note ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
          if (/questao autoral|nao e transcricao de prova/.test(note) || !Array.isArray(question.legal_basis)) continue;
          for (const basis of question.legal_basis) {
            if (!basis || typeof basis !== "object" || Array.isArray(basis)) continue;
            const item = basis as { url?: unknown; artigo?: unknown };
            if (typeof item.url !== "string" || typeof item.artigo !== "string" || !item.artigo.trim()) continue;
            const law = byUrl.get(pageUrl(item.url));
            if (!law) continue;
            const artigo = item.artigo.trim();
            const key = JSON.stringify([law.slug, artigo]);
            const entry = counts.get(key) ?? { slug: law.slug, title: law.title, artigo, ids: new Set<string>() };
            entry.ids.add(question.id);
            counts.set(key, entry);
          }
        }
        offset += data.length;
      }
      return [...counts.values()].map(({ ids, ...entry }) => ({ ...entry, n: ids.size }))
        .sort((a, b) => b.n - a.n || a.slug.localeCompare(b.slug) || a.artigo.localeCompare(b.artigo)).slice(0, 20);
    },
  });
}
