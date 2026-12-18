// Estado de estudo ligado à conta (tabela public.student_study_state), com o navegador como cópia local.
//
// Estratégia:
// - A interface lê e grava só no aparelho (localStorage por usuário): nada espera a rede.
// - Cada alteração marca "pendente" e agenda um envio (espera de 1,5 s para agrupar alterações).
// - O envio sempre LÊ o registro remoto, MESCLA por entidade (studyStateMerge) e grava com concorrência
//   otimista: o UPDATE só vale se o updated_at ainda for o lido. Se outro aparelho gravou no meio,
//   relê, mescla de novo e repete. Assim um aparelho antigo nunca sobrescreve um mais novo.
// - Falha de rede ou de sessão: o pendente fica guardado por usuário e é reenviado com espera crescente,
//   ao voltar a conexão, ao voltar à aba ou quando a sessão é renovada.
// - Ao entrar, voltar à aba ou a cada 3 min com a aba visível, busca o remoto e mescla (sem Realtime).
// - A tabela é opcional: sem ela, tudo continua só neste aparelho e o indicador não aparece.
import { supabase } from "@/integrations/supabase/client";
import { STUDY_PROGRESS_EVENT, studyProgressKey } from "@/lib/studyProgress";
import {
  EMPTY_STATE,
  STUDY_STATE_MAX_BYTES,
  mergeStudyStates,
  normalizeStudyState,
  sameStudyState,
  studyStateBytes,
  type StudyStateV2,
} from "@/lib/studyStateMerge";

const READ_KEY = "norte-library-read";
const STATE_KEY = "norte-library-study-state";
const ANSWER_KEY = "norte:material-answers:v1";
const QUIZ_KEY = "norte:material-quiz:v1";
const PENDING_KEY = "norte:study-sync-pending";
const ACTIVITY_KEY = "norte:study-sync-activity";
export const STUDY_STATE_EVENT = "norte:study-state-changed";
const TABLE = "student_study_state";

// ───────── Indicador de sincronização ─────────
export type SyncStatus = "idle" | "saving" | "saved" | "offline" | "pending" | "error" | "limit";
let status: SyncStatus = "idle";
const statusListeners = new Set<() => void>();
let savedTimer: ReturnType<typeof setTimeout> | null = null;
function setStatus(next: SyncStatus) {
  if (savedTimer) { clearTimeout(savedTimer); savedTimer = null; }
  if (next !== status) {
    status = next;
    statusListeners.forEach((l) => l());
  }
  if (next === "saved") savedTimer = setTimeout(() => setStatus("idle"), 2500);
}
export const getSyncStatus = () => status;
export function subscribeSyncStatus(l: () => void) {
  statusListeners.add(l);
  return () => { statusListeners.delete(l); };
}

// ───────── Cópia local por usuário ─────────
const obj = (v: unknown): Record<string, unknown> =>
  v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {};
function readJson(key: string): unknown {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : null; } catch { return null; }
}
function writeJson(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* armazenamento cheio ou bloqueado */ }
}

/** Monta o estado do aluno a partir das chaves locais (formatos antigos incluídos: migração idempotente). */
export function readLocalStudyState(uid: string): StudyStateV2 {
  const progress = obj(obj(readJson(studyProgressKey(uid)))["items"]);
  return normalizeStudyState({
    reads: readJson(`${READ_KEY}:${uid}`),
    states: readJson(`${STATE_KEY}:${uid}`),
    answers: obj(obj(readJson(ANSWER_KEY))[uid]),
    quiz: obj(obj(readJson(QUIZ_KEY))[uid]),
    progress,
    lastActivity: Number(readJson(`${ACTIVITY_KEY}:${uid}`)) || 0,
  });
}

