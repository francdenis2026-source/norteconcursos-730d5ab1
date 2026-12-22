import {
  CATEGORIAS_PROGRESSAO, CRIMES, LIVRAMENTO, addPena, crimeStudyTarget, diasParaPena, dosimetria, marcoExecucao, parseDate, penaParaDias,
  prescricao, regimeInicial, remicaoPorBlocos, type Fracao, type Pena,
} from "@/lib/penalCalc";
import { crimePolicy, crimeTraits, type CrimePolicy } from "@/lib/penalPolicy";
import { INITIAL_OFFENDER, recommendedParole, recommendedProgression } from "@/lib/penalOffender";
import { CARGO_DIRECAO, PENAL_CAUSES, TENTATIVA, type PenalCause } from "@/data/penalCauses";

/** Um caso da calculadora penal: o que o aluno marcou e tudo o que a lei tira disso. */

/** Artigo da Biblioteca de leis (percurso artigo a artigo). */
export type LawRef = { slug: string; art?: string; label: string };
const ref = (slug: string, art: string | undefined, label: string): LawRef => (art ? { slug, art, label } : { slug, label });
export const crimeRef = (crimeId: string): LawRef | null => {
  const t = crimeStudyTarget(crimeId);
  const crime = CRIMES.find((c) => c.id === crimeId);
  return t && crime ? { ...t, label: crime.label.match(/\((.*)\)$/)?.[1] ?? crime.label } : null;
};
export const crimeName = (label: string) => label.replace(/\s*\(.*\)$/, "");

const GROUPS = [
  { id: "pessoa", title: "Contra a pessoa", bloco: "complementares" },
  { id: "patrimonio", title: "Contra o patrimônio", bloco: "especificos" },
  { id: "dignidade", title: "Dignidade sexual", bloco: "complementares" },
  { id: "faccao", title: "Facções e crime organizado", bloco: "basicos" },
  { id: "armas", title: "Drogas e armas", bloco: "basicos" },
  { id: "administracao", title: "Contra a administração", bloco: "juridicos" },
  { id: "justica", title: "Justiça e prisões", bloco: "juridicos" },
  { id: "abuso", title: "Abuso de autoridade", bloco: "juridicos" },
  { id: "eca", title: "ECA: criança e adolescente", bloco: "complementares" },
  { id: "protecao", title: "Mulher, idoso, racismo e tortura", bloco: "complementares" },
  { id: "fe", title: "Paz, fé pública e Estado", bloco: "especificos" },
  { id: "transito", title: "Trânsito", bloco: "basicos" },
  { id: "outras", title: "Outras leis", bloco: "especificos" },
] as const;
export const CRIME_GROUPS = GROUPS.map((g) => ({ ...g, crimes: CRIMES.filter((c) => c.group === g.id).map((c) => c.id) }));

/** A LEP não cria crimes: ela diz como a pena é cumprida, seja qual for o crime. */
export const LEP_TOPICS: (LawRef & { name: string })[] = [
  ["112", "Progressão de regime"], ["118", "Regressão de regime"], ["122", "Saída temporária"], ["126", "Remição por trabalho e estudo"],
  ["127", "Perda dos dias remidos"], ["50", "Falta grave"], ["52", "Regime disciplinar diferenciado"], ["66", "Juiz da execução"],
].map(([n, name]) => ({ slug: "lep", art: `art-${n}`, label: `art. ${n}`, name: name! }));

