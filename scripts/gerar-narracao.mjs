/**
 * Grava a narração das aulas do Painel do Investigador com o Google Text-to-Speech.
 *
 *   node --import ./scripts/alias.mjs scripts/gerar-narracao.mjs leginst            só mostra quanto vai usar
 *   node --import ./scripts/alias.mjs scripts/gerar-narracao.mjs leginst --gravar   grava
 *   ... --aula <id>   limita a uma aula      ... --partes 3   limita às primeiras partes
 *
 * A chave vai em GOOGLE_TTS_API_KEY ou é inserida pela rede do ambiente; nunca no código.
 * O que já foi gravado não é pedido de novo. O uso do mês fica em scripts/narracao-uso.json e o gerador
 * para antes de TETO, abaixo da cota gratuita do Chirp 3 HD (1 milhão de caracteres por mês).
 */
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import conteudo from "../src/data/estudoPcAcConteudo.json";
import { alignArquivologia } from "../src/data/arquivologiaInvestigador.ts";
import { narrationKey, narrationText } from "../src/lib/narration.ts";
import { lessonHtml, shownParts, splitTheory } from "../src/lib/theoryParts.ts";

export const TETO = 900_000;
/** O Google aceita 5.000 bytes por pedido. */
const PEDIDO = 4500;
const bytes = (text) => Buffer.byteLength(text);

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

/** Junta frases inteiras até o limite do pedido. */
export function pedidos(text, max = PEDIDO) {
  const out = [];
  let now = "";
  for (const piece of text.match(/[^\n.!?;]+[\n.!?;]*\s*|[\n.!?;]+\s*/g) ?? []) {
    if (bytes(piece) > max) throw new Error(`Frase longa demais para narrar: ${piece.slice(0, 80)}`);
    if (now && bytes(now + piece) > max) { out.push(now.trim()); now = ""; }
    now += piece;
  }
  if (now.trim()) out.push(now.trim());
  return out;
}

async function falar(text, voz) {
  const key = process.env.GOOGLE_TTS_API_KEY;
  const response = await fetch("https://texttospeech.googleapis.com/v1/text:synthesize", {
    method: "POST",
    signal: AbortSignal.timeout(120_000),
    headers: { "Content-Type": "application/json", ...(key ? { "X-Goog-Api-Key": key } : {}) },
    body: JSON.stringify({ input: { text }, voice: { languageCode: "pt-BR", name: voz }, audioConfig: { audioEncoding: "MP3" } }),
  });
  if (!response.ok) throw new Error(`Google respondeu ${response.status}: ${(await response.text()).slice(0, 400)}`);
  const audio = Buffer.from((await response.json()).audioContent ?? "", "base64");
  if (audio.length < 500) throw new Error("O Google devolveu um áudio vazio.");
  return audio;
}

async function main() {
  const args = process.argv.slice(2);
  const opt = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
  const file = (path) => new URL("../" + path, import.meta.url);
  const catalog = JSON.parse(readFileSync(file("src/data/narracao.json"), "utf8"));
  const dir = file(`public${catalog.base}/${catalog.voz}/`);
  const usageFile = file("scripts/narracao-uso.json");
  const usage = existsSync(usageFile) ? JSON.parse(readFileSync(usageFile, "utf8")) : {};
  const month = new Date().toISOString().slice(0, 7);
  const all = partesDaMateria(args[0], opt("--aula")).slice(0, Number(opt("--partes") ?? Infinity));
  const todo = [...new Map(all.filter((p) => !existsSync(new URL(p.key + ".mp3", dir))).map((p) => [p.key, p])).values()];
  const cost = todo.reduce((sum, p) => sum + p.text.length, 0);
  console.log(`${all.length} partes, ${todo.length} a gravar, ${cost} caracteres. Usado em ${month}: ${usage[month] ?? 0} de ${TETO}.`);
  if (!args.includes("--gravar")) return;
  if ((usage[month] ?? 0) + cost > TETO) throw new Error("Passaria do teto mensal. Nada foi gravado.");
  mkdirSync(dir, { recursive: true });
  // Um pedido por vez: cada um é contado antes de sair, mesmo que falhe.
  for (const [i, part] of todo.entries()) {
    const audio = [];
    for (const text of pedidos(part.text)) {
      usage[month] = (usage[month] ?? 0) + text.length;
      writeFileSync(usageFile, JSON.stringify(usage, null, 2) + "\n");
      audio.push(await falar(text, catalog.voz));
    }
    const target = new URL(part.key + ".mp3", dir);
    writeFileSync(new URL(part.key + ".tmp", dir), Buffer.concat(audio));
    renameSync(new URL(part.key + ".tmp", dir), target);
    console.log(`${i + 1}/${todo.length} ${part.aula}: ${part.parte}`);
  }
  catalog.faixas = [...new Set([...catalog.faixas, ...all.map((p) => p.key)])].sort();
  writeFileSync(file("src/data/narracao.json"), JSON.stringify(catalog, null, 2) + "\n");
}

if (import.meta.main ?? process.argv[1]?.endsWith("gerar-narracao.mjs")) await main();
