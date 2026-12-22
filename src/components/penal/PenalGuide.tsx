import * as React from "react";
import { Check, Info } from "lucide-react";
import { GlossaryText } from "@/components/library/GlossaryText";
import { RefLink } from "@/components/penal/RefLink";
import { PENAL_GUIDE } from "@/data/penalGuide";
import { CATEGORIAS_PROGRESSAO, type Fracao } from "@/lib/penalCalc";
import { crimeName, type CaseResult } from "@/lib/penalCase";

const pct = (f: Fracao) => (f.den === 100 ? `${f.num}%` : `${f.num}/${f.den}`);
const STAGES = ["Antes da condenação", "Durante a pena"] as const;

/** Como o tema fica no crime que está aberto na calculadora. */
function inThisCase(id: string, r: CaseResult): string | null {
  const ok = (name: string) => r.institutes.find((i) => i.name === name);
  const who = r.reinc ? "reincidente" : "primário";
  if (id === "progressao") return r.category ? `O réu ${who} precisa cumprir ${pct(r.category.fracao)} da pena.` : "Para este réu, escolha a hipótese da lei na aba Execução.";
  if (id === "livramento") return r.paroleOk && r.paroleRule ? `Cabe em tese ao réu ${who}, depois de mais de ${pct(r.paroleRule.fracao)} da pena.` : r.category ? "Não cabe neste caso." : "Para este réu, escolha a hipótese da lei na aba Execução.";
  const name = { fianca: "Fiança", saida: "Saída temporária", sursis: "Suspensão da pena (sursis)" }[id];
  const found = name ? ok(name) : undefined;
  return found ? (found.doubt ?? (found.ok ? "Cabe em tese, se cumprir os requisitos." : "Não cabe neste caso.")) : null;
}

/** Guia de prisão, liberdade e cumprimento da pena, ligado ao crime escolhido. */
export function PenalGuide({ r }: { r: CaseResult | null }) {
  const [id, setId] = React.useState("progressao");
  const body = React.useRef<HTMLDivElement>(null);
  const topic = PENAL_GUIDE.find((t) => t.id === id) ?? PENAL_GUIDE[0]!;
  const now = r ? inThisCase(topic.id, r) : null;
  React.useEffect(() => { body.current?.scrollTo(0, 0); }, [id]);
  return (
    <section className="pn-quiz pn-learn" aria-label="Guia de prisão e liberdade">
      <div className="pn-quiz__body">
        <nav aria-label="Temas do guia">
          {STAGES.map((stage) => (
            <React.Fragment key={stage}>
              <h3>{stage}</h3>
              <ul>{PENAL_GUIDE.filter((t) => t.stage === stage).map((t) => <li key={t.id}><button type="button" aria-pressed={t.id === topic.id} onClick={() => setId(t.id)}><b>{t.title}</b><small>{t.hint}</small></button></li>)}</ul>
            </React.Fragment>
          ))}
        </nav>
        <label className="pn-learn__pick"><span>Tema</span>
          <select value={topic.id} onChange={(e) => setId(e.target.value)}>{STAGES.map((stage) => <optgroup key={stage} label={stage}>{PENAL_GUIDE.filter((t) => t.stage === stage).map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}</optgroup>)}</select>
        </label>
        <div className="pn-learn__body" ref={body}>
          <h2>{topic.title}</h2>
          <p className="pn-learn__what"><GlossaryText key={topic.id} discipline="Direito Penal" text={topic.what} /></p>
          {now && r?.crime && <p className="pn-learn__now"><Info aria-hidden="true" /><span><b>{crimeName(r.crime.label)}:</b> {now}</span></p>}
          <div className="pn-learn__two">
            <section><h3>Quando acontece</h3><ul>{topic.when.map((t) => <li key={t}><Check aria-hidden="true" /><span>{t}</span></li>)}</ul></section>
            <section><h3>Como funciona</h3><p>{topic.how}</p></section>
            <section><h3>Exemplo</h3><p>{topic.example}</p></section>
            <section><h3>Atenção na prova</h3><p>{topic.trap}</p></section>
          </div>
          {topic.id === "progressao" && (
            <table className="pn-learn__table">
              <caption>Quanto da pena é preciso cumprir</caption>
              <tbody>{CATEGORIAS_PROGRESSAO.map((c) => <tr key={c.id} data-on={r?.category?.id === c.id ? "" : undefined}><td><b>{pct(c.fracao)}</b></td><td>{c.label}{c.livramentoVedado && ". Sem livramento condicional"}</td></tr>)}</tbody>
            </table>
          )}
          <p className="pn-learn__refs"><b>Leia na lei:</b> {topic.refs.map((ref) => <RefLink key={ref.label} to={ref} />)}</p>
        </div>
      </div>
    </section>
  );
}
