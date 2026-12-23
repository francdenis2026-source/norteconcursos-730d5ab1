// Busca de conteúdo do Ctrl+K no banco: materiais e percursos de lei,
// consultando sob demanda com limite e cache curto (nunca baixa a tabela inteira).
import { supabase } from "@/integrations/supabase/client";
import { normalizeNavigationText } from "./navigationSearch";
import type { ContentHit } from "./contentSearchLocal";
import { isPanelOnly } from "./panelOnly";

export { areaContentHits, localContentHits, type ContentHit } from "./contentSearchLocal";

const cache = new Map<string, { at: number; hits: ContentHit[] }>();
const CACHE_MS = 60_000;

/** Materiais e percursos de lei do banco, com limite e cache curto. Falha vira lista vazia. */
export async function fetchContentHits(query: string): Promise<ContentHit[]> {
  const text = query.trim();
  if (text.length < 2) return [];
  const key = normalizeNavigationText(text);
  const cached = cache.get(key);
  if (cached && Date.now() - cached.at < CACHE_MS) return cached.hits;
  const like = `%${text.replace(/[%_]/g, " ")}%`;
  const hits: ContentHit[] = [];
  try {
    const [materials, courses] = await Promise.all([
      supabase
        .from("study_materials")
        .select("slug,title,discipline")
        .eq("content_status", "active")
        .or(`title.ilike.${like},discipline.ilike.${like},topic_label.ilike.${like}`)
        .limit(8),
      supabase
        .from("legal_courses")
        .select("slug,title")
        .eq("status", "active")
        .ilike("title", like)
        .limit(5),
    ]);
    for (const row of materials.data ?? []) {
      if (isPanelOnly(row.discipline)) continue; // a aula do painel é a fonte única
      hits.push({
        key: `material:${row.slug}`,
        label: row.title,
        hint: `${row.discipline} · Biblioteca`,
        kind: "material",
        href: "/dashboard/library/$slug",
        params: { slug: row.slug },
      });
    }
    for (const row of courses.data ?? []) {
      if (hits.some((hit) => hit.key === `lei:${row.slug}`)) continue;
      hits.push({
        key: `lei:${row.slug}`,
        label: row.title,
        hint: "Legislação e súmulas · percurso da lei",
        kind: "lei",
        href: "/dashboard/legal-course/$slug",
        params: { slug: row.slug },
      });
    }
  } catch {
    return [];
  }
  cache.set(key, { at: Date.now(), hits });
  return hits;
}

