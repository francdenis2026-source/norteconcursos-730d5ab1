/**
 * Controle remoto no aplicativo da TV Samsung (Tizen). Aplicativo não tem o cursor do navegador:
 * as setas chegam como teclas e, sem isto, nada na tela pode ser escolhido.
 */
const BACK = 10009;
const PICK = "a[href], button, input, select, textarea, summary, [role='button'], [role='tab'], [role='option'], [tabindex]:not([tabindex='-1'])";
type Way = "ArrowUp" | "ArrowDown" | "ArrowLeft" | "ArrowRight";

export const isTvApp = (agent: string) => /Tizen/i.test(agent) && /TV/.test(agent) && !/SamsungBrowser/i.test(agent);

type Box = { left: number; right: number; top: number; bottom: number };
/** Distância até um alvo na direção da seta; infinito quando ele não está daquele lado. */
export function distance(from: Box, to: Box, way: Way) {
  const vertical = way === "ArrowUp" || way === "ArrowDown";
  const ahead = way === "ArrowDown" ? to.top - from.bottom : way === "ArrowUp" ? from.top - to.bottom : way === "ArrowRight" ? to.left - from.right : from.left - to.right;
  if (ahead < -6) return Infinity;
  const [a1, a2, b1, b2] = vertical ? [from.left, from.right, to.left, to.right] : [from.top, from.bottom, to.top, to.bottom];
  const aside = Math.max(0, b1 - a2, a1 - b2);
  // Para os lados, só vale o que está na mesma altura; senão a seta saltaria do meio da tela para o topo.
  if (!vertical && aside > 160) return Infinity;
  const middle = Math.abs((a1 + a2) / 2 - (b1 + b2) / 2);
  return Math.max(0, ahead) + aside * (vertical ? 4 : 6) + middle * 0.15;
}

const shown = (el: HTMLElement) => {
  const box = el.getBoundingClientRect();
  return box.width > 3 && box.height > 3 && !el.matches(":disabled, [aria-disabled='true']") && !el.closest("[inert], [hidden]") && getComputedStyle(el).visibility === "visible";
};
const openDialog = () => [...document.querySelectorAll<HTMLElement>("[role='dialog'], [role='alertdialog'], [role='menu'], [role='listbox'], dialog[open]")].filter(shown).pop();

function scrollerOf(el: Element | null) {
  for (let at = el; at && at !== document.body; at = at.parentElement) {
    if (/auto|scroll/.test(getComputedStyle(at).overflowY) && at.scrollHeight > at.clientHeight + 8) return at;
  }
  return document.scrollingElement;
}

function move(way: Way) {
  const root = openDialog() ?? document.body;
  const all = [...root.querySelectorAll<HTMLElement>(PICK)].filter(shown);
  const now = document.activeElement instanceof HTMLElement && all.includes(document.activeElement) ? document.activeElement : null;
  if (!now) {
    const first = all.find((el) => el.closest("main, #dashboard-content, [role='dialog']") && el.getBoundingClientRect().top >= 0) ?? all[0];
    first?.focus();
    return;
  }
  const from = now.getBoundingClientRect();
  let best: HTMLElement | null = null;
  let least = Infinity;
  for (const el of all) {
    if (el === now || el.contains(now) || now.contains(el)) continue;
    const far = distance(from, el.getBoundingClientRect(), way);
    if (far < least) { least = far; best = el; }
  }
  const down = way === "ArrowDown" ? 1 : way === "ArrowUp" ? -1 : 0;
  const box = best?.getBoundingClientRect();
  // Texto longo sem botões por perto: rola a leitura em vez de pular para longe.
  if (down && (!box || box.top > innerHeight * 1.3 || box.bottom < -innerHeight * 0.3)) {
    const scroller = scrollerOf(now);
    const before = scroller?.scrollTop ?? 0;
    scroller?.scrollBy({ top: down * innerHeight * 0.45 });
    if (scroller && scroller.scrollTop !== before) return;
  }
  if (!best) return;
  best.focus({ preventScroll: true });
  best.scrollIntoView({ block: "nearest", inline: "nearest" });
}

export function installTvKeys() {
  if (!isTvApp(navigator.userAgent)) return;
  const style = document.createElement("style");
  style.textContent = "html body :focus{outline:4px solid #dcb566!important;outline-offset:3px!important}html body *{scroll-margin:90px}";
  document.head.append(style);
  const onKey = (event: KeyboardEvent) => {
    if (event.keyCode === BACK) {
      event.preventDefault();
      const dialog = openDialog();
      if (dialog) (dialog.contains(document.activeElement) ? document.activeElement! : dialog).dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", bubbles: true, cancelable: true }));
      else history.back();
      return;
    }
    if (event.defaultPrevented) return;
    const at = event.target instanceof HTMLElement ? event.target : null;
    if (event.key === "Enter" && at instanceof HTMLInputElement && /checkbox|radio/.test(at.type)) { event.preventDefault(); at.click(); return; }
    if (!/^Arrow(Up|Down|Left|Right)$/.test(event.key)) return;
    const typing = at?.matches("textarea, input:not([type='checkbox']):not([type='radio']):not([type='button'])");
    if (typing && /Left|Right/.test(event.key)) return;
    event.preventDefault();
    move(event.key as Way);
  };
  window.addEventListener("keydown", onKey);
  return () => { window.removeEventListener("keydown", onKey); style.remove(); };
}
