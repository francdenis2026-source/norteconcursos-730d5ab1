import { VISUAL_KINDS, type VisualCard, type VisualKind } from "@/data/visualCards";

export type CatalogFilter = VisualKind | "all" | "fav";
type Topic = { id: string; title: string };

export function countFormats(cards: readonly VisualCard[]) {
  const counts = new Map<VisualKind, number>();
  for (const card of cards) counts.set(card.kind, (counts.get(card.kind) ?? 0) + 1);
  return counts;
}

/** Mesma seleção para a grade e os atalhos. Contagens de formatos não dependem do formato ativo. */
export function visualCatalog(scope: readonly VisualCard[], topics: readonly Topic[], topic: string, favorites: ReadonlySet<string>) {
  const counts = new Map(topics.map(({ id }) => [id, 0]));
  let general = 0;
  const selected = scope.filter((card) => {
    const id = card.topic && counts.has(card.topic) ? card.topic : "__geral";
    if (id === "__geral") general++;
    else counts.set(id, (counts.get(id) ?? 0) + 1);
    return topic === "all" || topic === id;
  });
  const byKind = countFormats(selected);
  return {
    selected,
    topics: topics.map((t) => ({ ...t, count: counts.get(t.id) ?? 0 })),
    general,
    formats: VISUAL_KINDS.filter(({ id }) => byKind.has(id)).map((format) => ({ ...format, count: byKind.get(format.id)! })),
    favorites: selected.filter((c) => favorites.has(c.id)).length,
  };
}

export function filterFormat(cards: readonly VisualCard[], kind: CatalogFilter, favorites: ReadonlySet<string>) {
  return cards.filter((card) => kind === "all" || (kind === "fav" ? favorites.has(card.id) : card.kind === kind));
}

/** Nenhum filtro de uma disciplina deve ocultar os materiais da próxima. */
export function initialCatalogSelection(area: string) {
  return { area, topic: "all", kind: "all" as CatalogFilter, query: "" };
}
