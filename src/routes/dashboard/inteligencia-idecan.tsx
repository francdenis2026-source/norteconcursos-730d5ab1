import { StudyHubNav } from "@/components/dashboard/StudyHubNav";
import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { LockedState } from "@/components/dashboard/PageHero";
import { useAuthStatus } from "@/hooks/useDashboard";
import { supabase } from "@/integrations/supabase/client";
import { fetchAllRows } from "@/lib/catalog";
import { withCatalogCache } from "@/lib/catalogCache";
import { canonicalBoard, canonicalCareerName, canonicalSubject } from "@/lib/subjects";
import { unifiedCareer, type BancaQuestion } from "@/lib/bancaProfile";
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

type ExamQuestion = BancaQuestion & { support: string; options: Record<string,string>; id: string; needsVisual: boolean; figures: string[]; pcacLinked: boolean };
type Row = Record<string, unknown>;
type Page = PromiseLike<{ data: Row[] | null; error: unknown }>;

function rowToQuestion(r: Row, pcacIds: Set<string>): ExamQuestion | null {
  const board = canonicalBoard(String(r["board"] ?? ""));
  if (!board || board === "Não informada") return null;
  return {
    id: String(r["id"]),
    pcacLinked: pcacIds.has(String(r["syllabus_topic_id"])),
    needsVisual: r["needs_visual"] === true,
    figures: Array.isArray(r["figure_urls"]) ? r["figure_urls"].filter((x): x is string => typeof x === "string") : [],
    board,
    contest: String(r["contest_name"] ?? ""),
    career: unifiedCareer(
      canonicalCareerName(String(r["career_name"] ?? "")),
      String(r["contest_name"] ?? ""),
    ),
    rawCareer: String(r["career_name"] ?? ""),
    year: Number(r["exam_year"]),
    subject: canonicalSubject(String(r["subject"] ?? "")),
    topic: r["tested_topic"] ? String(r["tested_topic"]) : null,
    answer: String(r["official_answer"] ?? ""),
    item: r["item_number"] == null ? null : Number(r["item_number"]),
    text: String(r["stem"] ?? ""),
    support: String(r["support_text"] ?? ""),
    options: (r["options"] ?? {}) as Record<string,string>,
  };
}

async function loadIdecanQuestions(): Promise<ExamQuestion[]> {
  const { data: topics, error: topicError } = await supabase.from("syllabus_topics").select("id").eq("edition_id", "d936c29e-89fd-4242-8041-0842eed5ca2c");
  if (topicError) throw topicError;
  const pcacIds = new Set((topics ?? []).map(t => String(t.id)));
  const rows = await fetchAllRows<Row>(
    (from, to) =>
      supabase
        .from("board_exam_questions")
        .select(
          "id,syllabus_topic_id,needs_visual,figure_urls,board,contest_name,career_name,exam_year,subject,tested_topic,official_answer,item_number,stem,support_text,options",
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
    if (q) out.push(q);
  }
  return out;
}

function InteligenciaIdecan() {
  const { user, isLoading: authLoading } = useAuthStatus();
  const real = !!user && user.id !== "demo-user";
  const query = useQuery({ queryKey: ["inteligencia-idecan-v4", user?.id], enabled: real, staleTime: 10 * 60_000, queryFn: () => withCatalogCache(`idecan-official-v4:${user?.id ?? ""}`, loadIdecanQuestions) });
  if (!authLoading && !real) return <LockedState image="field-map" title="Inteligência IDECAN" description="Entre na sua conta para ver a análise real das provas da IDECAN no acervo." />;
  return (
    <>
      <StudyHubNav />
      <OfficialExamExplorer rows={query.data ?? []} />
      <IdecanIntelligenceWorkspace rows={query.data ?? []} loading={authLoading || query.isLoading} error={query.isError} onRetry={() => void query.refetch()} />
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
  return rules.find(([a,b]) => a.test(s) && b.test(t))?.[2] ?? "Outros assuntos — classificação pendente";
}

// Reflow PDF column wraps without modifying stored official text.
function reflowExamText(value: string): string {
  return value.replace(/\r\n?/g, "\n").split(/\n[ \t]*\n+/).map(paragraph => {
    const lines = paragraph.split("\n");
    // Preserve tables, formulas, numbered statements and indented material.
    if (lines.some(line => /[|=∑√≤≥]|\t|\S {3,}\S/.test(line))) return paragraph;
    return lines.reduce((out, line) => {
      const next = line.trim();
      if (!next) return out;
      if (!out) return next;
      return out + (/^(?:[IVXLCDM]+[.)]|\d+[.)]|[a-eA-E][.)]|[•–])\s/.test(next) ? "\n" : " ") + next;
    }, "");
  }).join("\n\n");
}

