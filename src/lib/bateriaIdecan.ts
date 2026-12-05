// Bateria IDECAN (disciplinas de peso 2): tipos, resumo e ligação com os códigos curtos do banco.
// Os dados vêm de scripts/build-bateria-idecan.py, que lê as questões da própria plataforma
// (Área de estudo PC-AC) e usa os mesmos ids (`u`) gravados em board_exam_questions.

export type BateriaNivel = "alta" | "media" | "baixa";

export type BateriaQuestao = {
  /** uuid da questão no banco (board_exam_questions.id). */
  u: string;
  /** id da disciplina na Área de estudo. */
  d: string;
  n: BateriaNivel;
  /** Chance estimada de cair, em %. */
  c: number;
  /** Assunto. */
  a: string;
  q: string;
  /** Cinco alternativas, A a E. */
  o: string[];
  /** Letra do gabarito. */
  g: string;
};

export type BateriaDisciplina = { id: string; banco: string; nome: string; edital: string };

/** Grupos da bateria: disciplinas de peso 2 (sem Estatística), de peso 1 e Estatística (peso 2, bateria própria). */
export type BateriaGrupo = "2" | "1" | "est";
export type BateriaPeso = 1 | 2;

export type BateriaDados = {
  peso: BateriaPeso;
  grupo: BateriaGrupo;
  titulo: string;
  concurso: string;
  gerado: string;
  disciplinas: BateriaDisciplina[];
  questoes: BateriaQuestao[];
};

export type CodeRow = { subject: string; topic: string | null; code: string; preview: string };

export const BATERIA_NIVEIS: { id: BateriaNivel; nome: string; faixa: string; resumo: string }[] = [
  { id: "alta", nome: "Chance alta", faixa: "70% ou mais", resumo: "Assuntos que mais aparecem nas provas da banca" },
  { id: "media", nome: "Chance média", faixa: "40% a 69%", resumo: "Aparecem com frequência moderada" },
  { id: "baixa", nome: "Chance baixa", faixa: "abaixo de 40%", resumo: "Cobrança menos provável; revisar por último" },
];

/** Identificação da plataforma e do desenvolvedor, impressa em todas as páginas do PDF. */
export const BATERIA_PLATAFORMA = {
  nome: "Norte Concursos",
  descricao: "Plataforma de estudos para concursos",
  desenvolvedor: "Franc D'nis",
  site: "norteconcursos.xyz",
};

export async function loadBateria(grupo: BateriaGrupo = "2"): Promise<BateriaDados> {
  const mod =
    grupo === "1"
      ? await import("@/data/bateriaIdecanPeso1.json")
      : grupo === "est"
        ? await import("@/data/bateriaIdecanEstatistica.json")
        : await import("@/data/bateriaIdecanPeso2.json");
  return (mod.default ?? mod) as unknown as BateriaDados;
}

/** Nome curto da disciplina, usado nas listas e no PDF. */
export const BATERIA_DISC_CURTA: Record<string, string> = {
  penal: "Penal/Proc. Penal",
  leginst: "Leg. Institucional",
  port: "Português",
  rl: "Rac. Lógico",
  contabilidade: "Contabilidade",
  ti: "TI/Segurança",
  analise: "Análise de Dados",
  arquivologia: "Arquivologia",
  info: "Informática",
  acre: "Realidade do Acre",
  const: "Dir. Constitucional",
  dadm: "Dir. Administrativo",
  adm: "Administração",
  estatistica: "Estatística",
};

export function bateriaResumo(dados: BateriaDados) {
  const linhas = dados.disciplinas.map((d) => {
    const doDisc = dados.questoes.filter((q) => q.d === d.id);
    const por = (n: BateriaNivel) => doDisc.filter((q) => q.n === n).length;
    return { disciplina: d, alta: por("alta"), media: por("media"), baixa: por("baixa"), total: doDisc.length };
  });
  const soma = (k: "alta" | "media" | "baixa" | "total") => linhas.reduce((s, l) => s + l[k], 0);
  return { linhas, totais: { alta: soma("alta"), media: soma("media"), baixa: soma("baixa"), total: soma("total") } };
}

/** Mesmo recorte do banco (list_question_codes): enunciado com espaços colapsados, 140 caracteres. */
const preview = (stem: string) => stem.replace(/\s+/g, " ").slice(0, 140);
const keyOf = (subject: string, topic: string | null, text: string) => `${subject}|${topic ?? ""}|${text}`;

/** uuid da questão → código curto NC-XXXXXXXX do banco. Sem correspondência, a questão fica de fora do mapa. */
export function matchShortCodes(dados: BateriaDados, rows: CodeRow[]): Map<string, string> {
  const bySubject = new Map(dados.disciplinas.map((d) => [d.id, d.banco]));
  const index = new Map<string, string[]>();
  for (const r of rows) {
    const k = keyOf(r.subject, r.topic, r.preview);
    index.set(k, [...(index.get(k) ?? []), r.code]);
  }
  const used = new Set<string>();
  const out = new Map<string, string>();
  for (const q of dados.questoes) {
    const subject = bySubject.get(q.d);
    if (!subject) continue;
    const code = (index.get(keyOf(subject, q.a, preview(q.q))) ?? []).find((c) => !used.has(c));
    if (!code) continue;
    used.add(code);
    out.set(q.u, code);
  }
  return out;
}

/** Código público permanente (chave completa), usado só quando o código curto não está disponível. */
export const bateriaLongCode = (u: string) => `NC-BA-${u}`;
