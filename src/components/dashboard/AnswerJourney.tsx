import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Clock3, Target } from "lucide-react";

type JourneyRow = { source: string; attempts: number; correct: number; timed: number; average_seconds: number | null; fast_attempts: number };
const labels: Record<string,string> = { trainer: "Treinador e acervo", simulator: "Simulados", material: "Materiais", pcac_study: "Estudo PC-AC", reinforcement: "Reforço", legacy: "Histórico anterior" };
const number = (n: number) => n.toLocaleString("pt-BR");
export function AnswerJourney({ userId }: { userId: string }) {
  const query = useQuery({
    queryKey: ["answer-journey", userId],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("my_answer_journey_summary");
      if (error) throw error;
      return (data ?? []) as JourneyRow[];
    },
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });
  const rows = query.data ?? [];
  const total = rows.reduce((n,r)=>n+Number(r.attempts),0);
  const timed = rows.reduce((n,r)=>n+Number(r.timed),0);
  const correct = rows.reduce((n,r)=>n+Number(r.correct),0);
  const seconds = rows.reduce((n,r)=>n+Number(r.timed)*Number(r.average_seconds ?? 0),0);
  return <section className="sh2-card dashboard-journey rounded-xl border bg-card p-4 text-card-foreground" aria-labelledby="answer-journey-title">
    <header className="flex flex-wrap items-center justify-between gap-2">
      <h2 id="answer-journey-title" className="flex items-center gap-2 text-lg font-semibold"><Target size={20} aria-hidden="true" /> Sua trajetória de respostas</h2>
      <small className="text-muted-foreground">Histórico de aprendizagem · sem alterar o ranking</small>
    </header>
    {query.isPending ? <p role="status" className="mt-3 text-sm">Carregando histórico…</p> : query.isError ? <p className="mt-3 text-sm">Histórico indisponível. <button type="button" className="underline" onClick={()=>void query.refetch()}>Tentar novamente</button></p> : !total ? <p className="mt-3 text-sm">As suas respostas aparecerão aqui à medida que forem registradas.</p> : <>
      <dl className="my-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[["Tentativas",number(total)],["Acertos",number(correct)],["Tempo médio",timed ? Math.round(seconds/timed)+" s" : "—"],["Com tempo válido",number(timed)+" / "+number(total)]].map(([label,value])=><div key={label} className="min-w-0 rounded-lg border bg-muted/30 p-3"><dt className="text-sm text-muted-foreground">{label}</dt><dd className="mt-1 text-xl font-semibold tabular-nums">{value}</dd></div>)}
      </dl>
      <details className="dashboard-journey__details"><summary className="cursor-pointer text-sm font-semibold text-primary">Ver detalhes por ambiente</summary><ul className="divide-y">{rows.map(r=><li key={r.source} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm"><strong>{labels[r.source] ?? r.source}</strong><span className="tabular-nums">{number(Number(r.attempts))} tentativas · {Number(r.average_seconds)>0 ? Number(r.average_seconds).toLocaleString("pt-BR")+" s em média" : "sem tempo individual"}</span></li>)}</ul>
      <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground"><Clock3 size={16} className="shrink-0" aria-hidden="true" /> Tempos são informados pelo dispositivo. Tentativas repetidas contam para a trajetória, não para novos pontos. Registros antigos sem medição não recebem tempo estimado.</p></details>
    </>}
  </section>;
}
