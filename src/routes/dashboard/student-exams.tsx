import { PageHero, HeroStat } from "@/components/dashboard/PageHero";
import { canonicalSubject } from "@/lib/subjects";
import React from "react";
import { createFileRoute, Link, type ErrorComponentProps } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpenCheck,
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleSlash2,
  ExternalLink,
  FileStack,
  Image as ImageIcon,
  Lightbulb,
  RefreshCw,
  Target,
  TrendingDown,
  TrendingUp,
  XCircle,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExamBookletViewer } from "@/components/dashboard/ExamBookletViewer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AddExamDialog } from "@/components/dashboard/AddExamDialog";
import {
  ContestPlanCard,
  type PlanEdition,
  type WeakItem,
} from "@/components/dashboard/ContestPlanCard";
import { ExamPhotoUploader } from "@/components/dashboard/ExamPhotoUploader";
import { useAuthStatus } from "@/hooks/useDashboard";
import { canRegisterExams } from "@/lib/subscriptions.config";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard/student-exams")({
  validateSearch: (search: Record<string, unknown>) => ({
    career: typeof search["career"] === "string" ? search["career"] : undefined,
  }),
  component: StudentExamIntelligence,
  errorComponent: ExamRouteError,
});

type Verdict = "correta" | "errada" | "anulada" | "branco" | "pendente_conferencia";

interface ExamAnalysis {
  items?: Record<string, Verdict>;
  resultado_oficial?: { nota_total?: number; classificacao_ampla_objetiva?: number };
  // Detalhamento por questão feito a partir de planilha pessoal, que pode divergir do resultado oficial.
  itens_aproximado?: boolean;
  itens_metodo?: string;
}

interface ExamRow {
  id: string;
  contest_name: string | null;
  contest_year: string | number | null;
  exam_board: string | null;
  correct_count: number | null;
  wrong_count: number | null;
  blank_count: number | null;
  score_net: number | null;
  score_raw: number | null;
  file_name: string;
  storage_path: string;
  extracted_data: ExamAnalysis | null;
}

interface QuestionReference {
  key: string;
  contest: string;
  year: string;
  item: number;
  subject: string;
  subtopic: string | null;
  text: string;
  answer: string | null;
  explanation: string;
  legalBasis: Array<{ title?: string; norma?: string; artigo?: string; url?: string }>;
}

// O Planalto marca cada artigo com uma âncora "#artN" (ex.: <a name="art205">
// antes de "Art. 205."), então quando sabemos o artigo dá pra pular a busca
// manual e abrir a página já rolada direto no trecho certo.
const basisHref = (basis: { artigo?: string; url?: string }) => {
  if (!basis.url) return undefined;
  if (!basis.artigo || basis.url.includes("#")) return basis.url;
  const artigoAnchor = basis.artigo.replace(/[^0-9A-Za-z-]/g, "");
  return artigoAnchor ? `${basis.url}#art${artigoAnchor}` : basis.url;
};

interface ExamGroup {
  key: string;
  contest: string;
  canonicalContest: string;
  year: string;
  board: string;
  correct: number;
  wrong: number;
  blank: number;
  score: number;
  analysis: ExamAnalysis | null;
  pages: ExamRow[];
}

interface SubjectMetric {
  subject: string;
  correct: number;
  wrong: number;
  blank: number;
  total: number;
  accuracy: number;
  // Questões desta disciplina cadastradas para a prova (mesmo as que o aluno não respondeu).
  catalog?: number;
}

const canonicalContest = (name: string) =>
  name.toLocaleLowerCase("pt-BR").includes("agente de polícia federal") ? "Polícia Federal" : name;

const percent = (part: number, total: number) => (total ? Math.round((part / total) * 100) : 0);

const questionKey = (contest: string, year: string, item: number) =>
  `${canonicalContest(contest)}__${year}__${item}`;

const UNCLASSIFIED = "Sem disciplina cadastrada";
const ALL_CONTESTS = "__todos__";
/** Respostas mínimas numa disciplina para ela entrar no diagnóstico (menos que isso é só indício). */
const MIN_ANSWERED = 10;

interface SubjectReport {
  metrics: SubjectMetric[];
  counted: number;
  mapped: number;
}

// Análise por disciplina de um conjunto de provas (uma só, ou todas). Conta todos os itens
// respondidos (anuladas e pendentes ficam de fora); a disciplina vem da questão cadastrada e,
// quando ela não existe, o item cai em "Sem disciplina cadastrada" em vez de sumir da conta.
function computeSubjectReport(
  groups: ExamGroup[],
  references: Map<string, QuestionReference>,
  syllabus: Map<string, string[]> = new Map(),
): SubjectReport {
  const map = new Map<string, SubjectMetric>();
  const metricFor = (subject: string) => {
    const existing = map.get(subject);
    if (existing) return existing;
    const created: SubjectMetric = {
      subject,
      correct: 0,
      wrong: 0,
      blank: 0,
      total: 0,
      accuracy: 0,
    };
    map.set(subject, created);
    return created;
  };
  // Disciplinas e nº de questões cadastradas de cada prova (concurso + ano).
  const catalogByExam = new Map<string, Map<string, number>>();
  for (const reference of references.values()) {
    const examKey = `${canonicalContest(reference.contest)}__${reference.year}`;
    const subjects = catalogByExam.get(examKey) ?? new Map<string, number>();
    subjects.set(reference.subject, (subjects.get(reference.subject) ?? 0) + 1);
    catalogByExam.set(examKey, subjects);
  }
  let counted = 0;
  let mapped = 0;
  for (const group of groups) {
    for (const [itemText, verdict] of Object.entries(group.analysis?.items || {})) {
      if (verdict === "anulada" || verdict === "pendente_conferencia") continue;
      const reference = references.get(
        questionKey(group.canonicalContest, group.year, Number(itemText)),
      );
      const metric = metricFor(reference?.subject ?? UNCLASSIFIED);
      if (verdict === "correta") metric.correct += 1;
      if (verdict === "errada") metric.wrong += 1;
      if (verdict === "branco") metric.blank += 1;
      metric.total += 1;
      metric.accuracy = percent(metric.correct, metric.correct + metric.wrong);
      counted += 1;
      if (reference) mapped += 1;
    }
    // Toda disciplina cobrada na prova aparece, mesmo sem item respondido: as que têm questão
    // cadastrada e as listadas no edital do concurso.
    const examKey = `${group.canonicalContest}__${group.year}`;
    for (const [subject, count] of catalogByExam.get(examKey) ?? [])
      metricFor(subject).catalog = (metricFor(subject).catalog ?? 0) + count;
    for (const subject of syllabus.get(examKey) ?? []) metricFor(subject);
  }
  const metrics = Array.from(map.values()).sort(
    (a, b) =>
      Number(a.subject === UNCLASSIFIED) - Number(b.subject === UNCLASSIFIED) ||
      Number(a.total === 0) - Number(b.total === 0) ||
      a.accuracy - b.accuracy ||
      b.total - a.total ||
      a.subject.localeCompare(b.subject, "pt-BR"),
  );
  return { metrics, counted, mapped };
}

