import { pcAcVerticalCargos, type PcAcVerticalDiscipline } from "@/data/pcAcreVerticalizado";

/**
 * Conteúdo programático do cargo Oficial Investigador de Polícia (edital PC-AC 001/2026),
 * usado para agrupar e ordenar as disciplinas do Material didático como o edital cobra.
 */

export type InvestigadorBlock = {
  id: "basicos" | "juridicos" | "especificos" | "complementares";
  title: string;
  /** Texto curto que explica o bloco para quem está começando. */
  hint: string;
  disciplines: { id: string; name: string; topics: string[] }[];
};

const HINTS: Record<string, string> = {
  basicos: "Base de toda a prova: texto, lógica, informática e Acre.",
  juridicos: "Noções de Direito e a lei da própria Polícia Civil.",
  especificos: "Matérias técnicas do cargo, cobradas com peso 2.",
  complementares: "Fora do edital de Investigador; apoio e aprofundamento.",
};

const BLOCK_IDS: InvestigadorBlock["id"][] = ["basicos", "juridicos", "especificos"];

const cargo = pcAcVerticalCargos.find((c) => c.id === "investigador");

const plain = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

/** Disciplina do card (nome do acervo) → id da disciplina no edital de Investigador. */
const MATCH: Array<[RegExp, string]> = [
  [/portugues|redacao oficial/, "portugues"],
  [/raciocinio|logica/, "raciocinio-logico"],
  [/tecnologia da informacao|seguranca da informacao/, "tecnologia-informacao-seguranca"],
  [/analise de dados/, "analise-dados"],
  [/informatica/, "informatica"],
  [/realidade do acre|^acre/, "realidade-acre"],
  [/constitucional/, "nocoes-constitucional"],
  [/penal/, "nocoes-penal-processual"],
  [/administrativo/, "nocoes-administrativo"],
  [/legislacao institucional|institucional/, "legislacao-institucional-nocoes"],
  [/contabil/, "contabilidade-analise-financeira"],
  [/estatistic/, "estatistica"],
  [/arquivolog/, "arquivologia"],
  [/administracao/, "nocoes-administracao"],
];

export function investigadorDisciplineId(cardName: string): string | null {
  const n = plain(cardName);
  for (const [re, id] of MATCH) if (re.test(n)) return id;
  return null;
}

const byId = new Map<string, { block: number; order: number; discipline: PcAcVerticalDiscipline }>();
cargo?.blocks.forEach((block, bi) =>
  block.disciplines.forEach((discipline, di) => byId.set(discipline.id, { block: bi, order: di, discipline })),
);

export type EditalPlace = { block: number; order: number; topics: string[]; label: string };

/** Posição da disciplina no edital de Investigador (bloco, ordem e itens do programa), ou null se não cobrada. */
export function investigadorPlace(cardName: string): EditalPlace | null {
  const id = investigadorDisciplineId(cardName);
  const hit = id ? byId.get(id) : undefined;
  if (!hit) return null;
  return { block: hit.block, order: hit.order, topics: hit.discipline.topics ?? [], label: hit.discipline.name };
}

export const INVESTIGADOR_BLOCK_TITLES = ["Conhecimentos básicos", "Conhecimentos jurídicos", "Conhecimentos específicos", "Complementares"] as const;

export function investigadorBlockMeta(index: number): { id: InvestigadorBlock["id"]; title: string; hint: string } {
  const id = (BLOCK_IDS[index] ?? "complementares") as InvestigadorBlock["id"];
  return { id, title: INVESTIGADOR_BLOCK_TITLES[index] ?? INVESTIGADOR_BLOCK_TITLES[3], hint: HINTS[id]! };
}
