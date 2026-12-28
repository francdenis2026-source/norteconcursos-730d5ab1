import { examPaperFromRow, examPaperMatchesRow, examItemOrder, type ExamPaperScope } from "@/lib/examPaperScope";
import { parseDidacticProvenance } from "@/lib/didacticQuestion";
// Carrega o acervo de questões ativas (provas oficiais, bancas, autorais e o
// caderno pessoal do aluno) exatamente como o Treinador de questões monta a
// sua pool — extraído pra um só lugar porque o Caderno de erros também
// precisa do texto completo das questões que o aluno errou.
import { useMemo } from "react";
import { useQuery, useQueryClient, type QueryClient } from "@tanstack/react-query";
import {
  canonicalBoard,
  canonicalSubject,
  canonicalTopic,
  canonicalCareerName,
  subjectPatterns,
} from "@/lib/subjects";
import { supabase } from "@/integrations/supabase/client";
import {
  type Answer,
  type Question,
  isEligibleQuestion,
  isPlaceholderExplanation,
  normalizeDifficulty,
  parseBasis,
  parseQuestion,
  PRELIMINARY_KEY_MARK,
} from "@/lib/questionFormat";
import { catalogProgress } from "@/lib/catalogProgress";
import { eachLimited, fetchAllRows, isMissingQuestionTable, isMissingQuestionSupport, requestQueue, uuidRanges } from "@/lib/catalog";
import { clearCatalogCache, readCatalogCacheStale, writeCatalogCache } from "@/lib/catalogCache";
import { matchesOfficialExamRow, type ExamAvailabilityIdentity } from "@/lib/examAvailability";

/** Junta o texto de apoio ligado ao item (se houver) ao enunciado, no formato lido por parseQuestion. */
function withSupportText(support: unknown, text: string): string {
  const s = support as { label?: string; body?: string } | null | undefined;
  if (!s?.body) return text;
  return `Texto-base${s.label ? ` [${s.label}]` : ""}:\n${s.body}\n\n[[/texto-base]]\n${text}`;
}

/** Converte as alternativas JSON do caderno em texto para o parser do treinador. */
function withQuestionBankOptions(row: Record<string, unknown>): string {
  const text = String(row["question_text"] ?? "");
  const options = row["options"] as Record<string, unknown> | null | undefined;
  if (!options || typeof options !== "object") return text;
  const lines = Object.entries(options)
    .filter(([, value]) => typeof value === "string" && value.trim())
    .map(([letter, value]) => `(${letter}) ${String(value).trim()}`);
  return lines.length ? `${text}\n\n${lines.join("\n")}` : text;
}

const EMPTY_CATALOG: Question[] = [];

// Conexões móveis instáveis derrubam uma única requisição sem o acervo estar de
// fato indisponível. 1 nova tentativa evita que uma falha passageira esconda o
// Treinador inteiro atrás da tela de erro, sem multiplicar demais a espera numa
// conexão que já está genuinamente lenta (cada tentativa pode levar até 20s).
const CATALOG_RETRY = 1;
const CATALOG_RETRY_DELAY = (attempt: number) => Math.min(1000 * 2 ** attempt, 8000);

/** Linha de official_exam_questions -> questão do acervo (mesma regra no treinador e na contagem de provas). */
function officialRowToQuestion(row: Record<string, unknown>): Question {
  return {
    id: String(row["id"]),
    source: "official" as const,
    table: "official_exam_questions" as const,
    examPaper: examPaperFromRow("official_exam_questions", row),
    syllabusTopicId:
      (row["current_syllabus_topic_id"] ?? row["syllabus_topic_id"])
        ? String(row["current_syllabus_topic_id"] ?? row["syllabus_topic_id"])
        : null,
    contest: String(row["contest_name"]),
    year: String(row["exam_year"]),
    career: canonicalCareerName(String(row["career_name"] || "Carreira policial")),
    board: canonicalBoard(String(row["exam_board"] ?? "")) || "Não informada",
    subject: canonicalSubject(String(row["subject"])),
    subtopic: null,
    text: withSupportText(row["support"], String(row["question_text"] ?? "")),
    answer: String(row["official_answer"]) as Answer,
    explanation: String(
      row["review_note"] || "Item conferido com o gabarito definitivo da prova oficial.",
    ),
    legalBasis: parseBasis(row["legal_basis"]),
    checkedAt: row["law_version_checked_at"] ? String(row["law_version_checked_at"]) : null,
    difficulty: normalizeDifficulty(row["difficulty"]),
    state: String(row["state"] || ""),
    category: String(row["career_category"] || ""),
    itemNumber: Number(row["item_number"]) || undefined,
    testedTopic: row["tested_topic"] ? String(row["tested_topic"]) : null,
  } as Question;
}

/** Linha elegível de prova oficial (mesmo filtro jurídico do acervo completo). */
const officialRowEligible = (row: Record<string, unknown>) =>
  !(row["legal_review_required"] && !row["legal_audit_completed"]) && isEligibleQuestion(row);

