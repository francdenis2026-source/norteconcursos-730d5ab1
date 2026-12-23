import { isPanelOnly } from "./panelOnly";
import type { MaterialDidacticReview, MaterialPracticeReview } from "./materialPracticeReview";
import { canonicalSubject, canonicalTopic } from "@/lib/subjects";
import { getStorageOwner, userStorageKey } from "@/lib/userStorage";
import {
  ensureStudyProgress,
  isStudyDone,
  markStudied,
  materialProgressId,
  unmarkStudied,
} from "@/lib/studyProgress";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { LegalReview } from "@/components/library/LegalUpdateNotice";
import type { LibrarySearchContent } from "./librarySearch";

export type StudyMaterialStatus = "under_review" | "active" | "obsolete" | "archived";

export type StudyMaterialSource = { title?: string; url?: string };

export type StudyMaterialSummary = {
  id: string;
  slug: string;
  discipline: string;
  topic_label: string;
  sort_order: number;
  title: string;
  summary: string | null;
  contest_name: string | null;
  syllabus_topic_order: number | null;
  law_version_checked_at: string | null;
  content_status: StudyMaterialStatus;
  updated_at?: string;
  law_course_slug?: string | null;
  legal_review?: LegalReview | null;
};

export type Flashcard = { f: string; b: string };
export type QuizItem = { q: string; a: boolean; why: string; difficulty?: 'fácil' | 'média' | 'difícil'; tip?: string; resolution_steps?: string[]; wrong_feedback?: string };

export type StudyMaterial = StudyMaterialSummary & {
  practice_review?: MaterialPracticeReview | MaterialDidacticReview | null;
  legal_review?: LegalReview | null;
  flashcards: Flashcard[] | null;
  quiz: QuizItem[] | null;
  body_md: string;
  source_note: string;
  legal_basis: StudyMaterialSource[];
  reviewed_at: string | null;
  updated_at: string;
};

const SUMMARY_COLUMNS =
  "id,slug,discipline,topic_label,sort_order,title,summary,contest_name,syllabus_topic_order,law_version_checked_at,content_status,updated_at,legal_review";

export const STATUS_LABEL: Record<StudyMaterialStatus, string> = {
  under_review: "Em revisão",
  active: "Publicado",
  obsolete: "Obsoleto",
  archived: "Arquivado",
};

/** Active materials only (RLS also guarantees this for students). */
export async function fetchStudyMaterialList(): Promise<StudyMaterialSummary[]> {
  const { data, error } = await supabase
    .from("study_materials")
    .select(SUMMARY_COLUMNS)
    .eq("content_status", "active")
    .order("discipline")
    .order("sort_order");
  if (error) throw error;
  return ((data ?? []) as StudyMaterialSummary[]).map((item) => ({
    ...item,
    discipline: canonicalSubject(item.discipline),
    topic_label: canonicalTopic(item.topic_label) ?? "Assunto não classificado",
  })).filter((item) => !isPanelOnly(item.discipline)); // disciplina com fonte única no Painel do Investigador
}

export function useStudyMaterialList(enabled: boolean) {
  return useQuery({
    queryKey: ["study-materials", "list"],
    enabled,
    staleTime: 5 * 60_000,
    refetchOnWindowFocus: false,
    queryFn: fetchStudyMaterialList,
  });
}

/** Loaded only when a student starts searching; RLS and active status still apply. */
export async function fetchLibrarySearchContent(): Promise<LibrarySearchContent[]> {
  const rows: LibrarySearchContent[] = [];
  for (let offset = 0; ;) {
    const { data, error } = await supabase
      .from("study_materials")
      .select("id,body_md,legal_basis")
      .eq("content_status", "active")
      .order("id")
      .range(offset, offset + 199);
    if (error) throw error;
    if (!data?.length) return rows;
    rows.push(...(data as LibrarySearchContent[]));
    offset += data.length;
  }
}
export function useLibrarySearchContent(enabled: boolean, userId?: string) {
  return useQuery({
    queryKey: ["library-search-content", userId],
    enabled: enabled && !!userId,
    staleTime: 30 * 60_000,
    gcTime: 60 * 60_000,
    queryFn: fetchLibrarySearchContent,
  });
}

