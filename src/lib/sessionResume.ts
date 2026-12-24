// Sessões de questões em andamento neste navegador (treino, simulado e painéis de questões), para o aluno voltar de onde parou.
//
// As fontes são as mesmas que as telas já gravam a cada resposta: o marcador do treinador
// (`trainer-bookmark:<usuário>`) e o rascunho do simulado (`norte:simulator:v1:<usuário>:<escopo>`).
// Aqui só se LÊ e resume; nada é gravado. O que o aluno acertou, errou ou pulou no treino vem do marcador;
// no simulado o gabarito só aparece na entrega, então o resumo mostra respondidas, em branco e prazo.
import { simulatorClock } from "./simulatorClock";

export interface ResumeSession {
  kind: "trainer" | "simulator" | "panel";
  title: string;
  /** Número (1 a total) da questão em que o aluno parou. */
  position: number;
  total: number;
  answered: number;
  correct: number | null;
  wrong: number | null;
  skipped: number;
  /** Questões ainda sem resposta nem pulo (treino) ou em branco (simulado). */
  remaining: number;
  savedAt: number;
  /** Simulado: segundos que restam no prazo; null no treino. */
  secondsLeft: number | null;
  /** Simulado já encerrado e aguardando gravação do resultado. */
  unsavedResult: boolean;
  to: "/dashboard/question-trainer" | "/dashboard/mock-exams" | PanelResumeInfo["to"];
  search: Record<string, string>;
  /** Painel: chave local da rodada e origem escolhida no Painel do Investigador. */
  storageKey?: string;
  origin?: string;
}

/** O que o painel de questões grava junto da rodada para o aviso saber voltar ao mesmo ponto. */
export interface PanelResumeInfo {
  to: "/dashboard/painel-investigador" | "/dashboard/material";
  search: Record<string, string>;
  origin?: string;
  title: string;
  correct: number;
  wrong: number;
  savedAt: number;
}

export interface ResumeStorage {
  getItem(key: string): string | null;
}

const TRAINER_SEARCH_KEYS = new Set([
  "studyTopic",
  "unseen",
  "fresh",
  "edition",
  "syllabus",
  "law",
  "contest",
  "board",
  "career",
  "year",
  "subject",
  "source",
  "reviewed",
  "state",
  "category",
  "area",
  "topic",
  "go",
  "reinforce",
  "mode",
  "appliedExam",
  "catalogQuery",
  "currency",
  "limit",
]);

