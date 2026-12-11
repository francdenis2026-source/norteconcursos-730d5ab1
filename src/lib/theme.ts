export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";
/** Uma vez por navegador: quem tinha o tema claro salvo passa a abrir no escuro; a escolha seguinte é respeitada. */
const DARK_RESET_KEY = "theme-dark-default-2026-12";
const CHANGE_EVENT = "norte:theme-change";
const THEME_COLORS = { dark: "#0b1220", light: "#f6f3ec" } as const;

/** Script embutido no <head>, antes de qualquer renderização, para o tema
 * já nascer correto (sem piscar entre claro e escuro ao carregar a página). */
export const THEME_INIT_SCRIPT = `(function(){try{var t='dark';localStorage.setItem('${STORAGE_KEY}','dark');if(t==='light'&&!localStorage.getItem('${DARK_RESET_KEY}')){t='dark';localStorage.setItem('${STORAGE_KEY}','dark');}localStorage.setItem('${DARK_RESET_KEY}','1');var d=t?t==='dark':true;document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light';var m=document.querySelector('meta[name="theme-color"]')||document.createElement('meta');m.setAttribute('name','theme-color');m.setAttribute('content',d?'${THEME_COLORS.dark}':'${THEME_COLORS.light}');if(!m.parentNode)document.head.appendChild(m);if(!t)localStorage.setItem('${STORAGE_KEY}',d?'dark':'light');}catch(e){}})();`;

export function getActiveTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

function applyThemeToDom(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  themeColor?.setAttribute("content", THEME_COLORS[theme]);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* localStorage indisponível (modo privado, etc.) */
  }
  // Todos os alternadores visíveis (home e workspace) passam a mostrar o mesmo ícone.
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function applyTheme(theme: Theme) {
  const changed = getActiveTheme() !== theme;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as ViewTransitionDocument;

  // Transição profissional: um único crossfade da tela inteira (View
  // Transitions), composto pela GPU. Antes, uma regra universal animava
  // cor/fundo/borda de TODOS os elementos ao mesmo tempo — milhares de
  // transições simultâneas, gradientes e sombras mudando de repente no
  // meio do caminho e travamento perceptível no celular. Sem suporte à
  // API (ou com movimento reduzido), a troca é instantânea, que é melhor
  // do que uma animação picotada.
  if (changed && !reduceMotion && typeof doc.startViewTransition === "function") {
    doc.startViewTransition(() => applyThemeToDom(theme));
    return;
  }
  applyThemeToDom(theme);
}

export function toggleTheme(): Theme {
  const next: Theme = getActiveTheme() === "dark" ? "light" : "dark";
  applyTheme(next);
  return next;
}

/** Mantém os botões de tema sincronizados, inclusive entre abas do mesmo navegador. */
export function subscribeThemeChange(listener: () => void): () => void {
  const sync = () => listener();
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) sync();
  };
  window.addEventListener(CHANGE_EVENT, sync);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, sync);
    window.removeEventListener("storage", onStorage);
  };
}