function writeLocalStudyState(uid: string, s: StudyStateV2) {
  writeJson(`${READ_KEY}:${uid}`, Object.keys(s.reads));
  writeJson(`${STATE_KEY}:${uid}`, s.states);
  writeJson(ANSWER_KEY, { ...obj(readJson(ANSWER_KEY)), [uid]: s.answers });
  writeJson(QUIZ_KEY, { ...obj(readJson(QUIZ_KEY)), [uid]: s.quiz });
  const prog = obj(readJson(studyProgressKey(uid)));
  writeJson(studyProgressKey(uid), { v: 1, migrated: obj(prog["migrated"]), ...prog, items: s.progress });
  writeJson(`${ACTIVITY_KEY}:${uid}`, s.lastActivity);
}

const pendingKey = (uid: string) => `${PENDING_KEY}:${uid}`;
const isPending = (uid: string) => { try { return !!localStorage.getItem(pendingKey(uid)); } catch { return false; } };
const markPending = (uid: string, on: boolean) => {
  try { if (on) localStorage.setItem(pendingKey(uid), String(Date.now())); else localStorage.removeItem(pendingKey(uid)); } catch { /* sem armazenamento */ }
};

// ───────── Erros ─────────
const text = (e: unknown) => `${(e as { code?: string })?.code ?? ""} ${(e as { message?: string })?.message ?? ""}`;
const isMissingTable = (e: unknown) => /PGRST205|42P01|does not exist|schema cache/i.test(text(e));
const isAuthError = (e: unknown) => /PGRST301|PGRST302|JWT|401|not authenticated|permission denied|42501/i.test(text(e));
const isConflict = (e: unknown) => /23505|duplicate key/i.test(text(e));

// ───────── Sincronização ─────────
let missing = false;
let running = false;
let rerun = false;
let retryTimer: ReturnType<typeof setTimeout> | null = null;
let debounce: ReturnType<typeof setTimeout> | null = null;
let failures = 0;
let activeUid: string | null = null;

/** Avisa as telas de que o estado local mudou por causa da sincronização (sem gerar novo envio). */
function announceSynced(uid: string) {
  window.dispatchEvent(new CustomEvent("norte:material-progress", { detail: { synced: true } }));
  window.dispatchEvent(new CustomEvent(STUDY_PROGRESS_EVENT, { detail: { userId: uid, synced: true } }));
}

type RemoteRow = { data: unknown; updated_at: string } | null;

/**
 * Uma rodada completa: lê o remoto, mescla, atualiza o aparelho e grava no banco se o remoto estiver
 * atrás. Devolve sem erro quando o banco ficou igual ao estado mesclado.
 */
async function syncOnce(uid: string): Promise<void> {
  for (let attempt = 0; attempt < 5; attempt++) {
    const { data: rowData, error } = await supabase
      .from(TABLE as never)
      .select("data,updated_at")
      .eq("user_id", uid)
      .maybeSingle();
    if (activeUid !== uid) return;
    if (error) throw error;
    const row = (rowData as RemoteRow) ?? null;
    const remote = row ? normalizeStudyState(row.data) : EMPTY_STATE;
    const local = readLocalStudyState(uid);
    const merged = mergeStudyStates(local, remote);
    if (!sameStudyState(merged, local)) {
      writeLocalStudyState(uid, merged);
      announceSynced(uid);
    }
    if (row && sameStudyState(merged, remote)) { markPending(uid, false); return; }
    if (!row && sameStudyState(merged, EMPTY_STATE)) { markPending(uid, false); return; }
    if (studyStateBytes(merged) > STUDY_STATE_MAX_BYTES) throw new Error("sync-limit");
    const now = new Date().toISOString();
    if (row) {
      // Concorrência otimista: só grava se ninguém gravou depois da leitura.
      const { data, error: upErr } = await supabase
        .from(TABLE as never)
        .update({ data: merged, updated_at: now } as never)
        .eq("user_id", uid)
        .eq("updated_at", row.updated_at)
        .select("updated_at");
      if (upErr) throw upErr;
      if (Array.isArray(data) && data.length === 1) { markPending(uid, false); return; }
    } else {
      const { error: inErr } = await supabase
        .from(TABLE as never)
        .insert({ user_id: uid, data: merged, updated_at: now } as never);
      if (!inErr) { markPending(uid, false); return; }
      if (!isConflict(inErr)) throw inErr;
    }
    // Outro aparelho gravou no meio: relê e mescla de novo.
    await new Promise((r) => setTimeout(r, 150 * (attempt + 1)));
  }
  throw new Error("sync-conflict-retries");
}

