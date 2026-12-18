export type Theme = "light" | "dark";

// v2: a escolha antiga "claro" salva nos navegadores é descartada; o padrão do site é o modo escuro.
const STORAGE_KEY = "theme-v2";
const CHANGE_EVENT = "norte:theme-change";
const THEME_COLORS = { dark: "#14161a", light: "#f3f5f8" } as const;

// Read before first paint. A browser that blocks storage still gets the dark default.
export const THEME_INIT_SCRIPT = `(function(){
  var dark=true;
  try { dark=localStorage.getItem('${STORAGE_KEY}')!=='light'; } catch(e) {}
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
  const dashboard = window.location.pathname.startsWith("/dashboard");
  if (dashboard) {
    // Troca em um único quadro: transições ficam desligadas enquanto a paleta muda e só voltam
    // depois que a tela já pintou, fora do caminho da troca (religar custa um recálculo de estilo).
    root.classList.add("nc-theme-atomic");
    cancelAnimationFrame(releaseFrame);
    window.clearTimeout(releaseTimer);
    releaseTimer = window.setTimeout(() => {
      releaseFrame = requestAnimationFrame(() => root.classList.remove("nc-theme-atomic"));
    }, 450);
  }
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

// Ponto de origem da troca: o último toque/clique (o botão de tema), para a nova paleta nascer dali.
let lastPointer = { x: -1, y: -1, at: 0 };
if (typeof window !== "undefined") {
  window.addEventListener(
    "pointerdown",
    (e) => { lastPointer = { x: e.clientX, y: e.clientY, at: Date.now() }; },
    { capture: true, passive: true },
  );
}
function origin() {
  const fresh = Date.now() - lastPointer.at < 1500 && lastPointer.x >= 0;
  return fresh ? { x: lastPointer.x, y: lastPointer.y } : { x: window.innerWidth - 48, y: 28 };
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
    window.setTimeout(() => veil.remove(), 420);
  });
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
  if (typeof document.startViewTransition !== "function") {
    fadeFallback(getActiveTheme(), update);
    return;
  }
  pending = theme;
  const { x, y } = origin();
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const root = document.documentElement;
  root.classList.add("nc-theme-reveal");
  try {
    const transition = document.startViewTransition(update);
    void transition.ready
      .then(() => {
        // Círculo que se abre a partir do botão: a troca acontece entre duas imagens da tela
        // (barato em qualquer aparelho), sem animar cada cartão.
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 520, easing: "cubic-bezier(.22,.8,.2,1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {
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
