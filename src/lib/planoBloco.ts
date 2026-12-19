// Plano de estudo PC-AC: o que cada bloco pede e para onde ele leva.
// Puro (sem React): usado pela grade da semana, pela agenda do dia e pelo painel de detalhe.
import { canonicalSubject, topicIdentity } from "./subjects";

export type TipoBloco = "teoria" | "questoes" | "mistas" | "simulado" | "revisao" | "redacao";

export type BlocoPlano = { x: string; k: string; m: string | null; c: boolean; tp?: string | undefined };

export type Destino = {
  to: string;
  search?: Record<string, string | undefined>;
  /** Texto do botão: diz exatamente o que vai abrir. */
  rotulo: string;
  tipo: TipoBloco;
};

/** Matéria do plano → página própria da disciplina (teoria sem assunto marcado). */
const PAGINA_DISCIPLINA: Record<string, string> = {
  Contabilidade: "/dashboard/contabilidade-pcac",
  Estatística: "/dashboard/estatistica-pcac",
  Português: "/dashboard/portugues-pcac",
  Informática: "/dashboard/informatica-pcac",
  "Raciocínio Lógico": "/dashboard/raciocinio-pcac",
  "Análise de Dados": "/dashboard/analise-dados-pcac",
  "TI e Segurança": "/dashboard/ti-seguranca-pcac",
  Arquivologia: "/dashboard/arquivologia-pcac",
  Administração: "/dashboard/administracao-pcac",
  Acre: "/dashboard/realidade-acre-pcac",
  "Realidade do Acre": "/dashboard/realidade-acre-pcac",
  Constitucional: "/dashboard/const-pcac",
  "Dir. Administrativo": "/dashboard/dadm-pcac",
  Penal: "/dashboard/penal-pcac",
  "Processo Penal": "/dashboard/penal-pcac",
  "Legislação Institucional": "/dashboard/leginst-pcac",
};

/** Nome da disciplina no banco de questões (o treinador entende apelidos, mas o nome inteiro é mais certeiro). */
const MATERIA_TREINO: Record<string, string> = {
  Português: "Língua Portuguesa",
  Constitucional: "Direito Constitucional",
  "Dir. Administrativo": "Direito Administrativo",
  Penal: "Direito Penal",
  "Processo Penal": "Direito Processual Penal",
  "Legislação Institucional": "Legislação Institucional",
  Acre: "Realidade do Acre",
};

export function tipoDoBloco(b: BlocoPlano): TipoBloco {
  if (b.k === "sim" || /^simulado/i.test(b.m ?? "") || /^simulado/i.test(b.x)) return "simulado";
  if (b.k === "red" || /^reda[cç][aã]o/i.test(b.m ?? "")) return "redacao";
  if (b.k === "rev" || /^revis[aã]o/i.test(b.m ?? "") || /^revis[aã]o/i.test(b.x) || /mais fraca/i.test(b.k)) return "revisao";
  if (b.k === "mix" || /mistas|leves/i.test(b.m ?? "")) return "mistas";
  if (/quest[oõ]es|\bquest[aã]o\b/i.test(b.x) && !/teoria|resumo|macetes/i.test(b.x)) return "questoes";
  if (b.tp) return "teoria";
  return "teoria";
}

export const ROTULO_TIPO: Record<TipoBloco, string> = {
  teoria: "Teoria",
  questoes: "Questões",
  mistas: "Questões mistas",
  simulado: "Simulado",
  revisao: "Revisão",
  redacao: "Redação",
};

/** Quantas questões o bloco pede (o número escrito no texto; padrão 10 quando só diz "questões"). */
export function metaQuestoes(b: BlocoPlano): number {
  const tipo = tipoDoBloco(b);
  const n = /(\d{1,3})\s*quest/i.exec(b.x)?.[1];
  if (n) return Math.max(5, Number(n));
  return tipo === "simulado" ? 50 : 10;
}

/** Disciplina do plano → disciplina do treinador. */
/** Chave da disciplina do bloco: a do campo "k" quando é específica; senão, a que abre o texto ("Legislação Institucional: …"). */
function chaveDoBloco(b: BlocoPlano): string | null {
  if (b.k && PAGINA_DISCIPLINA[b.k]) return b.k;
  const titulo = partesDoTexto(b).titulo;
  if (PAGINA_DISCIPLINA[titulo]) return titulo;
  return b.m;
}

