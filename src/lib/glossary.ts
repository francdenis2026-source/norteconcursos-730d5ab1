import generated from "@/data/glossary.generated.json";
import { CURATED_GLOSSARY } from "@/data/glossaryCurated";
import { EDITAL_GLOSSARY } from "@/data/glossaryEdital";

export type GlossaryEntry = {
  term: string;
  meaning: string;
  synonyms?: string[];
  example?: string;
  area?: string;
  laws?: string[];
};

/**
 * Palavras comuns demais para sublinhar sozinhas no texto, em qualquer
 * material: continuam no dicionário e na busca, só não viram grifo.
 * Inclui sinônimos genéricos (ex.: "capital" pelo verbete "capital social",
 * "intenção" pelo verbete "dolo") que casavam com o uso comum da palavra.
 */
const NO_AUTO = new Set(["solidaria", "posse", "parada", "guarda", "ativo", "passivo", "publicidade", "competencia", "eficiencia", "tutela", "predicado", "regencia", "coesao", "coerencia", "denotacao", "conotacao", "culpa", "dolo", "moralidade", "legalidade", "representacao", "estacionamento", "liquidacao", "empenho", "backup", "intencao", "capital", "equipamento", "equipamentos", "cliente", "clientes", "caixa", "estoque", "estoques", "fornecedor", "fornecedores", "mercadoria", "mercadorias", "cota", "moda", "media", "denuncia", "tentativa", "analogia", "neutralidade", "continuidade", "materialidade", "tempestividade", "tempestivo", "verme", "hash", "integralizar", "integralizado", "subscrito", "incorrida", "incorrido", "ciencia social", "ciencias sociais aplicadas", "primario"]);

/**
 * Áreas do dicionário que combinam com cada disciplina do material.
 * Verbete gerado das leis (campo `laws`, sem `area`) é jurídico.
 * Disciplina fora deste mapa (Realidade do Acre, Arquivologia, Ética,
 * Administração, Medicina Legal, Criminalística...) não recebe grifo
 * automático: o dicionário não tem verbetes dessas áreas e grifar termo
 * de outra área era o defeito relatado. O dicionário continua acessível
 * pela busca.
 */
const DISCIPLINE_AREAS: { match: RegExp; areas: string[] }[] = [
  { match: /ingles|estrangeira|espanhol/, areas: [] },
  { match: /contabilidade|financ/, areas: ["contabilidade"] },
  { match: /informatica|tecnologia da informacao|seguranca da informacao|analise de dados|ciencia de dados/, areas: ["informatica"] },
  { match: /estatistica|probabilidade/, areas: ["estatistica", "raciocinio logico"] },
  { match: /raciocinio|matematica|logica/, areas: ["raciocinio logico", "estatistica"] },
  { match: /portugues|lingua|redacao|literatura|gramatica/, areas: ["portugues"] },
  { match: /direito|legislacao|penal|processo|constitucional|administrativo|humanos|transito|criminologia|lei organica|estatuto/, areas: ["direito"] },
];

/** Sem acento, minúsculas; mantém o mesmo comprimento do original (um caractere por caractere). */
export const normalize = (s: string) =>
  [...s].map((c) => c.normalize("NFD")[0]!.toLowerCase()).join("");

const isLetter = (c: string | undefined) => !!c && /[\p{L}\p{N}]/u.test(c);

/** Área de estudo do verbete; verbete vindo das leis é jurídico mesmo sem `area`. */
function entryArea(entry: GlossaryEntry): string | undefined {
  if (entry.area) return normalize(entry.area);
  if (entry.laws?.length) return "direito";
  return undefined;
}

/**
 * Áreas permitidas para a disciplina do material.
 * `null` = sem contexto de disciplina (grifa só termo inequívoco);
 * lista vazia = disciplina conhecida sem verbetes próprios (não grifa).
 */
function allowedAreas(discipline?: string | null): string[] | null {
  const d = normalize((discipline ?? "").trim());
  if (!d) return null;
  for (const rule of DISCIPLINE_AREAS) if (rule.match.test(d)) return rule.areas;
  return [];
}

function buildEntries(): GlossaryEntry[] {
  const byKey = new Map<string, GlossaryEntry>();
  for (const e of generated as GlossaryEntry[]) byKey.set(normalize(e.term), e);
  for (const e of [...CURATED_GLOSSARY, ...EDITAL_GLOSSARY]) byKey.set(normalize(e.term), { ...byKey.get(normalize(e.term)), ...e });
  return [...byKey.values()].sort((a, b) => normalize(a.term).localeCompare(normalize(b.term), "pt-BR"));
}

export const GLOSSARY: GlossaryEntry[] = buildEntries();

