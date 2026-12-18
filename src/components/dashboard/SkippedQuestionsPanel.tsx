import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { SkipForward } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { canonicalSubject } from "@/lib/subjects";

type SkipRow = {
  question_id: string;
  question_source: string;
  subject: string | null;
  topic: string | null;
  seconds_before_skip: number;
  created_at: string;
};

const DAYS = 14;
const dayKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

async function loadSkips(userId: string) {
  const since = new Date(Date.now() - 90 * 86_400_000).toISOString();
  const { data, error } = await supabase
    .from("question_skips" as never)
    .select("question_id,question_source,subject,topic,seconds_before_skip,created_at")
    .eq("user_id", userId)
    .gte("created_at", since)
    .order("created_at", { ascending: false })
    .limit(2000);
  // Tabela ainda não criada ou sem permissão: o painel apenas não aparece.
  if (error) return null;
  const rows = (data ?? []) as unknown as SkipRow[];
  // Quais das puladas já foram respondidas depois (mesma tabela das respostas do treinador).
  const ids = [...new Set(rows.map((r) => r.question_id))];
  const answered = new Set<string>();
  for (let i = 0; i < ids.length; i += 150) {
    const { data: done } = await supabase
      .from("question_training_responses")
      .select("question_id")
      .eq("user_id", userId)
      .in("question_id", ids.slice(i, i + 150));
    (done ?? []).forEach((r) => answered.add(r.question_id));
  }
  return { rows, answered };
}

function Bars({ items, max }: { items: { label: string; value: number }[]; max: number }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item) => (
        <li key={item.label} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-0.5 text-xs">
          <span className="truncate" title={item.label}>{item.label}</span>
          <b className="tabular-nums">{item.value}</b>
          <span className="col-span-2 h-1.5 overflow-hidden rounded-full bg-muted">
            <span
              className="block h-full rounded-full bg-amber-500"
              style={{ width: `${Math.max(6, Math.round((100 * item.value) / max))}%` }}
            />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Questões puladas no treinador e na área de estudo: volume, por disciplina, por assunto e pendentes. */
export function SkippedQuestionsPanel({ userId }: { userId: string }) {
  const { data } = useQuery({
    queryKey: ["question-skips", userId],
    queryFn: () => loadSkips(userId),
    staleTime: 60_000,
  });

  const stats = React.useMemo(() => {
    if (!data) return null;
    const { rows, answered } = data;
    const distinct = new Set(rows.map((r) => r.question_id));
    const pending = [...distinct].filter((id) => !answered.has(id)).length;
    const bySubject = new Map<string, number>();
    const byTopic = new Map<string, number>();
    for (const r of rows) {
      const subject = r.subject ? canonicalSubject(r.subject) : "Sem disciplina";
      bySubject.set(subject, (bySubject.get(subject) ?? 0) + 1);
      if (r.topic) byTopic.set(r.topic, (byTopic.get(r.topic) ?? 0) + 1);
    }
    const top = (m: Map<string, number>, n: number) =>
      [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([label, value]) => ({ label, value }));
    const today = new Date();
    const perDay = new Map<string, number>();
    for (const r of rows) {
      const key = dayKey(new Date(r.created_at));
      perDay.set(key, (perDay.get(key) ?? 0) + 1);
    }
    const days = Array.from({ length: DAYS }, (_, i) => {
      const d = new Date(today);
      d.setDate(today.getDate() - (DAYS - 1 - i));
      return { key: dayKey(d), label: String(d.getDate()), value: perDay.get(dayKey(d)) ?? 0 };
    });
    const secs = rows.map((r) => r.seconds_before_skip).filter((s) => s > 0);
    const avg = secs.length ? Math.round(secs.reduce((a, b) => a + b, 0) / secs.length) : 0;
    return {
      total: rows.length,
      distinct: distinct.size,
      pending,
      avg,
      days,
      dayMax: Math.max(1, ...days.map((d) => d.value)),
      subjects: top(bySubject, 6),
      topics: top(byTopic, 5),
    };
  }, [data]);

  if (!stats) return null;

  return (
    <Card data-testid="skipped-questions-panel">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-sm font-bold">
          <SkipForward className="h-4 w-4 text-amber-500" aria-hidden="true" /> Questões puladas
        </CardTitle>
        <CardDescription className="text-xs">
          Últimos 90 dias. Pular não conta como erro nem entra no seu aproveitamento.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {stats.total === 0 ? (
          <p className="text-xs text-muted-foreground">
            Nenhuma questão pulada ainda. Quando você pular uma questão no treinador ou no Mapa IDECAN, ela aparece aqui.
          </p>
        ) : (
          <>
            <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                ["Pulos", String(stats.total)],
                ["Questões diferentes", String(stats.distinct)],
                ["Ainda sem resposta", String(stats.pending)],
                ["Tempo até pular", stats.avg ? `${stats.avg}s` : "—"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border bg-card px-3 py-2">
                  <dt className="text-[11px] text-muted-foreground">{label}</dt>
                  <dd className="text-lg font-bold tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            <div>
              <p className="mb-1.5 text-xs font-semibold">Pulos por dia (14 dias)</p>
              <div className="flex h-20 items-end gap-1" role="img" aria-label="Pulos por dia nos últimos 14 dias">
                {stats.days.map((d) => (
                  <div key={d.key} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-0.5" title={`${d.key}: ${d.value}`}>
                    <span
                      className={d.value ? "w-full rounded-sm bg-amber-500" : "w-full rounded-sm bg-muted"}
                      style={{ height: d.value ? `${Math.max(8, Math.round((100 * d.value) / stats.dayMax))}%` : "4px" }}
                    />
                    <span className="text-[11px] text-muted-foreground">{d.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="mb-1.5 text-xs font-semibold">Por disciplina</p>
                <Bars items={stats.subjects} max={Math.max(1, ...stats.subjects.map((s) => s.value))} />
              </div>
              {stats.topics.length > 0 && (
                <div>
                  <p className="mb-1.5 text-xs font-semibold">Assuntos mais pulados</p>
                  <Bars items={stats.topics} max={Math.max(1, ...stats.topics.map((s) => s.value))} />
                </div>
              )}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