async function run(uid: string, push: boolean) {
  if (missing || activeUid !== uid) return;
  if (running) { rerun = true; return; }
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    if (push || isPending(uid)) setStatus("offline");
    return;
  }
  running = true;
  const visible = push || isPending(uid);
  if (visible) setStatus("saving");
  try {
    await syncOnce(uid);
    failures = 0;
    if (activeUid === uid) setStatus(visible ? "saved" : "idle");
  } catch (e) {
    if (isMissingTable(e)) { missing = true; setStatus("idle"); return; }
    markPending(uid, true);
    if ((e as Error)?.message === "sync-limit") { setStatus("limit"); return; }
    if (isAuthError(e)) { setStatus("pending"); return; } // aguarda a sessão ser renovada
    failures++;
    setStatus(navigator.onLine ? "error" : "offline");
    const wait = Math.min(60_000, 1000 * 2 ** Math.min(failures, 6));
    if (retryTimer) clearTimeout(retryTimer);
    retryTimer = setTimeout(() => void run(uid, true), wait);
  } finally {
    running = false;
    if (rerun && activeUid === uid) { rerun = false; void run(uid, isPending(uid)); }
  }
}

/** Alteração local: marca pendente na hora e agrupa o envio. */
function schedulePush(uid: string) {
  markPending(uid, true);
  writeJson(`${ACTIVITY_KEY}:${uid}`, Date.now());
  if (debounce) clearTimeout(debounce);
  debounce = setTimeout(() => void run(uid, true), 1500);
}

/** Liga a sincronização para a conta. Devolve a limpeza (troca de conta, saída). */
export function startStudyStateSync(uid: string | null | undefined) {
  if (!uid || typeof window === "undefined") return () => {};
  activeUid = uid;
  failures = 0;
  void run(uid, isPending(uid));

  const onLocal = (e: Event) => {
    if ((e as CustomEvent<{ synced?: boolean }>).detail?.synced) return;
    schedulePush(uid);
  };
  const onVisible = () => { if (document.visibilityState === "visible") void run(uid, isPending(uid)); };
  const onOnline = () => void run(uid, isPending(uid));
  const onOffline = () => { if (isPending(uid)) setStatus("offline"); };
  const auth = supabase.auth.onAuthStateChange((event) => {
    if ((event === "TOKEN_REFRESHED" || event === "SIGNED_IN") && isPending(uid)) void run(uid, true);
  });
  const timer = window.setInterval(() => { if (document.visibilityState === "visible") void run(uid, false); }, 180_000);

  window.addEventListener(STUDY_STATE_EVENT, onLocal);
  window.addEventListener("norte:material-progress", onLocal);
  window.addEventListener(STUDY_PROGRESS_EVENT, onLocal);
  document.addEventListener("visibilitychange", onVisible);
  window.addEventListener("online", onOnline);
  window.addEventListener("offline", onOffline);
  return () => {
    window.removeEventListener(STUDY_STATE_EVENT, onLocal);
    window.removeEventListener("norte:material-progress", onLocal);
    window.removeEventListener(STUDY_PROGRESS_EVENT, onLocal);
    document.removeEventListener("visibilitychange", onVisible);
    window.removeEventListener("online", onOnline);
    window.removeEventListener("offline", onOffline);
    auth.data.subscription.unsubscribe();
    window.clearInterval(timer);
    if (debounce) { clearTimeout(debounce); debounce = null; }
    if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; }
    if (activeUid === uid) activeUid = null;
    rerun = false;
    setStatus("idle");
  };
}
