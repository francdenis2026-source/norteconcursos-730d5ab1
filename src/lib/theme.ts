export type Theme = "light" | "dark";

// A escolha manual vale enquanto a página está aberta; cada nova abertura começa no escuro.
const STORAGE_KEY = "theme-v3";
const CHANGE_EVENT = "norte:theme-change";
const THEME_COLORS = { dark: "#0e171d", light: "#f3f5f8" } as const;

// Reset before first paint, even when a previous visit saved the light theme.
export const THEME_INIT_SCRIPT = `(function(){
  var dark=true;
  try { localStorage.setItem('${STORAGE_KEY}','dark'); } catch(e) {}
  var root=document.documentElement;
  root.classList.toggle('dark',dark);
  root.style.colorScheme=dark?'dark':'light';
  var meta=document.querySelector('meta[name="theme-color"]')||document.createElement('meta');
  meta.name='theme-color';
  meta.content=dark?'${THEME_COLORS.dark}':'${THEME_COLORS.light}';
  if(!meta.parentNode)document.head.appendChild(meta);
})();`;

export function getActiveTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

let pending: Theme | null = null;
let generation = 0;
let releaseFrame = 0;
let releaseTimer = 0;

function commitTheme(theme: Theme, persist: boolean) {
  pending = null;
  const root = document.documentElement;
  // Troca em um único quadro, em qualquer página: transições ficam desligadas enquanto a paleta
  // muda e só voltam depois que a tela já pintou (religar custa um recálculo de estilo).
  root.classList.add("nc-theme-atomic");
  cancelAnimationFrame(releaseFrame);
  window.clearTimeout(releaseTimer);
  releaseTimer = window.setTimeout(() => {
    releaseFrame = requestAnimationFrame(() => root.classList.remove("nc-theme-atomic"));
  }, 450);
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
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Navegadores sem View Transitions: a cor antiga cobre a tela e se dissolve, revelando a nova paleta. */
function fadeFallback(from: Theme, commit: () => void) {
  const veil = document.createElement("div");
  veil.className = "nc-theme-veil";
  veil.style.background = THEME_COLORS[from];
  document.body.appendChild(veil);
  commit();
  requestAnimationFrame(() => {
    veil.classList.add("is-out");
    window.setTimeout(() => veil.remove(), 340);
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
  const root = document.documentElement;
  root.classList.add("nc-theme-reveal");
  try {
    // Dissolve suave entre duas imagens da tela: igual em qualquer aparelho, sem animar cada cartão.
    const transition = document.startViewTransition(update);
    void transition.ready.catch(() => {
      if (pending === theme && request === generation) update();
    });
    void transition.finished.finally(() => root.classList.remove("nc-theme-reveal"));
  } catch {
    root.classList.remove("nc-theme-reveal");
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
