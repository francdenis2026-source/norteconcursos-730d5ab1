import test from "node:test";
import assert from "node:assert/strict";
import { withCurrentAnswers } from "../src/lib/simulatorAnswerKey.ts";
import { addReportLine, searchSupport, SUPPORT_TOPICS } from "../src/lib/supportTopics.ts";

const q = (table, id, answer) => ({ id: `${table}:${id}`, originalId: id, answer });

test("gabarito corrigido vale e questão retirada ou inativa fica de fora", async () => {
  const banco = { a: [
    { id: "1", official_answer: "C", content_status: "active" },
    { id: "2", official_answer: "B", content_status: "archived" },
  ], b: [{ id: "1", official_answer: "E", content_status: "active" }] };
  const out = await withCurrentAnswers([q("a", "1", "A"), q("a", "2", "B"), q("a", "3", "D"), q("b", "1", "E")],
    async (table, ids) => ({ data: banco[table].filter((r) => ids.includes(r.id)), error: null }));
  assert.deepEqual(out.map((x) => [x.id, x.answer]), [["a:1", "C"], ["b:1", "E"]]);
});

test("lotes respeitam o limite e uma falha interrompe o início", async () => {
  const lotes = [];
  await withCurrentAnswers(Array.from({ length: 5 }, (_, i) => q("a", String(i), "A")),
    async (_, ids) => (lotes.push(ids.length), { data: [], error: null }), 2);
  assert.deepEqual(lotes, [2, 2, 1]);
  await assert.rejects(withCurrentAnswers([q("a", "1", "A")], async () => ({ data: null, error: new Error("rede") })));
});

test("suporte: assuntos aceitos pelo banco, busca sem acento e relato sem repetição", () => {
  const aceitos = ["Acesso à conta", "Conteúdo ou gabarito", "Plano e assinatura", "Privacidade e dados", "Sugestão de melhoria"];
  for (const topic of SUPPORT_TOPICS) assert.ok(aceitos.includes(topic.request), topic.request);
  assert.ok(searchSupport("QUESTAO erro").length > 0);
  assert.equal(searchSupport("   ").length, 0);
  const once = addReportLine("Olá", "Código da questão");
  assert.equal(once, "Olá\nCódigo da questão: ");
  assert.equal(addReportLine(once, "Código da questão"), once);
});
