/**
 * Mesclagem do estado de estudo entre aparelhos (núcleo puro, sem banco nem navegador: testável em node).
 *
 * Regra geral: cada entidade carrega o próprio carimbo de tempo e vence a mais recente.
 * Nada é apagado na mesclagem; uma desmarcação/limpeza é gravada como lápide com carimbo,
 * para que um aparelho com dados antigos não ressuscite o que foi desfeito em outro.
 *
 * - reads:    material aberto/lido → { slug: epochMs } (união; o carimbo é o da primeira leitura conhecida)
 * - states:   progresso de leitura por material → vence o lastReadAt mais recente
 * - answers:  questões dos materiais → vence o t mais recente (lápide = { t } sem s)
 * - quiz:     bateria Certo/Errado por material → { a: {item: bool}, t } vence o t mais recente
 * - progress: itens do progresso único (studyProgress) → vence o `at` mais recente (inclui done:false)
 * - lastActivity: maior carimbo de atividade
 */

export type MaterialState = { progress: number; completed: boolean; lastReadAt: string | null };
export type MaterialAnswer = { s?: string; x?: string[]; t?: number };
export type QuizEntry = { a: Record<string, boolean>; t: number };
export type ProgressItem = { done: boolean; at: string; src: string };

export type StudyStateV2 = {
  v: 2;
  reads: Record<string, number>;
  states: Record<string, MaterialState>;
  answers: Record<string, MaterialAnswer>;
  quiz: Record<string, QuizEntry>;
  progress: Record<string, ProgressItem>;
  lastActivity: number;
};

export const EMPTY_STATE: StudyStateV2 = { v: 2, reads: {}, states: {}, answers: {}, quiz: {}, progress: {}, lastActivity: 0 };

const obj = (v: unknown): Record<string, unknown> =>
  v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {};
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : 0);
const iso = (v: unknown) => (typeof v === "string" ? Date.parse(v) || 0 : 0);

/** Aceita o formato v1 (reads em lista, quiz sem carimbo) e o v2; descarta o que não tem forma válida. */
export function normalizeStudyState(raw: unknown): StudyStateV2 {
  const r = obj(raw);
  const reads: Record<string, number> = {};
  if (Array.isArray(r["reads"])) {
    for (const s of r["reads"]) if (typeof s === "string") reads[s] = 1;
  } else {
    for (const [s, t] of Object.entries(obj(r["reads"]))) reads[s] = num(t) || 1;
  }

  const states: Record<string, MaterialState> = {};
  for (const [slug, v] of Object.entries(obj(r["states"]))) {
    const s = obj(v);
    states[slug] = {
      progress: Math.max(0, Math.min(100, num(s["progress"]))),
      completed: s["completed"] === true,
      lastReadAt: typeof s["lastReadAt"] === "string" ? s["lastReadAt"] : null,
    };
  }

  const answers: Record<string, MaterialAnswer> = {};
  for (const [k, v] of Object.entries(obj(r["answers"]))) {
    const a = obj(v);
    const entry: MaterialAnswer = { t: num(a["t"]) };
    if (typeof a["s"] === "string") entry.s = a["s"];
    if (Array.isArray(a["x"])) entry.x = a["x"].filter((l): l is string => typeof l === "string");
    answers[k] = entry;
  }

  const quiz: Record<string, QuizEntry> = {};
  for (const [slug, v] of Object.entries(obj(r["quiz"]))) {
    const q = obj(v);
    const isV2 = "a" in q && "t" in q;
    const a = obj(isV2 ? q["a"] : q);
    const clean: Record<string, boolean> = {};
    for (const [i, b] of Object.entries(a)) if (typeof b === "boolean") clean[i] = b;
    quiz[slug] = { a: clean, t: isV2 ? num(q["t"]) : 0 };
  }

  const progress: Record<string, ProgressItem> = {};
  for (const [id, v] of Object.entries(obj(r["progress"]))) {
    const p = obj(v);
    if (typeof p["done"] === "boolean" && typeof p["at"] === "string")
      progress[id] = { done: p["done"], at: p["at"], src: typeof p["src"] === "string" ? p["src"] : "sync" };
  }

  return { v: 2, reads, states, answers, quiz, progress, lastActivity: num(r["lastActivity"]) };
}

function pick<T>(a: Record<string, T>, b: Record<string, T>, newer: (x: T, y: T) => boolean): Record<string, T> {
  const out: Record<string, T> = { ...a };
  for (const [k, v] of Object.entries(b)) if (!(k in out) || newer(v, out[k]!)) out[k] = v;
  return out;
}

/** Mescla comutativa e idempotente: merge(a,b) == merge(b,a) e merge(a,a) == a. */
export function mergeStudyStates(x: StudyStateV2, y: StudyStateV2): StudyStateV2 {
  const reads: Record<string, number> = { ...x.reads };
  for (const [s, t] of Object.entries(y.reads)) reads[s] = s in reads ? Math.min(reads[s]!, t) : t;
  return {
    v: 2,
    reads,
    states: pick(x.states, y.states, (n, o) => {
      const dn = iso(n.lastReadAt), dout = iso(o.lastReadAt);
      if (dn !== dout) return dn > dout;
      // Empate de carimbo: fica o mais avançado, para o resultado não depender da ordem.
      return n.progress !== o.progress ? n.progress > o.progress : n.completed && !o.completed;
    }),
    answers: pick(x.answers, y.answers, (n, o) => {
      if (num(n.t) !== num(o.t)) return num(n.t) > num(o.t);
      return JSON.stringify(n) > JSON.stringify(o);
    }),
    quiz: pick(x.quiz, y.quiz, (n, o) => {
      if (n.t !== o.t) return n.t > o.t;
      // Sem carimbo (dados antigos) nos dois lados: une as respostas.
      return Object.keys(n.a).length > Object.keys(o.a).length;
    }),
    progress: pick(x.progress, y.progress, (n, o) => {
      const dn = iso(n.at), dout = iso(o.at);
      if (dn !== dout) return dn > dout;
      return n.done && !o.done;
    }),
    lastActivity: Math.max(x.lastActivity, y.lastActivity),
  };
}

/** JSON com chaves ordenadas, para comparar estados sem depender da ordem de inserção. */
export function canonicalJson(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map(canonicalJson).join(",")}]`;
  if (v && typeof v === "object")
    return `{${Object.keys(v as object)
      .sort()
      .filter((k) => (v as Record<string, unknown>)[k] !== undefined)
      .map((k) => `${JSON.stringify(k)}:${canonicalJson((v as Record<string, unknown>)[k])}`)
      .join(",")}}`;
  return JSON.stringify(v ?? null);
}

export const sameStudyState = (a: StudyStateV2, b: StudyStateV2) => canonicalJson(a) === canonicalJson(b);

/** Limite do banco (pg_column_size ≤ 1.048.576); fica uma folga para o formato binário do jsonb. */
export const STUDY_STATE_MAX_BYTES = 900_000;
export const studyStateBytes = (s: StudyStateV2) => new TextEncoder().encode(canonicalJson(s)).length;
