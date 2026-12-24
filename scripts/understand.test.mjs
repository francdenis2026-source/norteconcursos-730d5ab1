import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { alignArquivologia } from "../src/data/arquivologiaInvestigador.ts";
import { ANALOGIES } from "../src/data/lessonAnalogies.ts";
import { lessonHtml, shownParts, splitTheory } from "../src/lib/theoryParts.ts";
import { lessonTerms, markTerms, toolsFor, understand, whichIs } from "../src/lib/understand.ts";

const data = alignArquivologia(JSON.parse(readFileSync(new URL("../src/data/estudoPcAcConteudo.json", import.meta.url), "utf8")));
const lessons = [...data.subjects.filter((s) => s.id !== "estatistica").flatMap((s) => (s.topics ?? []).map((t) => ({ t, subject: s.nome }))), ...data.topics.map((t) => ({ t, subject: "Estatística" }))];
const all = lessons.flatMap(({ t, subject }) => { const parts = shownParts(splitTheory(lessonHtml(t))); return parts.map((p, i) => ({ id: t.id, p, subject, u: understand(parts, i, t.id, subject) })); });

test("toda parte das 105 aulas tem de 1 a 6 recursos, sem recurso vazio", () => {
  assert.equal(new Set(all.map((x) => x.id)).size, 105);
  for (const { id, p, u } of all) {
    const tools = toolsFor(u);
    assert.ok(tools.length > 0 && tools.length <= 6, `${id}: ${p.shown}`);
    for (const x of [...u.explain, ...u.cards, ...u.map]) assert.ok(x.term.trim() && x.text.trim() && !/<\/?(?:b|i|p|li|ul|ol|td|th|tr|div|span|strong|em|br|details|summary|svg)\b[^>]*>|&(?:amp|lt|gt|quot|nbsp);/.test(x.term + x.text), `${id}: ${x.term}`);
    for (const s of u.steps?.items ?? []) assert.ok(s.term || s.text, id);
    for (const q of u.review) assert.ok(q.q && q.a, id);
  }
});

test("o desafio sempre oferece a resposta certa e não a entrega na dica", () => {
  for (const { id, u } of all) for (const table of u.compare) for (let turn = 0; turn < 4; turn++) {
    const game = whichIs(table, turn);
    if (!game) continue;
    assert.ok(game.options.includes(game.answer) && game.options.length > 1 && game.options.length <= 4, id);
    assert.equal(new Set(game.options).size, game.options.length, id);
    assert.ok(table.rows.some((r) => r[0] === game.answer && r.includes(game.clue)), id);
  }
});

test("sublinhar termos não muda nenhuma palavra da aula", () => {
  for (const { id, p, subject } of all) assert.equal(markTerms(p.html, subject, lessonTerms(id)).replace(/<span class="un-term"[^>]*>([^<]*)<\/span>/g, "$1"), p.html, id);
});

test("analogia nova só em aula existente, sempre com o limite da comparação", () => {
  const ids = new Set(lessons.map(({ t }) => t.id));
  for (const [id, [text, limit]] of Object.entries(ANALOGIES)) assert.ok(ids.has(id) && text.length > 60 && limit.length > 40, id);
});