function StudentExamIntelligence() {
  const { career } = Route.useSearch();
  const navigate = Route.useNavigate();
  // O parâmetro inicial (vindo de um link) é lido uma vez e removido da
  // barra de endereço; não deve continuar visível enquanto o aluno navega.
  React.useEffect(() => {
    if (career) void navigate({ search: { career: undefined }, replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só na montagem
  }, []);
  const { user } = useAuthStatus();
  const canAdd =
    !!user && user.id !== "demo-user" && canRegisterExams(user.subscription_tier, user.role);
  const [rows, setRows] = React.useState<ExamRow[]>([]);
  const [questions, setQuestions] = React.useState<Map<string, QuestionReference>>(new Map());
  const [syllabus, setSyllabus] = React.useState<Map<string, string[]>>(new Map());
  const [cutoffs, setCutoffs] = React.useState<Map<string, number>>(new Map());
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [selectedExam, setSelectedExam] = React.useState<string>(ALL_CONTESTS);
  const [openExam, setOpenExam] = React.useState<string | null>(null);
  const [pageUrls, setPageUrls] = React.useState<Record<string, string>>({});
  const [reloadKey, setReloadKey] = React.useState(0);

  React.useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data: sessionData } = await supabase.auth.getSession();
        const session = sessionData.session;
        if (!session) throw new Error("Sua sessão expirou. Entre novamente para ver as provas.");

        const examResult = await supabase
          .from("student_exam_documents")
          .select(
            "id,contest_name,contest_year,exam_board,correct_count,wrong_count,blank_count,score_net,score_raw,file_name,storage_path,extracted_data",
          )
          .eq("user_id", session.user.id)
          .order("contest_year", { ascending: true });
        if (examResult.error) throw examResult.error;

        // O banco tem milhares de questões ativas e o PostgREST devolve no máximo 1000 por
        // consulta; sem filtro, as questões de alguns concursos ficavam de fora. Busca só as
        // dos concursos do aluno, em páginas.
        const contestNames = Array.from(
          new Set(
            (examResult.data || []).flatMap((row) => {
              const name = String(row.contest_name || "Concurso");
              return [name, canonicalContest(name)];
            }),
          ),
        );
        const PAGE = 1000;
        const officialRows: Array<Record<string, unknown>> = [];
        for (let from = 0; contestNames.length; from += PAGE) {
          const { data: chunk, error: chunkError } = await supabase
            .from("official_exam_questions")
            .select(
              "contest_name,career_name,exam_year,item_number,subject,question_text,official_answer,review_note,legal_basis,content_status",
            )
            .eq("content_status", "active")
            .in("contest_name", contestNames)
            .order("contest_name")
            .order("exam_year")
            .order("item_number")
            .range(from, from + PAGE - 1);
          if (chunkError) throw chunkError;
          officialRows.push(...((chunk || []) as Array<Record<string, unknown>>));
          if ((chunk || []).length < PAGE) break;
        }
        // Um mesmo concurso/ano pode ter vários cargos com os mesmos números de item (PF 2021 e 2025:
        // Agente, Escrivão, Delegado, Papiloscopista). Fica só a questão do cargo da prova do aluno;
        // se houver vários cargos e nenhum for o dele, não adivinha a disciplina.
        const studentContestNames = Array.from(
          new Set((examResult.data || []).map((row) => String(row.contest_name || "Concurso"))),
        );
        const norm = (text: string) =>
          text
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLocaleLowerCase("pt-BR")
            .replace(/\s+/g, " ")
            .trim();
        const careerMatches = (career: string) =>
          studentContestNames.some((name) => {
            const a = norm(name);
            const b = norm(career);
            return a === b || a.includes(b) || b.includes(a);
          });
        const rowsByItem = new Map<string, Array<Record<string, unknown>>>();
        for (const raw of officialRows) {
          const key = questionKey(
            String(raw["contest_name"] || "Concurso"),
            String(raw["exam_year"] || ""),
            Number(raw["item_number"] || 0),
          );
          rowsByItem.set(key, [...(rowsByItem.get(key) ?? []), raw]);
        }
        const resolvedOfficial: Array<Record<string, unknown>> = [];
        for (const rows of rowsByItem.values()) {
          const careers = new Set(rows.map((row) => String(row["career_name"] ?? "")));
          if (careers.size <= 1) resolvedOfficial.push(...rows);
          else
            resolvedOfficial.push(
              ...rows.filter((row) => careerMatches(String(row["career_name"] ?? ""))),
            );
        }
        const officialResult = { data: resolvedOfficial };

        // Notas de corte cadastradas por concurso/ano (complementar: sem elas não há plano de nota).
        const cutoffMap = new Map<string, number>();
        try {
          const refs = await supabase
            .from("contest_reference_info")
            .select("contest_name,contest_year,cutoff_score")
            .in("contest_name", studentContestNames);
          for (const ref of refs.data ?? [])
            if (ref.cutoff_score !== null)
              cutoffMap.set(`${ref.contest_name}__${ref.contest_year}`, Number(ref.cutoff_score));
        } catch (cutoffError) {
          console.warn("Não foi possível carregar as notas de corte", cutoffError);
        }
        const personalResult = await supabase
          .from("question_bank")
          .select(
            "contest_name,contest_year,item_number,subject,subtopic,question_text,official_answer,explanation,legal_basis,content_status",
          )
          .eq("user_id", session.user.id);

        const referenceMap = new Map<string, QuestionReference>();
        for (const raw of (officialResult.data || []) as Array<Record<string, unknown>>) {
          const contest = String(raw["contest_name"] || "Concurso");
          const year = String(raw["exam_year"] || "");
          const item = Number(raw["item_number"] || 0);
          referenceMap.set(questionKey(contest, year, item), {
            key: questionKey(contest, year, item),
            contest,
            year,
            item,
            subject: canonicalSubject(String(raw["subject"] || "Disciplina não classificada")),
            subtopic: null,
            text: String(raw["question_text"] || "Enunciado indisponível"),
            answer: raw["official_answer"] ? String(raw["official_answer"]) : null,
            explanation: String(
              raw["review_note"] ||
                "Gabarito confirmado na fonte oficial. A explicação pedagógica detalhada ainda está em revisão editorial.",
            ),
            legalBasis: Array.isArray(raw["legal_basis"]) ? raw["legal_basis"] : [],
          });
        }
        for (const raw of (personalResult.data || []) as Array<Record<string, unknown>>) {
          const status = String(raw["content_status"] || "active");
          if (["obsolete", "revoked", "archived"].includes(status)) continue;
          const contest = String(raw["contest_name"] || "Concurso");
          const year = String(raw["contest_year"] || "");
          const item = Number(raw["item_number"] || 0);
          referenceMap.set(questionKey(contest, year, item), {
            key: questionKey(contest, year, item),
            contest,
            year,
            item,
            subject: canonicalSubject(String(raw["subject"] || "Disciplina não classificada")),
            subtopic: raw["subtopic"] ? String(raw["subtopic"]) : null,
            text: String(raw["question_text"] || "Enunciado indisponível"),
            answer: raw["official_answer"] ? String(raw["official_answer"]) : null,
            explanation: String(raw["explanation"] || "Explicação em revisão editorial."),
            legalBasis: Array.isArray(raw["legal_basis"]) ? raw["legal_basis"] : [],
          });
        }

        // Disciplinas cobradas em cada concurso segundo o edital cadastrado. É complementar: se não
        // houver edital, a tela segue só com as questões.
        const syllabusMap = new Map<string, string[]>();
        try {
          const editions = await supabase
            .from("syllabus_editions")
            .select("id,contest_name,contest_year")
            .in("contest_name", contestNames);
          const editionRows = editions.error ? [] : (editions.data ?? []);
          if (editionRows.length) {
            const keyByEdition = new Map(
              editionRows.map((edition) => [
                edition.id,
                `${canonicalContest(edition.contest_name)}__${edition.contest_year}`,
              ]),
            );
            const editionIds = editionRows.map((edition) => edition.id);
            for (let from = 0; ; from += PAGE) {
              const { data: chunk, error: topicError } = await supabase
                .from("syllabus_topics")
                .select("edition_id,discipline")
                .in("edition_id", editionIds)
                .order("edition_id")
                .order("discipline")
                .range(from, from + PAGE - 1);
              if (topicError) break;
              for (const topic of chunk ?? []) {
                const key = keyByEdition.get(topic.edition_id);
                if (!key) continue;
                const discipline = canonicalSubject(topic.discipline);
                const list = syllabusMap.get(key) ?? [];
                if (discipline && !list.includes(discipline)) list.push(discipline);
                syllabusMap.set(key, list);
              }
              if ((chunk ?? []).length < PAGE) break;
            }
          }
        } catch (syllabusError) {
          console.warn("Não foi possível carregar as disciplinas do edital", syllabusError);
        }

        if (!active) return;
        setRows((examResult.data || []) as ExamRow[]);
        setQuestions(referenceMap);
        setSyllabus(syllabusMap);
        setCutoffs(cutoffMap);
      } catch (loadError) {
        console.error("Falha ao carregar inteligência de provas", loadError);
        if (active)
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Não foi possível carregar suas provas.",
          );
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const groups = React.useMemo(() => {
    const grouped = new Map<string, ExamGroup>();
    for (const row of rows) {
      const contest = String(row["contest_name"] || "Concurso");
      const year = String(row["contest_year"] || "—");
      const key = `${contest}__${year}`;
      const current = grouped.get(key) || {
        key,
        contest,
        canonicalContest: canonicalContest(contest),
        year,
        board: String(row.exam_board || "Banca não informada"),
        correct: 0,
        wrong: 0,
        blank: 0,
        score: 0,
        analysis: null,
        pages: [],
      };
      if (row.storage_path?.startsWith("manual-entry/")) {
        current.correct = Number(row.correct_count ?? 0);
        current.wrong = Number(row.wrong_count ?? 0);
        current.blank = Number(row.blank_count ?? 0);
        current.score = Number(row.score_net ?? row.score_raw ?? 0);
        current.analysis = row.extracted_data;
      } else {
        current.pages.push(row);
      }
      grouped.set(key, current);
    }
    // Páginas enviadas pela tela têm "pagina-NN" no caminho; mantém a ordem do caderno.
    const pageNumber = (path: string) => Number(/pagina-(\d+)/.exec(path)?.[1] ?? 0);
    for (const group of grouped.values())
      group.pages.sort((a, b) => pageNumber(a.storage_path) - pageNumber(b.storage_path));
    return Array.from(grouped.values()).sort((a, b) =>
      a.year.localeCompare(b.year, "pt-BR", { numeric: true }),
    );
  }, [rows]);

  React.useEffect(() => {
    if (!groups.length) return;
    // Link vindo de outra tela (?career=): abre a edição mais recente daquele concurso.
    const requested = career
      ? [...groups].reverse().find((group) => {
          const expected = career.toLocaleLowerCase("pt-BR");
          const actual = group.contest.toLocaleLowerCase("pt-BR");
          return actual.includes(expected) || expected.includes(actual);
        })?.key
      : null;
    setSelectedExam(
      (current) =>
        requested ||
        (current === ALL_CONTESTS || groups.some((group) => group.key === current)
          ? current
          : ALL_CONTESTS),
    );
  }, [groups, career]);

  const overallReport = React.useMemo(
    () => computeSubjectReport(groups, questions, syllabus),
    [groups, questions, syllabus],
  );

  if (loading) return <LoadingState />;
  if (error)
    return (
      <EmptyState title="Não foi possível carregar suas provas" description={error}>
        <Button onClick={() => setReloadKey((value) => value + 1)}>
          <RefreshCw className="mr-2 h-4 w-4" /> Tentar novamente
        </Button>
      </EmptyState>
    );
  if (!groups.length)
    return (
      <EmptyState
        title="Você ainda não cadastrou nenhuma prova"
        description="Cadastre os concursos que você já fez para ver a linha do tempo, a análise por disciplina e o seu rendimento."
      >
        <AddExamCard
          user={user}
          contestSuggestions={[]}
          onChanged={() => setReloadKey((v) => v + 1)}
        />
      </EmptyState>
    );

  const attempts = groups.filter((group) => group.correct + group.wrong + group.blank > 0);
  const contests = Array.from(new Set(groups.map((group) => group.contest)));
  const allSelected = selectedExam === ALL_CONTESTS;
  const selectedGroups = allSelected
    ? groups
    : groups.filter((group) => group.key === selectedExam);
  const selectedGroup = allSelected ? null : (selectedGroups[0] ?? null);
  const scopeLabel = selectedGroup
    ? `${selectedGroup.contest} — ${selectedGroup.year}`
    : "Todas as provas";
  // O diagnóstico usa sempre todas as provas com resultado; só a análise por disciplina segue a seleção.
  const totalCorrect = attempts.reduce((sum, group) => sum + group.correct, 0);
  const totalWrong = attempts.reduce((sum, group) => sum + group.wrong, 0);
  const totalBlank = attempts.reduce((sum, group) => sum + group.blank, 0);
  const totalItems = totalCorrect + totalWrong + totalBlank;
  const responseAccuracy = percent(totalCorrect, totalCorrect + totalWrong);
  const omissionRate = percent(totalBlank, totalItems);
  const bestAttempt = [...attempts].sort((a, b) => examAccuracy(b) - examAccuracy(a))[0];
  // Evolução = média das últimas provas contra a média das primeiras, em pontos percentuais.
  const average = (list: ExamGroup[]) =>
    list.reduce((sum, group) => sum + examAccuracy(group), 0) / list.length;
  const evolutionCount = Math.min(3, Math.floor(attempts.length / 2));
  const evolutionDelta =
    evolutionCount < 1
      ? null
      : Math.round(
          average(attempts.slice(-evolutionCount)) - average(attempts.slice(0, evolutionCount)),
        );
  const scopeReport = computeSubjectReport(selectedGroups, questions, syllabus);
  const diagnosed = overallReport.metrics.filter(
    (metric) => metric.subject !== UNCLASSIFIED && metric.correct + metric.wrong >= MIN_ANSWERED,
  );
  const weakest = [...diagnosed]
    .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total)
    .slice(0, 3);
  const strongest = [...diagnosed].sort((a, b) => b.accuracy - a.accuracy || b.total - a.total)[0];

  const toggleExam = async (group: ExamGroup) => {
    if (openExam === group.key) {
      setOpenExam(null);
      return;
    }
    setOpenExam(group.key);
    const missing = group.pages.filter((page) => !pageUrls[page.id]);
    if (!missing.length) return;
    const signed = await Promise.all(
      missing.map((page) =>
        supabase.storage.from("student-exams").createSignedUrl(page.storage_path, 3600),
      ),
    );
    setPageUrls((current) => {
      const next = { ...current };
      missing.forEach((page, index) => {
        const url = signed[index]?.data?.signedUrl;
        if (url) next[page.id] = url;
      });
      return next;
    });
  };

  // Análise de TODAS as edições de cada concurso (ex.: PF 2014+2018+2021+2025) e plano até o corte.
  const families = contests
    .map((contest) => {
      const list = groups.filter((group) => group.contest === contest);
      const report = computeSubjectReport(list, questions, syllabus);
      const weakItems: WeakItem[] = list.flatMap((group) =>
        Object.entries(group.analysis?.items || {}).flatMap(([itemText, verdict]) => {
          if (verdict !== "errada" && verdict !== "branco") return [];
          const reference = questions.get(
            questionKey(group.canonicalContest, group.year, Number(itemText)),
          );
          return [
            {
              edition: group.year,
              item: Number(itemText),
              verdict,
              subject: reference?.subject ?? UNCLASSIFIED,
            },
          ];
        }),
      );
      const editions: PlanEdition[] = list.map((group) => ({
        key: group.key,
        year: group.year,
        correct: group.correct,
        wrong: group.wrong,
        blank: group.blank,
        net: group.score
          ? group.score
          : group.correct + group.wrong > 0
            ? group.correct - group.wrong
            : null,
        cutoff: cutoffs.get(`${group.contest}__${group.year}`) ?? null,
        hasItems: Object.keys(group.analysis?.items || {}).length > 0,
      }));
      return {
        contest,
        editions,
        subjects: report.metrics,
        weakItems,
        cebraspe: list.some((group) => /cebraspe/i.test(group.board)),
        hasCutoff: editions.some((edition) => edition.cutoff !== null),
      };
    })
    .filter((family) => family.editions.some((e) => e.correct + e.wrong + e.blank > 0))
    .sort(
      (a, b) =>
        Number(b.hasCutoff) - Number(a.hasCutoff) || a.contest.localeCompare(b.contest, "pt-BR"),
    );

  const selectExam = (key: string) => {
    if (key === selectedExam) {
      setSelectedExam(ALL_CONTESTS);
      return;
    }
    setSelectedExam(key);
    const group = groups.find((item) => item.key === key);
    if (group && openExam !== group.key) void toggleExam(group);
  };

  return (
    <div className="student-exams-page space-y-4 pb-8">
      <PageHero
        image="exam-hall"
        size="sm"
        kicker="Provas"
        title={
          <>
            Provas realizadas <em>e diagnóstico</em>
          </>
        }
        description="Registre provas que você já fez e consulte o diagnóstico. Para treinar, use Simulados."
        actions={
          <AddExamCard
            user={user}
            contestSuggestions={contests}
            onChanged={() => setReloadKey((v) => v + 1)}
          />
        }
      >
        <div className="page-hero__stats">
          <HeroStat icon={FileStack} label="Provas com resultado" value={attempts.length} />
        </div>
      </PageHero>

      <CollapsibleSection
        step={1}
        title="Histórico de provas"
        description="Cada concurso que você registrou. Abra um para ver a correção, item a item, e o caderno digitalizado."
        count={`${attempts.length} prova(s)`}
        defaultOpen
      >
        {[...groups].reverse().map((group) => (
          <ContestCard
            key={group.key}
            group={group}
            references={questions}
            canUpload={canAdd}
            open={openExam === group.key}
            pageUrls={pageUrls}
            onToggle={() => void toggleExam(group)}
            onUploaded={() => {
              setOpenExam(null);
              setReloadKey((value) => value + 1);
            }}
          />
        ))}
      </CollapsibleSection>

      <CollapsibleSection
        step={2}
        title="Seu diagnóstico"
        description="Leitura de todas as suas provas com resultado, e o que fazer agora."
        defaultOpen
      >
        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            icon={Target}
            label="Precisão ao responder"
            value={`${responseAccuracy}%`}
            detail={`${totalCorrect} acertos em ${totalCorrect + totalWrong} respondidas`}
            tone="emerald"
          />
          <MetricCard
            icon={CircleSlash2}
            label="Itens em branco"
            value={`${omissionRate}%`}
            detail={`${totalBlank} deixados sem resposta`}
            tone={omissionRate > 20 ? "rose" : "amber"}
          />
          <MetricCard
            icon={Award}
            label="Melhor prova"
            value={`${bestAttempt ? examAccuracy(bestAttempt) : 0}%`}
            detail={bestAttempt ? `${bestAttempt.contest} ${bestAttempt.year}` : "Sem dados"}
            tone="navy"
          />
          <MetricCard
            icon={(evolutionDelta ?? 0) >= 0 ? TrendingUp : TrendingDown}
            label="Evolução"
            value={
              evolutionDelta === null
                ? "—"
                : `${evolutionDelta >= 0 ? "+" : ""}${evolutionDelta} p.p.`
            }
            detail={
              evolutionDelta === null
                ? "Precisa de pelo menos 2 provas"
                : `média das últimas ${evolutionCount} × primeiras ${evolutionCount}`
            }
            tone={(evolutionDelta ?? 0) >= 0 ? "emerald" : "rose"}
          />
        </div>
        <NextSteps
          weakest={weakest}
          strongest={strongest}
          omissionRate={omissionRate}
          wrong={totalWrong}
          blank={totalBlank}
        />
      </CollapsibleSection>

      <CollapsibleSection
        step={3}
        title="Sua evolução"
        description="Aproveitamento (acertos ÷ respondidas) em cada prova. Clique numa prova para ver só ela nas disciplinas."
        defaultOpen
      >
        <Timeline groups={groups} selectedKey={selectedExam} onSelect={selectExam} />
      </CollapsibleSection>

      <CollapsibleSection
        step={4}
        title="Onde você acerta e erra"
        description={`Análise por disciplina: ${scopeLabel}.`}
        action={
          allSelected ? null : (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={(event) => {
                event.stopPropagation();
                setSelectedExam(ALL_CONTESTS);
              }}
            >
              Ver todas as provas
            </Button>
          )
        }
      >
        <DisciplineAnalysis
          report={scopeReport}
          title={`Disciplinas — ${scopeLabel}`}
          scope={
            allSelected
              ? `Soma de ${attempts.length} prova(s) com resultado.`
              : "Só a prova escolhida na linha do tempo."
          }
        />
      </CollapsibleSection>

      {families.length > 0 && (
        <CollapsibleSection
          step={5}
          title="Rumo à nota de corte"
          description="Todas as edições de cada concurso juntas, com o mapa dos seus erros e o caminho até a nota de corte."
        >
          {families.map((family) => (
            <ContestPlanCard
              key={family.contest}
              contest={family.contest}
              editions={family.editions}
              subjects={family.subjects}
              weakItems={family.weakItems}
              cebraspe={family.cebraspe}
              unclassifiedLabel={UNCLASSIFIED}
              defaultOpen={family.hasCutoff}
            />
          ))}
        </CollapsibleSection>
      )}
    </div>
  );
}

