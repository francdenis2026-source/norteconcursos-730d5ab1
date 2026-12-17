import "@/styles/dashboard-performance.css";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { CheckCircle2, Clock3, Gauge, ListChecks, Target, Timer } from "lucide-react";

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
  const acc = total ? Math.round((100 * correct) / total) : 0;
  const tiles = [
    { label: "Tentativas", value: number(total), icon: ListChecks, tone: "blue" },
    { label: "Acertos", value: `${number(correct)} · ${acc}%`, icon: CheckCircle2, tone: "green" },
    { label: "Tempo médio", value: timed ? `${Math.round(seconds / timed)} s` : "—", icon: Timer, tone: "gold" },
    { label: "Com tempo válido", value: `${number(timed)} / ${number(total)}`, icon: Gauge, tone: "violet" },
  ] as const;
  return <section className="ajx" aria-labelledby="answer-journey-title">
    <header className="ajx-head">
      <h2 id="answer-journey-title"><span className="ajx-ico" data-tone="violet"><Target aria-hidden="true" /></span> Trajetória de respostas</h2>
      <small>Todas as tentativas, em todos os ambientes. Não altera o ranking.</small>
    </header>
    {query.isPending ? <p role="status" className="ajx-msg">Carregando histórico…</p> : query.isError ? <p className="ajx-msg">Histórico indisponível. <button type="button" onClick={()=>void query.refetch()}>Tentar novamente</button></p> : !total ? <p className="ajx-msg">As suas respostas aparecerão aqui à medida que forem registradas.</p> : <>
      <dl className="ajx-tiles">
        {tiles.map(({ label, value, icon: Icon, tone }) => <div key={label} data-tone={tone}><span className="ajx-ico" data-tone={tone}><Icon aria-hidden="true" /></span><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <details className="ajx-more"><summary>Por ambiente <em>{rows.length}</em></summary>
        <ul>{rows.map(r=><li key={r.source}><strong>{labels[r.source] ?? r.source}</strong><span>{number(Number(r.attempts))} tentativas</span><span>{Number(r.average_seconds)>0 ? `${Math.round(Number(r.average_seconds))} s em média` : "sem tempo"}</span></li>)}</ul>
        <p><Clock3 aria-hidden="true" /> Tempos informados pelo dispositivo. Registros antigos sem medição não recebem tempo estimado.</p>
      </details>
    </>}
  </section>;
}
