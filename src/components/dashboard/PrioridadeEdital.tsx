import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ChevronDown, Target } from "lucide-react";
import { useQuestionCatalog } from "@/hooks/useQuestionCatalog";
import { loadPoliceMapping, unique, type Item } from "@/components/dashboard/PoliceMappingStudy";

type Base = "idecan" | "outras" | "todas";
type Tier = "maxima" | "alta" | "media" | "baixa" | "sem";
const TIER: Record<Tier, string> = { maxima: "Prioridade máxima", alta: "Alta", media: "Média", baixa: "Baixa", sem: "Sem registro" };
const BASES: [Base, string][] = [["todas", "Cruzado (todas)"], ["idecan", "Histórico IDECAN"], ["outras", "Outras bancas"]];
const num = (n: number) => n.toLocaleString("pt-BR");
const isIdecan = (q: Item) => q.board.toUpperCase().includes("IDECAN");
const AREAS: [RegExp, string][] = [
  [/portugu/, "port"], [/racioc/, "rl"], [/inform[aá]tica/, "info"], [/acre/, "acre"], [/constitucional/, "const"],
  [/administrativo/, "dadm"], [/penal/, "penal"], [/institucional/, "leginst"], [/contabilidade/, "contabilidade"],
  [/estat[ií]stica/, "estatistica"], [/arquivologia/, "arquivologia"], [/tecnologia|seguran/, "ti"],
  [/an[aá]lise de dados/, "analise"], [/administra/, "adm"],
];
export const areaDe = (name: string) => AREAS.find(([re]) => re.test(name.toLocaleLowerCase("pt-BR")))?.[1];
const dedup = (rows: Item[]) => [...new Map(rows.map((q) => [q.fingerprint, q])).values()];

type TopicRow = {
  key: string; text: string; discipline: string; block: string;
  idecan: Item[]; outras: Item[]; provas: number; score: number; tier: Tier; micro: [string, number][];
};

function build(all: Item[], base: Base): TopicRow[] {
  const linked = all.filter((q) => q.linked && q.edTopicId);
  const groups = new Map<string, Item[]>();
  for (const q of linked) groups.set(q.edTopicId, [...(groups.get(q.edTopicId) ?? []), q]);
  const rows: TopicRow[] = [...groups.entries()].map(([key, items]) => {
    const idecan = dedup(items.filter(isIdecan));
    const outras = dedup(items.filter((q) => !isIdecan(q)));
    const used = base === "idecan" ? idecan : base === "outras" ? outras : [...idecan, ...outras];
    const provas = new Set(used.map((q) => q.contest)).size;
    const w = base === "todas" ? 2 * idecan.length + outras.length : used.length;
    const score = w + 3 * provas;
    const micro = new Map<string, number>();
    for (const q of used) micro.set(q.topic, (micro.get(q.topic) ?? 0) + 1);
    const first = items[0]!;
    return { key, text: first.edTopic, discipline: first.discipline, block: first.block, idecan, outras, provas, score, tier: "sem", micro: [...micro.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5) };
  });
  const ranked = rows.filter((r) => r.score > 0).sort((a, b) => b.score - a.score);
  ranked.forEach((r, i) => {
    const p = i / ranked.length;
    r.tier = p < 0.15 ? "maxima" : p < 0.4 ? "alta" : p < 0.7 ? "media" : "baixa";
  });
  return rows;
}

