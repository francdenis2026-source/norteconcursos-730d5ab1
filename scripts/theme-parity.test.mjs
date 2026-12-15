import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (relative) => readFileSync(join(root, relative), "utf8");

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

test("a troca de tema é atômica no painel e respeita movimento reduzido", () => {
  const theme = read("src/lib/theme.ts");
  const css = read("src/styles/theme-switch.css");
  assert.match(theme, /pathname\.startsWith\("\/dashboard"\)/);
  assert.match(theme, /classList\.add\("nc-theme-atomic"\)/);
  assert.match(theme, /classList\.remove\("nc-theme-atomic"\)/);
  assert.match(theme, /window\.setTimeout/);
  assert.match(theme, /prefers-reduced-motion: reduce/);
  assert.match(css, /html\.nc-theme-atomic[\s\S]*?transition: none !important/);
  assert.match(css, /::view-transition-new\(root\)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.doesNotMatch(css, /animation-play-state: paused/);
});

test("os guias abrem no tema da página-mãe", () => {
  const guide = read("src/lib/guideEdital.ts");
  assert.match(guide, /export function withInitialTheme/);
  assert.match(guide, /parent\.document\.documentElement\.classList/);
  const route = read("src/routes/dashboard/estudo-pc-acre.tsx");
  assert.match(route, /<EstudoPcAcNativo area=\{area\} topic=\{topic\} \/>/);
  assert.doesNotMatch(route, /<iframe|srcDoc=/);
  const nativeCss = read("src/styles/estudo-nativo.css");
  assert.match(nativeCss, /var\(--foreground\)/);
  assert.match(nativeCss, /var\(--card\)/);
  const contabilidade = read("src/routes/dashboard/contabilidade-pcac.tsx");
  assert.doesNotMatch(contabilidade, /\{ ncDark[\s\S]{0,120}"\*"/);
});

test("a fachada desktop mantém contraste, ouro e iluminação do relógio nos dois temas", () => {
  const css = read("src/styles/home-professional-final.css");
  const start = css.indexOf("/* NORTE — acabamento editorial desktop.");
  assert.ok(start >= 0);
  const desktop = css.slice(start);
  assert.match(desktop, /@media \(min-width: 48\.0625rem\)/);
  assert.match(desktop, /html\.dark body \.home\.hr-canvas:has\(\.north-page\)/);
  assert.match(desktop, /\.north-clock-face::before/);
  assert.match(desktop, /\.north-clock-face > svg \{ z-index: 2; \}/);
  assert.match(desktop, /prefers-reduced-motion: no-preference/);
  assert.match(desktop, /forced-colors: active/);
  function luminance(hex) {
    const rgb = hex.match(/[0-9a-f]{2}/gi).map(v => parseInt(v,16)/255);
    return rgb.map(v => v <= .04045 ? v/12.92 : ((v+.055)/1.055)**2.4)
      .reduce((sum,v,i) => sum + v*[.2126,.7152,.0722][i],0);
  }
  for (const [text, surface] of [
    ["#202a30","#f6f5f1"], ["#4b5960","#eeeee9"], ["#785817","#f6f5f1"],
    ["#f1eee7","#18242b"], ["#b7c2c6","#202e35"], ["#e2c477","#202e35"],
    ["#efd48f","#0c151b"], ["#131519","#b58a36"], ["#c3cdd0","#14212a"],
  ]) {
    assert.ok(desktop.includes(text) && desktop.includes(surface), "par de cores deve existir no CSS");
    const [lo,hi] = [luminance(text),luminance(surface)].sort((a,b)=>a-b);
    assert.ok((hi+.05)/(lo+.05)>=4.5, text+" / "+surface);
  }
});
