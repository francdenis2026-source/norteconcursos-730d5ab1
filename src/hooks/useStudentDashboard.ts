import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { acreDateKey } from "@/lib/acreTime";
import { fetchAllRows } from "@/lib/catalog";
import { readOptionalTable } from "@/lib/optionalTable";
import { MockService } from "@/services/mockService";
import {
  recentReading,
  type TrainingRecord,
  type ReinforcementRecord,
  type ActivityRecord,
  type DashboardPlan,
} from "@/lib/studentDashboard";
import type { TopicProgress } from "@/lib/cronograma";

// Passo 4: os históricos (treino, reforço, sessões) vêm agregados do servidor
// pela RPC get_student_dashboard_aggregates — 1ª resposta por questão, última
// tentativa de reforço por questão e segundos somados por dia — que é tudo o
// que summarizeTraining()/summarizeStudyTime() usam. Se a RPC não existir
// (migration ainda não aplicada), falhar ou devolver formato inesperado, cada
// query cai para o caminho antigo (fetchAllRows) sem mudar o resultado.
// Com o payload leve, o painel pode respirar: dado fresco por 5 min, refetch
// de fundo a cada 10 min e atualização ao focar a janela (se estiver stale).
// A atualização imediata ao salvar uma resposta continua pelo evento/invalidação.
const settings = {
  staleTime: 300_000,
  refetchInterval: 600_000,
  refetchOnWindowFocus: true,
  retry: 1,
} as const;

export type StudentDashboardAggregates = {
  version: 1;
  today: string;
  summary: {
    total: number;
    correct: number;
    wrong: number;
    today: number;
    pending: number;
    subjects_raw: Array<{ subject: string | null; total: number; correct: number }>;
    study_seconds_total: number;
  };
  first_answers: TrainingRecord[];
  latest_reinforcement: ReinforcementRecord[];
  activity_by_day: ActivityRecord[];
};

const isRecord = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === "object" && !Array.isArray(v);
const isCount = (v: unknown): v is number =>
  typeof v === "number" && Number.isFinite(v) && v >= 0;

/** Validação estrita: qualquer desvio do formato esperado vira fallback. */
function parseAggregates(value: unknown): StudentDashboardAggregates {
  if (!isRecord(value) || value["version"] !== 1 || typeof value["today"] !== "string")
    throw new Error("dashboard aggregates: formato inesperado");
  const s = value["summary"];
  if (
    !isRecord(s) ||
    !isCount(s["total"]) || !isCount(s["correct"]) || !isCount(s["wrong"]) ||
    !isCount(s["today"]) || !isCount(s["pending"]) || !isCount(s["study_seconds_total"]) ||
    !Array.isArray(s["subjects_raw"]) ||
    !s["subjects_raw"].every(
      (r) => isRecord(r) && (typeof r["subject"] === "string" || r["subject"] === null) &&
        isCount(r["total"]) && isCount(r["correct"]),
    ) ||
    !Array.isArray(value["first_answers"]) ||
    !value["first_answers"].every(
      (r) => isRecord(r) && typeof r["question_id"] === "string" &&
        typeof r["is_correct"] === "boolean" && typeof r["created_at"] === "string",
    ) ||
    !Array.isArray(value["latest_reinforcement"]) ||
    !value["latest_reinforcement"].every(
      (r) => isRecord(r) && typeof r["question_id"] === "string" &&
        typeof r["created_at"] === "string",
    ) ||
    !Array.isArray(value["activity_by_day"]) ||
    !value["activity_by_day"].every(
      (r) => isRecord(r) && typeof r["study_date"] === "string" && isCount(r["active_seconds"]),
    ) ||
    // Coerência mínima: o resumo tem de bater com as linhas reduzidas.
    value["first_answers"].length !== s["total"] ||
    value["first_answers"].filter((r) => (r as TrainingRecord).is_correct).length !== s["correct"]
  )
    throw new Error("dashboard aggregates: formato inesperado");
  return value as unknown as StudentDashboardAggregates;
}

