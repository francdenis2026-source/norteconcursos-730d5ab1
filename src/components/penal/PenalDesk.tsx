import * as React from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Baby, BadgeAlert, BookOpenText, Car, Check, ChevronDown, ChevronRight, Crosshair, Gavel, HandCoins, HeartCrack, Info, Landmark, ListChecks, Lock, Network,
  PanelRightClose, PanelRightOpen, PawPrint, PencilLine, Phone, Pill, RotateCcw, ScrollText, ShieldCheck, Shuffle, SearchX, Stamp, UserX, Users, Wallet, X, type LucideIcon,
} from "lucide-react";
import { Finder } from "@/components/exam-board/ExamParts";
import { RailHead, useRail } from "@/components/library/RailHead";
import { CrimeGuide, GuideButton, crimeScene } from "@/components/penal/CrimeGuide";
import { crimeTraits } from "@/lib/penalPolicy";
import { GlossaryText, TermTip } from "@/components/library/GlossaryText";
import { PenalGuide } from "@/components/penal/PenalGuide";
import { CrimeLaw } from "@/components/penal/CrimeLaw";
import { RefLink } from "@/components/penal/RefLink";
import { acreDateKey } from "@/lib/acreTime";
import { CATEGORIAS_PROGRESSAO, CRIMES, diasParaPena, formatBr, formatPena, type Fracao, type Pena } from "@/lib/penalCalc";
import {
  AGRAVANTES, ATENUANTES, TOPICS, CIRCUNSTANCIAS, CRIME_GROUPS, ELEMENTARES, LEP_TOPICS, challenge, crimeName, crimeRef, newCase, penalCase, toggleCause,
  type CaseInput, type CaseResult, type LawRef, type Mark,
} from "@/lib/penalCase";
import "@/styles/library-explorer.css";
import "@/styles/exam-desk.css";
import "@/styles/exam-board.css";
import "@/styles/penal-desk.css";

const VIEWS = [
  { id: "pena", label: "Pena" },
  { id: "beneficios", label: "Benefícios" },
  { id: "execucao", label: "Execução" },
  { id: "prescricao", label: "Prescrição" },
  { id: "lei", label: "Lei" },
  { id: "guia", label: "Guia" },
  { id: "desafio", label: "Desafio" },
] as const;
type View = (typeof VIEWS)[number]["id"];
const ICONS: Record<string, LucideIcon> = {
  pessoa: UserX, patrimonio: Wallet, dignidade: HeartCrack, administracao: Landmark, justica: Gavel, faccao: Network, eca: Baby, protecao: ShieldCheck, armas: Crosshair, fe: Stamp, abuso: BadgeAlert, transito: Car, outras: ScrollText,
  d33: Pill, d34: Pill, d35: Pill, d36: Pill, d37: Pill, d38: Pill, d39: Pill, cp288: Users, cp317: HandCoins, cp333: HandCoins, cp316: HandCoins, lv1: HandCoins, in10: Phone, am32: PawPrint, am32c: PawPrint,
};
const fold = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const short = (p: Pena) => [p.anos && `${p.anos}a`, p.meses && `${p.meses}m`, p.dias && `${p.dias}d`].filter(Boolean).join(" ") || "0d";
/** Faixa curta: "6–20a", "3m–1a". */
const span = (a: Pena, b: Pena) => `${a.anos && b.anos && !a.meses && !a.dias ? a.anos : short(a)}–${short(b)}`;
const range = (a: Pena, b: Pena) => {
  const one = (p: Pena) => [p.anos && `${p.anos} ${p.anos === 1 ? "ano" : "anos"}`, p.meses && `${p.meses} ${p.meses === 1 ? "mês" : "meses"}`, p.dias && `${p.dias} dias`].filter(Boolean).join(" e ");
  return `${one(a)} a ${one(b)}`;
};
const pct = (f: Fracao) => (f.den === 100 ? `${f.num}%` : `${f.num}/${f.den}`);
const months = (n: number) => {
  const a = Math.floor(n / 12), m = n % 12;
  return [a && `${a} ${a === 1 ? "ano" : "anos"}`, m && `${m} ${m === 1 ? "mês" : "meses"}`].filter(Boolean).join(" e ");
};
function GroupHead({ title, count, open, holds, locked, onToggle }: { title: string; count: number; open: boolean; holds: boolean; locked: boolean; onToggle: () => void }) {
  return (
    <h3 className="eb-group pn-group">
      <button type="button" aria-expanded={open} disabled={locked} data-holds={holds && !open ? "" : undefined} title={title} onClick={onToggle}><span>{title}</span><small>{count}</small><ChevronDown aria-hidden="true" /></button>
    </h3>
  );
}
const groupOf = (id: string) => CRIME_GROUPS.find((g) => (g.crimes as readonly string[]).includes(id));

const CP = (n: string): LawRef => ({ slug: "codigo-penal", art: `art-${n}`, label: `CP, art. ${n}` });
const LEP = (n: string): LawRef => ({ slug: "lep", art: `art-${n}`, label: `LEP, art. ${n}` });