function boardRowToQuestion(row: Record<string, unknown>): Question {
      const opts = (row["options"] || {}) as Record<string, string>;
      const support = row["support_text"] ? `Texto-base:\n${String(row["support_text"])}\n\n[[/texto-base]]\n` : "";
      return {
        id: String(row["id"]),
        source: "official" as const,
        table: "board_exam_questions" as const,
        examPaper: examPaperFromRow("board_exam_questions", row),
        examSourceUrl: typeof row["source_url"] === "string" ? row["source_url"] : undefined,
        syllabusTopicId: row["syllabus_topic_id"] ? String(row["syllabus_topic_id"]) : null,
        contest: String(row["contest_name"]),
        year: String(row["exam_year"]),
        career: canonicalCareerName(String(row["career_name"])),
        board: canonicalBoard(String(row["board"] ?? "")) || "Não informada",
        subject: canonicalSubject(String(row["subject"])),
        subtopic: row["tested_topic"] ? String(row["tested_topic"]) : null,
        text: row["stem"] ? `${support}${String(row["stem"])}\n${Object.entries(opts)
          .map(([letter, text]) => `(${letter}) ${text}`)
          .join("\n")}` : "",
        answer: String(row["official_answer"]) as Answer,
        explanation: String(
          row["explanation"] ||
            `Gabarito ${String(row["review_note"] ?? "").includes(PRELIMINARY_KEY_MARK) ? "preliminar" : "definitivo"} da banca organizadora. Comentário pedagógico em preparação.`,
        ),
        legalBasis: parseBasis(row["legal_basis"]),
        checkedAt: row["law_version_checked_at"] ? String(row["law_version_checked_at"]) : null,
        difficulty: normalizeDifficulty(row["difficulty"]),
        state: String(row["state"] || ""),
        category: String(row["career_category"] || ""),
        kind: "multiple_choice" as const,
        preliminaryKey: String(row["review_note"] ?? "").includes(PRELIMINARY_KEY_MARK),
        itemNumber: Number(row["item_number"]) || undefined,
        testedTopic: row["tested_topic"] ? String(row["tested_topic"]) : null,
        figures: Array.isArray(row["figure_urls"]) ? (row["figure_urls"] as string[]) : undefined,
      };

}

function curatedRowToQuestion(row: Record<string, unknown>): Question {
  return {
    id: String(row["id"]),
    source: "curated" as const,
    table: "curated_question_catalog" as const,
    isOriginal: row["is_original"] === true,
    didacticProvenance: parseDidacticProvenance(row["didactic_provenance"]),
    syllabusTopicId: row["syllabus_topic_id"] ? String(row["syllabus_topic_id"]) : null,
    contest: String(row["contest_name"]),
    year: String(row["contest_year"]),
    career: canonicalCareerName(String(row["career_name"] || "Carreira policial")),
    board: canonicalBoard(String(row["exam_board"] ?? "")) || "Não informada",
    subject: canonicalSubject(String(row["subject"])),
    subtopic: canonicalTopic(row["subtopic"] ? String(row["subtopic"]) : null),
    text: String(row["question_text"] ?? ""),
    answer: String(row["official_answer"]) as Answer,
    explanation: String(row["explanation"] || "Explicação editorial em revisão."),
    hasExampleExplanation: row["has_example_explanation"] === true ? true : undefined,
    legalBasis: parseBasis(row["legal_basis"]),
    checkedAt: row["law_version_checked_at"] ? String(row["law_version_checked_at"]) : null,
    difficulty: normalizeDifficulty(row["difficulty"]),
    state: String(row["state"] || ""),
    category: String(row["career_category"] || ""),
    itemNumber: (() => {
      const key = String(row["external_item_key"] ?? "").trim();
      const match = /^(?:quest[aã]o|item)\s*#?\s*(\d+)$/i.exec(key);
      return match ? Number(match[1]) : undefined;
    })(),
    testedTopic: row["tested_topic"] ? String(row["tested_topic"]) : null,
  } as Question;
}

function personalRowToQuestion(row: Record<string, unknown>): Question {
  const text = withQuestionBankOptions(row);
  return {
    id: String(row["id"]),
    source: "personal" as const,
    table: "question_bank" as const,
    contest: String(row["contest_name"]),
    year: String(row["contest_year"]),
    career: "Meu caderno",
    board: "Meu caderno",
    kind: parseQuestion(text).options.length
      ? ("multiple_choice" as const)
      : ("true_false" as const),
    subject: canonicalSubject(String(row["subject"])),
    subtopic: canonicalTopic(row["subtopic"] ? String(row["subtopic"]) : null),
    text,
    answer: String(row["official_answer"]) as Answer,
    explanation: String(row["explanation"] || "Explicação pedagógica em revisão."),
    legalBasis: parseBasis(row["legal_basis"]),
    checkedAt: row["law_version_checked_at"] ? String(row["law_version_checked_at"]) : null,
    difficulty: normalizeDifficulty(row["difficulty"]),
    state: String(row["state"] || ""),
    category: String(row["career_category"] || ""),
    itemNumber: Number(row["item_number"]) || undefined,
  } as Question;
}

