import { pcAcVerticalCargos, type PcAcVerticalCargoId, type PcAcVerticalDiscipline } from "@/data/pcAcreVerticalizado";

/**
 * Conteúdo programático da PC-AC (edital 001/2026) por cargo, usado para agrupar e ordenar as
 * disciplinas do Material didático como o edital cobra. Sem cargo ativado, vale o de Oficial Investigador.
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
  complementares: "Fora do edital do cargo; apoio e aprofundamento.",
};

const BLOCK_IDS: InvestigadorBlock["id"][] = ["basicos", "juridicos", "especificos"];

const plain = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

/** Disciplina do card (nome do acervo) → disciplina no edital. Cada cargo tem a sua: vale a primeira que ele cobra. */
const MATCH: Array<[RegExp, string[]]> = [
  [/portugues|redacao oficial/, ["portugues"]],
  [/raciocinio|logica/, ["raciocinio-logico"]],
  [/tecnologia da informacao|seguranca da informacao/, ["tecnologia-informacao-seguranca"]],
  [/analise de dados/, ["analise-dados"]],
  [/informatica/, ["informatica"]],
  [/realidade do acre|^acre/, ["realidade-acre"]],
  [/constitucional/, ["nocoes-constitucional", "direito-constitucional"]],
  [/processual|processo penal/, ["nocoes-penal-processual", "direito-processual-penal"]],
  [/legislacao penal|extravagante|legislacao especial/, ["legislacao-penal-especial"]],
  [/penal/, ["nocoes-penal-processual", "direito-penal"]],
  [/administrativo/, ["nocoes-administrativo", "direito-administrativo"]],
  [/legislacao institucional|institucional/, ["legislacao-institucional-nocoes", "legislacao-institucional"]],
  [/contabil/, ["contabilidade-analise-financeira"]],
  [/estatistic/, ["estatistica"]],
  [/arquivolog/, ["arquivologia"]],
  [/administracao/, ["nocoes-administracao"]],
  [/medicina legal/, ["medicina-legal-forense-delegado", "medicina-legal-comum-pml"]],
  [/criminologia|vitimologia/, ["criminologia-vitimologia"]],
  [/papiloscop/, ["papiloscopia"]],
  [/biologia/, ["biologia-aplicada"]],
  [/fisica/, ["papilo-fisica"]],
  [/quimica/, ["papilo-quimica"]],
  [/criminalistica/, ["criminalistica-1", "papilo-ciencias-forenses"]],
];

type Hit = { block: number; order: number; discipline: PcAcVerticalDiscipline };
const byCargo = new Map(
  pcAcVerticalCargos.map((cargo) => [
    cargo.id,
    new Map<string, Hit>(
      cargo.blocks.flatMap((block, bi) =>
        // Blocos de área ou especialidade também são conhecimentos específicos.
        block.disciplines.map((discipline, di): [string, Hit] => [discipline.id, { block: Math.min(bi, 2), order: bi * 20 + di, discipline }]),
      ),
    ),
  ]),
);

export type EditalPlace = { id: string; block: number; order: number; topics: string[]; label: string };

/** Posição da disciplina no edital do cargo (bloco, ordem e itens do programa), ou null se não cobrada. */
export function editalPlace(cardName: string, cargoId: PcAcVerticalCargoId = "investigador"): EditalPlace | null {
  const name = plain(cardName);
  const list = byCargo.get(cargoId);
  for (const [pattern, ids] of MATCH) {
    if (!pattern.test(name)) continue;
    const hit = ids.map((id) => list?.get(id)).find((found) => found !== undefined);
    if (hit) return { id: hit.discipline.id, block: hit.block, order: hit.order, topics: hit.discipline.topics ?? [], label: hit.discipline.name };
  }
  return null;
}

export const INVESTIGADOR_BLOCK_TITLES = ["Conhecimentos básicos", "Conhecimentos jurídicos", "Conhecimentos específicos", "Complementares"] as const;

export function investigadorBlockMeta(index: number): { id: InvestigadorBlock["id"]; title: string; hint: string } {
  const id = (BLOCK_IDS[index] ?? "complementares") as InvestigadorBlock["id"];
  return { id, title: INVESTIGADOR_BLOCK_TITLES[index] ?? INVESTIGADOR_BLOCK_TITLES[3], hint: HINTS[id]! };
}
