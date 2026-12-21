import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type VideoHistoryEntry = {
  video_id: string;
  title: string | null;
  subject: string | null;
  topic: string | null;
  study_date: string;
  seconds: number;
  started_at: string;
  ended_at: string;
};

const isRecord = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === "object" && !Array.isArray(v);
const isEntry = (v: unknown): v is VideoHistoryEntry =>
  isRecord(v) &&
  typeof v["video_id"] === "string" &&
  typeof v["study_date"] === "string" &&
  typeof v["seconds"] === "number" &&
  typeof v["started_at"] === "string" &&
  typeof v["ended_at"] === "string";

function parseHistory(value: unknown): VideoHistoryEntry[] {
  if (!Array.isArray(value) || !value.every(isEntry)) throw new Error("histórico de vídeo: formato inesperado");
  return value;
}

// RPC ausente (migração ainda não aplicada por Franc): não repete a chamada a cada refetch.
let missingUntil = 0;
const isMissingRpc = (error: unknown): boolean => {
  if (!error || typeof error !== "object") return false;
  const code = "code" in error ? String(error.code) : "";
  const message = "message" in error && typeof error.message === "string" ? error.message : "";
  return code === "PGRST202" || code === "42883" || /could not find the function|function .* does not exist/i.test(message);
};

export function useVideoWatchHistory(userId: string, days: number) {
  return useQuery({
    queryKey: ["student-home", "video-history", userId, days],
    staleTime: 60_000,
    refetchOnWindowFocus: true,
    retry: false,
    queryFn: async (): Promise<VideoHistoryEntry[]> => {
      if (Date.now() < missingUntil) return [];
      // Cast: a função ainda não está nos tipos gerados do Supabase (aplicada manualmente por Franc).
      const rpc = supabase.rpc.bind(supabase) as unknown as (
        fn: string,
        args: Record<string, unknown>,
      ) => Promise<{ data: unknown; error: unknown }>;
      const { data, error } = await rpc("get_student_video_history", { _days: days, _limit: 200 });
      if (error) {
        if (isMissingRpc(error)) {
          missingUntil = Date.now() + 10 * 60_000;
          return [];
        }
        throw error;
      }
      return parseHistory(data);
    },
  });
}
