import React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { acreDateKey } from "@/lib/acreTime";
import { readStudyGoals } from "@/lib/dailyGoal";
import type {
  PerformanceOverview,
  SimulatorActivity,
  TrainingActivity,
} from "@/hooks/usePerformanceOverview";

const EMERALD = "#10b981";
const ROSE = "#f43f5e";
const AMBER = "#f59e0b";
const SKY = "#0ea5e9";
const TEAL = "#0f766e";
const GOLD = "var(--brass)";

const TOOLTIP_STYLE = {
  backgroundColor: "var(--popover)",
  color: "var(--popover-foreground)",
  border: "1px solid var(--border)",
  borderRadius: 10,
  fontSize: 12,
  padding: "8px 12px",
  boxShadow: "0 12px 28px rgb(0 0 0 / 18%)",
};
/* Recharts uses separate inline styles for the tooltip label and each
   value/name row. Without these, dark-mode popovers inherit black text. */
const TOOLTIP_LABEL_STYLE = {
  color: "var(--popover-foreground)",
  fontWeight: 700,
};
const TOOLTIP_ITEM_STYLE = {
  color: "var(--popover-foreground)",
  fontWeight: 600,
};
const AXIS_TICK = { fill: "var(--muted-foreground)", fontSize: 11 };

function ChartCard({
  title,
  description,
  className,
  headerExtra,
  children,
}: {
  title: string;
  description?: string;
  className?: string;
  headerExtra?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Card className={className}>
      <CardHeader className="flex-row items-start justify-between gap-2 pb-2 space-y-0">
        <div>
          <CardTitle className="text-sm font-bold">{title}</CardTitle>
          {description && <CardDescription className="text-xs">{description}</CardDescription>}
        </div>
        {headerExtra}
      </CardHeader>
      <CardContent className="h-[200px] pt-0">{children}</CardContent>
    </Card>
  );
}

function EmptyChart({ message }: { message: string }) {
  return (
    <div className="flex h-full items-center justify-center text-center text-xs text-muted-foreground">
      {message}
    </div>
  );
}

function weekMondayKey(iso: string): string {
  const dt = new Date(`${acreDateKey(new Date(iso))}T00:00:00`);
  const day = dt.getDay();
  dt.setDate(dt.getDate() + ((day === 0 ? -6 : 1) - day));
  return dt.toISOString().slice(0, 10);
}

function dayLabel(key: string): string {
  const [, m, d] = key.split("-");
  return `${d}/${m}`;
}

const MONTH_LABEL = [
  "jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez",
];

export type EvolutionPeriod = "day" | "week" | "month" | "year";
export const EVOLUTION_PERIOD_LABEL: Record<EvolutionPeriod, string> = {
  day: "Dia",
  week: "Semana",
  month: "Mês",
  year: "Ano",
};
export type EvolutionPoint = { label: string; correct: number; wrong: number; accuracy: number | null };

/** Agrega respostas do Treinador por dia, semana, mês ou ano — pro gráfico de evolução
 * (acertos, erros e % de aproveitamento) mostrar se o aluno está avançando ou cometendo
 * muitos erros ao longo do tempo, não só a semana. */
/** Mesma regra do painel e do ranking: só a primeira resposta de cada questão conta.
 * Repetições e reforços são atividade, mas não inflam o contador de questões nem o acerto. */
