import test from "node:test";
import assert from "node:assert/strict";
import {
  browserPresenceId,
  countOnlineBrowsers,
  countOnlineMembers,
  studyPresenceLabel,
  BROWSER_PRESENCE_KEY,
} from "../src/lib/studyPresence.ts";
const ID = "00000000-0000-4000-8000-000000000001";
test("tabs and login changes reuse a random browser ID, without needing account data", () => {
  const values = new Map();
  const storage = { getItem: (k) => values.get(k), setItem: (k, v) => values.set(k, v) };
  assert.equal(
    browserPresenceId(storage, () => ID),
    ID,
  );
  assert.equal(
    browserPresenceId(storage, () => {
      throw new Error("must reuse existing ID");
    }),
    ID,
  );
  assert.equal(values.get(BROWSER_PRESENCE_KEY), ID);
});
test("blocked or corrupt storage has a functional temporary anonymous identifier", () => {
  assert.equal(
    browserPresenceId(
      {
        getItem: () => {
          throw new Error("blocked");
        },
        setItem: () => {
          throw new Error("blocked");
        },
      },
      () => ID,
    ),
    ID,
  );
  assert.equal(
    browserPresenceId({ getItem: () => "account@example.invalid", setItem: () => {} }, () => ID),
    ID,
  );
});
test("multiple tabs count once, anonymous and authenticated browsers both count, hidden tabs do not", () => {
  assert.equal(
    countOnlineBrowsers({
      browser1: [{ visible: true }, { visible: true }],
      browser2: [{ visible: true }],
      browser3: [],
      browser4: [{ visible: false }],
    }),
    2,
  );
  assert.equal(countOnlineBrowsers({}), 0);
  assert.equal(countOnlineBrowsers({ browser1: [{ visible: true }, { visible: false }] }), 1);
  for (const value of [null, undefined, 2, []]) assert.equal(countOnlineBrowsers(value), null);
});
test("presence labels accurately describe visitors rather than registered students", () => {
  assert.equal(studyPresenceLabel(0), "0 alunos online");
  assert.equal(studyPresenceLabel(1), "1 aluno online");
  assert.equal(studyPresenceLabel(1200), "1.200 alunos online");
});

test("online counts only signed-in browsers", () => {
  assert.equal(countOnlineMembers({ a: [{ visible: true, member: true }], b: [{ visible: true }], c: [{ visible: false, member: true }] }), 1);
  assert.equal(countOnlineMembers({ b: [{ visible: true, member: false }] }), 0);
});

test("public counters show zero and small real totals, and distinguish missing data", async () => {
  const { formatPublicCount, isRegisteredPresenceMember } = await import("../src/lib/studyPresence.ts");
  assert.equal(formatPublicCount(null), "—");
  assert.equal(formatPublicCount(0), "0");
  assert.equal(formatPublicCount(43), "43");
  assert.equal(formatPublicCount(1234), "1.234");
  assert.equal(isRegisteredPresenceMember(null), false);
  assert.equal(isRegisteredPresenceMember({is_anonymous:true}), false);
  assert.equal(isRegisteredPresenceMember({is_anonymous:false}), true);
});

test("homepage header shows only the registered-students counter, not an online-now counter", async () => {
  // Decisão do Franc (2026-12-21): "Online 0" no cabeçalho dava a impressão de plataforma vazia
  // logo no primeiro número que o visitante vê. O indicador de presença em tempo real continua
  // existindo em outros pontos da home (ex.: StudyPresence, só aparece quando há alguém online),
  // mas o cabeçalho (HomeLiveStats) passou a mostrar só o total de cadastrados.
  const { readFileSync } = await import("node:fs");
  const read = path => readFileSync(new URL(path, import.meta.url), "utf8");
  const component = read("../src/components/landing/HomeLiveStats.tsx");
  assert.match(component, /formatPublicCount\(registered\)/);
  assert.doesNotMatch(component, /useOnlinePresence|formatPublicCount\(online\)/);
  assert.doesNotMatch(component, /showRegistered|\{live &&|registered >= 100/);
  const css = read("../src/styles/home-live-stats.css") + read("../src/styles/home-editorial-v2.css");
  assert.doesNotMatch(css, /\.hls__label\s*\{\s*display:\s*none/);
  assert.match(read("../src/routes/index.tsx"), /<HomeLiveStats \/>[\s\S]*<ThemeToggle \/>/);
});
