import * as React from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { AlertTriangle, ArrowRight, ChevronDown, Loader2, Target, TrendingDown, XCircle } from "lucide-react";
import { Bar, CartesianGrid, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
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

/** Seção retrátil: cabeçalho com resumo de uma linha, abre e fecha com transição suave. */
function Section({
  title,
  hint,
  defaultOpen = false,
  children,
}: {
  title: string;
  hint?: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  return (
    <details open={defaultOpen} className="group overflow-hidden rounded-xl border bg-card">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 px-3.5 py-2 transition-colors hover:bg-muted/40 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold leading-tight">{title}</span>
          {hint && <span className="block truncate text-xs text-muted-foreground">{hint}</span>}
        </span>
        <ChevronDown
          className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-out group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="border-t px-3.5 py-3">{children}</div>
    </details>
  );
}

function Kpi({
  icon,
  label,
  value,
  sub,
  color,
  title,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
  sub: React.ReactNode;
  color?: string | undefined;
  title?: string | undefined;
}) {
  return (
    <div className="ea-kpi min-w-0 px-3.5 py-2.5">
      <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {icon} {label}
      </p>
      <p className="mt-0.5 truncate text-lg font-semibold leading-tight tabular-nums" style={color ? { color } : undefined} title={title}>
        {value}
      </p>
      <p className="truncate text-xs text-muted-foreground">{sub}</p>
    </div>
  );
}

/** Linha de ranking: nome, barra fina colorida pelo nível de erro e números alinhados à direita. */
function RankRow({ name, pct, wrong, total, mean }: { name: string; pct: number; wrong: number; total: number; mean?: number }) {
  const color = TONE_COLOR[errorTone(pct)];
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 py-1.5 sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)_auto]">
      <span className="truncate text-[13px] font-medium" title={name}>{name}</span>
      <span className="col-span-2 order-3 relative h-1.5 overflow-hidden rounded-full bg-muted sm:order-none sm:col-span-1" aria-hidden="true">
        <span className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${Math.max(2, pct)}%`, background: color }} />
        {mean !== undefined && <span className="absolute inset-y-0 w-px bg-foreground/50" style={{ left: `${mean}%` }} />}
      </span>
      <span className="whitespace-nowrap text-right text-xs tabular-nums text-muted-foreground">
        <b className="font-semibold" style={{ color }}>{pct}%</b> · {wrong}/{total}
      </span>
    </li>
  );
}

export function ErrorAnalysis({ userId }: { userId: string }) {
  const query = useQuery({
    queryKey: ["error-analysis", userId],
    staleTime: 60_000,
    queryFn: () => loadAnswers(userId),
  });
  const a = React.useMemo(() => (query.data ? analyzeErrors(query.data) : null), [query.data]);
  const [allSubjects, setAllSubjects] = React.useState(false);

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
  const topic0 = a.weakestTopics[0];
  const tone = errorTone(a.errorPct);
  const visibleSubjects = allSubjects ? a.bySubject : a.bySubject.slice(0, 5);
  const weeklyData = a.weekly.map((w) => ({ ...w, acertos: w.total - w.wrong }));
  const R = 20;
  const C = 2 * Math.PI * R;

  return (
    <div className="mx-auto w-full max-w-4xl space-y-3">
      <p className="text-xs leading-relaxed text-muted-foreground">
        Conta a primeira resposta de cada questão (Treinador, simulados e Área de estudo). Repetir uma questão não muda estes números.
      </p>

      <section aria-label="Resumo dos erros" className="grid grid-cols-2 divide-x divide-y overflow-hidden rounded-xl border bg-card lg:grid-cols-4 lg:divide-y-0">
        <div className="flex items-center gap-3 px-3.5 py-2.5">
          <svg viewBox="0 0 50 50" className="h-11 w-11 shrink-0 -rotate-90" role="img" aria-label={`${a.correct} acertos e ${a.wrong} erros`}>
            <circle cx="25" cy="25" r={R} fill="none" stroke={EMERALD} strokeWidth="6" opacity="0.85" />
            <circle
              cx="25" cy="25" r={R} fill="none" stroke={ROSE} strokeWidth="6" strokeLinecap="butt"
              strokeDasharray={`${(a.errorPct / 100) * C} ${C}`}
            />
          </svg>
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              <XCircle className="h-3.5 w-3.5" aria-hidden="true" /> Taxa de erro
            </p>
            <p className="text-lg font-semibold leading-tight tabular-nums" style={{ color: TONE_COLOR[tone] }}>{a.errorPct}%</p>
            <p className="truncate text-xs text-muted-foreground">{TONE_LABEL[tone]}</p>
          </div>
        </div>
        <Kpi
          icon={<Target className="h-3.5 w-3.5" aria-hidden="true" />}
          label="Analisadas"
          value={a.total}
          sub={`${a.correct} acertos · ${a.wrong} erros`}
        />
        <Kpi
          icon={<TrendingDown className="h-3.5 w-3.5" aria-hidden="true" />}
          label="Disciplina fraca"
          value={worst ? worst.subject : "—"}
          title={worst?.subject}
          sub={worst ? `${worst.errorPct}% de erro em ${worst.total}` : `precisa de ${MIN_SUBJECT_SAMPLE}+ questões`}
        />
        <Kpi
          icon={<AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />}
          label="Assunto fraco"
          value={topic0 ? topic0.topic : "—"}
          title={topic0?.topic}
          sub={topic0 ? `${topic0.errorPct}% de erro em ${topic0.total}` : `precisa de ${MIN_TOPIC_SAMPLE}+ no assunto`}
        />
      </section>

      <Section
        defaultOpen
        title="Onde reforçar primeiro"
        hint={a.weakestSubjects.length ? a.weakestSubjects.map((s) => s.subject).join(" · ") : `Responda ${MIN_SUBJECT_SAMPLE}+ questões de uma disciplina`}
      >
        {a.weakestSubjects.length ? (
          <ul className="divide-y">
            {a.weakestSubjects.map((s) => (
              <li key={s.subject} className="flex items-center gap-3 py-1.5 text-[13px]">
                <span className="min-w-0 flex-1 truncate font-medium" title={s.subject}>{s.subject}</span>
                <span className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">
                  <b className="font-semibold" style={{ color: TONE_COLOR[errorTone(s.errorPct)] }}>{s.errorPct}%</b> · {s.wrong}/{s.total}
                </span>
                <Link
                  to="/dashboard/question-trainer"
                  search={disciplinePracticeSearch(s.subject)}
                  className="inline-flex min-h-9 items-center gap-1 rounded-md px-2 text-xs font-semibold text-primary hover:bg-muted"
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
            {a.unlabeled} {a.unlabeled === 1 ? "resposta sem assunto registrado entra" : "respostas sem assunto registrado entram"} nas disciplinas, mas não nos assuntos.
          </p>
        )}
      </Section>

      <Section
        defaultOpen
        title="Erro por disciplina"
        hint={`${a.bySubject.length} ${a.bySubject.length === 1 ? "disciplina" : "disciplinas"} · média geral ${a.errorPct}% (traço fino)`}
      >
        <ul className="divide-y">
          {visibleSubjects.map((s) => (
            <RankRow key={s.subject} name={s.subject} pct={s.errorPct} wrong={s.wrong} total={s.total} mean={a.errorPct} />
          ))}
        </ul>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <p className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
            <span><i className="mr-1 inline-block h-2 w-2 rounded-full align-middle" style={{ background: ROSE }} />50% ou mais</span>
            <span><i className="mr-1 inline-block h-2 w-2 rounded-full align-middle" style={{ background: AMBER }} />30% a 49%</span>
            <span><i className="mr-1 inline-block h-2 w-2 rounded-full align-middle" style={{ background: EMERALD }} />abaixo de 30%</span>
          </p>
          {a.bySubject.length > 5 && (
            <button
              type="button"
              onClick={() => setAllSubjects((v) => !v)}
              className="min-h-9 rounded-md px-2 text-xs font-semibold text-primary hover:bg-muted"
              aria-expanded={allSubjects}
            >
              {allSubjects ? "Mostrar menos" : `Ver todas (${a.bySubject.length})`}
            </button>
          )}
        </div>
      </Section>

      <Section
        title="Assuntos em que você mais erra"
        hint={a.weakestTopics.length ? `${a.weakestTopics.length} ${a.weakestTopics.length === 1 ? "assunto" : "assuntos"} com ${MIN_TOPIC_SAMPLE}+ questões` : `Nenhum assunto com ${MIN_TOPIC_SAMPLE}+ questões ainda`}
      >
        {a.weakestTopics.length ? (
          <ul className="divide-y">
            {a.weakestTopics.map((t) => (
              <li key={`${t.subject}:${t.topic}`}>
                <RankRow name={t.topic} pct={t.errorPct} wrong={t.wrong} total={t.total} />
                <p className="-mt-0.5 truncate pb-1 text-[11px] text-muted-foreground">{t.subject}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-2 text-center text-xs text-muted-foreground">
            Ainda não há assuntos com {MIN_TOPIC_SAMPLE}+ questões e algum erro. Continue treinando.
          </p>
        )}
      </Section>

      <Section
        title="Evolução semanal do erro"
        hint={a.weekly.length >= 2 ? "Barras: questões por semana · linha: % de erro" : "Aparece com respostas em duas semanas"}
      >
        {a.weekly.length >= 2 ? (
          <div className="h-[190px]" role="img" aria-label="Gráfico: questões por semana e percentual de erro">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={weeklyData} margin={{ top: 6, right: 4, bottom: 0, left: -16 }}>
                <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis dataKey="label" tick={AXIS_TICK} />
                <YAxis yAxisId="n" tick={AXIS_TICK} allowDecimals={false} />
                <YAxis yAxisId="p" orientation="right" domain={[0, 100]} tick={AXIS_TICK} tickFormatter={(v: number) => `${v}%`} />
                <Tooltip contentStyle={TOOLTIP_STYLE} labelStyle={TOOLTIP_TEXT} itemStyle={TOOLTIP_TEXT} labelFormatter={(l) => `Semana de ${l}`} />
                <Bar yAxisId="n" dataKey="total" name="Questões" fill="var(--muted-foreground)" fillOpacity={0.3} radius={[4, 4, 0, 0]} />
                <Line yAxisId="p" dataKey="errorPct" name="Erro (%)" stroke={ROSE} strokeWidth={2} dot={{ r: 2.5, fill: ROSE }} connectNulls />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="py-2 text-center text-xs text-muted-foreground">A evolução aparece quando você tiver respostas em pelo menos duas semanas.</p>
        )}
      </Section>

      <Section title="Números por disciplina em tabela" hint="Para conferir ou copiar">
        <ChartTable
          caption="Erros por disciplina"
          columns={["Disciplina", "Questões", "Acertos", "Erros", "% de erro"]}
          rows={a.bySubject.map((s) => [s.subject, s.total, s.correct, s.wrong, `${s.errorPct}%`])}
        />
      </Section>
    </div>
  );
}
