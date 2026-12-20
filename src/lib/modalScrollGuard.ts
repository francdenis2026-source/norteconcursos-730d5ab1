// Enquanto houver uma janela (modal) aberta em qualquer tela, a página de fundo não rola:
// roda do mouse, toque e teclas de rolagem só agem dentro da janela aberta.
const MODAL_SELECTOR = [
  ".qcl-mini__overlay",
  ".qcl-help__overlay",
  "dialog[open]",
  '[role="dialog"][aria-modal="true"]',
  '[role="alertdialog"][aria-modal="true"]',
  '[role="dialog"][data-state="open"]',
  "[data-scroll-lock]",
].join(",");

function openModal(): HTMLElement | null {
  const all = Array.from(document.querySelectorAll<HTMLElement>(MODAL_SELECTOR)).filter(
    (el) => el.getClientRects().length > 0,
  );
  return all.at(-1) ?? null;
}

function canScroll(el: HTMLElement, dy: number): boolean {
  const style = getComputedStyle(el);
  if (!/(auto|scroll|overlay)/.test(style.overflowY)) return false;
  if (el.scrollHeight <= el.clientHeight + 1) return false;
  return dy < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1;
}

function allowed(target: EventTarget | null, modal: HTMLElement, dy: number): boolean {
  if (!(target instanceof Node) || !modal.contains(target)) return false;
  for (
    let el = target instanceof HTMLElement ? target : target.parentElement;
    el;
    el = el.parentElement
  ) {
    if (canScroll(el, dy)) return true;
    if (el === modal) break;
  }
  return false;
}

let lastTouchY = 0;
let installed = false;

export function installModalScrollGuard() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  const opts = { capture: true, passive: false } as const;
  document.addEventListener(
    "wheel",
    (e) => {
      const modal = openModal();
      if (!modal) return;
      // O visualizador tem gesto próprio de zoom: deixa o painel tratar a roda
      // sem desativar o bloqueio de rolagem nos demais modais.
      const zoomSurface = e.target instanceof Element
        ? e.target.closest('[data-wheel-zoom="true"]')
        : null;
      if (zoomSurface && modal.contains(zoomSurface)) return;
      if (!allowed(e.target, modal, e.deltaY)) e.preventDefault();
    },
    opts,
  );
  document.addEventListener(
    "touchstart",
    (e) => {
      lastTouchY = e.touches[0]?.clientY ?? 0;
    },
    { capture: true, passive: true },
  );
  document.addEventListener(
    "touchmove",
    (e) => {
      const modal = openModal();
      if (!modal) return;
      const y = e.touches[0]?.clientY ?? 0;
      const dy = lastTouchY - y;
      lastTouchY = y;
      if (!allowed(e.target, modal, dy)) e.preventDefault();
    },
    opts,
  );
  document.addEventListener(
    "keydown",
    (e) => {
      if (!["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key))
        return;
      const modal = openModal();
      if (!modal) return;
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (t.isContentEditable ||
          /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(t.tagName) ||
          t.getAttribute("role") === "button")
      )
        return;
      const dy = ["ArrowUp", "PageUp", "Home"].includes(e.key) ? -1 : 1;
      if (!allowed(t, modal, dy)) e.preventDefault();
    },
    true,
  );
}