export function useStudyMaterial(slug: string, enabled: boolean) {
  return useQuery({
    queryKey: ["study-materials", "detail", slug],
    enabled,
    staleTime: 5 * 60 * 1000,
    queryFn: async (): Promise<StudyMaterial | null> => {
      const { data, error } = await supabase
        .from("study_materials")
        .select(
          `${SUMMARY_COLUMNS},flashcards,quiz,body_md,source_note,legal_basis,reviewed_at,legal_review,practice_review`,
        )
        .eq("slug", slug)
        .eq("content_status", "active")
        .maybeSingle();
      if (error) throw error;
      return data
        ? ({
            ...data,
            discipline: canonicalSubject(data.discipline),
            topic_label: canonicalTopic(data.topic_label) ?? "Assunto não classificado",
          } as StudyMaterial)
        : null;
    },
  });
}

export function groupByDiscipline(items: StudyMaterialSummary[]) {
  const map = new Map<string, StudyMaterialSummary[]>();
  for (const item of items) {
    const discipline = canonicalSubject(item.discipline);
    const list = map.get(discipline) ?? [];
    list.push(item);
    map.set(discipline, list);
  }
  return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0], "pt-BR"));
}

/** Rough reading time at ~200 words/minute, never below 1 minute. */
export function readingMinutes(markdown: string) {
  return Math.max(1, Math.round(markdown.split(/\s+/).filter(Boolean).length / 200));
}

export function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/**
 * Materiais de uma matéria agrupados pelo tópico do edital a que respondem (syllabus_topic_order),
 * em ordem de estudo. Sem ordem de edital, tudo cai em um único grupo (order = null).
 */
export function groupByEditalTopic(items: StudyMaterialSummary[]) {
  const map = new Map<number | null, StudyMaterialSummary[]>();
  for (const item of items) {
    const key = item.syllabus_topic_order ?? null;
    map.set(key, [...(map.get(key) ?? []), item]);
  }
  return Array.from(map.entries())
    .sort((a, b) => (a[0] ?? 9999) - (b[0] ?? 9999))
    .map(([order, list]) => ({
      order,
      items: [...list].sort((a, b) => a.sort_order - b.sort_order),
    }));
}

const READ_KEY = "norte-library-read";
const STUDY_STATE_KEY = "norte-library-study-state";

export type MaterialStudyState = {
  progress: number;
  completed: boolean;
  lastReadAt: string | null;
};

function studyStates(): Record<string, MaterialStudyState> {
  try {
    const raw = localStorage.getItem(userStorageKey(STUDY_STATE_KEY));
    const parsed: unknown = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed as Record<string, MaterialStudyState> : {};
  } catch {
    return {};
  }
}

export function getMaterialStudyState(slug: string): MaterialStudyState {
  const state = studyStates()[slug] ?? { progress: 0, completed: false, lastReadAt: null };
  // Progresso único: material marcado como estudado em outra tela aparece
  // concluído aqui (e a migração importa o concluído antigo da Biblioteca).
  if (!state.completed && isStudyDone(ensureStudyProgress(getStorageOwner()), materialProgressId(slug)))
    return { ...state, completed: true, progress: Math.max(state.progress, 100) };
  return state;
}

export function saveMaterialStudyState(slug: string, patch: Partial<MaterialStudyState>) {
  try {
    const states = studyStates();
    states[slug] = {
      ...getMaterialStudyState(slug),
      ...patch,
      progress: Math.max(0, Math.min(100, Math.round(patch.progress ?? getMaterialStudyState(slug).progress))),
      lastReadAt: patch.lastReadAt ?? new Date().toISOString(),
    };
    localStorage.setItem(userStorageKey(STUDY_STATE_KEY), JSON.stringify(states));
    // Progresso único: concluir/reabrir o material marca/desmarca no serviço,
    // para as outras telas enxergarem. Só quando o patch mexe em `completed`.
    if (patch.completed === true) markStudied(getStorageOwner(), materialProgressId(slug), "biblioteca");
    else if (patch.completed === false)
      unmarkStudied(getStorageOwner(), materialProgressId(slug), "biblioteca");
    window.dispatchEvent(new CustomEvent("norte:material-progress", { detail: { slug, state: states[slug] } }));
  } catch {
    // O material continua utilizável mesmo quando o armazenamento está bloqueado.
  }
}

/** Materiais já abertos neste navegador (conveniência local, não é dado do aluno no servidor). */
export function readSlugs(): Set<string> {
  try {
    const raw = localStorage.getItem(userStorageKey(READ_KEY));
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return new Set(
      Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : [],
    );
  } catch {
    return new Set();
  }
}

export function markSlugRead(slug: string) {
  try {
    const current = readSlugs();
    if (current.has(slug)) return;
    current.add(slug);
    localStorage.setItem(userStorageKey(READ_KEY), JSON.stringify([...current]));
    window.dispatchEvent(new Event("norte:study-state-changed"));
  } catch {
    // sem armazenamento disponível: o marcador de lido simplesmente não persiste
  }
}
