import * as React from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { AlertTriangle, ArrowRight, Loader2, Target, TrendingDown, XCircle } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  LabelList,
  Line,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { supabase } from "@/integrations/supabase/client";
import { fetchAllRows } from "@/lib/catalog";
import { disciplinePracticeSearch } from "@/lib/practiceLink";
import { topicLabel } from "@/lib/studyTopicNames";
import {
  analyzeErrors,
  errorTone,
  MIN_SUBJECT_SAMPLE,
  MIN_TOPIC_SAMPLE,
  normalizeSubject,
  type AnswerRow,
} from "@/lib/errorAnalysis";
import { fillTopics } from "@/components/dashboard/SubjectInsightsPanel";
import type { SubjectRow } from "@/lib/subjectInsights";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartTable } from "@/components/dashboard/charts/ChartTable";

const ROSE = "#f43f5e";
const AMBER = "#f59e0b";
const EMERALD = "#10b981";
const TONE_COLOR = { hi: ROSE, mid: AMBER, lo: EMERALD } as const;
const TONE_LABEL = { hi: "Erro alto", mid: "Erro médio", lo: "Erro baixo" } as const;
const AXIS_TICK = { fill: "var(--muted-foreground)", fontSize: 11 };
const TOOLTIP_STYLE = {
  backgroundColor: "var(--popover)",
  color: "var(--popover-foreground)",
  border: "1px solid var(--border)",
  borderRadius: 10,
  fontSize: 12,
  padding: "8px 12px",
  boxShadow: "0 12px 28px rgb(0 0 0 / 18%)",
};
const TOOLTIP_TEXT = { color: "var(--popover-foreground)", fontWeight: 600 };

type SimRow = { question_id: string; subject: string | null; is_correct: boolean | null; created_at: string };
type StudyRow = { question_key: string; topic_name: string | null; subject_name: string | null; is_correct: boolean; answered_at: string };

/** Consulta que pode faltar (tabela ou coluna indisponível) sem derrubar a análise. */
async function optional<T>(run: () => Promise<T[]>): Promise<T[]> {
  try {
    return await run();
  } catch {
    return [];
  }
}

async function loadAnswers(userId: string): Promise<AnswerRow[]> {
  const [training, simulator, study] = await Promise.all([
    fetchAllRows<SubjectRow>((from, to) =>
      supabase
        .from("question_training_responses")
        .select("id,question_id,question_source,subject,is_correct,created_at,topic,response_seconds")
        .eq("user_id", userId)
        .order("created_at")
        .order("id")
        .range(from, to),
    ),
    optional(() =>
      fetchAllRows<SimRow>((from, to) =>
        supabase
          .from("simulator_responses")
          .select("question_id,subject,is_correct,created_at")
          .eq("user_id", userId)
          .not("selected_answer", "is", null)
          .not("is_correct", "is", null)
          .order("created_at")
          .range(from, to),
      ),
    ),
    optional(() =>
      fetchAllRows<StudyRow>((from, to) =>
        supabase
          .from("pcac_study_responses")
          .select("question_key,topic_name,subject_name,is_correct,answered_at")
          .eq("user_id", userId)
          .order("answered_at")
          .range(from, to),
      ),
    ),
  ]);

  // Respostas antigas do treino não guardaram o assunto: completa pelo acervo, disciplina a disciplina.
  const bySubject = new Map<string, SubjectRow[]>();
  for (const r of training) bySubject.set(r.subject, [...(bySubject.get(r.subject) ?? []), r]);
  const filled = (
    await Promise.all(
      [...bySubject.entries()].map(async ([subject, rows]) => {
        try {
          return await fillTopics(rows, subject);
        } catch {
          return rows;
        }
      }),
    )
  ).flat();

  const out: AnswerRow[] = [];
  for (const r of filled)
    out.push({
      key: `t:${r.question_id}`,
      subject: normalizeSubject(r.subject),
      topic: r.topic ? topicLabel(r.topic) : null,
      ok: r.is_correct,
      at: r.created_at,
      origin: "treino",
    });
  for (const r of simulator)
    out.push({ key: `t:${r.question_id}`, subject: normalizeSubject(r.subject), topic: null, ok: !!r.is_correct, at: r.created_at, origin: "simulado" });
  for (const r of study)
    out.push({
      key: `k:${r.question_key}`,
      subject: normalizeSubject(r.subject_name),
      topic: r.topic_name ? topicLabel(r.topic_name) : null,
      ok: r.is_correct,
      at: r.answered_at,
      origin: "estudo",
    });
  return out;
}

