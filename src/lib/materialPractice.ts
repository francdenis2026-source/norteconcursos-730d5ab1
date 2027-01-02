import { distinctReviewedPcac, reviewedLessonTitles, reviewedPcacQuestion } from "./pcacReviewedLessons";
import { arqReadTopic } from "../data/arqSubtemas";
import { pcacSyllabusSubjects } from "./investigatorCatalog";
import { topicOfQuestion, pointOfQuestion } from "./studyPoints";
import { matchesReviewedStudyLesson } from "./investigatorStudyAliases";
import { matchesDidacticReview, matchesManualReview, matchesPracticeReview } from "./materialPracticeReview";
import { normalizeDifficulty } from "./questionFormat";
import type { Question } from "./questionFormat";
import { parseQuestion, questionAnswers } from "./questionFormat";
import { canonicalSubject, canonicalTopic } from "./subjects";
import { classifyTopic } from "./questionTopics";
import { legalLibraryEntry, officialLawIdentity } from "./legalLibrary";
import { questionIdentity } from "./questionIdentity";
import { needsMissingSupportText } from "./questionText";
import { dedupeSharedExamItems } from "./questionDuplicates";

export type MaterialPracticeScope = {
  subject?: string | undefined;
  topic?: string | undefined;
  law?: string | undefined;
  article?: string | undefined;
  contest?: string | undefined;
};
/** Size of the inline practice battery, and of the trainer's pre-applied limit when opened from the same scope. */
export const MATERIAL_PRACTICE_BATTERY_SIZE = 50;
const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
// Editorial PC-AC labels are already classified; never replace them with a heuristic.
const PCAC_EXACT_TOPICS = new Set(["Concordância verbal e nominal","Regência e crase","Pontuação","Interpretação de texto e tipologia","Semântica, ortografia e acentuação","Redação oficial","Sintaxe: termos da oração e intercalação","Coesão textual","Colocação pronominal","Figuras de linguagem","Tempos e modos verbais","Proposições e negação","Condicionais e equivalências","Conjuntos e diagramas","Contagem e probabilidade","Sequências e calendário","Porcentagem, razão e proporção","Windows e atalhos","Editor de textos","Planilhas","Internet, e-mail e navegação","Segurança básica","História do Acre","Geografia do Acre","Povos e sociedade","Economia e integração","Direitos e garantias fundamentais e remédios","Segurança pública (art. 144)","Administração Pública e servidores (arts. 37 a 41)","Princípios fundamentais (arts. 1º a 4º)","Constituição do Acre: segurança pública e Polícia Civil","Direitos políticos","Ordem social","Poderes administrativos e poder de polícia","Atos administrativos","Improbidade administrativa (Lei 8.429/1992 e Lei 14.230/2021)","Responsabilidade civil do Estado","Princípios da Administração Pública","Organização administrativa","Agentes públicos","Lei penal e teoria do crime","Crimes contra a pessoa, o patrimônio, a dignidade sexual e os mortos","Fé pública e administração pública","Tortura e abuso de autoridade","Inquérito policial","Prova, perícia e identificação criminal","Prisões e medidas cautelares","Estatuto dos Servidores do Acre (LC 39/1993)","Lei Orgânica Nacional das Polícias Civis (Lei 14.735/2023)","Lei Orgânica da Polícia Civil do Acre (LC 129/2004)","Plano de Cargos, Carreiras e Remuneração (Lei 2.250/2009)","Perícia, ética profissional e notas explicativas","Matemática financeira","Demonstrações contábeis (BP, DRE, caixa e competência)","Conceitos fundamentais (patrimônio, ativo, passivo, PL)","Escrituração contábil","Contas contábeis (patrimoniais e de resultado)","Análise de movimentações financeiras","Sistema bancário e operações financeiras","Conceitos fundamentais","Distribuição de frequências, tabelas e gráficos","Medidas de tendência central","Medidas de dispersão","Medidas de posição (quartis, decis, percentis)","Probabilidade","Valor esperado","Distribuição binomial","Distribuição de Poisson","Correlação e regressão linear simples","Séries temporais e interpretação de dados","Análise combinatória e progressões","Descrição, classificação e avaliação (NOBRADE, SIGAD)","Ciclo de vida dos documentos (três idades)","Gestão da informação arquivística (acesso, sigilo)","Gestão documental","Documentos digitais","Preservação e conservação","Criptografia, hash, blockchain e perícia digital","Marco Civil e crimes cibernéticos","Inteligência artificial generativa","Segurança da informação","Redes de computadores","Metadados","Bancos de dados","Planilhas eletrônicas aplicadas à análise de dados","Organização e tratamento de informações digitais","Conceitos fundamentais de TI","Sistemas operacionais e aplicativos","Métodos de análise (fatos, inferências, hipóteses)","Análise de vínculos","Análise temporal","Registros de comunicação","Cruzamento e comparação de informações","Organização e tratamento de dados","Produção de informações analíticas","Análise geográfica básica","Proteção e qualidade das informações","Funções administrativas e conceitos gerais","Planejamento","Organização e estruturas organizacionais","Direção (liderança, motivação, comunicação)","Controle","Qualidade nos serviços e gestão por resultados"].map(normalize));
/** No keyword fallback to the entire discipline when the requested topic is unknown. */
export function materialTopic(subject: string, label: string) {
  const exact = label.trim();
  if (PCAC_EXACT_TOPICS.has(normalize(exact))) return exact;
  return classifyTopic(subject, exact) ?? exact;
}
function articles(value: string): string[] {
  return [
    ...value.matchAll(
      /(?:^|[\s,;#])(?:arts?\.?\s*|artigos?\s*|art-?)?(\d+)(?:[º°o])?(?:\s*-\s*([a-z]))?(?=$|[\s,;:.§/])/gi,
    ),
  ].map((m) => m[1] + (m[2] ? "-" + m[2].toLowerCase() : ""));
}
/** Treaty articles and the promulgating decree have independent numbering. */
function sameArticle(citation: string, requested: string): boolean {
  const namespace = (s: string) => /conven[cç][aã]o|tratado/i.test(s) ? "treaty" : "statute";
  const wanted = articles(requested);
  return wanted.length === 1 && namespace(citation) === namespace(requested) && articles(citation).includes(wanted[0]!);
}
// Vínculo por leitura, limitado a questões autorais do edital de Investigador.
const lessonNames: Record<string, string> = {
  arq_conc: "Conceitos fundamentais",
  arq_ciclo: "Ciclo de vida dos documentos (três idades)",
  arq_gest: "Gestão documental",
  arq_desc: "Descrição, classificação e avaliação (NOBRADE, SIGAD)",
  arq_pres: "Preservação e conservação",
  arq_dig: "Documentos digitais",
  arq_info: "Gestão da informação arquivística (acesso, sigilo)",
  conceitos: "Conceitos fundamentais",
  frequencias: "Distribuição de frequências, tabelas e gráficos",
  tendencia: "Medidas de tendência central",
  dispersao: "Medidas de dispersão",
  posicao: "Medidas de posição (quartis, decis, percentis)",
  probabilidade: "Probabilidade",
  valor_esperado: "Valor esperado",
  binomial: "Distribuição binomial",
  poisson: "Distribuição de Poisson",
  correlacao: "Correlação e regressão linear simples",
  series: "Séries temporais e interpretação de dados",
  comb: "Análise combinatória e progressões",
};
// A leitura do enunciado distingue os pontos de um mesmo rótulo geral.
const reviewedConstitution = new Map([
  ["14e60d75-b880-4b65-c38c-b45492eb5dcd", { point: "cp_pod", lesson: "const_pf", board: "AUTORAL" }],
  ["df740a4c-0d85-ebe0-8f73-7c06049192a6", { point: "cp_int", lesson: "const_pf", board: "AUTORAL" }],
  ["d7dad2ce-71d9-4267-83bd-2d4ded8a7060", { point: "cd_trat", lesson: "const_dir", board: "CEBRASPE" }],
]);
function readConstitution(q: Question) {
  if (q.table !== "board_exam_questions" || q.source !== "official" ||
      !q.syllabusTopicId || pcacSyllabusSubjects[q.syllabusTopicId] !== "const") return undefined;
  const row = reviewedConstitution.get(q.id);
  if (!row || row.board !== q.board) return undefined;
  const point = pointOfQuestion(row.lesson, q.id, [q.testedTopic ?? ""]);
  if (point?.id !== row.point) return undefined;
  return { point: point.nome, lesson: row.lesson === "const_pf"
    ? "Princípios fundamentais (arts. 1º a 4º)" : "Direitos e garantias fundamentais e remédios" };
}
function readLesson(q: Question): string | undefined {
  if (q.source === "personal" || !(q.isOriginal || q.board === "AUTORAL")) return undefined;
  const lid = q.syllabusTopicId && pcacSyllabusSubjects[q.syllabusTopicId];
  if (lid === "arquivologia") return arqReadTopic(q.id);
  if (lid === "estatistica") return topicOfQuestion(lid, q.id, []);
  return undefined;
}

export function matchesMaterialScope(q: Question, scope: MaterialPracticeScope): boolean {
  const constitutional = readConstitution(q);
  if (scope.subject && canonicalSubject(q.subject) !== canonicalSubject(scope.subject)) {
    const lid = q.syllabusTopicId && pcacSyllabusSubjects[q.syllabusTopicId];
    const expected = normalize(scope.subject);
    const actual = normalize(q.subject);
    const linked = (!!constitutional && expected === "direito constitucional" && actual === "direitos humanos")
      || (lid === "acre" && expected === "realidade do acre" && actual === "realidade do estado do acre")
      || (lid === "penal" && expected === "direito penal e processual penal" &&
          ["nocoes de direito penal e processual penal", "direito penal", "direito processual penal"].includes(actual));
    if (!linked) return false;
  }
  if (scope.contest && normalize(q.contest) !== normalize(scope.contest)) return false;
  if (scope.law) {
    const entry = legalLibraryEntry(scope.law);
    const lawId = entry && officialLawIdentity(entry.source_url);
    if (!lawId) return false;
    const bases = q.legalBasis.filter((b) => officialLawIdentity(b.url) === lawId);
    if (!bases.length) return false;
    if (scope.article) {
      const requested = articles(scope.article);
      if (
        requested.length !== 1 ||
        !bases.some(
          (b) =>
            sameArticle(b.artigo ?? "", scope.article!) ||
            (!b.artigo && sameArticle((b.url ?? "").split("#")[1] ?? "", scope.article!)),
        )
      )
        return false;
    }
  } else if (scope.article) return false;
  if (scope.topic) {
    const requested = normalize(scope.topic);
    if (constitutional) {
      return requested === normalize(constitutional.point) || requested === normalize(constitutional.lesson) ||
        requested === normalize(q.testedTopic ?? "");
    }
    const reviewed = reviewedPcacQuestion(q);
    if (reviewed) {
      const lesson = reviewedLessonTitles[reviewed.topic] ?? reviewed.topic.slice(1);
      const point = pointOfQuestion(reviewed.topic, q.id, [reviewed.label]);
      return requested === normalize(reviewed.label) || requested === normalize(lesson) ||
        (!!point && requested === normalize(point.nome));
    }
    const read = readLesson(q);
    if (read) {
      const point = pointOfQuestion(read, q.id, []);
      return requested === normalize(lessonNames[read] ?? "") ||
        (read === "arq_desc" && requested === "descricao e instrumentos de pesquisa") ||
        (!!point && requested === normalize(point.nome));
    }
    const explicit = [q.testedTopic, q.subtopic].filter((v): v is string => !!v);
    const labels = explicit.length
      ? explicit
      : [classifyTopic(q.subject, q.text)].filter((v): v is string => !!v);
    if (!labels.some((label) => normalize(label) === requested) &&
        !matchesReviewedStudyLesson(q.subject, labels, scope.topic)) return false;
  }
  return true;
}
export function materialPracticePool(
  catalog: Question[],
  scope: MaterialPracticeScope,
): Question[] {
  const seen = new Set<string>();
  return dedupeSharedExamItems(distinctReviewedPcac(
    catalog.filter((q) => {
      const key = questionIdentity(q);
      if (
        seen.has(key) ||
        q.source === "personal" ||
        needsMissingSupportText(q) ||
        !matchesMaterialScope(q, scope)
      )
        return false;
      const parsed = parseQuestion(q.text);
      if (
        parsed.options.length
          ? !parsed.options.some((o) => o.letter === q.answer)
          : questionAnswers(q).join("") !== "CE" || !["C", "E"].includes(q.answer)
      )
        return false;
      seen.add(key);
      return true;
    }),
  ));
}
/** Same immutable scope is consumed by the inline session and the full trainer. */
export function materialPracticeSearch(scope: MaterialPracticeScope) {
  return {
    ...(scope.law ? { law: scope.law } : {}),
    ...(scope.subject ? { studySubject: scope.subject } : {}),
    ...(scope.topic ? { materialTopic: scope.topic } : {}),
    ...(scope.article ? { studyArticle: scope.article } : {}),
    ...(scope.contest ? { contest: scope.contest } : {}),
    limit: String(MATERIAL_PRACTICE_BATTERY_SIZE),
  };
}

/** Local, unscored exercises of the opened material; never inserted into the public catalog. */
export function authoredMaterialPractice(
  quiz: { q: string; a: boolean; why: string; difficulty?: "fácil" | "média" | "difícil"; tip?: string; resolution_steps?: string[]; wrong_feedback?: string }[],
  scope: MaterialPracticeScope,
  key: string,
  label: string,
  review?: unknown,
): Question[] {
  // Calculation-only accounting lessons use individually reviewed authorial
  // exercises; law, CPC and other accounting standards retain their stricter gate.
  const auditedCalculation = !scope.law && !scope.article &&
    canonicalSubject(scope.subject ?? "") === canonicalSubject("Contabilidade Geral") &&
    matchesManualReview(quiz, review, key);
  const normative = !auditedCalculation && !!(scope.law || scope.article || /direito|legisla|contabilidade|reda[çc][ãa]o oficial/i.test(`${scope.subject ?? ""} ${label}`));
  const approved = matchesPracticeReview(quiz, review, key) ? review : null;
  const didacticApproved = canonicalSubject(scope.subject ?? "") === canonicalSubject("Contabilidade Geral e Análise Financeira") && matchesDidacticReview(quiz, review, key) ? review : null;
  const manualApproved = !normative && matchesManualReview(quiz, review, key) ? review : null;
  // A current PC-AC didactic review must match the exact question, answer and explanation.
  // Other courses retain their established behavior.
  if ((key.startsWith("pcac-2026-") || /^informatica-/.test(key)) && !normative && !manualApproved && !approved) return [];
  if (normative && !approved && !didacticApproved) return [];
  if (approved) {
    if (scope.subject && canonicalSubject(approved.subject) !== canonicalSubject(scope.subject)) return [];
    if (scope.law && approved.law !== scope.law) return [];
    if (scope.topic && normalize(materialTopic(approved.subject, canonicalTopic(approved.topic_label) ?? approved.topic_label)) !== normalize(scope.topic)) return [];
  }
  if (manualApproved) {
    if (scope.subject && canonicalSubject(manualApproved.subject) !== canonicalSubject(scope.subject)) return [];
    // Manual approvals are already bound to the exact editorial topic label.
    // Do not reclassify that reviewed label through the heuristic topic classifier.
    if (scope.topic && normalize(canonicalTopic(manualApproved.topic_label) ?? manualApproved.topic_label) !== normalize(canonicalTopic(scope.topic) ?? scope.topic)) return [];
  }
  if (didacticApproved) {
    if (scope.subject && canonicalSubject(didacticApproved.subject) !== canonicalSubject(scope.subject)) return [];
    if (scope.topic && normalize(materialTopic(didacticApproved.subject, canonicalTopic(didacticApproved.topic_label) ?? didacticApproved.topic_label)) !== normalize(scope.topic)) return [];
  }
  const seen = new Set<string>();
  return quiz.flatMap((item, index) => {
    const evidence = approved?.items[index];
    if (scope.article && (!evidence?.article || !sameArticle(evidence.article, scope.article))) return [];
    const normalized = normalize(item.q);
    if (!item.q.trim() || !item.why.trim() || typeof item.a !== "boolean" || seen.has(normalized))
      return [];
    seen.add(normalized);
    return [
      {
        id: `material:${key}:${index}`,
        source: "curated" as const,
        contest: scope.contest ?? "Fixação por assunto",
        year: "",
        career: "",
        board: "Norte Concursos · exercício autoral",
        subject: scope.subject ?? "",
        subtopic: scope.topic ?? null,
        text: item.q,
        answer: item.a ? ("C" as const) : ("E" as const),
        explanation: item.why,
        studyTip: item.tip,
        resolutionSteps: item.resolution_steps,
        wrongFeedback: item.wrong_feedback,
        legalBasis: evidence ? [{ url: evidence.source_url, ...(evidence.article ? { artigo: evidence.article } : {}) }] : [],
        checkedAt: approved?.checked_at ?? null,
        difficulty: normalizeDifficulty(item.difficulty),
        state: "",
        category: "",
        kind: "true_false" as const,
      },
    ];
  });
}
export function mergeMaterialPractice(catalog: Question[], authored: Question[]): Question[] {
  const seen = new Set<string>();
  return [...catalog, ...authored].filter((q) => {
    const parsed = parseQuestion(q.text);
    const key =
      normalize(parsed.base) +
      "\n" +
      normalize(parsed.stem.replace(/^julgue\s+(?:o\s+)?item\s*:?\s*/i, "")) +
      "\n" +
      parsed.options.map((o) => normalize(o.text)).join("\n") +
      "\n" +
      JSON.stringify([...(q.figures ?? []), ...(parsed.illustrations ?? []).map((i) => i.url)]);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