/**
 * Mesma regra de elegibilidade da montagem final, só que sem o contador de
 * ocultas e sem os extras (tags de atualidade, flag de revisada) — usada só
 * para oferecer uma amostra parcial enquanto o acervo completo ainda carrega.
 * Nunca é o resultado que vai para o cache; se der erro, quem chama ignora.
 */
function buildPartialCatalog(rows: {
  board: Array<Record<string, unknown>>;
  official: Array<Record<string, unknown>>;
  curated: Array<Record<string, unknown>>;
  personal: Array<Record<string, unknown>>;
}): Question[] {
  return [
    ...rows.board
      .map((row) => ({
        ...row,
        context_review_required: row["needs_visual"],
        legal_audit_completed: !row["legal_review_required"],
      }))
      .filter(isEligibleQuestion)
      .map(boardRowToQuestion),
    ...rows.official
      .filter((row) => !(row["legal_review_required"] && !row["legal_audit_completed"]) && isEligibleQuestion(row))
      .map(officialRowToQuestion),
    ...rows.curated.filter(isEligibleQuestion).map(curatedRowToQuestion),
    ...rows.personal.filter(isEligibleQuestion).map(personalRowToQuestion),
  ];
}

const OFFICIAL_COLUMNS =
  "id,syllabus_topic_id,current_syllabus_topic_id,contest_name,exam_year,career_name,exam_board,item_number,tested_topic,subject,question_text,official_answer,review_note,legal_basis,state,career_category,content_status,law_version_checked_at,legal_review_required,legal_audit_completed,context_review_required,difficulty";

/**
 * Itens oficiais de UM ano de prova, para contar disponibilidade sem baixar o acervo inteiro
 * (a tela inicial só precisa de poucos números; o acervo completo tem dezenas de milhares de linhas).
 */
export function useOfficialYearQuestions(year: string, enabled: boolean, exam?: ExamAvailabilityIdentity) {
  const result = useQuery({
    queryKey: ["official-year-questions", year, exam ?? null],
    enabled,
    staleTime: 5 * 60_000,
    retry: CATALOG_RETRY,
    retryDelay: CATALOG_RETRY_DELAY,
    queryFn: async ({ signal }) => {
      let ids: string[] | null = null;
      if (exam) {
        const identities = await fetchAllRows<Record<string, unknown>>((from, to) =>
          supabase.from("official_exam_questions")
            .select("id,contest_name,exam_year,career_name,exam_board")
            .eq("content_status", "active")
            .neq("official_answer", "X")
            .eq("exam_year", Number(year))
            .abortSignal(AbortSignal.any([signal, AbortSignal.timeout(20000)]))
            .order("id").range(from, to) as unknown as PromiseLike<{ data: Record<string, unknown>[] | null; error: unknown }>,
          1000,
        );
        ids = identities.filter((row) => matchesOfficialExamRow(row, exam)).map((row) => String(row["id"]));
        if (!ids.length) return [];
      }
      const selectedIds = ids;
      const batches = selectedIds ? Array.from({ length: Math.ceil(selectedIds.length / 200) }, (_, i) => selectedIds.slice(i * 200, (i + 1) * 200)) : [null];
      const load = (withSupport: boolean) =>
        Promise.all(batches.map((batch) =>
        fetchAllRows<Record<string, unknown>>(
          (from, to) => {
            let query = supabase
              .from("official_exam_questions")
              .select(
                OFFICIAL_COLUMNS +
                  (withSupport ? ",support:question_support_texts(label,body)" : ""),
              )
              .eq("content_status", "active")
              .neq("official_answer", "X")
              .eq("exam_year", Number(year));
            if (batch) query = query.in("id", batch);
            return query
              .abortSignal(AbortSignal.any([signal, AbortSignal.timeout(20000)]))
              .order("id")
              .range(from, to) as unknown as PromiseLike<{
              data: Record<string, unknown>[] | null;
              error: unknown;
            }>;
          },
          1000,
        ))).then((pages) => pages.flat());
      const rows = await load(true).catch((error: unknown) => {
        if (isMissingQuestionSupport(error)) return load(false);
        throw error;
      });
      return rows.filter(officialRowEligible).map(officialRowToQuestion);
    },
  });
  return {
    catalog: result.data ?? EMPTY_CATALOG,
    loading: result.isPending,
    error: result.error ? "Não foi possível carregar a disponibilidade da prova." : null,
  };
}

/** Copiar milhares de questões para o aparelho ocupa a tela: espera ela ficar livre. */
const whenIdle = (run: () => void) => {
  if (typeof requestIdleCallback === "function") requestIdleCallback(run, { timeout: 5000 });
  else setTimeout(run, 1500);
};
/** Pedidos do acervo no ar ao mesmo tempo, e em quantas faixas cada tabela é lida (perto de 900 linhas cada). */
const CATALOG_REQUESTS = 6;
const CATALOG_RANGES: Record<string, number> = { board_exam_questions: 8, official_exam_questions: 5, curated_question_catalog: 4 };
/** Última carga iniciada de cada acervo: marcas que chegam atrasadas não sobrescrevem uma carga mais nova. */
const catalogTurn = new Map<string, number>();
/** Amostra pequena demais daria um treino repetitivo. */
const PARTIAL_MINIMUM = 200;

