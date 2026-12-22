import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { hintAddsInfo, hintPosition } from "../src/lib/hoverHint.ts";

test("hint stays silent when it only repeats fully visible text", () => {
  assert.equal(hintAddsInfo("Raciocínio Lógico", "Raciocínio Lógico\n54", false), false);
  assert.equal(hintAddsInfo("Raciocínio Lógico", "Raciocínio Ló…", true), true);
  assert.equal(hintAddsInfo("Tela cheia (F)", "", false), true);
  assert.equal(hintAddsInfo("  ", "", false), false);
});
test("hint goes below, flips above near the bottom and never leaves the window", () => {
  const view = { width: 1000, height: 600 }, size = { width: 100, height: 30 };
  assert.deepEqual(hintPosition({ left: 400, right: 500, top: 100, bottom: 140 }, size, view), { left: 400, top: 148 });
  assert.deepEqual(hintPosition({ left: 400, right: 500, top: 550, bottom: 590 }, size, view), { left: 400, top: 512 });
  assert.equal(hintPosition({ left: 0, right: 20, top: 10, bottom: 20 }, size, view).left, 8);
  assert.equal(hintPosition({ left: 980, right: 1000, top: 10, bottom: 20 }, size, view).left, 892);
});
test("hint is installed once for the whole platform", () => {
  const root = readFileSync(new URL("../src/routes/__root.tsx", import.meta.url), "utf8");
  assert.match(root, /useEffect\(installHoverHint, \[\]\)/);
});
