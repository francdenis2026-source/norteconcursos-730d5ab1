import { pcacSyllabusSubjects } from "@/lib/investigatorCatalog";
import { StudyHubNav } from "@/components/dashboard/StudyHubNav";
import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { LockedState } from "@/components/dashboard/PageHero";
import { useAuthStatus } from "@/hooks/useDashboard";
import { supabase } from "@/integrations/supabase/client";
import { fetchAllRows } from "@/lib/catalog";
import { withCatalogCache } from "@/lib/catalogCache";
import { canonicalBoard, canonicalCareerName, canonicalSubject, canonicalTopic, topicIdentity } from "@/lib/subjects";
import { panoramaOrganization } from "@/lib/panoramaFilters";
import { historicalQuestionKey, unifiedCareer, type BancaQuestion } from "@/lib/bancaProfile";
import { IdecanIntelligenceWorkspace } from "@/components/dashboard/IdecanIntelligenceWorkspace";

export const Route = createFileRoute("/dashboard/inteligencia-idecan")({
  component: InteligenciaIdecan,
  head: () => ({
    meta: [
      { title: "Inteligência IDECAN | Norte Concursos" },
      {
        name: "description",
        content:
          "Análise estatística real das provas da IDECAN no acervo, com foco nas provas de Polícia Civil para preparar a PC-AC.",
      },
    ],
  }),
});

type ExamQuestion = BancaQuestion & { support: string; options: Record<string,string>; id: string; needsVisual: boolean; figures: string[]; pcacLinked: boolean; legalPending: boolean };
type Row = Record<string, unknown>;
type Page = PromiseLike<{ data: Row[] | null; error: unknown }>;

function rowToQuestion(r: Row, pcacIds: Set<string>): ExamQuestion | null {
  const board = canonicalBoard(String(r["board"] ?? ""));
  const note = String(r["review_note"] ?? "") + " " + String(r["contest_name"] ?? "");
  if (!board || board === "Não informada" || /autoral|não é transcrição de prova/i.test(note) || !r["source_url"] || !r["answer_key_url"]) return null;
  return {
    id: String(r["id"]),
    pcacLinked: pcacIds.has(String(r["syllabus_topic_id"])),
    legalPending: r["legal_review_required"] === true,
    needsVisual: r["needs_visual"] === true,
    figures: Array.isArray(r["figure_urls"]) ? r["figure_urls"].filter((x): x is string => typeof x === "string") : [],
    board,
    org: panoramaOrganization(String(r["contest_name"] ?? ""), String(r["career_category"] ?? "Outros órgãos")).family,
    contest: String(r["contest_name"] ?? ""),
    career: unifiedCareer(
      canonicalCareerName(String(r["career_name"] ?? "")),
      String(r["contest_name"] ?? ""),
    ),
    rawCareer: String(r["career_name"] ?? ""),
    year: Number(r["exam_year"]),
    subject: canonicalSubject(String(r["subject"] ?? "")),
    topic: canonicalTopic(r["tested_topic"] ? String(r["tested_topic"]) : null),
    answer: String(r["official_answer"] ?? ""),
    item: r["item_number"] == null ? null : Number(r["item_number"]),
    text: String(r["stem"] ?? ""),
    support: String(r["support_text"] ?? ""),
    options: (r["options"] ?? {}) as Record<string,string>,
  };
}

// The original catalog has no multiple-choice options or figure URLs in this table.
 // Include it for historical incidence only; do not fabricate exercise content.
async function loadOfficialHistory(boards: string[], pcacIds: Set<string>): Promise<ExamQuestion[]> {
  const rows = await fetchAllRows<Row>((from,to) =>
    supabase.from("official_exam_questions")
      .select("id,syllabus_topic_id,current_syllabus_topic_id,legal_review_required,context_review_required,exam_board,contest_name,career_name,exam_year,subject,tested_topic,official_answer,item_number,question_text,review_note,question_source_id,answer_key_source_id,career_category")
      .in("exam_board",boards).eq("content_status","active").neq("official_answer","X").order("id").range(from,to) as unknown as Page);
  return rows.map(r => rowToQuestion({
    ...r, board:r["exam_board"], stem:r["question_text"],
    source_url:r["question_source_id"], answer_key_url:r["answer_key_source_id"],
    syllabus_topic_id:r["current_syllabus_topic_id"] ?? r["syllabus_topic_id"],
    needs_visual:r["context_review_required"] === true,
  },pcacIds)).filter((q): q is ExamQuestion => q !== null);
}

