import test from "node:test";
import assert from "node:assert/strict";
import { recentPoliceEvidence } from "../src/lib/investigatorPriority.ts";
import { reviewedStudyTopic, matchesReviewedStudyLesson } from "../src/lib/investigatorStudyAliases.ts";
import { matchesMaterialScope } from "../src/lib/materialPractice.ts";

test("amostra policial conta cadernos distintos recentes e exclui autorais", () => {
  const q = { source: "official", board: "IDECAN", contest: "Polícia Civil do Acre", career: "Investigador", year: "2026" };
  assert.deepEqual(recentPoliceEvidence([q, q, { ...q, year: "2010" }, { ...q, source: "curated" },
    { ...q, board: "FGV", career: "Escrivão" }], 2027), { police: 2, idecan: 1 });
});
test("rótulos revisados ligam painel e material sem cruzar disciplinas", () => {
  assert.equal(reviewedStudyTopic("penal", ["Cadeia de custódia"]), "penal_prova");
  assert.equal(reviewedStudyTopic("port", ["Cadeia de custódia"]), undefined);
  assert.equal(matchesReviewedStudyLesson("Direito Processual Penal", ["Cadeia de custódia"], "Prova, perícia e identificação criminal"), true);
  assert.equal(matchesMaterialScope({ subject: "Direito Processual Penal", testedTopic: "Cadeia de custódia" },
    { subject: "Direito Processual Penal", topic: "Prova, perícia e identificação criminal" }), true);
  assert.equal(matchesReviewedStudyLesson("Direito Processual Penal", ["Cadeia de custódia"], "Inquérito policial"), false);
});

import { arqReadTopic } from "../src/data/arqSubtemas.ts";
import { pointOfQuestion, topicOfQuestion } from "../src/lib/studyPoints.ts";

test("Arquivologia: a leitura prevalece sobre o rótulo genérico e não mistura aulas", () => {
  const q = { id: "51a3bf6c-c91a-4018-b820-382b18cdde1a", source: "official", board: "AUTORAL", subject: "Arquivologia",
    syllabusTopicId: "2d81efdc-c368-4a26-a615-e667f7e9f453", testedTopic: "Arquivologia: avaliação documental" };
  assert.equal(arqReadTopic(q.id), "arq_ciclo");
  assert.equal(pointOfQuestion("arq_ciclo", q.id, [q.testedTopic]).id, "ciclo_valor");
  assert.equal(matchesMaterialScope(q, { subject: q.subject, topic: "Ciclo de vida dos documentos (três idades)" }), true);
  assert.equal(matchesMaterialScope(q, { subject: q.subject, topic: "Gestão documental" }), false);
  assert.equal(matchesMaterialScope({ ...q, id: "01681d74-bb87-4935-9379-c5e083346fc1" }, { subject: q.subject, topic: "Descrição e instrumentos de pesquisa" }), true);
  assert.equal(pointOfQuestion("arq_gest", "1277f016-e6f9-44b6-a7ac-05b70141d8c9", []).id, "gest_prot");
});

test("Estatística: média ponderada, variação percentual e intervalo interquartil", () => {
  const q = { id: "10413067-6300-4c23-8223-b42116b76785", source: "curated", board: "AUTORAL", subject: "Estatística",
    syllabusTopicId: "dcf59d51-2edf-4244-afc3-9cc5c43b17ba", testedTopic: "Média ponderada" };
  assert.equal(topicOfQuestion("estatistica", q.id, []), "tendencia");
  assert.equal(pointOfQuestion("tendencia", q.id, []).id, "ten_pond");
  assert.equal(matchesMaterialScope(q, { subject: q.subject, topic: "Medidas de tendência central" }), true);
  assert.equal(matchesMaterialScope(q, { subject: q.subject, topic: "Distribuição de frequências, tabelas e gráficos" }), false);
  assert.equal(pointOfQuestion("series", "066c56cf-2024-42ba-8a97-c332c4ccc110", []).id, "ser_pct");
  assert.equal(pointOfQuestion("posicao", "1bfc8015-0007-4437-9c0a-2fca23ff4032", []).id, "pos_box");
});

test("Os nomes do edital só aproximam disciplinas com vínculo PC-AC", () => {
  const q = { subject: "Realidade do Estado do Acre", testedTopic: "Geografia do Acre" };
  const scope = { subject: "Realidade do Acre", topic: "Geografia do Acre" };
  assert.equal(matchesMaterialScope(q, scope), false);
  assert.equal(matchesMaterialScope({ ...q, syllabusTopicId: "2e09c840-dc34-4ce5-9ce4-fde39a62ce61" }, scope), true);
});
