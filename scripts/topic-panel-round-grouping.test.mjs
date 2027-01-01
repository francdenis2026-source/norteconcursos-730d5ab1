import test from "node:test";
import assert from "node:assert/strict";
import { topicOfQuestionFactory } from "../src/lib/topicPanelGrouping.ts";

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
