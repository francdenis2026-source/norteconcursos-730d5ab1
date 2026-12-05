import test from "node:test";
import assert from "node:assert/strict";
import { analyzeErrors, firstAnswers, normalizeSubject, errorTone } from "../src/lib/errorAnalysis.ts";

const row = (key, subject, ok, at, topic = null, origin = "treino") => ({ key, subject, topic, ok, at, origin });

test("só a primeira resposta de cada questão conta", () => {
  const rows = [
    row("q1", "Português", false, "2026-12-01T10:00:00Z"),
    row("q1", "Português", true, "2026-12-02T10:00:00Z"),
    row("q2", "Português", true, "2026-12-01T11:00:00Z"),
  ];
  const first = firstAnswers(rows);
  assert.equal(first.length, 2);
  const a = analyzeErrors(rows);
  assert.equal(a.total, 2);
  assert.equal(a.wrong, 1);
  assert.equal(a.errorPct, 50);
});

test("disciplinas e assuntos saem do mais errado para o menos errado", () => {
  const rows = [];
  for (let i = 0; i < 6; i++) rows.push(row(`a${i}`, "Direito Penal", i < 4 ? false : true, `2026-12-0${i + 1}T10:00:00Z`, "Crimes contra a vida"));
  for (let i = 0; i < 6; i++) rows.push(row(`b${i}`, "Informática", i < 1 ? false : true, `2026-12-0${i + 1}T12:00:00Z`, "Redes"));
  const a = analyzeErrors(rows);
  assert.equal(a.bySubject[0].subject, "Direito Penal");
  assert.equal(a.bySubject[0].errorPct, 67);
  assert.equal(a.weakestSubjects[0].subject, "Direito Penal");
  assert.equal(a.byTopic[0].topic, "Crimes contra a vida");
  assert.equal(a.weakestTopics.length, 2);
});

test("amostra pequena não vira ponto fraco", () => {
  const rows = [row("x", "Arquivologia", false, "2026-12-01T10:00:00Z", "Protocolo"), row("y", "Arquivologia", false, "2026-12-01T10:05:00Z", "Protocolo")];
  const a = analyzeErrors(rows);
  assert.equal(a.weakestSubjects.length, 0);
  assert.equal(a.weakestTopics.length, 0);
  assert.equal(a.bySubject[0].errorPct, 100);
});

test("grafias da mesma disciplina são unificadas e 'Estudo PC-AC' fica de fora", () => {
  assert.equal(normalizeSubject("Noções de Informática"), "Informática");
  assert.equal(normalizeSubject("Contabilidade Geral e Análise Financeira"), "Contabilidade");
  assert.equal(normalizeSubject("Noções de Direito Penal e Processual Penal"), "Direito Penal");
  assert.equal(firstAnswers([row("z", "Estudo PC-AC", true, "2026-12-01T10:00:00Z")]).length, 0);
});

test("evolução semanal junta as respostas da mesma semana e faixas de erro", () => {
  const rows = [row("1", "RL", false, "2026-12-01T15:00:00Z"), row("2", "RL", true, "2026-12-03T15:00:00Z"), row("3", "RL", true, "2026-12-10T15:00:00Z")];
  const a = analyzeErrors(rows);
  assert.equal(a.weekly.length, 2);
  assert.equal(a.weekly[0].total, 2);
  assert.equal(a.weekly[0].errorPct, 50);
  assert.equal(errorTone(50), "hi");
  assert.equal(errorTone(35), "mid");
  assert.equal(errorTone(10), "lo");
});