async function loadIdecanQuestions(): Promise<ExamQuestion[]> {
  const pcacIds = new Set(Object.keys(pcacSyllabusSubjects));
  const rows = await fetchAllRows<Row>(
    (from, to) =>
      supabase
        .from("board_exam_questions")
        .select(
          "id,syllabus_topic_id,legal_review_required,law_version_checked_at,needs_visual,figure_urls,board,contest_name,career_name,exam_year,subject,tested_topic,official_answer,item_number,stem,support_text,options,review_note,source_url,answer_key_url,career_category",
        )
        .ilike("board", "%IDECAN%")
        .eq("content_status", "active")
        .neq("exam_type", "Autoral")
        .neq("official_answer", "X")
        .order("id")
        .range(from, to) as unknown as Page,
  );
  const out: ExamQuestion[] = [];
  for (const r of rows) {
    const q = rowToQuestion(r, pcacIds);
    if (q && !/autoral/i.test(q.contest)) out.push(q);
  }
  return out;
}

function InteligenciaIdecan() {
  const { user, isLoading: authLoading } = useAuthStatus();
  const real = !!user && user.id !== "demo-user";
  const query = useQuery({ queryKey: ["inteligencia-idecan-v9", user?.id], enabled: real, staleTime: 10 * 60_000, queryFn: () => withCatalogCache(`idecan-official-v9:${user?.id ?? ""}`, loadIdecanQuestions) });
  if (!authLoading && !real) return <LockedState image="field-map" title="Inteligência IDECAN" description="Entre na sua conta para ver a análise real das provas da IDECAN no acervo." />;
  return (
    <>
      <StudyHubNav />
      <IdecanIntelligenceWorkspace rows={query.data ?? []} loading={authLoading || query.isLoading} error={query.isError} onRetry={() => void query.refetch()} />
      {real && query.isSuccess && <StrategicRadar rows={query.data} userId={user.id} />}
      {query.isSuccess && <OfficialExamExplorer rows={query.data ?? []} />}
    </>
  );
}


// Conservative grouping: retain the original tested topic as the leaf.
function topicGroup(subject: string, topic: string | null): string {
  const s = subject.toLocaleLowerCase("pt-BR");
  const t = (topic ?? "").toLocaleLowerCase("pt-BR");
  if (!t) return "Sem classificação";
  const rules: [RegExp, RegExp, string][] = [
    [/arquivologia/, /degradação|preservação|conservação/, "Preservação e conservação documental"],
    [/portugu/, /crase|concordância|regência|sintát|sintaxe|oraç|colocação pronominal/, "Sintaxe"],
    [/portugu/, /ortografia|acentuação|hífen/, "Ortografia"],
    [/portugu/, /pontuação|vírgula/, "Pontuação"],
    [/portugu/, /verb|classes de palavras|morfologia|pronome|advérbio/, "Morfologia"],
    [/portugu/, /interpretação|coesão|coerência|gênero textual|gêneros textuais/, "Compreensão textual"],
    [/portugu/, /sinonímia|antônimo|semântica|vocabulário/, "Semântica"],
    [/lógico/, /proposiç|equivalência|inferência|conectivo|negação|tabela.verdade/, "Lógica proposicional"],
    [/lógico|matemática|estatística/, /probabilidade|combinatória|contagem/, "Probabilidade e contagem"],
    [/processual penal/, /prisão|prisões|cautelar/, "Prisões e cautelares"],
    [/processual penal/, /prova|corpo de delito|cadeia de custódia|perícia/, "Provas"],
    [/processual penal/, /inquérito|investigação/, "Investigação criminal"],
    [/direito penal/, /concurso de pessoas|concurso de crimes|tipicidade|culpabilidade|ilicitude/, "Teoria do crime"],
    [/direito penal/, /lei penal/, "Aplicação da lei penal"],
    [/administrativo/, /organização|descentralização|desconcentração/, "Organização administrativa"],
    [/administrativo/, /poder de polícia|poderes administrativos/, "Poderes administrativos"],
    [/constitucional/, /direitos fundamentais|direitos e garantias|habeas|mandado de segurança/, "Direitos e garantias fundamentais"],
    [/informática|tecnologia/, /word|writer|excel|calc|powerpoint|impress/, "Aplicativos de escritório"],
    [/informática|tecnologia/, /ipv4|rede|protocolos|tcp|dns/, "Redes"],
    [/informática|tecnologia/, /segurança|criptografia|autenticação|backup/, "Segurança da informação"],
  ];
  return rules.find(([a,b]) => a.test(s) && b.test(t))?.[2] ?? "Outros tópicos identificados";
}