async function loadQuestionCatalog(
  queryClient: QueryClient,
  userId: string | undefined,
  onPartial?: (rows: Question[]) => void,
  subject?: string,
) {
  // Só uma matéria: o banco devolve as linhas dela, sem esperar o acervo das outras.
  const onlySubject = subject ? subjectPatterns(subject).map((p) => `subject.ilike."${p}"`).join(",") : null;
  if (!subject) catalogProgress.reset();
  const questionsQueue = requestQueue(CATALOG_REQUESTS);
  // Consultas só de códigos são lentas no banco: correm à parte, para não segurar as questões.
  const codesQueue = requestQueue(2);
  const query = async (
    table:
      | "official_exam_questions"
      | "curated_question_catalog"
      | "question_bank"
      | "board_exam_questions",
    base: string,
    extra: string,
    refine: (
      builder: ReturnType<ReturnType<typeof supabase.from>["select"]>,
    ) => ReturnType<ReturnType<typeof supabase.from>["select"]>,
    ranges = subject ? 1 : (CATALOG_RANGES[table] ?? 1),
    purpose = "acervo",
    queue = purpose === "acervo" ? questionsQueue : codesQueue,
  ) => ({
    data: await queryClient.fetchQuery({
      queryKey: ["question-catalog-v3", userId, table, base, extra, purpose, ...(subject ? [subject] : [])],
      // Acervo pesado (dezenas de milhares de linhas): cache mais longo é seguro porque
      // useQuestionCatalogRealtime invalida esta chave assim que uma questão muda no banco —
      // não depende de expirar rápido por conta própria pra ficar correto.
      staleTime: 15 * 60_000,
      retry: CATALOG_RETRY,
      retryDelay: CATALOG_RETRY_DELAY,
      queryFn: ({ signal }) =>
        Promise.all(uuidRanges(ranges).map((part) => fetchAllRows(
          (from, to) => queue(async () => {
            let builder = refine(
              supabase.from(table).select(base + ",content_status," + extra, from === 0 ? { count: "exact" } : {}),
            );
            if (onlySubject) builder = builder.or(onlySubject);
            if (part.from) builder = builder.gte("id", part.from);
            if (part.to) builder = builder.lt("id", part.to);
            return await builder
              .abortSignal(AbortSignal.any([signal, AbortSignal.timeout(20000)]))
              .order("id")
              .range(from, to);
          }),
          1000,
          10,
          (count) => { if (!subject && base !== "id") catalogProgress.add(count); },
        ))).then((pages) => pages.flat()),
    }),
    error: null,
    gated: true,
  });
  // Marca "comentada" sem baixar comentários: vêm só os códigos das questões que trazem "Exemplo:".
  // Uma tabela que falhe não impede o treino nem apaga a marca das outras.
  const loadReviewed = () => Promise.all(
    ([
      ["official_exam_questions", "review_note"],
      ["curated_question_catalog", "explanation"],
      ["board_exam_questions", "explanation"],
      ["question_bank", "explanation"],
    ] as const).filter(([table]) => table !== "question_bank" || userId).map(([table, column]) =>
      query(
        table,
        "id",
        "created_at",
        (builder) => {
          const active = builder.eq("content_status", "active").filter(column, "imatch", "Exemplo( pr[aá]tico)?:");
          return table === "question_bank" ? active.eq("user_id", userId!) : active;
        },
        1,
        "comentadas",
      )
        .then(({ data }) => (data as unknown as Array<{ id: string }>).map((row) => ({ question_table: table as string, id: row.id })))
        .catch(() => [] as Array<{ question_table: string; id: string }>)),
  ).then((lists) => lists.flat());
  const loadCurrency = () => subject ? Promise.resolve([] as Record<string, unknown>[]) : queryClient
    .fetchQuery({
      queryKey: ["question-currency", userId],
      staleTime: 300_000,
      retry: 0,
      queryFn: ({ signal }) =>
        fetchAllRows<Record<string, unknown>>(
          (from, to) =>
            supabase
              .from("question_currency" as never)
              .select("question_table,question_id,tags,note")
              .abortSignal(AbortSignal.any([signal, AbortSignal.timeout(20000)]))
              .order("question_id")
              .range(from, to) as unknown as PromiseLike<{
              data: Record<string, unknown>[] | null;
              error: unknown;
            }>,
          1000,
          2,
        ),
    })
    .catch(() => []);

  // Itens de prova podem ter um texto de apoio compartilhado (question_support_texts).
  const officialQuery = () =>
    query(
      "official_exam_questions",
      "id,syllabus_topic_id,current_syllabus_topic_id,contest_name,exam_year,career_name,exam_board,item_number,tested_topic,subject,official_answer,legal_basis,state,career_category",
      "law_version_checked_at,legal_review_required,legal_audit_completed,context_review_required,difficulty",
      (builder) => builder.eq("content_status", "active").neq("official_answer", "X"),
    );
  const officialPromise = officialQuery();
  const curatedPromise = query(
    "curated_question_catalog",
    "id,syllabus_topic_id,external_item_key,contest_name,contest_year,career_name,exam_board,tested_topic,subject,subtopic,official_answer,legal_basis,difficulty,state,career_category,is_original,didactic_provenance",
    "law_version_checked_at",
    (builder) => builder.eq("content_status", "active"),
  );
  const personalPromise = !userId
    ? Promise.resolve({ data: [], error: null, gated: true })
    : query(
        "question_bank",
        "id,contest_name,contest_year,item_number,subject,subtopic,official_answer,legal_basis,difficulty,state,career_category",
        "law_version_checked_at",
        (builder) => builder.eq("user_id", userId).eq("content_status", "active"),
      );
  // Provas de bancas com alternativas A–E (FGV etc.): só entram depois de revisadas e ativadas.
  // A anotação de revisão era um terço do download e só servia para esta marca: vêm só os códigos marcados.
  const preliminaryPromise = query(
    "board_exam_questions",
    "id",
    "created_at",
    (builder) => builder.eq("content_status", "active").like("review_note", `%${PRELIMINARY_KEY_MARK}%`),
    1,
    "gabarito-preliminar",
  );
  const boardPromise = Promise.all([query(
    "board_exam_questions",
    "id,syllabus_topic_id,board,contest_name,career_name,exam_year,item_number,tested_topic,subject,official_answer,needs_visual,legal_review_required,law_version_checked_at,legal_basis,difficulty,state,career_category,source_url",
    "created_at",
    (builder) => builder.eq("content_status", "active").neq("official_answer", "X"),
  ), preliminaryPromise]).then(([board, preliminary]) => {
    const marked = new Set((preliminary.data as unknown as Array<{ id: string }>).map((row) => row.id));
    return {
      ...board,
      data: (board.data as unknown as Array<Record<string, unknown>>).map((row) =>
        marked.has(String(row["id"])) ? { ...row, review_note: PRELIMINARY_KEY_MARK } : row),
    };
  }).catch((error: unknown) => {
    if (isMissingQuestionTable(error)) return { data: [], error: null, gated: true };
    throw error;
  }); // tabela ainda não criada: segue sem elas

  // Amostra parcial best-effort: conforme cada tabela chega, oferece o que já deu
  // pra montar, sem nunca atrasar ou interferir no resultado final (Promise.all abaixo).
  if (onPartial) {
    const partialRows: {
      board: Array<Record<string, unknown>>;
      official: Array<Record<string, unknown>>;
      curated: Array<Record<string, unknown>>;
      personal: Array<Record<string, unknown>>;
    } = { board: [], official: [], curated: [], personal: [] };
    // Uma amostra basta para liberar o início; remontá-la a cada tabela só atrasava o acervo completo.
    let sent = false;
    const emitPartial = () => {
      if (sent) return;
      try {
        const sample = buildPartialCatalog(partialRows);
        if (sample.length < PARTIAL_MINIMUM) return;
        sent = true;
        onPartial(sample);
      } catch {
        /* amostra parcial é só conveniência; nunca deve atrapalhar o carregamento real */
      }
    };
    officialPromise
      .then((r) => { if (!r.error) { partialRows.official = (r.data || []) as Array<Record<string, unknown>>; emitPartial(); } })
      .catch(() => {});
    curatedPromise
      .then((r) => { if (!r.error) { partialRows.curated = (r.data || []) as Array<Record<string, unknown>>; emitPartial(); } })
      .catch(() => {});
    personalPromise
      .then((r) => { if (!r.error) { partialRows.personal = (r.data || []) as Array<Record<string, unknown>>; emitPartial(); } })
      .catch(() => {});
    boardPromise
      .then((r) => { if (!r.error) { partialRows.board = (r.data || []) as Array<Record<string, unknown>>; emitPartial(); } })
      .catch(() => {});
  }

  const [officialResult, curatedResult, personalResult, boardResult] = await Promise.all([
    officialPromise,
    curatedPromise,
    personalPromise,
    boardPromise,
  ]);
  let hiddenCount = 0;
  const gate = (
    rows: Array<Record<string, unknown>>,
    gated: boolean,
    extraOk: (row: Record<string, unknown>) => boolean = () => true,
  ) =>
    rows.filter((row) => {
      const ok = extraOk(row) && isEligibleQuestion(row);
      if (!ok) hiddenCount += 1;
      return ok;
    });
  if (officialResult.error) throw officialResult.error;
  if (curatedResult.error) throw curatedResult.error;
  if (personalResult.error) throw personalResult.error;
  // tabela ainda não criada no banco: segue sem as questões de bancas
  const boardRows = boardResult.error
    ? []
    : ((boardResult.data || []) as Array<Record<string, unknown>>);
  const built: Question[] = [
    ...gate(
      boardRows.map((row) => ({
        ...row,
        context_review_required: row["needs_visual"],
        // A previous review date does not resolve a new pending legal review.
        legal_audit_completed: !row["legal_review_required"],
      })),
      true,
    ).map(boardRowToQuestion),
    ...gate(
      (officialResult.data || []) as Array<Record<string, unknown>>,
      officialResult.gated,
      (row) => !(row["legal_review_required"] && !row["legal_audit_completed"]),
    ).map(officialRowToQuestion),
    ...gate((curatedResult.data || []) as Array<Record<string, unknown>>, curatedResult.gated).map(
      curatedRowToQuestion,
    ),
    ...((personalResult.data || []) as Array<Record<string, unknown>>)
      .filter(isEligibleQuestion)
      .map(personalRowToQuestion),
  ];
  const loaded = { catalog: built, hidden: hiddenCount };
  // As marcas só servem aos filtros: a tela abre com as questões e as marcas entram logo depois.
  const withMarks = async (): Promise<typeof loaded> => {
    const [currency, reviewedRows] = await Promise.all([loadCurrency(), loadReviewed()]);
    const marks = new Map<string, { currencyTags: string[]; currencyNote?: string }>();
    for (const row of currency) {
      const tags = Array.isArray(row["tags"]) ? (row["tags"] as string[]) : [];
      if (!tags.length) continue;
      marks.set(`${String(row["question_table"])}:${String(row["question_id"])}`, {
        currencyTags: tags,
        ...(row["note"] ? { currencyNote: String(row["note"]) } : {}),
      });
    }
    const reviewed = new Set(reviewedRows.map((r) => `${r.question_table}:${r.id}`));
    return {
      ...loaded,
      catalog: built.map((question) => {
        const key = `${question.table}:${question.id}`;
        const mark = marks.get(key);
        return mark || reviewed.has(key)
          ? { ...question, ...mark, ...(reviewed.has(key) ? { hasExampleExplanation: true } : {}) }
          : question;
      }),
    };
  };
  return { loaded, withMarks };
}