function OfficialExamExplorer({rows}:{rows:ExamQuestion[]}) {
  const [exam,setExam]=useState("");
  const [subject,setSubject]=useState("");
  const [topic,setTopic]=useState("");
  const [group,setGroup]=useState("");
  const [search,setSearch]=useState("");
  const [limit,setLimit]=useState(5);
  const [dedupe,setDedupe]=useState(true);
  const [pcacOnly,setPcacOnly]=useState(false);
  const [revealed,setRevealed]=useState<Record<string,boolean>>({});
  const unique=(values:string[])=>Array.from(new Set(values)).sort((a,b)=>a.localeCompare(b,"pt-BR"));
  const exams=unique(rows.map(q=>q.contest));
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
    const key = JSON.stringify([q.year, q.contest.replace(/ - .*$/, ""), q.text.trim().toLowerCase().replace(/\s+/g," "), q.options, q.answer, q.support, q.figures]);
    if (seen.has(key)) return false;
    seen.add(key); return true;
  });
  const field="w-full min-w-0 rounded-lg border border-border bg-background p-2.5 text-sm";
  return <section id="conteudos-idecan" className="scroll-mt-24 mb-5 space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-6">
    <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Acervo oficial</p><h1 className="text-xl font-bold sm:text-2xl">Provas e questões IDECAN</h1><p className="text-sm text-muted-foreground">Explore por concurso, disciplina e assunto. {rows.length} questões ativas.</p></div><Link to="/dashboard/question-trainer" search={{board:"IDECAN", ...(subject ? {subject} : {}), ...(topic ? {topic} : {})} as never} className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Resolver questões</Link></div>
    <label className="flex items-center gap-2 rounded-lg border border-border p-3 text-sm"><input type="checkbox" checked={pcacOnly} onChange={e=>{setPcacOnly(e.target.checked);setExam("");setSubject("");setTopic("");setGroup("");setLimit(5)}}/> Somente questões vinculadas ao edital PC-AC ({rows.filter(q=>q.pcacLinked).length}) — classificação preliminar</label>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      <label className="space-y-1 text-sm">Concurso<select className={field} value={exam} onChange={e=>{setExam(e.target.value);setSubject("");setTopic("");setGroup("");setLimit(5)}}><option value="">Todos</option>{exams.map(x=><option key={x}>{x}</option>)}</select></label>
      <label className="space-y-1 text-sm">Disciplina<select className={field} value={subject} onChange={e=>{setSubject(e.target.value);setTopic("");setGroup("");setLimit(5)}}><option value="">Todas</option>{subjects.map(x=><option key={x}>{x}</option>)}</select></label>
      <label className="space-y-1 text-sm">Assunto<select className={field} value={group} onChange={e=>{setGroup(e.target.value);setTopic("");setLimit(5)}}><option value="">Todos</option>{groups.map(x=><option key={x}>{x}</option>)}</select></label>
      <label className="space-y-1 text-sm">Subassunto<select className={field} value={topic} onChange={e=>{setTopic(e.target.value);setLimit(5)}}><option value="">Todos</option>{topics.map(x=><option key={x}>{x}</option>)}</select></label>
      <label className="space-y-1 text-sm">Pesquisar<input className={field} value={search} onChange={e=>{setSearch(e.target.value);setLimit(5)}} placeholder="Palavra ou assunto"/></label>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2" aria-live="polite">
      <p className="text-sm font-semibold">{[subject || "Disciplinas", group, topic].filter(Boolean).join(" / ")} · {filtered.length} questões</p>
      {(subject || group || topic || exam || search || pcacOnly) && <button type="button" className="text-sm font-semibold text-primary" onClick={()=>{setExam("");setSubject("");setGroup("");setTopic("");setSearch("");setPcacOnly(false);setLimit(5)}}>Limpar filtros</button>}
    </div>
    {!topic && <div className="grid max-h-64 gap-2 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3">
      {(subject ? group ? topics : groups : subjects).map(x=>{
        const count=matching.filter(q=>subject ? group ? (q.topic||"Sem assunto classificado")===x : topicGroup(q.subject,q.topic)===x : q.subject===x).length;
        if(!count) return null;
        return <button type="button" key={x} onClick={()=>{if(!subject){setSubject(x);setGroup("");setTopic("")}else if(!group){setGroup(x);setTopic("")}else{setTopic(x)}setLimit(5)}} className="rounded-lg border border-border p-3 text-left text-sm hover:border-primary hover:bg-primary/10"><strong>{x}</strong><span className="block text-xs text-muted-foreground">{count} questões</span></button>;
      })}
    </div>}
    {!filtered.length && <p role="status" className="rounded-lg border border-border p-4 text-sm text-muted-foreground">Nenhuma questão corresponde aos filtros selecionados. Altere os filtros para continuar.</p>}
    <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={dedupe} onChange={e=>{setDedupe(e.target.checked);setLimit(5)}}/> Agrupar questões idênticas de provas do mesmo concurso</label><p className="text-sm text-muted-foreground">{filtered.length} resultados · {matching.length-filtered.length} repetições agrupadas</p>
    {filtered.slice(0,limit).map(q=>{const key=q.id;return <article key={key} className="w-full min-w-0 space-y-3 rounded-xl border border-border p-4 sm:p-5"><p className="text-xs text-muted-foreground">{q.contest} · Questão {q.item} · {q.subject}</p><p className="text-xs text-muted-foreground">{topicGroup(q.subject,q.topic)} · {q.topic || "Sem subassunto"}</p>{q.pcacLinked&&<p className="text-xs font-semibold text-primary">PC-AC · vínculo preliminar com o edital</p>}{q.support&&<details className="rounded-lg bg-muted p-3"><summary className="cursor-pointer text-sm font-semibold">Texto de apoio</summary><p className="mt-2 w-full max-w-none whitespace-pre-wrap break-words text-sm leading-relaxed">{reflowExamText(q.support)}</p></details>}<p className="w-full max-w-none whitespace-pre-wrap break-words text-sm leading-relaxed sm:text-base">{reflowExamText(q.text)}</p>{q.needsVisual&&!q.figures.length&&<p role="note" className="rounded-lg border border-amber-500/40 p-3 text-sm">Elemento visual sinalizado para conferência no caderno original.</p>}{q.figures.map((url,i)=><img key={i} src={url} alt={`Figura ${i+1} da questão`} loading="lazy" className="max-w-full h-auto rounded-lg"/>)}<div className="space-y-2">{Object.entries(q.options).map(([letter,value])=><p key={letter} className="flex w-full min-w-0 gap-3 rounded-lg border border-border p-3 text-sm leading-relaxed"><strong className="shrink-0">{letter})</strong><span className="min-w-0 flex-1 whitespace-pre-wrap break-words">{reflowExamText(value)}</span></p>)}</div><button type="button" className="text-sm font-semibold text-primary" onClick={()=>setRevealed(v=>({...v,[key]:!v[key]}))}>{revealed[key]?"Ocultar gabarito":"Ver gabarito oficial"}</button>{revealed[key]&&<p className="font-semibold">Resposta: {q.answer}</p>}</article>})}
    {filtered.length>limit&&<button type="button" className="w-full rounded-lg border border-border p-3 text-sm font-semibold" onClick={()=>setLimit(v=>v+5)}>Mostrar mais questões</button>}
  </section>;
}
