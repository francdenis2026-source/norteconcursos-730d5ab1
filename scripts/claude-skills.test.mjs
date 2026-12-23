import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, lstatSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { validar, SKILLS } from "./claude-visual/regras.mjs";
import { desenhar } from "./claude-visual/desenho.mjs";
import CARDS from "../src/data/visualClaude.json";

const raiz = path.resolve(import.meta.dirname, ".."), pasta = path.join(raiz, ".claude/skills");
const NOMES = [...Object.keys(SKILLS), "claude-questions"].sort();
const ler = (n) => readFileSync(path.join(pasta, n, "SKILL.md"), "utf8");
const exemplo = (n) => JSON.parse(ler(n).match(/```json\n([\s\S]*?)\n```/)[1]);

test("as 17 skills claude-* existem, cada uma na própria pasta", () => {
  assert.equal(NOMES.length, 17);
  assert.deepEqual(readdirSync(pasta).filter((n) => n.startsWith("claude-")).sort(), NOMES);
  NOMES.forEach((n) => assert.ok(lstatSync(path.join(pasta, n)).isDirectory(), n));
});

test("cabeçalho, seções e referência comum de cada skill", () => {
  assert.ok(existsSync(path.join(raiz, "docs/estudo-visual-claude.md")));
  for (const n of NOMES) {
    const t = ler(n), m = t.match(/^---\nname: (.+)\ndescription: (.+)\n---\n/);
    assert.equal(m?.[1], n);
    assert.ok(m[2].length >= 150 && m[2].length <= 1024, `${n}: descrição com ${m[2].length}`);
    assert.ok(!/: /.test(m[2].replace(/'[^']*'/g, "")) && !/^["']/.test(m[2]), `${n}: descrição precisaria de aspas no YAML`);
    for (const s of ["## Critérios de qualidade", "## Formato", "## Entrega", "docs/estudo-visual-claude.md"]) assert.ok(t.includes(s), `${n}: falta ${s}`);
  }
});

test("nenhuma skill é cópia de outra", () => {
  const frases = new Map();
  for (const n of NOMES) {
    const corpo = ler(n).split("```json")[0].split("\n").filter((l) => /^(\d\.|- )/.test(l));
    assert.ok(corpo.length >= 8, `${n}: poucas instruções próprias`);
    for (const l of corpo) { assert.ok(!frases.has(l), `${n} repete ${frases.get(l)}: ${l}`); frases.set(l, n); }
  }
});

for (const n of NOMES) {
  test(`${n}: o exemplo da skill passa na validação`, () => {
    const p = exemplo(n);
    assert.equal(p.skill, n);
    assert.deepEqual(validar(p, { atualizar: true }).erros, []);
    if (!p.desenho) return;
    const s = desenhar(p.desenho, p.card.title, "teste");
    assert.equal(Boolean(s.verso), p.desenho.tipo === "cartao");
    for (const svg of Object.values(s)) for (const x of ["Norte Concursos", "Desenvolvido por Franc", "Gerado com Claude"]) assert.ok(svg.includes(x));
  });
}

test("a validação barra os erros que mais prejudicam o aluno", () => {
  const com = (n, f) => { const p = exemplo(n); f(p); return validar(p, { atualizar: true }).erros.join(" | "); };
  assert.match(com("claude-compare", (p) => p.fontes.shift()), /fonte oficial/);
  assert.match(com("claude-compare", (p) => { p.fontes[0].url = "https://planalto.gov.br.exemplo.com/lei"; }), /fonte oficial/);
  assert.match(com("claude-summary", (p) => { p.fontes = []; }), /ao menos uma fonte/);
  assert.match(com("claude-summary", (p) => { p.card.caption = "Tema que caiu na última prova da IDECAN."; }), /incidência/);
  assert.match(com("claude-summary", (p) => { p.card.topic = "ti_seg"; }), /não pertence/);
  assert.match(com("claude-summary", (p) => { p.card.generatedWith = "gpt"; }), /generatedWith/);
  assert.match(com("claude-quizboard", (p) => p.card.body[0].items.pop()), /cinco alternativas/);
  assert.match(com("claude-questions", (p) => { p.status = "active"; }), /rascunho/);
  assert.match(com("claude-timeline", (p) => { p.card.body[0].items[0] = "14:30: entrada"; }), /marco fora do padrão/);
  assert.match(com("claude-mindmap", (p) => { p.desenho.centro = "x".repeat(90); }), /Palavra longa/);
  assert.match(com("claude-conceptmap", (p) => { p.desenho.relacoes[0].para = "nada"; }), /inexistente/);
});

test("peças publicadas têm origem registrada, passam na validação e têm imagem assinada", () => {
  const dir = path.join(import.meta.dirname, "claude-visual/pecas");
  const fontes = readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(readFileSync(path.join(dir, f), "utf8")));
  assert.deepEqual(CARDS.map((c) => c.id).sort(), fontes.map((p) => p.card.id).sort());
  fontes.forEach((p) => assert.deepEqual(validar(p, { atualizar: true }).erros, [], p.card.id));
  for (const src of CARDS.flatMap((c) => [c.image, c.back].filter(Boolean))) assert.match(readFileSync(path.join(raiz, "public", src), "utf8"), /Gerado com Claude/);
});
