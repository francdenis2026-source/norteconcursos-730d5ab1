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

const LETTERS: Record<string, string> = {
  A: "á", B: "bê", C: "cê", D: "dê", E: "é", F: "éfe", G: "gê", H: "agá", I: "i", J: "jóta", K: "cá", L: "éle", M: "eme",
  N: "ene", O: "ó", P: "pê", Q: "quê", R: "érre", S: "ésse", T: "tê", U: "u", V: "vê", W: "dáblio", X: "xis", Y: "ípsilon", Z: "zê",
};
const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
/** Siglas que o Kokoro leria como palavra ou número romano (IP "ip", DRE "dri", CMV 905): vão letra por letra. */
const SPELLED = /(?<![\p{L}-])(?:IC|IML|ADCT|DAC|IP|ICP|DOCX|MI|DNA|TCO|ADPF|ADI|OS|EP|CV|CMV|DRE|DVA|DLPA|ICMS|UDP|AES|IA|RSA|IPS|IDS|PDCA|LDO|PPA|FPE|ZPE|AC|AM|RO|EUA|UTC|IMSI|TJAC|PMAC|IPVA|INSS)(?![\p{L}-])/gu;

const ROMAN: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100 };
const romanValue = (text: string) => [...text].reduce((sum, letter, i) => sum + (ROMAN[letter]! < (ROMAN[text[i + 1] ?? ""] ?? 0) ? -1 : 1) * ROMAN[letter]!, 0);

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
      .replace(/\bn(?:[º°]|o(?!\s*\d+[ºª°]))\.?\s*(?=\d)/gi, "número ").replace(/\bp\. ?ex\./gi, "por exemplo").replace(/\bex\.:/gi, "por exemplo:")
      .replace(/\bLC (?=\d)/g, "Lei Complementar ").replace(/\bEC (?=\d)/g, "Emenda Constitucional ")
      .replace(/\bCF(?:\/88)?\b/g, "Constituição Federal").replace(/\bPCAC\b/g, "PC-AC").replace(/\bPAD\b/g, "pádi").replace(/\bCPAD\b/g, "cê pádi")
      .replace(SPELLED, (word) => [...word].map((letter) => LETTERS[letter]).join(" "))
      // Macete em sílabas (SO-CI-DI-VA-PLU): sem isto cada pedaço é lido como número romano.
      .replace(/(?<![\p{L}-])\p{Lu}{1,3}(?:-\p{Lu}{1,3}){2,}(?![\p{L}-])/gu, (word) => word.toLowerCase().replaceAll("-", " "))
      // Inciso depois do artigo: "artigo 4º, X" vira "artigo 4º, inciso 10".
      .replace(/((?:artigo|parágrafo) \d+[º°]?(?:-[A-Z])?), ([IVXLC]+)\b/g, (_, before: string, roman: string) => `${before}, inciso ${romanValue(roman)}`)
      .replace(/(?<![\p{L}\d-])(?=[IVXL]{2})(?:XL|L?X{0,3})(?:IX|IV|V?I{0,3})(?![\p{L}\d-])/gu, (roman) => String(romanValue(roman)))
      // "Classe I" e "Classe V": uma letra só, que seria lida como letra.
      .replace(/^.*\bclasses?\b.*$/i, (text) => text.replace(/(?<![\p{L}\d-])[IV](?![\p{L}\d-])/gu, (roman) => String(romanValue(roman))))
      // Acento só para a voz: sem ele o Kokoro diz "versús" e "zélo".
      .replace(/\bversus\b/gi, "vérsus").replace(/\bzelo\b/gi, "zêlo").replace(/\bmenosprezo\b/gi, "menosprêzo").replace(/\bscanner(s?)\b/gi, "escâner$1").replace(/\bhash\b/gi, "résh")
      .replace(/\s*\|\s*/g, "; ")
      .replace(/\b(0?[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/((?:19|20)\d\d)\b/g, (_, day: string, month: string, year: string) => `${Number(day)} de ${MONTHS[Number(month) - 1]} de ${year}`)
      .replace(/(\b(?:em|até|dia|desde) )(0?[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\b(?!\/)/gi, (_, before: string, day: string, month: string) => `${before}${Number(day)} de ${MONTHS[Number(month) - 1]}`)
      .replace(/(\d\.\d{3})\/(\d\d)\b(?!\d)/g, (_, law: string, year: string) => `${law} de ${Number(year) > 30 ? 19 : 20}${year}`)
      .replace(/R\$\s*(\d[\d.]*(?:,\d+)?)(\s+(?:mil|milhão|milhões|bilhão|bilhões)\b)?/g, (_, value: string, scale = "") => `${value}${scale}${/lh/.test(scale) ? " de" : ""} reais`)
      // Número de lei: "39/1993" seria lido como trinta e nove mil novecentos...
      .replace(/(\d)\/((?:19|20)\d\d)\b/g, "$1 de $2")
      .replace(/(?<![\d/.,])(\d)\/(\d{1,2})(?![\d/])/g, (all, top: string, low: string) => FRACTIONS[`${top}/${low}`] ?? all.replace("/", " sobre "))
      .replace(/(\p{L})\s*\/\s*(?=\p{L})/gu, "$1 ou ")
      .replace(/\s*=\s*/g, " igual a ").replace(/(?<=[\p{L}\d)%])\s*\+\s*(?=[\p{L}\d(])/gu, " mais ")
      .replace(/\s*[→⇒➡]\uFE0F?\s*/gu, ", ").replace(/[\p{Extended_Pictographic}\uFE0F\u20E3]/gu, " ").replace(/\s*[·•]\s*/g, "; ").replace(/\s+×\s+(?=\p{L})/gu, " vérsus ")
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

/** Cada voz lista as partes que gravou; a primeira é a padrão e a única usada nas matérias novas. */
export type NarrationCatalog = { base: string; vozes: { id: string; nome: string; faixas: string[] }[] };
const VOICE_KEY = "norte:narracao-voz";

export function savedVoice(): string {
  try {
    return localStorage.getItem(VOICE_KEY) ?? "";
  } catch {
    return "";
  }
}
export function saveVoice(id: string) {
  try { localStorage.setItem(VOICE_KEY, id); } catch { /* preferência opcional */ }
}

export type NarrationVoice = { id: string; nome: string; tracks: string[] };
/** Vozes que gravaram todas as partes, com os áudios em ordem. Vazio se faltar algum: aí vale a voz do aparelho. */
export function narrationVoices(parts: string[] | undefined, from: NarrationCatalog = catalog): NarrationVoice[] {
  if (!parts?.length) return [];
  const keys = parts.map((html) => narrationKey(narrationText(html)));
  return from.vozes.flatMap(({ id, nome, faixas }) => {
    const ready = new Set(faixas);
    return keys.every((key) => ready.has(key)) ? [{ id, nome, tracks: keys.map((key) => `${from.base}/${id}/${key}.mp3`) }] : [];
  });
}
