import test from "node:test";
import assert from "node:assert/strict";
import {
  STUDY_PROGRESS_BRIDGE_KEY,
  doneStudyIds,
  editalProgressId,
  isStudyDone,
  materialProgressId,
  mergeAccountProgress,
  migrateLegacyStudyProgress,
  normalizeStudyText,
  pcAcChecklistProgressId,
  readStudyProgress,
  setStudyItem,
  studyProgressKey,
  studyTopicId,
  trackLessonProgressId,
} from "../src/lib/studyProgress.ts";

function fakeStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    map,
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: (key) => map.delete(key),
    keys: () => [...map.keys()],
  };
}

const NOW = "2026-12-12T12:00:00.000Z";

test("ids estáveis normalizam acento/caixa", () => {
  assert.equal(normalizeStudyText("Língua Portuguesa"), "lingua-portuguesa");
  assert.equal(
    studyTopicId("Português", "Crase: uso obrigatório"),
    "topico:portugues::crase-uso-obrigatorio",
  );
});

test("marcar/desmarcar grava lápide e lê o conjunto", () => {
  const storage = fakeStorage();
  setStudyItem(storage, "u1", materialProgressId("lei-8112"), true, "biblioteca", NOW);
  let state = readStudyProgress(storage, "u1");
  assert.equal(isStudyDone(state, "material:lei-8112"), true);
  assert.deepEqual([...doneStudyIds(state, "material:")], ["material:lei-8112"]);
  setStudyItem(storage, "u1", materialProgressId("lei-8112"), false, "biblioteca", NOW);
  state = readStudyProgress(storage, "u1");
  assert.equal(isStudyDone(state, "material:lei-8112"), false);
  assert.equal(state.items["material:lei-8112"].done, false); // lápide, não some
});

test("isolamento por usuário: um não enxerga o progresso do outro", () => {
  const storage = fakeStorage();
  setStudyItem(storage, "u1", editalProgressId("ed1", "t1"), true, "edital-geral", NOW);
  assert.equal(isStudyDone(readStudyProgress(storage, "u2"), "edital:ed1:t1"), false);
  assert.notEqual(studyProgressKey("u1"), studyProgressKey("u2"));
});

test("migração copia todas as fontes legadas sem apagar nem alterar as antigas", () => {
  const legacy = {
    "norte-edital-progress:ed1": JSON.stringify({ t1: true, t2: false }),
    "norte-edital-progress:u1:ed2": JSON.stringify({ t9: true }),
    "norte-edital-progress:u2:ed2": JSON.stringify({ t8: true }),
    "norte:pcac-verticalizado:v2:u1:investigador": JSON.stringify({
      "Básicos::portugues::0::1": "estudado",
      "Básicos::portugues::0::2": "a-estudar",
    }),
    "norte:pcac-verticalizado:v2:u2:investigador": JSON.stringify({
      "Básicos::portugues::1::0": "estudado",
    }),
    "trilha-feitas:portugues": JSON.stringify(["aula-1", "aula-2"]),
    "norte-library-study-state:u1": JSON.stringify({
      "material-a": { progress: 100, completed: true },
      "material-b": { progress: 40, completed: false },
    }),
    "norte-library-read:u1": JSON.stringify(["material-c"]), // lido != concluído
  };
  const storage = fakeStorage(legacy);
  const { added } = migrateLegacyStudyProgress(storage, "u1", NOW);
  const state = readStudyProgress(storage, "u1");
  assert.equal(added, 6);
  assert.equal(isStudyDone(state, editalProgressId("ed1", "t1")), true);
  assert.equal(isStudyDone(state, editalProgressId("ed1", "t2")), false);
  assert.equal(isStudyDone(state, editalProgressId("ed2", "t9")), true);
  assert.equal(isStudyDone(state, editalProgressId("ed2", "t8")), false); // chave do u2
  assert.equal(
    isStudyDone(state, pcAcChecklistProgressId("investigador", "Básicos::portugues::0::1")),
    true,
  );
  assert.equal(
    isStudyDone(state, pcAcChecklistProgressId("investigador", "Básicos::portugues::0::2")),
    false, // "a-estudar" não é concluído
  );
  assert.equal(isStudyDone(state, trackLessonProgressId("portugues", "aula-1")), true);
  assert.equal(isStudyDone(state, materialProgressId("material-a")), true);
  assert.equal(isStudyDone(state, materialProgressId("material-b")), false);
  assert.equal(isStudyDone(state, materialProgressId("material-c")), false);
  for (const [key, value] of Object.entries(legacy))
    assert.equal(storage.getItem(key), value, `chave legada alterada: ${key}`);
});

