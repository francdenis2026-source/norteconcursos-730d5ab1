import type { TvItem, TvPage } from "./tvProtocol";

/** Onde fica o texto de estudo em cada área, da mais específica para a mais geral. */
const READERS = [".lw-read", ".portuguese-reader__body", ".study-prose", ".legal-reading-prose", ".ir-reader", ".pcac-law-reader", ".vcx-viewer"];
const SKIP = "button, nav, aside, form, input, select, textarea, svg, script, style, iframe, video, audio, dialog:not(.vcx-viewer), [role='toolbar'], [role='tablist'], [aria-hidden='true']:not([data-aria-hidden]), .sr-only, .no-print";
/** Tela comum (painel, calculadora, listas): cartões e rótulos também contam. Menus ficam de fora. */
const SKIP_FULL = "nav, [role='tablist'], [role='toolbar'], .lx-acts, .lx-back, .lx-tabs, button[aria-expanded]:not([aria-controls]), svg, script, style, iframe, video, audio, canvas, input, select, textarea, .tvr, [aria-hidden='true']:not([data-aria-hidden]), .sr-only, .no-print";
const LIMIT = 900;
const LIMIT_FULL = 260;
const shown = (el: Element) => el.getClientRects().length > 0;
const clean = (text: string) => text.replace(/[ \t\u00a0]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{2,}/g, "\n").trim().slice(0, 6000);

export interface ScreenText extends TvPage { nodes: Element[] }

/** Partes curtas que ficam na mesma linha da tela (rótulo e valor, colunas): viram uma linha na TV. */
function sameLine(kids: Element[], text: (el: Element) => string): string[] | null {
  if (kids.length < 2 || kids.length > 6) return null;
  const boxes = kids.map((kid) => kid.getBoundingClientRect());
  const top = Math.max(...boxes.map((b) => b.top)), bottom = Math.min(...boxes.map((b) => b.bottom));
  if (bottom - top < 6) return null;
  const cells = kids.map(text);
  return cells.every((cell) => cell.length <= 90) ? cells.filter(Boolean) : null;
}