export type Mark = { id: string; label: string; note: string; off?: string };
/** CP, art. 59. */
export const CIRCUNSTANCIAS: Mark[] = [
  { id: "culpabilidade", label: "Culpabilidade", note: "Reprovação maior que a normal do crime, como planejar por semanas." },
  { id: "antecedentes", label: "Antecedentes", note: "Condenação definitiva que não serve como reincidência. Inquérito e ação em curso não contam (Súmula 444/STJ)." },
  { id: "conduta", label: "Conduta social", note: "Comportamento na família, no trabalho e na vizinhança. Condenação anterior não serve aqui." },
  { id: "personalidade", label: "Personalidade do agente", note: "Exige dado concreto no processo, não impressão do juiz." },
  { id: "motivos", label: "Motivos", note: "Razão do crime, quando já não é qualificadora nem agravante." },
  { id: "circunstancias", label: "Circunstâncias do crime", note: "Lugar, tempo e modo de agir que tornam o fato mais grave." },
  { id: "consequencias", label: "Consequências", note: "Dano além do que o próprio crime já supõe." },
  { id: "vitima", label: "Comportamento da vítima", note: "Só pode ajudar o réu ou ficar neutro. Não aumenta a pena (STJ).", off: "Não aumenta a pena" },
];
/** CP, arts. 61 e 62. */
export const AGRAVANTES: Mark[] = [
  { id: "reincidencia", label: "Reincidência", note: "Art. 61, I. Novo crime depois de condenação definitiva (art. 63)." },
  { id: "motivo", label: "Motivo fútil ou torpe", note: "Art. 61, II, a." },
  { id: "conexao", label: "Para facilitar ou esconder outro crime", note: "Art. 61, II, b." },
  { id: "traicao", label: "Traição, emboscada ou dissimulação", note: "Art. 61, II, c. Dificulta a defesa da vítima." },
  { id: "cruel", label: "Meio cruel ou de perigo comum", note: "Art. 61, II, d. Veneno, fogo, explosivo, tortura." },
  { id: "parente", label: "Contra pai, mãe, filho, irmão ou cônjuge", note: "Art. 61, II, e." },
  { id: "domestica", label: "Relação doméstica ou violência contra a mulher", note: "Art. 61, II, f." },
  { id: "cargo", label: "Abuso de poder ou violação de dever do cargo", note: "Art. 61, II, g." },
  { id: "vulneravel", label: "Vítima criança, maior de 60, enferma ou grávida", note: "Art. 61, II, h." },
  { id: "lider", label: "Promove ou dirige os demais", note: "Art. 62, I. Vale no concurso de pessoas." },
];
/** CP, arts. 65 e 66. */
export const ATENUANTES: Mark[] = [
  { id: "idade", label: "Menor de 21 ou maior de 70 anos", note: "Art. 65, I. Menor de 21 no fato, maior de 70 na sentença. Também corta a prescrição pela metade." },
  { id: "confissao", label: "Confissão espontânea", note: "Art. 65, III, d. Compensa a reincidência, em regra (STJ, Tema 585)." },
  { id: "valor", label: "Relevante valor social ou moral", note: "Art. 65, III, a." },
  { id: "reparou", label: "Reparou o dano antes do julgamento", note: "Art. 65, III, b." },
  { id: "coacao", label: "Coação resistível, ordem superior ou violenta emoção", note: "Art. 65, III, c." },
  { id: "tumulto", label: "Influência de multidão em tumulto", note: "Art. 65, III, e. Só se não o provocou." },
  { id: "lei", label: "Desconhecimento da lei", note: "Art. 65, II. Não isenta de pena, mas atenua." },
  { id: "inominada", label: "Outra circunstância relevante", note: "Art. 66. Não precisa estar prevista em lei." },
];

export type CaseInput = {
  crimeId: string;
  manualMin: Pena;
  manualMax: Pena;
  circ: string[];
  agr: string[];
  atn: string[];
  causes: Record<string, Fracao>;
  especifico: boolean;
  inicio: string;
  detracao: number;
  blocos: number;
  trabalho: number;
  concluiu: boolean;
  categoria: string | null;
};
export const newCase = (crimeId: string, inicio: string): CaseInput => ({
  crimeId, inicio, manualMin: { anos: 1, meses: 0, dias: 0 }, manualMax: { anos: 4, meses: 0, dias: 0 }, circ: [], agr: [], atn: [], causes: {},
  especifico: false, detracao: 0, blocos: 0, trabalho: 0, concluiu: false, categoria: null,
});

/** Causas que não se somam entre si (mesmo parágrafo da lei). */
const EXCLUSIVE = [["157-2", "157-2v"], ["157-2a", "157-2b"]];
export const causesOf = (crimeId: string): PenalCause[] => {
  const t = crimeTraits(crimeId);
  return [...(PENAL_CAUSES[crimeId] ?? []), ...(t.functional ? [CARGO_DIRECAO] : []), ...(t.culpable || t.noAttempt ? [] : [TENTATIVA])];
};
const same = (a: Fracao | undefined, b: Fracao) => !!a && a.num === b.num && a.den === b.den;
export function toggleCause(current: Record<string, Fracao>, id: string, f: Fracao): Record<string, Fracao> {
  const next = { ...current };
  if (same(next[id], f)) delete next[id];
  else {
    next[id] = f;
    for (const group of EXCLUSIVE) if (group.includes(id)) for (const other of group) if (other !== id) delete next[other];
  }
  return next;
}

