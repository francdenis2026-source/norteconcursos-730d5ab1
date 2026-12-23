import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { runInNewContext } from "node:vm";
import { THEME_INIT_SCRIPT } from "../src/lib/theme.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (relative) => readFileSync(join(root, relative), "utf8").replace(/\r\n/g, "\n");

test("cada abertura começa no escuro mesmo após escolher claro ou sem acesso ao armazenamento", () => {
  for (const previous of [null, "light", "dark", "blocked"]) {
    const classes = new Set();
    const root = { classList: { toggle(name, enabled) { enabled ? classes.add(name) : classes.delete(name); } }, style: {} };
    const meta = { parentNode: true };
    let saved = previous;
    runInNewContext(THEME_INIT_SCRIPT, {
      document: { documentElement: root, querySelector: () => meta },
      localStorage: { setItem(key, value) { if (previous === "blocked") throw new Error("blocked"); saved = value; } },
    });
    assert.equal(classes.has("dark"), true, String(previous));
    assert.equal(root.style.colorScheme, "dark");
    if (previous !== "blocked") assert.equal(saved, "dark");
  }
});

const block = (text, id) => {
  const start = text.indexOf(`<style id="${id}">`);
  assert.notEqual(start, -1, `${id} não encontrado`);
  const end = text.indexOf("</style>", start);
  return text.slice(start, end);
};

test("o redesign da disciplina usa tokens nos dois temas, não regras só para .dark", () => {
  const css = block(read("src/estudo/estudo-pc-acre.html"), "disc-redesign");
  assert.match(css, /:root\{[^}]*--dc-bg:/);
  assert.match(css, /html\.dark\{[^}]*--dc-bg:/);
  assert.doesNotMatch(css, /html\.dark\s+[\w#.]/, "nenhuma regra visual pode ficar só no escuro");
  for (const selector of [".top", ".dprog", ".gi-card", "main .list", "main .row .qprob"]) {
    assert.ok(css.includes(selector), `seletor ${selector} ausente do redesign`);
  }
});

test("a teoria usa a mesma paleta nos dois temas", () => {
  const css = block(read("src/estudo/estudo-pc-acre.html"), "theory-pro");
  assert.match(css, /:root\{[^}]*--tbg:/);
  assert.match(css, /html\.dark\{[^}]*--tbg:/);
  assert.doesNotMatch(css, /html\.dark\s+[\w#.]/);
});

test("o painel de estudo define tokens claros e escuros separadamente", () => {
  const css = block(read("src/estudo/estudo-pc-acre.html"), "panel-midnight-brass");
  assert.match(css, /html:not\(\.dark\) main:has\(\.pv\)\{[^}]*--pbg:/);
  assert.match(css, /html\.dark main:has\(\.pv\)\{[^}]*--pbg:/);
  assert.doesNotMatch(css, /\nmain:has\(\.pv\)\{[^}]*--pbg:/);
});

test("a camada clara do dashboard tem um único fundo e uma única origem de tokens", () => {
  const final = read("src/styles/student-light-final.css");
  assert.equal((final.match(/background-color: #f1f3f5 !important/g) ?? []).length, 1);
  assert.doesNotMatch(final, /#d9e4f5/);
  const dash = read("src/styles/dashboard-light.css");
  assert.equal((dash.match(/:root:not\(\.dark\) \.app-shell\[data-area\] \{/g) ?? []).length, 1);
  assert.equal((dash.match(/--background:/g) ?? []).length, 1);
});

test("o alternador sincroniza abas e usa as cores reais dos temas", () => {
  const theme = read("src/lib/theme.ts");
  assert.match(theme, /subscribeThemeChange/);
  assert.match(theme, /norte:theme-change/);
  const palette = theme.match(/THEME_COLORS = \{ dark: "(#[0-9a-f]{6})", light: "(#[0-9a-f]{6})" \}/i);
  assert.ok(palette);
  assert.notEqual(palette[1], palette[2]);
  const css = read("src/styles/theme-switch.css");
  assert.ok(css.includes("html.dark {\n  background-color: " + palette[1]));
  assert.ok(css.includes("html:not(.dark) {\n  background-color: " + palette[2]));
  assert.match(theme, /addEventListener\("storage", onStorage\)/);
  const toggle = read("src/components/landing/ThemeToggle.tsx");
  assert.doesNotMatch(toggle, /useState<Theme>\("light"\)/);
});

test("a troca de tema é atômica em qualquer página e respeita movimento reduzido", () => {
  const theme = read("src/lib/theme.ts");
  const css = read("src/styles/theme-switch.css");
  // Só a classe do tema muda no <html>: cada classe auxiliar recalcula a página inteira de novo.
  assert.doesNotMatch(theme, /root\.classList\.(add|remove)\(/);
  assert.match(theme, /settleColors\(before\)/);
  assert.match(theme, /flushSync\(/);
  assert.match(theme, /prefers-reduced-motion: reduce/);
  assert.doesNotMatch(css, /nc-theme-(atomic|reveal)/);
  assert.doesNotMatch(read("src/styles.css"), /^\s*(html|:root)?::selection/m);
  assert.match(css, /::view-transition-new\(root\)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.doesNotMatch(css, /animation-play-state: paused/);
});

test("os guias abrem no tema da página-mãe", () => {
  const guide = read("src/lib/guideEdital.ts");
  assert.match(guide, /export function withInitialTheme/);
  assert.match(guide, /parent\.document\.documentElement\.classList/);
  const route = read("src/routes/dashboard/estudo-pc-acre.tsx");
  assert.match(route, /redirect\(\{ to: "\/dashboard\/painel-investigador"/);
  assert.doesNotMatch(route, /<iframe|srcDoc=/);
  const nativeCss = read("src/styles/extra-questions.css");
  assert.match(nativeCss, /var\(--foreground\)/);
  assert.match(nativeCss, /var\(--background\)/);
  const contabilidade = read("src/routes/dashboard/contabilidade-pcac.tsx");
  assert.doesNotMatch(contabilidade, /\{ ncDark[\s\S]{0,120}"\*"/);
});

test("a homepage usa uma folha única, com tokens do tema e contraste AA sobre a foto", () => {
  const css = read("src/styles/home-landing.css");
  assert.match(css, /background: var\(--background\)/);
  assert.match(css, /color: var\(--foreground\)/);
  assert.match(css, /prefers-reduced-motion: reduce/);
  function luminance(hex) {
    const rgb = hex.match(/[0-9a-f]{2}/gi).map(v => parseInt(v,16)/255);
    return rgb.map(v => v <= .04045 ? v/12.92 : ((v+.055)/1.055)**2.4)
      .reduce((sum,v,i) => sum + v*[.2126,.7152,.0722][i],0);
  }
  for (const [text, surface] of [
    ["#f6f2e9","#0c0e11"], ["#d2d3d2","#0c0e11"], ["#e2c27a","#0c0e11"],
    ["#17130a","#d9b45f"], ["#755312","#ffffff"], ["#e2c27a","#17191d"],
  ]) {
    assert.ok(css.includes(text), text + " deve existir no CSS");
    const [lo,hi] = [luminance(text),luminance(surface)].sort((a,b)=>a-b);
    assert.ok((hi+.05)/(lo+.05)>=4.5, text+" / "+surface);
  }
});
