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

import { reviewedPcacQuestion, distinctReviewedPcac, reviewedProgressIdentity, isSupplementaryLesson } from "../src/lib/pcacReviewedLessons.ts";
import { parseQuestion } from "../src/lib/questionFormat.ts";

const sample = [
  {"id":"e1cad586-253f-49ca-b101-012c262cfe4f","subject":"Língua Portuguesa","syllabusTopicId":"4a545820-c8db-449d-b9d2-29009a5f32de","testedTopic":"Pontuação","subtopic":"Ortografia oficial, acentuação e pontuação","answer":"C"},
  {"id":"686c6f52-3d26-476c-bd75-51697f3a1120","subject":"Língua Portuguesa","syllabusTopicId":"4a545820-c8db-449d-b9d2-29009a5f32de","testedTopic":"Semântica, ortografia e acentuação","subtopic":"Ortografia oficial, acentuação e pontuação","answer":"B"},
  {"id":"4fb15cd6-9ec1-489d-bd7c-49eb882ee3f1","subject":"Estatística","syllabusTopicId":"dcf59d51-2edf-4244-afc3-9cc5c43b17ba","testedTopic":"Eventos independentes e exclusivos","subtopic":"Probabilidade, eventos, espaço amostral e independência","answer":"B"},
  {"id":"fd929e18-e74a-4e2e-b5fa-1695cb9d4452","subject":"Estatística","syllabusTopicId":"dcf59d51-2edf-4244-afc3-9cc5c43b17ba","testedTopic":"Eventos independentes e exclusivos","subtopic":"Probabilidade, eventos, espaço amostral e independência","answer":"B"},
  {"id":"a9555d94-6b8d-4ec8-9f9b-d029ffa2464e","subject":"Raciocínio Lógico","syllabusTopicId":"92f3abc8-e74d-4eb2-9263-23e16e39d1d5","testedTopic":"Probabilidade","subtopic":"Probabilidade: união de eventos, condição e independência","answer":"C","text":"Se P(A) = 0,5, P(B) = 0,4 e P(A ∩ B) = 0,2, qual é o valor de P(A ∪ B)?\nA) 0,2\nB) 0,5\nC) 0,7\nD) 0,9\nE) 1,1."},
  {"id":"eb5741a6-c43e-436d-a06d-fa8496b0c9c6","subject":"Contabilidade Geral e Análise Financeira","syllabusTopicId":"9a3535c6-f720-472a-9138-8acf5f212b31","testedTopic":"Investimentos e consolidação","subtopic":"Investimentos, participação societária e dividendos","answer":"C"},
  {"id":"b639b1d9-50c6-45bc-bf19-9e497133c958","subject":"Legislação Institucional","syllabusTopicId":"d204d14f-8aa6-4c57-92ad-3fb3c3e901f1","testedTopic":"Investigação pelo delegado (Lei 12.830/2013)","subtopic":"Lei nº 12.830/2013: investigação criminal conduzida pelo delegado","answer":"B"},
  {"id":"ce151903-5f39-4897-96b9-786d3bab1250","subject":"Noções de Direito Administrativo","syllabusTopicId":"ec1c0da0-edef-4e18-b70a-ad0bc4a88aea","testedTopic":"Agentes públicos","subtopic":"Agentes públicos e regras constitucionais básicas","answer":"B"},
].map(q => ({ ...q, source: "curated", isOriginal: true, board: "AUTORAL — estilo IDECAN" }));

test("O mesmo subassunto não mistura pontuação e acentuação", () => {
  const [comma, accent] = sample;
  assert.equal(comma.subtopic, accent.subtopic);
  assert.equal(reviewedPcacQuestion(comma).topic, "port_pont");
  assert.equal(reviewedPcacQuestion(accent).topic, "port_sem");
  assert.equal(matchesMaterialScope(comma, { subject: comma.subject, topic: "Pontuação" }), true);
  assert.equal(matchesMaterialScope(accent, { subject: comma.subject, topic: "Pontuação" }), false);
  assert.equal(reviewedPcacQuestion({ ...comma, source: "personal" }), undefined);
  assert.equal(reviewedPcacQuestion({ ...comma, testedTopic: "Outro tema" }), undefined);
  assert.equal(reviewedPcacQuestion({ ...comma, syllabusTopicId: sample[2].syllabusTopicId }), undefined);
});

test("Variantes autorais só são agrupadas se coexistirem na seleção", () => {
  const [a, b] = sample.slice(2, 4);
  assert.deepEqual(distinctReviewedPcac([b, a]), [a]);
  assert.deepEqual(distinctReviewedPcac([b]), [b]);
  assert.deepEqual(distinctReviewedPcac([a, { ...b, source: "official" }]), [a, { ...b, source: "official" }]);
});

test("A notação P(A) não vira alternativa e o gabarito C é preservado", () => {
  const q = sample[4];
  const parsed = parseQuestion(q.text);
  assert.match(parsed.stem, /P\(A\).*P\(B\)/);
  assert.equal(parsed.options.map(o => o.letter).join(""), "ABCDE");
  assert.equal(parsed.options.find(o => o.letter === q.answer).text, "0,7");
  assert.equal(matchesMaterialScope(q, { subject: q.subject, topic: "Contagem e probabilidade" }), true);
});

test("Itens complementares ficam separados dos tópicos do edital", () => {
  assert.equal(reviewedPcacQuestion(sample[5]).topic, "+Normas contábeis avançadas");
  assert.equal(reviewedPcacQuestion(sample[6]).topic, "+Constituição, SUSP e Lei 12.830");
  assert.equal(reviewedPcacQuestion(sample[7]).topic, "dadm_ag");
});

test("O progresso de uma variante permanece acessível pela representante", () => {
  const id = q => "curated_question_catalog:" + q.id;
  assert.equal(reviewedProgressIdentity(id(sample[2])), reviewedProgressIdentity(id(sample[3])));
  assert.equal(reviewedProgressIdentity("board_exam_questions:" + sample[3].id), "board_exam_questions:" + sample[3].id);
});

test("Aulas de apoio não entram na prioridade do edital de Investigador", () => {
  for (const id of ["const_dp", "const_os", "comb", "cont_pericia", "ti_ia", "ti_leis", "port_red", "+Custos"])
    assert.equal(isSupplementaryLesson(id), true);
  for (const id of ["rl_comb", "rl_seq", "const_ac", "ti_cripto", "port_interp", "probabilidade"])
    assert.equal(isSupplementaryLesson(id), false);
});

test("Constituição do Acre: o nome curto leva à aula de segurança pública estadual", () => {
  const q = { subject: "Direito Constitucional", testedTopic: "Constituição do Acre" };
  assert.equal(matchesMaterialScope(q, { subject: q.subject, topic: "Constituição do Acre: segurança pública e Polícia Civil" }), true);
  assert.equal(matchesMaterialScope(q, { subject: q.subject, topic: "Ordem social" }), false);
});
