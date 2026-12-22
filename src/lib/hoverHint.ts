/**
 * Dica única da plataforma, no lugar da etiqueta do navegador.
 * Os componentes continuam usando `title` (ou <title> em SVG): enquanto o mouse está sobre o elemento,
 * o texto sai do atributo, então o navegador não tem o que mostrar, e volta quando o mouse sai.
 * Não aparece no toque nem quando só repetiria um texto que já está inteiro na tela.
 */
type Held = { el: Element; text: string; label: boolean; svg: Element | null };

const SHOW_DELAY = 450;
const NEXT_DELAY = 90;
const GAP = 8;
const clean = (text: string | null | undefined) => (text ?? "").replace(/\s+/g, " ").trim();

/** Verdadeiro quando a dica acrescenta algo ao que a pessoa já lê no elemento. */
export function hintAddsInfo(hint: string, visible: string, truncated: boolean): boolean {
  const text = clean(hint).toLocaleLowerCase("pt-BR");
  if (!text) return false;
  return truncated || !clean(visible).toLocaleLowerCase("pt-BR").includes(text);
}

/** Posição da dica: abaixo do elemento, acima se não couber, sempre dentro da janela. */
export function hintPosition(
  anchor: { left: number; right: number; top: number; bottom: number },
  size: { width: number; height: number },
  view: { width: number; height: number },
) {
  const left = Math.max(GAP, Math.min(view.width - size.width - GAP, (anchor.left + anchor.right - size.width) / 2));
  const below = anchor.bottom + GAP;
  const top = below + size.height + GAP <= view.height ? below : Math.max(GAP, anchor.top - size.height - GAP);
  return { left: Math.round(left), top: Math.round(top) };
}

function isTruncated(root: Element): boolean {
  return [root, ...Array.from(root.querySelectorAll("*")).slice(0, 40)].some((el) => {
    if (!(el instanceof HTMLElement) || !el.clientWidth) return false;
    if (el.scrollWidth <= el.clientWidth + 1 && el.scrollHeight <= el.clientHeight + 1) return false;
    return /hidden|clip/.test(getComputedStyle(el).overflow);
  });
}

