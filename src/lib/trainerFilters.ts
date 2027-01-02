import { pcacSyllabusSubjects } from "./investigatorCatalog";
import { questionDisplayOrigin } from "./didacticQuestion";
import { questionIdentity } from "./questionIdentity";
import { auditedQuestionKey, dedupeAuditedQuestions } from "./auditedQuestionEquivalence";
import type { Question } from "./questionFormat";
import { examKey, hasReviewedExplanation } from "./questionFormat";
import { subjectInArea } from "./questionTopics";
import { boardFilterGroup, canonicalBoard, canonicalSubject, canonicalCareerName } from "./subjects";
import {
  isAppliedExamQuestion,
  matchesQuestionContest,
  matchesQuestionCareer,
  questionContestLabel,
  questionCareerLabel,
  isSpecificQuestionCareer,
} from "./questionFilterIdentity";
import {
  matchesTopicFilter,
  scopedTopic,
  topicLabels,
  filterTopicIdentity,
} from "./filterTaxonomy";


/**
 * Aderência conservadora ao edital PC-AC 2026 — Oficial Investigador.
 * Usa a disciplina e o assunto efetivamente testado; em Contabilidade exige
 * correspondência temática explícita para não incluir normas avançadas fora do programa.
 */
const auditedPcacTopicIds = new Set(Object.keys(pcacSyllabusSubjects));

export function matchesPcacOipSyllabus(question: Question) {
  // Explicit PC-AC links are authoritative for every exam board.
  if (auditedPcacTopicIds.has(question.syllabusTopicId ?? "")) return true;
  // IDECAN importada: o vínculo auditado prevalece sobre heurísticas textuais.
  if (question.table === "board_exam_questions" && canonicalBoard(question.board) === "IDECAN") {
    return auditedPcacTopicIds.has(question.syllabusTopicId ?? "");
  }
  const subject = canonicalSubject(question.subject).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const topic = `${question.testedTopic ?? ""} ${question.subtopic ?? ""}`.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const text = question.text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  if (/contabil/.test(subject)) {
    const detail = `${topic} ${text}`;
    if (/goodwill|impairment|valor recuperavel|nbc tsp|vida util|valor residual|mudanca de estimativa|passivo atuarial|equivalencia patrimonial|dva\\b|avp\\b|contabilidade publica|custos atuariais/.test(detail)) return false;
    return /patrimonio|ativo|passivo|contas contabeis|receita|receita bruta|receita liquida|tributos sobre vendas|deducoes da receita bruta|despesa|custos|contas redutoras|resultado|fatos contabeis|partidas dobradas|lancamentos contabeis|escrituracao|livros contabeis|balancete|balanco patrimonial|demonstracao do resultado|\\bdre\\b|regime de caixa|regime de competencia|interpretacao de demonstracoes|indices de liquidez|liquidez seca|liquidez corrente|liquidez geral|liquidez imediata|capital circulante liquido|perdas estimadas com creditos|creditos de liquidacao duvidosa|devedores duvidosos|perda de credito esperada|contas redutoras do ativo|juros simples|juros compostos|taxas de juros|descontos|atualizacao de valores|calculos percentuais|sistema bancario|extratos bancarios|creditos|debitos|depositos|saques|pagamentos|transferencias|\\bpix\\b|\\bted\\b|conciliacao|movimentacoes financeiras|origem e destino|fluxos financeiros|transacoes atipicas|fracionadas/.test(topic || detail);
  }
  if (/arquivolog/.test(subject)) {
    const detail = `${topic} ${text}`;
    // Legislação estadual de outra unidade da federação (ex.: Pernambuco) aparece em provas reais de
    // Arquivologia de outras polícias civis, mas não está no Anexo III do PC-AC — sai só desta trilha,
    // a questão continua servindo ao concurso de origem.
    if (/\b14\.?804\b|\b38\.?787\b|\b15\.?529\b|\bcepe\b|pernambuco/.test(detail)) return false;
  }
  return /lingua portuguesa|portugues|raciocinio logico|estatistica|noções de informatica|nocoes de informatica|informatica|realidade do estado do acre|realidade do acre|noções de direito|nocoes de direito|direito penal|direito processual penal|direito administrativo|direito constitucional|legislacao institucional|noções de administracao|nocoes de administracao|analise de dados e informacoes|arquivologia|tecnologia da informacao|seguranca da informacao/.test(subject);
}

