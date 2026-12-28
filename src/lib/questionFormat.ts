import { stripQuestionEditorialHeader } from "./questionEditorialHeader";
import type { ExamPaperScope } from "./examPaperScope";
import type { DidacticProvenance } from "./didacticQuestion";
import { extractQuestionIllustrations, type QuestionIllustration } from "@/lib/questionMedia";
import { acreDate } from "@/lib/acreTime";
// Tipos e helpers de formatação de questão compartilhados entre o Treinador
// de Questões (área logada, /dashboard/question-trainer) e o Desafio Diário
// público (visitante sem cadastro, /desafio-diario) — extraídos pra um só
// lugar pra não duplicar a lógica de parsing entre as duas páginas.

export type Answer = "A" | "B" | "C" | "D" | "E";
export type Source = "official" | "curated" | "personal";
// Tabela física de origem. "source" agrupa official_exam_questions e
// board_exam_questions sob "official" pro Treinador; quando uma ação precisa
// saber a tabela exata (corrigir a questão na fonte, por exemplo), use "table".
export type QuestionTable =
  "official_exam_questions" | "curated_question_catalog" | "question_bank" | "board_exam_questions";
export type Difficulty = "fácil" | "média" | "difícil";
export type LegalBasis = { title?: string; lei?: string; artigo?: string; url?: string };
export type Question = {
  id: string;
  source: Source;
  /** Proveniência explícita para exibir "Questão autoral" no painel do aluno. */
  isOriginal?: boolean;
  didacticProvenance?: DidacticProvenance | undefined;
  table?: QuestionTable;
  syllabusTopicId?: string | null;
  contest: string;
  year: string;
  career: string;
  board: string;
  subject: string;
  subtopic: string | null;
  text: string;
  answer: Answer;
  explanation: string;
  /** Didactic support shown after answering a course-authored exercise. */
  studyTip?: string | undefined;
  resolutionSteps?: string[] | undefined;
  wrongFeedback?: string | undefined;
  legalBasis: LegalBasis[];
  checkedAt: string | null;
  difficulty: Difficulty;
  state: string;
  category: string;
  kind?: "true_false" | "multiple_choice";
  preliminaryKey?: boolean;
  itemNumber?: number | undefined;
  /** Public provenance references for the original booklet and answer key. */
  examPaper?: ExamPaperScope | undefined;
  /** Only set by the police booklet metadata view; never bypasses trainer eligibility. */
  examTrainingEligible?: boolean | undefined;
  examSourceUrl?: string | undefined;
  examAnswerKeyUrl?: string | undefined;
  testedTopic?: string | null;
  figures?: string[] | undefined;
  /** Etiquetas do filtro "Atual" (conteúdo novo ou cobrado recentemente), vindas de question_currency. */
  currencyTags?: string[] | undefined;
  currencyNote?: string | undefined;
  /** Catálogo leve: explicação tem bloco "Exemplo:" (sem baixar a explicação inteira). */
  hasExampleExplanation?: boolean | undefined;
};

// review_note começa com esta marca enquanto o gabarito é o preliminar da banca; remover a marca ao conferir o definitivo.
export const PRELIMINARY_KEY_MARK = "Gabarito PRELIMINAR";

export const normalizeDifficulty = (value: unknown): Difficulty => {
  const text = String(value ?? "").toLowerCase();
  if (text.startsWith("fác") || text.startsWith("fac")) return "fácil";
  if (text.startsWith("dif")) return "difícil";
  return "média";
};
export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  fácil: "Fácil",
  média: "Média",
  difícil: "Difícil",
};
export const DIFFICULTY_STYLE: Record<Difficulty, string> = {
  fácil:
    "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300",
  média:
    "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-400/40 dark:bg-amber-400/10 dark:text-amber-300",
  difícil:
    "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-300",
};

export const parseBasis = (value: unknown): LegalBasis[] =>
  Array.isArray(value)
    ? value.filter((item): item is LegalBasis => Boolean(item) && typeof item === "object")
    : [];
