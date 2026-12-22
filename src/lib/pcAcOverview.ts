import type { PcAcVerticalCargo } from "@/data/pcAcreVerticalizado";
import { PCAC_ITEM_TOPICS } from "@/data/pcAcItemTopics";
import { pcAcrePriorities } from "@/lib/pcAcreOutlook";

/** Área de estudo de cada disciplina do edital e, quando existe, o laboratório interativo dela. */
export const PCAC_STUDY_AREA: Record<string, [string, string | null]> = {
  "contabilidade-analise-financeira": ["contabilidade", "contabilidade-pcac"],
  estatistica: ["estatistica", "estatistica-pcac"],
  arquivologia: ["arquivologia", "arquivologia-pcac"],
  "tecnologia-informacao-seguranca": ["ti", "ti-seguranca-pcac"],
  "analise-dados": ["analise", "analise-dados-pcac"],
  "nocoes-administracao": ["adm", "administracao-pcac"],
  informatica: ["info", "informatica-pcac"],
  portugues: ["port", "portugues-pcac"],
  "raciocinio-logico": ["rl", "raciocinio-pcac"],
  "realidade-acre": ["acre", "realidade-acre-pcac"],
  "nocoes-constitucional": ["const", "const-pcac"],
  "nocoes-administrativo": ["dadm", "dadm-pcac"],
  "nocoes-penal-processual": ["penal", "penal-pcac"],
  "legislacao-institucional-nocoes": ["leginst", "leginst-pcac"],
};

/** Página de estudo de um item do edital; null quando ele ainda não tem página própria. */
export function pcAcItemHref(disciplineId: string, index: number): string | null {
  const area = PCAC_STUDY_AREA[disciplineId]?.[0];
  const topic = PCAC_ITEM_TOPICS[disciplineId]?.[index];
  return area && topic ? `/dashboard/estudo-pc-acre?area=${area}&topic=${topic}` : null;
}

export interface PrepStep {
  title: string;
  task: string;
  ids: string[];
}

const fold = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
/** Palavras que aparecem em várias disciplinas e por isso não identificam nenhuma. */
const COMMON = new Set(["nocoes", "direito", "juridicas", "legislacao", "legal", "geral", "publica", "atuacao", "escolhida", "inscricao"]);

/** Trilha de preparação do cargo: cada etapa aponta as disciplinas do edital que ela cobre, sem repetir nenhuma. */
export function prepSteps(cargo: PcAcVerticalCargo): PrepStep[] {
  const legal = new Set(cargo.blocks.filter((b) => /jur[ií]dic/i.test(b.title)).flatMap((b) => b.disciplines.map((d) => d.id)));
  const free = cargo.blocks.flatMap((b) => b.disciplines).map((d) => ({ id: d.id, name: fold(d.name), law: legal.has(d.id) }));
  const steps = pcAcrePriorities[cargo.id].map(({ title, task }) => {
    const words = fold(title).split(/[^a-z]+/).filter((w) => w.length > 4 && !COMMON.has(w));
    const own = /^area de atuacao/.test(fold(title)) ? free.filter((d) => /^area \d/.test(d.name)) : free.filter((d) => words.some((w) => d.name.includes(w)) || (d.law && /juridicas/.test(fold(title))));
    for (const d of own) free.splice(free.indexOf(d), 1);
    return { title, task, ids: own.map((d) => d.id) };
  }).filter((step) => step.ids.length > 0);
  return free.length ? [...steps, { title: "Demais disciplinas do edital", task: "Complete a preparação com o que ainda falta.", ids: free.map((d) => d.id) }] : steps;
}
