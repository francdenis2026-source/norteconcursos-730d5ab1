import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("video library lists every edital discipline and offers an all-subjects mode", () => {
  const workspace = read("src/components/media/VideoWorkspace.tsx");
  assert.match(workspace, /Meu edital: \{cargo\.label\}/);
  assert.match(workspace, /mode === "topics" \? cargo && \(/);
  assert.doesNotMatch(workspace, /<span>Cargo<\/span>/);
  assert.match(workspace, /Todas as matérias/);
  assert.match(workspace, /pcAcVerticalCargos/);
  assert.match(workspace, /cargo\.blocks/);
  assert.match(workspace, /count: subjects\.reduce/);
  assert.match(workspace, /Marcar como assistida/);
});

test("lesson player keeps keyboard shortcuts and colored controls", () => {
  const player = read("src/components/media/LessonPlayer.tsx");
  for (const text of ["vp2__btn--play", "vp2__btn--red", "vp2__btn--violet", "seekBy(-10)", "vp2__hotkeys", "<kbd>K</kbd>"]) assert.ok(player.includes(text), text);
  const css = read("src/components/media/video-library.css");
  assert.match(css, /aspect-ratio: 16 \/ 9/);
  assert.match(css, /@media \(max-width: 760px\)/);
});

test("mobile videoteca groups are collapsible and filters do not require horizontal scrolling", () => {
  const workspace = read("src/components/media/VideoWorkspace.tsx");
  for (const text of ['data-filters={filtersOpen', 'setMobilePane("closed")', 'aria-expanded={mobilePane', 'groupOverrides[groupKey]', 'className="vl-mobile-topic"']) assert.ok(workspace.includes(text), text);
  const css = read("src/components/media/video-library.css");
  assert.match(css, /\[data-pane="closed"\]/);
  assert.match(css, /\(max-width: 1366px\) and \(pointer: coarse\)/);
  assert.match(css, /\.vl__list \{ overflow: visible !important/);
  assert.match(css, /min-height: 44px !important/);
});

test("native fullscreen succeeds without touching the iframe or popover", async () => {
  const { enterVideoDisplay, exitVideoDisplay } = await import("../src/components/media/videoFullscreen.ts");
  const calls = [];
  const element = { requestFullscreen: async () => calls.push("request"), setAttribute: () => calls.push("attribute") };
  const doc = { fullscreenEnabled: true, fullscreenElement: element, exitFullscreen: async () => calls.push("exit") };
  assert.equal(await enterVideoDisplay(element, doc, true), "native");
  await exitVideoDisplay(element, doc, "native");
  assert.deepEqual(calls, ["request", "exit"]);
});

test("iPhone without fullscreen uses the top layer and restores the same element", async () => {
  const { enterVideoDisplay, exitVideoDisplay } = await import("../src/components/media/videoFullscreen.ts");
  const calls = [];
  const element = {
    setAttribute: (name, value) => calls.push([name, value]),
    showPopover: () => calls.push("show"),
    hidePopover: () => calls.push("hide"),
    removeAttribute: (name) => calls.push(["remove", name]),
  };
  const doc = { fullscreenEnabled: false, fullscreenElement: null };
  assert.equal(await enterVideoDisplay(element, doc, true), "expanded");
  await exitVideoDisplay(element, doc, "expanded");
  assert.deepEqual(calls, [["popover", "manual"], "show", "hide", ["remove", "popover"]]);
});

test("rejected native fullscreen and absent popover still permit the mobile layout", async () => {
  const { enterVideoDisplay, exitVideoDisplay } = await import("../src/components/media/videoFullscreen.ts");
  const calls = [];
  const element = {
    requestFullscreen: async () => { throw new Error("Not allowed"); },
    removeAttribute: (name) => calls.push(name),
  };
  const doc = { fullscreenEnabled: true, fullscreenElement: null };
  assert.equal(await enterVideoDisplay(element, doc, true), "expanded");
  await exitVideoDisplay(element, doc, "expanded");
  assert.deepEqual(calls, ["popover"]);
  assert.equal(await enterVideoDisplay(element, doc, false), "normal");
});

test("a broken popover is cleaned up before using the fixed player", async () => {
  const { enterVideoDisplay } = await import("../src/components/media/videoFullscreen.ts");
  const calls = [];
  const element = {
    setAttribute: () => calls.push("attribute"),
    showPopover: () => { throw new Error("Unavailable"); },
    removeAttribute: () => calls.push("remove"),
  };
  assert.equal(await enterVideoDisplay(element, { fullscreenEnabled: false }, true), "expanded");
  assert.deepEqual(calls, ["attribute", "remove"]);
});

test("desktop video size has one rule and fullscreen fills the screen", () => {
  const css = read("src/components/media/video-library.css");
  // A largura calculada do modo foco vencia a tela cheia e deixava o vídeo com menos da metade da tela.
  assert.doesNotMatch(css, /data-focus-mode="true"\][^{}]*\.vp2__stage\s*\{/);
  assert.match(css, /100cqh - 7\.25rem/);
  assert.match(css, /:not\(\[data-native\]\) > \.vp2__stage \{\s*position: absolute !important; inset: 0;/);
  // <p role="status"> recebe o indicador giratório global: não usar no player.
  assert.doesNotMatch(read("src/components/media/LessonPlayer.tsx"), /<p[^>]*role="status"/);
});

test("every topic is reachable from a single menu on desktop", () => {
  const workspace = read("src/components/media/VideoWorkspace.tsx");
  assert.match(workspace, /<Select value=\{topicFilter\} onValueChange=\{chooseTopic\}>/);
  assert.doesNotMatch(workspace, /vl__topics/);
});

test("o contador de estudo não desvia os avisos do player do YouTube", () => {
  const ler = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
  assert.match(ler("src/lib/activity.ts"), /widgetid=\/\.test\(frame\.src\)\) return;[\s\S]*event: "listening"/);
  const player = ler("src/components/media/LessonPlayer.tsx");
  assert.match(player, /running \? <Pause/);
  assert.match(player, /tap === "hide"\) hideControls\(true\)/);
});