const parse = (raw: string | null): unknown => {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

/** O marcador guarda a rota como pares [chave, valor]; devolve só os filtros que a tela aceita. */
export function trainerSearchFromRoute(route: unknown): Record<string, string> {
  const search: Record<string, string> = {};
  const entries = parse(typeof route === "string" ? route : null);
  if (!Array.isArray(entries)) return search;
  for (const entry of entries)
    if (
      Array.isArray(entry) &&
      typeof entry[0] === "string" &&
      typeof entry[1] === "string" &&
      TRAINER_SEARCH_KEYS.has(entry[0])
    )
      search[entry[0]] = entry[1];
  return search;
}

export function trainerResume(storage: ResumeStorage, userId: string): ResumeSession | null {
  const b = parse(storage.getItem(`trainer-bookmark:${userId}`)) as {
    version?: number;
    route?: string;
    savedAt?: number;
    questions?: unknown[];
    index?: number;
    results?: unknown[];
    filters?: Record<string, string>;
  } | null;
  if (
    !b ||
    b.version !== 1 ||
    !Array.isArray(b.questions) ||
    !b.questions.length ||
    !Array.isArray(b.results) ||
    !Number.isInteger(b.index) ||
    (b.index as number) < 0 ||
    (b.index as number) >= b.questions.length
  )
    return null;
  const count = (value: string) => b.results!.filter((r) => r === value).length;
  const correct = count("ok");
  const wrong = count("err");
  const skipped = count("skipped");
  const total = b.questions.length;
  const f = b.filters ?? {};
  const label = [f["subject"], f["contest"], f["year"]]
    .filter((part) => part && part !== "all")
    .join(" · ");
  return {
    kind: "trainer",
    title: `Treino${label ? ` — ${label}` : ""}`,
    position: (b.index as number) + 1,
    total,
    answered: correct + wrong,
    correct,
    wrong,
    skipped,
    remaining: Math.max(0, total - correct - wrong - skipped),
    savedAt: Number.isFinite(b.savedAt) ? (b.savedAt as number) : 0,
    secondsLeft: null,
    unsavedResult: false,
    to: "/dashboard/question-trainer",
    search: trainerSearchFromRoute(b.route),
  };
}

export function simulatorResume(
  storage: ResumeStorage,
  userId: string,
  scope: "enem" | "contests",
  now: number,
): ResumeSession | null {
  const d = parse(storage.getItem(`norte:simulator:v1:${userId}:${scope}`)) as {
    version?: number;
    owner?: string;
    title?: string;
    phase?: string;
    startedAt?: number;
    durationMinutes?: number;
    questions?: { id: string }[];
    answers?: Record<string, string>;
    skipped?: string[];
    currentIndex?: number;
    endedAt?: number | null;
  } | null;
  if (
    !d ||
    d.version !== 1 ||
    d.owner !== userId ||
    !Array.isArray(d.questions) ||
    !d.questions.length ||
    d.questions.length > 720 ||
    !d.answers ||
    typeof d.answers !== "object" ||
    Array.isArray(d.answers) ||
    typeof d.startedAt !== "number" ||
    !Number.isFinite(d.startedAt) ||
    d.startedAt > now ||
    typeof d.durationMinutes !== "number" ||
    !Number.isInteger(d.durationMinutes) ||
    d.durationMinutes < 1 ||
    d.durationMinutes > 720 ||
    typeof d.currentIndex !== "number" ||
    !Number.isInteger(d.currentIndex) ||
    d.currentIndex < 0 ||
    d.currentIndex >= d.questions.length ||
    (d.phase !== "active" && d.phase !== "result") ||
    (d.phase === "active" && d.endedAt !== null) ||
    (d.phase === "result" &&
      (!Number.isFinite(d.endedAt) || d.endedAt! < d.startedAt || d.endedAt! > now)) ||
    (d.skipped !== undefined && !Array.isArray(d.skipped))
  )
    return null;
  const startedAt = d.startedAt;
  const durationMinutes = d.durationMinutes;
  const currentIndex = d.currentIndex;
  const questionIds = d.questions.map((q) => q?.id);
  if (
    questionIds.some((id) => typeof id !== "string" || !id.trim()) ||
    new Set(questionIds).size !== questionIds.length
  )
    return null;
  const ids = new Set(questionIds as string[]);
  if (
    Object.entries(d.answers).some(([id, answer]) => !ids.has(id) || !/^[A-E]$/.test(answer)) ||
    (d.skipped ?? []).some((id) => !ids.has(id))
  )
    return null;
  const answered = Object.keys(d.answers).length;
  const skipped = (d.skipped ?? []).filter((id) => !d.answers![id]).length;
  const total = d.questions.length;
  const secondsLeft =
    d.phase === "result" ? 0 : simulatorClock(startedAt, durationMinutes * 60, now).remaining;
  return {
    kind: "simulator",
    title: d.title || (scope === "enem" ? "Simulado ENEM" : "Simulado"),
    position: Math.min(total, Math.max(0, currentIndex + 1)),
    total,
    answered,
    correct: null,
    wrong: null,
    skipped,
    remaining: total - answered,
    savedAt: startedAt,
    secondsLeft,
    unsavedResult: d.phase === "result",
    to: "/dashboard/mock-exams",
    search: scope === "enem" ? { mode: "enem" } : {},
  };
}

const PANEL_ROUTES = new Set<unknown>(["/dashboard/painel-investigador", "/dashboard/material"]);

/** Rodadas dos painéis de questões começadas e não terminadas. */
export function panelResumes(
  storage: ResumeStorage & { length: number; key(index: number): string | null },
  userId: string,
): ResumeSession[] {
  if (!userId || userId === "demo-user") return [];
  const found: ResumeSession[] = [];
  for (let i = 0; i < storage.length; i++) {
    const storageKey = storage.key(i);
    if (!storageKey?.startsWith(`topic-panel:v1:${userId}:`)) continue;
    const saved = parse(storage.getItem(storageKey)) as {
      ids?: unknown;
      at?: unknown;
      skipped?: unknown;
      resume?: Partial<PanelResumeInfo>;
    } | null;
    const info = saved?.resume;
    if (!saved || !Array.isArray(saved.ids) || !info || !PANEL_ROUTES.has(info.to)) continue;
    if (typeof info.title !== "string" || !info.search || typeof info.search !== "object") continue;
    const total = saved.ids.length;
    const correct = Number(info.correct) || 0;
    const wrong = Number(info.wrong) || 0;
    const skipped = Array.isArray(saved.skipped) ? saved.skipped.length : 0;
    const remaining = total - correct - wrong - skipped;
    if (remaining <= 0) continue;
    found.push({
      kind: "panel",
      title: info.title,
      position: Math.max(0, saved.ids.indexOf(saved.at)) + 1,
      total,
      answered: correct + wrong,
      correct,
      wrong,
      skipped,
      remaining,
      savedAt: Number(info.savedAt) || 0,
      secondsLeft: null,
      unsavedResult: false,
      to: info.to as PanelResumeInfo["to"],
      search: info.search,
      storageKey,
      ...(typeof info.origin === "string" ? { origin: info.origin } : {}),
    });
  }
  return found;
}

/** Tira só o aviso; a rodada, as puladas e o ponto em que o aluno parou continuam guardados. */
export function hidePanelResume(
  storage: ResumeStorage & { setItem(key: string, value: string): void },
  storageKey: string,
) {
  const saved = parse(storage.getItem(storageKey)) as Record<string, unknown> | null;
  if (!saved) return;
  delete saved["resume"];
  storage.setItem(storageKey, JSON.stringify(saved));
}

/** Sessões que o aluno pode retomar neste navegador. */
export function readInProgressSessions(
  storage: ResumeStorage,
  userId: string,
  now: number,
): ResumeSession[] {
  if (!userId || userId === "demo-user") return [];
  return [
    trainerResume(storage, userId),
    simulatorResume(storage, userId, "contests", now),
    simulatorResume(storage, userId, "enem", now),
  ].filter((session): session is ResumeSession => session !== null);
}

export interface DiscardStorage {
  removeItem(key: string): void;
}

/** Chaves locais que guardam a sessão; apagá-las é o que faz a barra "em andamento" sumir. */
export function sessionStorageKeys(session: ResumeSession, userId: string): string[] {
  return session.kind === "trainer"
    ? [`trainer-bookmark:${userId}`]
    : [`norte:simulator:v1:${userId}:${session.search["mode"] === "enem" ? "enem" : "contests"}`];
}

/** Escopo da linha espelhada na conta (study_session_snapshots) para a sessão. */
export function sessionSnapshotScope(session: ResumeSession): "trainer" | "enem" | "contests" {
  return session.kind === "trainer"
    ? "trainer"
    : session.search["mode"] === "enem"
      ? "enem"
      : "contests";
}

/** Fecha a sessão neste navegador. As respostas já confirmadas continuam no histórico da conta. */
export function discardLocalSession(
  local: DiscardStorage,
  userId: string,
  session: ResumeSession,
  session2?: DiscardStorage,
) {
  for (const key of sessionStorageKeys(session, userId)) {
    for (const store of [local, session2]) {
      try {
        store?.removeItem(key);
      } catch {
        /* Um armazenamento bloqueado não impede fechar a sessão. */
      }
    }
  }
}
