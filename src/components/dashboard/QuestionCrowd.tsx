import { useQuery } from "@tanstack/react-query";
import { Check, SkipForward, Users, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import "@/styles/round-report.css";

type Crowd = { correct: number; wrong: number; skipped: number | null };

/** Como todos os alunos foram nesta questão: vale a primeira resposta de cada um. */
export function QuestionCrowd({ questionId, source, answered }: { questionId: string; source: string; answered: boolean }) {
  const { data, isPending } = useQuery({
    // `answered` na chave: depois de responder, a conta já inclui você.
    queryKey: ["question-crowd", source, questionId, answered],
    staleTime: 60_000,
    retry: 1,
    refetchOnWindowFocus: false,
    queryFn: async (): Promise<Crowd> => {
      const args = { p_question_id: questionId, p_question_source: source };
      const [answers, skips] = await Promise.all([
        supabase.rpc("get_question_training_stats", args).maybeSingle(),
        supabase.rpc("get_question_skip_count" as never, args as never),
      ]);
      if (answers.error) throw answers.error;
      const row = answers.data as { correct: number; wrong: number } | null;
      return { correct: row?.correct ?? 0, wrong: row?.wrong ?? 0, skipped: skips.error ? null : Number(skips.data ?? 0) };
    },
  });
  if (!isPending && !data) return null;
  const rows = [
    { k: "ok", label: "Acertaram", n: data?.correct ?? 0, Icon: Check },
    { k: "erro", label: "Erraram", n: data?.wrong ?? 0, Icon: X },
    ...(data?.skipped === null ? [] : [{ k: "skip", label: "Pularam", n: data?.skipped ?? 0, Icon: SkipForward }]),
  ];
  const total = rows.reduce((sum, r) => sum + r.n, 0);
  return (
    <section className="qcrowd" aria-label="Como os alunos foram nesta questão" aria-busy={isPending}>
      <h4><Users aria-hidden="true" /> Alunos nesta questão</h4>
      <div className="qcrowd-bar" aria-hidden="true">{rows.map((r) => r.n > 0 && <i key={r.k} data-k={r.k} style={{ flexGrow: r.n }} />)}</div>
      <dl>
        {rows.map(({ k, label, n, Icon }) => (
          <div key={k} data-k={k}>
            <dt><Icon aria-hidden="true" /> {label}</dt>
            <dd>{isPending ? "…" : n}{total > 0 && <small>{Math.round((n / total) * 100)}%</small>}</dd>
          </div>
        ))}
      </dl>
      {!isPending && <p>{total === 0 ? "Ninguém passou por ela ainda." : total === 1 ? "1 aluno passou por ela." : `${total} alunos passaram por ela.`}</p>}
    </section>
  );
}