/** Calculadora penal: escolha o crime, marque o que aconteceu e veja a pena mudar fase a fase. */
export function PenalDesk() {
  const [input, setInput] = React.useState<CaseInput>(() => newCase("cp157", acreDateKey()));
  const [view, setView] = React.useState<View>("pena");
  const [phase, setPhase] = React.useState(0);
  const [query, setQuery] = React.useState("");
  const [openGroup, setOpenGroup] = React.useState<string | null>(() => groupOf("cp157")?.id ?? null);
  const [step, setStep] = React.useState<"rail" | "detail">("detail");
  const [guide, setGuide] = React.useState(false);
  const closeGuide = React.useCallback(() => setGuide(false), []);
  const rail = useRail("penal");
  const side = useRail("penal-resultado");
  const r = React.useMemo(() => penalCase(input), [input]);
  const set = (patch: Partial<CaseInput>) => setInput((c) => ({ ...c, ...patch }));
  const choose = (id: string) => { setInput((c) => ({ ...newCase(id, c.inicio) })); setOpenGroup(groupOf(id)?.id ?? null); setPhase(0); setStep("detail"); if (view === "desafio" || view === "guia") setView("pena"); };
  const crime = CRIMES.find((c) => c.id === input.crimeId);
  const law = crimeRef(input.crimeId);
  const q = fold(query.trim());
  const groups = CRIME_GROUPS.map((g) => ({ ...g, rows: g.crimes.map((id) => CRIMES.find((c) => c.id === id)!).filter((c) => fold(`${c.label} ${g.title}`).includes(q)) })).filter((g) => g.rows.length);
  const lep = LEP_TOPICS.filter((t) => fold(`${t.name} LEP ${t.label} Lei de Execução Penal`).includes(q));
  const shows = (id: string) => !!q || openGroup === id;
  const flip = (key: "circ" | "agr" | "atn", id: string) => setInput((c) => ({
    ...c, [key]: c[key].includes(id) ? c[key].filter((x) => x !== id) : [...c[key], id],
    ...(id === "reincidencia" ? { categoria: null, especifico: false } : {}),
  }));
  const reinc = input.agr.includes("reincidencia");
  const shut = side.mini || view === "desafio" || view === "guia";
  const touched = input.circ.length + input.agr.length + input.atn.length + Object.keys(input.causes).length > 0;
  const foldButton = (
    <button type="button" className="eb-fold" aria-expanded={!side.mini} aria-label={side.mini ? "Abrir painel: resultado" : "Recolher painel: resultado"} title={side.mini ? "Abrir resultado" : "Recolher resultado"} onClick={side.toggle}>
      {side.mini ? <PanelRightOpen aria-hidden="true" /> : <PanelRightClose aria-hidden="true" />}
    </button>
  );

  return (
    <section className="lx sd eb pn" data-step={step} data-view={view} data-rail={rail.mini ? "mini" : undefined} aria-label="Calculadora penal">
      <header className="lx-bar">
        <h1>Calculadora penal</h1>
        <nav className="lx-tabs" aria-label="Partes do cálculo">
          {VIEWS.map((v) => <button key={v.id} type="button" aria-current={view === v.id ? "page" : undefined} onClick={() => { setView(v.id); setStep("detail"); }}>{v.label}</button>)}
        </nav>
        <Finder value={query} onChange={(v) => { setQuery(v); if (v) { setStep("rail"); if (rail.mini) rail.toggle(); } }} placeholder="Buscar crime ou artigo" />
      </header>

      <div className="lx-body">
        <nav className="lx-rail" aria-label="Crimes">
          <RailHead title="Crimes" mini={rail.mini} onToggle={rail.toggle} />
          <div className="lx-rail__scroll">
            {groups.map((g) => (
              <section key={g.id} data-bloco={g.bloco}>
                <GroupHead title={g.title} count={g.rows.length} open={shows(g.id)} holds={g.id === groupOf(input.crimeId)?.id} locked={!!q} onToggle={() => setOpenGroup((c) => (c === g.id ? null : g.id))} />
                <ul hidden={!shows(g.id)}>
                  {g.rows.map((c) => {
                    const Icon = ICONS[c.id] ?? ICONS[g.id]!;
                    return (
                      <li key={c.id}>
                        <button type="button" aria-current={input.crimeId === c.id ? "true" : undefined} title={c.label} onClick={() => choose(c.id)}>
                          <Icon aria-hidden="true" /><span>{crimeName(c.label)}</span><small>{span(c.min, c.max)}</small>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
            {lep.length > 0 && (
              <section data-bloco="juridicos">
                <GroupHead title="Lei de Execução Penal" count={lep.length} open={shows("lep")} holds={false} locked={!!q} onToggle={() => setOpenGroup((c) => (c === "lep" ? null : "lep"))} />
                <div hidden={!shows("lep")} className="pn-lep">
                  {!q && <p>A LEP não cria crimes. Ela diz como a pena é cumprida, em qualquer crime.</p>}
                  <ul>{lep.map((t) => <li key={t.art}><RefLink to={t}><Lock aria-hidden="true" /><span>{t.name}</span><small>{t.label}</small></RefLink></li>)}</ul>
                </div>
              </section>
            )}
            {!groups.length && !lep.length && <p className="pn-none"><SearchX aria-hidden="true" /> Nenhum crime com “{query.trim()}”. Use a pena digitada.</p>}
            <ul className="pn-manual"><li>
              <button type="button" aria-current={!crime ? "true" : undefined} title="Digitar a pena de outro crime" onClick={() => choose("manual")}><PencilLine aria-hidden="true" /><span>Outro crime</span><small>digitar</small></button>
            </li></ul>
          </div>
          <footer><span>{CRIMES.length} crimes, com as leis de 2026</span></footer>
        </nav>

        <div className="lx-main" data-bloco={groupOf(input.crimeId)?.bloco ?? "juridicos"}>
          <button type="button" className="lx-back" onClick={() => setStep("rail")}><ArrowLeft aria-hidden="true" /> Trocar de crime</button>
          {view === "desafio" ? <Quiz inicio={input.inicio} onOpen={(c) => { setInput(c); setPhase(0); setView("pena"); }} /> : view === "guia" ? <PenalGuide r={r} /> : (
            <div className="pn-split" data-side={shut ? "shut" : undefined}>
              <section className="pn-case" aria-label="Caso">
                <header className="eb-head">
                  <div>
                    <h2>{crime ? crimeName(crime.label) : "Outro crime"}{r?.special && <em className="pn-tag"><TermTip term={r.policy.classification === "equiparado" ? "equiparado a hediondo" : "crime hediondo"}>{r.policy.classificationLabel}</TermTip></em>}</h2>
                    <p>{crime && r ? <>{law?.label}. <TermTip>{r.tipo === "reclusão" ? "Reclusão" : "Detenção"}</TermTip> de {range(r.min, r.max)}.</> : "Digite a pena mínima e a máxima previstas na lei."}</p>
                  </div>
                  <div className="lx-acts">
                    {crime && <GuideButton open={guide} onClick={() => setGuide((v) => !v)} />}
                    {law && <Link to="/dashboard/legal-course/$slug" params={{ slug: law.slug }} search={{ art: law.art } as never} title="Ler o artigo na Biblioteca de leis"><BookOpenText aria-hidden="true" /> Ler o artigo</Link>}
                    {law && <Link to="/dashboard/question-trainer" search={{ law: law.slug, go: "1", reinforce: "1" }} title="Treinar questões desta lei"><ListChecks aria-hidden="true" /> Questões</Link>}
                  </div>
                  {side.mini && foldButton}
                </header>
                {guide && crime && <CrimeGuide crimeId={input.crimeId} today={input.inicio} onClose={closeGuide} />}
                {!crime && <div className="pn-range"><Years label="Pena mínima" value={input.manualMin} onChange={(manualMin) => set({ manualMin })} /><Years label="Pena máxima" value={input.manualMax} onChange={(manualMax) => set({ manualMax })} /></div>}
                {!r ? <p className="eb-empty" role="alert">Confira a pena: a mínima precisa ser maior que zero e não pode passar da máxima.</p>
                  : view === "pena" ? (
                    <>
                      <Verdict r={r} input={input} onReinc={() => flip("agr", "reincidencia")} />
                      <div className="pn-phases" role="tablist" aria-label="Fases do cálculo da pena">
                        {[
                          { t: "1ª fase", s: "Circunstâncias", v: r.base, n: input.circ.length },
                          { t: "2ª fase", s: "Agravar e atenuar", v: r.second, n: input.agr.length + input.atn.length },
                          { t: "3ª fase", s: "Causas", v: r.final, n: r.chosen.length },
                        ].map((p, i) => (
                          <button key={p.t} type="button" role="tab" aria-selected={phase === i} onClick={() => setPhase(i)}>
                            <span><b>{p.t}</b><small>{p.s}</small></span><strong>{short(diasParaPena(p.v))}</strong>{p.n > 0 && <i>{p.n}</i>}
                          </button>
                        ))}
                      </div>
                      <div className="pn-scroll" role="tabpanel" aria-label={`${phase + 1}ª fase`}>
                        {phase === 0 && <>
                          <p className="pn-lead">Marque as <TermTip>circunstâncias judiciais</TermTip> que pesam contra o réu. Cada uma soma 1/8 da distância entre a mínima e a máxima. <RefLink to={CP("59")} /></p>
                          <Marks rows={CIRCUNSTANCIAS} on={input.circ} onFlip={(id) => flip("circ", id)} />
                        </>}
                        {phase === 1 && <>
                          <p className="pn-lead">Cada item vale 1/6 da <TermTip>pena-base</TermTip>, e a pena não sai dos limites da lei. <RefLink to={CP("61")} /> <RefLink to={CP("65")} /></p>
                          <div className="pn-two">
                            <section data-k="up"><h3><ArrowUp aria-hidden="true" /> <TermTip term="agravante">Agravantes</TermTip></h3><Marks rows={AGRAVANTES} on={input.agr} onFlip={(id) => flip("agr", id)} />
                              {reinc && r.special && <label className="eb-check"><input type="checkbox" checked={input.especifico} onChange={(e) => set({ especifico: e.target.checked, categoria: null })} /> Reincidente específico em hediondo</label>}
                            </section>
                            <section data-k="down"><h3><ArrowDown aria-hidden="true" /> <TermTip term="atenuante">Atenuantes</TermTip></h3><Marks rows={ATENUANTES.map((a) => (a.id === "idade" && r.semIdade ? { ...a, off: "Não vale neste crime" } : a))} on={input.atn} onFlip={(id) => flip("atn", id)} /></section>
                          </div>
                        </>}
                        {phase === 2 && <>
                          <p className="pn-lead">Escolha a fração da <TermTip>causa de aumento</TermTip> ou da <TermTip>causa de diminuição</TermTip>. Aqui a pena pode passar do máximo ou ficar abaixo do mínimo. <RefLink to={CP("68")} /></p>
                          <ul className="pn-causes">
                            {r.causes.map((c) => (
                              <li key={c.id} data-k={c.kind} data-on={input.causes[c.id] ? "" : undefined}>
                                {c.kind === "up" ? <ArrowUp aria-label="Aumenta" /> : <ArrowDown aria-label="Diminui" />}
                                <span><b>{c.label}</b><small>{c.ref}</small></span>
                                <span className="sd-seg">
                                  {c.options.map((f) => (
                                    <button key={pct(f)} type="button" aria-pressed={input.causes[c.id]?.num === f.num && input.causes[c.id]?.den === f.den} onClick={() => set({ causes: toggleCause(input.causes, c.id, f), categoria: null })}>
                                      {f.num === f.den ? "dobro" : `${c.kind === "up" ? "+" : "−"}${pct(f)}`}
                                    </button>
                                  ))}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </>}
                        {(r.notes.length > 0 || (phase < 2 && ELEMENTARES[input.crimeId])) && (
                          <ul className="pn-notes" aria-live="polite">
                            {r.notes.map((n) => <li key={n} data-warn=""><Info aria-hidden="true" /> {n}</li>)}
                            {phase < 2 && ELEMENTARES[input.crimeId] && <li><Info aria-hidden="true" /> Não conte {ELEMENTARES[input.crimeId]}: isso já faz parte deste crime.</li>}
                          </ul>
                        )}
                        <Tip>A pena é calculada em três fases. A ordem cai em prova: primeiro a pena-base, depois agravantes e atenuantes, por último as causas.</Tip>
                      </div>
                    </>
                  ) : view === "beneficios" ? <Benefits r={r} /> : view === "execucao" ? <Enforcement r={r} input={input} set={set} />
                    : view === "prescricao" ? <Prescription r={r} on={input.atn.includes("idade")} onFlip={() => flip("atn", "idade")} /> : <CrimeLaw crimeId={input.crimeId} r={r} />}
                <footer className="eb-foot">
                  <p>Simulação para estudo, com os critérios mais usados nos tribunais. Não substitui o cálculo do juiz.</p>
                  <button type="button" className="lx-tool" disabled={!touched} onClick={() => setInput((c) => ({ ...newCase(c.crimeId, c.inicio), manualMin: c.manualMin, manualMax: c.manualMax }))}><RotateCcw aria-hidden="true" /> Recomeçar</button>
                </footer>
              </section>
              {!shut && r && <Result r={r} input={input} fold={foldButton} go={setView} onReinc={() => flip("agr", "reincidencia")} />}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Years({ label, value, onChange }: { label: string; value: Pena; onChange: (p: Pena) => void }) {
  return (
    <fieldset>
      <legend>{label}</legend>
      {(["anos", "meses", "dias"] as const).map((k) => (
        <label key={k}>
          <input type="number" inputMode="numeric" min={0} max={{ anos: 40, meses: 11, dias: 29 }[k]} value={value[k]} onChange={(e) => onChange({ ...value, [k]: Math.min({ anos: 40, meses: 11, dias: 29 }[k], Math.max(0, Math.trunc(Number(e.target.value) || 0))) })} />
          <span>{k}</span>
        </label>
      ))}
    </fieldset>
  );
}

function Marks({ rows, on, onFlip }: { rows: Mark[]; on: string[]; onFlip: (id: string) => void }) {
  return (
    <ul className="pn-marks">
      {rows.map((m) => (
        <li key={m.id}>
          <label data-off={m.off ? "" : undefined}>
            <input type="checkbox" checked={!m.off && on.includes(m.id)} disabled={!!m.off} onChange={() => onFlip(m.id)} />
            <span><b>{m.label}</b><small>{m.note}</small></span>
          </label>
        </li>
      ))}
    </ul>
  );
}

/** O que o crime gera para quem é primário e para quem é reincidente, lado a lado. */
function Verdict({ r, input, onReinc }: { r: CaseResult; input: CaseInput; onReinc: () => void }) {
  const other = React.useMemo(() => penalCase({ ...input, categoria: null, agr: r.reinc ? input.agr.filter((x) => x !== "reincidencia") : [...input.agr, "reincidencia"] }), [input, r.reinc]);
  const primary = r.reinc ? other : r;
  const again = r.reinc ? r : other;
  if (!primary || !again) return null;
  const start = !input.circ.length && !input.atn.length && !r.chosen.length && input.agr.every((x) => x === "reincidencia");
  const line = (c: CaseResult, name: string) => {
    const zone = ["Aberto", "Semiaberto", "Fechado"].findIndex((z) => c.regime.regime.startsWith(z));
    const on = c.reinc === r.reinc;
    const extra = c.final - primary.final;
    // No crime hediondo a lei só traz a fração do reincidente específico: é ela que aparece, com a condição escrita.
    const x = c.category ? c : penalCase({ ...input, agr: c.reinc ? [...new Set([...input.agr, "reincidencia"])] : input.agr, especifico: true, categoria: null }) ?? c;
    const only = c.category ? "" : ", se já condenado por crime hediondo";
    const about = (d: number) => `cerca de ${short(diasParaPena(d < 30 ? d : Math.round(d / 30) * 30))}`;
    return (
      <tr key={name} data-on={on ? "" : undefined} onClick={() => !on && onReinc()}>
        <th scope="row"><button type="button" aria-pressed={on} title={on ? undefined : `Calcular como ${name.toLowerCase()}`}><i aria-hidden="true" />{name}</button><TermTip term={c.reinc ? "reincidência" : "réu primário"} className="pn-q">?</TermTip></th>
        <td data-l={start ? "Pena inicial" : "Pena atual"}><b>{formatPena(c.pena)}</b>{c.reinc && extra > 0 && <small>{short(diasParaPena(extra))} a mais</small>}</td>
        <td data-l="Começa no regime"><b><u data-z={zone < 0 ? undefined : zone} aria-hidden="true" /><span><TermTip term={["regime aberto", "regime semiaberto", "regime fechado"][zone] ?? "regime inicial"}>{c.regime.regime}</TermTip></span></b></td>
        <td><span className="pn-l"><TermTip term="progressão de regime">Progride após</TermTip></span>{x.category && x.progression ? <><b>{pct(x.category.fracao)} da pena</b><small>{about(x.progression.exigidosDias)}{only}</small></> : <b>Veja a aba Execução</b>}</td>
        <td><span className="pn-l"><TermTip term="livramento condicional">Livramento após</TermTip></span>{x.paroleRule && x.paroleDate ? <><b>{pct(x.paroleRule.fracao)} da pena</b><small>{about(x.paroleDate.exigidosDias)}</small></> : <><b>Não cabe</b>{only && primary.paroleOk && <small>{only.slice(2)}</small>}</>}</td>
      </tr>
    );
  };
  return (
    <section className="pn-verdict" aria-label="Pena e regime para réu primário e reincidente">
      <p>{start ? <>Quem comete este crime parte de <b>{formatPena(r.min)}</b>, a pena mínima. O limite é de <b>{formatPena(r.max)}</b>.</> : <>Com o que você marcou, a pena saiu de <b>{formatPena(r.min)}</b> para <b>{formatPena(r.pena)}</b>.</>}</p>
      <table>
        <thead><tr><th scope="col">Réu</th><th scope="col">{start ? "Pena inicial" : "Pena atual"}</th><th scope="col">Começa no regime</th><th scope="col"><TermTip term="progressão de regime">Progride após</TermTip></th><th scope="col"><TermTip term="livramento condicional">Livramento após</TermTip></th></tr></thead>
        <tbody>{line(primary, "Primário")}{line(again, "Reincidente")}</tbody>
      </table>
    </section>
  );
}

const RESULT_TERMS: Record<string, string> = { "Progressão": "progressão de regime", "Livramento": "livramento condicional", "Prescreve em": "prescrição" };

function Result({ r, input, fold: button, go, onReinc }: { r: CaseResult; input: CaseInput; fold: React.ReactNode; go: (v: View) => void; onReinc: () => void }) {
  const scene = crimeScene(input.crimeId);
  const open = r.institutes.filter((i) => i.ok).length;
  const row = (label: string, value: string, to: View) => <li><TermTip term={RESULT_TERMS[label]}>{label}</TermTip><button type="button" aria-label={`${label}: ${value}. Ver detalhes`} onClick={() => go(to)}><b>{value}</b><ChevronRight aria-hidden="true" /></button></li>;
  return (
    <aside className="pn-result" aria-label="Resultado">
      <header><h3>Pena final</h3>{button}</header>
      <strong aria-live="polite">{formatPena(r.pena)}</strong>
      <div className="sd-seg" role="group" aria-label="Situação do réu">
        <button type="button" aria-pressed={!r.reinc} onClick={() => r.reinc && onReinc()}>Primário</button>
        <button type="button" aria-pressed={r.reinc} onClick={() => !r.reinc && onReinc()}>Reincidente</button>
      </div>
      <ul className="pn-result__rows">
        <li title={r.regime.nota}><TermTip>Regime inicial</TermTip><RefLink to={CP("33")}><b>{r.regime.regime}</b><ChevronRight aria-hidden="true" /></RefLink></li>
        {row("Progressão", !r.category ? "Escolher hipótese" : r.progression ? `${formatBr(r.progression.data)}` : "Confira a data", "execucao")}
        {row("Livramento", r.paroleDate ? formatBr(r.paroleDate.data) : !r.category && !crimeTraits(input.crimeId).noParole ? "Escolher hipótese" : "Não cabe", "execucao")}
        {row("Benefícios", `${open} em tese`, "beneficios")}
        {row("Prescreve em", r.imprescriptible ? "Não prescreve" : months(r.prescriptions.concrete.meses), "prescricao")}
      </ul>
      <details open>
        <summary>Como se chegou</summary>
        <ol>{r.steps.map((s, i) => <li key={i} title={s.explicacao}><span>{s.fase.replace(/^\dª fase: /, (m) => m)}</span><b>{short(diasParaPena(s.dias))}</b></li>)}</ol>
      </details>
      <details open>
        <summary>{scene.story ? "Exemplo e dica de prova" : "O que a prova cobra"}</summary>
        {scene.story ? <><p>{scene.story}</p><p><b>Na prova:</b> <GlossaryText discipline="Direito Penal" text={scene.key} /></p></> : <p><GlossaryText discipline="Direito Penal" text={scene.key} /></p>}
        {scene.update && <p>{scene.update}</p>}
      </details>
    </aside>
  );
}

function Benefits({ r }: { r: CaseResult }) {
  const rows = [...r.institutes].sort((a, b) => Number(b.ok) - Number(a.ok) || Number(!!b.doubt) - Number(!!a.doubt));
  return (
    <div className="pn-scroll">
      <p className="pn-lead">O que cabe em tese com esta pena e este réu. Toque na lei para ler o artigo.</p>
      <ul className="pn-benefits">
        {rows.map((i) => (
          <li key={i.name} data-ok={i.ok ? "" : undefined} data-doubt={i.doubt ? "" : undefined}>
            {i.ok ? <Check aria-hidden="true" /> : i.doubt ? <Info aria-hidden="true" /> : <X aria-hidden="true" />}
            <div>
              <b><span><TermTip term={i.name === "Indulto e graça" ? "indulto" : i.name.startsWith("Suspensão da pena") ? "sursis" : i.name === "Suspensão do processo" ? "suspensão condicional do processo" : i.name}>{i.name}</TermTip></span><small>{i.ok ? "Cabe em tese" : i.doubt ? "Depende" : "Não cabe"}</small></b>
              <p><GlossaryText discipline="Direito Penal" text={i.doubt ?? `Exige ${i.needs}.`} /></p>
              <span><RefLink to={i.ref}>{i.law}</RefLink></span>
            </div>
          </li>
        ))}
        <li data-k="job" data-ok={r.jobLoss ? "" : undefined}>
          <Landmark aria-hidden="true" />
          <div>
            <b><span><TermTip>Perda do cargo público</TermTip></span><small>{r.jobLoss ? "Pode ser declarada" : "Fora do limite"}</small></b>
            <p>{r.jobLossWhy}</p>
            <span><RefLink to={CP("92")} /><Link to="/dashboard/library" search={{ collection: "subjects", discipline: "Direito Administrativo" } as never}>Direito Administrativo</Link></span>
          </div>
        </li>
      </ul>
    </div>
  );
}

/** Ocupa a sobra das telas altas com uma dica; some quando falta espaço. */
function Tip({ children }: { children: React.ReactNode }) {
  return <aside className="lx-scene pn-tip" aria-label="Dica"><div><p>{children}</p></div></aside>;
}

function Count({ label, hint, value, onChange }: { label: string; hint: string; value: number; onChange: (n: number) => void }) {
  return (
    <label>
      <span>{label}</span>
      <input type="number" inputMode="numeric" min={0} max={99999} value={value} onChange={(e) => onChange(Math.min(99999, Math.max(0, Math.trunc(Number(e.target.value) || 0))))} />
      <small>{hint}</small>
    </label>
  );
}

function Enforcement({ r, input, set }: { r: CaseResult; input: CaseInput; set: (p: Partial<CaseInput>) => void }) {
  const total = r.progression?.totalDias ?? 0;
  const line = r.end != null && total ? [
    { name: "Início", date: input.inicio.split("-").reverse().join("/"), at: 0 },
    ...(r.progression ? [{ name: `Progressão (${pct(r.category!.fracao)})`, date: r.progression.jaCumprido ? "já cumprida" : formatBr(r.progression.data), at: r.progression.exigidosDias / total }] : []),
    ...(r.paroleDate ? [{ name: `Livramento (${pct(r.paroleRule!.fracao)})`, date: r.paroleDate.jaCumprido ? "já cumprido" : formatBr(r.paroleDate.data), at: r.paroleDate.exigidosDias / total }] : []),
    { name: "Fim da pena", date: formatBr(r.end), at: 1 },
  ].sort((a, b) => a.at - b.at) : [];
  return (
    <div className="pn-scroll">
      {line.length > 0 && <ol className="pn-line" aria-label="Linha do tempo do cumprimento">{line.map((p) => <li key={p.name} style={{ "--at": `${p.at * 100}%` } as React.CSSProperties}><b>{p.date}</b><span>{p.name}</span></li>)}</ol>}
      <div className="pn-fields">
        <label><span>Começou a cumprir em</span><input type="date" value={input.inicio} onChange={(e) => set({ inicio: e.target.value })} /><small>O primeiro dia conta (CP, art. 10).</small></label>
        <Count label="Dias já presos antes" hint="Detração: abate dia por dia." value={input.detracao} onChange={(detracao) => set({ detracao })} />
        <Count label="Dias trabalhados" hint="3 dias de trabalho tiram 1 de pena." value={input.trabalho} onChange={(trabalho) => set({ trabalho })} />
        <Count label="Blocos de 12 horas de estudo" hint="Cada bloco, em ao menos 3 dias, tira 1." value={input.blocos} onChange={(blocos) => set({ blocos })} />
      </div>
      <label className="eb-check pn-check"><input type="checkbox" checked={input.concluiu} onChange={(e) => set({ concluiu: e.target.checked })} /> Concluiu o ensino fundamental, médio ou superior: ganha mais 1/3 dos dias de estudo</label>
      <label className="pn-select">
        <span>Quanto precisa cumprir para progredir</span>
        <select value={r.category?.id ?? ""} onChange={(e) => set({ categoria: e.target.value || null })}>
          {!r.category && <option value="">Escolha a hipótese da lei</option>}
          {CATEGORIAS_PROGRESSAO.map((c) => <option key={c.id} value={c.id}>{pct(c.fracao)}: {c.label}</option>)}
        </select>
      </label>
      <dl className="pn-why">
        <div><dt>Por que esta fração</dt><dd><GlossaryText discipline="Direito Penal" text={r.rec.note} /> Exige sempre boa conduta. <RefLink to={LEP("112")} /></dd></div>
        <div><dt><TermTip>Livramento condicional</TermTip></dt><dd>{r.paroleRule && !r.paroleOk ? "A pena é menor que 2 anos, então não cabe." : r.parole.note} <RefLink to={CP("83")} /></dd></div>
        <div><dt>Dias descontados</dt><dd>{r.remicao.total} por trabalho e estudo (<TermTip>remição</TermTip>), {input.detracao} por prisão anterior (<TermTip>detração</TermTip>). <RefLink to={LEP("126")} /> <RefLink to={CP("42")} /></dd></div>
        <div><dt>Limite de cumprimento</dt><dd>Ninguém fica preso por mais de 40 anos seguidos. <RefLink to={CP("75")} /></dd></div>
      </dl>
      <Tip>Mude a data ou os dias trabalhados e veja a linha do tempo andar. Remição e detração contam como pena cumprida.</Tip>
    </div>
  );
}

const TABLE = [
  { over: 4320, years: 20, text: "mais de 12 anos" }, { over: 2880, years: 16, text: "mais de 8 até 12 anos" }, { over: 1440, years: 12, text: "mais de 4 até 8 anos" },
  { over: 720, years: 8, text: "mais de 2 até 4 anos" }, { over: 359, years: 4, text: "de 1 até 2 anos" }, { over: 0, years: 3, text: "menos de 1 ano" },
];
function Prescription({ r, on, onFlip }: { r: CaseResult; on: boolean; onFlip: () => void }) {
  const line = (days: number) => TABLE.findIndex((t) => days > t.over);
  const a = line(r.highest), c = line(r.final);
  const cards = [
    { name: "Antes da sentença", value: r.prescriptions.abstract.meses, text: `Conta pela pena máxima possível: ${short(diasParaPena(r.highest))}.`, to: CP("109") },
    { name: "Depois da sentença", value: r.prescriptions.concrete.meses, text: `Conta pela pena aplicada: ${short(r.pena)}.`, to: CP("110") },
    { name: "Para executar a pena", value: r.prescriptions.enforcement.meses, text: r.reinc ? "Pela pena aplicada, com mais 1/3 por ser reincidente." : "Conta pela pena aplicada, após a condenação definitiva.", to: CP("110") },
  ];
  if (r.imprescriptible) return (
    <div className="pn-scroll">
      <ul className="pn-cards"><li><small>Racismo</small><strong>Não prescreve</strong><p>O Estado pode processar e punir a qualquer tempo, seja qual for a pena.</p><RefLink to={{ slug: "racismo", art: "art-20", label: "Lei 7.716, art. 20" }} /></li></ul>
      <p className="pn-lead">A Constituição (art. 5º, XLII) torna o racismo inafiançável e imprescritível. A injúria racial entrou na mesma regra em 2023, com a Lei 14.532.</p>
      <Tip>Só dois casos não prescrevem na Constituição: o racismo e a ação de grupos armados contra a ordem constitucional e o Estado Democrático.</Tip>
    </div>
  );
  return (
    <div className="pn-scroll">
      <ul className="pn-cards">{cards.map((x) => <li key={x.name}><small>{x.name}</small><strong>{months(x.value)}</strong><p>{x.text}</p><RefLink to={x.to} /></li>)}</ul>
      <label className="eb-check pn-check"><input type="checkbox" checked={on && !r.semIdade} disabled={r.semIdade} onChange={onFlip} /> {r.semIdade ? "A idade não reduz o prazo em crime de violência sexual contra a mulher" : "Menor de 21 anos no fato ou maior de 70 na sentença: prazo pela metade"}</label>
      <table className="pn-table">
        <caption>Tabela do art. 109: a pena define o prazo</caption>
        <tbody>{TABLE.map((t, i) => <tr key={t.years} data-on={i === a || i === c ? "" : undefined}><th scope="row">{t.text}</th><td><i><u style={{ width: `${t.years * 5}%` }} /></i></td><td><b>{t.years} anos</b></td><td>{i === a && <em>pena máxima</em>}{i === c && <em data-k="c">pena aplicada</em>}</td></tr>)}</tbody>
      </table>
      <p className="pn-lead">O prazo da <TermTip>prescrição</TermTip> recomeça em marcos como o recebimento da <TermTip>denúncia</TermTip> e a sentença condenatória, que não entram nesta conta. <RefLink to={CP("116")} /> <RefLink to={CP("117")} /></p>
      <Tip>Antes da sentença definitiva, olhe a pena máxima. Depois dela, olhe a pena aplicada. Essa troca é a pegadinha mais comum.</Tip>
    </div>
  );
}

function Quiz({ inicio, onOpen }: { inicio: string; onOpen: (c: CaseInput) => void }) {
  const [seed, setSeed] = React.useState(() => Math.floor(Date.now() / 1000) % 100000);
  const [topic, setTopic] = React.useState<number | undefined>();
  const [picked, setPicked] = React.useState<number | null>(null);
  const [score, setScore] = React.useState({ right: 0, done: 0 });
  const item = React.useMemo(() => challenge(seed, inicio, topic), [seed, inicio, topic]);
  const answer = (i: number) => { if (picked !== null) return; setPicked(i); setScore((s) => ({ right: s.right + Number(i === item.answer), done: s.done + 1 })); };
  const next = () => { setPicked(null); setSeed((s) => s + 1); };
  return (
    <section className="pn-quiz" aria-label="Desafio">
      <header className="eb-head">
        <div><h2>Desafio</h2><p>Responda antes de calcular. A resposta sai da própria calculadora, com o artigo.</p></div>
        <dl className="sd-facts"><div><dt>Acertos</dt><dd>{score.right}</dd></div><div><dt>Respondidas</dt><dd>{score.done}</dd></div></dl>
      </header>
      <div className="pn-quiz__body">
      <nav aria-label="Tema das perguntas">
        <h3>Temas</h3>
        <ul>
          <li><button type="button" aria-pressed={topic === undefined} onClick={() => { setTopic(undefined); next(); }}><b>Todos os temas</b><small>perguntas misturadas</small></button></li>
          {TOPICS.map((t) => <li key={t.kind}><button type="button" aria-pressed={topic === t.kind} onClick={() => { setTopic(t.kind); next(); }}><b>{t.label}</b><small>{t.hint}</small></button><RefLink to={t.ref} /></li>)}
        </ul>
      </nav>
      <div className="pn-quiz__card">
        <h3>{item.question}</h3>
        <ol>{item.options.map((o, i) => <li key={o}><button type="button" disabled={picked !== null} data-r={picked === null ? undefined : i === item.answer ? "ok" : i === picked ? "no" : undefined} onClick={() => answer(i)}><i>{"ABCD"[i]}</i><span>{o}</span>{picked !== null && i === item.answer && <Check aria-label="Correta" />}{picked === i && i !== item.answer && <X aria-label="Sua resposta" />}</button></li>)}</ol>
        <div className="pn-quiz__why" aria-live="polite">
          {picked === null ? <p>Escolha uma alternativa para ver a explicação.</p> : <p><b>{picked === item.answer ? "Certo." : "Não foi desta vez."}</b> {item.why}</p>}
        </div>
        <div className="lx-acts">
          {picked === null ? <button type="button" onClick={next}><Shuffle aria-hidden="true" /> Trocar pergunta</button> : <button type="button" className="lx-go" onClick={next}>Próxima <ArrowRight aria-hidden="true" /></button>}
          {picked !== null && <button type="button" onClick={() => onOpen(item.input)}>Ver o caso na calculadora</button>}
          {picked !== null && <RefLink to={item.ref}><BookOpenText aria-hidden="true" /> {item.ref.label}</RefLink>}
        </div>
      </div>
      </div>
    </section>
  );
}