/** O que já integra o tipo e não pode ser contado de novo como circunstância ou agravante (ne bis in idem). */
export const ELEMENTARES: Record<string, string> = {
  cp121q: "a qualificadora usada para chegar ao § 2º",
  cp129: "a ofensa à integridade física",
  cp147: "a promessa de mal grave",
  cp155: "a subtração e o prejuízo patrimonial",
  cp157: "a violência ou grave ameaça",
  cp158: "o constrangimento e a vantagem econômica",
  cp171: "o engano e a vantagem ilícita",
  cp180: "a origem criminosa da coisa",
  cp213: "a violência ou grave ameaça para o ato sexual",
  cp217a: "a idade ou a vulnerabilidade da vítima",
  cp288: "a reunião de 3 ou mais pessoas",
  cp121a: "a condição de mulher da vítima",
  cp121b: "a relação da vítima com a mulher",
  cp129d: "a relação familiar ou doméstica",
  af2: "a condição de integrante do grupo",
  oc2: "a reunião de 4 ou mais pessoas",
  ct302a: "a embriaguez",
  ...Object.fromEntries(CRIMES.flatMap((c) => c.traits.functional ? [[c.id, "a condição de funcionário público"]]
    : c.traits.abuse ? [[c.id, "a condição de agente público"]]
      : c.group === "eca" ? [[c.id, "a idade da vítima"]]
        : c.law.slug === "idosa" ? [[c.id, "a idade da vítima"]] : [])),
};

function policyOf(input: CaseInput, known: boolean): CrimePolicy {
  const base = crimePolicy(known ? input.crimeId : "manual");
  // LEP, art. 112, § 5º: o tráfico do § 4º não é hediondo nem equiparado.
  if (input.causes["d33-4"]) return {
    ...base,
    classification: "comum",
    classificationLabel: "Tráfico privilegiado, não hediondo",
    classificationNote: "O tráfico do art. 33, § 4º, da Lei 11.343/2006 não é hediondo nem equiparado (LEP, art. 112, § 5º).",
    rules: base.rules.map((r) => (r.state === "vedado" ? { ...r, state: "condicionado" as const, label: "Possível com requisitos", reference: "LEP, art. 112, § 5º; Lei 11.343/2006, art. 33, § 4º" } : r)),
  };
  const byCause = ["157-2a", "157-2b", "157-2v", "121-6"].some((id) => input.causes[id]);
  if (!byCause || base.classification === "hediondo") return base;
  const barred = ["Fiança", "Indulto", "Graça", "Anistia", "Saída temporária"];
  return {
    ...base,
    classification: "hediondo",
    classificationLabel: "Hediondo pela causa de aumento",
    classificationNote: "Lei 8.072/1990, art. 1º: o homicídio em atividade de grupo de extermínio e o roubo com arma de fogo ou com restrição de liberdade da vítima são hediondos.",
    rules: base.rules.map((r) => barred.includes(r.title)
      ? { ...r, state: "vedado" as const, label: "Vedado: crime hediondo", reference: "Lei 8.072/1990, arts. 1º e 2º; LEP, art. 122, § 2º" }
      : r),
  };
}

export type Institute = { name: string; ok: boolean; doubt?: string; law: string; ref: LawRef; needs: string; term?: string };
export type Phase = { days: number; text: string };

