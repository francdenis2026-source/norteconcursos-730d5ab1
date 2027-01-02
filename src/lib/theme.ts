import { flushSync } from "react-dom";

export type Theme = "light" | "dark";

// A escolha manual vale enquanto a página está aberta; cada nova abertura começa no escuro.
const STORAGE_KEY = "theme-v3";
const CHANGE_EVENT = "norte:theme-change";
const THEME_COLORS = { dark: "#0e171d", light: "#f3f5f8" } as const;

// Reset before first paint, even when a previous visit saved the light theme.
// Roda de novo ao voltar de bfcache (celular trocando de app/aba e retornando):
// esse retorno não reexecuta o <head>, então sem isso a página ficava presa no
// tema que estava ativo ao sair, inclusive um claro escolhido manualmente antes.
export const THEME_INIT_SCRIPT = `(function(){
  function forceDark(){
    var dark=true;
    try { localStorage.setItem('${STORAGE_KEY}','dark'); } catch(e) {}
    var root=document.documentElement;
    root.classList.toggle('dark',dark);
    root.style.colorScheme=dark?'dark':'light';
    var meta=document.querySelector('meta[name="theme-color"]')||document.createElement('meta');
    meta.name='theme-color';
    meta.content=dark?'${THEME_COLORS.dark}':'${THEME_COLORS.light}';
    if(!meta.parentNode)document.head.appendChild(meta);
  }
  forceDark();
  if(typeof window!=='undefined') window.addEventListener('pageshow',function(e){ if(e.persisted) forceDark(); });
})();`;

export function getActiveTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

let pending: Theme | null = null;
let generation = 0;

const colorTransitions = () =>
  document.getAnimations().filter((animation): animation is CSSTransition => animation instanceof CSSTransition);

/**
 * A nova paleta entra inteira no mesmo quadro: as transições de cor que a troca disparou (botões, links, abas)
 * vão direto ao fim. Marcar o <html> com uma classe para desligá-las recalcularia a página toda mais duas vezes.
 */
function settleColors(before: Set<Animation>) {
  // Cada volta alcança os filhos que herdam a cor de quem acabou de terminar.
  for (let round = 0; round < 6; round++) {
    const started = colorTransitions().filter((t) => !before.has(t) && t.playState !== "finished");
    if (!started.length) return;
    for (const transition of started) transition.finish();
  }
}

function commitTheme(theme: Theme, persist: boolean) {
  pending = null;
  const root = document.documentElement;
  const before = new Set<Animation>(colorTransitions());
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme]);
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* session only */
    }
  }
  // Ícones e imagens que dependem do tema mudam junto com as cores, não um quadro depois.
  flushSync(() => window.dispatchEvent(new Event(CHANGE_EVENT)));
  settleColors(before);
}

/** Navegadores sem View Transitions: um véu leve na cor antiga se dissolve. O conteúdo nunca some da tela. */
function fadeFallback(from: Theme, commit: () => void) {
  const veil = document.createElement("div");
  veil.className = "nc-theme-veil";
  veil.style.background = THEME_COLORS[from];
  document.body.appendChild(veil);
  commit();
  requestAnimationFrame(() => {
    veil.classList.add("is-out");
    window.setTimeout(() => veil.remove(), 240);
  });
}

/** O WebKit do iPhone/iPad achata objetos em 3D (o cubo da home) ao fotografar a tela para a View Transition. */
function snapshotFlattens3d(): boolean {
  return CSS.supports("-webkit-touch-callout", "none") && document.querySelector(".ncube") !== null;
}

export function applyTheme(theme: Theme) {
  const request = ++generation;
  const update = () => {
    if (request === generation) commitTheme(theme, true);
  };
  if (theme === getActiveTheme() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    update();
    return;
  }
  if (typeof document.startViewTransition !== "function" || snapshotFlattens3d()) {
    fadeFallback(getActiveTheme(), update);
    return;
  }
  pending = theme;
  try {
    // Dissolução suave entre duas imagens da tela: igual em qualquer aparelho, sem animar cada cartão.
    const transition = document.startViewTransition(update);
    void transition.ready.catch(() => {
      if (pending === theme && request === generation) update();
    });
  } catch {
    update();
  }
}

export function toggleTheme(): Theme {
  const next = (pending ?? getActiveTheme()) === "dark" ? "light" : "dark";
  applyTheme(next);
  return next;
}

export function subscribeThemeChange(listener: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY || (event.newValue !== "light" && event.newValue !== "dark"))
      return;
    if (event.newValue === getActiveTheme() && !pending) return;
    generation++;
    commitTheme(event.newValue, false);
  };
  window.addEventListener(CHANGE_EVENT, listener);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, listener);
    window.removeEventListener("storage", onStorage);
  };
}
