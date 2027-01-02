import ts from "typescript";
// Deixa o `node --test` resolver o alias "@/..." (-> src/...ts) e imports relativos sem extensão
// dos módulos testados sem navegador, além de .json importado como módulo ES (como o bundler já
// faz, sem precisar de "with { type: 'json' }" em cada import).
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { statSync, readFileSync } from "node:fs";
import path from "node:path";

const src = path.resolve(import.meta.dirname, "../src");
// Caminho já com extensão (ex.: "@/data/x.json") resolve direto; senão tenta .ts/.tsx.
const isFile = (file) => { try { return statSync(file).isFile(); } catch { return false; } };
const tryExt = (base) => [base, base + ".ts", base + ".tsx", path.join(base, "index.ts"), path.join(base, "index.tsx")].find(isFile);
registerHooks({
  resolve(spec, ctx, next) {
    if (spec.startsWith("@/")) {
      const file = tryExt(path.join(src, spec.slice(2)));
      if (file) return { url: pathToFileURL(file).href, shortCircuit: true };
    } else if ((spec.startsWith("./") || spec.startsWith("../")) && ctx.parentURL?.startsWith("file:")) {
      const file = tryExt(path.resolve(path.dirname(fileURLToPath(ctx.parentURL)), spec));
      if (file) return { url: pathToFileURL(file).href, shortCircuit: true };
    }
    return next(spec, ctx);
  },
  load(url, ctx, next) {
    if (url.endsWith(".css")) return { format: "module", source: "export {};", shortCircuit: true };
    if (url.endsWith("/integrations/supabase/client.ts")) {
      const source = readFileSync(fileURLToPath(url), "utf8").replaceAll("import.meta.env", "({})");
      return { format: "module", source: ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
      }).outputText, shortCircuit: true };
    }
    if (url.endsWith(".ts")) {
      const source = readFileSync(fileURLToPath(url), "utf8");
      if (/from\s+["'](?:\.\.\/)+types(?:\/index)?["']/.test(source)) {
        return { format: "module", source: ts.transpileModule(source, {
          compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
        }).outputText, shortCircuit: true };
      }
    }
    if (url.endsWith(".tsx")) {
      const source = readFileSync(fileURLToPath(url), "utf8");
      return { format: "module", source: ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 }
      }).outputText, shortCircuit: true };
    }
    if (url.endsWith(".json")) {
      return { format: "json", source: readFileSync(fileURLToPath(url)), shortCircuit: true };
    }
    return next(url, ctx);
  },
});