export function trainerBoard(value?: string) {
  return !value || value.trim().toLowerCase() === "all" ? "all" : boardFilterGroup(value);
}

// "currency" é o filtro inteligente "Atual": "recent" = qualquer questão com tema novo ou prova recente; ou uma etiqueta
// específica (ex.: "IA e tecnologia"). Opcional para não quebrar quem monta os filtros sem ele.
export const CURRENCY_ANY = "recent";
// "Prova recente" (exame dos últimos anos) é só um recorte por data: não entra no "tudo que é atual", que mostra
// conteúdo novo de verdade (lei alterada, IA, reforma tributária...). Continua selecionável à parte.
const RECENT_EXAM_TAG = "Prova recente";
const hasNewContent = (tags?: string[]) => !!tags?.some((tag) => tag !== RECENT_EXAM_TAG);
export type TrainerFilters = Record<
  | "area"
  | "topic"
  | "contest"
  | "board"
  | "career"
  | "year"
  | "appliedExam"
  | "subject"
  | "source"
  | "reviewed"
  | "difficulty"
  | "state"
  | "category",
  string
> & { currency?: string; relevance?: string };

// An empty combination stays empty: selecting a board must never fall back to another.
function filterTrainerQuestionsRaw(
  catalog: Question[],
  filters: TrainerFilters,
  topics: ReadonlyMap<string, string | null>,
) {
  const f = filters;
  return catalog.filter(
    (q) =>
      (f.area === "all" || subjectInArea(f.area, q.subject)) &&
      matchesTopicFilter(q.subject, topics.get(q.id), f.topic) &&
      (!f.relevance || f.relevance === "all" || (f.relevance === "pcac-oip" && matchesPcacOipSyllabus(q))) &&
      matchesQuestionContest(q.contest, f.contest) &&
      (f.board === "all" || boardFilterGroup(q.board) === trainerBoard(f.board)) &&
      matchesQuestionCareer(q.career, q.contest, q.year, f.career, f.contest, f.year) &&
      (f.year === "all" || q.year === f.year) &&
      (f.appliedExam === "all" || (isAppliedExamQuestion(q) && examKey(q) === f.appliedExam)) &&
      (f.subject === "all" || canonicalSubject(q.subject) === canonicalSubject(f.subject)) &&
      (f.source === "all" || questionDisplayOrigin(q) === f.source) &&
      (f.reviewed === "all" ||
        (f.reviewed === "reviewed"
          ? hasReviewedExplanation(q)
          : f.reviewed === "pending" && !hasReviewedExplanation(q))) &&
      (f.difficulty === "all" || q.difficulty === f.difficulty) &&
      (f.state === "all" || q.state === f.state) &&
      (f.category === "all" || q.category === f.category) &&
      (f.currency === undefined ||
        f.currency === "all" ||
        (f.currency === CURRENCY_ANY
          ? hasNewContent(q.currencyTags)
          : !!q.currencyTags?.includes(f.currency))),
  );
}

export function filterTrainerQuestions(catalog: Question[], filters: TrainerFilters, topics: ReadonlyMap<string, string | null>) {
  return dedupeAuditedQuestions(filterTrainerQuestionsRaw(catalog, filters, topics));
}