/** Single paper path: fetch only the selected physical source, with complete content in one pass. */
export function useExamPaperQuestions(userId: string | undefined, enabled: boolean, paper: ExamPaperScope | null) {
  const result = useQuery({
    queryKey: ["exam-paper-questions", userId, paper],
    enabled: enabled && !!paper,
    staleTime: 5 * 60_000,
    retry: CATALOG_RETRY,
    retryDelay: CATALOG_RETRY_DELAY,
    queryFn: async ({ signal }) => {
      if (!paper) return { catalog: [], hidden: 0 };
      const board = paper.table === "board_exam_questions";
      const boardColumns = "id,syllabus_topic_id,board,contest_name,career_name,exam_year,item_number,tested_topic,subject,official_answer,needs_visual,legal_review_required,law_version_checked_at,legal_basis,difficulty,state,career_category,review_note,source_url,content_status,stem,support_text,options,explanation,figure_urls";
      const read = (support: boolean) => fetchAllRows<Record<string, unknown>>((from, to) => {
        let request = supabase.from(paper.table).select(board ? boardColumns : OFFICIAL_COLUMNS + (support ? ",support:question_support_texts(label,body)" : ""), from === 0 ? { count: "exact" } : {})
          .eq("contest_name", paper.contest).eq("career_name", paper.career)
          .eq(board ? "board" : "exam_board", paper.board).eq("exam_year", paper.year)
          .eq("content_status", "active").neq("official_answer", "X");
        if (board) request = paper.book === null ? request.is("source_url", null) : request.eq("source_url", paper.book);
        return request.order("item_number").order("id").range(from, to)
          .abortSignal(AbortSignal.any([signal, AbortSignal.timeout(20000)])) as unknown as PromiseLike<{ data: Record<string, unknown>[] | null; error: unknown }>;
      }, 500);
      const rows = await read(true).catch((error: unknown) => {
        if (!board && isMissingQuestionSupport(error)) return read(false);
        throw error;
      });
      const eligible = rows.filter(row => examPaperMatchesRow(paper, row) && (board
        ? isEligibleQuestion({ ...row, context_review_required: row["needs_visual"], legal_audit_completed: !row["legal_review_required"] })
        : officialRowEligible(row)));
      const catalog = examItemOrder(eligible.map(board ? boardRowToQuestion : officialRowToQuestion));
      if (catalog.some(q => !q.text.trim())) throw new Error("A prova possui itens sem enunciado. Tente novamente ou informe a equipe.");
      return { catalog, hidden: rows.length - catalog.length };
    },
  });
  return {
    catalog: result.data?.catalog ?? EMPTY_CATALOG,
    hidden: result.data?.hidden ?? 0,
    loading: result.isPending,
    error: !paper ? "Prova inválida. Volte ao acervo e selecione novamente." : result.isError ? "Não foi possível carregar a prova selecionada." : null,
    reload: result.refetch,
  };
}

