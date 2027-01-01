import { fetchAllRows } from "@/lib/catalog";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  fallbackDifficulty,
  historicalErrorSummary,
  performanceSourceResults,
} from "@/lib/performanceAnalysis";
import { canonicalSubject } from "@/lib/subjects";
import { topicLabel } from "@/lib/studyTopicNames";
import { levelProgress } from "@/lib/rankingPage";
import { MIN_ITEMS_FOR_SIGNAL } from "@/lib/weakPoints";

export interface SubjectAccuracy {
  subject: string;
  correct: number;
  total: number;
  accuracy: number;
  avgSeconds: number;
}

export interface DifficultyStat {
  subject: string;
  topic: string;
  answered: number;
  correct: number;
  accuracy: number;
  avgSeconds: number;
  medianSeconds: number;
  difficultyScore: number;
}

export interface PerformanceOverview {
  warnings: string[];
  available: {
    training: boolean;
    simulators: boolean;
    reviews: boolean;
    streak: boolean;
    rank: boolean;
  };
  updatedAt: string;
  trainer: {
    totalAnswered: number;
    totalCorrect: number;
    accuracy: number;
    avgSeconds: number;
    bySubject: SubjectAccuracy[];
  };
  difficulty: DifficultyStat[];
  simulators: {
    count: number;
    avgAccuracy: number;
    bestAccuracy: number;
    lastAccuracy: number | null;
    totalDurationSeconds: number;
  };
  errors: {
    pendente: number;
    revisado: number;
    dominado: number;
    total: number;
  };
  streak: {
    current: number;
    longest: number;
  };
  rank: {
    totalPoints: number;
    stars: number;
    levelName: string;
  } | null;
  responses: TrainingActivity[];
  attempts: SimulatorActivity[];
}

export interface TrainingActivity {
  id: string;
  question_id: string;
  question_source: string;
  subject: string;
  is_correct: boolean;
  response_seconds: number;
  selected_answer: string;
  official_answer: string;
  created_at: string;
}
export interface MaterialPracticeActivity {
  id: string;
  material_id: string;
  item_index: number;
  is_correct: boolean;
  response_seconds: number;
  selected_answer: string;
  created_at: string;
}
export interface SimulatorResponseActivity {
  id: string;
  question_id: string;
  question_source: string;
  subject: string;
  is_correct: boolean;
  created_at: string;
}
export interface SimulatorActivity {
  id: string;
  title: string;
  total_questions: number;
  correct_answers: number;
  wrong_answers: number;
  blank_answers: number;
  accuracy: number;
  duration_seconds: number;
  finished_at: string;
  contest_filter: string | null;
}

