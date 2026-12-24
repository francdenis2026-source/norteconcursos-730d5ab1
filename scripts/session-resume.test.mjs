import test from "node:test";
import assert from "node:assert/strict";
import { readInProgressSessions, trainerResume, trainerSearchFromRoute } from "../src/lib/sessionResume.ts";
import { trainerRouteKey } from "../src/lib/internalNavigation.ts";

const store = (entries) => ({ getItem: (key) => entries[key] ?? null });
const route = trainerRouteKey({ contest: "Polícia Civil do Estado do Paraná", year: "2026", go: "1", mode: "catalog", limit: "all" });
const bookmark = (extra = {}) => ({
  version: 1,
  route,
  savedAt: 1000,
  questions: Array.from({ length: 10 }, (_, i) => ({ id: `q${i}`, source: "official" })),
  index: 4,
  results: ["ok", "err", "skipped", "ok"],
  filters: { subject: "all", contest: "Polícia Civil do Estado do Paraná", year: "2026" },
  ...extra,
});

test("the trainer summary keeps right, wrong and skipped apart and counts what is left", () => {
  const s = trainerResume(store({ "trainer-bookmark:u": JSON.stringify(bookmark()) }), "u");
  assert.equal(s.position, 5);
  assert.deepEqual([s.correct, s.wrong, s.skipped, s.answered, s.remaining, s.total], [2, 1, 1, 3, 6, 10]);
  assert.match(s.title, /Paraná/);
});

test("the link back reproduces the exact filters the session was saved with", () => {
  const s = trainerResume(store({ "trainer-bookmark:u": JSON.stringify(bookmark()) }), "u");
  assert.deepEqual(s.search, { contest: "Polícia Civil do Estado do Paraná", year: "2026", go: "1", mode: "catalog", limit: "all" });
  assert.deepEqual(trainerSearchFromRoute(route), s.search);
  assert.deepEqual(trainerSearchFromRoute('[["evil","x"],["year","2026"]]'), { year: "2026" });
  assert.deepEqual(trainerSearchFromRoute("not json"), {});
});

test("a finished, corrupt or foreign bookmark is never offered", () => {
  assert.equal(trainerResume(store({ "trainer-bookmark:u": JSON.stringify(bookmark({ index: 10 })) }), "u"), null);
  assert.equal(trainerResume(store({ "trainer-bookmark:u": "{" }), "u"), null);
  assert.equal(trainerResume(store({ "trainer-bookmark:other": JSON.stringify(bookmark()) }), "u"), null);
  assert.equal(trainerResume(store({}), "u"), null);
});

const draft = (extra = {}) => ({
  version: 1,
  owner: "u",
  scope: "contests",
  title: "Prova — PC-PR 2026",
  phase: "active",
  startedAt: 1_000_000,
  durationMinutes: 60,
  endedAt: null,
  questions: ["a", "b", "c", "d"].map((id) => ({ id })),
  answers: { a: "A", b: "B" },
  skipped: ["c", "a"],
  currentIndex: 2,
  ...extra,
});

test("the simulator summary shows answered, skipped and blank without revealing correctness", () => {
  const now = 1_000_000 + 10 * 60_000;
  const [s] = readInProgressSessions(store({ "norte:simulator:v1:u:contests": JSON.stringify(draft()) }), "u", now);
  assert.equal(s.kind, "simulator");
  assert.deepEqual([s.answered, s.skipped, s.remaining, s.position, s.total], [2, 1, 2, 3, 4]);
  assert.equal(s.correct, null);
  assert.equal(s.wrong, null);
  assert.equal(s.secondsLeft, 50 * 60);
  assert.equal(s.to, "/dashboard/mock-exams");
});

test("an expired or unsaved simulator is flagged and the ENEM scope links to its own mode", () => {
  const late = 1_000_000 + 2 * 3600_000;
  const store2 = store({
    "norte:simulator:v1:u:contests": JSON.stringify(draft()),
    "norte:simulator:v1:u:enem": JSON.stringify(draft({ phase: "result", endedAt: 1_000_500 })),
  });
  const sessions = readInProgressSessions(store2, "u", late);
  assert.equal(sessions.length, 2);
  assert.equal(sessions[0].secondsLeft, 0);
  assert.equal(sessions[1].unsavedResult, true);
  assert.deepEqual(sessions[1].search, { mode: "enem" });
});

test("guests and demo users have nothing to resume", () => {
  assert.deepEqual(readInProgressSessions(store({}), "demo-user", 0), []);
  assert.deepEqual(readInProgressSessions(store({}), "", 0), []);
});

import { discardLocalSession, sessionSnapshotScope, sessionStorageKeys } from "../src/lib/sessionResume.ts";

