import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
import { cleanTvCode, newTvCode, splitItems, tvTopic, typed } from "../src/lib/tvProtocol.ts";

const receiver = readFileSync("src/tv/receiver.js", "utf8");
const css = readFileSync("src/tv/receiver.css", "utf8");

test("código da TV: 6 letras e números sem os que se confundem", () => {
  const seen = new Set();
  for (let i = 0; i < 500; i++) {
    const code = newTvCode();
    assert.match(code, /^[2-9A-DF-HJKMNP-Z]{6}$/);
    assert.equal(cleanTvCode(code), code);
    seen.add(code);
  }
  assert.ok(seen.size > 495);
});

test("código digitado aceita minúscula, espaço e traço, e recusa o resto", () => {
  assert.equal(cleanTvCode("abc 2-34"), "ABC234");
  for (const bad of ["", null, "ABC23", "ABC10O", "<b>234"]) assert.equal(cleanTvCode(bad), "", String(bad));
  assert.equal(typed("ab c-2"), "ABC2");
  assert.equal(tvTopic("ABC234"), "norte-tv-ABC234");
});

test("texto longo segue em partes, na ordem e sem perder nada", () => {
  const items = Array.from({ length: 300 }, (_, i) => ({ k: "p", t: `${i} ${"x".repeat(900)}` }));
  const parts = splitItems(items);
  assert.ok(parts.length > 1 && parts.length < 40);
  assert.deepEqual(parts.flat(), items);
  for (const part of parts) assert.ok(JSON.stringify(part).length < 60_000);
  assert.deepEqual(splitItems([]), [[]]);
});

test("a página da TV usa só JavaScript que navegador antigo entende (ES5)", () => {
  const file = ts.createSourceFile("r.js", receiver, ts.ScriptTarget.ES5, true, ts.ScriptKind.JS);
  const modern = [];
  const visit = (n) => {
    const k = ts.SyntaxKind;
    if ([k.ArrowFunction, k.TemplateExpression, k.NoSubstitutionTemplateLiteral, k.SpreadElement, k.ForOfStatement, k.ClassDeclaration, k.AwaitExpression, k.ShorthandPropertyAssignment, k.ObjectBindingPattern, k.ArrayBindingPattern].includes(n.kind)) modern.push(k[n.kind]);
    if (n.kind === k.VariableDeclarationList && n.flags & (ts.NodeFlags.Let | ts.NodeFlags.Const)) modern.push("let/const");
    if (n.questionDotToken || n.operatorToken?.kind === k.QuestionQuestionToken) modern.push("?. ou ??");
    ts.forEachChild(n, visit);
  };
  visit(file);
  assert.deepEqual(modern, []);
  assert.doesNotMatch(receiver, /\.(includes|padStart|append|replaceChildren|closest)\(|\bfetch\(|Object\.assign/);
  assert.doesNotMatch(css, /@layer|:is\(|clamp\(|min\(|inset:|(^|[;{ ])gap:|&/);
});

test("texto recebido nunca vira HTML e só o aparelho conectado comanda", () => {
  assert.deepEqual([...receiver.matchAll(/innerHTML = (.+?);/g)].map((m) => m[1]).filter((v) => v !== '""'), []);
  assert.doesNotMatch(receiver, /insertAdjacentHTML|document\.write|eval\(/);
  assert.match(receiver, /if \(from !== remote\) return;/);
});

test("a rota /tv não é guardada em cache e o player e o painel levam à TV", () => {
  assert.match(readFileSync("src/routes/tv.ts", "utf8"), /"cache-control": "no-store"/);
  assert.match(readFileSync("src/components/media/LessonPlayer.tsx", "utf8"), /castVideo\(/);
  assert.match(readFileSync("src/components/dashboard/DashboardLayout.tsx", "utf8"), /<TvRemote \/>/);
});