/**
 * @param onPartial Amostra best-effort do acervo ainda incompleto, chamada conforme as tabelas
 * vão chegando. Não altera `catalog`/`loading` deste hook — é só um canal extra para quem quiser
 * oferecer uma ação antecipada (ex.: Treinador sem filtro) enquanto o carregamento completo segue
 * em segundo plano. `subject` carrega só aquela matéria (bem mais rápido); sem ele, vem tudo.
 * Quem não passa este parâmetro mantém o comportamento de sempre.
 */
export function useQuestionCatalog(
  userId: string | undefined,
  enabled: boolean,
  onPartial?: (rows: Question[]) => void,
  subject?: string,
) {
  const queryClient = useQueryClient();
  const viewKey = ["question-catalog-view-v3", userId, ...(subject ? [canonicalSubject(subject)] : [])];
  const cacheKey = subject ? `${userId}:${canonicalSubject(subject)}` : userId;
  const result = useQuery({
    queryKey: viewKey,
    enabled,
    staleTime: 15 * 60_000,
    retry: CATALOG_RETRY,
    retryDelay: CATALOG_RETRY_DELAY,
    queryFn: async () => {
      type Loaded = Awaited<ReturnType<typeof loadQuestionCatalog>>["loaded"];
      const pick = (loaded: Loaded): Loaded => subject
        ? { ...loaded, catalog: loaded.catalog.filter((q) => q.subject === canonicalSubject(subject)) }
        : loaded;
      const load = async () => {
        const { loaded, withMarks } = await loadQuestionCatalog(queryClient, userId, onPartial, subject);
        return { fresh: pick(loaded), withMarks };
      };
      // Depois que a tela abriu: completa as marcas dos filtros e só então guarda a cópia no aparelho.
      const finish = (withMarks: () => Promise<Loaded>) => {
        const turn = (catalogTurn.get(viewKey.join("|")) ?? 0) + 1;
        catalogTurn.set(viewKey.join("|"), turn);
        setTimeout(() => void withMarks().then((marked) => {
          // Saiu da conta ou começou outra carga: esta já não vale.
          if (catalogTurn.get(viewKey.join("|")) !== turn || !queryClient.getQueryData(viewKey)) return;
          const complete = pick(marked);
          queryClient.setQueryData(viewKey, complete);
          if (cacheKey) whenIdle(() => void writeCatalogCache(cacheKey, complete));
        }).catch(() => undefined), 100);
      };
      // O acervo completo já está na memória (Treinador, Painel do Investigador): não busca de novo.
      const full = subject ? queryClient.getQueryState<Loaded>(["question-catalog-view-v3", userId]) : undefined;
      if (full?.data && !full.isInvalidated) return pick(full.data);
      if (userId && cacheKey) {
        const cached = await readCatalogCacheStale<Loaded>(cacheKey);
        if (cached?.fresh) return cached.value;
        if (cached) {
          // Cópia vencida: abre na hora com ela e atualiza em segundo plano.
          void load().then(({ withMarks }) => finish(withMarks)).catch(() => {});
          return cached.value;
        }
      }
      const { fresh, withMarks } = await load();
      finish(withMarks);
      return fresh;
    },
  });
  const reload = () => {
    void clearCatalogCache();
    queryClient.removeQueries({ queryKey: ["question-catalog-v3", userId] });
    return queryClient.resetQueries({ queryKey: viewKey, exact: true });
  };
  return {
    catalog: result.data?.catalog ?? EMPTY_CATALOG,
    hidden: result.data?.hidden ?? 0,
    loading: result.isPending,
    error: result.error
      ? result.error instanceof Error
        ? result.error.message
        : "Não foi possível carregar o treino."
      : null,
    reload,
  };
}

