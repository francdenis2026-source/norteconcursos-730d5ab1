import test from "node:test";
import assert from "node:assert/strict";
import { parseSyllabusImport, validateSyllabusMeta } from "../src/lib/syllabusImport.ts";

test("JSON objeto: metadados + tópicos com ordem automática por disciplina", () => {
  const r = parseSyllabusImport(JSON.stringify({
    contest_name: "Polícia Civil do Acre", role_name: "Agente", contest_year: 2026,
    exam_board: "Ibest",
    source: { title: "Edital nº 1", url: "https://example.gov.br/edital.pdf", issuer: "PC-AC" },
    topics: [
      { block_name: "Básicos", discipline: "Português", topic_text: "Interpretação de texto" },
      { block_name: "Básicos", discipline: "Português", topic_text: "Ortografia" },
      { block_name: "Específicos", discipline: "Penal", topic_text: "Crimes contra a pessoa", topic_order: 5 },
    ],
  }));
  assert.deepEqual(r.errors, []);
  assert.equal(r.meta.contest_name, "Polícia Civil do Acre");
  assert.equal(r.meta.source_url, "https://example.gov.br/edital.pdf");
  assert.deepEqual(r.topics.map((t) => t.topic_order), [1, 2, 5]);
});

test("CSV com ; e aspas", () => {
  const r = parseSyllabusImport('bloco;disciplina;topico\nBásicos;Português;"Crase; regência e concordância"\nBásicos;Português;Pontuação');
  assert.deepEqual(r.errors, []);
  assert.equal(r.topics.length, 2);
  assert.equal(r.topics[0].topic_text, "Crase; regência e concordância");
});

test("texto com # bloco e ## disciplina", () => {
  const r = parseSyllabusImport("# Bloco I\n## Informática\n- Redes de computadores\nSegurança da informação\n## Estatística\nProbabilidade");
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.topics.map((t) => [t.block_name, t.discipline, t.topic_order]), [
    ["Bloco I", "Informática", 1],
    ["Bloco I", "Informática", 2],
    ["Bloco I", "Estatística", 1],
  ]);
});

test("linha Bloco | Disciplina | texto", () => {
  const r = parseSyllabusImport("Jurídicos | Penal | Fato típico e ilicitude");
  assert.deepEqual(r.errors, []);
  assert.equal(r.topics[0].discipline, "Penal");
});

test("erros honestos: duplicidade, sem disciplina, JSON inválido, vazio", () => {
  const dup = parseSyllabusImport(JSON.stringify([
    { discipline: "Penal", topic_text: "A", topic_order: 1 },
    { discipline: "Penal", topic_text: "B", topic_order: 1 },
  ]));
  assert.equal(dup.topics.length, 1);
  assert.match(dup.errors[0], /Duplicidade/);
  assert.match(parseSyllabusImport("tópico solto").errors[0], /sem disciplina/);
  assert.match(parseSyllabusImport("{quebrado").errors[0], /JSON inválido/);
  assert.match(parseSyllabusImport("  ").errors[0], /vazio/);
  assert.match(parseSyllabusImport("foo,bar\n1,2").errors[0], /sem disciplina|Cabeçalho/);
});

test("validateSyllabusMeta espelha as constraints", () => {
  const ok = {
    contest_name: "PF", role_name: "Agente", contest_year: 2025, exam_board: "Cebraspe",
    source_title: "Edital nº 1", source_url: "https://example.gov.br/e.pdf",
    source_issuer: "PF", source_published_on: "2025-05-20",
  };
  assert.deepEqual(validateSyllabusMeta(ok), []);
  const bad = validateSyllabusMeta({ ...ok, contest_year: 0, source_url: "http://x", source_published_on: "20/05/2025" });
  assert.equal(bad.length, 3);
});
