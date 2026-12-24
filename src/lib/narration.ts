/**
 * Narração gravada das aulas. O texto falado gera uma chave; o áudio da parte é guardado com esse nome.
 * Se a aula mudar, a chave muda e a tela volta sozinha para a voz do aparelho até regravar
 * (scripts/gerar-narracao.mjs).
 */
import catalog from "@/data/narracao.json";
import { decodeEntities } from "@/lib/speechText";

const FRACTIONS: Record<string, string> = {
  "1/2": "metade", "1/3": "um terço", "2/3": "dois terços", "1/4": "um quarto", "3/4": "três quartos", "3/5": "três quintos", "1/5": "um quinto", "1/6": "um sexto",
};

/** Texto da parte como deve ser dito: um parágrafo por linha, com pausa no fim, sem desenhos nem notas do botão (i). */
export function narrationText(html: string): string {
  return decodeEntities(html
    .replace(/<details class="info">[\s\S]*?<\/details>/g, "")
    .replace(/<(svg|style|script)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/t[dh]>\s*(?=<t[dh])/gi, "; ")
    .replace(/<\s*(?:br|\/p|\/li|\/h[1-6]|\/tr|\/blockquote|\/div|\/figcaption|\/summary)\s*\/?>/gi, "\n")
    .replace(/<[^>]*>/g, " "))
    .split("\n")
    .map((line) => line
      .replace(/\barts\.\s*(?=\d)/gi, "artigos ").replace(/\bart\.\s*(?=\d)/gi, "artigo ")
      .replace(/§§\s*/g, "parágrafos ").replace(/§\s*/g, "parágrafo ")
      .replace(/\bn[ºo°]\.?\s*(?=\d)/gi, "número ").replace(/\bp\. ?ex\./gi, "por exemplo")
      .replace(/\bLC (?=\d)/g, "Lei Complementar ").replace(/\bEC (?=\d)/g, "Emenda Constitucional ")
      .replace(/\bCF(?:\/88)?\b/g, "Constituição Federal").replace(/\bPCAC\b/g, "PC-AC").replace(/\bIC\b/g, "I C")
      // Número de lei: "39/1993" seria lido como trinta e nove mil novecentos...
      .replace(/(\d)\/((?:19|20)\d\d)\b/g, "$1 de $2")
      .replace(/(?<![\d/.,])(\d)\/(\d{1,2})(?![\d/])/g, (all, top: string, low: string) => FRACTIONS[`${top}/${low}`] ?? all.replace("/", " sobre "))
      .replace(/(\p{L})\s*\/\s*(?=\p{L})/gu, "$1 ou ")
      .replace(/\s*=\s*/g, " igual a ").replace(/\s+\+\s*(?=[\p{L}\d])/gu, " mais ")
      .replace(/\s*[→⇒➡]\uFE0F?\s*/gu, ", ").replace(/[\p{Extended_Pictographic}\uFE0F]/gu, " ").replace(/\s*[·•]\s*/g, "; ").replace(/\s+×\s+(?=\p{L})/gu, " versus ")
      .replace(/\s+/g, " ").replace(/\s+([,.;:!?)%”])/g, "$1").replace(/([(“])\s+/g, "$1").replace(/^[,;\s]+/, "").trim())
    .filter((line) => /[\p{L}\d]/u.test(line))
    .map((line) => /[.!?…:;]["”»)]?$/.test(line) ? line : `${line}.`)
    .join("\n");
}

/** Chave estável de 53 bits (cyrb53): igual no navegador e no gerador, sem depender de crypto. */
export function narrationKey(text: string): string {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36).padStart(11, "0");
}

/** `faixas` lista as partes gravadas em todas as `vozes`; a primeira voz é a padrão. */
export type NarrationCatalog = { base: string; vozes: { id: string; nome: string }[]; faixas: string[] };
export const NARRATION_VOICES = catalog.vozes;
const VOICE_KEY = "norte:narracao-voz";

export function savedVoice(): string {
  try {
    const saved = localStorage.getItem(VOICE_KEY);
    if (NARRATION_VOICES.some((voice) => voice.id === saved)) return saved!;
  } catch { /* preferência opcional */ }
  return NARRATION_VOICES[0]!.id;
}
export function saveVoice(id: string) {
  try { localStorage.setItem(VOICE_KEY, id); } catch { /* preferência opcional */ }
}

/** Endereços dos áudios, na ordem das partes; null se faltar algum (aí vale a voz do aparelho). */
export function narrationTracks(parts: string[] | undefined, voice: string, from: NarrationCatalog = catalog): string[] | null {
  if (!parts?.length || !from.faixas.length) return null;
  const ready = new Set(from.faixas);
  const keys = parts.map((html) => narrationKey(narrationText(html)));
  return keys.every((key) => ready.has(key)) ? keys.map((key) => `${from.base}/${voice}/${key}.mp3`) : null;
}