function firstAnswers(responses: TrainingActivity[]): TrainingActivity[] {
  const seen = new Set<string>();
  return [...responses]
    .sort((a, b) => a.created_at.localeCompare(b.created_at) || a.id.localeCompare(b.id))
    .filter((r) => {
      const key = JSON.stringify([r.question_source, r.question_id]);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

export function buildEvolution(responses: TrainingActivity[], period: EvolutionPeriod): EvolutionPoint[] {
  const keyOf = (iso: string): string => {
    const dateKey = acreDateKey(new Date(iso));
    if (period === "day") return dateKey;
    if (period === "week") return weekMondayKey(iso);
    if (period === "month") return dateKey.slice(0, 7);
    return dateKey.slice(0, 4);
  };
  const byKey = new Map<string, { correct: number; wrong: number }>();
  for (const r of firstAnswers(responses)) {
    const key = keyOf(r.created_at);
    const entry = byKey.get(key) ?? { correct: 0, wrong: 0 };
    if (r.is_correct) entry.correct += 1; else entry.wrong += 1;
    byKey.set(key, entry);
  }

  const labelOf = (key: string): string => {
    if (period === "month") {
      const [, m] = key.split("-");
      return MONTH_LABEL[Number(m) - 1] ?? key;
    }
    if (period === "year") return key;
    return dayLabel(key);
  };

  const todayKey = acreDateKey();
  const cursor = new Date(`${todayKey}T00:00:00`);
  const keys: string[] = [];
  const span = period === "day" ? 14 : period === "week" ? 8 : period === "month" ? 12 : 5;
  if (period === "year") {
    const currentYear = Number(todayKey.slice(0, 4));
    for (let i = span - 1; i >= 0; i--) keys.push(String(currentYear - i));
  } else {
    for (let i = 0; i < span; i++) {
      if (period === "day") keys.unshift(acreDateKey(cursor));
      else if (period === "week") keys.unshift(weekMondayKey(cursor.toISOString()));
      else keys.unshift(`${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}`);
      if (period === "day") cursor.setDate(cursor.getDate() - 1);
      else if (period === "week") cursor.setDate(cursor.getDate() - 7);
      else cursor.setMonth(cursor.getMonth() - 1);
    }
  }

  return keys.map((key) => {
    const entry = byKey.get(key);
    const total = entry ? entry.correct + entry.wrong : 0;
    return {
      label: labelOf(key),
      correct: entry?.correct ?? 0,
      wrong: entry?.wrong ?? 0,
      accuracy: total > 0 ? Math.round(((entry?.correct ?? 0) / total) * 100) : null,
    };
  });
}

const DAYS = 14;

export function PerformanceChartsGrid({ overview }: { overview: PerformanceOverview }) {
  const { trainer, responses, attempts, available } = overview;

  const accuracyData = React.useMemo(() => {
    if (!trainer.totalAnswered) return [];
    const wrong = trainer.totalAnswered - trainer.totalCorrect;
    return [
      { name: "Acertos", value: trainer.totalCorrect },
      { name: "Erros", value: wrong },
    ].filter((d) => d.value > 0);
  }, [trainer.totalAnswered, trainer.totalCorrect]);

  const [evolutionPeriod, setEvolutionPeriod] = React.useState<EvolutionPeriod>("week");
  const evolutionData = React.useMemo(
    () => buildEvolution(responses, evolutionPeriod),
    [responses, evolutionPeriod],
  );

  const subjectData = React.useMemo(
    () =>
      trainer.bySubject
        .filter((s) => s.total > 0)
        .sort((a, b) => b.total - a.total)
        .slice(0, 6)
        .map((s) => ({ subject: s.subject, accuracy: s.accuracy, total: s.total }))
        .sort((a, b) => b.accuracy - a.accuracy),
    [trainer.bySubject],
  );

  const bancaData = React.useMemo(() => buildBancaData(attempts), [attempts]);

  const activityData = React.useMemo(() => buildDailyActivity(responses, DAYS), [responses]);

  const [goal, setGoal] = React.useState(() => readStudyGoals().questionsPerDay);
  React.useEffect(() => {
    const sync = () => setGoal(readStudyGoals().questionsPerDay);
    window.addEventListener("storage", sync);
    window.addEventListener("norte:study-goals", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("norte:study-goals", sync);
    };
  }, []);
  const todayCount = activityData.length ? activityData[activityData.length - 1]!.total : 0;
  const goalPercent = goal > 0 ? Math.min(100, Math.round((todayCount / goal) * 100)) : 0;
  const goalData = [{ name: "meta", value: goalPercent, fill: GOLD }];

  return (
    <div className="performance-charts grid gap-4 xl:grid-cols-4">
      <ChartCard
        title="Acertos x erros"
        description="Treinador, 1ª resposta de cada questão"
        className="xl:col-span-1"
      >
        {!available.training || accuracyData.length === 0 ? (
          <EmptyChart message="Responda questões no Treinador para ver este gráfico." />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={accuracyData}
                dataKey="value"
                nameKey="name"
                innerRadius="62%"
                outerRadius="90%"
                paddingAngle={2}
                strokeWidth={0}
              >
                {accuracyData.map((d) => (
                  <Cell key={d.name} fill={d.name === "Acertos" ? EMERALD : ROSE} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={TOOLTIP_STYLE}
                labelStyle={TOOLTIP_LABEL_STYLE}
                itemStyle={TOOLTIP_ITEM_STYLE}
                formatter={(value) => [
                  `${Number(value ?? 0)} questões`,
                  String(name ?? ""),
                ]}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
        <p className="-mt-[108px] text-center text-xl font-black">
          {trainer.totalAnswered ? `${trainer.accuracy}%` : ""}
        </p>
      </ChartCard>

      <ChartCard
        title="Evolução do desempenho"
        description="Acertos, erros e aproveitamento no Treinador"
        className="xl:col-span-2"
        headerExtra={
          <div className="flex gap-1" role="group" aria-label="Período da evolução">
            {(Object.keys(EVOLUTION_PERIOD_LABEL) as EvolutionPeriod[]).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setEvolutionPeriod(p)}
                aria-pressed={evolutionPeriod === p}
                className={cn(
                  "rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors",
                  evolutionPeriod === p
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted",
                )}
              >
                {EVOLUTION_PERIOD_LABEL[p]}
              </button>
            ))}
          </div>
        }
      >
        {!available.training || evolutionData.every((d) => d.accuracy === null) ? (
          <EmptyChart message="Responda questões no Treinador pra ver sua evolução aqui." />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              key={evolutionPeriod}
              data={evolutionData}
              margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
            >
              <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
              <XAxis dataKey="label" tick={AXIS_TICK} axisLine={false} tickLine={false} />
              <YAxis yAxisId="count" tick={AXIS_TICK} axisLine={false} tickLine={false} width={28} allowDecimals={false} />
              <YAxis
                yAxisId="pct"
                orientation="right"
                tick={AXIS_TICK}
                axisLine={false}
                tickLine={false}
                domain={[0, 100]}
                tickFormatter={(v) => `${v}%`}
                width={36}
              />
              <Tooltip
                contentStyle={TOOLTIP_STYLE}
                labelStyle={TOOLTIP_LABEL_STYLE}
                itemStyle={TOOLTIP_ITEM_STYLE}
                formatter={(value, name) =>
                  name === "Aproveitamento"
                    ? [value == null ? "sem dados" : `${Number(value)}%`, name]
                    : [`${Number(value ?? 0)} questões`, name]
                }
              />
              <Legend
                wrapperStyle={{ fontSize: 11 }}
                formatter={(value) => <span style={{ color: "var(--foreground)" }}>{value}</span>}
              />
              <Bar yAxisId="count" dataKey="correct" name="Acertos" stackId="r" fill={EMERALD} radius={[3, 3, 0, 0]} animationDuration={600} />
              <Bar yAxisId="count" dataKey="wrong" name="Erros" stackId="r" fill={ROSE} radius={[3, 3, 0, 0]} animationDuration={600} />
              <Line
                yAxisId="pct"
                type="monotone"
                dataKey="accuracy"
                name="Aproveitamento"
                stroke={GOLD}
                strokeWidth={2.5}
                dot={{ r: 3 }}
                connectNulls
                animationDuration={600}
              />
            </ComposedChart>
          </ResponsiveContainer>
        )}
      </ChartCard>

      <ChartCard
        title="Meta diária"
        description={`${todayCount}/${goal} questões novas hoje (1ª resposta)`}
        className="xl:col-span-1"
      >
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            data={goalData}
            innerRadius="62%"
            outerRadius="90%"
            startAngle={90}
            endAngle={-270}
          >
            <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
            <RadialBar dataKey="value" cornerRadius={8} background={{ fill: "var(--muted)" }} />
          </RadialBarChart>
        </ResponsiveContainer>
        <p className="-mt-[108px] text-center text-xl font-black">{goalPercent}%</p>
      </ChartCard>

      <ChartCard
        title="Desempenho por disciplina"
        description="Disciplinas com mais questões respondidas no Treinador"
        className="xl:col-span-2"
      >
        {!available.training || subjectData.length === 0 ? (
          <EmptyChart message="Responda questões no Treinador para ver este gráfico." />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={subjectData.slice(0, 8)}
              layout="vertical"
              margin={{ top: 4, right: 16, left: 0, bottom: 0 }}
            >
              <CartesianGrid horizontal={false} stroke="var(--border)" strokeDasharray="3 3" />
              <XAxis
                type="number"
                domain={[0, 100]}
                tick={AXIS_TICK}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${v}%`}
              />
              <YAxis
                type="category"
                dataKey="subject"
                tick={AXIS_TICK}
                axisLine={false}
                tickLine={false}
                width={132}
                tickFormatter={(v: string) => (v.length > 18 ? `${v.slice(0, 17)}…` : v)}
              />
              <Tooltip
                contentStyle={TOOLTIP_STYLE}
                labelStyle={TOOLTIP_LABEL_STYLE}
                itemStyle={TOOLTIP_ITEM_STYLE}
                formatter={(value, _n, p) => [
                  `${Number(value ?? 0)}% (${(p.payload as { total?: number } | undefined)?.total ?? 0} questões)`,
                  "Aproveitamento",
                ]}
              />
              <Bar dataKey="accuracy" radius={[0, 6, 6, 0]} barSize={12}>
                {subjectData.slice(0, 8).map((d) => (
                  <Cell
                    key={d.subject}
                    fill={d.accuracy < 50 ? ROSE : d.accuracy < 75 ? AMBER : EMERALD}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </ChartCard>

      <ChartCard
        title="Desempenho por banca/concurso"
        description="Aproveitamento médio dos simulados filtrados por concurso"
        className="xl:col-span-2"
      >
        {!available.simulators || bancaData.length === 0 ? (
          <EmptyChart message="Faça simulados filtrando por um concurso para ver este gráfico." />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={bancaData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
              <XAxis
                dataKey="label"
                tick={AXIS_TICK}
                axisLine={false}
                tickLine={false}
                interval={0}
                tickFormatter={(v: string) => (v.length > 12 ? `${v.slice(0, 11)}…` : v)}
              />
              <YAxis
                tick={AXIS_TICK}
                axisLine={false}
                tickLine={false}
                domain={[0, 100]}
                tickFormatter={(v) => `${v}%`}
                width={36}
              />
              <Tooltip
                contentStyle={TOOLTIP_STYLE}
                labelStyle={TOOLTIP_LABEL_STYLE}
                itemStyle={TOOLTIP_ITEM_STYLE}
                formatter={(value, _n, p) => {
                  const payload = p.payload as { count?: number; label?: string } | undefined;
                  const count = payload?.count ?? 0;
                  return [
                    `${Number(value ?? 0)}% · ${count} simulado${count === 1 ? "" : "s"}`,
                    String(payload?.label ?? ""),
                  ];
                }}
              />
              <Bar dataKey="accuracy" radius={[6, 6, 0, 0]} barSize={28} fill={SKY}>
                {bancaData.map((d, i) => (
                  <Cell key={d.label} fill={i % 2 === 0 ? SKY : TEAL} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </ChartCard>
    </div>
  );
}

function buildDailyActivity(responses: TrainingActivity[], days: number) {
  const byDay = new Map<string, number>();
  for (const r of firstAnswers(responses)) {
    const key = acreDateKey(new Date(r.created_at));
    byDay.set(key, (byDay.get(key) ?? 0) + 1);
  }
  const keys: string[] = [];
  const cursor = new Date(`${acreDateKey()}T00:00:00`);
  for (let i = 0; i < days; i++) {
    keys.unshift(cursor.toISOString().slice(0, 10));
    cursor.setDate(cursor.getDate() - 1);
  }
  return keys.map((key) => ({ label: dayLabel(key), total: byDay.get(key) ?? 0 }));
}

function buildBancaData(attempts: SimulatorActivity[]) {
  const byBanca = new Map<string, { sum: number; count: number }>();
  for (const a of attempts) {
    const label = a.contest_filter?.trim();
    if (!label) continue;
    const entry = byBanca.get(label) ?? { sum: 0, count: 0 };
    entry.sum += a.accuracy;
    entry.count += 1;
    byBanca.set(label, entry);
  }
  return Array.from(byBanca.entries())
    .map(([label, { sum, count }]) => ({
      label,
      count,
      accuracy: Math.round(sum / count),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);
}