export function usePerformanceOverview(userId: string | undefined, enabled: boolean) {
  const [data, setData] = useState<PerformanceOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [loadedFor, setLoadedFor] = useState<string>();
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    if (!enabled || !userId) {
      setData(null);
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    setError(false);
    (async () => {
      try {
        const results = await Promise.allSettled([
          fetchAllRows<TrainingActivity>((from, to) =>
            supabase
              .from("question_training_responses")
              .select(
                "id,question_id,question_source,subject,is_correct,response_seconds,selected_answer,official_answer,created_at",
              )
              .eq("user_id", userId)
              .order("created_at")
              .order("id")
              .range(from, to),
          ),
          fetchAllRows<SimulatorActivity>((from, to) =>
            supabase
              .from("simulator_attempts")
              .select(
                "id,title,total_questions,correct_answers,wrong_answers,blank_answers,accuracy,duration_seconds,finished_at,contest_filter",
              )
              .eq("user_id", userId)
              .order("finished_at", { ascending: false })
              .order("id")
              .range(from, to),
          ),
          fetchAllRows<{ question_id: string; question_source: string; status: string }>(
            (from, to) =>
              supabase
                .from("question_error_reviews")
                .select("question_id,question_source,status")
                .eq("user_id", userId)
                .order("question_id")
                .order("question_source")
                .range(from, to),
          ),
          supabase
            .from("user_streaks")
            .select("current_streak,longest_streak")
            .eq("user_id", userId)
            .maybeSingle(),
          // Fonte canônica dos pontos: a mesma RPC do painel, do histórico e do ranking.
          // A tabela user_rank_profiles ficava desatualizada (ex.: "Aspirante, 0 pts"
          // enquanto o ranking mostrava 1.109 pts) e não deve alimentar esta tela.
          supabase
            .rpc("my_rank_summary", { _period: "all", _metric: "points" })
            .maybeSingle(),
          supabase.rpc("my_difficulty_analysis"),
          // material_practice_responses não guarda disciplina/assunto (ver study_materials abaixo);
          // também não tem official_answer.
          fetchAllRows<MaterialPracticeActivity>((from, to) =>
            supabase
              .from("material_practice_responses")
              .select("id,material_id,item_index,is_correct,response_seconds,selected_answer,created_at")
              .eq("user_id", userId)
              .order("created_at")
              .order("id")
              .range(from, to),
          ),
          // Erros cometidos só no simulado tinham o detalhe por questão gravado (simulator_responses),
          // mas ficavam de fora do diagnóstico por disciplina/assunto mais visível do app.
          fetchAllRows<SimulatorResponseActivity>((from, to) =>
            supabase
              .from("simulator_responses")
              .select("id,question_id,question_source,subject,is_correct,created_at")
              .eq("user_id", userId)
              .not("is_correct", "is", null)
              .order("created_at")
              .order("id")
              .range(from, to),
          ),
        ]);
        if (!active) return;

        const state = performanceSourceResults(results.slice(0, 6));
        const materialResult = results[6];
        const materialAvailable =
          materialResult?.status === "fulfilled" &&
          !(materialResult.value as { error?: unknown } | null)?.error;
        const materialRows = materialAvailable
          ? (materialResult.value as MaterialPracticeActivity[])
          : [];
        if (!materialAvailable) {
          state.warnings.push("Exercícios da Biblioteca: histórico indisponível nesta atualização.");
        }
        // material_practice_responses não guarda disciplina: busca em study_materials pelos
        // material_id usados (material removido depois de respondido cai no rótulo de reserva).
        const materialIds = [...new Set(materialRows.map((row) => row.material_id))];
        const materialSubjectById = new Map<string, string>();
        if (materialIds.length) {
          const { data: materials } = await supabase
            .from("study_materials")
            .select("id,discipline")
            .in("id", materialIds);
          for (const m of materials ?? []) materialSubjectById.set(m.id, m.discipline);
        }
        const simulatorResponsesResult = results[7];
        const simulatorResponsesAvailable =
          simulatorResponsesResult?.status === "fulfilled" &&
          !(simulatorResponsesResult.value as { error?: unknown } | null)?.error;
        const simulatorResponseRows = simulatorResponsesAvailable
          ? (simulatorResponsesResult.value as SimulatorResponseActivity[])
          : [];
        state.available.training = state.available.training || materialAvailable;
        const responsesRes = [
          ...(state.values[0] as TrainingActivity[]),
          ...materialRows.map((row): TrainingActivity => ({
            id: row.id,
            question_id: `${row.material_id}:${row.item_index}`,
            question_source: "material",
            subject: materialSubjectById.get(row.material_id) ?? "Biblioteca",
            is_correct: row.is_correct,
            response_seconds: row.response_seconds,
            selected_answer: row.selected_answer,
            official_answer: "",
            created_at: row.created_at,
          })),
          // Resposta do simulado conta pro diagnóstico por disciplina/assunto (não pro ranking/pontos,
          // que continuam só pelo simulator_attempts agregado). Sem response_seconds: não distorce a
          // média de tempo por questão do Treinador.
          ...simulatorResponseRows.map((row): TrainingActivity => ({
            id: row.id,
            question_id: row.question_id,
            // Prefixo próprio: sem tempo de resposta gravado (não entra na média de tempo) e
            // sem risco de colidir na deduplicação com a mesma questão respondida no Treinador.
            question_source: `simulado:${row.question_source}`,
            subject: row.subject,
            is_correct: row.is_correct,
            response_seconds: 0,
            selected_answer: "",
            official_answer: "",
            created_at: row.created_at,
          })),
        ].sort((a, b) => a.created_at.localeCompare(b.created_at) || a.id.localeCompare(b.id));
        const attemptsRes = state.values[1] as SimulatorActivity[];
        const reviewsRes = state.values[2] as {
          question_id: string;
          question_source: string;
          status: string;
        }[];
        const streakRes = {
          data: state.values[3] as { current_streak: number; longest_streak: number } | null,
        };
        const rankRes = {
          data: state.values[4] as {
            total_points: number;
            level_name: string | null;
          } | null,
        };
        const difficultyRes = { data: state.values[5] };
        if (!state.available.training && !state.available.simulators) setError(true);
        const seen = new Set<string>();
        const responses = responsesRes.filter((r) => {
          const key = JSON.stringify([r.question_source, r.question_id]);
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });
        // Resposta do simulado (prefixo "simulado:") não tem tempo gravado: conta pro acerto/total,
        // mas fica fora da média de tempo por questão (timedTotal), que senão cairia sem motivo real.
        const bySubjectMap = new Map<
          string,
          { correct: number; total: number; seconds: number; timedTotal: number }
        >();
        let totalCorrect = 0;
        let totalSeconds = 0;
        let timedTotal = 0;
        for (const r of responses) {
          const key = canonicalSubject(r.subject);
          const entry = bySubjectMap.get(key) ?? { correct: 0, total: 0, seconds: 0, timedTotal: 0 };
          entry.total += 1;
          if (r.is_correct) {
            entry.correct += 1;
            totalCorrect += 1;
          }
          const timed = !r.question_source.startsWith("simulado:");
          if (timed) {
            // Respostas antigas, gravadas quando o cronômetro contava também o tempo parado, podem ter
            // valores absurdos; limitar a 15 minutos evita distorcer a média de tempo por questão.
            const secs = Math.max(0, Math.min(r.response_seconds ?? 0, 900));
            entry.seconds += secs;
            entry.timedTotal += 1;
            totalSeconds += secs;
            timedTotal += 1;
          }
          bySubjectMap.set(key, entry);
        }
        const bySubject: SubjectAccuracy[] = Array.from(bySubjectMap.entries())
          .map(([subject, { correct, total, seconds, timedTotal: subjectTimedTotal }]) => ({
            subject,
            correct,
            total,
            accuracy: total ? Math.round((correct / total) * 100) : 0,
            avgSeconds: subjectTimedTotal ? Math.round(seconds / subjectTimedTotal) : 0,
          }))
          .sort((a, b) => a.accuracy - b.accuracy);

        const attempts = attemptsRes;
        const errors = historicalErrorSummary(responses, reviewsRes);
        state.available.reviews = state.available.reviews && state.available.training;

        if (!active) return;
        setData({
          warnings: state.warnings,
          available: state.available,
          updatedAt: new Date().toISOString(),
          trainer: {
            totalAnswered: responses.length,
            totalCorrect,
            accuracy: responses.length ? Math.round((totalCorrect / responses.length) * 100) : 0,
            avgSeconds: timedTotal ? Math.round(totalSeconds / timedTotal) : 0,
            bySubject,
          },
          difficulty: mergeDifficulty(
            state.difficultyAvailable
              ? (
                (difficultyRes.data ?? []) as {
                  subject: string;
                  topic: string;
                  answered: number;
                  correct: number;
                  accuracy: number;
                  avg_seconds: number;
                  median_seconds: number;
                  difficulty_score: number;
                }[]
              ).map((row) => ({
                subject: canonicalSubject(row.subject),
                topic: topicLabel(row.topic),
                answered: row.answered,
                correct: row.correct,
                accuracy: row.accuracy,
                avgSeconds: row.avg_seconds,
                medianSeconds: row.median_seconds,
                difficultyScore: row.difficulty_score,
                }))
              : fallbackDifficulty(responses),
          ),
          simulators: {
            count: attempts.length,
            avgAccuracy: attempts.length
              ? Math.round(attempts.reduce((s, a) => s + a.accuracy, 0) / attempts.length)
              : 0,
            bestAccuracy: attempts.length
              ? Math.round(Math.max(...attempts.map((a) => a.accuracy)))
              : 0,
            lastAccuracy: attempts.length ? Math.round(attempts[0]!.accuracy) : null,
            totalDurationSeconds: attempts.reduce((s, a) => s + (a.duration_seconds ?? 0), 0),
          },
          errors,
          streak: {
            current: streakRes.data?.current_streak ?? 0,
            longest: streakRes.data?.longest_streak ?? 0,
          },
          rank: rankRes.data
            ? {
                totalPoints: rankRes.data.total_points,
                stars: levelProgress(rankRes.data.total_points).stars,
                levelName:
                  rankRes.data.level_name || levelProgress(rankRes.data.total_points).name,
              }
            : null,
          responses: responsesRes,
          attempts,
        });
      } catch (cause) {
        if (active) {
          setData(null);
          setError(true);
        }
      } finally {
        if (active) {
          setLoadedFor(userId);
          setLoading(false);
        }
      }
    })();
    return () => {
      active = false;
    };
  }, [userId, enabled, revision]);

  useEffect(() => {
    if (!enabled || !userId) return;
    const refresh = () => {
      if (document.visibilityState !== "hidden") setRevision((n) => n + 1);
    };
    const timer = window.setInterval(refresh, 30_000);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [userId, enabled]);

  return {
    data: loadedFor === userId ? data : null,
    loading: loading || (enabled && loadedFor !== userId),
    error: loadedFor === userId && error,
    retry: () => setRevision((n) => n + 1),
  };
}


