// Memória das telas já visitadas (índice do histórico do roteador → endereço). Fica também no
// sessionStorage, para o botão Voltar continuar sabendo a tela anterior depois de recarregar a página.

const KEY = "norte-nav-visited";
const LAST = "norte-nav-last";
const visited = new Map<number, string>();
try {
  const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "[]") as [number, string][];
  for (const [index, href] of saved) visited.set(index, href);
} catch {
  /* sem sessionStorage: segue só em memória */
}
// Página aberta por carregamento completo a partir de outra tela da plataforma: o roteador recomeça a
// contagem do zero, então a tela de origem é guardada na posição -1 e o Voltar continua valendo.
try {
  const state = window.history.state as { __TSR_index?: number } | null;
  if (state?.__TSR_index === undefined) {
    const last = sessionStorage.getItem(LAST);
    const inside = document.referrer.startsWith(`${window.location.origin}/`) && window.history.length > 1;
    if (last && inside) visited.set(-1, last);
    else visited.delete(-1);
  }
} catch {
  /* servidor ou sem armazenamento */
}

export function recordVisit(index: number, href: string) {
  visited.set(index, href);
  try {
    // guarda só as 200 mais recentes
    const entries = [...visited.entries()].sort((a, b) => a[0] - b[0]).slice(-200);
    sessionStorage.setItem(KEY, JSON.stringify(entries));
    sessionStorage.setItem(LAST, href);
  } catch {
    /* ignorado */
  }
}

/** Telas de acesso e pagamento não são destino de "Voltar". */
const NO_RETURN = /^\/(?:auth|checkout)(?:[/?#]|$)/;

const PANEL = "/dashboard/painel-investigador";
const inPanel = (href: string | undefined) => !!href && href.split(/[?#]/)[0] === PANEL;

/**
 * No painel de estudo, Voltar sobe um nível: aula → disciplina → menu das disciplinas. Pelo histórico, quem saía
 * da aula para a disciplina caía de novo na aula e nunca chegava ao menu. Null fora dele e no próprio menu.
 */
export function panelUp(href: string): { d: string | undefined } | null {
  if (!inPanel(href)) return null;
  const search = new URLSearchParams((href.split("#")[0] ?? "").split("?")[1] ?? "");
  const d = search.get("d");
  return d ? { d: search.get("a") ? d : undefined } : null;
}

/**
 * Quantas posições voltar no histórico para chegar à tela anterior da plataforma (0 = não há).
 * Entradas repetidas do mesmo endereço são puladas, senão o clique parece não fazer nada.
 * No menu das disciplinas, pula também as aulas e disciplinas já abertas: Voltar sai do painel.
 */
export function stepsBack(index: number): number {
  const here = visited.get(index);
  const menu = inPanel(here) && !panelUp(here!);
  for (let i = index - 1; i >= -1; i--) {
    const href = visited.get(i);
    if (!href || !href.startsWith("/") || href.startsWith("//") || NO_RETURN.test(href)) return 0;
    if (href !== here && !(menu && inPanel(href))) return index - i;
  }
  return 0;
}

/** Posição atual no histórico do roteador. */
export const currentHistoryIndex = () =>
  (window.history.state as { __TSR_index?: number } | null)?.__TSR_index ?? 0;
