import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { alignArquivologia } from "../src/data/arquivologiaInvestigador.ts";
import { ANALOGIES } from "../src/data/lessonAnalogies.ts";
import { lessonHtml, shownParts, splitTheory } from "../src/lib/theoryParts.ts";
import { understandLaw } from "../src/lib/understandLaw.ts";
import { drawingPart, isDrawing } from "../src/data/lessonDrawings.ts";
import { AREAS, areaOf } from "../src/data/tableInfos/index.ts";
import { addTableInfos } from "../src/lib/tableInfos.ts";
import { VISUAL_CARDS } from "../src/data/visualCards.ts";
import { PACKAGE_CARDS } from "../src/data/visualPackages.ts";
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

const ART10 = `Art. 10. O inquérito deverá terminar no prazo de 10 dias, se o indiciado tiver sido preso em flagrante, ou no prazo de 30 dias, quando estiver solto.

§ 1o A autoridade fará minucioso relatório e enviará os autos ao juiz competente. (Redação dada pela Lei nº 1, de 2020)

§ 2o No relatório poderá a autoridade indicar testemunhas que não tiverem sido inquiridas.

§ 3o (Revogado pela Lei nº 2, de 2021)`;

test("lei: usa só o texto vigente, cobra cada prazo e não entrega a resposta", () => {
  const u = understandLaw(ART10);
  assert.deepEqual(u.cards.map((c) => c.text), ["10 dias", "30 dias"]);
  for (const c of u.cards) assert.ok(c.term.includes("____") && !c.term.includes(c.text));
  assert.equal(u.timeline[0].when, "10 dias e 30 dias");
  assert.deepEqual(u.map.map((x) => x.term.split(":")[0]), ["Caput", "§ 1º", "§ 2º"]);
  assert.ok(!JSON.stringify(u).includes("Redação dada"));
  const spelled = understandLaw("Art. 1º A alíquota será de 2% (dois por cento) da receita.").cards[0];
  assert.equal(spelled.text, "2% (dois por cento)");
  assert.ok(!spelled.term.includes("dois"));
});

test("lei: pena não vira prazo e artigo simples fica sem faixa", () => {
  assert.equal(understandLaw("Art. 2º Fazer algo:\n\nPena - reclusão, de 2 (dois) a 6 (seis) anos.\n\n§ 1º A pena é de 3 anos.").timeline.length, 0);
  assert.equal(toolsFor(understandLaw("Art. 3º Esta norma vale para todos.")).length, 0);
});

test("painel mostra só os 20 desenhos escolhidos, cada um em uma parte da aula", () => {
  const drawings = [...VISUAL_CARDS, ...PACKAGE_CARDS].filter(isDrawing);
  assert.equal(drawings.length, 20);
  for (const c of drawings) {
    const parts = all.filter((x) => x.id === c.topic).map((x) => x.p);
    assert.ok(drawingPart(c.id, parts.map((p) => p.label)) >= 0, c.id);
  }
});

test("(i) das tabelas: toda explicação escrita aparece na aula, com código próprio e sem mudar o texto", async () => {
  const areas = await Promise.all(Object.entries(AREAS).map(async ([area, load]) => Object.entries((await load()).INFOS).map((entry) => [area, ...entry])));
  for (const [area, topic, tables] of areas.flat()) {
    assert.equal(areaOf(topic), area, `${topic}: arquivo errado`);
    const html = all.filter((x) => x.id === topic).map((x) => addTableInfos(topic, x.p.html, tables)).join("");
    const ids = [...html.matchAll(/class="ci-box" id="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, `${topic}: código repetido`);
    const shown = new Set(ids.map((id) => id.split("-").slice(-2).join("-")));
    const missing = Object.values(tables).flatMap((cells, g) => Object.keys(cells).filter((_, c) => !shown.has(`${g}-${c}`)));
    assert.deepEqual(missing, [], topic);
    const words = (value) => value.replace(/<button type="button" class="ci ci-more"[\s\S]*?<\/button>/g, "").replace(/<div class="ci-(?:box|heads)"[\s\S]*?<\/div>|<i aria-hidden="true">i<\/i>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    assert.equal(words(html), words(all.filter((x) => x.id === topic).map((x) => x.p.html).join("")), topic);
  }
});

test("Teste rápido: toda explicação cadastrada encontra a pergunta da aula e ganha o (i)", async () => {
  let checked = 0;
  for (const load of Object.values(AREAS)) for (const [id, infos] of Object.entries((await load()).INFOS)) {
    const quiz = infos["Teste rápido"];
    if (!quiz) continue;
    const html = all.filter((x) => x.id === id).map((x) => addTableInfos(id, x.p.html, infos)).join("");
    assert.equal(html.split("ci ci-more").length - 1, Object.keys(quiz).length, id);
    checked += Object.keys(quiz).length;
  }
  assert.ok(checked >= 278);
});
