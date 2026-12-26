import { crossTopicGroups, normalizeVisualQuery, visualCatalog, filterFormat, initialCatalogSelection } from "../src/lib/visualCatalog.ts";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { alignArquivologia } from "../src/data/arquivologiaInvestigador.ts";
import { ANALOGIES } from "../src/data/lessonAnalogies.ts";
import { lessonHtml, locatePart, shownParts, splitTheory } from "../src/lib/theoryParts.ts";
import { visualStudyDestination } from "../src/lib/investigatorStudyRoutes.ts";
import { visualSearch } from "../src/lib/lessonSupport.ts";
import { ESTUDO_PCAC_INDEX } from "../src/data/estudoPcAcIndex.ts";
import { extraQuestions } from "../src/lib/extraQuestions.ts";
import { understandLaw } from "../src/lib/understandLaw.ts";
import { DRAWINGS, drawingPart, isDrawing, lessonSection } from "../src/data/lessonDrawings.ts";
import { FUNCOES_SE } from "../src/data/visualFuncoesSe.ts";
import { isSignedInFile } from "../src/lib/visualDownload.ts";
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

test("painel mostra só os desenhos escolhidos, cada um em uma parte da aula", () => {
  const drawings = [...VISUAL_CARDS, ...PACKAGE_CARDS].filter(isDrawing);
  assert.deepEqual(drawings.map(c => c.id).sort(), Object.keys(DRAWINGS).sort());
  for (const c of drawings) {
    const parts = all.filter((x) => x.id === c.topic).map((x) => x.p);
    assert.ok(drawingPart(c.id, parts.map((p) => p.label)) >= 0, c.id);
  }
});

