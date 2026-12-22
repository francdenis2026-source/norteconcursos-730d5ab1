/** Linguagem comum entre a TV (página /tv) e o celular ou computador que a controla. */
const ALPHABET = "23456789ABCDFGHJKMNPQRSTUVWXYZ"; // sem 0, O, 1, I e L, que se confundem na tela, nem E, que com números viraria potência no endereço
export const TV_CODE_SIZE = 6;
const CODE = new RegExp(`^[${ALPHABET}]{${TV_CODE_SIZE}}$`);

export type TvItem =
  | { k: "h" | "p" | "li"; t: string }
  | { k: "opt"; n: string; t: string; s?: "right" | "wrong" | "selected" }
  | { k: "tr"; c: string[]; h?: boolean }
  | { k: "img"; u: string; t: string };
export interface TvPage { kind: "question" | "text"; title: string; kicker: string; dark: boolean; items: TvItem[] }
export type TvStatus = "loading" | "playing" | "paused" | "ended" | "error";
export interface TvVideoState { id: string; status: TvStatus; pos: number; dur: number; rate: number; muted: boolean; volume: number }
export interface TvState { t: "state"; to: string; view: "idle" | "video" | "page"; size: number; video: TvVideoState | null }

export function newTvCode(): string {
  let out = "";
  while (out.length < TV_CODE_SIZE) {
    for (const byte of crypto.getRandomValues(new Uint8Array(16))) {
      // 240 = 30 × 8: descarta a sobra para todas as letras terem a mesma chance.
      if (byte < 240 && out.length < TV_CODE_SIZE) out += ALPHABET[byte % ALPHABET.length];
    }
  }
  return out;
}
/** Aceita minúsculas, espaço e traço; devolve vazio se não for um código possível. */
export function cleanTvCode(raw: string | null | undefined): string {
  const code = typed(raw);
  return CODE.test(code) ? code : "";
}
export const typed = (raw: string | null | undefined) => (raw ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, TV_CODE_SIZE);
export const tvTopic = (code: string) => `norte-tv-${code}`;

/** O canal limita o tamanho de cada mensagem: um texto longo segue em partes. */
export function splitItems(items: TvItem[], limit = 40_000): TvItem[][] {
  const parts: TvItem[][] = [[]];
  let size = 0;
  for (const item of items) {
    const cost = JSON.stringify(item).length;
    if (size + cost > limit && parts.at(-1)!.length) { parts.push([]); size = 0; }
    parts.at(-1)!.push(item);
    size += cost;
  }
  return parts;
}