// RPC ausente (migration não aplicada): não repetir a chamada que falha a cada
// query/refetch. Vale 10 min nesta página, como o readOptionalTable. Erro
// transitório ou de permissão NÃO entra aqui: tenta de novo no próximo ciclo.
let aggregatesMissingUntil = 0;
const isMissingRpc = (error: unknown): boolean => {
  if (!error || typeof error !== "object") return false;
  const code = "code" in error ? String(error.code) : "";
  const status = "status" in error ? error.status : undefined;
  const message =
    "message" in error && typeof error.message === "string" ? error.message : "";
  return (
    code === "PGRST202" || code === "42883" || status === 404 ||
    /could not find the function|function .* does not exist/i.test(message)
  );
};

async function fetchAggregates(): Promise<StudentDashboardAggregates> {
  if (Date.now() < aggregatesMissingUntil)
    throw new Error("dashboard aggregates: RPC ausente (cache)");
  // Cast: a função ainda não está nos tipos gerados do Supabase. Depois de
  // aplicar a migration e regenerar os tipos, trocar pela chamada tipada.
  const rpc = supabase.rpc as unknown as (
    fn: string,
    args: Record<string, unknown>,
  ) => Promise<{ data: unknown; error: unknown }>;
  const { data, error } = await rpc("get_student_dashboard_aggregates", {
    _today: acreDateKey(),
  });
  if (error) {
    if (isMissingRpc(error)) aggregatesMissingUntil = Date.now() + 10 * 60_000;
    throw error;
  }
  return parseAggregates(data);
}

