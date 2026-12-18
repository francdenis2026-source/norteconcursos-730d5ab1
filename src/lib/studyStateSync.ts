// Estado de estudo dos materiais ligado à conta (tabela student_study_state), com o navegador como cópia local.
//
// Sincroniza: materiais lidos, progresso de leitura, respostas das questões dos materiais e a bateria Certo/Errado.
// A tabela é opcional: enquanto a migração não existir no banco, tudo continua só neste aparelho.
// A mesclagem nunca apaga: une os lidos, guarda a resposta mais recente e o maior progresso.
import { supabase } from "@/integrations/supabase/client";

const READ_KEY = "norte-library-read";
const STATE_KEY = "norte-library-study-state";
const ANSWER_KEY = "norte:material-answers:v1";
const QUIZ_KEY = "norte:material-quiz:v1";
export const STUDY_STATE_EVENT = "norte:study-state-changed";

type MaterialState = { progress: number; completed: boolean; lastReadAt: string | null };
type Answer = { s?: string; x?: string[]; t?: number };
export type StudyStateData = {
  reads: string[];
  states: Record<string, MaterialState>;
  answers: Record<string, Answer>;
  quiz: Record<string, Record<string, boolean>>;
};

const isMissingTable = (error: unknown) =>
  /PGRST205|42P01|does not exist|schema cache/i.test(
    `${(error as { code?: string })?.code ?? ""} ${(error as { message?: string })?.message ?? ""}`,
  );

let missing = false;
let timer: ReturnType<typeof setTimeout> | null = null;
let syncedFor: string | null = null;

const obj = <T>(v: unknown): Record<string, T> =>
  v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, T>) : {};
function readJson(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/** Lê a cópia local do aluno. */
export function readLocalStudyState(uid: string): StudyStateData {
  const reads = readJson(`${READ_KEY}:${uid}`);
  return {
    reads: Array.isArray(reads) ? reads.filter((v): v is string => typeof v === "string") : [],
    states: obj<MaterialState>(readJson(`${STATE_KEY}:${uid}`)),
    answers: obj<Answer>(obj<unknown>(readJson(ANSWER_KEY))[uid]),
    quiz: obj<Record<string, boolean>>(obj<unknown>(readJson(QUIZ_KEY))[uid]),
  };
}

function writeLocalStudyState(uid: string, d: StudyStateData) {
  try {
    localStorage.setItem(`${READ_KEY}:${uid}`, JSON.stringify(d.reads));
    localStorage.setItem(`${STATE_KEY}:${uid}`, JSON.stringify(d.states));
    const answers = obj<unknown>(readJson(ANSWER_KEY));
    localStorage.setItem(ANSWER_KEY, JSON.stringify({ ...answers, [uid]: d.answers }));
    const quiz = obj<unknown>(readJson(QUIZ_KEY));
    localStorage.setItem(QUIZ_KEY, JSON.stringify({ ...quiz, [uid]: d.quiz }));
  } catch {
    /* armazenamento indisponível */
  }
}

/** Une dois estados sem perder nada: lidos somados, maior progresso, resposta mais recente. */
export function mergeStudyState(a: StudyStateData, b: StudyStateData): StudyStateData {
  const states: Record<string, MaterialState> = { ...a.states };
  for (const [slug, s] of Object.entries(b.states)) {
    const cur = states[slug];
    if (!cur) states[slug] = s;
    else
      states[slug] = {
        progress: Math.max(cur.progress ?? 0, s.progress ?? 0),
        completed: !!(cur.completed || s.completed),
        lastReadAt:
          (cur.lastReadAt ?? "") >= (s.lastReadAt ?? "") ? cur.lastReadAt : s.lastReadAt,
      };
  }
  const answers: Record<string, Answer> = { ...a.answers };
  for (const [k, v] of Object.entries(b.answers))
    if (!answers[k] || (v.t ?? 0) > (answers[k]!.t ?? 0)) answers[k] = v;
  const quiz: Record<string, Record<string, boolean>> = { ...a.quiz };
  for (const [slug, v] of Object.entries(b.quiz)) quiz[slug] = { ...v, ...(quiz[slug] ?? {}) };
  return { reads: [...new Set([...a.reads, ...b.reads])], states, answers, quiz };
}

async function upload(uid: string) {
  if (missing) return;
  const data = readLocalStudyState(uid);
  const { error } = await supabase
    .from("student_study_state" as never)
    .upsert({ user_id: uid, data, updated_at: new Date().toISOString() } as never, { onConflict: "user_id" });
  if (error && isMissingTable(error)) missing = true;
}

/** Busca o estado da conta, mescla com o aparelho e devolve a união aos dois lados. */
export async function syncStudyState(uid: string) {
  if (missing || !uid || syncedFor === uid) return;
  syncedFor = uid;
  const { data, error } = await supabase
    .from("student_study_state" as never)
    .select("data")
    .eq("user_id", uid)
    .maybeSingle();
  if (error) {
    if (isMissingTable(error)) missing = true;
    else syncedFor = null;
    return;
  }
  const remote = (data as { data?: Partial<StudyStateData> } | null)?.data;
  const local = readLocalStudyState(uid);
  const merged = remote
    ? mergeStudyState(local, {
        reads: Array.isArray(remote.reads) ? remote.reads : [],
        states: obj(remote.states),
        answers: obj(remote.answers),
        quiz: obj(remote.quiz),
      })
    : local;
  writeLocalStudyState(uid, merged);
  window.dispatchEvent(new CustomEvent("norte:material-progress", { detail: { synced: true } }));
  await upload(uid);
}

/** Liga a sincronização: na entrada e, depois, a cada alteração local (com espera de 2 s). */
export function startStudyStateSync(uid: string | null | undefined) {
  if (!uid || typeof window === "undefined") return () => {};
  void syncStudyState(uid);
  const onChange = (e: Event) => {
    if ((e as CustomEvent<{ synced?: boolean }>).detail?.synced) return;
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => void upload(uid), 2000);
  };
  window.addEventListener(STUDY_STATE_EVENT, onChange);
  window.addEventListener("norte:material-progress", onChange);
  return () => {
    window.removeEventListener(STUDY_STATE_EVENT, onChange);
    window.removeEventListener("norte:material-progress", onChange);
  };
}
