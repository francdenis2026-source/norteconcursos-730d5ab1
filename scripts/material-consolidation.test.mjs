import test from "node:test";
import assert from "node:assert/strict";
import {
  AREA_NAMES,
  SUBJECT_GUIDES,
  disciplineBridge,
  subjectGuideFor,
} from "../src/lib/materialAreas.ts";
import { LAW_ROWS, mergeLawRows } from "../src/lib/lawFinder.ts";
import { localContentHits, areaContentHits } from "../src/lib/contentSearchLocal.ts";

test("um nome por tela", () => {
  assert.equal(AREA_NAMES.hub, "Material didático");
  assert.equal(AREA_NAMES.lawsCollection, "Legislação e súmulas");
  assert.equal(AREA_NAMES.lawFinder, "Leis especiais");
  assert.equal(new Set(Object.values(AREA_NAMES)).size, Object.values(AREA_NAMES).length);
});

test("pontes por disciplina e guias da fonte única", () => {
  assert.equal(disciplineBridge("Língua Portuguesa")?.guideRoute, "/dashboard/portugues-pcac");
  assert.equal(disciplineBridge("Contabilidade Geral e Análise Financeira")?.estudoArea, "contabilidade");
  assert.equal(disciplineBridge("Geografia"), undefined);
  assert.equal(subjectGuideFor("Arquivologia")?.id, "arquivologia");
  assert.equal(subjectGuideFor("Direito Administrativo"), undefined);
  assert.equal(SUBJECT_GUIDES.length, 3);
});

test("leis ligadas: banco manda no destino, sem link quebrado", () => {
  const curated = LAW_ROWS.slice(0, 3);
  const rows = mergeLawRows(
    [
      { slug: curated[0].slug, title: curated[0].title },
      { slug: "lei-nova-do-banco", title: "Lei Nova do Banco" },
    ],
    [{ slug: curated[1].materialSlug }],
    curated,
  );
  assert.equal(rows[0].availability, "curso");
  assert.equal(rows[1].availability, "material");
  assert.equal(rows[2].availability, "busca");
  assert.equal(rows.length, 4, "percurso fora da curadoria entra na lista");
  assert.equal(rows[3].availability, "curso");
  const empty = mergeLawRows([], [], curated);
  assert.ok(empty.every((row) => row.availability === "busca"));
});

test("Ctrl+K encontra disciplina, lei e área pelo nome", () => {
  assert.ok(localContentHits("português").some((hit) => hit.kind === "disciplina"));
  assert.ok(localContentHits("Maria da Penha").some((hit) => hit.kind === "lei"));
  assert.equal(areaContentHits("material")[0]?.href, "/dashboard/material");
  assert.equal(areaContentHits("biblioteca")[0]?.href, "/dashboard/library");
});
