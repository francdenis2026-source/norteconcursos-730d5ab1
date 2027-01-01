/**
 * Progresso único de estudo (etapa 5 da consolidação do material didático).
 *
 * Antes, cada tela guardava o "estudado" numa chave própria do localStorage e
 * marcar numa tela não aparecia nas outras:
 *  - Edital geral:      `norte-edital-progress:<editionId>`            (SEM usuário — vazava entre contas)
 *  - Disciplinas:       `norte-edital-progress:<userId>:<editionId>`  (por usuário, mas outra chave)
 *  - Checklist PC-AC:   `norte:pcac-verticalizado:v2:<userId>:<cargo>` (por usuário)
 *  - Biblioteca:        `norte-library-study-state:<userId>` / `norte-library-read:<userId>`
 *  - Trilhas:           `trilha-feitas:<slug>`                         (SEM usuário)
 *  - Estudo PC-AC (iframe srcDoc, mesma origem): `pcac_seen`, `pcac_prog`,
 *    `pcac_plan_done` etc., todas SEM usuário; os guias por disciplina já
 *    escreviam direto na chave do checklist via `window.__NC_EDL__`.
 *
 * Este serviço é a fonte única: uma chave por usuário,
 * `norte:study-progress:<userId>`, com itens identificados por id estável
 * (ver construtores abaixo). Desmarcar grava uma lápide (`done:false`) para a
 * migração/ponte não ressuscitarem o item. As chaves antigas NUNCA são
 * apagadas nem alteradas pela migração — ela só lê e copia o que falta, uma
 * única vez por fonte (idempotente, sem perda).
 *
 * Chaves legadas sem usuário (edital geral e trilhas) são reivindicadas pelo
 * primeiro usuário logado que migrar neste navegador (marca
 * `norte:study-progress:claimed:<chaveLegada>`), para o progresso antigo não
 * vazar para a próxima conta que entrar no mesmo navegador. Quem já tinha
 * marcado continua vendo; a outra conta, não.
 *
 * A ponte do iframe (`src/estudo/nv-progresso.js`) não conhece o usuário
 * (o Estudo PC-AC só recebe `window.__PC__` com área/assunto), então espelha
 * os assuntos estudados numa chave-ponte sem usuário
 * (`norte:study-progress:bridge:pcac-estudo`) e o pai importa para o usuário
 * logado respeitando as lápides. Ressalva conhecida: as chaves `pcac_*` do
 * iframe já eram compartilhadas entre contas neste navegador; a ponte herda
 * isso até o iframe receber o uid e escopar as próprias chaves.
 *
 * O núcleo é puro (storage injetável) para ser testável em node puro;
 * os wrappers de navegador emitem `norte:study-progress` e escutam o evento
 * `storage` para sincronizar abas/telas.
 */

export const STUDY_PROGRESS_EVENT = "norte:study-progress";
export const STUDY_PROGRESS_BRIDGE_KEY = "norte:study-progress:bridge:pcac-estudo";
const CLAIM_PREFIX = "norte:study-progress:claimed:";

export interface StudyProgressStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?(key: string): void;
  /** Todas as chaves (para varrer as legadas); sem isso a migração só lê as conhecidas por nome. */
  keys?(): string[];
}

export interface StudyProgressItem {
  done: boolean;
  /** ISO da última marcação/desmarcação. */
  at: string;
  /** Origem: tela que marcou ou fonte da migração. */
  src: string;
}

export interface StudyProgressState {
  v: 1;
  items: Record<string, StudyProgressItem>;
  /** Fontes legadas já migradas para este usuário (idempotência). */
  migrated: Record<string, string>;
}

export const studyProgressKey = (userId: string) => `norte:study-progress:${userId || "guest"}`;

/** Normaliza disciplina/assunto para id estável entre telas (sem acento/caixa/pontuação). */
export function normalizeStudyText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const studyTopicId = (discipline: string, topic: string) =>
  `topico:${normalizeStudyText(discipline)}::${normalizeStudyText(topic)}`;
