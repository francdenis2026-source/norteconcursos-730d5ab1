import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { BookOpen, Info, RotateCcw, Scale, X } from "lucide-react";
import { useAuthStatus } from "@/hooks/useDashboard";
import { useLegalCourses } from "@/lib/legalCourses";
import { supabase } from "@/integrations/supabase/client";
import { acreDateKey } from "@/lib/acreTime";
import {
  CATEGORIAS_PROGRESSAO,
  CRIMES,
  LIVRAMENTO,
  beneficios,
  crimeStudyTarget,
  diasParaPena,
  dosimetria,
  formatBr,
  formatPena,
  marcoExecucao,
  parseDate,
  penaParaDias,
  prescricao,
  regimeInicial,
  remicaoPorBlocos,
  addPena,
  type Fracao,
  type Pena,
} from "@/lib/penalCalc";
import { crimePolicy } from "@/lib/penalPolicy";
import { INITIAL_OFFENDER, recommendedParole, recommendedProgression } from "@/lib/penalOffender";
import { GENERIC_SCENARIO, PENAL_SCENARIOS } from "@/data/penalScenarios";
import { PENAL_CAUSES, TENTATIVA } from "@/data/penalCauses";
import { cn } from "@/lib/utils";
import "@/styles/penal-calculator.css";

export const Route = createFileRoute("/dashboard/calculadora-penal")({
  component: PenalCalculatorPage,
  head: () => ({ meta: [{ title: "Calculadora penal | Norte Concurso" }] }),
});

const VIOLENTOS = ["cp121", "cp121q", "cp129", "cp147", "cp157", "cp158", "cp213", "cp217a", "cp329"];
const GRUPOS = [
  { label: "Código Penal", test: (id: string) => id.startsWith("cp") },
  { label: "Lei de Drogas", test: (id: string) => id.startsWith("d") },
  { label: "Estatuto do Desarmamento", test: (id: string) => id.startsWith("a") },
];
const PLANALTO: Record<string, string> = {
  codigo_penal: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm",
  drogas: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11343.htm",
  armas: "https://www.planalto.gov.br/ccivil_03/leis/2003/l10.826.htm",
  lep: "https://www.planalto.gov.br/ccivil_03/leis/l7210.htm",
};
/** Causas que não se somam entre si (mesmo parágrafo da lei). */
const EXCLUSIVE = [["157-2", "157-2v"], ["157-2a", "157-2b"]];
const fr = (f: Fracao) => `${f.num}/${f.den}`;
const curto = (p: Pena) =>
  [p.anos && `${p.anos}a`, p.meses && `${p.meses}m`, p.dias && `${p.dias}d`].filter(Boolean).join(" ") ||
  "0d";
const pct = (f: Fracao) => (f.den === 100 ? `${f.num}%` : fr(f));
const anosMeses = (meses: number) => {
  const a = Math.floor(meses / 12),
    m = meses % 12;
  return [a && `${a} ${a === 1 ? "ano" : "anos"}`, m && `${m} ${m === 1 ? "mês" : "meses"}`]
    .filter(Boolean)
    .join(" e ");
};

function safe<T>(fn: () => T): T | null {
  try {
    return fn();
  } catch {
    return null;
  }
}

function Key({
  label,
  value,
  onChange,
  max,
  hint,
  lockUp,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  max: number;
  hint: string;
  lockUp?: boolean;
}) {
  return (
    <div className="pcx-key" data-locked={lockUp || undefined}>
      <span className="pcx-key__label" title={hint}>
        {label}
      </span>
      <button type="button" aria-label={`Diminuir ${label}`} onClick={() => onChange(Math.max(0, value - 1))}>
        −
      </button>
      <output aria-live="polite">{value}</output>
      <button type="button" aria-label={`Aumentar ${label}`} disabled={lockUp || value >= max} onClick={() => onChange(Math.min(max, value + 1))}>
        +
      </button>
    </div>
  );
}