export function materiaTreino(b: BlocoPlano): string | null {
  const chave = chaveDoBloco(b);
  if (!chave || ["Revisão", "Simulados", "Redação", "Questões mistas"].includes(chave)) return null;
  return MATERIA_TREINO[chave] ?? chave;
}

/** Duas grafias da mesma disciplina ("Português" e "Língua Portuguesa") contam como a mesma. */
export function mesmaDisciplina(a: string | null | undefined, b: string | null | undefined): boolean {
  if (!a || !b) return false;
  return topicIdentity(canonicalSubject(a)) === topicIdentity(canonicalSubject(b));
}

const QUANTIDADES = [10, 20, 30, 40, 50];
const arredondar = (n: number) => String(QUANTIDADES.reduce((p, c) => (Math.abs(c - n) < Math.abs(p - n) ? c : p), 10));

/** Para onde o bloco leva: o assunto exato, o treinador já filtrado, o simulado, o caderno de erros ou a redação. */
export function destinoDoBloco(b: BlocoPlano, areaEstudo?: string): Destino | null {
  if (!b.c) return null;
  const tipo = tipoDoBloco(b);
  const materia = materiaTreino(b);
  if (tipo === "simulado") return { to: "/dashboard/mock-exams", rotulo: "Fazer o simulado", tipo };
  if (tipo === "redacao") return { to: "/dashboard/essays", rotulo: "Escrever a redação", tipo };
  if (tipo === "revisao") return { to: "/dashboard/errors", rotulo: "Revisar no caderno de erros", tipo };
  if (tipo === "mistas") return { to: "/dashboard/question-trainer", search: { go: "1", limit: arredondar(metaQuestoes(b)) }, rotulo: `Praticar ${metaQuestoes(b)} questões`, tipo };
  if (tipo === "questoes") {
    return {
      to: "/dashboard/question-trainer",
      search: { ...(materia ? { subject: materia } : {}), go: "1", limit: arredondar(metaQuestoes(b)) },
      rotulo: `Praticar ${metaQuestoes(b)} questões${materia ? ` de ${chaveDoBloco(b) ?? materia}` : ""}`,
      tipo,
    };
  }
  // Teoria: o assunto marcado abre direto na área de estudo; sem assunto, a página da disciplina.
  if (b.tp && areaEstudo) return { to: "/dashboard/estudo-pc-acre", search: { area: areaEstudo, topic: b.tp }, rotulo: "Abrir este assunto", tipo };
  const chave = chaveDoBloco(b);
  const pagina = chave ? PAGINA_DISCIPLINA[chave] : undefined;
  if (pagina) return { to: pagina, rotulo: `Abrir ${chave}`, tipo };
  // Bloco jurídico misto (ex.: "Penal e Processo Penal"): a página de Penal cobre os dois.
  if (/penal/i.test(b.x)) return { to: "/dashboard/penal-pcac", rotulo: "Abrir Penal e Processo Penal", tipo };
  return { to: "/dashboard/estudo-pc-acre", rotulo: "Abrir a área de estudo", tipo };
}

/** "Contabilidade: Conceitos…" → título "Contabilidade" e resto "Conceitos…". */
export function partesDoTexto(b: BlocoPlano): { titulo: string; resto: string } {
  const i = b.x.indexOf(":");
  if (i > 0 && i < 40) return { titulo: b.x.slice(0, i).trim(), resto: b.x.slice(i + 1).trim() };
  return { titulo: b.m ?? b.x, resto: b.m ? b.x : "" };
}

/** Início e fim do bloco em minutos do dia ("08:00–10:00"; sem fim, 60 min). */
export function minutosDoBloco(t: string): [number, number] {
  const [a = "00:00", c] = t.split(/[–-]/).map((v) => v.trim());
  const min = (v: string) => {
    const [h, m] = v.split(":");
    return (Number(h) || 0) * 60 + (Number(m) || 0);
  };
  const ini = min(a);
  return [ini, c ? min(c) : ini + 60];
}

export type EstadoBloco = "feito" | "agora" | "atrasado" | "futuro";