export function penalCase(input: CaseInput) {
  const { crimeId, causes: sel } = input;
  const crime = CRIMES.find((c) => c.id === crimeId);
  const min = crime?.min ?? input.manualMin;
  const max = crime?.max ?? input.manualMax;
  const tipo = crime?.tipo ?? ("reclusão" as const);
  const reinc = input.agr.includes("reincidencia");
  // CP, arts. 65, I, e 115: a idade não ajuda quando o crime envolve violência sexual contra a mulher.
  const semIdade = crimeId === "cp213";
  const idade = input.atn.includes("idade");
  const nCirc = input.circ.filter((id) => !CIRCUNSTANCIAS.find((c) => c.id === id)?.off).length;
  const atn = input.atn.filter((id) => !(id === "idade" && semIdade));
  const policy = policyOf(input, !!crime);
  const special = policy.classification === "hediondo" || policy.classification === "equiparado";
  const causes = causesOf(crimeId);
  const chosen = causes.filter((c) => sel[c.id]);
  const ups = chosen.filter((c) => c.kind === "up");
  const downs = chosen.filter((c) => c.kind === "down");

  let dos: ReturnType<typeof dosimetria>;
  let minD: number;
  let maxD: number;
  try {
    minD = penaParaDias(min);
    maxD = penaParaDias(max);
    dos = dosimetria({
      min, max, circunstanciasNegativas: nCirc, fracaoCircunstancia: { num: 1, den: 8 }, agravantes: input.agr.length, atenuantes: atn.length,
      fracaoAgravanteAtenuante: { num: 1, den: 6 }, aumentos: ups.map((c) => sel[c.id]!), diminuicoes: downs.map((c) => sel[c.id]!),
    });
  } catch {
    return null;
  }
  const final = dos.final;
  const pena = diasParaPena(final);
  const base = dos.passos[0]!.dias;
  const second = dos.passos[1]!.dias;
  const free = Math.trunc((base * (6 + input.agr.length - atn.length)) / 6 + 1e-9);
  const notes: string[] = [];
  if (free < minD) notes.push("A pena parou no mínimo legal: atenuante não a leva abaixo dele (Súmula 231/STJ).");
  if (free > maxD) notes.push("A pena parou no máximo legal: agravante não a leva acima dele.");
  if (idade && semIdade) notes.push("A idade não atenua crime de violência sexual contra a mulher (CP, art. 65, I).");
  if (reinc && input.circ.includes("antecedentes")) notes.push("Reincidência e antecedentes só somam com condenações diferentes (Súmula 241/STJ).");

  if (reinc && ["d33-4", "155-2", "171-1", "149a-2"].some((id) => sel[id])) notes.push("A diminuição marcada na 3ª fase exige réu primário.");

  // Limites para prescrição e benefícios processuais: a causa entra pela fração que leva ao extremo da pena.
  const value = (f: Fracao) => f.num / f.den;
  const bound = (start: number, up: "min" | "max", down: "min" | "max") => {
    const pick = (c: PenalCause, side: "min" | "max") => c.options.reduce((a, b) => (side === "min" ? value(b) < value(a) : value(b) > value(a)) ? b : a);
    let days = start;
    for (const c of ups) { const f = pick(c, up); days = (days * (f.den + f.num)) / f.den; }
    for (const c of downs) { const f = pick(c, down); days = (days * (f.den - f.num)) / f.den; }
    return Math.trunc(days + 1e-9);
  };
  const lowest = bound(minD, "min", "max");
  const highest = bound(maxD, "max", "min");

  const regime = regimeInicial(final, reinc, tipo, nCirc === 0);
  const traits = crimeTraits(crimeId);
  const violent = !!traits.violent;
  const profile = {
    ...INITIAL_OFFENDER,
    kind: reinc ? ("recurrent" as const) : ("primary" as const),
    previousIntent: reinc ? ("intentional" as const) : ("unknown" as const),
    specificSpecial: reinc && special && input.especifico,
    record: reinc ? ("unknown" as const) : ("good" as const),
  };
  const rec = recommendedProgression(policy, profile);
  /** Sem hipótese definida a data não é calculada: indicar a regra geral aqui seria erro. */
  const category = CATEGORIAS_PROGRESSAO.find((c) => c.id === (input.categoria ?? rec.id)) ?? null;
  const parole = !category ? { id: "vedado", note: rec.note }
    : category.livramentoVedado ? { id: "vedado", note: "A própria hipótese do art. 112 veda o livramento condicional." }
      : recommendedParole(policy, profile, category.id);
  const paroleRule = LIVRAMENTO.find((l) => l.id === parole.id) ?? null;
  const remicao = remicaoPorBlocos(input.blocos, input.trabalho, input.concluiu);
  const attempt = <T,>(fn: () => T): T | null => { try { return fn(); } catch { return null; } };
  const start = attempt(() => parseDate(input.inicio));
  const progression = start != null && category ? attempt(() => marcoExecucao(start, pena, category.fracao, input.detracao, remicao.total)) : null;
  const paroleOk = !!paroleRule && final >= 720;
  const paroleDate = start != null && paroleRule && paroleOk ? attempt(() => marcoExecucao(start, pena, paroleRule.fracao, input.detracao, remicao.total, true)) : null;
  const end = start != null ? addPena(start, pena) - (input.detracao + remicao.total) * 86_400_000 : null;

  const limits = { reduzPelaIdade: idade, violenciaSexualContraMulher: semIdade };
  const prescriptions = {
    abstract: prescricao(highest, { executoria: false, reincidente: false, ...limits }),
    concrete: prescricao(final, { executoria: false, reincidente: false, ...limits }),
    enforcement: prescricao(final, { executoria: true, reincidente: reinc, ...limits }),
  };

  const barred = (title: string) => policy.rules.find((x) => x.title === title)?.state === "vedado";
  const againstWoman = !!traits.woman || !!sel["147-1"] || (["cp129", "cp147"].includes(crimeId) && input.agr.includes("domestica"));
  const noJecrim = againstWoman || !!traits.noJecrim;
  // CP, art. 44, I: no crime culposo a troca cabe seja qual for a pena.
  const substitution = (final <= 1440 || !!traits.culpable) && !violent && !reinc && !traits.noSubstitution && !barred("Substituição") && !(crimeId === "d33" && !sel["d33-4"]);
  const anpp = lowest < 1440 && !violent && !againstWoman && !reinc && !traits.racism && !(highest <= 720 && !noJecrim);
  const institutes: Institute[] = [
    { name: "Transação penal", ok: highest <= 720 && !noJecrim && !reinc, law: "Lei 9.099, art. 76", ref: ref("juizados", "art-76", "Lei 9.099, art. 76"), needs: "pena máxima de até 2 anos, sem condenação anterior à prisão, fora da violência doméstica e dos crimes do ECA e do Estatuto da Pessoa Idosa", term: "transação penal" },
    { name: "Suspensão do processo", ok: lowest <= 360 && !noJecrim && !reinc, law: "Lei 9.099, art. 89", ref: ref("juizados", "art-89", "Lei 9.099, art. 89"), needs: "pena mínima de até 1 ano, sem outra condenação, fora da violência doméstica e dos crimes do ECA e do Estatuto da Pessoa Idosa", term: "Sursis processual" },
    { name: "Acordo de não persecução penal", ok: anpp, ...(traits.racism ? { doubt: "O STF decidiu que o acordo não alcança os crimes de racismo (RHC 222.599)" } : anpp && special && { doubt: "A lei não exclui o crime hediondo pelo nome, mas o Ministério Público pode considerar o acordo insuficiente" }), law: "CPP, art. 28-A", ref: ref("codigo-processo-penal", "art-28-a", "CPP, art. 28-A"), needs: "confissão, pena mínima menor que 4 anos, sem violência ou grave ameaça, não reincidente e sem caber transação", term: "acordo de não persecução penal" },
    { name: "Penas restritivas de direitos", ok: substitution, law: "CP, art. 44", ref: ref("codigo-penal", "art-44", "CP, art. 44"), needs: "pena de até 4 anos, sem violência ou grave ameaça e, em regra, não reincidente em crime doloso" },
    { name: "Suspensão da pena (sursis)", ok: final <= 720 && !substitution && !reinc && !barred("Sursis"), law: "CP, art. 77", ref: ref("codigo-penal", "art-77", "CP, art. 77"), needs: "pena de até 2 anos, não reincidente em crime doloso e quando não cabe a substituição", term: "sursis" },
    { name: "Livramento condicional", ok: paroleOk, law: "CP, art. 83", ref: ref("codigo-penal", "art-83", "CP, art. 83"), needs: "pena de 2 anos ou mais e hipótese sem vedação", term: "livramento condicional" },
    { name: "Saída temporária", ok: !barred("Saída temporária") && !special, ...(policy.classification === "equiparado" && { doubt: "Para crime equiparado a hediondo há divergência; confira a lei e o julgado mais recente" }), law: "LEP, art. 122", ref: ref("lep", "art-122", "LEP, art. 122"), needs: "regime semiaberto, para estudar, em crime sem violência e não hediondo" },
    { name: "Fiança", ok: !barred("Fiança"), ...(traits.judgeBail && { doubt: "Cabe, mas só o juiz concede: o delegado não arbitra fiança neste crime" }), law: highest <= 1440 ? "CPP, art. 322" : "CPP, art. 323", ref: ref("codigo-processo-penal", highest <= 1440 ? "art-322" : "art-323", "CPP, fiança"), needs: "crime afiançável. O delegado arbitra se a pena máxima não passa de 4 anos; acima disso, só o juiz" },
    { name: "Indulto e graça", ok: !barred("Indulto"), law: "Lei 8.072, art. 2º", ref: ref("hediondos", "art-2", "Lei 8.072, art. 2º"), needs: "crime que não seja hediondo nem equiparado, nem tráfico ou associação para o tráfico" },
  ];
  const dutyCrime = !!traits.functional || input.agr.includes("cargo");
  // Lei 13.869, art. 4º, parágrafo único: no abuso de autoridade a perda depende de reincidência no mesmo tipo de crime.
  const always = crime?.law.slug === "tortura" ? "Na tortura, a condenação já traz a perda do cargo (Lei 9.455, art. 1º, § 5º)." : crimeId === "oc2" ? "Na organização criminosa, a condenação definitiva traz a perda do cargo (Lei 12.850, art. 2º, § 6º)." : null;
  const jobLoss = always ? true : traits.abuse ? reinc : dutyCrime ? final >= 360 : final > 1440;
  const jobLossWhy = always ?? (traits.abuse ? "No abuso de autoridade, só na reincidência em crime da mesma lei (Lei 13.869, art. 4º)."
    : dutyCrime ? "Crime com abuso de poder ou violação de dever do cargo: basta pena de 1 ano ou mais." : "Nos demais crimes, só com pena maior que 4 anos.") + (always ? "" : " Precisa estar motivada na sentença.");
  if (["administracao", "justica"].includes(crime?.group ?? "")) rec.note += " No crime contra a administração pública, também depende de reparar o dano (CP, art. 33, § 4º).";

  return {
    crime, min, max, minD, maxD, tipo, reinc, special, policy, causes, chosen, steps: dos.passos, base, second, final, pena, notes, regime, rec, category, parole, paroleRule,
    paroleOk, remicao, progression, paroleDate, end, prescriptions, institutes, lowest, highest, dutyCrime, jobLoss, jobLossWhy, semIdade, imprescriptible: !!traits.racism,
  };
}
export type CaseResult = NonNullable<ReturnType<typeof penalCase>>;