// O Planalto marca cada artigo com uma âncora "#artN" (ex.: <a name="art205">
// antes de "Art. 205."), então quando sabemos o artigo dá pra pular a busca
// manual e abrir a página já rolada direto no trecho certo.
export const basisHref = (basis: LegalBasis) => {
  if (!basis.url) return undefined;
  if (!basis.artigo || basis.url.includes("#")) return basis.url;
  // Só gera âncora para um dispositivo inequívoco. Intervalos e listas
  // permanecem na fonte integral; parágrafos não entram no número do artigo.
  const article = /^(?:art(?:igo)?\.?\s*)?(\d{1,4})(?:[º°])?(?:\s*-\s*([a-z]))?(?:\s*,?\s*§\s*(?:\d+[º°]?|[úu]nico))?\s*$/i.exec(basis.artigo.trim());
  if (!article) return basis.url;
  const artigoAnchor = article[1] + (article[2] ? "-" + article[2].toLowerCase() : "");
  return `${basis.url}#art${artigoAnchor}`;
};
// Fontes oficiais aceitas para legislação e jurisprudência (CONTENT_GOVERNANCE.md).
// Tratados e instrumentos internacionais sem decreto de internalização no
// Planalto (ex.: Declaração Universal dos Direitos Humanos, resoluções da
// Assembleia Geral da ONU) são verificados diretamente nas fontes primárias
// dos organismos que os custodiam.
const OFFICIAL_SOURCE =
  /(^|\.)(planalto\.gov\.br|sinj\.df\.gov\.br|legislacao\.pr\.gov\.br|stf\.jus\.br|stj\.jus\.br|tst\.jus\.br|tse\.jus\.br|oas\.org|corteidh\.or\.cr|ohchr\.org|unodc\.org|un\.org)(\/|$)/i;