function OfficialExamExplorer({rows}:{rows:ExamQuestion[]}) {
  const [exam,setExam]=useState("");
  const [subject,setSubject]=useState("");
  const [topic,setTopic]=useState("");
  const [group,setGroup]=useState("");
  const [search,setSearch]=useState("");
  const [dedupe,setDedupe]=useState(true);
  const [pcacOnly,setPcacOnly]=useState(false);
  const unique=(values:string[])=>Array.from(new Set(values)).sort((a,b)=>a.localeCompare(b,"pt-BR"));
  const exams=unique(rows.filter(q=>!pcacOnly||q.pcacLinked).map(q=>q.contest));
  const blockedCount=rows.filter(q=>q.needsVisual&&!q.figures.some(url=>url.trim())).length;
  const byExam=rows.filter(q=>(!pcacOnly||q.pcacLinked)&&(!exam||q.contest===exam));
  const subjects=unique(byExam.map(q=>q.subject));
  const bySubject=byExam.filter(q=>!subject||q.subject===subject);
  const groups=unique(bySubject.map(q=>topicGroup(q.subject,q.topic)));
  const byGroup=bySubject.filter(q=>!group||topicGroup(q.subject,q.topic)===group);
  const topics=unique(byGroup.map(q=>q.topic||"Sem assunto classificado"));
  const matching=byGroup.filter(q=>(!topic||(q.topic||"Sem assunto classificado")===topic)&&(!search||[q.text,q.subject,q.topic,q.contest].join(" ").toLocaleLowerCase("pt-BR").includes(search.toLocaleLowerCase("pt-BR"))));
  const seen = new Set<string>();
  const filtered = matching.filter(q => {
    if (!dedupe || exam) return true;
    const key = historicalQuestionKey(q, q.contest.replace(/ - .*$/, ""));
    if (seen.has(key)) return false;
    seen.add(key); return true;
  });
  const field="w-full min-w-0 rounded-lg border border-border bg-background p-2.5 text-sm";
  return <section id="conteudos-idecan" className="scroll-mt-24 my-4 space-y-3 rounded-xl border border-border bg-card p-3 sm:p-4">
    <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Mapa do acervo oficial</p><h2 className="text-lg font-bold">Conteúdos cobrados pela IDECAN</h2><p className="text-sm text-muted-foreground">{rows.length} questões históricas ativas no acervo · {blockedCount} com pendências de imagem/contexto · {rows.filter(q=>q.legalPending).length} com revisão jurídica pendente. Explore todas as provas, inclusive outros cargos, por conteúdo.</p></div><Link to="/dashboard/material" className="rounded-lg border border-border px-3 py-2 text-sm font-semibold">Material didático →</Link></div>
    <label className="flex items-center gap-2 text-xs text-muted-foreground"><input type="checkbox" checked={pcacOnly} onChange={e=>{setPcacOnly(e.target.checked);setExam("");setSubject("");setTopic("");setGroup("")}}/> Vinculadas ao edital PC-AC ({rows.filter(q=>q.pcacLinked).length}) · vínculo registrado</label>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      <label className="space-y-1 text-sm">Concurso<select className={field} value={exam} onChange={e=>{setExam(e.target.value);setSubject("");setTopic("");setGroup("")}}><option value="">Todos</option>{exams.map(x=><option key={x}>{x}</option>)}</select></label>
      <label className="space-y-1 text-sm">Disciplina<select className={field} value={subject} onChange={e=>{setSubject(e.target.value);setTopic("");setGroup("")}}><option value="">Todas</option>{subjects.map(x=><option key={x}>{x}</option>)}</select></label>
      <label className="space-y-1 text-sm">Assunto<select className={field} value={group} onChange={e=>{setGroup(e.target.value);setTopic("")}}><option value="">Todos</option>{groups.map(x=><option key={x}>{x}</option>)}</select></label>
      <label className="space-y-1 text-sm">Subassunto<select className={field} value={topic} onChange={e=>{setTopic(e.target.value)}}><option value="">Todos</option>{topics.map(x=><option key={x}>{x}</option>)}</select></label>
      <label className="space-y-1 text-sm">Pesquisar<input className={field} value={search} onChange={e=>{setSearch(e.target.value)}} placeholder="Palavra ou assunto"/></label>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2" aria-live="polite">
      <p className="text-sm font-semibold">{[subject || "Disciplinas", group, topic].filter(Boolean).join(" / ")} · {filtered.length} questões</p>
      {(subject || group || topic || exam || search || pcacOnly) && <button type="button" className="text-sm font-semibold text-primary" onClick={()=>{setExam("");setSubject("");setGroup("");setTopic("");setSearch("");setPcacOnly(false)}}>Limpar filtros</button>}
    </div>
    {!topic && <div className="grid max-h-64 gap-2 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3">
      {(subject ? group ? topics : groups : subjects).map(x=>{
        const count=filtered.filter(q=>subject ? group ? (q.topic||"Sem assunto classificado")===x : topicGroup(q.subject,q.topic)===x : q.subject===x).length;
        if(!count) return null;
        return <button type="button" key={x} onClick={()=>{if(!subject){setSubject(x);setGroup("");setTopic("")}else if(!group){setGroup(x);setTopic("")}else{setTopic(x)}}} className="rounded-lg border border-border p-3 text-left text-sm hover:border-primary hover:bg-primary/10"><strong>{x}</strong><span className="block text-xs text-muted-foreground">{count} questões</span></button>;
      })}
    </div>}
    {!filtered.length && <p role="status" className="rounded-lg border border-border p-4 text-sm text-muted-foreground">Nenhuma questão corresponde aos filtros selecionados. Altere os filtros para continuar.</p>}
    <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={dedupe} onChange={e=>{setDedupe(e.target.checked)}}/> Agrupar questões idênticas de provas do mesmo concurso</label><p className="text-sm text-muted-foreground">{filtered.length} resultados · {matching.length-filtered.length} repetições agrupadas</p>
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
      <p className="text-xs text-muted-foreground">A resolução, o gabarito e o histórico ficam no treinador de questões.</p>
      <Link to="/dashboard/question-trainer" search={{board:"IDECAN",source:"official", ...(pcacOnly ? {relevance:"pcac-oip"} : {}), ...(exam ? {contest:exam} : {}), ...(subject ? {subject} : {}), ...(topic && topic !== "Sem assunto classificado" ? {topic} : {})}} className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Treinar {subject || "IDECAN"} →</Link>
    </div>
  </section>;
}
const comparisonBoards = ["FGV", "AOCP", "CEBRASPE", "CESGRANRIO", "FUNDATEC", "IBADE", "UFMT", "UECE-CEV"];

