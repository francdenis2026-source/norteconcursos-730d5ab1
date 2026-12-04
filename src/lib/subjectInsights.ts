// Análise de uma disciplina a partir das PRIMEIRAS respostas do aluno, organizada por assunto.
import { topicLabel } from "./studyTopicNames";
export type SubjectRow = {
  id: string;
  question_id: string;
  question_source: string;
  subject: string;
  is_correct: boolean;
  created_at: string;
  topic: string | null;
  response_seconds: number | null;
};

export type TopicLevel = "strong" | "regular" | "weak" | "few";
export type TopicStat = {
  topic: string;
  total: number;
  correct: number;
  wrong: number;
  accuracy: number;
  avgSeconds: number | null;
  level: TopicLevel;
};
export type Insight = { tone: "bad" | "ok" | "info" | "warn"; title: string; text: string };

export const MIN_SAMPLE = 3;
const NO_TOPIC = "Sem assunto registrado";
const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);
const fmtSec = (s: number) => (s >= 90 ? `${Math.round(s / 60)} min` : `${Math.round(s)} s`);

export function analyzeSubject(rows: readonly SubjectRow[]) {
  const sorted = [...rows].sort(
    (a, b) => Date.parse(a.created_at) - Date.parse(b.created_at) || a.id.localeCompare(b.id),
  );
  const total = sorted.length;
  const correct = sorted.filter((r) => r.is_correct).length;
  const accuracy = pct(correct, total);
  const timed = sorted.filter((r) => (r.response_seconds ?? 0) > 0);
  const avgSeconds = timed.length
    ? timed.reduce((s, r) => s + (r.response_seconds ?? 0), 0) / timed.length
    : null;

  const map = new Map<string, { total: number; correct: number; secs: number[] }>();
  for (const r of sorted) {
    const key = topicLabel(r.topic) || NO_TOPIC;
    const t = map.get(key) ?? { total: 0, correct: 0, secs: [] };
    t.total += 1;
    if (r.is_correct) t.correct += 1;
    if ((r.response_seconds ?? 0) > 0) t.secs.push(r.response_seconds as number);
    map.set(key, t);
  }
  const topics: TopicStat[] = [...map.entries()]
    .map(([topic, t]) => {
      const acc = pct(t.correct, t.total);
      const level: TopicLevel =
        t.total < MIN_SAMPLE ? "few" : acc >= 75 ? "strong" : acc < 55 ? "weak" : "regular";
      return {
        topic,
        total: t.total,
        correct: t.correct,
        wrong: t.total - t.correct,
        accuracy: acc,
        avgSeconds: t.secs.length ? t.secs.reduce((a, b) => a + b, 0) / t.secs.length : null,
        level,
      };
    })
    .sort((a, b) => a.accuracy - b.accuracy || b.wrong - a.wrong || b.total - a.total);

  // Tendência: blocos de 10 respostas em ordem cronológica.
  const blocks: number[] = [];
  for (let i = 0; i + 5 <= total; i += 10) {
    const part = sorted.slice(i, i + 10);
    if (part.length >= 5) blocks.push(pct(part.filter((r) => r.is_correct).length, part.length));
  }
  const last10 = sorted.slice(-10);
  const prev = sorted.slice(0, -10);
  const trend =
    total >= 16 && prev.length >= 6
      ? pct(last10.filter((r) => r.is_correct).length, last10.length) -
        pct(prev.filter((r) => r.is_correct).length, prev.length)
      : null;

  const reliable = topics.filter((t) => t.total >= MIN_SAMPLE);
  const weakest = reliable.find((t) => t.accuracy < 75) ?? null;
  const strongest = [...reliable].sort((a, b) => b.accuracy - a.accuracy || b.total - a.total)[0] ?? null;
  const mostErrors = [...topics].sort((a, b) => b.wrong - a.wrong)[0] ?? null;

  const insights: Insight[] = [];
  if (weakest && weakest.topic !== NO_TOPIC)
    insights.push({
      tone: "bad",
      title: "Onde você mais erra",
      text: `${weakest.topic}: ${weakest.accuracy}% de acerto em ${weakest.total} questões (${weakest.wrong} erros). Priorize este assunto.`,
    });
  else if (reliable.length && !weakest)
    insights.push({
      tone: "ok",
      title: "Sem ponto fraco claro",
      text: "Todos os assuntos com amostra mínima estão com 75% ou mais de acerto. Mantenha a revisão.",
    });
  if (strongest && strongest.accuracy >= 75 && strongest !== weakest)
    insights.push({
      tone: "ok",
      title: "Ponto forte",
      text: `${strongest.topic}: ${strongest.accuracy}% em ${strongest.total} questões. Basta revisões espaçadas.`,
    });
  if (mostErrors && mostErrors.wrong >= 3 && mostErrors.topic !== weakest?.topic)
    insights.push({
      tone: "warn",
      title: "Maior volume de erros",
      text: `${mostErrors.topic} concentra ${mostErrors.wrong} dos ${total - correct} erros da disciplina, mesmo com ${mostErrors.accuracy}% de acerto.`,
    });
  if (avgSeconds) {
    const slow = reliable.find(
      (t) => t.avgSeconds && t.avgSeconds > avgSeconds * 1.4 && t.accuracy < accuracy,
    );
    if (slow)
      insights.push({
        tone: "warn",
        title: "Demora e ainda erra",
        text: `Em ${slow.topic} você leva ${fmtSec(slow.avgSeconds as number)} por questão (média ${fmtSec(avgSeconds)}) e acerta ${slow.accuracy}%. Sinal de lacuna de base, não de pressa.`,
      });
    const fast = reliable.find(
      (t) => t.avgSeconds && t.avgSeconds < avgSeconds * 0.7 && t.accuracy < accuracy && t !== slow,
    );
    if (fast)
      insights.push({
        tone: "warn",
        title: "Responde rápido e erra",
        text: `Em ${fast.topic} a média é ${fmtSec(fast.avgSeconds as number)} e o acerto ${fast.accuracy}%. Leia o enunciado com mais calma.`,
      });
  }
  if (trend !== null)
    insights.push({
      tone: trend >= 5 ? "ok" : trend <= -5 ? "bad" : "info",
      title: "Tendência recente",
      text:
        trend >= 5
          ? `Suas últimas 10 respostas estão ${trend} pontos acima do seu histórico nesta disciplina.`
          : trend <= -5
            ? `Suas últimas 10 respostas estão ${Math.abs(trend)} pontos abaixo do seu histórico. Vale revisar a teoria.`
            : "Seu desempenho recente está estável em relação ao histórico.",
    });
  const few = topics.filter((t) => t.level === "few").length;
  if (few)
    insights.push({
      tone: "info",
      title: "Cobertura",
      text: `${few} ${few === 1 ? "assunto tem" : "assuntos têm"} menos de ${MIN_SAMPLE} questões respondidas; ainda é cedo para classificar.`,
    });

  return { total, correct, wrong: total - correct, accuracy, avgSeconds, topics, blocks, trend, weakest, insights };
}
