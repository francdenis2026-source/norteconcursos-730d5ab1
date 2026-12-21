/** Tempo de tela realmente assistido por vídeo (aba visível, vídeo tocando) — envia à mesma
 * cadência de "batimento" do tempo de estudo, mas por vídeo/disciplina/assunto. */
import { supabase } from "@/integrations/supabase/client";

type Context = { videoId: string; title: string; subject: string; topic: string | null };
const FLUSH_MS = 15_000;

let uid = "";
let ctx: Context | null = null;
let pendingSeconds = 0;
let flushTimer: number | null = null;
let rpcMissing = false;

export function setVideoWatchUser(userId: string) {
  if (uid === userId) return;
  flushVideoWatch();
  uid = userId;
}

function scheduleFlush() {
  if (flushTimer !== null) return;
  flushTimer = window.setTimeout(() => void flushVideoWatch(), FLUSH_MS);
}

/** Soma `seconds` de tela assistida ao vídeo em andamento; troca de vídeo manda o que sobrou antes. */
export function trackVideoWatch(context: Context, seconds: number) {
  if (!uid || seconds <= 0 || !context.videoId) return;
  if (ctx && (ctx.videoId !== context.videoId || ctx.subject !== context.subject)) void flushVideoWatch();
  ctx = context;
  pendingSeconds += seconds;
  scheduleFlush();
}

export function flushVideoWatch(): Promise<void> {
  if (flushTimer !== null) {
    window.clearTimeout(flushTimer);
    flushTimer = null;
  }
  if (!uid || !ctx || pendingSeconds <= 0 || rpcMissing) {
    ctx = null;
    pendingSeconds = 0;
    return Promise.resolve();
  }
  const { videoId, title, subject, topic } = ctx;
  const seconds = Math.round(pendingSeconds);
  ctx = null;
  pendingSeconds = 0;
  // Cast: a função ainda não está nos tipos gerados do Supabase (aplicada manualmente por Franc).
  const rpc = supabase.rpc.bind(supabase) as unknown as (
    fn: string,
    args: Record<string, unknown>,
  ) => Promise<{ error: { code?: string; message?: string } | null }>;
  return rpc("video_watch_heartbeat", {
    _video_id: videoId,
    _title: title || null,
    _subject: subject || null,
    _topic: topic,
    _seconds: seconds,
  }).then(({ error }) => {
    if (!error) return;
    const missing =
      error.code === "PGRST202" ||
      error.code === "42883" ||
      /could not find the function|does not exist/i.test(error.message ?? "");
    if (missing) rpcMissing = true; // migração ainda não aplicada: não insiste nesta sessão
    else console.warn("[métricas de vídeo] envio ao servidor falhou:", error.message);
  });
}

if (typeof window !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") void flushVideoWatch();
  });
  window.addEventListener("pagehide", () => void flushVideoWatch());
}
