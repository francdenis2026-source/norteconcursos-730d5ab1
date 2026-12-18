import test from "node:test";
import assert from "node:assert/strict";
import {
  EMPTY_STATE, mergeStudyStates, normalizeStudyState, sameStudyState, canonicalJson,
  studyStateBytes, STUDY_STATE_MAX_BYTES,
} from "../src/lib/studyStateMerge.ts";

const S = (o) => normalizeStudyState(o);

test("progresso local antigo (formato v1) é importado sem perda", () => {
  const v1 = { reads: ["a", "b"], states: { a: { progress: 40, completed: false, lastReadAt: "2026-12-01T10:00:00Z" } },
    answers: { q1: { s: "B", x: ["A"], t: 5 } }, quiz: { a: { 0: true, 1: false } } };
  const s = S(v1);
  assert.deepEqual(Object.keys(s.reads).sort(), ["a", "b"]);
  assert.equal(s.states.a.progress, 40);
  assert.equal(s.answers.q1.s, "B");
  assert.deepEqual(s.quiz.a, { a: { 0: true, 1: false }, t: 0 });
});

test("computador e celular: leitura continua no aparelho mais recente", () => {
  const pc = S({ states: { m: { progress: 30, completed: false, lastReadAt: "2026-12-18T10:00:00Z" } } });
  const cel = S({ states: { m: { progress: 70, completed: false, lastReadAt: "2026-12-18T11:00:00Z" } } });
  assert.equal(mergeStudyStates(pc, cel).states.m.progress, 70);
  assert.equal(mergeStudyStates(cel, pc).states.m.progress, 70);
});

test("versão antiga não sobrescreve a mais nova (reabrir material vence o concluído antigo)", () => {
  const antigo = S({ states: { m: { progress: 100, completed: true, lastReadAt: "2026-12-18T09:00:00Z" } } });
  const novo = S({ states: { m: { progress: 20, completed: false, lastReadAt: "2026-12-18T12:00:00Z" } } });
  const r = mergeStudyStates(antigo, novo);
  assert.equal(r.states.m.completed, false);
});

test("respostas independentes de aparelhos diferentes são unidas", () => {
  const a = S({ answers: { q1: { s: "A", t: 10 } } });
  const b = S({ answers: { q2: { s: "C", t: 11 } } });
  const r = mergeStudyStates(a, b);
  assert.equal(r.answers.q1.s, "A");
  assert.equal(r.answers.q2.s, "C");
});

test("alteração simultânea da mesma questão: vence a mais recente; lápide não ressuscita", () => {
  const velho = S({ answers: { q: { s: "A", t: 100 } } });
  const limpou = S({ answers: { q: { t: 200 } } });
  const r = mergeStudyStates(velho, limpou);
  assert.equal(r.answers.q.s, undefined);
  assert.equal(r.answers.q.t, 200);
});

test("bateria Certo/Errado: Refazer (vazio, mais novo) vence respostas antigas", () => {
  const antigo = S({ quiz: { m: { a: { 0: true, 1: true }, t: 100 } } });
  const refeito = S({ quiz: { m: { a: {}, t: 300 } } });
  assert.deepEqual(mergeStudyStates(antigo, refeito).quiz.m.a, {});
});

test("progresso único: desmarcar (done:false) mais novo vence marcação antiga", () => {
  const a = S({ progress: { "material:x": { done: true, at: "2026-12-10T00:00:00Z", src: "pc" } } });
  const b = S({ progress: { "material:x": { done: false, at: "2026-12-12T00:00:00Z", src: "cel" } } });
  assert.equal(mergeStudyStates(a, b).progress["material:x"].done, false);
});

test("mesclagem é comutativa, associativa e idempotente (repetição segura)", () => {
  const a = S({ reads: { m1: 5 }, answers: { q: { s: "A", t: 1 } }, lastActivity: 3 });
  const b = S({ reads: { m2: 7 }, answers: { q: { s: "B", t: 1 } }, lastActivity: 9 });
  const c = S({ states: { m1: { progress: 10, completed: false, lastReadAt: "2026-12-18T00:00:00Z" } } });
  assert.equal(canonicalJson(mergeStudyStates(a, b)), canonicalJson(mergeStudyStates(b, a)));
  assert.equal(canonicalJson(mergeStudyStates(mergeStudyStates(a, b), c)), canonicalJson(mergeStudyStates(a, mergeStudyStates(b, c))));
  const ab = mergeStudyStates(a, b);
  assert.ok(sameStudyState(mergeStudyStates(ab, ab), ab));
  assert.equal(ab.lastActivity, 9);
});

test("estado remoto vazio não apaga nada do local", () => {
  const local = S({ reads: ["x"], answers: { q: { s: "D", t: 4 } } });
  assert.ok(sameStudyState(mergeStudyStates(local, EMPTY_STATE), local));
});

test("dados inválidos ou maliciosos são descartados sem quebrar", () => {
  const s = S({ reads: 5, states: { m: "x" }, answers: { q: { s: 3, x: [1, "B"] } }, quiz: null, progress: { y: { done: "sim" } } });
  assert.equal(s.answers.q.s, undefined);
  assert.deepEqual(s.answers.q.x, ["B"]);
  assert.deepEqual(s.progress, {});
});

test("tamanho do JSON é medido contra o limite do banco", () => {
  const big = { answers: {} };
  for (let i = 0; i < 5000; i++) big.answers["q" + i] = { s: "A", x: ["B", "C"], t: 1700000000000 + i };
  const s = S(big);
  assert.ok(studyStateBytes(s) < STUDY_STATE_MAX_BYTES, "5 mil questões cabem com folga");
  for (let i = 5000; i < 40000; i++) big.answers["q" + i] = { s: "A", x: ["B", "C", "D", "E"], t: 1700000000000 + i };
  assert.ok(studyStateBytes(S(big)) > STUDY_STATE_MAX_BYTES, "acima do limite é detectado");
});
