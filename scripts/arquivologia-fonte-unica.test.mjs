import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import conteudo from "../src/data/estudoPcAcConteudo.json";
import { alignArquivologia } from "../src/data/arquivologiaInvestigador.ts";
import { ARQ_FOCO, ARQ_ORDEM, arqFonte, ARQ_PROVAS, ARQ_TOTAL_ITENS } from "../src/data/arquivologiaCobranca.ts";
import { AULA_VIDEOS } from "../src/data/aulaVideos.ts";
import { ESTUDO_PCAC_INDEX } from "../src/data/estudoPcAcIndex.ts";
import { PACKAGE_CARDS } from "../src/data/visualPackages.ts";
import { VISUAL_CARDS } from "../src/data/visualCards.ts";
import { STATIC_MEDIA_ENTRIES } from "../src/lib/mediaCatalogMerge.ts";
import { panelOnlyLink } from "../src/lib/panelOnly.ts";
import { localContentHits } from "../src/lib/contentSearchLocal.ts";
import { subjectGuideUrl } from "../src/lib/materialAreas.ts";
import { splitTheory } from "../src/lib/theoryParts.ts";

const ler = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const aulas = alignArquivologia(conteudo).subjects.find((s) => s.id === "arquivologia").topics;

test("Arquivologia: todo link antigo cai na aula do painel, e só o dela", () => {
  for (const [titulo, a] of [
    ["01 · Arquivo e documento arquivístico", "arq_conc"], ["02 · Ciclo vital e três idades", "arq_ciclo"],
    ["03 · Classificação, ordenação e protocolo", "arq_gest"], ["04 · Avaliação e temporalidade", "arq_gest"],
    ["05 · Documentos digitais, SIGAD e e-ARQ Brasil", "arq_dig"], ["Descrição e NOBRADE", "arq_desc"],
    ["Preservação e conservação", "arq_pres"], ["Gestão da informação: acesso e sigilo", "arq_info"],
  ]) assert.deepEqual(panelOnlyLink("Arquivologia", titulo), { d: "arquivologia", a }, titulo);
  assert.deepEqual(panelOnlyLink("Noções de Arquivologia"), { d: "arquivologia" });
  for (const outra of ["Noções de Administração", "Informática", "Direito Penal", undefined]) assert.equal(panelOnlyLink(outra), null);
  assert.equal(subjectGuideUrl("arquivologia"), "/dashboard/painel-investigador?d=arquivologia");
  assert.deepEqual(localContentHits("arquivologia").map((h) => h.href), ["/dashboard/painel-investigador"]);
  assert.match(ler("src/lib/studyMaterials.ts"), /filter\(\(item\) => !isPanelOnly\(item\.discipline\)\)/);
  assert.match(ler("src/components/dashboard/UpdatedStudyCollections.tsx"), /course\.id !== "arquivologia"/);
});

test("Arquivologia: ordem e motivo vêm da contagem das provas", () => {
  assert.equal(ARQ_TOTAL_ITENS, 37);
  const todos = ARQ_PROVAS.map((p) => Object.values(p.itens).flat().concat(p.semClassificar ?? []));
  for (const itens of todos) assert.equal(new Set(itens).size, itens.length);
  assert.deepEqual(todos.map((x) => x.length), [9, 10, 9, 10]);
  assert.deepEqual(ARQ_ORDEM, ["arq_gest", "arq_conc", "arq_ciclo", "arq_pres", "arq_dig", "arq_info", "arq_desc"]);
  assert.deepEqual(aulas.map((t) => t.id), ARQ_ORDEM);
  assert.deepEqual(ESTUDO_PCAC_INDEX.arquivologia.map((t) => t.id), ARQ_ORDEM);
  for (const t of aulas) {
    assert.match(t.motivo, /^Já caiu em prova: /);
    assert.doesNotMatch(t.motivo, /itens contados|previsão/);
    const partes = splitTheory(t.teoria).map((p) => p.label);
    for (const [ponto, inicio] of ARQ_FOCO[t.id]) assert.equal(partes.filter((p) => p.startsWith(inicio)).length, 1, `${t.id}: ${ponto}`);
  }
  assert.equal(arqFonte("arq_gest").replaceAll("\u00a0", " "), "PF 2025 · PC-BA 2026 · UNILAB 2026 · TRF-6 2025");
  assert.equal(arqFonte("arq_info").replaceAll("\u00a0", " "), "UNILAB 2026");
});