export const materialProgressId = (slug: string) => `material:${slug}`;
export const editalProgressId = (editionId: string, topicId: string) =>
  `edital:${editionId}:${topicId}`;
export const pcAcChecklistProgressId = (cargo: string, itemId: string) =>
  `pcac-checklist:${cargo}:${itemId}`;
export const trackLessonProgressId = (trackSlug: string, lessonId: string) =>
  `trilha:${trackSlug}:${lessonId}`;
export const pcAcEstudoProgressId = (topicId: string) => `pcac-estudo:${topicId}`;

export function parseStudyProgress(raw: string | null): StudyProgressState {
  const empty: StudyProgressState = { v: 1, items: {}, migrated: {} };
  if (!raw) return empty;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return empty;
    const obj = parsed as Record<string, unknown>;
    const items: Record<string, StudyProgressItem> = {};
    if (obj["items"] && typeof obj["items"] === "object" && !Array.isArray(obj["items"])) {
      for (const [id, value] of Object.entries(obj["items"] as Record<string, unknown>)) {
        if (!value || typeof value !== "object") continue;
        const item = value as Record<string, unknown>;
        if (typeof item["done"] !== "boolean") continue;
        items[id] = {
          done: item["done"],
          at: typeof item["at"] === "string" ? item["at"] : "",
          src: typeof item["src"] === "string" ? item["src"] : "",
        };
      }
    }
    const migrated: Record<string, string> = {};
    if (obj["migrated"] && typeof obj["migrated"] === "object" && !Array.isArray(obj["migrated"])) {
      for (const [key, value] of Object.entries(obj["migrated"] as Record<string, unknown>))
        if (typeof value === "string") migrated[key] = value;
    }
    return { v: 1, items, migrated };
  } catch {
    return empty;
  }
}

export function readStudyProgress(
  storage: StudyProgressStorage,
  userId: string,
): StudyProgressState {
  try {
    return parseStudyProgress(storage.getItem(studyProgressKey(userId)));
  } catch {
    return { v: 1, items: {}, migrated: {} };
  }
}

function writeStudyProgress(
  storage: StudyProgressStorage,
  userId: string,
  state: StudyProgressState,
) {
  storage.setItem(studyProgressKey(userId), JSON.stringify(state));
}

/**
 * Funde linhas vindas da conta (tabela study_topic_progress) no estado local, sem nunca
 * sobrescrever um item que o aluno já decidiu neste navegador (marcado ou com lápide de
 * desmarcação) — mesma regra já usada pela migração das chaves legadas acima. Só preenche o
 * que falta aqui (ex.: primeira vez neste aparelho, ou depois de limpar os dados do site).
 */
export function mergeAccountProgress(
  state: StudyProgressState,
  rows: { id: string; done: boolean; at: string; src: string }[],
): { state: StudyProgressState; added: number } {
  let added = 0;
  for (const row of rows) {
    if (!row.id || state.items[row.id]) continue;
    state.items[row.id] = { done: row.done, at: row.at, src: row.src };
    added += 1;
  }
  return { state, added };
}

/** Ids marcados como estudados (opcionalmente só os de um prefixo, ex.: "material:"). */
export function doneStudyIds(state: StudyProgressState, prefix?: string): Set<string> {
  const done = new Set<string>();
  for (const [id, item] of Object.entries(state.items))
    if (item.done && (!prefix || id.startsWith(prefix))) done.add(id);
  return done;
}

export function isStudyDone(state: StudyProgressState, id: string): boolean {
  return state.items[id]?.done === true;
}

/** Marca/desmarca um item (desmarcar grava lápide). Devolve o estado novo. */
export function setStudyItem(
  storage: StudyProgressStorage,
  userId: string,
  id: string,
  done: boolean,
  src: string,
  now: string = new Date().toISOString(),
): StudyProgressState {
  const state = readStudyProgress(storage, userId);
  state.items[id] = { done, at: now, src };
  writeStudyProgress(storage, userId, state);
  return state;
}