function Num({
  label,
  value,
  onChange,
  max = 99999,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  max?: number;
}) {
  return (
    <label className="pcx-num">
      <span>{label}</span>
      <input
        type="number"
        inputMode="numeric"
        min={0}
        max={max}
        value={value}
        onChange={(e) => onChange(Math.min(max, Math.max(0, Math.trunc(Number(e.target.value) || 0))))}
      />
    </label>
  );
}

function PenaField({ label, value, onChange }: { label: string; value: Pena; onChange: (p: Pena) => void }) {
  const set = (k: keyof Pena, max: number) => (e: React.ChangeEvent<HTMLInputElement>) =>
    onChange({ ...value, [k]: Math.min(max, Math.max(0, Math.trunc(Number(e.target.value) || 0))) });
  return (
    <fieldset className="pcx-pena">
      <legend>{label}</legend>
      <input aria-label={`${label}: anos`} type="number" min={0} max={100} value={value.anos} onChange={set("anos", 100)} />
      <i>a</i>
      <input aria-label={`${label}: meses`} type="number" min={0} max={11} value={value.meses} onChange={set("meses", 11)} />
      <i>m</i>
      <input aria-label={`${label}: dias`} type="number" min={0} max={29} value={value.dias} onChange={set("dias", 29)} />
      <i>d</i>
    </fieldset>
  );
}

function LawText({ crimeId }: { crimeId: string }) {
  const { user } = useAuthStatus();
  const target = crimeStudyTarget(crimeId);
  const courses = useLegalCourses(user?.id !== "demo-user" ? user?.id : undefined);
  const course = courses.data?.find((c) => c.slug === target?.slug && !!c.syllabus_topic_id);
  const reading = useQuery({
    queryKey: ["penal-crime-reading", user?.id, course?.id, target?.art],
    enabled: !!course && !!target,
    staleTime: 300_000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("legal_course_units")
        .select("label,body_text")
        .eq("course_id", course!.id)
        .eq("unit_key", target!.art)
        .eq("content_status", "current")
        .abortSignal(AbortSignal.timeout(15_000))
        .maybeSingle();
      if (error) throw error;
      return data as { label: string; body_text: string } | null;
    },
  });
  if (!target) return <p className="pcx-muted">Pena digitada à mão: não há artigo vinculado.</p>;
  const fonte = PLANALTO[target.slug.replace("-", "_")] ?? PLANALTO["codigo_penal"];
  return (
    <>
      {reading.isPending && course ? (
        <p className="pcx-muted">Carregando o texto do artigo…</p>
      ) : reading.data ? (
        <blockquote className="pcx-law">
          <strong>{reading.data.label}</strong>
          {reading.data.body_text.slice(0, 1400)}
          {reading.data.body_text.length > 1400 ? "…" : ""}
        </blockquote>
      ) : (
        <p className="pcx-muted">O texto do artigo fica disponível na Biblioteca de leis.</p>
      )}
      <p className="pcx-links">
        <Link to="/dashboard/leis">
          <BookOpen aria-hidden /> Abrir na Biblioteca de leis
        </Link>
        <a href={fonte} target="_blank" rel="noreferrer">
          Texto compilado no Planalto
        </a>
      </p>
    </>
  );
}

const TABS = [
  { id: "fita", label: "Cálculo" },
  { id: "execucao", label: "Execução" },
  { id: "prescricao", label: "Prescrição" },
  { id: "lei", label: "Lei" },
] as const;

/** O que já integra o tipo e não pode ser contado de novo como circunstância ou agravante (ne bis in idem). */
const ELEMENTARES: Record<string, string> = {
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
};

