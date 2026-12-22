import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";

function load(file, dependencies = {}, globals = {}) {
  const exports = {};
  const source = fs.readFileSync(new URL(`../src/${file}`, import.meta.url), "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  vm.runInNewContext(compiled, {
    exports,
    module: { exports },
    require: (name) => {
      if (!(name in dependencies)) throw new Error(`Unexpected dependency: ${name}`);
      return dependencies[name];
    },
    Date,
    URL,
    ...globals,
  });
  return exports;
}

test("CESPE variants group into CEBRASPE while other boards remain distinct", () => {
  const { canonicalBoard } = load("lib/subjects.ts", { "./memoText": load("lib/memoText.ts") });
  for (const board of ["CESPE", "CESPE/CEBRASPE", " Cebraspe ", "CEBRASPE - UnB"])
    assert.equal(canonicalBoard(board), "CEBRASPE");
  assert.equal(canonicalBoard("FGV"), "FGV");
  assert.equal(canonicalBoard("CESPENSE"), "CESPENSE");
});

test("subject names normalize aliases without merging unrelated subjects", () => {
  const { canonicalSubject } = load("lib/subjects.ts", { "./memoText": load("lib/memoText.ts") });
  assert.equal(canonicalSubject("Raciocínio Lógico-Matemático"), "Matemática e Raciocínio Lógico");
  assert.equal(canonicalSubject("Noções de Informática"), "Informática");
  assert.equal(canonicalSubject("Direito Penal"), "Direito Penal");
});

test("local progress follows session changes without reading another account's keys", async () => {
  let notify;
  const sdk = {
    auth: {
      getSession: async () => ({ data: { session: null } }),
      onAuthStateChange: (callback) => {
        notify = callback;
      },
    },
  };
  const { userStorageKey } = load(
    "lib/userStorage.ts",
    { "@/integrations/supabase/client": { supabase: sdk } },
    { window: {} },
  );
  await Promise.resolve();
  const guest = userStorageKey("norte_enem_check");
  notify("SIGNED_IN", { user: { id: "student-a" } });
  const a = userStorageKey("norte_enem_check");
  notify("SIGNED_IN", { user: { id: "student-b" } });
  const b = userStorageKey("norte_enem_check");
  assert.notEqual(a, b);
  assert.notEqual(guest, a);
  assert.notEqual(b, "norte_enem_check");
  notify("SIGNED_OUT", null);
  assert.equal(userStorageKey("norte_enem_check"), guest);
});

test("explicit storage ownership keeps library markers separate", () => {
  const { setStorageOwner, userStorageKey } = load("lib/userStorage.ts", {
    "@/integrations/supabase/client": { supabase: {} },
  });
  setStorageOwner("student-a");
  const a = userStorageKey("norte-library-read");
  setStorageOwner("student-b");
  assert.notEqual(a, userStorageKey("norte-library-read"));
  setStorageOwner(null);
  assert.equal(userStorageKey("norte-library-read"), "norte-library-read:guest");
});

// Service worker: mock CacheStorage and lifecycle events without a browser.
function workerFixture() {
  const listeners = new Map(), data = new Map(), deleted = [], requested = [];
  let offline = false, skipped = false, claimed = false;
  const key = request => typeof request === "string" ? request : new URL(request.url).pathname;
  const caches = {
    async open(name) {
      if (!data.has(name)) data.set(name, new Map());
      const entries = data.get(name);
      const add = async path => {
        if (path.includes("hero-norte-impacto")) throw new Error("optional image missing");
        entries.set(key(path), new Response(path === "/offline.html" ? "OFFLINE" : path));
      };
      return {
        add, addAll: paths => Promise.all(paths.map(add)),
        match: async path => entries.get(key(path))?.clone(),
        put: async (path, response) => entries.set(key(path), response.clone()),
        keys: async () => [...entries.keys()],
        delete: async path => entries.delete(key(path)),
      };
    },
    keys: async () => [...data.keys()],
    delete: async name => { deleted.push(name); return data.delete(name); },
  };
  vm.runInNewContext(fs.readFileSync(new URL("../public/sw.js", import.meta.url), "utf8"), {
    URL, Response, Headers, caches,
    fetch: async (request, options) => {
      requested.push({ request, options });
      if (offline) throw new Error("offline");
      return new Response("LIVE", {headers: {"cache-control": "private, no-store"}});
    },
    self: {
      location: {origin: "https://norte.test"},
      addEventListener: (name, fn) => listeners.set(name, fn),
      skipWaiting: async () => { skipped = true; },
      clients: {claim: async () => { claimed = true; }},
    },
  });
  const lifecycle = async name => {
    let pending;
    listeners.get(name)({waitUntil: promise => { pending = promise; }});
    await pending;
  };
  const navigate = async path => {
    let pending; const waits = [];
    listeners.get("fetch")({
      request: {url: "https://norte.test" + path, method: "GET", mode: "navigate"},
      respondWith: promise => { pending = promise; },
      waitUntil: promise => waits.push(promise),
    });
    const result = await pending; await Promise.all(waits); return result;
  };
  return {caches, data, deleted, requested, lifecycle, navigate, setOffline: () => { offline = true; },
    get skipped() { return skipped; }, get claimed() { return claimed; }};
}

test("PWA installs despite missing optional artwork while keeping the required shell", async () => {
  const f = workerFixture();
  await f.lifecycle("install");
  assert.equal(f.skipped, true);
  const shell = [...f.data.entries()].find(([name]) => name.startsWith("norte-app-shell-"))[1];
  for (const path of ["/offline.html", "/manifest.webmanifest", "/icons/norte-192.png", "/icons/norte-512.png"])
    assert.ok(shell.has(path), path);
  assert.equal(shell.has("/media/hero/hero-norte-impacto.webp"), false);
});

test("PWA migration clears only old Norte caches, including old page snapshots", async () => {
  const f = workerFixture();
  await f.lifecycle("install");
  for (const name of ["norte-pages-v13", "norte-assets-v13", "other-app-cache"]) await f.caches.open(name);
  await f.lifecycle("activate");
  assert.equal(f.claimed, true);
  assert.deepEqual(f.deleted.sort(), ["norte-assets-v13", "norte-pages-v13"]);
  assert.ok(f.data.has("other-app-cache"));
});

test("PWA does not persist private navigation and serves a static offline screen", async () => {
  const f = workerFixture();
  await f.lifecycle("install");
  const live = await f.navigate("/dashboard?source=pwa");
  assert.equal(await live.text(), "LIVE");
  assert.equal(f.requested[0].options.cache, "no-store");
  assert.ok([...f.data.values()].every(entries => !entries.has("/dashboard")));
  f.setOffline();
  const fallback = await f.navigate("/auth?callback=example");
  assert.equal(await fallback.text(), "OFFLINE");
  assert.equal(fallback.headers.get("cache-control"), "no-store");
  assert.ok([...f.data.values()].every(entries => !entries.has("/auth")));
});
