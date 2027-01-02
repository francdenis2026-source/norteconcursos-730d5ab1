import test from "node:test";
import assert from "node:assert/strict";
import { indexCatalog } from "../src/lib/investigatorCatalog.ts";

const q = (id, over = {}) => ({
  id, source: "official", table: "board_exam_questions", contest: "Prova X", year: "2026", career: "Investigador",
  board: "FGV", subject: "Contabilidade Geral", subtopic: null, text: "Enunciado " + id, answer: "A", explanation: "",
  legalBasis: [], checkedAt: null, difficulty: "medium", state: "AC", category: "x", ...over,
});
const SUBJ = { contabilidade: "Contabilidade Geral e Análise Financeira", penal: "Direito Penal e Processual Penal" };

test("questão mapeada recebe o assunto do painel e não duplica", () => {
  const g = indexCatalog([q("1", { subject: "Perícia Contábil e Financeira" }), q("2")], SUBJ,
    [{ question_id: "1", representative_id: "1", topic_key: "cont_mov" }]);
  const cont = g.get("contabilidade");
  assert.equal(cont.length, 2);
  assert.equal(cont.find((x) => x.q.id === "1").q.panelTopic, "cont_mov");
});

test("assunto avulso (+) não muda de disciplina e mapeamento com ! exclui", () => {
  const g = indexCatalog([q("3"), q("4")], SUBJ, [{ question_id: "4", representative_id: "4", topic_key: "!fora" }]);
  assert.deepEqual(g.get("contabilidade").map((x) => x.q.id), ["3"]);
});

test("IDECAN sem vínculo ou mapeamento fica fora do painel", () => {
  const g = indexCatalog([q("5", { board: "IDECAN" }), q("6", { board: "IDECAN" })], SUBJ,
    [{ question_id: "6", representative_id: "6", topic_key: "cont_dem" }]);
  assert.deepEqual(g.get("contabilidade").map((x) => x.q.id), ["6"]);
});

test("equivalentes entram uma única vez pelo representante", () => {
  const g = indexCatalog([q("7"), q("8")], SUBJ, [
    { question_id: "7", representative_id: "7", topic_key: "cont_conc" },
    { question_id: "8", representative_id: "7", topic_key: "cont_conc" }]);
  assert.equal(g.get("contabilidade").length, 1);
});

test("vínculos de estatística por nome completo entram na disciplina correta", () => {
  const g = indexCatalog([q("9", { subject: "Métodos quantitativos" }), q("10", { subject: "Métodos quantitativos" })],
    { estatistica: "Estatística" }, [
      { question_id: "9", representative_id: "9", topic_key: "correlacao" },
      { question_id: "10", representative_id: "10", topic_key: "binomial" },
    ]);
  assert.deepEqual(g.get("estatistica").map(x => x.q.id), ["9", "10"]);
});
