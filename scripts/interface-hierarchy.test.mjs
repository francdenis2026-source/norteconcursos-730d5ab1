import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const css = read("src/styles/interface-hierarchy.css");
const dashboard = read("src/routes/dashboard/index.tsx");

test("interface rules precede legacy reset rules in root and global CSS", () => {
  for (const path of ["src/routes/__root.tsx", "src/styles.css", "src/styles/interface-hierarchy.css"]) {
    assert.match(read(path), /@layer nc-interface, reset,/);
  }
  assert.ok(read("src/routes/__root.tsx").startsWith('import "@/styles/interface-hierarchy.css"'));
});

test("page titles, section headings, menu labels and captions have distinct scales", () => {
  assert.match(css, /--nc-ui-page-title: clamp/);
  assert.match(css, /--nc-ui-section-title: 0\.9375rem/);
  assert.match(css, /--nc-ui-menu-label: 0\.875rem/);
  assert.match(css, /--nc-ui-caption: 0\.75rem/);
});

test("quick lookup reserves a mobile grid slot for the entire 44px button", () => {
  assert.match(css, /grid-template-columns: 18px minmax\(0,1fr\) 44px !important; min-height: 50px/);
  assert.match(css, /\.qcl-mini__form button \{ position: static|\.qcl-mini__form button \{\s*position: static/);
  assert.match(css, /\.qcl-mini__form\[hidden\] \{ display: none/);
});

test("ranking numbers stay with points unit and pins do not overlap the navigation link", () => {
  assert.match(dashboard, /className="ck-shortcut-link"/);
  assert.match(dashboard, /className="ck-shortcut-pin"/);
  assert.match(dashboard, /<span>\{rankPoints\?\.toLocaleString\("pt-BR"\)\} pts<\/span>/);
  assert.match(css, /\.ck-rank-meta > span \{[^}]*white-space: nowrap/);
  assert.match(css, /grid-template-columns: minmax\(0,1fr\) 44px/);
});

test("action icons inherit foreground contrast and pinned status has its own color", () => {
  assert.match(css, /\.ivc-go[^}]*svg \{\s*color: inherit !important; stroke: currentColor/);
  assert.match(css, /\.ck-shortcut-pin\[aria-pressed="true"\] \{ color: var\(--primary\)/);
});
