import { supabase } from "@/integrations/supabase/client";
import { canonicalBoard, canonicalCareerName, canonicalSubject, canonicalTopic } from "@/lib/subjects";
import { panoramaOrganization } from "@/lib/panoramaFilters";
import { fetchAllRows } from "@/lib/catalog";
import { pcacSyllabusSubjects } from "@/lib/investigatorCatalog";
import { withCatalogCacheStale } from "@/lib/catalogCache";
import { historicalQuestionKey, unifiedCareer } from "@/lib/bancaProfile";
import { countTraps, hashText, isAuthored, type HistoryRow } from "@/lib/boardStats";

/** Histórico das bancas: lê só a banca pedida e guarda no aparelho uma versão sem o texto das questões. */

export const HOME_BOARD = "IDECAN";
export const ALL_BOARDS = "todas";

type Row = Record<string, unknown>;
type Page = PromiseLike<{ data: Row[] | null; error: unknown }>;
const text = (value: unknown) => String(value ?? "");

const COMMON = "contest_name,career_name,career_category,exam_year,subject,tested_topic,official_answer,syllabus_topic_id,review_note";

function toRow(r: Row, source: { board: unknown; stem: unknown; proof: unknown; key: unknown; topicId: unknown }): HistoryRow | null {
  const board = canonicalBoard(text(source.board));
  const contest = text(r["contest_name"]);
  if (!board || board === "Não informada" || !source.proof || !source.key) return null;
  if (isAuthored(`${text(r["review_note"])} ${contest}`)) return null;
  const career = text(r["career_name"]);
  const answer = text(r["official_answer"]);
  const options = (r["options"] ?? {}) as Record<string, string>;
  const row: HistoryRow = {
    board,
    contest,
    career: unifiedCareer(canonicalCareerName(career), contest),
    rawCareer: career,
    org: panoramaOrganization(contest, text(r["career_category"]) || "Outros órgãos").family,
    year: Number(r["exam_year"]),
    subject: canonicalSubject(text(r["subject"])),
    topic: canonicalTopic(r["tested_topic"] ? text(r["tested_topic"]) : null),
    answer,
    item: null,
    text: "",
    edital: text(source.topicId) in pcacSyllabusSubjects,
    traps: countTraps(text(source.stem), options, answer),
  };
  // O texto só serve para reconhecer a mesma questão em cargos diferentes: basta a impressão digital dele.
  row.text = hashText(historicalQuestionKey({ ...row, text: text(source.stem), options } as HistoryRow));
  return row;
}

async function fetchBoard(board: string, names: string[]): Promise<HistoryRow[]> {
  const home = board === HOME_BOARD;
  const all = board === ALL_BOARDS;
  const [older, newer] = await Promise.all([
    fetchAllRows<Row>((from, to) => {
      const query = supabase
        .from("official_exam_questions")
        .select(`${COMMON},current_syllabus_topic_id,exam_board,question_text,question_source_id,answer_key_source_id`)
        .eq("content_status", "active")
        .neq("official_answer", "X");
      return (all ? query : home ? query.ilike("exam_board", "%IDECAN%") : query.in("exam_board", names))
        .order("id")
        .range(from, to) as unknown as Page;
    }, 1000),
    fetchAllRows<Row>((from, to) => {
      const query = supabase
        .from("board_exam_questions")
        // As alternativas só são lidas para a IDECAN, onde medimos as pegadinhas.
        .select(`${COMMON},board,stem,source_url,answer_key_url${home ? ",options" : ""}`)
        .eq("content_status", "active")
        .neq("exam_type", "Autoral")
        .neq("official_answer", "X");
      return (all ? query : home ? query.ilike("board", "%IDECAN%") : query.in("board", names))
        .order("id")
        .range(from, to) as unknown as Page;
    }, 1000),
  ]);
  const rows = [
    ...older.map((r) =>
      toRow(r, {
        board: r["exam_board"],
        stem: r["question_text"],
        proof: r["question_source_id"],
        key: r["answer_key_source_id"],
        topicId: r["current_syllabus_topic_id"] ?? r["syllabus_topic_id"],
      }),
    ),
    ...newer.map((r) =>
      toRow(r, { board: r["board"], stem: r["stem"], proof: r["source_url"], key: r["answer_key_url"], topicId: r["syllabus_topic_id"] }),
    ),
  ];
  return rows.filter((r): r is HistoryRow => r !== null);
}

export const loadBoardHistory = (userId: string, board: string, names: string[]) =>
  withCatalogCacheStale(`historico-banca-v1:${board}:${userId}`, () => fetchBoard(board, names));

/** Bancas com provas cadastradas e o nome exato gravado no banco. */
export const loadBoardNames = (userId: string) =>
  withCatalogCacheStale(`historico-bancas-v1:${userId}`, async () => {
    const read = (table: "official_exam_questions" | "board_exam_questions", column: string) =>
      fetchAllRows<Row>(
        (from, to) => {
          const query = supabase.from(table).select(column).eq("content_status", "active").neq("official_answer", "X");
          return (table === "board_exam_questions" ? query.neq("exam_type", "Autoral") : query).order("id").range(from, to) as unknown as Page;
        },
        1000,
      );
    const [older, newer] = await Promise.all([read("official_exam_questions", "exam_board"), read("board_exam_questions", "board")]);
    const boards = new Map<string, { names: Set<string>; items: number }>();
    for (const raw of [...older.map((r) => text(r["exam_board"])), ...newer.map((r) => text(r["board"]))]) {
      const board = canonicalBoard(raw);
      if (!raw || !board || board === "Não informada" || isAuthored(raw)) continue;
      const entry = boards.get(board) ?? { names: new Set<string>(), items: 0 };
      entry.names.add(raw);
      entry.items += 1;
      boards.set(board, entry);
    }
    return [...boards]
      .filter(([, b]) => b.items >= 40)
      .sort((a, b) => b[1].items - a[1].items)
      .map(([board, b]) => ({ board, names: [...b.names] }));
  });