/** A RPC pode devolver a mesma disciplina/assunto com grafias diferentes
 * (ex.: "Informática" e "Noções de Informática", assunto "ti_seg"): depois de
 * canonizar os nomes, linhas iguais são somadas para não duplicar na tela. */
function mergeDifficulty(rows: DifficultyStat[]): DifficultyStat[] {
  const groups = new Map<string, DifficultyStat & { correct: number }>();
  for (const row of rows) {
    const key = JSON.stringify([row.subject, row.topic]);
    const correct = Math.round((row.accuracy / 100) * row.answered);
    const cur = groups.get(key);
    if (!cur) {
      groups.set(key, { ...row, correct });
      continue;
    }
    const answered = cur.answered + row.answered;
    const weighted = (a: number, b: number) =>
      answered ? Math.round((a * cur.answered + b * row.answered) / answered) : 0;
    cur.avgSeconds = weighted(cur.avgSeconds, row.avgSeconds);
    cur.medianSeconds = weighted(cur.medianSeconds, row.medianSeconds);
    cur.difficultyScore = weighted(cur.difficultyScore, row.difficultyScore);
    cur.correct += correct;
    cur.answered = answered;
    cur.accuracy = answered ? Math.round((cur.correct / answered) * 100) : 0;
  }
  return [...groups.values()]
    .sort((a, b) => b.difficultyScore - a.difficultyScore || b.answered - a.answered);
}

export { MIN_ITEMS_FOR_SIGNAL };