test("FORMAL de PEDRA: a ficha e a questão de classificação abrem o mesmo trecho da CF/88", () => {
  const id = "nc-mnemonico-const-formal-de-pedra";
  const cards = [...VISUAL_CARDS, ...PACKAGE_CARDS].filter(c => c.id === id);
  assert.equal(cards.length, 1);
  const [card] = cards;
  assert.equal(card.kind, "mnemonico");
  assert.equal(card.generatedWith, "gpt");
  assert.ok(ESTUDO_PCAC_INDEX[card.area].some(t => t.id === card.topic));
  assert.equal(readFileSync(new URL("../public" + card.image, import.meta.url)).toString("ascii", 8, 12), "WEBP");
  const link = visualStudyDestination(card);
  assert.deepEqual(link, { d: "nocoes-constitucional", a: "const_pf", peca: id });
  const parts = all.filter(x => x.id === link.a).map(x => x.p);
  const i = drawingPart(link.peca, parts.map(p => p.label));
  assert.equal(parts[i].label, card.sub);
  assert.equal(parts.filter(p => p.label === card.sub).length, 1);
  assert.match(parts[i].text, /FORMAL de PEDRA/);
  assert.ok(toolsFor(understand(parts, i, link.a, "Direito Constitucional"), 1).includes("pieces"));
  assert.deepEqual({ ...visualSearch(card.area, link.a), peca: link.peca }, { area: "const", assunto: "const_pf", peca: id });
  const q = extraQuestions(link.a).find(q => q.q.startsWith("A Constituição de 1988 é classificada"));
  assert.ok(q);
  assert.equal(locatePart(parts, q.q), i);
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

test("Estudo visual: formatos e favoritos seguem a disciplina e o assunto, não o filtro de formato", () => {
  const scope = [...VISUAL_CARDS, ...PACKAGE_CARDS].filter((c) => c.area === "const");
  const topics = ESTUDO_PCAC_INDEX.const;
  const fav = new Set(["nc-mnemonico-const-formal-de-pedra"]);
  const catalog = visualCatalog(scope, topics, "all", fav);
  assert.equal(catalog.formats.reduce((total, f) => total + f.count, 0), scope.length);
  const mnemonics = filterFormat(catalog.selected, "mnemonico", fav);
  assert.equal(mnemonics.length, catalog.formats.find((f) => f.id === "mnemonico").count);
  assert.ok(mnemonics.some((c) => fav.has(c.id)));
  const pf = visualCatalog(scope, topics, "const_pf", fav);
  assert.ok(pf.selected.every((c) => c.topic === "const_pf"));
  assert.equal(pf.favorites, 1);
  assert.deepEqual(filterFormat(pf.selected, "fav", fav).map((c) => c.id), [...fav]);
  const other = visualCatalog(scope, topics, "const_dir", fav);
  assert.equal(other.favorites, 0);
  assert.equal(other.formats.length, new Set(other.selected.map((c) => c.kind)).size);
  assert.deepEqual(initialCatalogSelection("port"), { area: "port", topic: "all", kind: "all", query: "" });
});

test("Estudo visual: a busca e a remoção de peças não deixam botões com contagens antigas", () => {
  const cards = [{ id: "a", kind: "resumo", topic: "t" }, { id: "b", kind: "ficha" }, { id: "c", kind: "resumo", topic: "antigo" }];
  const topics = [{ id: "t", title: "Tema" }];
  const fav = new Set(["a"]);
  const general = visualCatalog(cards, topics, "__geral", fav);
  assert.equal(general.general, 2);
  assert.deepEqual(general.selected.map((c) => c.id), ["b", "c"]);
  const filtered = visualCatalog(cards.slice(1, 2), topics, "all", fav);
  assert.equal(filtered.topics[0].count, 0);
  assert.equal(filtered.favorites, 0);
  assert.deepEqual(filtered.formats.map((f) => f.id), ["ficha"]);
  assert.equal(visualCatalog([], topics, "all", fav).formats.length, 0);
});

test("Estudo visual: toda peça pertence a uma etapa e as etapas somam o total do assunto", () => {
  const cards = [...VISUAL_CARDS, ...PACKAGE_CARDS];
  const catalog = visualCatalog(cards, [], "all", new Set());
  assert.equal(catalog.stages.reduce((n, s) => n + s.count, 0), cards.length);
  for (const s of catalog.stages) assert.equal(filterFormat(catalog.selected, s.id, new Set()).length, s.count);
});

test("FVSD e RICCI + P: cada mnemônico abre a seção certa e volta à mesma imagem", () => {
  const cards = [...VISUAL_CARDS, ...PACKAGE_CARDS];
  for (const [id, topic, phrase, source] of [
    ["nc-mnemonico-const-clausulas-petreas", "const_pf", "FVSD", "#art60"],
    ["nc-mnemonico-const-ricci-p", "const_dp", "RICCI + P", "#art15"],
  ]) {
    const found = cards.filter(c => c.id === id);
    assert.equal(found.length, 1);
    const [card] = found;
    assert.equal(card.kind, "mnemonico");
    assert.equal(card.generatedWith, "gpt");
    assert.equal(card.area, "const");
    assert.ok(ESTUDO_PCAC_INDEX.const.some(t => t.id === topic));
    assert.equal(readFileSync(new URL("../public" + card.image, import.meta.url)).toString("ascii", 8, 12), "WEBP");
    assert.deepEqual(visualStudyDestination(card), { d: "nocoes-constitucional", a: topic, peca: id });
    const parts = all.filter(x => x.id === topic).map(x => x.p);
    const i = drawingPart(id, parts.map(p => p.label));
    assert.equal(parts[i].label, card.sub);
    assert.equal(parts.filter(p => p.label === card.sub).length, 1);
    assert.ok(parts[i].text.includes(phrase));
    assert.ok(parts[i].html.includes(source));
    assert.ok(toolsFor(understand(parts, i, topic, "Direito Constitucional"), 1).includes("pieces"));
    assert.deepEqual({ ...visualSearch(card.area, topic), peca: id }, { area: "const", assunto: topic, peca: id });
    if (topic === "const_dp") {
      assert.match(parts[i].text, /Prisão provisória.*recolhimento.*III-A.*EC 142\/2026/);
      assert.match(parts[i].html, /emc142\.htm/);
    } else {
      assert.match(parts[i].text, /voto direto, secreto, universal e periódico/i);
    }
  }
});

test("arts. 1º, 3º e 4º: cada mnemônico abre o seu artigo na aula", () => {
  for (const [name, artigo, phrase] of [
    ["fundamentos-republica", "Art. 1º", "pluralismo político"],
    ["objetivos-fundamentais", "Art. 3º", "reduzir as desigualdades sociais e regionais"],
    ["relacoes-internacionais", "Art. 4º", "concessão de asilo político"],
  ]) {
    const id = "nc-mnemonico-const-" + name;
    const card = VISUAL_CARDS.find(c => c.id === id);
    assert.equal(readFileSync(new URL("../public" + card.image, import.meta.url)).toString("ascii", 8, 12), "WEBP");
    assert.deepEqual(visualStudyDestination(card), { d: "nocoes-constitucional", a: "const_pf", peca: id });
    const parts = all.filter(x => x.id === "const_pf").map(x => x.p);
    const i = drawingPart(id, parts.map(p => p.label));
    // O art. 1º fica dentro da parte que abre o aprofundamento.
    assert.equal(parts[i]?.label, artigo === "Art. 1º" ? "Aprofundando: o que cada artigo quer dizer" : card.sub);
    assert.ok(card.sub.startsWith(artigo));
    assert.ok(parts[i].text.toLowerCase().includes(phrase));
    assert.ok(card.alt.includes(phrase));
  }
});

test("Funções do se: cada peça abre o trecho certo e tem identificação única", () => {
  const cards = [...VISUAL_CARDS, ...PACKAGE_CARDS];
  const images = new Set();
  for (const card of FUNCOES_SE) {
    assert.equal(cards.filter(c => c.id === card.id).length, 1);
    assert.equal(card.generatedWith, "gpt");
    assert.equal(card.area, "port");
    assert.ok(ESTUDO_PCAC_INDEX.port.some(t => t.id === card.topic));
    assert.deepEqual(visualStudyDestination(card), { d: "portugues", a: card.topic, peca: card.id });
    const parts = all.filter(x => x.id === card.topic).map(x => x.p);
    const labels = parts.map(p => p.label);
    assert.equal(labels.filter(label => label === lessonSection(card.id)).length, 1, card.id);
    assert.equal(parts[drawingPart(card.id, labels)].label, lessonSection(card.id));
    if (card.image) {
      assert.equal(isSignedInFile(card.image, card.signedImage), true);
      assert.equal(isSignedInFile(card.image), false);
      assert.equal(readFileSync(new URL("../public" + card.image, import.meta.url)).toString("ascii", 8, 12), "WEBP");
      images.add(card.image);
    } else {
      assert.ok(card.body?.length);
      assert.equal(isDrawing(card), false);
    }
  }
  assert.equal(images.size, 5);
  assert.equal(isSignedInFile("exemplo.svg"), true);
  const comparison = FUNCOES_SE.find(c => c.kind === "comparativo");
  const text = JSON.stringify(comparison.body);
  for (const term of ["IIS", "PA", "VI", "VTI", "VL", "VTD", "VTDI", "a si mesmo", "um ajudou o outro", "caso", "isso", "já que", "uma vez que", "expletiva", "orgulhar-se"]) assert.ok(text.toLowerCase().includes(term.toLowerCase()), term);
  const practice = FUNCOES_SE.find(c => c.kind === "ficha").body.flatMap(b => b.qa);
  assert.equal(new Set(practice.map(q => q.q)).size, 9);
  assert.ok(practice.every(q => q.a.length > 50));
});

test("Funções do se: o atalho reúne as duas aulas e a busca aceita aspas e acentos", () => {
  const port = [...VISUAL_CARDS, ...PACKAGE_CARDS].filter(c => c.area === "port");
  const ids = FUNCOES_SE.map(c => c.id);
  assert.equal(ids.length, 8);
  for (const topic of ["all", "port_sint", "port_conc"]) {
    const group = crossTopicGroups(port, topic).find(([name]) => name === "Funções do se");
    assert.equal(group?.[1].count, ids.length);
  }
  assert.equal(crossTopicGroups(port, "port_reg").length, 0);
  for (const query of ["funcoes do se", "Funções do “se”", "FUNÇÕES DO 'SE'"]) {
    const matches = port.filter(c => normalizeVisualQuery(c.sub ?? "").includes(normalizeVisualQuery(query)));
    assert.deepEqual(matches.map(c => c.id), ids);
  }
});
