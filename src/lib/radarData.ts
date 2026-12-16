import { supabase } from "@/integrations/supabase/client";
import type { RadarEdition, RadarQuestion, RadarTopic } from "./editalRadar";

// Carregamento compartilhado para o Raio-X dos editais e o Panorama das provas: ambos cruzam
// questões oficiais ativas com o edital (syllabus_topics/syllabus_editions) usando analyzeEditals().

const PAGE = 1000;

export interface RadarData {
  questions: RadarQuestion[];
  topics: RadarTopic[];
  editions: RadarEdition[];
}

type HistoricalRow = {
  contest_name: string; career_name: string; exam_year: number; subject: string;
  syllabus_topic_id: string | null; official_answer: string; review_note: string | null;
};
const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
const authored = (r: HistoricalRow, board: string) =>
  /autoral|nao e transcricao de prova/.test(normalize(board + " " + r.contest_name + " " + (r.review_note ?? "")));

export async function loadRadarData(): Promise<RadarData> {
  const questions: RadarQuestion[] = [];
  const seen = new Set<string>();
  const add = (r: HistoricalRow, board: string, text: string) => {
    if (authored(r, board) || !/^[A-E]$/.test(r.official_answer) || !text.trim()) return;
    // Match full normalized text and answer, not a shared prefix. Keep distinct careers
    // because the radar computes per-exam coverage; do not infer fuzzy duplicates.
    const key = JSON.stringify([normalize(board), normalize(r.contest_name), r.exam_year, normalize(r.career_name), normalize(text), r.official_answer]);
    if (seen.has(key)) return;
    seen.add(key);
    questions.push({contest:r.contest_name, career:r.career_name, board, year:r.exam_year,
      subject:r.subject, topicId:r.syllabus_topic_id});
  };
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase.from("official_exam_questions")
      .select("contest_name,career_name,exam_board,exam_year,subject,syllabus_topic_id,official_answer,review_note,question_text,question_source_id,answer_key_source_id")
      .eq("content_status","active").order("id").range(from,from+PAGE-1);
    if (error) throw error;
    for (const r of data ?? []) if (r.question_source_id && r.answer_key_source_id) add(r,r.exam_board,r.question_text);
    if ((data ?? []).length < PAGE) break;
  }
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase.from("board_exam_questions")
      .select("contest_name,career_name,board,exam_year,subject,syllabus_topic_id,official_answer,review_note,stem,source_url,answer_key_url")
      .eq("content_status","active").order("id").range(from,from+PAGE-1);
    if (error) throw error;
    for (const r of data ?? []) if (r.source_url && r.answer_key_url) add(r,r.board,r.stem);
    if ((data ?? []).length < PAGE) break;
  }
  const editionsResult = await supabase
    .from("syllabus_editions")
    .select("id,contest_name,role_name,contest_year,exam_board");
  if (editionsResult.error) throw editionsResult.error;
  const editions: RadarEdition[] = (editionsResult.data ?? []).map((row) => ({
    id: row.id,
    contest: row.contest_name,
    role: row.role_name,
    year: row.contest_year,
    board: row.exam_board,
  }));
  const topics: RadarTopic[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase
      .from("syllabus_topics")
      .select("id,edition_id,discipline,topic_text")
      .order("id")
      .range(from, from + PAGE - 1);
    if (error) throw error;
    for (const row of data ?? [])
      topics.push({
        id: row.id,
        editionId: row.edition_id,
        discipline: row.discipline,
        text: row.topic_text,
      });
    if ((data ?? []).length < PAGE) break;
  }
  return { questions, topics, editions };
}