function ChartCard({
  title,
  description,
  children,
  className,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={className}>
      <CardHeader className="space-y-0 pb-2">
        <CardTitle className="text-sm font-bold">{title}</CardTitle>
        {description && <CardDescription className="text-xs">{description}</CardDescription>}
      </CardHeader>
      <CardContent className="pt-0">{children}</CardContent>
    </Card>
  );
}

const trunc = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

export function ErrorAnalysis({ userId }: { userId: string }) {
  const query = useQuery({
    queryKey: ["error-analysis", userId],
    staleTime: 60_000,
    queryFn: () => loadAnswers(userId),
  });
  const a = React.useMemo(() => (query.data ? analyzeErrors(query.data) : null), [query.data]);

  if (query.isPending)
    return (
      <p role="status" className="flex items-center gap-2 py-6 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Analisando suas respostas…
      </p>
    );
  if (query.isError || !a)
    return (
      <p role="alert" className="py-6 text-sm">
        Não foi possível carregar a análise de erros.{" "}
        <button type="button" className="font-semibold underline underline-offset-4" onClick={() => void query.refetch()}>
          Tentar novamente
        </button>
      </p>
    );
  if (!a.total)
    return (
      <p className="py-6 text-sm text-muted-foreground">
        Ainda não há respostas para analisar. Responda questões no{" "}
        <Link to="/dashboard/question-trainer" className="font-semibold underline underline-offset-4">
          Treinador
        </Link>{" "}
        e esta aba mostra onde você mais erra.
      </p>
    );

  const worst = a.weakestSubjects[0];
  const subjectData = a.bySubject.map((s) => ({ ...s, name: trunc(s.subject, 26), tone: errorTone(s.errorPct) }));
  const topicData = a.weakestTopics.map((t) => ({ ...t, name: trunc(t.topic, 34) }));
  const pieData = [
    { name: "Acertos", value: a.correct, color: EMERALD },
    { name: "Erros", value: a.wrong, color: ROSE },
  ];
  const weeklyData = a.weekly.map((w) => ({ ...w, acertos: w.total - w.wrong }));

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Conta a primeira resposta de cada questão (Treinador, simulados e Área de estudo). Repetir uma questão não
        muda estes números.
      </p>

      <section
        aria-label="Resumo dos erros"
        className="grid grid-cols-2 divide-x divide-y overflow-hidden rounded-xl border bg-card sm:grid-cols-4 sm:divide-y-0"
      >
        <div className="p-3">
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <XCircle className="h-3.5 w-3.5" aria-hidden="true" /> Taxa de erro
          </p>
          <p className="text-2xl font-black tabular-nums" style={{ color: TONE_COLOR[errorTone(a.errorPct)] }}>
            {a.errorPct}%
          </p>
          <p className="text-xs text-muted-foreground">{TONE_LABEL[errorTone(a.errorPct)]}</p>
        </div>
        <div className="p-3">
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Target className="h-3.5 w-3.5" aria-hidden="true" /> Questões analisadas
          </p>
          <p className="text-2xl font-black tabular-nums">{a.total}</p>
          <p className="text-xs text-muted-foreground">
            {a.correct} acertos · {a.wrong} erros
          </p>
        </div>
        <div className="p-3">
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <TrendingDown className="h-3.5 w-3.5" aria-hidden="true" /> Disciplina mais fraca
          </p>
          <p className="truncate text-base font-black" title={worst?.subject}>
            {worst ? worst.subject : "—"}
          </p>
          <p className="text-xs text-muted-foreground">
            {worst ? `${worst.errorPct}% de erro em ${worst.total} questões` : `precisa de ${MIN_SUBJECT_SAMPLE}+ questões`}
          </p>
        </div>
        <div className="p-3">
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" /> Assunto mais fraco
          </p>
          <p className="truncate text-base font-black" title={a.weakestTopics[0]?.topic}>
            {a.weakestTopics[0] ? a.weakestTopics[0].topic : "—"}
          </p>
          <p className="text-xs text-muted-foreground">
            {a.weakestTopics[0]
              ? `${a.weakestTopics[0].errorPct}% de erro em ${a.weakestTopics[0].total} questões`
              : `precisa de ${MIN_TOPIC_SAMPLE}+ questões no assunto`}
          </p>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        <ChartCard
          className="lg:col-span-2"
          title="Percentual de erro por disciplina"
          description="Da mais fraca para a mais forte. A linha tracejada é a sua média geral de erro."
        >
          <div style={{ height: Math.max(180, subjectData.length * 34 + 30) }} role="img" aria-label="Gráfico de barras: percentual de erro por disciplina">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectData} layout="vertical" margin={{ top: 4, right: 36, bottom: 4, left: 4 }}>
                <CartesianGrid horizontal={false} stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis type="number" domain={[0, 100]} tick={AXIS_TICK} tickFormatter={(v: number) => `${v}%`} />
                <YAxis type="category" dataKey="name" width={150} tick={AXIS_TICK} />
                <Tooltip
                  cursor={{ fill: "var(--muted)", opacity: 0.4 }}
                  contentStyle={TOOLTIP_STYLE}
                  labelStyle={TOOLTIP_TEXT}
                  itemStyle={TOOLTIP_TEXT}
                  formatter={(_v, _n, item) => {
                    const p = item.payload as (typeof subjectData)[number];
                    return [`${p.errorPct}% (${p.wrong} erros em ${p.total})`, "Erro"];
                  }}
                  labelFormatter={(_l, items) => (items[0]?.payload as (typeof subjectData)[number] | undefined)?.subject ?? ""}
                />
                <ReferenceLine x={a.errorPct} stroke="var(--muted-foreground)" strokeDasharray="5 4" />
                <Bar dataKey="errorPct" radius={[0, 6, 6, 0]} barSize={18}>
                  {subjectData.map((s) => (
                    <Cell key={s.subject} fill={TONE_COLOR[s.tone]} />
                  ))}
                  <LabelList dataKey="errorPct" position="right" formatter={(v: unknown) => `${String(v)}%`} style={{ fill: "var(--foreground)", fontSize: 11, fontWeight: 700 }} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
            <span><i className="mr-1 inline-block h-2 w-2 rounded-full align-middle" style={{ background: ROSE }} />50% ou mais</span>
            <span><i className="mr-1 inline-block h-2 w-2 rounded-full align-middle" style={{ background: AMBER }} />30% a 49%</span>
            <span><i className="mr-1 inline-block h-2 w-2 rounded-full align-middle" style={{ background: EMERALD }} />abaixo de 30%</span>
          </p>
        </ChartCard>

        <ChartCard title="Acertos × erros" description="Todas as questões analisadas.">
          <div className="relative mx-auto h-[210px] max-w-[260px]" role="img" aria-label={`${a.correct} acertos e ${a.wrong} erros`}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="88%" paddingAngle={2} stroke="none">
                  {pieData.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={TOOLTIP_STYLE} labelStyle={TOOLTIP_TEXT} itemStyle={TOOLTIP_TEXT} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black tabular-nums">{a.errorPct}%</span>
              <span className="text-[11px] text-muted-foreground">de erro</span>
            </div>
          </div>
          <p className="mt-1 text-center text-xs text-muted-foreground">
            <span style={{ color: EMERALD }}>●</span> {a.correct} acertos · <span style={{ color: ROSE }}>●</span> {a.wrong} erros
          </p>
        </ChartCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard
          title="Assuntos em que você mais erra"
          description={`Só assuntos com ${MIN_TOPIC_SAMPLE}+ questões. Erros em vermelho, acertos em verde.`}
        >
          {topicData.length ? (
            <div style={{ height: Math.max(200, topicData.length * 32 + 30) }} role="img" aria-label="Gráfico de barras empilhadas: acertos e erros por assunto">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topicData} layout="vertical" stackOffset="expand" margin={{ top: 4, right: 12, bottom: 4, left: 4 }}>
                  <CartesianGrid horizontal={false} stroke="var(--border)" strokeDasharray="3 3" />
                  <XAxis type="number" tick={AXIS_TICK} tickFormatter={(v: number) => `${Math.round(v * 100)}%`} />
                  <YAxis type="category" dataKey="name" width={170} tick={AXIS_TICK} />
                  <Tooltip
                    cursor={{ fill: "var(--muted)", opacity: 0.4 }}
                    contentStyle={TOOLTIP_STYLE}
                    labelStyle={TOOLTIP_TEXT}
                    itemStyle={TOOLTIP_TEXT}
                    labelFormatter={(_l, items) => {
                      const p = items[0]?.payload as (typeof topicData)[number] | undefined;
                      return p ? `${p.topic} · ${p.subject}` : "";
                    }}
                  />
                  <Bar dataKey="wrong" name="Erros" stackId="a" fill={ROSE} barSize={16} />
                  <Bar dataKey="correct" name="Acertos" stackId="a" fill={EMERALD} barSize={16} radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="py-8 text-center text-xs text-muted-foreground">
              Ainda não há assuntos com {MIN_TOPIC_SAMPLE}+ questões e algum erro. Continue treinando.
            </p>
          )}
        </ChartCard>

        <ChartCard title="Evolução semanal do erro" description="Barras: questões respondidas na semana. Linha: percentual de erro.">
          {a.weekly.length >= 2 ? (
            <div className="h-[260px]" role="img" aria-label="Gráfico: questões por semana e percentual de erro">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={weeklyData} margin={{ top: 8, right: 8, bottom: 4, left: -12 }}>
                  <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
                  <XAxis dataKey="label" tick={AXIS_TICK} />
                  <YAxis yAxisId="n" tick={AXIS_TICK} allowDecimals={false} />
                  <YAxis yAxisId="p" orientation="right" domain={[0, 100]} tick={AXIS_TICK} tickFormatter={(v: number) => `${v}%`} />
                  <Tooltip contentStyle={TOOLTIP_STYLE} labelStyle={TOOLTIP_TEXT} itemStyle={TOOLTIP_TEXT} labelFormatter={(l) => `Semana de ${l}`} />
                  <Bar yAxisId="n" dataKey="total" name="Questões" fill="var(--muted-foreground)" fillOpacity={0.3} radius={[4, 4, 0, 0]} />
                  <Line yAxisId="p" dataKey="errorPct" name="Erro (%)" stroke={ROSE} strokeWidth={2.5} dot={{ r: 3, fill: ROSE }} connectNulls />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="py-8 text-center text-xs text-muted-foreground">
              A evolução aparece quando você tiver respostas em pelo menos duas semanas.
            </p>
          )}
        </ChartCard>
      </div>

      <Card>
        <CardHeader className="space-y-0 pb-2">
          <CardTitle className="text-sm font-bold">Onde reforçar primeiro</CardTitle>
          <CardDescription className="text-xs">As três disciplinas com maior percentual de erro ({MIN_SUBJECT_SAMPLE}+ questões).</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          {a.weakestSubjects.length ? (
            <ul className="divide-y">
              {a.weakestSubjects.map((s) => (
                <li key={s.subject} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2 text-sm">
                  <span className="min-w-0 flex-1 truncate font-semibold" title={s.subject}>{s.subject}</span>
                  <span className="tabular-nums" style={{ color: TONE_COLOR[errorTone(s.errorPct)] }}>
                    <b>{s.errorPct}%</b> de erro
                  </span>
                  <span className="text-xs text-muted-foreground">{s.wrong} erros em {s.total}</span>
                  <Link
                    to="/dashboard/question-trainer"
                    search={disciplinePracticeSearch(s.subject)}
                    className="inline-flex min-h-9 items-center gap-1 text-xs font-bold underline underline-offset-4"
                  >
                    Treinar <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-muted-foreground">Responda {MIN_SUBJECT_SAMPLE}+ questões de uma disciplina para ela entrar nesta lista.</p>
          )}
          {a.unlabeled > 0 && (
            <p className="mt-2 text-[11px] text-muted-foreground">
              {a.unlabeled} resposta(s) sem assunto registrado entram nas disciplinas, mas não nos assuntos.
            </p>
          )}
        </CardContent>
      </Card>

      <details className="rounded-xl border bg-card p-3">
        <summary className="cursor-pointer text-sm font-semibold">Ver os números por disciplina em tabela</summary>
        <div className="mt-2">
          <ChartTable
            caption="Erros por disciplina"
            columns={["Disciplina", "Questões", "Acertos", "Erros", "% de erro"]}
            rows={a.bySubject.map((s) => [s.subject, s.total, s.correct, s.wrong, `${s.errorPct}%`])}
          />
        </div>
      </details>
    </div>
  );
}
