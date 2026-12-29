import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import conteudo from "../src/data/estudoPcAcConteudo.json" with { type: "json" };
import { ARQ_SUBTEMAS } from "../src/data/arqSubtemas.ts";
import { CONT_SUBTEMAS } from "../src/data/contSubtemas.ts";
import { PONTOS, pointOfPart, pointOfQuestion, pointsOf, topicOfQuestion } from "../src/lib/studyPoints.ts";
import { lessonHtml, splitTheory } from "../src/lib/theoryParts.ts";

const aulasDe = (lid) => (lid === "estatistica" ? conteudo.topics : conteudo.subjects.find((s) => s.id === lid).topics);
const fold = (v) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
const NOVA = "zzzzzzzz-0000";

test("cada ponto e cada assunto complementar pertence a uma só disciplina", () => {
  const listas = [ARQ_SUBTEMAS, CONT_SUBTEMAS, ...Object.values(PONTOS).map((d) => d.subtemas)];
  const assuntos = listas.flatMap((l) => Object.keys(l));
  const pontos = listas.flatMap((l) => Object.values(l).flat().map((p) => p.id));
  assert.equal(new Set(assuntos).size, assuntos.length);
  assert.equal(new Set(pontos).size, pontos.length);
});

for (const [lid, d] of Object.entries(PONTOS)) {
  test(`${lid}: os pontos cobrem as aulas do edital e cada parte fica em um só`, () => {
    const aulas = aulasDe(lid);
    assert.deepEqual(Object.keys(d.subtemas).filter((k) => !k.startsWith("+")).sort(), aulas.map((a) => a.id).sort());
    assert.deepEqual(d.nomes, Object.fromEntries(aulas.map((a) => [fold(a.nome), a.id])));
    for (const aula of aulas) {
      const partes = splitTheory(lessonHtml(aula)).map((p) => p.label);
      for (const ponto of d.subtemas[aula.id]) for (const inicio of ponto.partes) assert.ok(partes.some((p) => p.startsWith(inicio)), `${aula.id}: ${inicio}`);
      for (const parte of partes.filter((p) => !pointOfPart(aula.id, p)))
        assert.match(parte, /^(Para começar|Resumo|Macetes|Como diferenciar|Exemplos? |Exercícios? resolvidos?|Pegadinhas|Teste rápido|Cuidados?|Ligação|Armadilhas?|Questões de prova|Erros comuns)/, `${aula.id}: ${parte}`);
    }
  });

  test(`${lid}: leitura e nomes do tema levam a pontos que existem`, () => {
    const pontos = new Set(Object.values(d.subtemas).flat().map((p) => p.id));
    const lidas = Object.entries(d.lidas).flatMap(([ponto, ids]) => ids.split(" ").map((id) => [id, ponto]));
    assert.equal(new Set(lidas.map(([id]) => id)).size, lidas.length);
    for (const [id, ponto] of lidas) {
      assert.match(id, /^[0-9a-f]{8}$/);
      const assunto = topicOfQuestion(lid, id, ["Rótulo qualquer"], "outro assunto");
      assert.equal(pointOfQuestion(assunto, id, ["Rótulo qualquer"])?.id, ponto, id);
    }
    for (const [regra, alvo] of d.regras) {
      if (alvo?.startsWith("@")) assert.ok(d.subtemas[alvo.slice(1)], alvo);
      else if (alvo) assert.ok(pontos.has(alvo), alvo);
      // A regra é comparada com o nome sem acento e em minúsculas.
      assert.doesNotMatch(regra.source.replace(/\\[a-zA-Z]/g, ""), /[A-ZÀ-ÿ]/, String(regra));
    }
    for (const aula of aulasDe(lid)) assert.equal(topicOfQuestion(lid, NOVA, [aula.nome]), aula.id);
  });
}

test("nomes do banco caem no assunto e no ponto certos", () => {
  for (const [lid, nome, assunto, ponto] of [
    ["estatistica", "Intervalo de confiança", "+Inferência estatística", "inf_ic"],
    ["estatistica", "Coeficiente de variação", "dispersao", "dis_cv"],
    ["estatistica", "Probabilidade condicional — teorema de Bayes", "probabilidade", "pro_cond"],
    ["adm", "Comunicação organizacional", "adm_dir", "add_com"],
    ["adm", "Recrutamento e seleção", "adm_org", "ado_pes"],
  ]) {
    assert.equal(topicOfQuestion(lid, NOVA, [nome]), assunto, nome);
    assert.equal(pointOfQuestion(assunto, NOVA, [nome])?.id, ponto, nome);
  }
  // Nome que só diz o assunto: a questão entra nele, sem ponto inventado.
  assert.equal(topicOfQuestion("estatistica", NOVA, ["Probabilidade, eventos, espaço amostral e independência"]), "probabilidade");
  assert.equal(pointOfQuestion("probabilidade", NOVA, ["Probabilidade, eventos, espaço amostral e independência"]), undefined);
  // Vínculo gravado manda no assunto quando a questão não foi lida, inclusive nos complementares sem pontos.
  assert.equal(topicOfQuestion("adm", NOVA, ["Motivação"], "adm_ctrl"), "adm_ctrl");
  assert.equal(topicOfQuestion("ti", NOVA, ["Firewall"], "+Assunto avulso"), "+Assunto avulso");
  assert.equal(pointsOf("+Assunto avulso"), undefined);
  assert.equal(topicOfQuestion("contabilidade", NOVA, ["Livro-razão"]), undefined);
});

test("o painel usa a mesma divisão para distribuir as questões", () => {
  const painel = readFileSync(new URL("../src/components/dashboard/InvestigadorPanel.tsx", import.meta.url), "utf8");
  assert.match(painel, /topicOfQuestion\(lid, q\.id, labelsOf\(q\), q\.panelTopic\)/);
});
