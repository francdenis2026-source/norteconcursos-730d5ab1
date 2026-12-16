import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { LegalProgress } from "./legalLearning";
import { buildRefIndex } from "./legalRefs";
import type { LegalReview } from "@/components/library/LegalUpdateNotice";

export type LegalCourse = {
  legal_review?: LegalReview | null;
  id: string; slug: string; title: string; source_url: string; source_sha256: string;
  checked_at: string; material_slug: string; syllabus_topic_id: string;
  overview: {
    intro: string; contest: string; objectives: string[]; alerts: string;
    editorial_scope: string; current_units: number; excluded_units: number;
    chapters: { title: string; count: number }[];
    jurisprudence: { title: string; explanation: string; url: string; articles: string[] }[];
  };
};
export type LegalUnit = {
  id: string; course_id: string; unit_key: string; label: string; chapter: string;
  position: number; body_text: string; content_sha256: string;
  content_status: "current" | "excluded";
  recall: { prompts: string[]; checklist: string[]; figures?: { title: string; url: string }[] };
};

export function useLegalCourses(userId?: string) {
  return useQuery({ queryKey: ["legal-courses", userId], enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase.from("legal_courses").select("*").eq("status", "active").order("title");
      if (error) throw error;
      return (data ?? []) as LegalCourse[];
    }, staleTime: 5 * 60 * 1000 });
}
export function useLegalUnits(courseId?: string, userId?: string) {
  return useQuery({ queryKey: ["legal-units", courseId, userId], enabled: !!courseId && !!userId,
    queryFn: async () => {
      const rows: LegalUnit[] = [];
      for (let start = 0; ; start += 200) {
        const { data, error } = await supabase.from("legal_course_units").select("*").eq("course_id", courseId!).order("position").order("unit_key").range(start, start + 199);
        if (error) throw error;
        rows.push(...(data ?? []) as LegalUnit[]);
        if (!data?.length) break;
        // Continue even if a server cap yields less than the requested page.
        if (data.length < 200) {
          const { count, error: countError } = await supabase.from("legal_course_units").select("id", { count: "exact", head: true }).eq("course_id", courseId!);
          if (countError) throw countError;
          if (rows.length >= (count ?? Infinity)) break;
          start -= 200 - data.length;
        }
      }
      // Recovered articles can share the next article's legacy position.
      // Stable server ordering prevents page duplication; numeric ordering
      // here places e.g. Art. 1 before Art. 2 without changing learner IDs.
      const collator = new Intl.Collator("pt-BR", { numeric: true });
      return rows.sort((a,b) => a.position-b.position || collator.compare(a.unit_key,b.unit_key));
    }, staleTime: 5 * 60 * 1000 });
}
export function useLegalProgress(userId?: string) {
  return useQuery({ queryKey: ["legal-progress", userId], enabled: !!userId,
    queryFn: async () => {
      const rows: LegalProgress[] = [];
      for (let start = 0; ; ) {
        const { data, error } = await supabase.from("legal_course_progress").select("unit_id,read_at,recall_attempts,review_step,last_rating,notes,due_at").eq("user_id", userId!).order("unit_id").range(start, start + 199);
        if (error) throw error;
        if (!data?.length) break;
        rows.push(...data as LegalProgress[]); start += data.length;
      }
      return rows;
    } });
}

export type LegalExplanation = {
  unit_id: string; content_sha256: string; simples: string; pontos: string[]; atencao: string[]; exemplo: string;
  prova: string[]; termos: { termo: string; significado: string }[]; remissoes: string[];
  status: "under_review" | "published";
  reviewed_by?: string | null; reviewed_at?: string | null; updated_at?: string;
};
/** Explicação didática do artigo (RLS: aluno só vê publicada e com o texto oficial inalterado; admin vê também em revisão). */
export function useLegalExplanation(unitId?: string, userId?: string) {
  return useQuery({ queryKey: ["legal-explanation", unitId, userId], enabled: !!unitId && !!userId, staleTime: 5 * 60 * 1000,
    queryFn: async () => {
      const { data, error } = await supabase.from("legal_unit_explanations").select("*").eq("unit_id", unitId!).maybeSingle();
      if (error) throw error;
      return (data ?? null) as LegalExplanation | null;
    } });
}
export function useLegalExplanationCoverage(userId?: string) {
  return useQuery({ queryKey: ["legal-explanation-coverage", userId], enabled: !!userId, staleTime: 5 * 60 * 1000,
    queryFn: async () => {
      const { data, error } = await supabase.rpc("legal_explanation_coverage");
      if (error) throw error;
      return (data ?? []) as { course_slug: string; total_units: number; explained: number }[];
    } });
}

/** Índice de citações: quais artigos existem em cada lei (para só ligar o que abre de verdade). */
export function useLegalRefIndex(courses: LegalCourse[] | undefined, userId?: string) {
  return useQuery({ queryKey: ["legal-ref-index", userId], enabled: !!userId && !!courses?.length, staleTime: 15 * 60 * 1000,
    queryFn: async () => {
      const rows: { course_id: string; unit_key: string }[] = [];
      for (let start = 0; ; ) {
        const { data, error } = await supabase.from("legal_course_units").select("course_id,unit_key").eq("content_status", "current").order("course_id").order("position").order("unit_key").range(start, start + 199);
        if (error) throw error;
        if (!data?.length) break;
        rows.push(...data);
        start += data.length;
      }
      return buildRefIndex(courses!.map(c => ({ id: c.id, slug: c.slug, title: c.title })), rows);
    } });
}