/**
 * Segunda fase do catálogo leve: busca enunciado/explicação SÓ das questões
 * escolhidas para a sessão (por id, em lotes), em vez de baixar o texto de
 * dezenas de milhares de itens na abertura do Treinador. Questão que já tem
 * texto (cache antigo) não é buscada de novo; falha de rede devolve a lista
 * como veio, para nunca travar o início do treino.
 */
const HEAVY_COLUMNS: Record<string, string> = {
  official_exam_questions:
    "id,question_text,review_note,support:question_support_texts(label,body)",
  curated_question_catalog: "id,question_text,explanation",
  question_bank: "id,question_text,options,explanation",
  board_exam_questions: "id,stem,support_text,options,explanation,figure_urls",
};

export async function hydrateQuestionTexts(questions: Question[]): Promise<Question[]> {
  const pending = questions.filter((q) => !q.text && q.table && HEAVY_COLUMNS[q.table]);
  if (!pending.length) return questions;
  const byTable = new Map<string, Question[]>();
  for (const q of pending) {
    const bucket = byTable.get(q.table!);
    if (bucket) bucket.push(q);
    else byTable.set(q.table!, [q]);
  }
  const patched = new Map<string, Partial<Question>>();
  const jobs = [...byTable.entries()].flatMap(([table, items]) => {
    const ids = [...new Set(items.map((q) => q.id))];
    return Array.from({ length: Math.ceil(ids.length / 200) }, (_, i) => ({ table, batch: ids.slice(i * 200, (i + 1) * 200) }));
  });
  // Poucos lotes por vez: em fila demora, e todos juntos congestionam o banco.
  await eachLimited(jobs, 6, async ({ table, batch }) => {
    const load = (columns: string) =>
      supabase.from(table as never).select(columns).in("id", batch)
        .abortSignal(AbortSignal.timeout(20000)) as unknown as PromiseLike<{
        data: Array<Record<string, unknown>> | null;
        error: unknown;
      }>;
    let { data, error } = await load(HEAVY_COLUMNS[table]!);
    if (error && table === "official_exam_questions" && isMissingQuestionSupport(error)) {
      ({ data, error } = await load("id,question_text,review_note"));
    }
    if (error || !data) return;
    for (const row of data) {
      const id = String(row["id"]);
      if (table === "official_exam_questions") {
        patched.set(`${table}:${id}`, {
          text: withSupportText(row["support"], String(row["question_text"] ?? "")),
          ...(row["review_note"] ? { explanation: String(row["review_note"]) } : {}),
        });
      } else if (table === "board_exam_questions") {
        const opts = (row["options"] || {}) as Record<string, string>;
        const support = row["support_text"] ? `Texto-base:\n${String(row["support_text"])}\n\n[[/texto-base]]\n` : "";
        patched.set(`${table}:${id}`, {
          text: `${support}${String(row["stem"] ?? "")}\n${Object.entries(opts)
            .map(([letter, text]) => `(${letter}) ${text}`)
            .join("\n")}`,
          ...(row["explanation"] ? { explanation: String(row["explanation"]) } : {}),
          figures: Array.isArray(row["figure_urls"]) ? (row["figure_urls"] as string[]) : undefined,
        });
      } else if (table === "question_bank") {
        const text = withQuestionBankOptions(row);
        patched.set(`${table}:${id}`, {
          text,
          kind: parseQuestion(text).options.length ? "multiple_choice" : "true_false",
          ...(row["explanation"] ? { explanation: String(row["explanation"]) } : {}),
        });
      } else {
        patched.set(`${table}:${id}`, {
          text: String(row["question_text"] ?? ""),
          ...(row["explanation"] ? { explanation: String(row["explanation"]) } : {}),
        });
      }
    }
  });
  // A mesma questão pode ter o comentário na cópia de board_exam_questions (mesmo id) e só a nota
  // interna de importação aqui: nesse caso, vale o comentário.
  const noted = [...patched].filter(([key, patch]) => key.startsWith("official_exam_questions:") && isPlaceholderExplanation(patch.explanation ?? ""));
  if (noted.length) {
    const ids = noted.map(([key]) => key.slice(key.indexOf(":") + 1));
    const comments = new Map<string, string>();
    const batches = Array.from({ length: Math.ceil(ids.length / 200) }, (_, i) => ids.slice(i * 200, (i + 1) * 200));
    await eachLimited(batches, 6, async (batch) => {
      const { data } = await supabase.from("board_exam_questions").select("id,explanation").in("id", batch)
        .not("explanation", "is", null).abortSignal(AbortSignal.timeout(10000));
      for (const row of data ?? []) if (row.explanation?.trim()) comments.set(row.id, row.explanation);
    });
    for (const [key, patch] of noted) {
      const comment = comments.get(key.slice(key.indexOf(":") + 1));
      if (comment) patch.explanation = comment;
    }
  }
  if (!patched.size) return questions;
  return questions.map((q) => {
    const patch = q.table ? patched.get(`${q.table}:${q.id}`) : undefined;
    return patch ? { ...q, ...patch } : q;
  });
}

