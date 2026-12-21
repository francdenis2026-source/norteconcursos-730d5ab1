import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type VideoSubjectMetric = { subject: string; seconds: number; videos: number };
export type VideoDayMetric = { study_date: string; seconds: number };
export type RecentVideoMetric = {
  video_id: string;
  title: string | null;
  subject: string | null;
  topic: string | null;
  seconds: number;
  last_seen_at: string;
};
export type VideoWatchMetrics = {
  version: 1;
  window_days: number;
  total_seconds: number;
  today_seconds: number;
  videos_count: number;
  by_subject: VideoSubjectMetric[];
  by_day: VideoDayMetric[];
  recent: RecentVideoMetric[];
};

const isRecord = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === "object" && !Array.isArray(v);
const isCount = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v) && v >= 0;

function parseMetrics(value: unknown): VideoWatchMetrics | null {
  if (value === null) return null;
  if (
    !isRecord(value) ||
    value["version"] !== 1 ||
    !isCount(value["total_seconds"]) ||
    !isCount(value["today_seconds"]) ||
    !isCount(value["videos_count"]) ||
    !Array.isArray(value["by_subject"]) ||
    !Array.isArray(value["by_day"]) ||
    !Array.isArray(value["recent"])
  )
    throw new Error("métricas de vídeo: formato inesperado");
  return value as unknown as VideoWatchMetrics;
}

// RPC ausente (migração ainda não aplicada por Franc): não repete a chamada a cada refetch.
let missingUntil = 0;
const isMissingRpc = (error: unknown): boolean => {
  if (!error || typeof error !== "object") return false;
  const code = "code" in error ? String(error.code) : "";
  const message = "message" in error && typeof error.message === "string" ? error.message : "";
  return code === "PGRST202" || code === "42883" || /could not find the function|function .* does not exist/i.test(message);
};

export function useVideoWatchMetrics(userId: string) {
  return useQuery({
    queryKey: ["student-home", "video-metrics", userId],
    staleTime: 300_000,
    refetchInterval: 600_000,
    refetchOnWindowFocus: true,
    retry: false,
    queryFn: async (): Promise<VideoWatchMetrics | null> => {
      if (Date.now() < missingUntil) return null;
      // Cast: a função ainda não está nos tipos gerados do Supabase (aplicada manualmente por Franc).
      const rpc = supabase.rpc.bind(supabase) as unknown as (
        fn: string,
      ) => Promise<{ data: unknown; error: unknown }>;
      const { data, error } = await rpc("get_student_video_metrics");
      if (error) {
        if (isMissingRpc(error)) {
          missingUntil = Date.now() + 10 * 60_000;
          return null;
        }
        throw error;
      }
      return parseMetrics(data);
    },
  });
}