export const isOfficialUrl = (url?: string) => {
  try {
    if (!url) return false;
    const parsed = new URL(String(url));
    // Compilação da LC 106/2003 conferida no catálogo oficial do MPRJ.
    // Não autoriza páginas genéricas do portal nem outros documentos.
    if (parsed.hostname === "www.mprj.mp.br") {
      return (
        parsed.protocol === "https:" &&
        !parsed.username &&
        !parsed.password &&
        !parsed.port &&
        parsed.pathname ===
          "/documents/20184/4361398/lei_complementar_estadual_106_2003.pdf/3c1e67b6-64db-850b-a005-7189e3f41e80" &&
        /^\d+$/.test(parsed.searchParams.get("t") ?? "") &&
        [...parsed.searchParams].length === 1
      );
    }
    // Recortes de responsabilidade da LC68: compilação oficial e atos posteriores conferidos.
    if (parsed.hostname === "sapl.al.ro.leg.br") {
      return (
        parsed.protocol === "https:" &&
        !parsed.username &&
        !parsed.password &&
        !parsed.port &&
        !parsed.search &&
        parsed.pathname ===
          "/media/sapl/public/anexonormajuridica/1992/20/lei_complementar_no_68_-_alterada_ate_lc_no_1.001_-_05.11.2018..docx"
      );
    }
    // Normas contábeis primárias conferidas no CFC, incluindo a transição NBC31.
    if (parsed.hostname === "www1.cfc.org.br") {
      return (
        parsed.protocol === "https:" &&
        !parsed.username &&
        !parsed.password &&
        !parsed.port &&
        !parsed.search &&
        [
          "/sisweb/SRE/docs/NBCTG27(R4)_rev18.pdf",
          "/sisweb/SRE/docs/NBCTG23(R2)_rev13.pdf",
        ].includes(parsed.pathname)
      );
    }
    // Recortes da LC407 confrontados com os atos modificadores até 17/10/2026.
    if (parsed.hostname === "www.al.mt.gov.br") {
      return (
        parsed.protocol === "https:" &&
        !parsed.username &&
        !parsed.password &&
        !parsed.port &&
        parsed.pathname ===
          "/norma-juridica/urn:lex:br;mato.grosso:estadual:lei.complementar:2010-06-30;407/compilado" &&
        parsed.searchParams.get("exibirAnotacao") === "1" &&
        parsed.searchParams.get("marcoHistorico") === "2026-10-17" &&
        [...parsed.searchParams].length === 2
      );
    }
    // Somente os recortes da LC 37/2004 conferidos na compilação da ALEPI.
    if (parsed.hostname === "sapl.al.pi.leg.br") {
      return (
        parsed.protocol === "https:" &&
        parsed.pathname === "/ta/59/text" &&
        !parsed.search &&
        !parsed.username &&
        !parsed.password &&
        !parsed.port
      );
    }
    // Recorte da RDC 222/2018 conferido na Biblioteca Virtual do Ministério
    // da Saúde. Não libera páginas genéricas nem outras normas desse domínio.
    if (parsed.hostname === "bvsms.saude.gov.br") {
      return (
        parsed.protocol === "https:" &&
        !parsed.username &&
        !parsed.password &&
        !parsed.port &&
        parsed.pathname === "/bvs/saudelegis/anvisa/2018/rdc0222_28_03_2018.pdf" &&
        !parsed.search
      );
    }
    // Fontes primárias do Estado do Acre: aceitar apenas páginas específicas
    // da legislação consolidada e do edital PC-AC 2026 efetivamente conferidos.
    const acreOfficialPaths: Record<string, string[]> = {
      "legis.ac.gov.br": [
        "/detalhar/674",
        "/detalhar/674-1",
        "/detalhar/6874",
        "/detalhar/417-0",
        "/detalhar/6864-1",
        "/detalhar/110",
        "/detalhar/6527",
        "/detalhar/3990",
        "/detalhar/2499",
        "/detalhar/2741",
        "/detalhar/5749-0",
        "/detalhar/5137-0",
        "/detalhar/5795-0",
        "/detalhar_constituicao",
        "/detalhar_emendas/64",
      ],
      "app.al.ac.leg.br": [
        "/legisla-e/legislacao/visualizar/9836",
        "/legisla-e/legislacao/visualizar/9611",
        "/legisla-e/legislacao/visualizar/5556",
        "/legisla-e/legislacao/visualizar/5556/pdf-texto",
      ],
      "sead.ac.gov.br": [
        "/wp-content/uploads/2026/11/Edital-no-001-PCAC-Edital-de-abertura-05-11-2026.pdf",
      ],
    };
    if (parsed.hostname === "legis.senado.leg.br") {
      return (
        parsed.protocol === "https:" &&
        !parsed.username &&
        !parsed.password &&
        !parsed.port &&
        !parsed.search &&
        !parsed.hash &&
        [
          "/norma/41759201",
          "/norma/528776/publicacao/34620736",
          "/norma/42878591/publicacao/42881818",
        ].includes(parsed.pathname)
      );
    }
    if (parsed.hostname === "www2.camara.leg.br") {
      return (
        parsed.protocol === "https:" &&
        !parsed.username &&
        !parsed.password &&
        !parsed.port &&
        !parsed.search &&
        !parsed.hash &&
        [
          "/legin/fed/lei/2023/lei-14735-23-novembro-2023-794983-normaatualizada-pl.html",
          "/legin/fed/lei/2026/lei-15410-20-maio-2026-799133-publicacaooriginal-179393-pl.html",
          "/legin/fed/lei/2026/lei-15358-24-marco-2026-798846-norma-pl.html",
        ].includes(parsed.pathname)
      );
    }
    const approvedAcrePaths = acreOfficialPaths[parsed.hostname];
    if (approvedAcrePaths) {
      return (
        parsed.protocol === "https:" &&
        !parsed.username &&
        !parsed.password &&
        !parsed.port &&
        !parsed.search &&
        !parsed.hash &&
        approvedAcrePaths.includes(parsed.pathname)
      );
    }
    if (parsed.hostname === "www.al.ro.leg.br") {
      return (
        parsed.protocol === "https:" &&
        !parsed.username &&
        !parsed.password &&
        !parsed.port &&
        parsed.pathname === "/downloads/constituicao-do-estado-de-rondonia" &&
        !parsed.search
      );
    }
    // Lei estadual 6.677/1994, art. 16: texto publicado pela SETRE-BA.
    // Não autoriza outras páginas do portal estadual.
    if (parsed.hostname === "www.ba.gov.br") {
      return (
        parsed.protocol === "https:" &&
        !parsed.username && !parsed.password && !parsed.port &&
        !parsed.search && !parsed.hash &&
        [
          "/trabalho/103/procedimentos-adminsitrativos-lei-667794",
          "/conselhodeeducacao/sites/site-cee/files/migracao_2024/arquivos/arquivos/File/Lei13182.pdf",
          "/administracao/noticias/2026-03/8742/estado-cria-instrumento-para-desburocratizar-processos-correicionais",
          "/policiacivil/sites/site-pcba/files/2025-01/LEI%20N%C2%BA%2011.370%20DE%2004%20DE%20FEVEREIRO%20DE%202009.pdf",
          "/policiacivil/sites/site-pcba/files/2025-01/LEI%20N%C2%BA%2014.394%20DE%2015%20DE%20DEZEMBRO%20DE%202021.pdf",
        ].includes(parsed.pathname)
      );
    }
    // Documentos específicos conferidos na auditoria dos cadernos PC (lotes 08 e 09).
    // Não autoriza o domínio inteiro nem URLs com parâmetros, credenciais ou fragmentos.
    const pcBaReviewedPaths: Record<string, string[]> = {
      "www.legislabahia.ba.gov.br": ["/documentos/lei-no-14634-de-28-de-novembro-de-2023"],
      "consulta.tce.sc.gov.br": ["/relatoriosdecisao/relatoriotecnico/2893035.HTM"],
      "cdn.tesouro.gov.br": ["/sistemas-internos/apex/producao/sistemas/thot/arquivos/publicacoes/51045_2434252/MCASP%20-%2011%C2%AA%20Edi%C3%A7%C3%A3o.pdf"],
      "compras.es.gov.br": ["/Media/Documentos/NLLC/Legisla%C3%A7%C3%A3o/Decreto%20Estadual%205545-R-2023%20-%20NLLC%20-%20Gest%C3%A3o%20de%20Contratos.pdf"],
      "portalsei.mpba.mp.br": [
        "/wp-content/uploads/2019/06/lei-estadual-20-209-2011-dispoe-sobre-processo-administrativo.pdf"
      ],
      "www.gov.br": [
        "/gestao/pt-br/assuntos/estruturas-organizacionais/arquivos/manual-de-estruturas-organizacionais_2edicao.pdf",
        "/coaf/pt-br/assuntos/noticias/ultimas-noticias/dia-nacional-de-prevencao-a-lavagem-de-dinheiro-1"
      ]
    };
    const pcBaPaths = pcBaReviewedPaths[parsed.hostname];
    if (pcBaPaths) {
      return parsed.protocol === "https:" && !parsed.username && !parsed.password &&
        !parsed.port && !parsed.search && !parsed.hash && pcBaPaths.includes(parsed.pathname);
    }
    // Normas estaduais conferidas na ALEPE: reconhecer a página da norma,
    // sem liberar buscas, páginas pessoais ou qualquer domínio .gov.br.
    if (parsed.hostname === "legis.alepe.pe.gov.br") {
      return (
        parsed.protocol === "https:" &&
        !parsed.username &&
        !parsed.password &&
        !parsed.port &&
        parsed.pathname === "/texto.aspx" &&
        /^\d+$/.test(parsed.searchParams.get("id") ?? "") &&
        ["TEXTOATUALIZADO", "TEXTOORIGINAL"].includes(parsed.searchParams.get("tipo") ?? "")
      );
    }
    return OFFICIAL_SOURCE.test(parsed.hostname + "/");
  } catch {
    return false;
  }
};
// Questão com base legal só entra no treino se a vigência foi conferida na fonte oficial
// (data registrada + link oficial). Assim nenhuma resposta desatualizada é exibida.
export const isLegalSubject = (subject: string) => /direito|legisla/i.test(subject);
export const isLegallyVerified = (basis: LegalBasis[], checkedAt: unknown, required = false) => {
  if (!basis.length) return !required;
  const date = typeof checkedAt === "string" ? Date.parse(checkedAt) : NaN;
  return (
    Number.isFinite(date) &&
    date <= Date.now() &&
    basis.every((item) => isOfficialUrl(item.url) && /^https?:\/\//i.test(item.url ?? ""))
  );
};
export const isEligibleQuestion = (row: Record<string, unknown>) =>
  row["content_status"] === "active" &&
  row["official_answer"] !== "X" &&
  !row["context_review_required"] &&
  !(row["legal_review_required"] && !row["legal_audit_completed"]) &&
  isLegallyVerified(
    parseBasis(row["legal_basis"]),
    row["law_version_checked_at"],
    isLegalSubject(String(row["subject"] ?? "")),
  );
// Explicações podem trazer um trecho "Exemplo: …" — mostramos separado, em destaque.
export function splitExplanation(text: string) {
  const match = text.match(/\n?\s*Exemplo(?: pr[aá]tico)?:\s*([\s\S]*)$/i);
  if (!match || match.index === undefined) return { main: text.trim(), example: "" };
  return { main: text.slice(0, match.index).trim(), example: (match[1] ?? "").trim() };
}
export const formatDate = (value: string | null) =>
  value ? acreDate(value).toLocaleDateString("pt-BR", { timeZone: "America/Rio_Branco" }) : "";
// Alguns itens ainda em fase de importação têm review_note preenchido só com
// metadado de auditoria ("Importado do caderno oficial...", "aguardando
// revisão de conteúdo...") em vez de uma explicação de verdade escrita pra
// quem está estudando. Não é uma explicação — não deve aparecer como se fosse.
const PLACEHOLDER_NOTE =
  /aguardando revis[ãa]o de conte[úu]do|transcri[çc][ãa]o verbatim|importad[ao]s? do caderno|integra[çc][ãa]o acervo oficial|valida[çc][ãa]o estrutural interna/i;
export const isPlaceholderExplanation = (text: string) => PLACEHOLDER_NOTE.test(text);
// "Revisada" = já tem explicação didática com exemplo do dia a dia (bloco "Exemplo:")
// E, se depender de lei/súmula, essa fonte já foi conferida vigente no Planalto (checkedAt
// preenchido) — a mesma checagem que o treinador já faz pra decidir o que entra no treino.
export const hasReviewedExplanation = (question: Question) =>
  (question.hasExampleExplanation ?? /Exemplo(?: pr[aá]tico)?:/i.test(question.explanation)) &&
  isLegallyVerified(question.legalBasis, question.checkedAt, isLegalSubject(question.subject));
export const questionAnswers = (question: Question): Answer[] => {
  const options = parseQuestion(question.text).options;
  if (options.length) return options.map((option) => option.letter);
  if (
    question.kind === "true_false" ||
    (question.kind !== "multiple_choice" &&
      (question.source === "curated" ||
        /julgue|certo ou errado|CEBRASPE|CESPE/i.test(question.text + " " + question.board)))
  )
    return ["C", "E"];
  return boardAnswers(question.board);
};
export const questionAnswerLabel = (answer: Answer, question: Question) =>
  questionAnswers(question).join("") === "CE"
    ? answer === "C"
      ? "Certo"
      : "Errado"
    : `Alternativa ${answer}`;
export const boardAnswers = (board: string): Answer[] =>
  /CEBRASPE|CESPE/i.test(board)
    ? ["C", "E"]
    : /IBFC/i.test(board)
      ? ["A", "B", "C", "D"]
      : ["A", "B", "C", "D", "E"];
export const answerLabel = (answer: Answer, board: string) =>
  /CEBRASPE|CESPE/i.test(board) ? (answer === "C" ? "Certo" : "Errado") : `Alternativa ${answer}`;
export const examKey = (question: Question) =>
  [question.contest, question.career, question.board, question.year].join("::");
// Algumas questões (ex.: "substitua o termo sublinhado", "a expressão em negrito", "a palavra em
// itálico") só fazem sentido com a marcação visual preservada no texto. Quando a transcrição da
// prova perdeu essa marcação, a questão referencia algo que não existe mais no texto — sinalizamos
// em vez de adivinhar qual trecho era. Não cobre toda questão incompleta (ex.: texto de apoio
// truncado sem nenhuma pista textual), só este padrão específico e verificável.
const MARKUP_REFERENCE =
  /\b(termo|trecho|palavra|express[aã]o|vocábulo)\s+(sublinhado|grifado|destacado|em\s+negrito|em\s+it[aá]lico)/i;
const HAS_MARKUP_TAG = /<u>|<b>|<strong>|<i>|<em>|\*\*[^*]+\*\*/i;
export const isLikelyIncompleteQuestion = (text: string) =>
  MARKUP_REFERENCE.test(text) && !HAS_MARKUP_TAG.test(text);

export function shuffled<T>(items: T[]) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex]!, result[index]!];
  }
  return result;
}