/**
 * Questões do catálogo leve com o texto já buscado, para telas que mostram enunciado ou comentário.
 * Passe só as que aparecem na tela.
 */
export function useQuestionTexts(questions: Question[], enabled = true) {
  const pending = questions.filter((q) => !q.text && q.table && HEAVY_COLUMNS[q.table]);
  const result = useQuery({
    queryKey: ["question-texts", pending.map((q) => `${q.table}:${q.id}`)],
    enabled: enabled && pending.length > 0,
    staleTime: 15 * 60_000,
    retry: CATALOG_RETRY,
    placeholderData: (previous: Question[] | undefined) => previous,
    queryFn: async () => {
      const full = await hydrateQuestionTexts(pending);
      if (full.every((q) => !q.text)) throw new Error("Não foi possível carregar o texto das questões.");
      return full;
    },
  });
  const texts = useMemo(() => new Map((result.data ?? []).map((q) => [`${q.table}:${q.id}`, q])), [result.data]);
  return {
    questions: useMemo(() => questions.map((q) => (q.text ? q : texts.get(`${q.table}:${q.id}`) ?? q)), [questions, texts]),
    loading: enabled && pending.length > 0 && (result.isPending || result.isPlaceholderData),
    error: result.isError,
    retry: result.refetch,
  };
}