export function PrioridadeEdital({ userId }: { userId: string }) {
  const query = useQuery({ queryKey: ["police-mapping-study-v1", userId], queryFn: loadPoliceMapping, staleTime: 60000 });
  const trainer = useQuestionCatalog(userId, true);
  const [base, setBase] = useState<Base>("todas");
  const [open, setOpen] = useState<string | null>(null);
  const all = useMemo(() => query.data ?? [], [query.data]);
  const eligible = useMemo(() => new Set(trainer.catalog.filter((q) => q.table === "board_exam_questions" && q.source === "official" && !q.preliminaryKey).map((q) => q.id)), [trainer.catalog]);
  const rows = useMemo(() => build(all, base), [all, base]);
  const disciplines = useMemo(() => {
    const m = new Map<string, TopicRow[]>();
    for (const r of rows) m.set(r.discipline, [...(m.get(r.discipline) ?? []), r]);
    return [...m.entries()]
      .map(([name, topics]) => {
        const tot = (t: TopicRow) => (base === "idecan" ? t.idecan.length : base === "outras" ? t.outras.length : t.idecan.length + t.outras.length);
        return { name, block: topics[0]!.block, topics: [...topics].sort((a, b) => b.score - a.score), questions: topics.reduce((a, t) => a + tot(t), 0), idecan: topics.reduce((a, t) => a + t.idecan.length, 0), outras: topics.reduce((a, t) => a + t.outras.length, 0), top: topics.filter((t) => t.tier === "maxima").length };
      })
      .sort((a, b) => b.questions - a.questions);
  }, [rows, base]);
  const maxQ = Math.max(1, ...disciplines.map((d) => d.questions));
  const bancas = unique(all.map((q) => q.board));
  const provas = new Set(all.filter((q) => q.linked).map((q) => q.contest)).size;
  const train = (items: Item[]) => {
    const ids = dedup(items).filter((q) => eligible.has(q.id) && !q.legal && !q.visual && q.documented && q.explanation).slice(0, 100).map((q) => q.id);
    return ids.length ? (
      <Link to="/dashboard/question-trainer" search={{ policeIds: ids.join(","), back: "/dashboard/inteligencia-idecan", source: "official" }} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-primary px-3 text-xs font-semibold text-primary-foreground">
        Treinar {ids.length} questões <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    ) : <span className="text-xs text-muted-foreground">Sem questões liberadas</span>;
  };
  return (
    <section id="prioridade-edital" className="scroll-mt-24 my-4 space-y-4 rounded-xl border border-border bg-card p-3 sm:p-5">
      <header>
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground"><Target className="h-4 w-4" aria-hidden="true" /> PC-AC · Oficial Investigador</p>
        <h2 className="mt-1 text-xl font-bold">Prioridade de estudo pelo edital</h2>
        <p className="mt-1 text-sm text-muted-foreground">Cada assunto do edital recebe uma prioridade a partir do que a IDECAN e as demais bancas de Polícia Civil realmente cobraram.</p>
      </header>
      {query.isPending || trainer.loading ? <p role="status" className="text-sm text-muted-foreground">Cruzando provas com o edital…</p> : query.isError ? (
        <div role="alert" className="text-sm"><p>Não foi possível carregar o cruzamento.</p><button type="button" className="font-semibold text-primary" onClick={() => void query.refetch()}>Tentar novamente</button></div>
      ) : (<>
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          {[["Questões cruzadas", dedup(all.filter((q) => q.linked)).length], ["Provas analisadas", provas], ["Bancas", bancas.length], ["Assuntos do edital com registro", rows.filter((r) => r.score > 0).length]].map(([l, v]) => (
            <article key={String(l)} className="min-w-0 rounded-lg border border-border bg-background p-3"><p className="text-xs text-muted-foreground">{l}</p><p className="mt-1 text-xl font-bold tabular-nums">{num(Number(v))}</p></article>
          ))}
        </div>
        <div role="group" aria-label="Base de cálculo" className="flex flex-wrap gap-2">
          {BASES.map(([k, l]) => <button key={k} type="button" aria-pressed={base === k} onClick={() => setBase(k)} className={`min-h-10 rounded-lg border px-3 text-sm font-semibold ${base === k ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{l}</button>)}
        </div>
        <ul className="grid gap-2">
          {disciplines.map((d) => (
            <li key={d.name} className="rounded-lg border border-border bg-background">
              <button type="button" aria-expanded={open === d.name} onClick={() => setOpen(open === d.name ? null : d.name)} className="grid w-full min-w-0 gap-2 p-3 text-left">
                <span className="flex items-center justify-between gap-2"><span className="min-w-0"><b className="block break-words text-sm">{d.name}</b><small className="text-xs text-muted-foreground">{d.block} · {d.top} assunto(s) de prioridade máxima</small></span><span className="flex shrink-0 items-center gap-2 text-sm font-bold tabular-nums">{num(d.questions)}<ChevronDown className={`h-4 w-4 transition-transform ${open === d.name ? "rotate-180" : ""}`} aria-hidden="true" /></span></span>
                <span className="flex h-2 overflow-hidden rounded bg-muted" aria-hidden="true">
                  <span className="bg-primary" style={{ width: `${(base === "outras" ? 0 : d.idecan) / maxQ * 100}%` }} />
                  <span className="bg-muted-foreground/60" style={{ width: `${(base === "idecan" ? 0 : d.outras) / maxQ * 100}%` }} />
                </span>
              </button>
              {open === d.name && (
                <div className="grid gap-2 border-t border-border p-3">
                  {areaDe(d.name) && <Link to="/dashboard/estudo-pc-acre" search={{ area: areaDe(d.name) } as never} className="inline-flex min-h-10 w-fit items-center gap-2 rounded-lg border border-primary px-3 text-xs font-semibold text-primary">Estudar teoria e resolver questões desta disciplina <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
                  <p className="text-xs text-muted-foreground"><span className="font-semibold text-primary">■</span> IDECAN {num(d.idecan)} · <span className="font-semibold">■</span> outras bancas {num(d.outras)}</p>
                  {d.topics.map((t) => (
                    <article key={t.key} data-tier={t.tier} className="grid min-w-0 gap-1.5 rounded-lg border border-border p-3">
                      <div className="flex flex-wrap items-center gap-2"><span className="rounded-full border border-border px-2 py-0.5 text-xs font-semibold">{TIER[t.tier]}</span><span className="text-xs text-muted-foreground">{num(t.idecan.length)} IDECAN · {num(t.outras.length)} outras · {t.provas} prova(s)</span></div>
                      <p className="break-words text-sm font-semibold">{t.text}</p>
                      {t.micro.length > 0 && <p className="text-xs text-muted-foreground">Mais cobrado: {t.micro.map(([m, n]) => `${m} (${n})`).join(" · ")}</p>}
                      <div>{train(base === "idecan" ? t.idecan : base === "outras" ? t.outras : [...t.idecan, ...t.outras])}</div>
                    </article>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
        <p className="text-xs text-muted-foreground">Prioridade = contagem descritiva de questões únicas (IDECAN pesa o dobro no cruzado) somada à recorrência em provas distintas; é uma orientação de estudo, não previsão. Só entram questões vinculadas ao edital do Investigador.</p>
      </>)}
    </section>
  );
}