export const TRAINER_FACET_KEYS = [
  "board",
  "subject",
  "topic",
  "contest",
  "career",
  "state",
  "category",
  "year",
  "exam",
  "source",
  "reviewed",
  "difficulty",
  "currency",
] as const;
/** Identidade do treino: aliases persistidos e equivalências auditadas, sem fundir gabaritos diferentes. */
const practiceKeys = new WeakMap<ReadonlyMap<string, string>, WeakMap<Question, string>>();
export function trainerPracticeKey(q: Question, aliases: ReadonlyMap<string, string>, keepExamItems = false) {
  if (keepExamItems) return questionIdentity(q) + "|" + q.answer;
  let keys = practiceKeys.get(aliases);
  if (!keys) practiceKeys.set(aliases, (keys = new WeakMap()));
  let key = keys.get(q);
  if (key === undefined) {
    const ref = auditedQuestionKey(q);
    key = (aliases.get(ref) ?? aliases.get(questionIdentity(q)) ?? ref) + "|" + q.answer;
    keys.set(q, key);
  }
  return key;
}

/** The same eligible identities feed the selectable pool and facet counts. */
export function trainerSelectableQuestions(
  catalog: Question[],
  filters: TrainerFilters,
  topics: ReadonlyMap<string, string | null>,
  aliases: ReadonlyMap<string, string> = new Map(),
) {
  const rows = filterTrainerQuestionsRaw(catalog, filters, topics);
  if (filters.appliedExam !== "all") return rows;
  const unique = new Map<string, Question>();
  for (const q of rows) {
    const identity = questionIdentity(q);
    const key = trainerPracticeKey(q, aliases);
    if (!unique.has(key) || key === identity + "|" + q.answer) unique.set(key, q);
  }
  return [...unique.values()];
}

export function trainerFilterFacets(
  catalog: Question[],
  filters: TrainerFilters,
  topics: ReadonlyMap<string, string | null>,
  aliases: ReadonlyMap<string, string> = new Map(),
) {
  const counts = {} as Record<(typeof TRAINER_FACET_KEYS)[number], Map<string, number>>;
  const totals = {} as Record<(typeof TRAINER_FACET_KEYS)[number], number>;
  // Sem escolha naquele campo, o recorte é o mesmo da tela: filtra uma vez só, não uma por lista.
  let current: Question[] | undefined;
  let currentTotal: number | undefined;
  for (const key of TRAINER_FACET_KEYS) {
    const field = key === "exam" ? "appliedExam" : key;
    // Changing discipline also clears its dependent topic and schedule area.
    const candidateFilters =
      key === "subject"
        ? { ...filters, subject: "all", topic: "all", area: "all" }
        : { ...filters, [field]: "all" };
    const unchanged = (Object.keys(candidateFilters) as (keyof TrainerFilters)[]).every(
      (name) => (candidateFilters[name] ?? "all") === (filters[name] ?? "all"),
    );
    const rows = unchanged
      ? (current ??= filterTrainerQuestionsRaw(catalog, filters, topics))
      : filterTrainerQuestionsRaw(catalog, candidateFilters, topics);
    const facetKey = (q: Question) => trainerPracticeKey(q, aliases, key === "exam" || candidateFilters.appliedExam !== "all");
    const totalKey = (q: Question) => trainerPracticeKey(q, aliases, candidateFilters.appliedExam !== "all");
    const map = new Map<string, number>();
    const seen = new Map<string, Set<string>>();
    const count = (value: string, q: Question) => {
      let ids = seen.get(value);
      if (!ids) seen.set(value, (ids = new Set<string>()));
      ids.add(facetKey(q));
      map.set(value, ids.size);
    };
    const topicNames =
      key === "topic"
        ? topicLabels(
            rows
              .map((q) => (topics.get(q.id) ? scopedTopic(q.subject, topics.get(q.id)!) : ""))
              .filter(Boolean),
          )
        : [];
    const topicNamesByIdentity = new Map(
      topicNames.map((name) => [filterTopicIdentity(name), name]),
    );
    for (const q of rows) {
      if (key === "exam" && !isAppliedExamQuestion(q)) continue;
      if (key === "career" && !isSpecificQuestionCareer(q.career, q.contest, q.year)) continue;
      if (key === "currency") {
        // Uma questão pode ter várias etiquetas; "recent" conta cada questão atual uma única vez.
        const tags = q.currencyTags ?? [];
        if (hasNewContent(tags)) count(CURRENCY_ANY, q);
        for (const tag of tags) count(tag, q);
        continue;
      }
      const rawTopic = topics.get(q.id);
      const value =
        key === "source"
          ? questionDisplayOrigin(q)
          : key === "exam"
            ? examKey(q)
            : key === "board"
              ? boardFilterGroup(q.board)
              : key === "subject"
                ? canonicalSubject(q.subject)
                : key === "reviewed"
                  ? hasReviewedExplanation(q)
                    ? "reviewed"
                    : "pending"
                  : key === "topic"
                    ? rawTopic
                      ? (topicNamesByIdentity.get(
                          filterTopicIdentity(scopedTopic(q.subject, rawTopic)),
                        ) ?? "")
                      : ""
                    : key === "career"
                      ? questionCareerLabel(q.career, q.contest, q.year)
                      : key === "contest"
                        ? questionContestLabel(q.contest)
                        : q[key];
      if (value) count(value, q);
    }
    // Preserve counts for older plan URLs whose topic has no discipline prefix.
    if (key === "topic" && filters.topic !== "all" && !map.has(filters.topic)) {
      map.set(
        filters.topic,
        new Set(rows.filter((q) => matchesTopicFilter(q.subject, topics.get(q.id), filters.topic)).map(facetKey)).size,
      );
    }
    counts[key] = map;
    if ((key === "contest" || key === "career") && filters[key] !== "all" && !map.has(filters[key]))
      map.set(filters[key], new Set(filterTrainerQuestions(rows, filters, topics).map(facetKey)).size);
    totals[key] = unchanged
      ? (currentTotal ??= new Set(rows.map(totalKey)).size)
      : new Set(rows.map(totalKey)).size;
  }
  return { counts, totals };
}