/* ------------------------------------------------------------------ */
/* Migração das chaves legadas (somente leitura nas antigas)           */
/* ------------------------------------------------------------------ */

function parseJson(raw: string | null): unknown {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

/**
 * Copia para o serviço o progresso das chaves antigas conhecidas, uma única
 * vez por fonte e sem apagar nada. Item já presente (inclusive lápide de
 * desmarcação) nunca é sobrescrito pela migração.
 */
export function migrateLegacyStudyProgress(
  storage: StudyProgressStorage,
  userId: string,
  now: string = new Date().toISOString(),
): { added: number; sources: string[] } {
  const state = readStudyProgress(storage, userId);
  const keys = storage.keys?.() ?? [];
  let added = 0;
  const sources: string[] = [];

  const add = (id: string, src: string) => {
    if (state.items[id]) return; // já marcado ou desmarcado pelo aluno: não ressuscita
    state.items[id] = { done: true, at: now, src };
    added += 1;
  };

  /** Fonte legada sem usuário: só o primeiro usuário a migrar a reivindica. */
  const claimable = (legacyKey: string): boolean => {
    const claimedBy = storage.getItem(CLAIM_PREFIX + legacyKey);
    if (claimedBy && claimedBy !== userId) return false;
    if (!claimedBy) {
      try {
        storage.setItem(CLAIM_PREFIX + legacyKey, userId);
      } catch {
        /* sem armazenamento: a marca de migração no estado ainda protege */
      }
    }
    return true;
  };

  const migrateSource = (legacyKey: string, collect: () => void) => {
    if (state.migrated[legacyKey]) return;
    collect();
    state.migrated[legacyKey] = now;
    sources.push(legacyKey);
  };

  for (const key of keys) {
    // Edital geral sem usuário: norte-edital-progress:<editionId> {topicId:bool}
    // Disciplinas por usuário:  norte-edital-progress:<userId>:<editionId> {topicId:bool}
    if (key.startsWith("norte-edital-progress:")) {
      const rest = key.slice("norte-edital-progress:".length);
      const parts = rest.split(":");
      if (parts.length === 1 && parts[0]) {
        const editionId = parts[0];
        migrateSource(key, () => {
          if (!claimable(key)) return;
          const progress = parseJson(storage.getItem(key));
          if (!isRecord(progress)) return;
          for (const [topicId, done] of Object.entries(progress))
            if (done === true) add(editalProgressId(editionId, topicId), "migracao:edital-geral");
        });
      } else if (parts.length === 2 && parts[0] === userId && parts[1]) {
        const editionId = parts[1];
        migrateSource(key, () => {
          const progress = parseJson(storage.getItem(key));
          if (!isRecord(progress)) return;
          for (const [topicId, done] of Object.entries(progress))
            if (done === true) add(editalProgressId(editionId, topicId), "migracao:disciplinas");
        });
      }
      continue;
    }

    // Checklist PC-AC: norte:pcac-verticalizado:v2:<userId>:<cargo> {itemId:"estudado"|"a-estudar"}
    if (key.startsWith("norte:pcac-verticalizado:v2:")) {
      const rest = key.slice("norte:pcac-verticalizado:v2:".length);
      const sep = rest.lastIndexOf(":");
      if (sep > 0 && rest.slice(0, sep) === userId) {
        const cargo = rest.slice(sep + 1);
        migrateSource(key, () => {
          const progress = parseJson(storage.getItem(key));
          if (!isRecord(progress)) return;
          for (const [itemId, status] of Object.entries(progress))
            if (status === "estudado")
              add(pcAcChecklistProgressId(cargo, itemId), "migracao:checklist-pcac");
        });
      }
      continue;
    }

    // Trilhas sem usuário: trilha-feitas:<slug> [lessonId]
    if (key.startsWith("trilha-feitas:")) {
      const slug = key.slice("trilha-feitas:".length);
      if (!slug) continue;
      migrateSource(key, () => {
        if (!claimable(key)) return;
        const done = parseJson(storage.getItem(key));
        if (!Array.isArray(done)) return;
        for (const lessonId of done)
          if (typeof lessonId === "string" && lessonId)
            add(trackLessonProgressId(slug, lessonId), "migracao:trilhas");
      });
    }
  }

  // Biblioteca (chaves por usuário conhecidas pelo nome):
  // norte-library-study-state:<userId> {slug:{completed}} — "lido" (read) não é concluído.
  const libraryKey = `norte-library-study-state:${userId}`;
  if (storage.getItem(libraryKey) !== null) {
    migrateSource(libraryKey, () => {
      const states = parseJson(storage.getItem(libraryKey));
      if (!isRecord(states)) return;
      for (const [slug, value] of Object.entries(states))
        if (isRecord(value) && value["completed"] === true)
          add(materialProgressId(slug), "migracao:biblioteca");
    });
  }

  // Ponte do Estudo PC-AC (iframe): {items:{<id>:{at, nome?, disciplina?}}}
  // Importação contínua (novos assuntos aparecem com o tempo), respeitando lápides.
  const bridge = parseJson(storage.getItem(STUDY_PROGRESS_BRIDGE_KEY));
  if (isRecord(bridge) && isRecord(bridge["items"])) {
    for (const [id, value] of Object.entries(bridge["items"])) {
      const at = isRecord(value) && typeof value["at"] === "string" ? value["at"] : now;
      const current = state.items[id];
      if (current && !current.done && current.at >= at) continue; // desmarcado depois: não ressuscita
      if (!current) add(id, "ponte:estudo-pcac");
    }
  }

  if (sources.length > 0 || added > 0) writeStudyProgress(storage, userId, state);
  return { added, sources };
}

/* ------------------------------------------------------------------ */
/* Wrappers de navegador                                               */
/* ------------------------------------------------------------------ */

function browserStorage(): StudyProgressStorage | null {
  if (typeof window === "undefined") return null;
  try {
    const ls = window.localStorage;
    return {
      getItem: (key) => ls.getItem(key),
      setItem: (key, value) => ls.setItem(key, value),
      removeItem: (key) => ls.removeItem(key),
      keys: () => Object.keys(ls),
    };
  } catch {
    return null;
  }
}

function emitStudyProgress(userId: string, id?: string) {
  if (typeof window === "undefined") return;
  // Microtask: algumas telas marcam dentro de updater de estado; avisar os
  // ouvintes de forma síncrona chamaria setState durante a renderização.
  queueMicrotask(() =>
    window.dispatchEvent(new CustomEvent(STUDY_PROGRESS_EVENT, { detail: { userId, id } })),
  );
}

let lastEnsure: { userId: string; at: number } | null = null;

/** Migra as chaves legadas (idempotente) e devolve o estado atual do usuário. */
export function ensureStudyProgress(userId: string): StudyProgressState {
  const storage = browserStorage();
  if (!storage) return { v: 1, items: {}, migrated: {} };
  // Telas de lista chamam isto por item: a varredura das chaves legadas roda
  // no máximo a cada 2 s por usuário (a ponte do iframe entra na próxima).
  const now = Date.now();
  if (!lastEnsure || lastEnsure.userId !== userId || now - lastEnsure.at > 2000) {
    lastEnsure = { userId, at: now };
    try {
      const { added, sources } = migrateLegacyStudyProgress(storage, userId);
      if (added > 0 || sources.length > 0) emitStudyProgress(userId);
    } catch {
      /* armazenamento indisponível: o progresso antigo continua nas chaves legadas */
    }
  }
  return readStudyProgress(storage, userId);
}

/**
 * Espelha a marcação na conta (tabela study_topic_progress), melhor esforço: import dinâmico
 * (não entra no bundle nem roda em teste de node por estática) e falha em silêncio sem rede —
 * o navegador continua sendo a fonte imediata, a conta só evita perder o progresso ao trocar
 * de aparelho ou limpar os dados do site.
 */
function pushStudyItemToAccount(userId: string, id: string, done: boolean, src: string): void {
  if (!userId || typeof window === "undefined") return;
  void import("@/integrations/supabase/client")
    .then(({ supabase }) => {
      // Cast: a função ainda não está nos tipos gerados do Supabase (migração aplicada manualmente por Franc).
      const rpc = supabase.rpc.bind(supabase) as unknown as (
        fn: string,
        args: Record<string, unknown>,
      ) => Promise<{ error: unknown }>;
      return rpc("record_study_topic_progress", { _item_id: id, _done: done, _src: src });
    })
    .catch(() => {
      /* sem rede ou migração ainda não aplicada: tenta de novo na próxima marcação */
    });
}

export function markStudied(userId: string, id: string, src: string): void {
  const storage = browserStorage();
  if (!storage) return;
  try {
    setStudyItem(storage, userId, id, true, src);
    emitStudyProgress(userId, id);
    pushStudyItemToAccount(userId, id, true, src);
  } catch {
    /* sem armazenamento: marcação vale só nesta sessão, na tela que chamou */
  }
}

export function unmarkStudied(userId: string, id: string, src: string): void {
  const storage = browserStorage();
  if (!storage) return;
  try {
    setStudyItem(storage, userId, id, false, src);
    emitStudyProgress(userId, id);
    pushStudyItemToAccount(userId, id, false, src);
  } catch {
    /* idem */
  }
}

/**
 * Traz da conta o que falta no aparelho atual (nunca sobrescreve uma decisão já tomada aqui —
 * ver mergeAccountProgress). Chamar uma vez por sessão, ao carregar a área do aluno logada.
 * Melhor esforço: sem rede, segue só com o progresso local e tenta de novo na próxima sessão.
 */
export async function hydrateStudyProgressFromAccount(userId: string): Promise<void> {
  if (!userId) return;
  const storage = browserStorage();
  if (!storage) return;
  try {
    const { supabase } = await import("@/integrations/supabase/client");
    // Cast: a função ainda não está nos tipos gerados do Supabase (migração aplicada manualmente por Franc).
    const rpc = supabase.rpc.bind(supabase) as unknown as (
      fn: string,
      args?: Record<string, unknown>,
    ) => Promise<{
      data: { item_id: string; done: boolean; src: string | null; updated_at: string | null }[] | null;
      error: unknown;
    }>;
    const { data, error } = await rpc("my_study_topic_progress");
    if (error || !data?.length) return;
    const state = readStudyProgress(storage, userId);
    const { state: merged, added } = mergeAccountProgress(
      state,
      data.map((row) => ({
        id: row.item_id,
        done: row.done,
        at: row.updated_at ?? new Date().toISOString(),
        src: row.src || "conta",
      })),
    );
    if (added > 0) {
      writeStudyProgress(storage, userId, merged);
      emitStudyProgress(userId);
    }
  } catch {
    /* sem rede ou tabela ainda não migrada: segue só com o progresso local */
  }
}

export function readDoneStudyIds(userId: string, prefix?: string): Set<string> {
  const storage = browserStorage();
  if (!storage) return new Set();
  return doneStudyIds(readStudyProgress(storage, userId), prefix);
}

/** Assina mudanças do progresso (mesma aba via CustomEvent, outras via storage). */
export function subscribeStudyProgress(onChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (event: StorageEvent) => {
    if (
      event.key === null ||
      event.key.startsWith("norte:study-progress:") ||
      event.key === STUDY_PROGRESS_BRIDGE_KEY
    )
      onChange();
  };
  window.addEventListener(STUDY_PROGRESS_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(STUDY_PROGRESS_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}
