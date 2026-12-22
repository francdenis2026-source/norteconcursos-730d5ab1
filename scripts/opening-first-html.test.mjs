import test from "node:test";
import assert from "node:assert/strict";
import { openingFirst, openingFirstResponse } from "../src/lib/openingFirstHtml.ts";

const css = (n) => `<link rel="stylesheet" href="/assets/${n}.css" data-precedence="default"/>`;
const page = `<!DOCTYPE html><html lang="pt-BR"><head>${css("a")}${css("b")}<style>x</style><link rel="stylesheet" media="print" href="fonte"/></head><body><div id="norte-initial-loading">Preparação</div><script id="norte-styles-ready">1</script><main>Olá</main></body></html>`;

test("a abertura vem antes das folhas de estilo, sem mudar a ordem entre elas", () => {
  const out = openingFirst(page);
  assert.match(out, /<html data-norte-css="wait" lang/);
  assert.doesNotMatch(out.slice(0, out.indexOf("</head>")), /data-precedence/);
  assert.ok(out.indexOf("norte-initial-loading") < out.indexOf("/assets/a.css"));
  assert.ok(out.indexOf("/assets/a.css") < out.indexOf("/assets/b.css"));
  assert.ok(out.indexOf("/assets/b.css") < out.indexOf('id="norte-styles-ready"'));
  assert.ok(out.indexOf('href="fonte"') < out.indexOf("</head>"), "a folha de fontes não é movida");
});
test("páginas sem o marcador passam intactas", () => {
  const other = page.replace("norte-styles-ready", "outro");
  assert.equal(openingFirst(other), other);
});
test("o fluxo cortado em qualquer byte, inclusive no meio de um acento, chega inteiro", async () => {
  const bytes = new TextEncoder().encode(page);
  for (let size = 1; size < 60; size += 1) {
    const body = new ReadableStream({ start(c) { for (let i = 0; i < bytes.length; i += size) c.enqueue(bytes.slice(i, i + size)); c.close(); } });
    const response = new Response(body, { headers: { "content-type": "text/html; charset=utf-8" } });
    assert.equal(await openingFirstResponse(new Request("https://x.test/?utm=1"), response).text(), openingFirst(page));
  }
});
test("só a homepage é alterada", async () => {
  const make = () => new Response(page, { headers: { "content-type": "text/html" } });
  assert.equal(await openingFirstResponse(new Request("https://x.test/auth"), make()).text(), page);
});