export type ParsedQuestion = {
  illustrations?: QuestionIllustration[];
  baseLabel: string;
  base: string;
  stem: string;
  options: { letter: Answer; text: string }[];
};

// question_text guarda tudo num campo só: "Texto-base:\n…\n\n<enunciado>\n(A) …\n(B) …" (ou
// "Comando:\n…\n\nItem: …" nos itens Certo/Errado). Separamos texto de apoio, enunciado e alternativas.
export function parseQuestion(raw: string): ParsedQuestion {
  const { text, illustrations } = extractQuestionIllustrations(stripQuestionEditorialHeader(raw));
  const parsed = parseQuestionContent(text);
  return illustrations.length ? { ...parsed, illustrations } : parsed;
}

function parseQuestionContent(raw: string): ParsedQuestion {
  let text = raw.replace(/\r/g, "").trim();
  let base = "";
  let baseLabel = "Texto de apoio";
  // "Texto-base [Texto 1]:" (rótulo opcional). Quando o texto tem parágrafos separados por linha em branco,
  // o fim do texto vem marcado com "[[/texto-base]]" numa linha própria, para não confundir o 1º parágrafo com o enunciado.
  const marked = text.match(
    /^(Texto-base)(?: \[([^\]]+)\])?:\n([\s\S]*)\n\n\[\[\/texto-base\]\]\n/,
  );
  const head =
    marked ?? text.match(/^(Texto-base|Comando)(?: \[([^\]]+)\])?:\n([\s\S]*?)\n\n(?=\S)/);
  if (head) {
    baseLabel = head[1] === "Comando" ? "Comando da questão" : head[2] ? head[2] : "Texto de apoio";
    base = (head[3] ?? "").trim();
    text = text.slice(head[0].length).trim();
  }
  text = text.replace(/^Item:\s*/, "");

  // Itens de Certo/Errado antigos podem trazer "(C) Certo" e "(E) Errado"
  // no mesmo campo do enunciado. O treinador já renderiza essas respostas
  // como controles próprios; remova somente esse sufixo terminal para não
  // duplicar as alternativas dentro do texto apresentado ao aluno.
  text = text
    .replace(/\s+\(C\)\s*Certo\s+\(E\)\s*Errado\s*$/i, "")
    .trim();

  const lines = text.split("\n");
  const firstOption = lines.findIndex((line) => /^\s*\(A\)\s?/.test(line));
  if (firstOption >= 0 && !/\([B-E]\)/.test(lines[firstOption] ?? "")) {
    const options: { letter: Answer; text: string }[] = [];
    for (const line of lines.slice(firstOption)) {
      const match = line.match(/^\s*\(([A-E])\)\s?(.*)$/);
      const last = options[options.length - 1];
      if (match)
        options.push({ letter: (match[1] ?? "A") as Answer, text: (match[2] ?? "").trim() });
      else if (last) last.text += ` ${line.trim()}`;
    }
    return { baseLabel, base, stem: lines.slice(0, firstOption).join("\n").trim(), options };
  }

  // Formato antigo: alternativas na mesma linha ("… A) texto; B) texto; C) …").
  const matches = [...text.matchAll(/(?:^|[\s:;.])(\(?([A-E])\))\s+/g)];
  const marks: number[] = [];
  const ends: number[] = [];
  for (const match of matches) {
    if (match[2] !== "ABCDE"[marks.length]) continue;
    marks.push(match.index + match[0].indexOf(match[1]!));
    ends.push(match.index + match[0].length);
  }
  if (marks.length >= 4) {
    const options = marks.map((start, i) => ({
      letter: "ABCDE".charAt(i) as Answer,
      text: text
        .slice(ends[i], marks[i + 1] ?? text.length)
        .replace(/[;\s]+$/, "")
        .trim(),
    }));
    return { baseLabel, base, stem: text.slice(0, marks[0] ?? 0).trim(), options };
  }

  // Importação de PDF sem parênteses: "… assinale a opção que … A texto B texto C texto D texto".
  // Só vale depois de um comando de escolha e com as letras em sequência, cada uma isolada.
  const command = text.search(/\b(?:assinale|marque|indique|escolha)\b[^.?!]*(?:op[çc][ãa]o|alternativa)[^.?!]*[.?:]/i);
  if (command >= 0) {
    const afterCmd = text.slice(command).search(/[.?:]\s/);
    const from = afterCmd >= 0 ? command + afterCmd + 1 : -1;
    if (from > 0) {
      const bareMarks: number[] = [];
      const re = /(?:^|\s)([A-E])\s+(?=\S)/g;
      re.lastIndex = from;
      let m: RegExpExecArray | null;
      while ((m = re.exec(text))) {
        if (m[1] !== "ABCDE"[bareMarks.length]) continue;
        bareMarks.push(m.index + m[0].indexOf(m[1] ?? ""));
      }
      if (bareMarks.length >= 4) {
        const options = bareMarks.map((start, i) => ({
          letter: "ABCDE".charAt(i) as Answer,
          text: text.slice(start + 1, bareMarks[i + 1] ?? text.length).trim(),
        }));
        if (options.every((o) => o.text.length >= 3 && o.text.length <= 400)) {
          return { baseLabel, base, stem: text.slice(0, bareMarks[0]).trim(), options };
        }
      }
    }
  }
  return { baseLabel, base, stem: text, options: [] };
}
