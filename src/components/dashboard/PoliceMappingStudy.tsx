import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { fetchAllRows } from "@/lib/catalog";
import { useQuestionCatalog } from "@/hooks/useQuestionCatalog";
import { ArrowRight, BookOpen, Filter, ShieldCheck } from "lucide-react";

type Row = Record<string, unknown>;
type Page = PromiseLike<{ data: Row[] | null; error: unknown }>;
export type Item = {
  edTopicId: string; edTopic: string; block: string;
  id: string; board: string; contest: string; career: string; year: string;
  subject: string; topic: string; discipline: string; linked: boolean;
  legal: boolean; visual: boolean; documented: boolean; explanation: boolean;
  fingerprint: string;
};
export const norm = (s: unknown) => String(s ?? "").trim().replace(/\s+/g, " ").toLocaleLowerCase("pt-BR");
const num = (n: number) => n.toLocaleString("pt-BR");
export const unique = (values: string[]) => [...new Set(values)].filter(Boolean).sort((a,b) => a.localeCompare(b,"pt-BR"));
const field = "w-full min-w-0 rounded-lg border border-border bg-background px-2.5 py-2 text-sm text-foreground";
const internal = /autoral|norte concursos|exerc[ií]cios interativos|não é transcrição de prova/i;

export async function loadPoliceMapping(): Promise<Item[]> {
  const { data: topics, error } = await supabase.from("syllabus_topics")
    .select("id,discipline,block_name,topic_text").eq("edition_id","d936c29e-89fd-4242-8041-0842eed5ca2c");
  if (error) throw error;
  const matrix = new Map((topics ?? []).map(t => [String(t.id), String(t.discipline)]));
  const meta = new Map((topics ?? []).map(t => [String(t.id), {topic:String(t.topic_text ?? ""), block:String(t.block_name ?? "")}]));
  const rows = await fetchAllRows<Row>((from,to) =>
    supabase.from("board_exam_questions")
      .select("id,board,contest_name,career_name,exam_year,subject,tested_topic,syllabus_topic_id,stem,support_text,options,official_answer,figure_urls,legal_review_required,needs_visual,source_url,answer_key_url,review_note,explanation,exam_type")
      .eq("content_status","active").ilike("contest_name","%polícia civil%")
      .neq("official_answer","X").order("id").range(from,to) as unknown as Page);
  return rows.filter(r => !internal.test(String(r["contest_name"] ?? "")+" "+String(r["exam_type"] ?? "")+" "+String(r["review_note"] ?? "")) && String(r["board"]).toUpperCase() !== "AUTORAL").map(r => {
    const discipline = matrix.get(String(r["syllabus_topic_id"])) ?? "";
    const options = r["options"] && typeof r["options"] === "object" ? r["options"] as Row : {};
    const answer = String(r["official_answer"] ?? "");
    const documented = Boolean(r["source_url"] && r["answer_key_url"] && !/gabarito preliminar/i.test(String(r["review_note"] ?? "")));
    const fingerprint = JSON.stringify([norm(r["board"]),norm(r["stem"]),norm(r["support_text"]),Object.entries(options).map(([k,v])=>[k,norm(v)]).sort(),answer,r["figure_urls"] ?? []]);
    const m = meta.get(String(r["syllabus_topic_id"]));
    return {
      edTopicId:String(r["syllabus_topic_id"] ?? ""), edTopic:m?.topic ?? "", block:m?.block ?? "",
      id:String(r["id"]), board:String(r["board"] ?? "Não informada"), contest:String(r["contest_name"] ?? ""),
      career:String(r["career_name"] ?? ""), year:String(r["exam_year"] ?? ""), subject:String(r["subject"] ?? "Sem disciplina"),
      topic:String(r["tested_topic"] ?? "Sem microtema"), discipline:discipline || "Sem vínculo", linked:!!discipline,
      legal:r["legal_review_required"] === true, visual:r["needs_visual"] === true || !norm(r["stem"]) || !norm(options[answer]),
      documented, explanation:!!norm(r["explanation"]), fingerprint: norm(r["stem"]).length > 30 ? fingerprint : String(r["id"]),
    };
  });
}