type Candidate = { entry: GlossaryEntry; forms: string[] };
type Index = { byKey: Map<string, Candidate>; keys: string[] };
let cached: Index | null = null;
function index(): Index {
  if (cached) return cached;
  const byKey = new Map<string, Candidate>();
  for (const e of GLOSSARY) {
    for (const t of [e.term, ...(e.synonyms ?? [])]) {
      const k = normalize(t);
      if (k.length < 3 || NO_AUTO.has(k)) continue;
      const found = byKey.get(k);
      if (found) {
        if (found.entry === e && !found.forms.includes(t)) found.forms.push(t);
      } else {
        byKey.set(k, { entry: e, forms: [t] });
      }
    }
  }
  cached = { byKey, keys: [...byKey.keys()].sort((a, b) => b.length - a.length) };
  return cached;
}

/**
 * Sigla só grifa escrita como sigla. Sem isto, a normalização para
 * minúsculas fazia o pronome "suas" (e "Suas" no início da frase) casar
 * com o verbete SUAS, "eca" com ECA, "sus" com SUS etc.
 * Forma de sigla = palavra única, 2 a 6 letras, quase tudo maiúsculo
 * (SUAS, CPF, DNS). Aceita a forma exata do verbete ou a mesma sigla
 * toda em maiúsculas; a palavra comum em minúsculas nunca casa.
 */
function isAcronymForm(form: string): boolean {
  if (!/^[\p{L}]{2,6}$/u.test(form)) return false;
  const letters = [...form];
  const upper = letters.filter((c) => c === c.toUpperCase() && c !== c.toLowerCase()).length;
  return upper >= 2 && upper >= letters.length - 1;
}

function surfaceMatches(surface: string, forms: string[]): boolean {
  for (const form of forms) {
    if (!isAcronymForm(form)) return true;
    if (surface === form || surface === form.toUpperCase()) return true;
  }
  return false;
}

export type GlossarySegment = { text: string; entry?: GlossaryEntry };
export type AnnotateContext = {
  /** Disciplina do material (ex.: "Contabilidade Geral"); filtra o grifo pela área do verbete. */
  discipline?: string | null | undefined;
  /** Verbetes já grifados neste material; compartilhe entre trechos para grifar uma vez só. */
  seen?: Set<GlossaryEntry> | undefined;
};

/**
 * Divide o texto em trechos e marca verbetes do dicionário relacionados
 * ao material: só a primeira ocorrência de cada verbete, só termo da
 * área da disciplina (quando ela é conhecida) e sigla só quando escrita
 * como sigla. Sem disciplina, marca apenas termo inequívoco de área
 * conhecida — palavra comum nunca vira grifo.
 */
export function annotate(text: string, context: AnnotateContext = {}): GlossarySegment[] {
  const { byKey, keys } = index();
  const areas = allowedAreas(context.discipline);
  if (areas !== null && areas.length === 0) return [{ text }];
  const norm = normalize(text);
  const out: GlossarySegment[] = [];
  const seen = context.seen ?? new Set<GlossaryEntry>();
  let last = 0;
  let i = 0;
  while (i < norm.length) {
    if (isLetter(norm[i - 1]) || !isLetter(norm[i])) { i++; continue; }
    const key = keys.find((k) => {
      if (!norm.startsWith(k, i) || isLetter(norm[i + k.length])) return false;
      const candidate = byKey.get(k)!;
      if (seen.has(candidate.entry)) return false;
      const area = entryArea(candidate.entry);
      if (!area) return false;
      if (areas !== null && !areas.includes(area)) return false;
      return surfaceMatches(text.slice(i, i + k.length), candidate.forms);
    });
    const entry = key ? byKey.get(key)!.entry : undefined;
    if (key && entry) {
      if (i > last) out.push({ text: text.slice(last, i) });
      out.push({ text: text.slice(i, i + key.length), entry });
      seen.add(entry);
      i += key.length;
      last = i;
    } else {
      while (isLetter(norm[i])) i++;
    }
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out.length ? out : [{ text }];
}

/** Verbete exato, pelo nome ou por um sinônimo. */
export function findTerm(term: string): GlossaryEntry | undefined {
  const key = normalize(term.trim());
  return GLOSSARY.find((e) => normalize(e.term) === key) ?? GLOSSARY.find((e) => e.synonyms?.some((s) => normalize(s) === key));
}

export function searchGlossary(query: string, area?: string): GlossaryEntry[] {
  const q = normalize(query.trim());
  return GLOSSARY.filter((e) => (!area || e.area === area) && (!q || normalize(`${e.term} ${(e.synonyms ?? []).join(" ")} ${e.meaning}`).includes(q)));
}