/** Leis que costumam aparecer junto com cada crime, com o motivo. */
export function linkedLaws(crimeId: string, special: boolean): (LawRef & { why: string })[] {
  const link = (slug: string, art: string | undefined, label: string, why: string) => ({ ...ref(slug, art, label), why });
  const own: Record<string, (LawRef & { why: string })[]> = {
    cp121: [link("temporaria", "art-1", "Prisão temporária, art. 1º", "homicídio doloso admite")],
    cp121q: [link("temporaria", "art-1", "Prisão temporária, art. 1º", "homicídio doloso admite")],
    cp129: [link("maria-penha", "art-41", "Maria da Penha, art. 41", "afasta a Lei 9.099"), link("tortura", "art-1", "Tortura, art. 1º", "lesão para obter confissão")],
    cp147: [link("maria-penha", "art-7", "Maria da Penha, art. 7º", "violência psicológica")],
    cp155: [link("codigo-processo-penal", "art-302", "CPP, art. 302", "quando há flagrante")],
    cp157: [link("temporaria", "art-1", "Prisão temporária, art. 1º", "roubo admite"), link("organizacoes", "art-1", "Organizações Criminosas, art. 1º", "grupo estruturado")],
    cp158: [link("temporaria", "art-1", "Prisão temporária, art. 1º", "extorsão admite"), link("organizacoes", "art-1", "Organizações Criminosas, art. 1º", "grupo estruturado")],
    cp171: [link("lavagem", "art-1", "Lavagem de Dinheiro, art. 1º", "esconder o lucro do golpe"), link("idosa", undefined, "Estatuto da Pessoa Idosa", "vítima idosa")],
    cp180: [link("lavagem", "art-1", "Lavagem de Dinheiro, art. 1º", "dar aparência legal ao bem")],
    cp213: [link("maria-penha", "art-7", "Maria da Penha, art. 7º", "violência sexual"), link("temporaria", "art-1", "Prisão temporária, art. 1º", "estupro admite")],
    cp217a: [link("henry-borel", undefined, "Lei Henry Borel", "proteção da criança vítima"), link("eca", undefined, "ECA", "direitos da vítima")],
    cp288: [link("organizacoes", "art-1", "Organizações Criminosas, art. 1º", "exige 4 pessoas e estrutura"), link("antifaccao", undefined, "Lei antifacção", "facções e milícias")],
    cp312: [link("lavagem", "art-1", "Lavagem de Dinheiro, art. 1º", "ocultar o dinheiro desviado")],
    cp317: [link("lavagem", "art-1", "Lavagem de Dinheiro, art. 1º", "ocultar a propina")],
    cp329: [link("uso-forca", undefined, "Uso da Força", "limites da reação policial"), link("abuso", undefined, "Abuso de Autoridade", "ordem ilegal")],
    cp331: [link("abuso", undefined, "Abuso de Autoridade", "limites do agente público")],
    cp333: [link("lavagem", "art-1", "Lavagem de Dinheiro, art. 1º", "ocultar a vantagem")],
    d33: [link("drogas", "art-28", "Lei de Drogas, art. 28", "diferença para o usuário"), link("organizacoes", "art-1", "Organizações Criminosas, art. 1º", "grupo estruturado")],
    a12: [link("armas", "art-14", "Armas, art. 14", "posse em casa ou porte na rua")],
    a14: [link("armas", "art-12", "Armas, art. 12", "porte na rua ou posse em casa")],
    a16: [link("hediondos", "art-1", "Crimes Hediondos, art. 1º", "arma de uso proibido é hediondo")],
  };
  const crime = CRIMES.find((c) => c.id === crimeId);
  const slug = crime?.law.slug;
  const byGroup: Record<string, (LawRef & { why: string })[]> = {
    administracao: [link("codigo-penal", "art-327", "CP, art. 327", "quem é funcionário público"), link("codigo-penal", "art-92", "CP, art. 92", "perda do cargo")],
    justica: ["cp349a", "cp351", "cp352"].includes(crimeId) ? [link("lep", "art-50", "LEP, art. 50", "falta grave do preso"), link("lep", "art-118", "LEP, art. 118", "regressão de regime")] : [link("codigo-processo-penal", "art-28-a", "CPP, art. 28-A", "acordo com o Ministério Público")],
    faccao: [link("organizacoes", "art-1", "Organizações Criminosas, art. 1º", "o que é organização criminosa"), link("antifaccao", "art-2", "Lei antifacção, art. 2º", "facção, milícia e grupo paramilitar"), link("lavagem", "art-1", "Lavagem de Dinheiro, art. 1º", "esconder o lucro do grupo")],
    eca: [link("eca", "art-226", "ECA, art. 226", "sem Juizado Especial"), link("eca", "art-226-a", "ECA, art. 226-A", "aumento por esconder o IP"), link("henry-borel", undefined, "Lei Henry Borel", "proteção da criança vítima")],
    armas: slug === "drogas" ? [link("drogas", "art-40", "Lei de Drogas, art. 40", "causas de aumento"), link("drogas", "art-44", "Lei de Drogas, art. 44", "o que a lei veda")] : [link("armas", "art-20", "Armas, art. 20", "aumento para quem é da segurança")],
    abuso: [link("abuso", "art-1", "Abuso de Autoridade, art. 1º", "finalidade que a lei exige"), link("abuso", "art-4", "Abuso de Autoridade, art. 4º", "perda do cargo")],
    transito: [link("transito", "art-291", "CTB, art. 291", "quando cabe acordo"), link("transito", "art-298", "CTB, art. 298", "agravantes próprias")],
  };
  const extra: Record<string, (LawRef & { why: string })[]> = {
    cp121a: [link("maria-penha", "art-5", "Maria da Penha, art. 5º", "o que é violência doméstica")], cp121b: [link("maria-penha", "art-5", "Maria da Penha, art. 5º", "o que é violência doméstica")],
    cp121f: [link("antifaccao", "art-2", "Lei antifacção, art. 2º", "o que é facção")], cp155f: [link("antifaccao", "art-2", "Lei antifacção, art. 2º", "o que é facção")],
    cp129d: [link("maria-penha", "art-41", "Maria da Penha, art. 41", "afasta a Lei 9.099")], cp147a: [link("maria-penha", "art-7", "Maria da Penha, art. 7º", "violência psicológica")], cp147b: [link("maria-penha", "art-7", "Maria da Penha, art. 7º", "violência psicológica")],
    cp149a: [link("trafico-pessoas", undefined, "Lei do Tráfico de Pessoas", "proteção da vítima")], cp136: [link("tortura", "art-1", "Tortura, art. 1º", "castigo com sofrimento intenso")], cp140: [link("racismo", "art-2-a", "Racismo, art. 2º-A", "injúria racial")],
    cp319a: [link("lep", "art-50", "LEP, art. 50", "falta grave do preso")], cp338a: [link("maria-penha", "art-24-a", "Maria da Penha, art. 24-A", "regra da violência doméstica")],
    mp24a: [link("maria-penha", "art-22", "Maria da Penha, art. 22", "medidas contra o agressor")], in10: [link("interceptacao", "art-1", "Interceptação, art. 1º", "exige ordem do juiz")], cp154a: [link("interceptacao", "art-10", "Interceptação, art. 10", "escuta ilegal")],
    te2: [link("terrorismo", "art-17", "Terrorismo, art. 17", "segue a Lei dos Hediondos")], id102: [link("idosa", "art-95", "Pessoa Idosa, art. 95", "sem imunidade familiar")], ra20: [link("racismo", "art-2-a", "Racismo, art. 2º-A", "injúria racial")], ra2a: [link("racismo", "art-20", "Racismo, art. 20", "ofensa a um grupo")],
  };
  const all = [
    ...(own[crimeId] ?? []), ...(extra[crimeId] ?? []), ...(own[crimeId] ? [] : byGroup[crime?.group ?? ""] ?? []),
    ...(special ? [link("hediondos", "art-1", "Crimes Hediondos, art. 1º", "lista e consequências")] : []),
    ...(crime ? [link("lep", "art-112", "LEP, art. 112", "quanto cumprir para progredir")] : []),
  ];
  // Não aponta para o próprio artigo nem repete.
  return all.filter((l, i) => !(l.slug === slug && l.art === crime?.law.art) && all.findIndex((x) => x.slug === l.slug && x.art === l.art) === i);
}

