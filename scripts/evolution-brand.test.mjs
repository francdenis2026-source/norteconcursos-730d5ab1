import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const read = p => readFileSync(new URL("../"+p, import.meta.url), "utf8");
const css = read("src/styles/evolution-compact.css");
test("evolution is scoped and uses three metrics and compact chart rows", () => {
  assert.match(read("src/routes/dashboard/index.tsx"), /<DashboardDetails compact title="Evolução dos estudos"/);
  assert.match(css, /:is\(\.nv-summary,\.rhy-kpis\)[^}]*repeat\(3,minmax\(0,1fr\)\)/);
  assert.match(css, /grid-template-rows:repeat\(7,clamp\(12px,4\.4vw,22px\)\) 8px/);
  assert.match(css, /\.cst__cell \{[^}]*min-height:0 !important/);
  assert.match(css, /\.cst__date \{[^}]*min-height:44px/);
  assert.match(read("src/components/dashboard/RhythmInsights.tsx"), /aria-label="Selecionar dia no mapa"/);
});
test("roles dissolve without vertical motion and respect reduced-motion", () => {
  const r=read("src/components/landing/RotatingText.tsx");
  assert.match(r,/mode="sync"/);
  assert.doesNotMatch(r,/y: "[+-]?\d+%"/);
  assert.match(r,/useReducedMotion/);
});
test("opening restores the original crest and traces the complete N on a numbered answer sheet", () => {
  const s=read("src/components/brand/NorteOpening.tsx");
  assert.match(s,/OPENING_EMBLEM = "\/media\/brand\/abertura-brasao.webp"/);
  assert.match(s,/OPENING_SCENE = "\/media\/brand\/abertura-fundo.webp"/);
  for (const name of ["abertura-brasao","abertura-fundo"]) {
    assert.ok(existsSync(new URL("../public/media/brand/"+name+".webp",import.meta.url)));
  }
  assert.match(s,/prefers-reduced-motion:reduce/);
  assert.match(s,/"ABCDE"\.split/);
  assert.match(s,/padStart\(2, "0"\)/);
  const order=s.split("export const ANSWER_N_ORDER = [")[1].split("] as const")[0];
  const cells=[...order.matchAll(/\[(\d), (\d)\]/g)].map(m=>m[1]+m[2]);
  assert.deepEqual(cells,["40","30","20","10","00","11","22","33","44","34","24","14","04"]);
  assert.doesNotMatch(s,/nop-shield-shine/);
  assert.match(s,/Franc D’nis/);
  // A abertura fica na tela pelo tempo da animação antes de liberar a página.
  assert.match(read("src/components/PlatformLoadingScreen.tsx"),/minDone = true; check\(\); \}, \$\{OPENING_DURATION_MS\}\)/);
});
test("PWA manifest points to new existing brand icons and cache is renewed", () => {
  const manifest=JSON.parse(read("public/manifest.webmanifest"));
  for(const icon of manifest.icons) {
    assert.match(icon.src,/norte-gabarito-/);
    assert.ok(existsSync(new URL("../public"+icon.src,import.meta.url)));
    const png=readFileSync(new URL("../public"+icon.src,import.meta.url));
    assert.equal(png.readUInt32BE(16),Number(icon.sizes.split("x")[0]));
    assert.equal(png.readUInt32BE(20),Number(icon.sizes.split("x")[1]));
  }
  assert.match(read("public/sw.js"),/VERSION = "v19"/);
  assert.match(read("public/favicon.svg"),/<circle cx="14" cy="14"/);
  assert.equal(read("public/favicon.svg"),read("public/media/brand/norte-mark.svg"));
});
test("planner uses the shell scroll instead of a measured fixed-height viewport", () => {
  const c=read("src/styles/planner-flow.css");
  assert.match(c, /#dashboard-content:has\(\.planner-studio\) \{[^}]*overflow-y:auto !important/);
  assert.match(c, /\.planner-studio \.pl-studio \{[^}]*height:auto !important/);
  assert.match(c, /\.pl-side \{ position:static !important; inset:auto !important/);
  assert.doesNotMatch(read("src/routes/dashboard/plano-estudo-pcac.tsx"), /--planner-height|ResizeObserver|observer\.disconnect|removeEventListener/);
});
test("planner collapses configuration without removing controls or overlaying calendar", () => {
  const p=read("src/components/dashboard/PlanoEstudoPcAc.tsx");
  const c=read("src/styles/planner-flow.css");
  // As configurações abrem em um painel próprio, fechado por padrão.
  assert.match(p, /\[cfgAberta, setCfgAberta\] = useState\(false\)/);
  assert.match(p, /aria-expanded=\{cfgAberta\} aria-controls="pl-cfg-panel" aria-label="Configurações do plano"/);
  assert.match(p, /\{cfgAberta && \(\s*<div id="pl-cfg-panel"/);
  assert.match(p, /e\.key === "Escape"\) \{ setCfgAberta\(false\)/);
  for (const section of ["Início do plano", "Horário de estudo", "Ritmo", "Exportar cronograma"]) assert.ok(p.includes(section), section);
  for (const format of ["pdf", "csv", "ics"]) assert.ok(p.includes(`exportar("${format}")`), format);
  assert.match(c, /\.pl-side \{ grid-row:1 !important/);
});

test("planner day cells explicitly occupy matching named tracks", () => {
  const css = read("src/styles/planner-flow.css");
  const component = read("src/components/dashboard/PlanoEstudoPcAc.tsx");
  assert.match(component, /data-planner-layout="v3"/);
  assert.match(css, /grid-template-areas:"hora hora acao" "check descricao descricao"/);
  for (const area of ["hora", "check", "descricao", "acao"]) {
    assert.match(css, new RegExp("grid-area:" + area + " !important"));
  }
  assert.match(css, /grid-template-areas:"hora descricao"/);
  assert.match(css, /--plan-selected: #245da8/);
  assert.match(css, /--plan-selected:#e4c480/);
});
test("all visual sheets and flashcard reverses use signed vector assets", () => {
  const cards = read("src/data/visualCards.ts");
  const paths = [...cards.matchAll(/\/media\/visuais\/editorial\/[^"]+\.svg/g)].map(m => m[0]);
  assert.ok(paths.length >= 34);
  assert.equal(new Set(paths).size, paths.length);
  for (const path of paths) {
    const svg = read("public" + path);
    assert.match(svg, /<title>[^<]+<\/title>/);
    assert.match(svg, /Norte Concursos/);
    assert.match(svg, /Franc D['’]nis/);
    assert.doesNotMatch(svg, /<image|<foreignObject|<script/);
  }
});

test("peças geradas com Claude carregam a marca no próprio arquivo e no cartão", () => {
  const cards = read("src/data/visualCards.ts");
  const ids = [...cards.matchAll(/"image":"(\/media\/visuais\/editorial\/[^"]+)"[^}]*"generatedWith":"claude"/g)].map(m => m[1]);
  assert.ok(ids.length >= 2);
  for (const path of ids) assert.match(read("public" + path), /Gerado com Claude/);
  assert.match(read("src/components/brand/MaterialSignature.tsx"), /Gerado com Claude/);
});
