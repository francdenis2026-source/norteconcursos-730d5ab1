export interface NavigationTarget {
  href: string;
  search?: Record<string, string>;
}
export function navigationActive(pathname: string, href: string) {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  if (href === "/dashboard/subscriptions" && path.startsWith("/dashboard/cancellation-receipt/")) return true;
  if (href === "/dashboard/library" && path.startsWith("/dashboard/legal-course/")) return true;
  if (href === "/dashboard/material" && path.startsWith("/dashboard/study-room")) return true;
  if (href === "/dashboard/performance" && path.startsWith("/dashboard/student-exams")) return true;
  if (href === "/dashboard/errors" && ["/dashboard/notebooks", "/dashboard/question-bank", "/dashboard/bateria-idecan"].some((x) => path.startsWith(x))) return true;
  if (href === "/dashboard/material" && ["/dashboard/disciplinas", "/dashboard/study-room", "/dashboard/leis", "/dashboard/ctb", "/dashboard/calculadora-penal", "/dashboard/media", "/dashboard/dicionario", "/dashboard/flashcards", "/dashboard/resumos-visuais"].some((x) => path === x || path.startsWith(x + "/"))) return true;
  if (href === "/dashboard/painel-investigador" && ["/dashboard/estudo-pc-acre", "/dashboard/pc-acre-edital"].some((x) => path.startsWith(x))) return true;
  // Estatísticas, cruzamento, panorama e perfil das bancas ficam nas abas de "Prova e banca".
  if (href === "/dashboard/mapa-idecan" && ["/dashboard/inteligencia-idecan", "/dashboard/cruzamento-provas-pc-2026", "/dashboard/exam-panorama", "/dashboard/perfil-bancas"].includes(path)) return true;
  // Trilhas e materiais de disciplina pertencem à área de disciplinas.
  if (href === "/dashboard/disciplinas" && path === "/dashboard/trilhas") return true;
  return href === "/dashboard" ? path === href : path === href || path.startsWith(`${href}/`);
}
export function navigationKey(item: NavigationTarget) {
  return item.href + JSON.stringify(item.search ?? {});
}
/** A tab-specific destination takes precedence over its parent page. */
export function activeNavigation<T extends NavigationTarget>(
  items: T[],
  pathname: string,
  rawSearch: Record<string, unknown> = {},
) {
  if (pathname === "/dashboard/study-tools" && rawSearch["context"] === "enem") {
    const enem = items.find(item => item.href === "/dashboard/enem");
    if (enem) return enem;
  }
  // Os artigos de lei (legal-course) pertencem à coleção de legislação do menu.
  const search =
    pathname.startsWith("/dashboard/legal-course/") && rawSearch["collection"] === undefined
      ? { ...rawSearch, collection: "laws" }
      : rawSearch;
  return items
    .filter(
      (item) =>
        navigationActive(pathname, item.href) &&
        Object.entries(item.search ?? {}).every(
          ([key, value]) => String(search[key] ?? "") === value,
        ),
    )
    .sort(
      (a, b) =>
        Number(pathname.replace(/\/$/, "") === b.href) - Number(pathname.replace(/\/$/, "") === a.href) ||
        Object.keys(b.search ?? {}).length - Object.keys(a.search ?? {}).length ||
        b.href.length - a.href.length,
    )[0];
}
