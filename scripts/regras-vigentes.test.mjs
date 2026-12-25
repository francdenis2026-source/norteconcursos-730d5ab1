// Regras que mudaram até a data do edital (05/11/2026): a aula e as questões não podem voltar a ensinar a versão antiga como atual.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import conteudo from "../src/data/estudoPcAcConteudo.json" with { type: "json" };

const texto = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const topicos = conteudo.subjects.flatMap((s) => s.topics);
const aula = (id) => {
  const t = topicos.find((x) => x.id === id);
  assert.ok(t, `aula ${id}`);
  return JSON.stringify(t);
};
const questoes = (t) => conteudo.questions.filter((q) => q.t === t);

// Edital de 05/11/2026, item 11.5.5: lei posterior à publicação não cai. A EC 142 é de 03/12/2026.
test("segurança pública segue o texto cobrado no edital, anterior à EC 142/2026", () => {
  for (const html of [aula("const_seg"), texto("src/estudo/const-pcac.html"), texto("src/data/tracks/constitucional1.ts")]) {
    assert.match(html, /atrulhamento ostensivo das (<b>)?rodovias federais/);
    assert.match(html, /[Ff]erroviária [Ff]ederal|PFF/);
    assert.doesNotMatch(html, /rodovias, ferrovias e hidrovias/);
  }
  assert.doesNotMatch(aula("const_dp"), /142\/2026/);
  assert.doesNotMatch(texto("src/data/bateriaIdecanPeso1.json"), /142\/2026/);
  assert.match(texto("src/data/lessonVisuals.ts"), /item 11\.5\.5/);
});

test("Acre: o Instituto Socioeducativo só aparece com a decisão do STF", () => {
  for (const html of [aula("const_ac"), texto("src/data/acreStudyContent.ts")]) assert.match(html, /ADI 7\.466/);
  assert.doesNotMatch(aula("const_ac"), /Polícia Penal; e (<b>)?Instituto Socioeducativo/);
});

test("improbidade segue o julgamento das ADIs 7.156 e 7.236", () => {
  assert.doesNotMatch(aula("dadm_imp"), /intercorrente<\/b> de 4 anos/);
  assert.match(aula("dadm_imp"), /máximo de 20 anos/);
  const q = questoes("dadm_imp").find((x) => /perda da função pública por improbidade/.test(x.q));
  assert.match(q.ops[q.c], /pode ser estendida aos demais vínculos/);
});

test("penal e processo penal seguem as leis de 2024 a 2026", () => {
  assert.doesNotMatch(aula("penal_esp"), /[Ee]stelionato[^.]{0,80}condicionada à representação/);
  assert.match(aula("penal_esp"), /121-A/);
  assert.doesNotMatch(aula("penal_leis"), /tortura é prescritível/);
  assert.doesNotMatch(aula("penal_ip"), /homologação do próprio MP|não decide mais o arquivamento/);
  assert.match(aula("penal_prova"), /regime inicial fechado/);
});