export function installHoverHint(): () => void {
  let held: Held[] = [];
  let box: HTMLDivElement | null = null;
  let timer = 0;
  let lastShown = 0;
  let point = { x: 0, y: 0 };

  const hide = () => {
    window.clearTimeout(timer);
    if (!box || box.hidden) return;
    lastShown = Date.now();
    try { box.hidePopover?.(); } catch { /* já fechada */ }
    box.hidden = true;
  };

  const release = () => {
    watcher.disconnect();
    for (const { el, text, label, svg } of held) {
      if (svg) { if (!svg.textContent) setSvgTitle(svg, text); continue; }
      if (label) el.removeAttribute("aria-label");
      if (!el.hasAttribute("title")) el.setAttribute("title", text);
    }
    held = [];
  };

  // Mantém o nó de texto do React: só o conteúdo é trocado.
  function setSvgTitle(node: Element, text: string) {
    if (node.firstChild) node.firstChild.nodeValue = text;
    else node.textContent = text;
  }

  /** Recolhe os textos do elemento e dos pais: sem isso o navegador mostraria o do pai. */
  const hold = (start: Element) => {
    for (let el: Element | null = start; el; el = el.parentElement) {
      const title = el.getAttribute("title");
      if (title) {
        const label = !el.hasAttribute("aria-label") && !el.hasAttribute("aria-labelledby") && !clean(el.textContent);
        if (label) el.setAttribute("aria-label", title);
        el.removeAttribute("title");
        held.push({ el, text: title, label, svg: null });
        watcher.observe(el, { attributes: true, attributeFilter: ["title"] });
      } else if (el instanceof SVGElement) {
        const node = Array.from(el.children).find((child) => child.tagName.toLowerCase() === "title");
        if (node?.textContent) {
          held.push({ el, text: node.textContent, label: false, svg: node });
          setSvgTitle(node, "");
        }
      }
    }
  };

  // Um botão que muda de estado sob o mouse (reproduzir/pausar) recebe um title novo do React.
  const watcher = new MutationObserver((records) => {
    for (const { target } of records) {
      const item = held.find((entry) => entry.el === target);
      const title = item?.el.getAttribute("title");
      if (!item || !title) continue;
      item.text = title;
      if (item.label) item.el.setAttribute("aria-label", title);
      item.el.removeAttribute("title");
      if (box && !box.hidden && item === held[0]) show(item.el, title);
    }
  });

  const show = (el: Element, text: string) => {
    if (!el.isConnected || el.tagName === "IFRAME") return;
    // Quem já tem a dica rica da plataforma (Radix) não ganha uma segunda.
    if (el.closest('[aria-describedby^="radix-"]')) return;
    const visible = el instanceof HTMLElement ? el.innerText : "";
    if (!hintAddsInfo(text, visible, isTruncated(el))) return hide();
    if (!box) {
      box = document.createElement("div");
      box.className = "nc-hint";
      box.setAttribute("aria-hidden", "true");
      box.hidden = true;
      document.body.appendChild(box);
      // Camada superior: aparece também sobre janelas e na tela cheia.
      if ("popover" in box) box.setAttribute("popover", "manual");
    }
    box.textContent = text;
    box.hidden = false;
    try { box.showPopover?.(); } catch { /* já aberta */ }
    const rect = el.getBoundingClientRect();
    // Em áreas grandes (mapas, gráficos, linhas largas) a dica acompanha o ponteiro.
    const large = rect.width > 420 || rect.height > 140;
    const anchor = large ? { left: point.x, right: point.x, top: point.y - 6, bottom: point.y + 12 } : rect;
    const at = hintPosition(anchor, { width: box.offsetWidth, height: box.offsetHeight }, { width: innerWidth, height: innerHeight });
    box.style.left = `${at.left}px`;
    box.style.top = `${at.top}px`;
  };

  const schedule = (el: Element, read: () => string) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => show(el, read()), Date.now() - lastShown < 400 ? NEXT_DELAY : SHOW_DELAY);
  };

  const over = (event: PointerEvent) => {
    if (event.pointerType === "touch" || !(event.target instanceof Element)) return;
    point = { x: event.clientX, y: event.clientY };
    const current = held[0]?.el;
    hide();
    release();
    hold(event.target);
    const item = held[0];
    if (!item) return;
    // Andar entre os filhos do mesmo elemento não reinicia a espera.
    if (item.el === current) lastShown = Math.max(lastShown, Date.now() - 399);
    schedule(item.el, () => item.text);
  };
  const move = (event: PointerEvent) => { point = { x: event.clientX, y: event.clientY }; };
  const out = (event: PointerEvent) => { if (!event.relatedTarget) { hide(); release(); } };
  const focus = (event: FocusEvent) => {
    const el = event.target instanceof Element && event.target.matches(":focus-visible") ? event.target : null;
    const title = el?.getAttribute("title");
    if (el && title) schedule(el, () => el.getAttribute("title") ?? title);
  };
  const key = (event: KeyboardEvent) => { if (event.key !== "Tab" && event.key !== "Shift") hide(); };

  const options = { capture: true, passive: true } as const;
  document.addEventListener("pointerover", over, options);
  document.addEventListener("pointermove", move, options);
  document.addEventListener("pointerout", out, options);
  document.addEventListener("pointerdown", hide, options);
  document.addEventListener("scroll", hide, options);
  document.addEventListener("focusin", focus, options);
  document.addEventListener("focusout", hide, options);
  document.addEventListener("keydown", key, options);
  return () => {
    hide();
    release();
    box?.remove();
    document.removeEventListener("pointerover", over, options);
    document.removeEventListener("pointermove", move, options);
    document.removeEventListener("pointerout", out, options);
    document.removeEventListener("pointerdown", hide, options);
    document.removeEventListener("scroll", hide, options);
    document.removeEventListener("focusin", focus, options);
    document.removeEventListener("focusout", hide, options);
    document.removeEventListener("keydown", key, options);
  };
}