function investigationRole(q: ExamQuestion) {
  return /\b(agente|investigador|inspetor)\b/i.test(q.rawCareer || q.career);
}
function inRadar(q: ExamQuestion) {
  return (q.board === "IDECAN" || comparisonBoards.includes(q.board)) &&
    q.org === "Polícia Civil" && !/autoral/i.test(q.contest);
}
function radarSample(rows: ExamQuestion[]) {
  const seen = new Set<string>();
  return rows.filter((q) => {
    if (!inRadar(q) || !q.text.trim() || !/^[A-E]$/.test(q.answer) ||
      (q.needsVisual && !q.figures.some((url) => url.trim())))
      return false;
    const key = historicalQuestionKey(q);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

const subjectKey = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim();
const specificSubjects = new Set([
  "contabilidade geral", "contabilidade", "contabilidade geral e analise financeira",
  "contabilidade e analise financeira", "estatistica", "arquivologia",
  "tecnologia da informacao e seguranca da informacao", "tecnologia da informacao",
  "seguranca da informacao", "tecnologia da informacao, seguranca cibernetica e crimes digitais",
  "analise de dados e informacoes", "analise de dados",
  "nocoes de administracao", "administracao geral",
]);
const examIdentity = (q: ExamQuestion) => JSON.stringify([q.board,q.year,subjectKey(q.contest),subjectKey(q.rawCareer ?? q.career)]);

function rankRadar(rows: ExamQuestion[]) {
  const groups = new Map<string, ExamQuestion[]>();
  const subjectExams = new Map<string, Set<string>>();
  for (const q of rows) {
    const subject = subjectKey(q.subject);
    const exams = subjectExams.get(subject) ?? new Set<string>();
    exams.add(examIdentity(q));
    subjectExams.set(subject, exams);
    if (!q.topic?.trim()) continue;
    const key = JSON.stringify([subject, topicIdentity(q.topic)]);
    const bucket = groups.get(key) ?? [];
    bucket.push(q);
    groups.set(key, bucket);
  }
  return Array.from(groups.values()).map(items => {
    const first = items.find(q => q.pcacLinked) ?? items[0]!;
    const linked = items.some(q => q.pcacLinked);
    const examCount = new Set(items.map(examIdentity)).size;
    const denominator = subjectExams.get(subjectKey(first.subject))?.size ?? 1;
    const recurrence = examCount / denominator;
    const weight = specificSubjects.has(subjectKey(first.subject)) ? 2 : 1;
    const score = weight * recurrence;
    const priority = !linked ? "A conferir" : weight === 2 ? "Muito alta" : "Alta";
    return { first, items, score, priority, linked, examCount, denominator, recurrence, weight };
  }).sort((a,b) => Number(b.linked)-Number(a.linked) || b.weight-a.weight ||
    b.score-a.score || b.examCount-a.examCount || b.items.length-a.items.length ||
    a.first.subject.localeCompare(b.first.subject,"pt-BR"));
}

function StrategicRadar({
  rows,
  userId,
}: {
  rows: ExamQuestion[];
  userId: string;
}) {
  const [board, setBoard] = useState("IDECAN");
  const [year, setYear] = useState("");
  const [career, setCareer] = useState("");
  const [subject, setSubject] = useState("");
  const [limit, setLimit] = useState(6);
  const [focus, setFocus] = useState(true);
  const [linkedOnly, setLinkedOnly] = useState(false);
  const pr = useQuery({
    queryKey: ["pcac-radar-police-v6", userId],
    enabled: board !== "IDECAN",
    staleTime: 600000,
    queryFn: async () => {
      const ids = await supabase
        .from("syllabus_topics")
        .select("id")
        .eq("edition_id", "d936c29e-89fd-4242-8041-0842eed5ca2c");
      if (ids.error) throw ids.error;
      const topics = new Set((ids.data ?? []).map((t) => String(t.id)));
      const result = await fetchAllRows<Row>(
        (from, to) =>
          supabase
            .from("board_exam_questions")
            .select(
              "id,syllabus_topic_id,legal_review_required,law_version_checked_at,needs_visual,figure_urls,board,contest_name,career_name,exam_year,subject,tested_topic,official_answer,item_number,stem,support_text,options,review_note,source_url,answer_key_url,career_category",
            )
            .in("board", comparisonBoards)
            .neq("exam_type", "Autoral")
            .eq("content_status", "active")
            .neq("official_answer", "X")
            .order("id")
            .range(from, to) as unknown as Page,
      );
      const imported = result.map((r) => rowToQuestion(r, topics)).filter((q): q is ExamQuestion => q !== null);
      const official = await loadOfficialHistory(comparisonBoards, topics);
      return [...imported, ...official];
    },
  });
  const byBoard = [...rows, ...(pr.data ?? [])]
    .filter(inRadar)
    .filter((q) => !board || q.board === board)
    .filter((q) => !focus || investigationRole(q))
    .filter((q) => !linkedOnly || q.pcacLinked);
  const byYear = byBoard.filter((q) => !year || String(q.year) === year);
  const byCareer = byYear.filter(
    (q) => !career || (q.rawCareer ?? q.career) === career,
  );
  const historical = byCareer.filter((q) => !subject || q.subject === subject);
  const blocked = historical.filter((q) => q.needsVisual && !q.figures.some((url) => url.trim())).length;
  const sample = radarSample([...historical].sort((a, b) => a.year - b.year || a.id.localeCompare(b.id)));
  const ranked = rankRadar(sample);
  const years = Array.from(new Set(sample.map((q) => q.year))).sort();
  const choose = (
    label: string,
    values: string[],
    value: string,
    change: (v: string) => void,
  ) => (
    <label className="grid min-w-0 gap-1 text-sm font-medium">
      {label}
      <select
        className="w-full min-w-0 rounded-lg border border-border bg-background p-2 text-foreground"
        value={value}
        onChange={(e) => {
          change(e.target.value);
          setLimit(6);
        }}
      >
        <option value="">Todos</option>
        {Array.from(new Set(values))
          .sort()
          .map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
      </select>
    </label>
  );
  const pending = board !== "IDECAN" && pr.isFetching;
  return (
    <section
      className="my-4 grid min-w-0 gap-4 rounded-xl border border-border bg-card p-4 text-card-foreground"
      aria-label="Radar Estratégico PC-AC"
    >
      <header>
        <h2 className="text-lg font-bold">Radar Estratégico PC-AC</h2>
        <p className="text-sm">
          Oficial Investigador · 60 específicas valem 120 dos 160 pontos.
          Reserve uma revisão para cada disciplina básica e jurídica.
        </p>
      </header>
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={focus} onChange={(e) => {
            setFocus(e.target.checked);
            setYear("");
            setCareer("");
            setSubject("");
            setLimit(6);
          }} />
          Investigador, agente e inspetor
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={linkedOnly} onChange={(e) => {
            setLinkedOnly(e.target.checked);
            setYear("");
            setCareer("");
            setSubject("");
            setLimit(6);
          }} />
          Somente com vínculo ao edital PC-AC
        </label>
      </div>
      <fieldset className="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {choose("Banca", ["IDECAN", ...comparisonBoards], board, (v) => {
          setBoard(v);
          setYear("");
          setCareer("");
          setSubject("");
        })}
        {choose(
          "Ano",
          byBoard.map((q) => String(q.year)),
          year,
          (v) => {
            setYear(v);
            setCareer("");
            setSubject("");
          },
        )}
        {choose(
          "Cargo",
          byYear.map((q) => q.rawCareer ?? q.career),
          career,
          (v) => {
            setCareer(v);
            setSubject("");
          },
        )}
        {choose(
          "Disciplina",
          byCareer.map((q) => q.subject),
          subject,
          setSubject,
        )}
      </fieldset>
      {pending ? (
        <p role="status">Conferindo amostra…</p>
      ) : board !== "IDECAN" && pr.isError ? (
        <button type="button" onClick={() => void pr.refetch()}>
          Falha ao consultar as bancas comparativas. Tentar novamente
        </button>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-4" aria-label="Integridade do acervo no recorte">
            {[
              ["Acervo histórico ativo", historical.length],
              ["Amostra sem bloqueio visual", sample.length],
              ["Pendências de imagem/contexto", blocked],
              ["Com vínculo ao edital", historical.filter(q => q.pcacLinked).length],
              ["Revisão jurídica pendente", historical.filter(q => q.legalPending).length],
              ["Sem pendência visual ou jurídica sinalizada", historical.filter(q => !q.legalPending && (!q.needsVisual || q.figures.some(url => url.trim()))).length],
            ].map(([label, value]) => <div key={label} className="min-w-0 rounded-lg border border-border p-3"><p className="text-xs text-muted-foreground">{label}</p><p className="text-xl font-bold tabular-nums">{value}</p></div>)}
          </div>
          <p className="text-xs text-muted-foreground">O acervo inclui registros com revisão pendente. A amostra exclui bloqueios de imagem/contexto e agrupa duplicatas; não certifica validação integral. A revisão jurídica pendente é contabilizada separadamente; ausência de sinalização não equivale a certificação. Desmarque o filtro de Investigador para consultar outros cargos.</p>
          <p role="status" className="text-sm">
            {sample.length} questões distintas · {ranked.length} assuntos ·{" "}
            {years.length < 2
              ? "Confiança limitada · até um ano"
              : "Amostra histórica · compare os anos"}{" "}
            · {sample.filter((q) => q.pcacLinked).length} com vínculo ao edital
          </p>
          {!ranked.length && <p>Nenhum assunto classificado neste recorte.</p>}
          <ol className="divide-y divide-border">
            {ranked
              .slice(0, limit)
              .map(({ first, items, priority, linked, examCount, denominator, recurrence, weight }) => {
                const query = {
                  career: first.rawCareer ?? first.career,
                  board: first.board,
                  source: "official",
                  subject: first.subject,
                  topic: first.topic ?? "",
                  contest: first.contest,
                };
                return (
                  <li
                    key={JSON.stringify([first.subject, first.topic])}
                    className="grid min-w-0 items-center gap-2 py-3 md:grid-cols-2"
                  >
                    <section className="min-w-0 break-words">
                      <p className="text-xs font-semibold text-primary">
                        {priority} · peso {weight} · {items.length} itens
                      </p>
                      <h3 className="font-semibold">{first.topic}</h3>
                      <p className="text-sm">{first.subject}</p>
                      <p className="text-xs text-muted-foreground">{examCount}/{denominator} provas da disciplina · {(recurrence*100).toLocaleString("pt-BR",{maximumFractionDigits:1})}% de presença no acervo</p>
                      <p className="text-xs text-muted-foreground">
                        {linked
                          ? "Revise pelo edital e refaça os erros."
                          : "Confira a aderência ao edital antes de priorizar."}
                      </p>
                    </section>
                    <section className="grid min-w-0 gap-2">
                      {years.map((y) => {
                        const n = items.filter((q) => q.year === y).length;
                        return (
                          <label
                            key={y}
                            className="flex items-center gap-2 text-xs"
                          >
                            {y}
                            <progress
                              className="min-w-0 flex-1 accent-primary"
                              value={n}
                              max={sample.filter(q => q.year === y && q.subject === first.subject).length || 1}
                            />
                            {n}
                          </label>
                        );
                      })}
                      <nav className="flex flex-wrap gap-3 text-sm font-semibold text-primary">
                        <Link to="/dashboard/question-trainer" search={query}>
                          Treinar assunto · {first.board}
                        </Link>
                        <Link
                          to="/dashboard/question-trainer"
                          search={{
                            board: first.board,
                            source: "official",
                            subject: first.subject,
                            limit: "10",
                            go: "1",
                          }}
                        >
                          Simulado da disciplina · até 10
                        </Link>
                      </nav>
                    </section>
                  </li>
                );
              })}
          </ol>
          {ranked.length > 6 && (
            <button
              type="button"
              className="justify-self-start text-sm font-semibold text-primary"
              onClick={() => setLimit(limit >= ranked.length ? 6 : limit + 20)}
            >
              {limit >= ranked.length ? "Recolher" : `Ver mais ${Math.min(20, ranked.length - limit)} assuntos`}
            </button>
          )}
        </>
      )}
      {!pending && <TrapPatterns sample={sample} ranked={ranked} />}
      <details className="text-sm">
        <summary className="cursor-pointer font-semibold">
          Amostra, critérios e limites
        </summary>
        <p>
          Questões oficiais ativas do acervo. IDECAN inclui CE 2021, BA 2022 e
          SC 2026. As bancas comparativas incluem provas de Polícia Civil cadastradas e ativas da FGV, AOCP, CEBRASPE, CESGRANRIO, FUNDATEC, IBADE, UFMT e UECE-CEV. Gabaritos preliminares podem sofrer alterações. Cada combinação de banca, concurso, ano, texto, apoio, figuras e opções conta uma vez. Desmarque o filtro de cargos para incluir as demais carreiras.
          Itens marcados como visuais sem figura ficam fora da amostra.
          Os vínculos são preliminares. Os filtros afetam apenas este painel.
        </p>
        <p>
          Primeiro priorizamos assuntos com vínculo cadastrado ao edital e disciplinas de peso 2.
          Depois ordenamos pela presença em provas distintas da mesma disciplina no recorte.
          O percentual é a proporção de provas com o assunto identificado, não uma probabilidade futura.
          Provas incompletas e assuntos não classificados limitam a interpretação.
          Sem vínculo, confira a aderência antes de estudar.
        </p>
        <a
          className="underline"
          href="https://sead.ac.gov.br/editais-pcac-policia-civil-2026/"
        >
          Editais da SEAD · itens 10.4 e 10.5
        </a>
      </details>
    </section>
  );
}

/**
 * Pegadinhas medidas nas alternativas reais da amostra: termos absolutos
 * (sempre, nunca, apenas...) nas alternativas erradas em comparação com a
 * correta, e enunciados com negação. Sem alternativas carregadas, não estima.
 */
function TrapPatterns({ sample, ranked }: { sample: ExamQuestion[]; ranked: ReturnType<typeof rankRadar> }) {
  const usable = sample.filter((q) => {
    const letters = Object.keys(q.options ?? {});
    return letters.length >= 2 && letters.includes(q.answer);
  });
  const absolute = /\b(sempre|nunca|apenas|somente|exclusivamente|todos|todas|nenhum|nenhuma|jamais|obrigatoriamente)\b/i;
  const negation = /\b(exceto|incorreta|incorreto|não é|não são|não se|assinale a alternativa falsa)\b/i;
  let wrongWithAbsolute = 0;
  let wrongTotal = 0;
  let correctWithAbsolute = 0;
  let negatedStems = 0;
  for (const q of usable) {
    if (negation.test(q.text)) negatedStems += 1;
    for (const [letter, text] of Object.entries(q.options)) {
      if (letter === q.answer) {
        if (absolute.test(text)) correctWithAbsolute += 1;
      } else {
        wrongTotal += 1;
        if (absolute.test(text)) wrongWithAbsolute += 1;
      }
    }
  }
  const outsideEdital = ranked.filter((r) => !r.linked).length;
  const pct = (n: number, d: number) =>
    d ? `${((n / d) * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%` : "—";
  return (
    <section aria-label="Pegadinhas e alternativas recorrentes" className="grid min-w-0 gap-2">
      <h3 className="font-bold">Pegadinhas e alternativas recorrentes</h3>
      {usable.length >= 20 ? (
        <>
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            {[
              ["Questões com alternativas analisadas", usable.length],
              ["Alternativas erradas com termo absoluto", `${wrongWithAbsolute} de ${wrongTotal} · ${pct(wrongWithAbsolute, wrongTotal)}`],
              ["Alternativas corretas com termo absoluto", `${correctWithAbsolute} de ${usable.length} · ${pct(correctWithAbsolute, usable.length)}`],
              ["Enunciados com negação ou “exceto”", `${negatedStems} de ${usable.length} · ${pct(negatedStems, usable.length)}`],
            ].map(([label, value]) => (
              <div key={label} className="min-w-0 rounded-lg border border-border p-3">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="text-base font-bold tabular-nums">{value}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Leitura: compare os dois percentuais de termo absoluto (sempre, nunca, apenas, somente,
            exclusivamente, todos, nenhum). Se ele aparece muito mais nas erradas, desconfie da
            alternativa absoluta — mas confirme pelo conteúdo, porque a correta também pode usá-lo.
            Enunciado com negação pede ler o comando duas vezes antes de marcar.
          </p>
        </>
      ) : (
        <p className="text-sm text-muted-foreground">
          Amostra com alternativas insuficiente neste recorte ({usable.length} questões) para medir
          pegadinhas sem inventar padrão. Amplie os filtros para ver a análise.
        </p>
      )}
      <p className="text-xs text-muted-foreground">
        Assuntos deste recorte sem vínculo cadastrado ao edital PC-AC: {outsideEdital} de {ranked.length}.
        Eles ficam separados dos vinculados no ranking acima — confira a aderência antes de priorizar.
      </p>
    </section>
  );
}
