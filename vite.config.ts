// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { readFileSync, writeFileSync } from "node:fs";
import type { Plugin } from "vite";

// Grava um identificador único de build em public/version.json (estático) e
// src/build-info.ts (embutido no bundle) toda vez que um build de produção
// roda de verdade — inclusive quando é o próprio pipeline do Lovable quem
// invoca o Vite, não um "npm run build" local. O app compara os dois em
// runtime pra saber se uma versão mais nova foi publicada (ver
// UpdateAvailablePrompt). Só roda em build (nunca no dev server), senão
// BUILD_ID ficaria mudando a cada reload e o app ficaria "oferecendo
// atualização" de si mesmo.
function writeBuildVersionPlugin(): Plugin {
  // TanStack Start roda vários passos de build (client, server, prerender…)
  // dentro do mesmo processo — "buildStart" dispara uma vez por passo. O id
  // precisa ser gerado só uma vez aqui fora, não dentro do hook, senão cada
  // passo grava um valor diferente e o id embutido no bundle do cliente
  // nunca bate com o que termina salvo em public/version.json.
  const buildId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  return {
    name: "write-build-version",
    apply: "build",
    buildStart() {
      writeFileSync(
        "public/version.json",
        JSON.stringify({ buildId, builtAt: new Date().toISOString(), releaseType: process.env["VITE_RELEASE_TYPE"] ?? "internal" }, null, 2) + "\n",
      );
      writeFileSync(
        "src/build-info.ts",
        `// Gerado automaticamente pelo plugin write-build-version (vite.config.ts) a cada build de produção.\n` +
          `// Não edite à mão — o valor em dev/sandbox é só um placeholder.\n` +
          // Tipado como "string" (não o literal) pra "BUILD_ID === 'dev'" no
          // componente continuar válido pro typecheck depois de um build real.
          `export const BUILD_ID: string = ${JSON.stringify(buildId)};\n`,
      );
    },
  };
}

// jspdf's package exports only "node"/"browser" conditions, so the Worker SSR build
// (workerd/worker conditions) cannot resolve a bare `import "jspdf"`. Redirect the bare
// specifier to the ES build before any other resolver runs, so code arriving via GitHub sync builds too.
function jspdfWorkerResolvePlugin(): Plugin {
  return {
    name: "jspdf-worker-resolve",
    enforce: "pre",
    async resolveId(source, importer, options) {
      if (source !== "jspdf") return null;
      return this.resolve("jspdf/dist/jspdf.es.min.js", importer, { ...options, skipSelf: true });
    },
  };
}

// O CSS legado eleva a especificidade repetindo :not(#_) dezenas de vezes.
// Agrupar os mesmos IDs dentro de uma negação preserva a especificidade e
// o conjunto de elementos selecionados, sem repetir a função no navegador.
function compactDashboardSelectors(): Plugin {
  return {
    name: "compact-dashboard-selectors",
    enforce: "pre",
    transform(css, id) {
      if (!/\/src\/styles\/[^/]+\.css$/.test(id) || !css.includes(".app-shell")) return;
      const code = css.replace(/(:not\(#_\)){2,}/g, (chain) =>
        ":not(" + "#_".repeat(chain.length / ":not(#_)".length) + ")",
      );
      return code === css ? undefined : { code, map: null };
    },
  };
}

// O arquivo das aulas guarda milhares de questões, mas a tela só usa as listadas em questoesExtrasPcAc.json.
// O pacote publicado leva só essas: metade do download da aula era de questões que ninguém via.
function leanLessonContent(): Plugin {
  return {
    name: "lean-lesson-content",
    enforce: "pre",
    transform(json, id) {
      if (!/\/src\/data\/estudoPcAcConteudo\.json$/.test(id)) return;
      const used = new Set<string>(JSON.parse(readFileSync(new URL("./src/data/questoesExtrasPcAc.json", import.meta.url), "utf8")));
      const content = JSON.parse(json) as { questions: { u: string }[] };
      return { code: JSON.stringify({ ...content, questions: content.questions.filter((q) => used.has(q.u)) }), map: null };
    },
  };
}

export default defineConfig({
  plugins: [jspdfWorkerResolvePlugin(), writeBuildVersionPlugin(), compactDashboardSelectors(), leanLessonContent()],
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    environments: {
      client: {
        build: {
          rolldownOptions: {
            output: {
              // Cada ícone e cada utilitário virava um arquivo: abrir uma área pedia mais de 200.
              // Juntos, chegam em poucos pedidos e a tela começa antes.
              codeSplitting: {
                groups: [
                  { name: "icones", test: /node_modules[\\/]lucide-react[\\/]/, priority: 30 },
                  { name: "base", test: /node_modules[\\/](?:react|react-dom|scheduler|use-sync-external-store|@tanstack|@radix-ui|@floating-ui|tslib|clsx|tailwind-merge|class-variance-authority)[\\/]/, minShareCount: 4, priority: 20 },
                  { name: "comum", test: /[\\/]src[\\/](?:lib|hooks|components[\\/]ui|config)[\\/](?!.*(?:media|video|arsenal))/i, minShareCount: 14, maxModuleSize: 8_000, priority: 10, includeDependenciesRecursively: false },
                ],
              },
            },
          },
        },
      },
    },
    server: {
      watch: {
        // Bibliotecas de referência (reference/) são só consulta: nunca observá-las,
        // senão cada exemplo/tsconfig do clone dispara reload do dev inteiro.
        ignored: ["**/reference/**"],
      },
    },
    optimizeDeps: {
      // Motion entra em runtime nas entradas do painel: pré-agrupar evita o
      // "optimized dependencies changed" e o flash de hook duplicado no dev.
      include: ["motion/react"],
    },
  },
});
