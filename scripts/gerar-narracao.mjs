/**
 * Grava a narração das aulas do Painel do Investigador com o Kokoro (voz brasileira, licença Apache-2.0),
 * no próprio computador: sem conta, cota ou chave.
 *
 * Preparo (uma vez), fora do repositório:
 *   python3 -m venv ~/kokoro/v && ~/kokoro/v/bin/pip install kokoro-onnx==0.6.1 onnxruntime==1.31.0 numpy==2.5.4 soundfile==0.14.0
 *   baixar kokoro-v1.0.onnx (salvar como model.onnx) e voices-v1.0.bin (como voices.bin) em ~/kokoro, de
 *   https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
 * Também é preciso ter o ffmpeg.
 *
 *   node --import ./scripts/alias.mjs scripts/gerar-narracao.mjs leginst            só mostra o que falta
 *   KOKORO=~/kokoro node --import ./scripts/alias.mjs scripts/gerar-narracao.mjs leginst --gravar
 *   ... --aula <id>   limita a uma aula
 *
 * O que já foi gravado não é refeito. A voz vem de src/data/narracao.json ("kokoro-pf_dora").
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import conteudo from "../src/data/estudoPcAcConteudo.json";
import { alignArquivologia } from "../src/data/arquivologiaInvestigador.ts";
import { narrationKey, narrationText } from "../src/lib/narration.ts";
import { lessonHtml, shownParts, splitTheory } from "../src/lib/theoryParts.ts";

export function partesDaMateria(id, aula) {
  const data = alignArquivologia(conteudo);
  const topics = id === "estatistica" ? data.topics : data.subjects.find((s) => s.id === id)?.topics;
  if (!topics?.length) throw new Error(`Matéria sem aulas: ${id}`);
  return topics.filter((t) => t.teoria && (!aula || t.id === aula)).flatMap((t) =>
    shownParts(splitTheory(lessonHtml(t))).map((p) => {
      const text = narrationText(p.html);
      return { aula: t.id, parte: p.shown, text, key: narrationKey(text) };
    }));
}

function main() {
  const args = process.argv.slice(2);
  const file = (path) => fileURLToPath(new URL("../" + path, import.meta.url));
  const catalog = JSON.parse(readFileSync(file("src/data/narracao.json"), "utf8"));
  const dir = file(`public${catalog.base}/${catalog.voz}`);
  const all = partesDaMateria(args[0], args.includes("--aula") ? args[args.indexOf("--aula") + 1] : undefined);
  const todo = [...new Map(all.filter((p) => !existsSync(`${dir}/${p.key}.mp3`)).map((p) => [p.key, p])).values()];
  console.log(`${all.length} partes, ${todo.length} a gravar, ${todo.reduce((n, p) => n + p.text.length, 0)} caracteres.`);
  if (!args.includes("--gravar")) return;
  const home = process.env.KOKORO;
  if (!home) throw new Error("Informe a pasta do Kokoro em KOKORO.");
  mkdirSync(dir, { recursive: true });
  const run = spawnSync(`${home}/v/bin/python`, ["-I", file("scripts/narracao-kokoro.py"), home, catalog.voz.replace("kokoro-", ""), dir],
    { input: JSON.stringify(todo), stdio: ["pipe", "inherit", "inherit"] });
  if (run.error) throw run.error;
  if (run.status) throw new Error(`O Kokoro parou com o código ${run.status}. As partes prontas foram mantidas; rode de novo para continuar.`);
  catalog.faixas = [...new Set([...catalog.faixas, ...all.map((p) => p.key)])].sort();
  writeFileSync(file("src/data/narracao.json"), JSON.stringify(catalog, null, 2) + "\n");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