/** Scope by exam identity, never by a shared discipline such as Portuguese. */
export function isEnemContest(contest: string) {
  const name = contest
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
  return /^(?:ENEM\b|Exame Nacional do Ensino Medio\b)/i.test(name);
}
export function trainerCollectionQuestions(catalog: Question[], collection: "enem" | "contests") {
  return catalog.filter((question) => isEnemContest(question.contest) === (collection === "enem"));
}

export type TrainerPracticeMode = "new" | "wrong" | "all" | "catalog";
/** Filter the catalog before deriving facets, so options reflect the student's own history. */
export function trainerPracticeQuestions(
  catalog: Question[],
  mode: TrainerPracticeMode,
  answers: ReadonlyMap<string, { isCorrect: boolean }>,
  reinforcements: ReadonlyMap<string, { lastCorrect: boolean }>,
  // Puladas não são respostas, mas também não devem voltar sozinhas em toda bateria "nova":
  // uma vez pulada, só aparece de novo se o aluno pedir explicitamente (ex.: "incluir respondidas").
  skipped: ReadonlySet<string> = new Set(),
) {
  return catalog.filter((question) => {
    if (mode === "catalog") return true;
    const legacy = `${question.source}:${question.id}`;
    const key = questionIdentity(question);
    const answer = answers.get(key) ?? (!question.table ? answers.get(legacy) : undefined);
    if (mode === "new") return !answer && !skipped.has(key) && !skipped.has(legacy);
    if (mode === "all") return !!answer;
    return answer?.isCorrect === false && !reinforcements.get(legacy)?.lastCorrect;
  });
}

export function syllabusQuestions(catalog: Question[], topicId?: string) {
  return topicId ? catalog.filter((question) => question.syllabusTopicId === topicId) : catalog;
}