test("closing a session removes only its own local marker and names its account row", () => {
  const trainer = trainerResume(store({ "trainer-bookmark:u": JSON.stringify(bookmark()) }), "u");
  const enem = { kind: "simulator", search: { mode: "enem" } };
  const contests = { kind: "simulator", search: {} };
  assert.deepEqual(sessionStorageKeys(trainer, "u"), ["trainer-bookmark:u"]);
  assert.deepEqual(sessionStorageKeys(enem, "u"), ["norte:simulator:v1:u:enem"]);
  assert.deepEqual(sessionStorageKeys(contests, "u"), ["norte:simulator:v1:u:contests"]);
  assert.equal(sessionSnapshotScope(trainer), "trainer");
  assert.equal(sessionSnapshotScope(enem), "enem");
  assert.equal(sessionSnapshotScope(contests), "contests");
  const removed = [];
  const throwing = { removeItem: () => { throw new Error("blocked"); } };
  discardLocalSession({ removeItem: (k) => removed.push(k) }, "u", trainer, throwing);
  assert.deepEqual(removed, ["trainer-bookmark:u"]);
});

test("malformed simulator bookmarks are rejected instead of showing misleading progress", () => {
  const now = 1_000_000 + 10 * 60_000;
  const invalid = [
    { questions: [{ id: "a" }, { id: "a" }] },
    { questions: [{ id: "" }] },
    { answers: { ghost: "A" } },
    { answers: { a: "Z" } },
    { skipped: ["ghost"] },
    { currentIndex: 4 },
    { currentIndex: -1 },
    { durationMinutes: 0 },
    { durationMinutes: 721 },
    { startedAt: now + 1 },
    { phase: "active", endedAt: 1_000_001 },
    { phase: "result", endedAt: null },
    { phase: "result", endedAt: now + 1 },
  ];
  for (const patch of invalid) {
    const raw = draft({ ...patch });
    const sessions = readInProgressSessions(
      store({ "norte:simulator:v1:u:contests": JSON.stringify(raw) }),
      "u",
      now,
    );
    assert.deepEqual(sessions, [], JSON.stringify(patch));
  }
});

test("a valid expired active simulator remains resumable without receiving extra time", () => {
  const now = 1_000_000 + 2 * 3600_000;
  const [session] = readInProgressSessions(
    store({ "norte:simulator:v1:u:contests": JSON.stringify(draft()) }),
    "u",
    now,
  );
  assert.equal(session.secondsLeft, 0);
  assert.equal(session.answered, 2);
  assert.equal(session.position, 3);
});

import { hidePanelResume, panelResumes } from "../src/lib/sessionResume.ts";

const panelStore = (entries) => {
  const map = new Map(Object.entries(entries).map(([k, v]) => [k, typeof v === "string" ? v : JSON.stringify(v)]));
  return { get length() { return map.size; }, key: (i) => [...map.keys()][i] ?? null, getItem: (k) => map.get(k) ?? null, setItem: (k, v) => map.set(k, v) };
};
const round = (extra = {}) => ({
  ids: ["a", "b", "c", "d", "e"], skipped: ["b"], at: "d", paused: true,
  resume: { to: "/dashboard/painel-investigador", search: { d: "arquivologia", a: "arq_1", v: "treino" }, origin: "all", title: "Gestão", correct: 1, wrong: 1, savedAt: 5000 },
  ...extra,
});

test("a question panel left halfway is offered with the way back to it", () => {
  const [s, ...rest] = panelResumes(panelStore({ "topic-panel:v1:u:Arquivologia:Gestão:all": round(), "topic-panel:v1:other:X:Y": round(), "topic-panel-auto": "on" }), "u");
  assert.equal(rest.length, 0);
  assert.deepEqual([s.position, s.total, s.answered, s.skipped, s.remaining, s.origin], [4, 5, 2, 1, 2, "all"]);
  assert.deepEqual(s.search, { d: "arquivologia", a: "arq_1", v: "treino" });
});

test("a panel only opened, finished, corrupt or with a foreign address is not offered", () => {
  const bad = [round({ resume: undefined }), round({ skipped: ["b", "c", "d"] }), "{", round({ resume: { ...round().resume, to: "https://x.test" } })];
  for (const value of bad) assert.deepEqual(panelResumes(panelStore({ "topic-panel:v1:u:k": value }), "u"), []);
});

test("hiding the panel reminder keeps the round itself", () => {
  const store = panelStore({ "topic-panel:v1:u:k": round() });
  hidePanelResume(store, "topic-panel:v1:u:k");
  assert.deepEqual(panelResumes(store, "u"), []);
  assert.deepEqual(JSON.parse(store.getItem("topic-panel:v1:u:k")).ids, round().ids);
});
