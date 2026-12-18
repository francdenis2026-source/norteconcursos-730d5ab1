import { examPaperFromRow } from "@/lib/examPaperScope";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { fetchAllRows } from "@/lib/catalog";
import { canonicalBoard, canonicalCareerName, canonicalSubject } from "@/lib/subjects";
import { isEligibleQuestion, normalizeDifficulty, parseBasis, type Question } from "@/lib/questionFormat";

/**
 * Lightweight, read-only catalog for browsing filters.
 * Full stems, choices, and explanations are fetched by the trainer only after navigation.
 * Published counts here are a preview: duplicate/text-support eligibility is finalized by the trainer.
 */
const EMPTY: Question[] = [];
const metadataFields = {
  official_exam_questions: "id,contest_name,exam_year,career_name,exam_board,subject,official_answer,legal_basis,law_version_checked_at,content_status,legal_review_required,legal_audit_completed,context_review_required,state,career_category,difficulty",
  curated_question_catalog: "id,contest_name,contest_year,career_name,exam_board,subject,official_answer,legal_basis,law_version_checked_at,content_status,state,career_category,difficulty,is_original",
  board_exam_questions: "id,contest_name,exam_year,career_name,board,subject,official_answer,legal_basis,law_version_checked_at,content_status,legal_review_required,needs_visual,state,career_category,difficulty,source_url,answer_key_url",
  question_bank: "id,contest_name,contest_year,subject,official_answer,legal_basis,law_version_checked_at,content_status,state,career_category,difficulty",
} as const;

type CatalogTable = keyof typeof metadataFields;

// The official catalog stores document URLs through two distinct foreign keys.
// Fetch only those URL fields, and only while browsing exam papers.
const officialPaperDocuments = ",proof_source:content_sources!official_exam_questions_question_source_id_fkey(url),key_source:content_sources!official_exam_questions_answer_key_source_id_fkey(url)";

function documentUrl(value: unknown): string | undefined {
  if (!value || typeof value !== "object") return undefined;
  const url = (value as Record<string, unknown>)["url"];
  return typeof url === "string" ? url : undefined;
}
async function loadTable(table: CatalogTable, userId: string, signal: AbortSignal, papersOnly: boolean) {
  return fetchAllRows<Record<string, unknown>>((from, to) => {
    const fields = metadataFields[table] + (papersOnly && table === "official_exam_questions" ? officialPaperDocuments : "");
    let request = supabase.from(table).select(fields, from === 0 ? { count: "exact" } : {}).eq("content_status", "active");
    if (papersOnly) request = request.or("contest_name.ilike.%pol%cia%civil%,contest_name.ilike.pc%");
    if (table === "question_bank") request = request.eq("user_id", userId);
    return request.abortSignal(AbortSignal.any([signal, AbortSignal.timeout(20000)])).order("id").range(from, to) as unknown as PromiseLike<{
      data: Record<string, unknown>[] | null;
      error: unknown;
    }>;
  }, 1000);
}

function toQuestion(table: CatalogTable, row: Record<string, unknown>, papersOnly: boolean): Question | null {
  const normalized = {
    ...row,
    context_review_required: table === "board_exam_questions"
      ? row["needs_visual"]
      : row["context_review_required"],
    legal_audit_completed: table === "board_exam_questions"
      ? !row["legal_review_required"]
      : row["legal_audit_completed"],
  };
  const eligible = isEligibleQuestion(normalized);
  if (!eligible && !papersOnly) return null;
  const personal = table === "question_bank";
  const boardSource = table === "board_exam_questions";
  return {
    id: String(row["id"]),
    table,
    source: personal ? "personal" : table === "curated_question_catalog" ? "curated" : "official",
    contest: String(row["contest_name"] ?? ""),
    year: String(row[boardSource || table === "official_exam_questions" ? "exam_year" : "contest_year"] ?? ""),
    career: personal ? "Meu caderno" : canonicalCareerName(String(row["career_name"] ?? "Carreira policial")),
    board: personal ? "Meu caderno" : canonicalBoard(String(row[boardSource ? "board" : "exam_board"] ?? "")) || "Não informada",
    subject: canonicalSubject(String(row["subject"] ?? "")),
    subtopic: null,
    ...(papersOnly ? { examTrainingEligible: eligible } : {}),
    text: "",
    answer: String(row["official_answer"]) as Question["answer"],
    explanation: "",
    legalBasis: parseBasis(row["legal_basis"]),
    checkedAt: row["law_version_checked_at"] ? String(row["law_version_checked_at"]) : null,
    difficulty: normalizeDifficulty(row["difficulty"]),
    state: String(row["state"] ?? ""),
    category: String(row["career_category"] ?? ""),
    ...(boardSource || table === "official_exam_questions" ? { examPaper: examPaperFromRow(table, row) } : {}),
    ...(boardSource ? { examSourceUrl: typeof row["source_url"] === "string" ? row["source_url"] : undefined, examAnswerKeyUrl: typeof row["answer_key_url"] === "string" ? row["answer_key_url"] : undefined } : {}),
    ...(papersOnly && table === "official_exam_questions" ? { examSourceUrl: documentUrl(row["proof_source"]), examAnswerKeyUrl: documentUrl(row["key_source"]) } : {}),
    ...(table === "curated_question_catalog" ? { isOriginal: row["is_original"] === true } : {}),
  };
}

export function useQuestionCatalogMetadata(userId: string | undefined, enabled: boolean, papersOnly = false) {
  const result = useQuery({
    queryKey: ["question-catalog-metadata", userId, papersOnly, "v3"],
    enabled: enabled && !!userId,
    staleTime: 15 * 60_000,
    retry: 0,
    queryFn: async ({ signal }) => {
      const tables: CatalogTable[] = papersOnly ? ["official_exam_questions", "board_exam_questions"] : ["official_exam_questions", "curated_question_catalog", "board_exam_questions", "question_bank"];
      const result = await Promise.all(
        tables.map(async (table) => ({ table, rows: await loadTable(table, userId!, signal, papersOnly) })),
      );
      return result.flatMap(({ table, rows }) =>
        rows.map((row) => toQuestion(table, row, papersOnly)).filter((question): question is Question => question !== null),
      );
    },
  });
  return {
    catalog: result.data ?? EMPTY,
    loading: result.isPending,
    error: result.error ? "Não foi possível carregar os filtros do acervo." : null,
    reload: result.refetch,
  };
}