function PenalCalculatorPage() {
  const [crimeId, setCrimeId] = useState("cp157");
  const [manualMin, setManualMin] = useState<Pena>({ anos: 1, meses: 0, dias: 0 });
  const [manualMax, setManualMax] = useState<Pena>({ anos: 4, meses: 0, dias: 0 });
  const [reinc, setReinc] = useState(false);
  const [especifico, setEspecifico] = useState(false);
  const [circ, setCirc] = useState(0);
  const [agr, setAgr] = useState(0);
  const [atn, setAtn] = useState(0);
  const [sel, setSel] = useState<Record<string, Fracao>>({});
  const [inicio, setInicio] = useState(acreDateKey());
  const [detracao, setDetracao] = useState(0);
  const [blocos, setBlocos] = useState(0);
  const [trabalho, setTrabalho] = useState(0);
  const [concluiu, setConcluiu] = useState(false);
  const [jovemIdoso, setJovemIdoso] = useState(false);
  const [catOverride, setCatOverride] = useState<string | null>(null);
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("fita");

  const crime = CRIMES.find((c) => c.id === crimeId);
  const min = crime?.min ?? manualMin;
  const max = crime?.max ?? manualMax;
  const tipo = crime?.tipo ?? "reclusão";
  /** Causas que tornam a modalidade hedionda (Lei 8.072/1990, art. 1º, I e II, b). */
  const hediondoPorCausa = !!(sel["157-2a"] || sel["157-2b"] || sel["157-2v"] || sel["121-6"]);
  const policy = useMemo(() => {
    const base = crimePolicy(crime ? crimeId : "manual");
    if (!hediondoPorCausa || base.classification === "hediondo") return base;
    const vedar = ["Fiança", "Indulto", "Graça", "Anistia", "Saída temporária"];
    return {
      ...base,
      classification: "hediondo" as const,
      classificationLabel: "Hediondo pela causa de aumento",
      classificationNote:
        "Lei 8.072/1990, art. 1º: o homicídio em atividade de grupo de extermínio e o roubo com arma de fogo ou com restrição de liberdade da vítima são hediondos.",
      rules: base.rules.map((r) =>
        vedar.includes(r.title)
          ? { ...r, state: "vedado" as const, label: "Vedado: crime hediondo", reference: "Lei 8.072/1990, arts. 1º e 2º; LEP, art. 122, § 2º" }
          : r,
      ),
    };
  }, [crime, crimeId, hediondoPorCausa]);
  const special = policy.classification === "hediondo" || policy.classification === "equiparado";
  // 2ª fase: agravantes e atenuantes só mexem na pena enquanto ela está entre o mínimo e o máximo.
  const fase2 = useMemo(() => {
    const lo = safe(() => penaParaDias(min)), hi = safe(() => penaParaDias(max));
    if (lo == null || hi == null) return { agrLock: false, atnLock: false, notes: [] as string[] };
    const base = Math.min(hi, Math.trunc(lo + ((hi - lo) * circ) / 8 + 1e-9));
    const inter = (saldo: number) => Math.trunc((base * (6 + saldo)) / 6 + 1e-9);
    const now = inter(agr - atn);
    const atnLock = now <= lo;
    const agrLock = now >= hi;
    const notes: string[] = [];
    if (atn > 0 && inter(agr - atn) < lo) notes.push("A pena já chegou ao mínimo: atenuantes a mais não reduzem (Súmula 231/STJ).");
    else if (atnLock && atn === 0) notes.push("Pena-base no mínimo legal: uma atenuante não teria efeito aqui (Súmula 231/STJ). Ela só reduz se houver circunstância ou agravante.");
    if (agrLock) notes.push("A pena da 2ª fase já está no máximo legal: novas agravantes não aumentam.");
    if (circ >= 8) notes.push("Com as 8 circunstâncias desfavoráveis a pena-base chega ao máximo.");
    return { agrLock, atnLock, notes };
  }, [min, max, circ, agr, atn]);
  const scenario = PENAL_SCENARIOS[crimeId] ?? GENERIC_SCENARIO;
  const causes = useMemo(() => [...(PENAL_CAUSES[crimeId] ?? []), TENTATIVA], [crimeId]);
  const aum = useMemo(() => causes.filter((c) => c.kind === "up" && sel[c.id]).map((c) => sel[c.id]!), [causes, sel]);
  const dim = useMemo(() => causes.filter((c) => c.kind === "down" && sel[c.id]).map((c) => sel[c.id]!), [causes, sel]);
  const toggleCause = (id: string, f: Fracao) => {
    setCatOverride(null);
    setSel((cur) => {
      const next = { ...cur };
      if (next[id] && next[id]!.num === f.num && next[id]!.den === f.den) delete next[id];
      else {
        next[id] = f;
        // Causas do mesmo parágrafo contam uma vez só (CP, art. 68, parágrafo único).
        for (const group of EXCLUSIVE) if (group.includes(id)) for (const other of group) if (other !== id) delete next[other];
      }
      return next;
    });
  };

  const r = useMemo(() => {
    const dos = safe(() =>
      dosimetria({
        min,
        max,
        circunstanciasNegativas: circ,
        fracaoCircunstancia: { num: 1, den: 8 },
        agravantes: agr,
        atenuantes: atn,
        fracaoAgravanteAtenuante: { num: 1, den: 6 },
        aumentos: aum,
        diminuicoes: dim,
      }),
    );
    if (!dos) return null;
    const final = dos.final;
    const pena = diasParaPena(final);
    const regime = regimeInicial(final, reinc, tipo, circ === 0);
    const violento = VIOLENTOS.includes(crimeId);
    const benef = beneficios(final, violento);
    const profile = {
      ...INITIAL_OFFENDER,
      kind: reinc ? ("recurrent" as const) : ("primary" as const),
      previousIntent: reinc ? ("intentional" as const) : ("unknown" as const),
      specificSpecial: reinc && especifico,
      record: reinc ? ("unknown" as const) : ("good" as const),
    };
    const rec = recommendedProgression(policy, profile);
    const catId = catOverride ?? (rec.id === "manual" ? "base" : rec.id);
    const cat = CATEGORIAS_PROGRESSAO.find((c) => c.id === catId) ?? CATEGORIAS_PROGRESSAO[0]!;
    const parole = cat.livramentoVedado
      ? { id: "vedado", note: "A própria hipótese do art. 112 veda o livramento condicional." }
      : recommendedParole(policy, profile, cat.id);
    const liv = LIVRAMENTO.find((l) => l.id === parole.id);
    const rem = remicaoPorBlocos(blocos, trabalho, concluiu);
    const start = safe(() => parseDate(inicio));
    const prog = start != null ? safe(() => marcoExecucao(start, pena, cat.fracao, detracao, rem.total)) : null;
    const livr =
      start != null && liv ? safe(() => marcoExecucao(start, pena, liv.fracao, detracao, rem.total, true)) : null;
    const fim = start != null ? addPena(start, pena) - (detracao + rem.total) * 86_400_000 : null;
    const presAbs = prescricao(penaParaDias(max), {
      executoria: false,
      reincidente: false,
      reduzPelaIdade: jovemIdoso,
      violenciaSexualContraMulher: crimeId === "cp213",
    });
    const presConc = prescricao(final, {
      executoria: false,
      reincidente: false,
      reduzPelaIdade: jovemIdoso,
      violenciaSexualContraMulher: crimeId === "cp213",
    });
    const presExe = prescricao(final, {
      executoria: true,
      reincidente: reinc,
      reduzPelaIdade: jovemIdoso,
      violenciaSexualContraMulher: crimeId === "cp213",
    });
    const minD = penaParaDias(min),
      maxD = penaParaDias(max);
    const vedado = (t: string) => policy.rules.find((x) => x.title === t)?.state === "vedado";
    const mulher = !!sel["147-1"];
    const substOk = final <= 1440 && !violento && !vedado("Substituição");
    const livOk = !!liv && final >= 720;
    const institutos = [
      { nome: "Transação penal", ok: maxD <= 720 && !mulher, ref: "Lei 9.099/1995, arts. 61 e 76", por: "infração de menor potencial ofensivo: pena máxima de até 2 anos" },
      { nome: "Suspensão condicional do processo", ok: minD <= 360 && !mulher, ref: "Lei 9.099/1995, art. 89", por: "pena mínima de até 1 ano" },
      { nome: "Acordo de não persecução penal", ok: minD < 1440 && !violento && !mulher, ref: "CPP, art. 28-A", por: "pena mínima inferior a 4 anos e sem violência ou grave ameaça" },
      { nome: "Substituição por penas restritivas", ok: substOk, ref: "CP, art. 44", por: "pena de até 4 anos, sem violência ou grave ameaça" },
      { nome: "Sursis (suspensão da pena)", ok: final <= 720 && !substOk && !vedado("Sursis"), ref: "CP, art. 77", por: "pena de até 2 anos quando não cabe a substituição" },
      { nome: "Livramento condicional", ok: livOk, ref: "CP, art. 83", por: "pena de 2 anos ou mais, sem vedação legal" },
      { nome: "Saída temporária", ok: !vedado("Saída temporária"), ref: "LEP, arts. 122 e 123", por: "regime semiaberto, sem violência ou grave ameaça e sem hediondez" },
      { nome: "Fiança", ok: !vedado("Fiança"), ref: "CPP, arts. 322 a 324", por: "crime afiançável" },
      { nome: "Indulto, graça e anistia", ok: !vedado("Indulto"), ref: "CF, art. 5º, XLIII; Lei 8.072/1990, art. 2º", por: "não é hediondo nem equiparado" },
    ];
    return {
      institutos, livOk,
      dos, final, pena, regime, benef, rec, cat, parole, liv, rem, prog, livr, fim, presAbs, presConc, presExe,
    };
  }, [min, max, circ, agr, atn, aum, dim, sel, reinc, especifico, tipo, crimeId, policy, catOverride, blocos, trabalho, concluiu, inicio, detracao, jovemIdoso]);

  const limpar = () => {
    setCirc(0);
    setAgr(0);
    setAtn(0);
    setSel({});
    setDetracao(0);
    setBlocos(0);
    setTrabalho(0);
    setConcluiu(false);
    setCatOverride(null);
  };
  const trocarCrime = (id: string) => {
    setCrimeId(id);
    setSel({});
    setCirc(0);
    setAgr(0);
    setAtn(0);
    setEspecifico(false);
    setCatOverride(null);
  };

  return (
    <div className="pcx">
      <header className="pcx-bar">
        <Scale aria-hidden className="pcx-bar__icon" />
        <div className="pcx-bar__title">
          <h1>Calculadora penal</h1>
          <p>Dosimetria, regime, execução e prescrição em tempo real</p>
        </div>
        <span className="pcx-bar__src" title="Penas e frações conferidas no texto compilado da Biblioteca de leis">
          Leis conferidas · CP, LEP, Drogas e Armas · Lei 15.397/2026
        </span>
      </header>

      <div className="pcx-body">
        {/* ───────── Aparelho: visor + teclado ───────── */}
        <section className="pcx-device" aria-label="Calculadora">
          <div className="pcx-screen" aria-live="polite">
            <div className="pcx-screen__top">
              <span>{crime ? crime.label.replace(/\s*\(.*\)$/, "") : "Pena manual"}</span>
              <span className={cn("pcx-tag", special && "pcx-tag--red")}>{policy.classificationLabel}</span>
            </div>
            <div className="pcx-screen__main">
              <small>Pena final</small>
              <strong>{r ? curto(r.pena) : "Erro"}</strong>
            </div>
            <div className="pcx-screen__row">
              <span>
                <small>Regime</small>
                {r?.regime.regime ?? "—"}
              </span>
              <span>
                <small>Progressão</small>
                {r?.prog ? formatBr(r.prog.data) : "—"}
              </span>
              <span>
                <small>Livramento</small>
                {r ? (r.livOk && r.livr ? formatBr(r.livr.data) : "Não cabe") : "—"}
              </span>
            </div>
            <div className="pcx-screen__foot">
              Prevista: {curto(min)} a {curto(max)} · {tipo}
            </div>
          </div>

          <div className="pcx-pad">
            <label className="pcx-select">
              <span>Crime</span>
              <select value={crimeId} onChange={(e) => trocarCrime(e.target.value)}>
                {GRUPOS.map((g) => (
                  <optgroup key={g.label} label={g.label}>
                    {CRIMES.filter((c) => g.test(c.id)).map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
                <option value="manual">Digitar a pena prevista</option>
              </select>
            </label>
            {!crime && (
              <div className="pcx-manual">
                <PenaField label="Mínima" value={manualMin} onChange={setManualMin} />
                <PenaField label="Máxima" value={manualMax} onChange={setManualMax} />
              </div>
            )}

            <div className="pcx-toggle" role="radiogroup" aria-label="Antecedentes">
              <button type="button" role="radio" aria-checked={!reinc} onClick={() => { setReinc(false); setCatOverride(null); }}>
                Primário
              </button>
              <button type="button" role="radio" aria-checked={reinc} onClick={() => { setReinc(true); setCatOverride(null); }}>
                Reincidente
              </button>
            </div>
            {reinc && special && (
              <label className="pcx-check">
                <input type="checkbox" checked={especifico} onChange={(e) => { setEspecifico(e.target.checked); setCatOverride(null); }} />
                Reincidente específico em hediondo ou equiparado
              </label>
            )}

            <div className="pcx-keys">
              <Key label="Circunstâncias (art. 59)" value={circ} onChange={setCirc} max={8} hint="Cada circunstância judicial desfavorável soma 1/8 do intervalo entre a mínima e a máxima." />
              <Key label="Agravantes" value={agr} onChange={setAgr} max={9} lockUp={fase2.agrLock} hint="Cada agravante soma 1/6 da pena-base (arts. 61 e 62)." />
              <Key label="Atenuantes" value={atn} onChange={setAtn} max={9} lockUp={fase2.atnLock} hint="Cada atenuante reduz 1/6 da pena-base (arts. 65 e 66). Súmula 231/STJ: não fica abaixo do mínimo." />
            </div>
            <div className="pcx-fase2" aria-live="polite">
              {fase2.notes.map((n) => <p key={n}><Info aria-hidden="true" /> {n}</p>)}
              {ELEMENTARES[crimeId] && (
                <p className="pcx-fase2__muted">
                  <Info aria-hidden="true" /> Não conte como circunstância ou agravante {ELEMENTARES[crimeId]}: isso já faz parte deste crime.
                </p>
              )}
            </div>

            <div className="pcx-causes">
              {(["up", "down"] as const).filter((k) => causes.some((c) => c.kind === k)).map((kind) => (
                <div key={kind} className="pcx-causes__group">
                  <span className="pcx-causes__title">{kind === "up" ? "Causas de aumento (3ª fase)" : "Causas de diminuição (3ª fase)"}</span>
                  {(
                    causes
                      .filter((c) => c.kind === kind)
                      .map((c) => (
                        <div key={c.id} className={cn("pcx-cause", sel[c.id] && "is-on")}>
                          <span className="pcx-cause__txt">
                            <b>{c.label}</b>
                            <small>{c.ref}</small>
                          </span>
                          <span className="pcx-cause__ops">
                            {c.options.map((f) => (
                              <button
                                key={fr(f)}
                                type="button"
                                className={cn("pcx-op", kind === "up" ? "pcx-op--up" : "pcx-op--down")}
                                aria-pressed={!!sel[c.id] && sel[c.id]!.num === f.num && sel[c.id]!.den === f.den}
                                onClick={() => toggleCause(c.id, f)}
                              >
                                {f.num === f.den ? "×2" : `${kind === "up" ? "+" : "−"}${fr(f)}`}
                              </button>
                            ))}
                          </span>
                        </div>
                      ))
                  )}
                </div>
              ))}
            </div>
            <button type="button" className="pcx-clear" onClick={limpar}>
              <RotateCcw aria-hidden /> Limpar
            </button>
          </div>
        </section>

        {/* ───────── Painel: exemplo + abas ───────── */}
        <section className="pcx-panel" aria-label="Análise">
          <details className="pcx-example" open>
            <summary>
              <Info aria-hidden /> Exemplo do dia a dia
            </summary>
            <p>{scenario.story}</p>
            {r && (
              <p className="pcx-example__calc">
                Com os dados digitados, <b>{scenario.who}</b> receberia <b>{formatPena(r.pena)}</b>, começaria no regime{" "}
                <b>{r.regime.regime.toLowerCase()}</b>
                {r.prog && !r.prog.jaCumprido ? (
                  <>
                    {" "}e poderia pedir a progressão a partir de <b>{formatBr(r.prog.data)}</b>, após cumprir{" "}
                    {pct(r.cat.fracao)} da pena
                  </>
                ) : null}
                .
              </p>
            )}
            <p className="pcx-example__key">
              <b>Na prova:</b> {scenario.key}
            </p>
            {scenario.update && <p className="pcx-example__upd">Atualização: {scenario.update}</p>}
          </details>

          <div className="pcx-tabs" role="tablist" aria-label="Detalhes do cálculo">
            {TABS.map((t) => (
              <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}>
                {t.label}
              </button>
            ))}
          </div>

          <div className="pcx-tabpanel" role="tabpanel">
            {!r ? (
              <p className="pcx-muted">Confira a pena mínima e a máxima: a mínima precisa ser maior que zero e menor que a máxima.</p>
            ) : tab === "fita" ? (
              <>
                <ol className="pcx-tape">
                  <li>
                    <span>Pena prevista</span>
                    <b>{curto(min)} a {curto(max)}</b>
                  </li>
                  {r.dos.passos.map((p, i) => (
                    <li key={i} title={p.explicacao}>
                      <span>{p.fase}</span>
                      <b>{curto(diasParaPena(p.dias))}</b>
                    </li>
                  ))}
                  <li className="pcx-tape__total">
                    <span>Pena final</span>
                    <b>{formatPena(r.pena)}</b>
                  </li>
                </ol>
                <details className="pcx-i">
                  <summary>(i) Regime inicial: {r.regime.regime}</summary>
                  <p>{r.regime.nota}</p>
                </details>
                <div className="pcx-inst">
                  <span className="pcx-causes__title">Benefícios que cabem neste caso</span>
                  {r.institutos.some((i) => i.ok) ? (
                    <div className="pcx-inst__list">
                      {r.institutos.filter((i) => i.ok).map((i) => (
                        <span key={i.nome} className="pcx-inst__ok" title={`${i.ref}: ${i.por}`}>
                          {i.nome} <small>{i.ref}</small>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="pcx-muted">Nenhum benefício cabe com esta pena e este crime.</p>
                  )}
                  {r.institutos.some((i) => !i.ok) && (
                    <details className="pcx-i">
                      <summary>(i) Não cabem ({r.institutos.filter((i) => !i.ok).length})</summary>
                      <ul>
                        {r.institutos.filter((i) => !i.ok).map((i) => (
                          <li key={i.nome}>
                            <b>{i.nome}:</b> exige {i.por}. <small>{i.ref}</small>
                          </li>
                        ))}
                      </ul>
                      {r.benef.map((b) => (
                        <p key={b}>{b}</p>
                      ))}
                    </details>
                  )}
                </div>
              </>
            ) : tab === "execucao" ? (
              <>
                <div className="pcx-grid">
                  <label className="pcx-num">
                    <span>Início do cumprimento</span>
                    <input type="date" value={inicio} onChange={(e) => setInicio(e.target.value)} />
                  </label>
                  <Num label="Detração (dias presos antes)" value={detracao} onChange={setDetracao} />
                  <Num label="Dias trabalhados" value={trabalho} onChange={setTrabalho} />
                  <Num label="Blocos de 12h de estudo" value={blocos} onChange={setBlocos} />
                </div>
                <label className="pcx-check">
                  <input type="checkbox" checked={concluiu} onChange={(e) => setConcluiu(e.target.checked)} />
                  Concluiu ensino fundamental, médio ou superior (+1/3 da remição por estudo)
                </label>
                <label className="pcx-select">
                  <span>Hipótese do art. 112 da LEP</span>
                  <select value={r.cat.id} onChange={(e) => setCatOverride(e.target.value)}>
                    {CATEGORIAS_PROGRESSAO.map((c) => (
                      <option key={c.id} value={c.id}>
                        {pct(c.fracao)} · {c.label}
                      </option>
                    ))}
                  </select>
                </label>
                <ol className="pcx-tape">
                  <li>
                    <span>Remição (3 dias de trabalho = 1 dia; 12h de estudo = 1 dia)</span>
                    <b>{r.rem.total} dias</b>
                  </li>
                  <li>
                    <span>Progressão · {pct(r.cat.fracao)}</span>
                    <b>{r.prog ? (r.prog.jaCumprido ? "Já cumprida" : formatBr(r.prog.data)) : "—"}</b>
                  </li>
                  <li>
                    <span>Livramento condicional{r.liv ? ` · mais de ${fr(r.liv.fracao)}` : ""}</span>
                    <b>{r.livOk && r.livr ? (r.livr.jaCumprido ? "Já cumprido" : formatBr(r.livr.data)) : "Não cabe"}</b>
                  </li>
                  <li className="pcx-tape__total">
                    <span>Término estimado da pena</span>
                    <b>{r.fim != null ? formatBr(r.fim) : "—"}</b>
                  </li>
                </ol>
                <details className="pcx-i">
                  <summary>(i) Por que esta fração?</summary>
                  <p>{r.rec.note}</p>
                  <p>{r.parole.note}</p>
                  <p>Boa conduta carcerária é sempre exigida (LEP, art. 112, § 1º). Limite de cumprimento: 40 anos (CP, art. 75).</p>
                </details>
              </>
            ) : tab === "prescricao" ? (
              <>
                <label className="pcx-check">
                  <input type="checkbox" checked={jovemIdoso} onChange={(e) => setJovemIdoso(e.target.checked)} />
                  Menor de 21 anos no fato ou maior de 70 na sentença (prazo pela metade, art. 115)
                </label>
                <ol className="pcx-tape">
                  <li>
                    <span>Em abstrato · pela pena máxima ({curto(max)})</span>
                    <b>{anosMeses(r.presAbs.meses)}</b>
                  </li>
                  <li>
                    <span>Retroativa ou superveniente · pela pena aplicada</span>
                    <b>{anosMeses(r.presConc.meses)}</b>
                  </li>
                  <li className="pcx-tape__total">
                    <span>Executória{reinc ? " · reincidente (+1/3)" : ""}</span>
                    <b>{anosMeses(r.presExe.meses)}</b>
                  </li>
                </ol>
                <details className="pcx-i">
                  <summary>(i) Como ler a tabela do art. 109</summary>
                  <p>Mais de 12 anos: 20 · mais de 8 até 12: 16 · mais de 4 até 8: 12 · mais de 2 até 4: 8 · de 1 até 2: 4 · menos de 1 ano: 3 anos.</p>
                  {r.presExe.notas.slice(1).map((n) => (
                    <p key={n}>{n}</p>
                  ))}
                  <p>Não estão simuladas as causas de interrupção e suspensão (arts. 116 e 117).</p>
                </details>
              </>
            ) : (
              <>
                <LawText crimeId={crimeId} />
                <details className="pcx-i">
                  <summary>(i) Vedações e benefícios deste crime</summary>
                  <p>{policy.classificationNote}</p>
                  <ul>
                    {policy.rules.map((rule) => (
                      <li key={rule.title}>
                        <b>{rule.title}:</b> {rule.label}. <small>{rule.reference}</small>
                      </li>
                    ))}
                  </ul>
                </details>
                <p className="pcx-links">
                  <a href={PLANALTO["lep"]} target="_blank" rel="noreferrer">
                    LEP (execução penal) no Planalto
                  </a>
                </p>
              </>
            )}
          </div>
          <p className="pcx-note">
            Simulação para estudo: usa os critérios usuais (1/8 por circunstância e 1/6 por agravante ou atenuante) e não substitui o cálculo do juízo.
          </p>
        </section>
      </div>
    </div>
  );
}