export function PoliceMappingStudy({userId}:{userId:string}) {
  const query = useQuery({queryKey:["police-mapping-study-v1",userId],queryFn:loadPoliceMapping,staleTime:60000});
  const trainer = useQuestionCatalog(userId,true);
  const [board,setBoard] = useState("");
  const [contest,setContest] = useState("");
  const [career,setCareer] = useState("");
  const [discipline,setDiscipline] = useState("");
  const [topic,setTopic] = useState("");
  const [search,setSearch] = useState("");
  const [scope,setScope] = useState("linked");
  const [page,setPage] = useState(0);
  const eligible = useMemo(()=>new Set(trainer.catalog.filter(q=>q.table==="board_exam_questions" && q.source==="official" && !q.preliminaryKey).map(q=>q.id)),[trainer.catalog]);
  const all = query.data ?? [];
  const ready = (q:Item) => q.linked && !q.legal && !q.visual && q.documented && q.explanation && eligible.has(q.id);
  const byBoard = all.filter(q=>!board || q.board===board);
  const byContest = byBoard.filter(q=>!contest || q.contest===contest);
  const byCareer = byContest.filter(q=>!career || q.career===career);
  const byScope = byCareer.filter(q=>scope==="all" || (scope==="ready" ? ready(q) : scope==="pending" ? !ready(q) : q.linked));
  const byDiscipline = byScope.filter(q=>!discipline || q.discipline===discipline);
  const filtered = byDiscipline.filter(q=>(!topic||q.topic===topic) && (!search || norm([q.topic,q.subject,q.contest,q.career].join(" ")).includes(norm(search))));
  const groups = new Map<string,{discipline:string;topic:string;rows:Item[]}>();
  for (const q of filtered) {
    const key=JSON.stringify([q.discipline,q.topic]);
    const g=groups.get(key) ?? {discipline:q.discipline,topic:q.topic,rows:[]};
    g.rows.push(q);groups.set(key,g);
  }
  const dedup = (rows:Item[]) => {
    const map=new Map<string,Item>();
    for(const q of rows) {
      const old=map.get(q.fingerprint);
      if(!old || (!ready(old) && ready(q))) map.set(q.fingerprint,q);
    }
    return [...map.values()];
  };
  const ranked=[...groups.values()].map(g=>({...g,unique:dedup(g.rows),ready:dedup(g.rows.filter(ready))})).sort((a,b)=>b.unique.length-a.unique.length || a.topic.localeCompare(b.topic,"pt-BR"));
  const session = dedup(filtered.filter(ready));
  const mapped = all.filter(q=>q.linked).length;
  const readyCount = dedup(all.filter(ready)).length;
  const reset = () => {setBoard("");setContest("");setCareer("");setDiscipline("");setTopic("");setSearch("");setScope("linked");setPage(0)};
  const choose = (label:string,value:string,values:string[],change:(v:string)=>void) => <label className="grid min-w-0 gap-1 text-xs font-semibold">{label}<select className={field} value={value} onChange={e=>{change(e.target.value);setPage(0)}}><option value="">Todos</option>{values.map(v=><option key={v} value={v}>{v}</option>)}</select></label>;
  const train = (rows:Item[],label:string) => rows.length > 0 ? <Link to="/dashboard/question-trainer" search={{policeIds:rows.slice(0,100).map(q=>q.id).join(","),back:"/dashboard/inteligencia-idecan",source:"official"}} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground">{label}<ArrowRight className="h-4 w-4" aria-hidden="true"/></Link> : <span className="text-xs text-muted-foreground">Sem questões liberadas</span>;
  return <section id="mapeamento-policial" className="scroll-mt-24 my-4 space-y-4 rounded-xl border border-border bg-card p-3 sm:p-5">
    <header className="flex flex-wrap items-start justify-between gap-3">
      <div><p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground"><ShieldCheck className="h-4 w-4"/> PC-AC · Oficial Investigador</p><h2 className="mt-1 text-xl font-bold">Mapa das provas policiais</h2><p className="mt-1 text-sm text-muted-foreground">Provas reais, IDECAN e bancas complementares. Escolha o microtema e resolva as questões no treinador.</p></div>
      <Link to="/dashboard/question-trainer" className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-semibold"><BookOpen className="h-4 w-4"/> Treinador geral</Link>
    </header>
    {query.isPending || trainer.loading ? <p role="status" className="text-sm text-muted-foreground">Carregando mapeamento e disponibilidade de questões…</p> : query.isError || trainer.error ? <div role="alert" className="space-y-2 rounded-lg border p-3 text-sm"><p>Não foi possível consultar o acervo completo.</p><button type="button" onClick={()=>{void query.refetch();void trainer.reload()}} className="font-semibold text-primary">Tentar novamente</button></div> : <>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {[[ "Registros policiais",all.length],["Vinculados à matriz",mapped],["Prontos para treino (únicos)",readyCount],["Sem vínculo",all.length-mapped]].map(([label,value])=><article key={label} className="min-w-0 rounded-lg border border-border bg-background p-3"><p className="text-xs text-muted-foreground">{label}</p><p className="mt-1 text-xl font-bold tabular-nums">{num(Number(value))}</p></article>)}
      </div>
      <p className="text-xs text-muted-foreground">Prontos: vinculados, sem sinalização jurídica/visual, com fontes cadastradas e explicação, e presentes no catálogo elegível do treinador. Fonte cadastrada não equivale a conferência documental integral.</p>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {choose("Banca",board,unique(all.map(q=>q.board)),v=>{setBoard(v);setContest("");setCareer("");setDiscipline("");setTopic("")})}
        {choose("Prova / concurso",contest,unique(byBoard.map(q=>q.contest)),v=>{setContest(v);setCareer("");setDiscipline("");setTopic("")})}
        {choose("Cargo",career,unique(byContest.map(q=>q.career)),v=>{setCareer(v);setDiscipline("");setTopic("")})}
        {choose("Disciplina do edital",discipline,unique(byScope.map(q=>q.discipline)),v=>{setDiscipline(v);setTopic("")})}
        {choose("Microtema",topic,unique(byDiscipline.map(q=>q.topic)),setTopic)}
        <label className="grid min-w-0 gap-1 text-xs font-semibold">Situação<select className={field} value={scope} onChange={e=>{setScope(e.target.value);setDiscipline("");setTopic("");setPage(0)}}><option value="linked">Vinculadas ao edital</option><option value="ready">Prontas para treino</option><option value="all">Todo o acervo policial</option><option value="pending">Não liberadas neste mapa</option></select></label>
      </div>
      <div className="flex flex-wrap items-end gap-2">
        <label className="grid flex-1 min-w-[160px] gap-1 text-xs font-semibold">Pesquisar microtema<input className={field} value={search} onChange={e=>{setSearch(e.target.value);setPage(0)}} placeholder="Ex.: cadeia de custódia"/></label>
        <button type="button" onClick={reset} className="inline-flex min-h-10 items-center gap-2 rounded-lg border px-3 text-xs font-semibold"><Filter className="h-4 w-4"/> Limpar filtros</button>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-y border-border py-3" aria-live="polite"><p className="text-sm"><strong>{num(filtered.length)}</strong> registros · <strong>{num(dedup(filtered).length)}</strong> únicos · <strong>{num(session.length)}</strong> prontos</p>{train(session,"Resolver seleção (até 100)")}</div>
      {!ranked.length ? <p role="status" className="rounded-lg border p-4 text-sm text-muted-foreground">Nenhum microtema corresponde aos filtros.</p> : <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">{ranked.slice(page*18,page*18+18).map(g=><article key={JSON.stringify([g.discipline,g.topic])} className="flex min-w-0 flex-col gap-2 rounded-lg border border-border p-3"><p className="text-xs text-muted-foreground">{g.discipline}</p><h3 className="break-words text-sm font-bold">{g.topic}</h3><p className="text-xs text-muted-foreground">{num(g.unique.length)} questões únicas · {num(g.ready.length)} prontas · {unique(g.rows.map(q=>q.board)).join(" / ")}</p><div className="mt-auto">{train(g.ready,"Resolver microtema")}</div></article>)}</div>}
      {ranked.length>18 && <nav aria-label="Páginas de microtemas" className="flex items-center justify-between gap-2 text-sm"><button type="button" disabled={page===0} onClick={()=>setPage(p=>p-1)} className="rounded border px-3 py-2 disabled:opacity-40">Anterior</button><span>Página {page+1} de {Math.ceil(ranked.length/18)}</span><button type="button" disabled={(page+1)*18>=ranked.length} onClick={()=>setPage(p=>p+1)} className="rounded border px-3 py-2 disabled:opacity-40">Próxima</button></nav>}
      <p className="text-xs text-muted-foreground">A incidência aqui é uma contagem descritiva de questões únicas por banca e microtema, não uma previsão da prova. Os filtros não incluem exercícios autorais.</p>
    </>}
  </section>;
}