function AddExamCard({
  user,
  contestSuggestions,
  onChanged,
}: {
  user: {
    id: string;
    subscription_tier: Parameters<typeof canRegisterExams>[0];
    role?: string;
  } | null;
  contestSuggestions: string[];
  onChanged: () => void;
}) {
  if (!user || user.id === "demo-user") return null;
  if (canRegisterExams(user.subscription_tier, user.role))
    return (
      <AddExamDialog
        userId={user.id}
        contestSuggestions={contestSuggestions}
        onChanged={onChanged}
      />
    );
  return (
    <div className="max-w-sm rounded-2xl border border-dashed bg-background p-4 text-sm">
      <p className="font-black">Cadastre e analise as suas provas</p>
      <p className="mt-1 text-xs text-muted-foreground">
        Este recurso faz parte do plano Premium: registrar os concursos que você já fez, enviar as
        fotos e acompanhar o seu rendimento por disciplina.
      </p>
      <Link
        to="/dashboard/subscriptions"
        className="mt-2 inline-block text-xs font-bold text-emerald-700 hover:underline"
      >
        Ver os planos →
      </Link>
    </div>
  );
}

function CollapsibleSection({
  step,
  title,
  description,
  action,
  count,
  defaultOpen = false,
  children,
}: {
  step: number;
  title: string;
  description: string;
  action?: React.ReactNode;
  count?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-card shadow-sm dark:border-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="flex min-w-0 flex-1 items-start gap-3 text-left"
        >
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-black text-primary-foreground">
            {step}
          </span>
          <span className="min-w-0">
            <span className="block text-base font-black leading-tight text-primary sm:text-lg">
              {title}
            </span>
            <span className="block text-xs text-muted-foreground line-clamp-2 sm:line-clamp-1 sm:text-sm">
              {description}
            </span>
          </span>
        </button>
        <div className="flex shrink-0 items-center gap-2">
          {count && (
            <Badge variant="outline" className="whitespace-nowrap text-[11px]">
              {count}
            </Badge>
          )}
          {action}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "Recolher seção" : "Expandir seção"}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-muted-foreground transition hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
          </button>
        </div>
      </div>
      {open && (
        <div className="space-y-4 border-t border-slate-200 px-4 pb-4 pt-4 dark:border-slate-800">
          {children}
        </div>
      )}
    </section>
  );
}