test("Arquivologia: aulas cobrem o edital e não repetem erros corrigidos", () => {
  const de = (id) => aulas.find((t) => t.id === id).teoria;
  for (let i = 1; i <= 6; i++) assert.ok(de("arq_dig").includes(`<h3>5.${i} `), `5.${i}`);
  for (let i = 1; i <= 5; i++) assert.ok(de("arq_info").includes(`<h3>6.${i} `), `6.${i}`);
  const texto = aulas.map((t) => t.teoria + t.motivo + (t.edital ?? "")).join(" ");
  assert.doesNotMatch(texto + JSON.stringify(conteudo) + ler("src/estudo/estudo-pc-acre.html"), /questões 101 a 120 foram de Arquivologia/);
  assert.doesNotMatch(texto, /PC-SC/);
  assert.match(de("arq_info"), /Prazo <b>máximo<\/b> de 100 anos/);
  for (const t of aulas) {
    const nomes = splitTheory(t.teoria).map((p) => p.label);
    assert.equal(new Set(nomes).size, nomes.length, `${t.id}: partes com o mesmo nome`);
    for (const tag of ["table", "ul", "div", "details", "figure", "p"])
      assert.equal((t.teoria.match(new RegExp(`<${tag}[ >]`, "g")) ?? []).length, (t.teoria.match(new RegExp(`</${tag}>`, "g")) ?? []).length, `${t.id}: <${tag}>`);
  }
});

test("Arquivologia: cada aula tem peças visuais, e os temas de vídeo existem na Videoteca", () => {
  const temas = new Set(STATIC_MEDIA_ENTRIES.filter((e) => e.subject === "Arquivologia").map((e) => e.topic));
  for (const id of ARQ_ORDEM) {
    assert.ok([...VISUAL_CARDS, ...PACKAGE_CARDS].filter((c) => c.topic === id).length >= 5, id);
    for (const [, tema] of AULA_VIDEOS.arquivologia[id]) assert.ok(temas.has(tema), tema);
  }
  const usados = new Set(Object.values(AULA_VIDEOS.arquivologia).flat().map(([, tema]) => tema));
  for (const tema of temas) if (tema !== "*") assert.ok(usados.has(tema), `sem aula: ${tema}`);
});

test("Mapa IDECAN: Arquivologia na ordem do que mais cai, com os seis assuntos do edital", async () => {
  const { buildPcAcExamMap } = await import("../src/lib/pcAcExamMap.ts");
  const { pcAcVerticalCargos } = await import("../src/data/pcAcreVerticalizado.ts");
  const { ARQ_HISTORICO, ARQ_HISTORICO_TOTAL } = await import("../src/data/arquivologiaCobranca.ts");
  const mapa = buildPcAcExamMap(pcAcVerticalCargos.find((c) => c.id === "investigador"));
  const { topics } = mapa.flatMap((b) => b.disciplines).find((d) => d.id === "arquivologia");
  assert.deepEqual(topics.map((t) => t.asked?.all), [34, 30, 14, 11, 10, 2]);
  assert.deepEqual(topics.map((t) => t.asked?.level), ["cai mais", "cai mais", "cai mais", "cai médio", "cai médio", "cai menos"]);
  const linhas = Object.values(ARQ_HISTORICO);
  assert.equal(linhas.reduce((n, [todas]) => n + todas, 3), ARQ_HISTORICO_TOTAL.questoes);
  assert.equal(linhas.reduce((n, [, idecan]) => n + idecan, 1), ARQ_HISTORICO_TOTAL.idecan);
});