export function useStudentDashboard(userId: string, planId?: string) {
  const queryClient = useQueryClient();
  // Uma única chamada à RPC alimenta treino/reforço/atividade: as três queries
  // pedem pelo cache (fetchQuery deduplica a chamada em andamento) e só caem
  // para fetchAllRows se ela falhar. O estado de loading de cada query é o
  // mesmo de antes — nada é exibido como "carregado e vazio" no meio do caminho.
  const aggregatesQuery = {
    queryKey: ["student-home", "aggregates", userId] as const,
    staleTime: settings.staleTime,
    refetchInterval: settings.refetchInterval,
    refetchOnWindowFocus: settings.refetchOnWindowFocus,
    retry: false,
    queryFn: fetchAggregates,
  };
  // staleTime curto aqui de propósito: se o evento "resposta salva" invalidar
  // só training/reinforcement/activity (e não a chave aggregates), um cache de
  // 5 min esconderia a resposta nova. 30 s ainda deduplica as três queries do
  // mesmo ciclo e limita o atraso máximo a 30 s. Conferir as chaves invalidadas
  // nesse evento antes do push; se incluírem "student-home", pode subir p/ 5 min.
  const fromAggregates = <T,>(pick: (a: StudentDashboardAggregates) => T) =>
    queryClient
      .fetchQuery({ ...aggregatesQuery, staleTime: 30_000 })
      .then(pick);
  // Exposto para conferência/próxima etapa; quem consome hoje continua usando
  // training/reinforcement/activity, com os mesmos tipos de antes.
  const aggregates = useQuery(aggregatesQuery);
  const training = useQuery({
    queryKey: ["student-home", "training", userId],
    ...settings,
    queryFn: async (): Promise<TrainingRecord[]> => {
      try {
        return await fromAggregates((a) => a.first_answers);
      } catch {
        return fetchAllRows<TrainingRecord>((from, to) =>
          supabase
            .from("question_training_responses")
            .select("id,question_id,question_source,subject,is_correct,created_at")
            .eq("user_id", userId)
            .order("created_at")
            .order("id")
            .range(from, to),
        );
      }
    },
  });
  const reinforcement = useQuery({
    queryKey: ["student-home", "reinforcement", userId],
    ...settings,
    queryFn: async (): Promise<ReinforcementRecord[] | null> => {
      try {
        return await fromAggregates((a) => a.latest_reinforcement);
      } catch {
        return readOptionalTable("question_reinforcement_attempts", () =>
          fetchAllRows<ReinforcementRecord>((from, to) =>
            supabase
              .from("question_reinforcement_attempts")
              .select("id,question_id,question_source,is_correct,created_at")
              .eq("user_id", userId)
              .order("created_at")
              .order("id")
              .range(from, to),
          ),
        );
      }
    },
  });
  const activity = useQuery({
    queryKey: ["student-home", "activity", userId],
    ...settings,
    queryFn: async (): Promise<ActivityRecord[]> => {
      try {
        return await fromAggregates((a) => a.activity_by_day);
      } catch {
        return fetchAllRows<ActivityRecord>((from, to) =>
          supabase
            .from("study_sessions")
            .select("study_date,active_seconds")
            .eq("user_id", userId)
            .order("id")
            .range(from, to),
        );
      }
    },
  });
  const objective = useQuery({
    queryKey: ["student-home", "objective", userId],
    ...settings,
    refetchOnMount: "always",
    queryFn: async () => (await MockService.getFocusedContest()) ?? null,
  });
  const plans = useQuery({
    queryKey: ["student-home", "plans", userId],
    ...settings,
    queryFn: async () => {
      if (!planId) return [] as DashboardPlan[];
      const data = await fetchAllRows((from, to) =>
        supabase
          .from("cronograma_plans")
          .select("id,name,config")
          .eq("user_id", userId)
          .order("updated_at", { ascending: false })
          .order("id")
          .range(from, to),
      );
      return data as unknown as DashboardPlan[];
    },
  });
  const progress = useQuery({
    queryKey: ["student-home", "progress", userId, planId],
    enabled: !!planId,
    ...settings,
    queryFn: async () => {
      const data = await fetchAllRows((from, to) =>
        supabase
          .from("cronograma_progress")
          .select("topic_id,video,pdf,podcast,qtde,acertos,rev_pdf,rev_questoes")
          .eq("user_id", userId)
          .eq("plan_id", planId)
          .order("topic_id")
          .range(from, to),
      );
      return Object.fromEntries(
        data.map((r) => [
          r.topic_id,
          {
            video: !!r.video,
            pdf: !!r.pdf,
            podcast: !!r.podcast,
            qtde: Math.max(0, r.qtde ?? 0),
            acertos: Math.max(0, r.acertos ?? 0),
            revPdf: !!r.rev_pdf,
            revQuestoes: !!r.rev_questoes,
          },
        ]),
      ) as Record<string, TopicProgress>;
    },
  });
  const strategy = useQuery({
    queryKey: ["student-home", "strategy", userId],
    ...settings,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("study_profiles")
        .select("id,name")
        .eq("user_id", userId)
        .limit(1);
      if (error) throw error;
      return data?.[0] ?? null;
    },
  });
  const reading = useQuery({
    queryKey: ["student-home", "reading", userId],
    ...settings,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("legal_course_progress")
        .select("unit_id,read_at")
        .eq("user_id", userId)
        .not("read_at", "is", null)
        .order("read_at", { ascending: false })
        .order("unit_id")
        .limit(20);
      if (error) throw error;
      if (!data?.length) return null;
      const unitRes = await supabase
        .from("legal_course_units")
        .select("id,course_id,unit_key,label,content_status")
        .in(
          "id",
          data.map((p) => p.unit_id),
        );
      if (unitRes.error) throw unitRes.error;
      const units = unitRes.data ?? [];
      if (!units.length) return null;
      const courseRes = await supabase
        .from("legal_courses")
        .select("id,slug,title,status,syllabus_topic_id")
        .in("id", [...new Set(units.map((u) => u.course_id))]);
      if (courseRes.error) throw courseRes.error;
      return recentReading(data, units, courseRes.data ?? []);
    },
  });
  return { training, reinforcement, activity, aggregates, objective, plans, progress, strategy, reading };
}
