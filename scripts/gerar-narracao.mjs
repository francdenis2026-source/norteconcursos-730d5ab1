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
 *   ... --aula <id>   limita a uma aula      ... --voz pm_alex   grava outra voz (padrão: a primeira do catálogo)
 *
 * O que já foi gravado não é refeito. As vozes ficam em src/data/narracao.json.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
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
  const opt = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
  const all = partesDaMateria(args[0], opt("--aula"));
  const unique = [...new Map(all.map((p) => [p.key, p])).values()];
  const voice = catalog.vozes.find(({ id }) => id === (opt("--voz") ?? catalog.vozes[0].id));
  if (!voice) throw new Error("Voz fora do catálogo.");
  const dir = file(`public${catalog.base}/${voice.id}`);
  const todo = unique.filter((p) => !existsSync(`${dir}/${p.key}.mp3`));
  console.log(`${args[0]}, ${voice.nome}: ${all.length} partes, ${todo.length} a gravar.`);
  if (!args.includes("--gravar")) return;
  const home = process.env.KOKORO;
  if (!home) throw new Error("Informe a pasta do Kokoro em KOKORO.");
  if (todo.length) {
    mkdirSync(dir, { recursive: true });
    const run = spawnSync(`${home}/v/bin/python`, ["-I", file("scripts/narracao-kokoro.py"), home, voice.id, dir], { input: JSON.stringify(todo), stdio: ["pipe", "inherit", "inherit"] });
    if (run.error) throw run.error;
    if (run.status !== 0) throw new Error(`O Kokoro parou (${run.status ?? run.signal}). As partes prontas foram mantidas; rode de novo para continuar.`);
  }
  voice.faixas.push(...unique.map((p) => p.key));
  // Áudio de texto que mudou não serve mais: sai do catálogo e da pasta.
  const current = new Set(["estatistica", ...conteudo.subjects.map((s) => s.id).filter((id) => id !== "estatistica")].flatMap((id) => partesDaMateria(id).map((p) => p.key)));
  for (const each of catalog.vozes) {
    each.faixas = [...new Set(each.faixas)].filter((key) => current.has(key)).sort();
    const folder = file(`public${catalog.base}/${each.id}`);
    for (const name of readdirSync(folder)) if (name.endsWith(".mp3") && !current.has(name.slice(0, -4))) rmSync(`${folder}/${name}`);
  }
  writeFileSync(file("src/data/narracao.json"), JSON.stringify(catalog, null, 2) + "\n");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