// ───────── Desafio: perguntas geradas e corrigidas pela própria calculadora ─────────
export type Challenge = { crimeId: string; input: CaseInput; question: string; options: string[]; answer: number; why: string; ref: LawRef };
const pct = (f: Fracao) => (f.den === 100 ? `${f.num}%` : `${f.num}/${f.den}`);
const short = (days: number) => {
  const p = diasParaPena(days);
  return [p.anos && `${p.anos} ${p.anos === 1 ? "ano" : "anos"}`, p.meses && `${p.meses} ${p.meses === 1 ? "mês" : "meses"}`, p.dias && `${p.dias} ${p.dias === 1 ? "dia" : "dias"}`].filter(Boolean).join(", ");
};

export const TOPICS = [
  { kind: 0, label: "Regime inicial", hint: "aberto, semiaberto ou fechado", ref: ref("codigo-penal", "art-33", "CP, art. 33") },
  { kind: 1, label: "Pena-base", hint: "circunstâncias judiciais", ref: ref("codigo-penal", "art-59", "CP, art. 59") },
  { kind: 2, label: "Prescrição", hint: "prazo pela pena máxima", ref: ref("codigo-penal", "art-109", "CP, art. 109") },
  { kind: 3, label: "Acordos e benefícios", hint: "transação, suspensão e ANPP", ref: ref("codigo-processo-penal", "art-28-a", "CPP, art. 28-A") },
  { kind: 4, label: "Progressão de regime", hint: "fração a cumprir", ref: ref("lep", "art-112", "LEP, art. 112") },
];
export function challenge(seed: number, inicio: string, kind = seed % 5): Challenge {
  let state = (seed * 48271 + 11) % 2147483647;
  const roll = (n: number) => { state = (state * 48271) % 2147483647; return state % n; };
  for (let i = 0; i < 8; i++) roll(7);
  const mix = (right: string, wrong: string[]) => {
    const options = [...new Set([right, ...wrong])].slice(0, 4);
    for (let i = options.length - 1; i > 0; i--) { const j = roll(i + 1); [options[i], options[j]] = [options[j]!, options[i]!]; }
    return { options, answer: options.indexOf(right) };
  };
  const pool = CRIMES.filter((c) => (kind !== 0 || c.tipo === "reclusão") && !(c.traits.racism && (kind === 2 || kind === 3)));
  const crime = pool[roll(pool.length)]!;
  const input = newCase(crime.id, inicio);
  const name = crimeName(crime.label);
  const target = crimeRef(crime.id)!;
  if (kind === 0) {
    const r = penalCase(input)!;
    return { crimeId: crime.id, input, question: `Réu primário, com tudo favorável, recebe a pena mínima por ${name.toLowerCase()}: ${short(r.final)}. Qual é o regime inicial?`, ...mix(r.regime.regime, ["Fechado", "Semiaberto", "Aberto"]), why: r.regime.nota, ref: ref("codigo-penal", "art-33", "CP, art. 33") };
  }
  if (kind === 1) {
    const n = 1 + roll(3);
    input.circ = ["culpabilidade", "motivos", "consequencias"].slice(0, n);
    const r = penalCase(input)!;
    const at = (k: number) => short(Math.trunc(r.minD + ((r.maxD - r.minD) * k) / 8));
    return { crimeId: crime.id, input, question: `${name}: pena de ${short(r.minD)} a ${short(r.maxD)}. Com ${n} ${n === 1 ? "circunstância desfavorável" : "circunstâncias desfavoráveis"} e 1/8 do intervalo para cada, qual é a pena-base?`, ...mix(short(r.base), [at(n + 1), at(n - 1), at(n + 2)]), why: `Some ao mínimo ${n}/8 da diferença entre o máximo e o mínimo.`, ref: ref("codigo-penal", "art-59", "CP, art. 59") };
  }
  if (kind === 2) {
    const r = penalCase(input)!;
    const years = (m: number) => `${m / 12} anos`;
    return { crimeId: crime.id, input, question: `Antes da sentença, em quanto tempo prescreve ${name.toLowerCase()}, com pena máxima de ${short(r.maxD)}?`, ...mix(years(r.prescriptions.abstract.meses), [20, 16, 12, 8, 4, 3].map((y) => `${y} anos`).filter((y) => y !== years(r.prescriptions.abstract.meses)).sort((a, b) => Math.abs(parseInt(a) - r.prescriptions.abstract.meses / 12) - Math.abs(parseInt(b) - r.prescriptions.abstract.meses / 12)).slice(0, 3)), why: "Antes da condenação definitiva, o prazo sai da pena máxima, pela tabela do art. 109.", ref: ref("codigo-penal", "art-109", "CP, art. 109") };
  }
  if (kind === 3) {
    const r = penalCase(input)!;
    const drawn = r.institutes[roll(3)]!;
    const it = drawn.doubt ? r.institutes[0]! : drawn;
    return { crimeId: crime.id, input, question: `Réu primário, crime de ${name.toLowerCase()} (pena de ${short(r.minD)} a ${short(r.maxD)}). Cabe ${it.name === "Suspensão do processo" ? "suspensão condicional do processo" : it.name.toLowerCase()}?`, options: ["Sim, em tese", "Não"], answer: it.ok ? 0 : 1, why: `A lei exige ${it.needs}.`, ref: it.ref };
  }
  const r = penalCase(input)!;
  const right = pct(r.category!.fracao);
  return { crimeId: crime.id, input, question: `Réu primário condenado por ${name.toLowerCase()}. Quanto da pena precisa cumprir para progredir de regime?`, ...mix(right, ["1/6", "25%", "70%", "75%"].filter((x) => x !== right).slice(0, 3)), why: `${r.category!.label}.`, ref: target.slug === "lep" ? target : ref("lep", "art-112", "LEP, art. 112") };
}