test("migração é idempotente e não ressuscita item desmarcado", () => {
  const storage = fakeStorage({
    "norte-edital-progress:ed1": JSON.stringify({ t1: true }),
    "trilha-feitas:portugues": JSON.stringify(["aula-1"]),
  });
  migrateLegacyStudyProgress(storage, "u1", NOW);
  setStudyItem(storage, "u1", editalProgressId("ed1", "t1"), false, "edital-geral", NOW);
  const second = migrateLegacyStudyProgress(storage, "u1", NOW);
  assert.equal(second.added, 0);
  assert.deepEqual(second.sources, []);
  assert.equal(isStudyDone(readStudyProgress(storage, "u1"), "edital:ed1:t1"), false);
});

test("chave legada sem usuário é reivindicada pelo primeiro e não vaza p/ outra conta", () => {
  const storage = fakeStorage({
    "norte-edital-progress:ed1": JSON.stringify({ t1: true }),
    "trilha-feitas:portugues": JSON.stringify(["aula-1"]),
  });
  migrateLegacyStudyProgress(storage, "u1", NOW);
  migrateLegacyStudyProgress(storage, "u2", NOW);
  assert.equal(isStudyDone(readStudyProgress(storage, "u1"), "edital:ed1:t1"), true);
  assert.equal(isStudyDone(readStudyProgress(storage, "u2"), "edital:ed1:t1"), false);
  assert.equal(
    isStudyDone(readStudyProgress(storage, "u2"), trackLessonProgressId("portugues", "aula-1")),
    false,
  );
});

test("ponte do iframe importa assuntos estudados e respeita desmarcação posterior", () => {
  const storage = fakeStorage({
    [STUDY_PROGRESS_BRIDGE_KEY]: JSON.stringify({
      v: 1,
      items: {
        "pcac-estudo:port-crase": { at: "2026-12-10T10:00:00.000Z", nome: "Crase", disciplina: "port" },
        "topico:port::crase": { at: "2026-12-10T10:00:00.000Z" },
      },
    }),
  });
  migrateLegacyStudyProgress(storage, "u1", NOW);
  assert.equal(isStudyDone(readStudyProgress(storage, "u1"), "pcac-estudo:port-crase"), true);
  assert.equal(isStudyDone(readStudyProgress(storage, "u1"), "topico:port::crase"), true);
  // Aluno desmarca depois: a ponte (mesma data antiga) não ressuscita.
  setStudyItem(storage, "u1", "pcac-estudo:port-crase", false, "checklist-pcac", NOW);
  migrateLegacyStudyProgress(storage, "u1", NOW);
  assert.equal(isStudyDone(readStudyProgress(storage, "u1"), "pcac-estudo:port-crase"), false);
});

test("mesclar progresso da conta preenche o que falta, sem sobrescrever decisão local", () => {
  const storage = fakeStorage();
  setStudyItem(storage, "u1", "pcac-checklist:investigador:a1", true, "checklist-pcac", NOW);
  setStudyItem(storage, "u1", "pcac-checklist:investigador:a2", false, "checklist-pcac", NOW);
  const state = readStudyProgress(storage, "u1");
  const { state: merged, added } = mergeAccountProgress(state, [
    // Já decidido localmente (marcado): a conta não sobrescreve.
    { id: "pcac-checklist:investigador:a1", done: false, at: "2026-12-01T00:00:00.000Z", src: "conta" },
    // Já decidido localmente (lápide de desmarcação): a conta também não ressuscita.
    { id: "pcac-checklist:investigador:a2", done: true, at: "2026-12-01T00:00:00.000Z", src: "conta" },
    // Novo para este aparelho: a conta preenche.
    { id: "pcac-checklist:investigador:a3", done: true, at: "2026-12-01T00:00:00.000Z", src: "conta" },
  ]);
  assert.equal(added, 1);
  assert.equal(isStudyDone(merged, "pcac-checklist:investigador:a1"), true);
  assert.equal(isStudyDone(merged, "pcac-checklist:investigador:a2"), false);
  assert.equal(isStudyDone(merged, "pcac-checklist:investigador:a3"), true);
});

test("estado corrompido não quebra a leitura", () => {
  const storage = fakeStorage({ [studyProgressKey("u1")]: "{quebrado" });
  assert.deepEqual(readStudyProgress(storage, "u1").items, {});
  const { added } = migrateLegacyStudyProgress(
    fakeStorage({ "norte-edital-progress:ed1": "não-json" }),
    "u1",
    NOW,
  );
  assert.equal(added, 0);
});
