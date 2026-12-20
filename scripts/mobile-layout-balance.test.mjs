import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const get = name => readFileSync(new URL("../src/styles/" + name + ".css", import.meta.url), "utf8");
const rules = get("mobile-layout-balance");
const drawer = get("drawer-readability");

test("mobile menu reserves independent columns for icons and labels", () => {
  assert.match(drawer, /grid-template-columns:\s*40px minmax\(0,1fr\) 16px/);
  assert.match(drawer, /\.app-nav__label\s*\{[^}]*grid-column:\s*2/);
  assert.match(drawer, /\.app-nav__label small\s*\{[^}]*font-size:\s*12px/);
});

test("material header uses a separate full-width progress row", () => {
  assert.match(rules, /\.mtx-head\s*\{[^}]*grid-template-columns:\s*44px minmax\(0,1fr\)/);
  assert.match(rules, /\.mtx-prog\s*\{[^}]*grid-column:\s*1\/-1[^}]*grid-row:\s*2/);
});

test("planner menu has its own row and each view has a touch-size target", () => {
  assert.match(rules, /\.pl-worknav\s*\{[^}]*repeat\(3,minmax\(0,1fr\)\)/);
  assert.match(rules, /\.pl-worknav > \.shm\s*\{[^}]*grid-column:\s*1\/-1/);
  assert.match(rules, /\.pl-worknav > button\[aria-pressed\]\s*\{[^}]*min-height:\s*44px/);
});

test("start button remains in layout flow alongside training summary", () => {
  assert.match(rules, /\.tq-dock\s*\{[^}]*position:\s*relative[^}]*inset:\s*auto/);
  assert.match(rules, /\.tq-dock \.tq-dock__btn\s*\{[^}]*position:\s*static[^}]*width:\s*auto[^}]*min-height:\s*44px/);
});

test("global typography does not force the previous oversized minimums on nested text", () => {
  for (const file of ["mobile-readability", "home-mobile-readability"]) {
    assert.doesNotMatch(get(file), /font-size:\s*max\((?:16|17|20)px,\s*1em\)/);
  }
});
