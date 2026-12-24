import conteudo from "@/data/estudoPcAcConteudo.json";

/** Liga uma aula do Material didático ao assunto correspondente no painel do Investigador. */
export const D_OF: Record<string, string> = {
  port: "portugues", rl: "raciocinio-logico", info: "informatica", acre: "realidade-acre",
  const: "nocoes-constitucional", dadm: "nocoes-administrativo", penal: "nocoes-penal-processual",
  leginst: "legislacao-institucional-nocoes", contabilidade: "contabilidade-analise-financeira",
  estatistica: "estatistica", arquivologia: "arquivologia", ti: "tecnologia-informacao-seguranca",
  analise: "analise-dados", adm: "nocoes-administracao",
};
const STOP = new Set(["de", "da", "do", "das", "dos", "e", "a", "o", "em", "no", "na", "com", "para", "por", "os", "as", "nocoes"]);
const fold = (v: string) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const words = (v: string) => fold(v).split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w));
type T = { id: string; nome: string };
type S = { id: string; nome: string; topics?: T[] };
const data = conteudo as unknown as { subjects: S[]; topics: T[] };

export function panelLinkFor(discipline: string, title: string): { d: string; a?: string } | null {
  const dw = new Set(words(discipline));
  let best: S | null = null, bestScore = 0;
  for (const s of data.subjects) {
    const score = words(s.nome).filter((w) => dw.has(w)).length;
    if (score > bestScore) { best = s; bestScore = score; }
  }
  if (!best || !D_OF[best.id]) return null;
  const topics = best.id === "estatistica" ? data.topics : best.topics ?? [];
  const tw = new Set(words(title));
  let topic: T | null = null, top = 0;
  for (const t of topics) {
    const score = words(t.nome).filter((w) => tw.has(w)).length;
    if (score > top) { topic = t; top = score; }
  }
  return topic ? { d: D_OF[best.id]!, a: topic.id } : { d: D_OF[best.id]! };
}
