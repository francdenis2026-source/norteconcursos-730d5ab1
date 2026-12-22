import type { TvItem, TvPage } from "./tvProtocol";

/** Onde fica o texto de estudo em cada área, da mais específica para a mais geral. */
const READERS = [".lw-read", ".portuguese-reader__body", ".study-prose", ".legal-reading-prose", ".ir-reader", ".pcac-law-reader", ".vcx-viewer", "#dashboard-content .lx-main", "#dashboard-content article"];
const SKIP = "button, nav, aside, form, input, select, textarea, svg, script, style, iframe, video, audio, dialog:not(.vcx-viewer), [role='toolbar'], [role='tablist'], [aria-hidden='true'], .sr-only, .no-print";
const LIMIT = 900;
const shown = (el: Element) => el.getClientRects().length > 0;
const clean = (text: string) => text.replace(/[ \t\u00a0]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{2,}/g, "\n").trim().slice(0, 6000);

export interface ScreenText extends TvPage { nodes: Element[] }

function collect(root: Element, items: TvItem[], nodes: Element[]) {
  const push = (item: TvItem, el: Element) => { if (items.length < LIMIT) { items.push(item); nodes.push(el); } };
  const isInline = (el: Element) => /^(inline|contents|none)/.test(getComputedStyle(el).display);
  const text = (el: Element) => clean((el as HTMLElement).innerText ?? el.textContent ?? "");
  const walk = (el: Element) => {
    if (el.matches(SKIP) || !shown(el)) return;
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
    if (/^H[1-6]$/.test(tag) || tag === "P" || kids.every((kid) => isInline(kid) && !kid.querySelector("img"))) {
      const t = text(el);
      if (t) push({ k: /^H[1-6]$/.test(tag) ? "h" : tag === "LI" ? "li" : "p", t }, el);
      return;
    }
    // Texto solto ao lado de blocos também entra, na ordem em que aparece.
    for (const node of Array.from(el.childNodes)) {
      if (node.nodeType === Node.TEXT_NODE) {
        const t = clean(node.textContent ?? "");
        if (t) push({ k: "p", t }, el);
      } else if (node instanceof Element) walk(node);
    }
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

/** Lê o conteúdo de estudo que está aberto na tela. Devolve null quando só há botões e listas. */
export function readScreen(): ScreenText | null {
  const dark = document.documentElement.classList.contains("dark");
  const q = question();
  if (q) return {
    ...q, dark, kind: "question",
    title: document.querySelector(".qf-chip[data-k='subject']")?.textContent?.trim() || "Questão",
    kicker: document.querySelector(".qf-meta__origin")?.textContent?.trim() ?? "",
  };
  for (const selector of READERS) {
    const found = Array.from(document.querySelectorAll(selector)).filter(shown);
    const roots = found.filter((el) => !found.some((other) => other !== el && other.contains(el)));
    const items: TvItem[] = [];
    const nodes: Element[] = [];
    roots.forEach((root) => collect(root, items, nodes));
    const size = items.reduce((sum, item) => sum + ("t" in item ? item.t.length : item.c.join("").length), 0);
    if (size < 60) continue;
    const page = document.title.split("|")[0]!.trim();
    const head = Array.from(document.querySelectorAll(".lw-head h2, #dashboard-content h1, .lx-bar h1")).find(shown)?.textContent?.trim();
    return { items, nodes, dark, kind: "text", title: head || page, kicker: head && head !== page && page !== "Norte Concursos" ? page : "" };
  }
  return null;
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
