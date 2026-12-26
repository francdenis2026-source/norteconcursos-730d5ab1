import { VISUAL_KINDS, type VisualCard, type VisualKind } from "@/data/visualCards";

/** A busca deve aceitar o título copiado da peça e a mesma expressão sem aspas. */
export const normalizeVisualQuery = (s: string) => s.normalize("NFD")
  .replace(/[\u0300-\u036f“”‘’"']/g, "").toLowerCase().replace(/\s+/g, " ").trim();

/** Reúne subassuntos presentes em mais de uma aula sem alterar os vínculos das peças. */
export function crossTopicGroups(cards: readonly VisualCard[], topic: string) {
  const groups = new Map<string, { topics: Set<string>; count: number }>();
  for (const card of cards) {
    if (!card.sub || !card.topic) continue;
    const group = groups.get(card.sub) ?? { topics: new Set<string>(), count: 0 };
    group.topics.add(card.topic);
    group.count++;
    groups.set(card.sub, group);
  }
  return [...groups].filter(([, group]) => group.topics.size > 1 && (topic === "all" || group.topics.has(topic)));
}

/** Formatos agrupados pela etapa do estudo em que servem. */
export const STAGES = [
  { id: "entender", label: "Entender", hint: "Resumos, mapas mentais e histórias", kinds: ["resumo", "interativo", "esquema", "historia"] },
  { id: "fixar", label: "Fixar", hint: "Cadernos, fichas, flashcards, mnemônicos e post-its", kinds: ["caderno", "ficha", "flashcard", "mnemonico", "postit"] },
  { id: "comparar", label: "Comparar", hint: "Comparativos, tabelas, fluxogramas, linhas do tempo e leis", kinds: ["comparativo", "tabela", "fluxograma", "linha", "lei"] },
  { id: "conferir", label: "Conferir", hint: "Exemplos, dicas e checklists", kinds: ["exemplo", "dica", "checklist"] },
] as const satisfies readonly { id: string; label: string; hint: string; kinds: readonly VisualKind[] }[];
export type StageId = (typeof STAGES)[number]["id"];
export type CatalogFilter = VisualKind | "all" | "fav" | StageId;
export const stageOf = (kind: VisualKind): StageId => STAGES.find((s) => (s.kinds as readonly VisualKind[]).includes(kind))!.id;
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
    stages: STAGES.map((s) => ({ ...s, count: s.kinds.reduce((n, k) => n + (byKind.get(k) ?? 0), 0) })),
    selected,
    topics: topics.map((t) => ({ ...t, count: counts.get(t.id) ?? 0 })),
    general,
    formats: VISUAL_KINDS.filter(({ id }) => byKind.has(id)).map((format) => ({ ...format, count: byKind.get(format.id)! })),
    favorites: selected.filter((c) => favorites.has(c.id)).length,
  };
}

export function filterFormat(cards: readonly VisualCard[], kind: CatalogFilter, favorites: ReadonlySet<string>) {
  return cards.filter((card) => kind === "all" || (kind === "fav" ? favorites.has(card.id) : card.kind === kind || stageOf(card.kind) === kind));
}

/** Nenhum filtro de uma disciplina deve ocultar os materiais da próxima. */
export function initialCatalogSelection(area: string) {
  return { area, topic: "all", kind: "all" as CatalogFilter, query: "" };
}
