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
test("opening shares the new mark and has no arrow or answer sheet", () => {
  const s=read("src/components/brand/NorteOpening.tsx");
  assert.match(s,/norte-mark.svg\?v=horizonte-v2/);
  assert.match(s,/prefers-reduced-motion:reduce/);
  assert.doesNotMatch(s,/ARROW_ORDER|AnswerSheetNorth|nop-grid/);
  assert.match(s,/Franc D’nis/);
});
test("PWA manifest points to new existing brand icons and cache is renewed", () => {
  const manifest=JSON.parse(read("public/manifest.webmanifest"));
  for(const icon of manifest.icons) {
    assert.match(icon.src,/norte-horizonte-/);
    assert.ok(existsSync(new URL("../public"+icon.src,import.meta.url)));
    const png=readFileSync(new URL("../public"+icon.src,import.meta.url));
    assert.equal(png.readUInt32BE(16),Number(icon.sizes.split("x")[0]));
    assert.equal(png.readUInt32BE(20),Number(icon.sizes.split("x")[1]));
  }
  assert.match(read("public/sw.js"),/VERSION = "v18"/);
  assert.match(read("public/favicon.svg"),/<circle cx="32" cy="20"/);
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
  assert.match(p, /<details className="pl-config">/);
  assert.match(p, /Configurações do plano/);
  assert.match(p, /<details className="pl-prefs">/);
  assert.match(p, /<details className="pl-export">/);
  assert.match(c, /\.pl-config:not\(\[open\]\) > \.pl-config__body \{ display:none/);
  assert.match(c, /\.pl-side \{ grid-row:1 !important/);
});