function collect(root: Element, items: TvItem[], nodes: Element[], full = false, menus = false) {
  const skip = menus ? SKIP_FULL.slice(SKIP_FULL.indexOf("svg,")) : full ? SKIP_FULL : SKIP;
  const max = full ? LIMIT_FULL : LIMIT;
  const push = (item: TvItem, el: Element) => { if (items.length < max) { items.push(item); nodes.push(el); } };
  const isInline = (el: Element) => /^(inline|contents|none)/.test(getComputedStyle(el).display);
  const text = (el: Element) => clean((el as HTMLElement).innerText ?? el.textContent ?? "");
  const walk = (el: Element) => {
    if (items.length >= max || el.matches(skip) || !shown(el)) return;
    const tag = el.tagName;
    if (tag === "IMG") {
      const img = el as HTMLImageElement;
      if (img.clientWidth > 90 && img.clientHeight > 60) push({ k: "img", u: img.currentSrc || img.src, t: img.alt }, el);
      return;
    }
    if (tag === "TR") {
      const cells = Array.from(el.children);
      push({ k: "tr", c: cells.map(text), ...(cells.every((c) => c.tagName === "TH") ? { h: true } : {}) }, el);
      return;
    }
    const kids = Array.from(el.children);
    if (full) {
      const box = tag === "LABEL" ? el.querySelector<HTMLInputElement>("input[type='checkbox'], input[type='radio']") : null;
      if (box) return push({ k: "opt", n: "", t: text(el), ...(box.checked ? { s: "selected" as const } : {}) }, el);
      const loose = Array.from(el.childNodes).some((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim());
      const cells = loose || tag === "P" ? null : sameLine(kids.filter((kid) => !kid.matches(skip) && shown(kid)), text);
      if (cells && cells.length > 1) return push({ k: "tr", c: cells }, el);
      if (tag === "BUTTON" || tag === "SUMMARY" || (tag === "A" && text(el).length < 160)) {
        const t = text(el).replace(/\n/g, " ");
        if (t) push({ k: "p", t }, el);
        return;
      }
    }
    if (/^H[1-6]$/.test(tag) || tag === "P" || kids.every((kid) => isInline(kid) && !kid.querySelector("img"))) {
      const t = text(el);
      if (t) push({ k: /^H[1-6]$/.test(tag) ? "h" : tag === "LI" ? "li" : "p", t }, el);
      return;
    }
    // Texto solto ao lado de blocos também entra, na ordem em que aparece.
    // Pedaços da mesma frase (texto, negrito, termo com balão) seguem juntos.
    let run = "";
    const flush = () => { const t = clean(run); run = ""; if (/[\p{L}\p{N}]/u.test(t)) push({ k: tag === "LI" ? "li" : "p", t }, el); };
    for (const node of Array.from(el.childNodes)) {
      if (node.nodeType === Node.TEXT_NODE) run += node.textContent ?? "";
      else if (node instanceof Element) {
        if (/^(B|STRONG|EM|I|SPAN|A|MARK|SMALL)$/.test(node.tagName) && run.trim() && !node.matches(skip) && !node.querySelector("p, ul, ol, div")) run += ` ${text(node)} `;
        else { flush(); walk(node); }
      }
    }
    flush();
  };
  walk(root);
}

function question(): Pick<ScreenText, "items" | "nodes"> | null {
  const stem = document.querySelector(".qf-stem");
  if (!stem || !shown(stem)) return null;
  const items: TvItem[] = [];
  const nodes: Element[] = [];
  const base = stem.querySelector(".qf-base__text");
  if (base) { items.push({ k: "p", t: clean(base.textContent ?? "") }); nodes.push(base); }
  const ask = stem.querySelector(".qf-stem__text");
  if (ask) { items.push({ k: "p", t: clean(ask.textContent ?? "") }); nodes.push(ask); }
  stem.querySelectorAll("img").forEach((img) => { items.push({ k: "img", u: img.currentSrc || img.src, t: img.alt }); nodes.push(img); });
  document.querySelectorAll<HTMLElement>(".qf-answers .qf-opt, .qf-answers .qf-choice").forEach((el) => {
    const s = el.dataset["state"] as "right" | "wrong" | "selected" | undefined;
    const label = el.querySelector(".qf-opt__letter")?.textContent?.trim() ?? "";
    const t = clean(el.querySelector(".qf-opt__text")?.textContent ?? el.textContent ?? "");
    items.push({ k: "opt", n: label, t, ...(s ? { s } : {}) });
    nodes.push(el);
  });
  return { items, nodes };
}

const sizeOf = (items: TvItem[]) => items.reduce((sum, item) => sum + ("t" in item ? item.t.length : item.c.join("").length), 0);
const heading = () => Array.from(document.querySelectorAll(".lw-head h2, #dashboard-content h1, .lx-bar h1")).find(shown)?.textContent?.trim();

/** Lê o que está aberto na tela: questão, janela, texto de estudo ou, no resto da plataforma, a tela inteira. */
export function readScreen(): ScreenText | null {
  const dark = document.documentElement.classList.contains("dark");
  const q = question();
  if (q) return {
    ...q, dark, kind: "question",
    title: document.querySelector(".qf-chip[data-k='subject']")?.textContent?.trim() || "Questão",
    kicker: document.querySelector(".qf-meta__origin")?.textContent?.trim() ?? "",
  };
  const page = document.title.split("|")[0]!.trim();
  const whole = (root: Element, title: string): ScreenText | null => {
    const items: TvItem[] = [];
    const nodes: Element[] = [];
    collect(root, items, nodes, true);
    // Tela feita só de lista de áreas: a lista é o conteúdo.
    if (sizeOf(items) < 120) { items.length = 0; nodes.length = 0; collect(root, items, nodes, true, true); }
    return sizeOf(items) < 20 ? null : { items, nodes, dark, kind: "text", title, kicker: "" };
  };
  const dialog = Array.from(document.querySelectorAll("[role='dialog']:not(.tvr, .glossary-tip, .vcx-viewer)")).filter(shown).at(-1);
  const open = dialog && whole(dialog, dialog.getAttribute("aria-label") || dialog.querySelector("h2, h3")?.textContent?.trim() || page);
  if (open) return open;
  for (const selector of READERS) {
    const found = Array.from(document.querySelectorAll(selector)).filter(shown);
    const roots = found.filter((el) => !found.some((other) => other !== el && other.contains(el)));
    const items: TvItem[] = [];
    const nodes: Element[] = [];
    roots.forEach((root) => collect(root, items, nodes));
    if (sizeOf(items) < 60) continue;
    const head = heading();
    return { items, nodes, dark, kind: "text", title: head || page, kicker: head && head !== page && page !== "Norte Concursos" ? page : "" };
  }
  const main = document.querySelector("#dashboard-content");
  return main && shown(main) ? whole(main, heading() || page) : null;
}

/** Primeiro trecho visível: é ele que a TV coloca no topo. */
export function topIndex(nodes: Element[]): number {
  const from = (document.querySelector(".app-topbar")?.getBoundingClientRect().bottom ?? 0) + 24;
  const i = nodes.findIndex((el) => {
    const r = el.getBoundingClientRect();
    // O texto pode rolar dentro da própria janela, abaixo da barra do aplicativo.
    const box = el.closest(".lw-read, .lx-main, .vcx-viewer")?.getBoundingClientRect().top ?? 0;
    return r.height > 0 && r.bottom > Math.max(from, box + 24);
  });
  return Math.max(0, i);
}
