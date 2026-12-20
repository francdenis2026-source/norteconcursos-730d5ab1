import test from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { parse } from "postcss";

const root = new URL("../", import.meta.url);

async function stylesheets(directory) {
  const entries = await readdir(new URL(`${directory}/`, root), { withFileTypes: true });
  const groups = await Promise.all(entries.map((entry) => {
    const path = `${directory}/${entry.name}`;
    return entry.isDirectory() ? stylesheets(path) : entry.name.endsWith(".css") ? [path] : [];
  }));
  return groups.flat();
}

test("all application stylesheets have valid block syntax", async () => {
  const files = await stylesheets("src");
  assert.ok(files.includes("src/styles/home-landing.css"));
  const failures = [];
  for (const file of files) {
    try {
      parse(await readFile(new URL(file, root), "utf8"), { from: file });
    } catch (error) {
      failures.push(String(error));
    }
  }
  assert.deepEqual(failures, [], failures.join("\n"));
});

test("an unclosed reduced-motion block fails validation", () => {
  assert.throws(() => parse(
    "@media (prefers-reduced-motion: reduce) { .nh-foot { transition: none; }",
  ), /Unclosed block/);
});