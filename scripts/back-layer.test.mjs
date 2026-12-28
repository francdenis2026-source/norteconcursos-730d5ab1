import test from "node:test";
import assert from "node:assert/strict";
import { STATIC_CATALOG, buildCatalog } from "../src/lib/mediaCatalogMerge.ts";
import { VIDEOS_FORA_DO_AR } from "../src/data/videosForaDoAr.ts";

// Histórico de navegador em miniatura: back() avisa depois, como o de verdade.
const entries = [{ __TSR_index: 5 }];
let at = 0;
let routerSaw = 0;
class History {
  pushState(state) { entries.splice(++at, Infinity, state); }
  replaceState(state) { entries[at] = state; }
  get state() { return entries[at]; }
  back() { setTimeout(() => { at--; pop(); }, 0); }
}
globalThis.History = History;
globalThis.window = { history: new History(), setTimeout };
const { closeTopLayer, onLayerPop, openLayer } = await import("../src/lib/backLayer.ts");
function pop() {
  let stopped = false;
  onLayerPop({ stopImmediatePropagation: () => { stopped = true; } });
  if (!stopped) routerSaw++;
}
const wait = () => new Promise((done) => setTimeout(done, 30));

test("Voltar com o vídeo aberto fecha o vídeo e a página continua a mesma", async () => {
  let closed = 0;
  openLayer(() => closed++);
  assert.equal(at, 1);
  assert.equal(closeTopLayer(), true);
  await wait();
  assert.deepEqual([closed, at, routerSaw], [1, 0, 0]);
  assert.equal(closeTopLayer(), false, "sem vídeo aberto, o Voltar é o da página");
});
test("fechar pelo botão da janela, até com o vídeo ampliado, não deixa posição sobrando no histórico", async () => {
  const dialog = openLayer(() => {}), full = openLayer(() => {});
  assert.equal(at, 2);
  full(); dialog();
  await wait();
  assert.deepEqual([at, routerSaw], [0, 0]);
});
test("ir a outra página com o vídeo aberto não é desfeito, e o Voltar dela é do roteador", async () => {
  const close = openLayer(() => {});
  window.history.pushState({ __TSR_index: 6 });
  window.history.pushState({ __TSR_index: 7 });
  close();
  await wait();
  assert.equal(at, 3);
  window.history.back();
  await wait();
  assert.equal(routerSaw, 1);
});
test("vídeo fora do ar não entra no catálogo, nem quando o banco ainda o traz", () => {
  const ids = (c) => Object.values(c.topicVideos).flatMap((t) => Object.values(t).flat()).map((v) => v.id);
  const row = (youtube_id) => ({ id: youtube_id, subject: "Arquivologia", topic: "*", youtube_id, title: "x", channel: null, is_playlist: false, embeddable: true, status: "ok", checked_at: null, active: true, sort_order: 0, created_at: "" });
  for (const catalog of [STATIC_CATALOG, buildCatalog([row("4HzYmwUv744"), row("novoVideo01")], [])])
    assert.ok(!ids(catalog).some((id) => VIDEOS_FORA_DO_AR.has(id)));
});
