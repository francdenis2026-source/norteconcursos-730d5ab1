import test from "node:test";
import assert from "node:assert/strict";
import { distance, isTvApp } from "../src/lib/tvKeys.ts";

const box = (left, top, w = 100, h = 40) => ({ left, top, right: left + w, bottom: top + h });

test("só o aplicativo da TV recebe a navegação por setas", () => {
  assert.equal(isTvApp("Mozilla/5.0 (SMART-TV; LINUX; Tizen 6.0) AppleWebKit/537.36 Version/6.0 TV Safari/537.36"), true);
  assert.equal(isTvApp("Mozilla/5.0 (SMART-TV; LINUX; Tizen 6.0) SamsungBrowser/2.2 TV Safari/537.36"), false);
  assert.equal(isTvApp("Mozilla/5.0 (Linux; Android 14) Chrome/130 Mobile Safari/537.36"), false);
});

test("a seta escolhe o vizinho daquele lado", () => {
  const from = box(0, 0);
  assert.equal(distance(from, box(0, -80), "ArrowDown"), Infinity);
  assert.ok(distance(from, box(0, 50), "ArrowDown") < distance(from, box(300, 50), "ArrowDown"));
  assert.equal(distance(from, box(400, 400), "ArrowRight"), Infinity);
  assert.ok(distance(from, box(120, 0), "ArrowRight") < distance(from, box(110, 200), "ArrowRight"));
});