function Timeline({
  groups,
  selectedKey,
  onSelect,
}: {
  groups: ExamGroup[];
  selectedKey: string;
  onSelect: (key: string) => void;
}) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(false);
  const drag = React.useRef<{ x: number; scrollLeft: number } | null>(null);

  const updateScrollState = React.useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  React.useEffect(() => {
    updateScrollState();
    const el = trackRef.current;
    if (!el) return;
    const observer = new ResizeObserver(updateScrollState);
    observer.observe(el);
    return () => observer.disconnect();
  }, [updateScrollState, groups.length]);

  const scrollBy = (direction: 1 | -1) => {
    trackRef.current?.scrollBy({ left: direction * 320, behavior: "smooth" });
  };

  // Navegadores de mesa não têm gesto nativo de arrastar para o lado com o mouse
  // (só trackpad/touch) — sem isso, quem não sabe de Shift+roda fica sem ver as
  // outras provas cadastradas na linha do tempo.
  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || event.pointerType === "touch") return;
    drag.current = { x: event.clientX, scrollLeft: el.scrollLeft };
    el.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || !drag.current) return;
    el.scrollLeft = drag.current.scrollLeft - (event.clientX - drag.current.x);
  };
  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (drag.current) trackRef.current?.releasePointerCapture(event.pointerId);
    drag.current = null;
  };

  return (
    <Card className="overflow-hidden border-slate-200 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <TrendingUp className="h-5 w-5 text-emerald-600" /> Linha do tempo geral
        </CardTitle>
        <CardDescription>
          Cada círculo é uma prova. Verde: 70% ou mais · amarelo: 50% a 69% · vermelho: abaixo de
          50%. Compare provas de bancas diferentes com cautela. Arraste para o lado ou use as setas
          para ver as demais provas.
        </CardDescription>
      </CardHeader>
      <CardContent className="relative pb-6">
        {canScrollLeft && (
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label="Ver provas anteriores"
            className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border bg-background shadow-md transition hover:bg-slate-50 dark:hover:bg-slate-900"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}
        {canScrollRight && (
          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label="Ver próximas provas"
            className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border bg-background shadow-md transition hover:bg-slate-50 dark:hover:bg-slate-900"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          className="touch-pan-x select-none overflow-x-auto overscroll-x-contain"
          style={{ cursor: drag.current ? "grabbing" : "grab" }}
        >
          <div className="flex min-w-max items-start gap-0">
            {groups.map((group, index) => {
              const graded = group.correct + group.wrong + group.blank > 0;
              const accuracy = graded ? examAccuracy(group) : null;
              const previousGraded = groups
                .slice(0, index)
                .reverse()
                .find((item) => item.correct + item.wrong + item.blank > 0);
              const delta =
                accuracy === null || !previousGraded
                  ? null
                  : accuracy - examAccuracy(previousGraded);
              return (
                <button
                  key={group.key}
                  type="button"
                  onClick={() => onSelect(group.key)}
                  aria-pressed={selectedKey === group.key}
                  className={cn(
                    "relative w-44 rounded-2xl px-3 pb-3 text-center transition",
                    selectedKey === group.key
                      ? "bg-emerald-50 ring-2 ring-emerald-400 dark:bg-emerald-950/30"
                      : "hover:bg-slate-50 dark:hover:bg-slate-900/30",
                  )}
                >
                  <div className="absolute left-0 right-0 top-5 h-0.5 bg-slate-200" />
                  <div
                    className={cn(
                      "relative mx-auto flex h-11 w-11 items-center justify-center rounded-full border-4 border-background text-xs font-black text-white",
                      accuracy === null
                        ? "bg-slate-400"
                        : accuracy >= 70
                          ? "bg-emerald-500"
                          : accuracy >= 50
                            ? "bg-amber-500"
                            : "bg-rose-500",
                    )}
                  >
                    {accuracy === null ? "—" : `${accuracy}%`}
                  </div>
                  <p className="mt-3 text-sm font-black">{group.year}</p>
                  <p className="mt-1 line-clamp-2 text-[11px] text-muted-foreground">
                    {group.contest}
                  </p>
                  {accuracy === null && (
                    <Badge variant="outline" className="mt-2 text-[11px] text-muted-foreground">
                      sem resultado
                    </Badge>
                  )}
                  {delta !== null && (
                    <Badge
                      variant="outline"
                      className={cn(
                        "mt-2 text-[11px]",
                        delta >= 0
                          ? "text-emerald-700 dark:text-emerald-400"
                          : "text-rose-700 dark:text-rose-400",
                      )}
                    >
                      {delta >= 0 ? "+" : ""}
                      {delta} p.p.
                    </Badge>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function DisciplineAnalysis({
  report,
  title,
  scope,
  embedded = false,
}: {
  report: SubjectReport;
  title: string;
  scope: string;
  embedded?: boolean;
}) {
  const ranked = [...report.metrics]
    .sort(
      (a, b) =>
        Number(a.subject === UNCLASSIFIED) - Number(b.subject === UNCLASSIFIED) ||
        b.total - a.total,
    )
    .slice(0, embedded ? undefined : 20);
  const unmapped = report.counted - report.mapped;
  const text = (value: number, neutral: boolean) =>
    neutral
      ? "text-muted-foreground"
      : value >= 70
        ? "text-emerald-600 dark:text-emerald-400"
        : value >= 50
          ? "text-amber-600 dark:text-amber-400"
          : "text-rose-600 dark:text-rose-400";
  const bar = (value: number, neutral: boolean) =>
    neutral
      ? "bg-slate-400"
      : value >= 70
        ? "bg-emerald-500"
        : value >= 50
          ? "bg-amber-500"
          : "bg-rose-500";
  const body = (
    <div className="space-y-4">
      {ranked.length ? (
        ranked.map((item) => {
          const neutral = item.subject === UNCLASSIFIED;
          return (
            <div key={item.subject}>
              <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
                <span className="truncate font-bold" title={item.subject}>
                  {item.subject}
                </span>
                <span
                  className={cn("font-black", text(item.accuracy, neutral || item.total === 0))}
                >
                  {item.total === 0 ? "—" : `${item.accuracy}%`}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className={cn("h-full rounded-full", bar(item.accuracy, neutral))}
                  style={{ width: `${item.total === 0 ? 0 : item.accuracy}%` }}
                />
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">
                {item.total === 0
                  ? "Cobrada nesta prova, sem itens seus classificados"
                  : `${item.correct} acertos · ${item.wrong} erros · ${item.blank} em branco`}
                {item.catalog ? ` · ${item.catalog} questão(ões) cadastrada(s)` : ""}
              </p>
            </div>
          );
        })
      ) : (
        <p className="text-sm text-muted-foreground">Nenhum item respondido nesta seleção.</p>
      )}
      {report.counted > 0 && unmapped > 0 && (
        <p className="text-[11px] text-muted-foreground">
          {report.mapped} de {report.counted} itens têm disciplina cadastrada. Os outros {unmapped}{" "}
          aparecem em "{UNCLASSIFIED}" e não entram nos pontos fracos.
        </p>
      )}
    </div>
  );
  if (embedded)
    return (
      <div className="space-y-3">
        <h3 className="flex items-center gap-2 text-sm font-black">
          <Brain className="h-4 w-4 text-amber-600" /> {title}
        </h3>
        <p className="text-xs text-muted-foreground">{scope}</p>
        {body}
      </div>
    );
  return (
    <Card className="border-slate-200 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Brain className="h-5 w-5 text-amber-600" /> {title}
        </CardTitle>
        <CardDescription>{scope}</CardDescription>
      </CardHeader>
      <CardContent>{body}</CardContent>
    </Card>
  );
}

function NextSteps({
  weakest,
  strongest,
  omissionRate,
  wrong,
  blank,
}: {
  weakest: SubjectMetric[];
  strongest?: SubjectMetric | undefined;
  omissionRate: number;
  wrong: number;
  blank: number;
}) {
  return (
    <Card className="border-emerald-200 bg-gradient-to-br from-emerald-50 to-white shadow-sm dark:from-emerald-950/30 dark:to-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Lightbulb className="h-5 w-5 text-amber-500" /> O que fazer agora
        </CardTitle>
        <CardDescription>
          {strongest
            ? `Seu ponto forte: ${strongest.subject} (${strongest.accuracy}%).`
            : `Só entram aqui disciplinas com ${MIN_ANSWERED} ou mais respostas suas.`}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {weakest.length ? (
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
              Pontos que mais custam pontos
            </p>
            {weakest.map((item) => (
              <div
                key={item.subject}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-background p-3"
              >
                <div>
                  <p className="font-bold">{item.subject}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.accuracy}% de precisão · {item.correct} acertos, {item.wrong} erros,{" "}
                    {item.blank} em branco
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button asChild size="sm">
                    <Link to="/dashboard/question-trainer" search={{ subject: item.subject }}>
                      Treinar questões
                    </Link>
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <Link to="/dashboard/study-room" search={{ subject: item.subject }}>
                      Estudar
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Ainda não há respostas suficientes por disciplina. Cadastre mais provas com o
            detalhamento por questão para ver seus pontos fracos.
          </p>
        )}
        <ul className="space-y-2 text-sm">
          <li className="flex gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            {omissionRate > 20
              ? `${blank} itens ficaram em branco (${omissionRate}%): descubra se foi falta de conteúdo ou de tempo.`
              : `Itens em branco sob controle (${omissionRate}%): mantenha a seleção cuidadosa de respostas.`}
          </li>
          <li className="flex gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            Revise os {wrong} erros em ciclo: conceito, exemplo resolvido e nova questão em 24 horas
            e em 7 dias.
          </li>
        </ul>
        <Button asChild variant="outline">
          <Link to="/dashboard/performance" search={{ aba: "evolucao" }}>
            Montar meu plano por resultados <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}

function ContestCard({
  group,
  references,
  canUpload,
  open,
  pageUrls,
  onToggle,
  onUploaded,
}: {
  group: ExamGroup;
  references: Map<string, QuestionReference>;
  canUpload: boolean;
  open: boolean;
  pageUrls: Record<string, string>;
  onToggle: () => void;
  onUploaded: () => void;
}) {
  const answered = group.correct + group.wrong;
  const [previewIndex, setPreviewIndex] = React.useState<number | null>(null);
  const accuracy = percent(group.correct, answered);
  const reviewItems = Object.entries(group.analysis?.items || {})
    .flatMap(([itemText, verdict]) => {
      if (verdict !== "errada" && verdict !== "branco") return [];
      const reference = references.get(
        questionKey(group.canonicalContest, group.year, Number(itemText)),
      );
      return reference ? [{ reference, verdict }] : [];
    })
    .slice(0, 12);
  return (
    <Card
      className={cn(
        "overflow-hidden border-slate-200 shadow-sm",
        open && "border-emerald-300 shadow-md",
      )}
    >
      <button type="button" className="w-full text-left" onClick={onToggle}>
        <CardHeader className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-900/30">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <CardTitle className="flex flex-wrap items-center gap-2 text-lg">
                {group.contest} — {group.year}
                <Badge className="bg-emerald-600">Analisada</Badge>
              </CardTitle>
              <CardDescription className="mt-1">
                {group.board} · {group.pages.length} páginas · {answered + group.blank} itens
                contabilizados
              </CardDescription>
            </div>
            <div className="grid grid-cols-2 items-center gap-3 text-center sm:grid-cols-4 sm:gap-5">
              <MiniMetric label="Acertos" value={group.correct} className="text-emerald-600" />
              <MiniMetric label="Erros" value={group.wrong} className="text-rose-600" />
              <MiniMetric label="Saldo" value={group.score} className="text-primary" />
              <div className="flex items-center gap-2">
                <MiniMetric label="Precisão" value={`${accuracy}%`} className="text-amber-600" />
                <ChevronDown className={cn("h-5 w-5 transition-transform", open && "rotate-180")} />
              </div>
            </div>
          </div>
        </CardHeader>
      </button>
      {open && (
        <CardContent className="space-y-6 border-t bg-slate-50/50 pt-5 dark:bg-slate-950/20">
          <div className="grid gap-3 sm:grid-cols-4">
            <ScoreBox
              icon={CheckCircle2}
              label="Corretas"
              value={group.correct}
              tone="text-emerald-600"
            />
            <ScoreBox icon={XCircle} label="Erradas" value={group.wrong} tone="text-rose-600" />
            <ScoreBox
              icon={CircleSlash2}
              label="Em branco"
              value={group.blank}
              tone="text-amber-600"
            />
            <ScoreBox icon={Target} label="Pontuação" value={group.score} tone="text-primary" />
          </div>
          {group.analysis?.itens_aproximado && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
              <strong>Detalhamento por questão aproximado.</strong> Os totais e a nota são os
              oficiais ({group.correct} acertos, {group.wrong} erros, nota {group.score}), mas o
              Análise por disciplina desta edição vem da sua planilha pessoal e pode divergir em
              algumas questões. Use para ver tendências, não para contar cada item.
            </div>
          )}
          {Object.keys(group.analysis?.items || {}).length === 0 &&
            group.correct + group.wrong > 0 && (
              <div className="rounded-xl border border-dashed bg-background p-4 text-sm text-muted-foreground">
                Esta prova foi cadastrada pelo resultado oficial ({group.correct} acertos,{" "}
                {group.wrong} erros, nota {group.score}) e não tem detalhamento por questão. Ela
                entra nas somas e na nota de corte, mas não na análise por disciplina.
              </div>
            )}
          <div>
            <h3 className="mb-3 flex items-center gap-2 text-sm font-black">
              <BookOpenCheck className="h-4 w-4" /> Como corrigir erros e omissões
            </h3>
            {reviewItems.length ? (
              <div className="space-y-3">
                {reviewItems.map(({ reference, verdict }) => (
                  <div key={reference.key} className="rounded-2xl border bg-background p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="outline">Item {reference.item}</Badge>
                      <Badge className={verdict === "errada" ? "bg-rose-600" : "bg-amber-500"}>
                        {verdict === "errada" ? "Erro" : "Em branco"}
                      </Badge>
                      <span className="text-xs font-bold text-muted-foreground">
                        {reference.subject}
                        {reference.subtopic ? ` · ${reference.subtopic}` : ""}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed">{reference.text}</p>
                    <div className="mt-3 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200">
                      <strong>Resposta oficial: {reference.answer || "—"}.</strong>{" "}
                      {reference.explanation}
                    </div>
                    {reference.legalBasis.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {reference.legalBasis
                          .filter((basis) => basis.url)
                          .map((basis, index) => (
                            <a
                              key={`${reference.key}-${index}`}
                              href={basisHref(basis)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 hover:underline"
                            >
                              {basis.title || basis.norma || "Fonte oficial"}
                              {basis.artigo ? ` · ${basis.artigo}` : ""}
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed p-4 text-sm text-muted-foreground">
                <AlertTriangle className="mr-2 inline h-4 w-4" />
                As questões desta prova ainda não foram liberadas pela revisão editorial. Os números
                permanecem disponíveis, mas nenhuma orientação não verificada será exibida.
              </div>
            )}
          </div>
          {canUpload && (
            <ExamPhotoUploader
              contest={group.contest}
              year={group.year}
              board={group.board}
              existingPages={group.pages.length}
              onUploaded={onUploaded}
            />
          )}
          {group.pages.length > 0 && (
            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-black">
                <ImageIcon className="h-4 w-4" /> Caderno digitalizado
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
                {group.pages.map((page, index) => (
                  <button
                    key={page.id}
                    type="button"
                    disabled={!pageUrls[page.id]}
                    onClick={() => setPreviewIndex(index)}
                    aria-label={`Ampliar página ${index + 1} do caderno`}
                    className="relative aspect-[3/4] overflow-hidden rounded-xl border bg-muted shadow-sm transition hover:-translate-y-1 hover:ring-2 hover:ring-emerald-400"
                  >
                    {pageUrls[page.id] ? (
                      <img
                        src={pageUrls[page.id]}
                        alt={`Página ${index + 1}`}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <span className="flex h-full items-center justify-center text-[11px] text-muted-foreground">
                        carregando…
                      </span>
                    )}
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-2 pb-2 pt-5 text-[11px] font-bold text-white">
                      Página {index + 1}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      )}
      <ExamBookletViewer
        pages={group.pages.map((page) => ({ id: page.id, url: pageUrls[page.id] }))}
        initialIndex={previewIndex}
        title={`${group.contest} — ${group.year}`}
        onClose={() => setPreviewIndex(null)}
      />
    </Card>
  );
}

function examAccuracy(group: ExamGroup) {
  return percent(group.correct, group.correct + group.wrong);
}
function ScoreBox({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  tone: string;
}) {
  return (
    <div className="rounded-xl border bg-background p-4">
      <Icon className={cn("mb-2 h-5 w-5", tone)} />
      <p className={cn("text-2xl font-black", tone)}>{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
function MetricCard({
  icon: Icon,
  label,
  value,
  detail,
  tone,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  detail: string;
  tone: "navy" | "emerald" | "amber" | "rose";
}) {
  const styles = {
    navy: "bg-ink text-white",
    emerald: "bg-emerald-600 text-white",
    amber: "bg-amber-50 text-amber-950 dark:bg-amber-950/30 dark:text-amber-100",
    rose: "bg-rose-50 text-rose-950 dark:bg-rose-950/30 dark:text-rose-100",
  };
  return (
    <Card className={cn("metric-tile border-0 shadow-sm", styles[tone])}>
      <CardContent className="flex items-start gap-3 p-3">
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-current/10">
          <Icon className="h-4 w-4 opacity-90" />
        </span>
        <span className="min-w-0">
          <span className="block text-xs font-semibold opacity-75">{label}</span>
          <span className="block text-xl font-bold leading-tight tabular-nums">{value}</span>
          <span className="block text-xs opacity-70">{detail}</span>
        </span>
      </CardContent>
    </Card>
  );
}
function MiniMetric({
  label,
  value,
  className,
}: {
  label: string;
  value: number | string;
  className?: string;
}) {
  return (
    <div>
      <p className={cn("text-lg font-black", className)}>{value}</p>
      <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
    </div>
  );
}
function LoadingState() {
  return (
    <div className="space-y-5">
      <PageHero
        image="exam-hall"
        kicker="Provas"
        title={
          <>
            Provas realizadas <em>e diagnóstico</em>
          </>
        }
        description="Histórico de concursos que você já fez. Para treinar na plataforma, use Simulados."
      />
      <div className="flex min-h-[30vh] flex-col items-center justify-center gap-3 text-center">
        <RefreshCw className="h-8 w-8 animate-spin text-emerald-600" />
        <p className="text-sm font-bold">Calculando seu histórico de desempenho…</p>
        <p className="text-xs text-muted-foreground">
          Provas, disciplinas e questões estão sendo organizadas.
        </p>
      </div>
    </div>
  );
}
function EmptyState({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="space-y-5">
      <PageHero
        image="exam-hall"
        kicker="Provas"
        title={
          <>
            Provas realizadas <em>e diagnóstico</em>
          </>
        }
        description="Histórico de concursos que você já fez. Para treinar na plataforma, use Simulados."
      />
      <div className="flex min-h-[30vh] flex-col items-center justify-center gap-4 text-center">
        <FileStack className="h-14 w-14 text-muted-foreground/30" />
        <h2 className="text-xl font-black">{title}</h2>
        <p className="max-w-md text-sm text-muted-foreground">{description}</p>
        {children}
      </div>
    </div>
  );
}
function ExamRouteError({ reset }: ErrorComponentProps) {
  return (
    <EmptyState
      title="O painel encontrou uma inconsistência"
      description="Seus dados continuam protegidos. Recarregue para reconstruir os indicadores."
    >
      <Button onClick={reset}>
        <RefreshCw className="mr-2 h-4 w-4" /> Recarregar painel
      </Button>
    </EmptyState>
  );
}
