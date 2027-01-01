import test from "node:test";
import assert from "node:assert/strict";
import { hasStudyPoints, interleaveByTopic, topicOfQuestionFactory } from "../src/lib/topicPanelGrouping.ts";
import { planNextRound } from "../src/lib/nextRound.ts";

const q = (id, testedTopic, subject = "Arquivologia") => ({
  id,
  table: "board_exam_questions",
  subject,
  testedTopic,
  subtopic: "",
  text: "Enunciado qualquer.",
});

test("Assuntos desta rodada: rótulos diferentes do mesmo ponto de Gestão documental viram um grupo só", () => {
  const topicOf = topicOfQuestionFactory("arq_gest");
  const protocolo = [
    "Arquivologia: atribuições do serviço de protocolo",
    "Protocolo: funções arquivísticas",
    "Arquivologia: conceito de tramitação de documentos",
  ].map((label, i) => q(`p${i}`, label));
  const labels = new Set(protocolo.map(topicOf));
  assert.equal(labels.size, 1, [...labels].join(" | "));

  const metodos = ["Arquivologia: métodos de arquivamento por assunto", "Métodos de arquivamento e recuperação", "12 · Métodos de arquivamento e recuperação"]
    .map((label, i) => q(`m${i}`, label));
  assert.equal(new Set(metodos.map(topicOf)).size, 1);

  const classificacao = ["Classificação de documentos e vínculo arquivístico", "Classificação de documentos de arquivo: critérios", "03 · Classificação, ordenação e protocolo"]
    .map((label, i) => q(`c${i}`, label));
  assert.equal(new Set(classificacao.map(topicOf)).size, 1);
});

test("Assuntos desta rodada: sem assunto cadastrado (ex.: outra disciplina), usa o rótulo bruto da questão", () => {
  const topicOf = topicOfQuestionFactory(undefined);
  assert.equal(topicOf(q("x", "Concordância verbal", "Língua Portuguesa")), "Concordância verbal");
  const topicOfUnknownArea = topicOfQuestionFactory("area-sem-pontos");
  assert.equal(topicOfUnknownArea(q("y", "Qualquer coisa")), "Qualquer coisa");
});

test("hasStudyPoints: só assuntos com pontos cadastrados entram na rodada equilibrada", () => {
  assert.equal(hasStudyPoints("arq_gest"), true);
  assert.equal(hasStudyPoints("area-sem-pontos"), false);
  assert.equal(hasStudyPoints(undefined), false);
});

test("interleaveByTopic: intercala grupos na ordem de chegada, sem deixar um grupo grande dominar", () => {
  const items = [
    { id: "a1", g: "A" }, { id: "a2", g: "A" }, { id: "a3", g: "A" }, { id: "a4", g: "A" },
    { id: "b1", g: "B" },
    { id: "c1", g: "C" }, { id: "c2", g: "C" },
  ];
  const out = interleaveByTopic(items, (it) => it.g).map((it) => it.id);
  assert.deepEqual(out, ["a1", "b1", "c1", "a2", "c2", "a3", "a4"]);
});

test("planNextRound com balance: rodada sem histórico de erro ainda sai intercalada entre as partes", () => {
  const protocolo = ["pa", "pb"].map((id) => q(id, "Protocolo institucional e atribuições variáveis"));
  const geral = ["g1", "g2", "g3", "g4", "g5", "g6"].map((id) => q(id, "Gestão documental: conceito e fases"));
  const pool = [...geral, ...protocolo];
  const topicOf = topicOfQuestionFactory("arq_gest");
  const plan = planNextRound({
    pool, round: new Set(), skipped: new Set(), size: 4, idOf: (item) => item.id, topicOf,
    answers: { get: () => undefined, has: () => false }, balance: true,
  });
  assert.equal(plan.ids.filter((id) => id === "pa" || id === "pb").length, 2, plan.ids.join(","));
});
