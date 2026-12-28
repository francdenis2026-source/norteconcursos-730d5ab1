import * as React from "react";
import { BookOpen, Check, ChevronRight, Clock, ListChecks, RefreshCw, SkipForward, Square, Target, X } from "lucide-react";
import { clockText } from "@/lib/clockText";
import { parseQuestion, type Question } from "@/lib/questionFormat";
import { tidyText } from "@/lib/tidyText";
import type { RoundPlan } from "@/lib/nextRound";
import "@/styles/round-report.css";

export type OpenTopic = { id: string; text: string; open: number };
type Outcome = "ok" | "erro" | "skip" | "pend";
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

function verdict(pct: number, answered: number) {
  if (!answered) return "Você pulou todas as questões. Elas continuam guardadas para você responder.";
  if (pct >= 85) return "Excelente! Você domina este assunto.";
  if (pct >= 70) return "Muito bem! Você está no caminho certo.";
  if (pct >= 50) return "Bom progresso. Ainda há pontos a reforçar.";
  return "Os erros mostram exatamente o que estudar agora.";
}

/** Fim da rodada: resultado, desempenho por assunto, questões para rever e a rodada seguinte. */
export function RoundReport({ list, stateOf, topicOf, seconds, plan, renewText, canRenew, onNew, onGo, onBack, onExit, onTheory, elsewhere = [], onTopic }: {
  list: Question[]; stateOf: (q: Question) => Outcome; topicOf: (q: Question) => string; seconds: number;
  plan: RoundPlan | null; renewText: string; canRenew: boolean;
  onNew: () => void; onGo: (index: number) => void; onBack: () => void;
  elsewhere?: OpenTopic[] | undefined; onTopic?: ((id?: string) => void) | undefined;
  onExit?: (() => void) | undefined; onTheory?: ((q: Question, number: number) => void) | undefined;
}) {
  const rows = list.map((q, index) => ({ q, index, topic: topicOf(q), state: stateOf(q) }));
  const right = rows.filter((r) => r.state === "ok").length;
  const wrong = rows.filter((r) => r.state === "erro").length;
  const answered = right + wrong;
  const pct = answered ? Math.round((right / answered) * 100) : 0;
  const review = rows.filter((r) => r.state !== "ok").sort((a, b) => Number(a.state !== "erro") - Number(b.state !== "erro"));

  const groups = new Map<string, { label: string; ok: number; erro: number; n: number }>();
  for (const r of rows) {
    const g = groups.get(r.topic) ?? { label: r.topic, ok: 0, erro: 0, n: 0 };
    g.n += 1;
    if (r.state === "ok") g.ok += 1;
    if (r.state === "erro") g.erro += 1;
    groups.set(r.topic, g);
  }
  // O que mais precisa de estudo aparece primeiro.
  const topics = [...groups.values()].sort((a, b) => b.erro - a.erro || b.n - a.n);
  const focus = topics[0]?.erro ? topics[0] : null;
  const focusRow = focus ? rows.find((r) => r.topic === focus.label && r.state === "erro") : undefined;
  const fresh = plan ? plan.ids.length - plan.reinforced - plan.skipped : 0;

  return (
    <div className="tpn-report rr">
      <header className="rr-head">
        <div className="rr-ring" style={{ "--p": pct } as React.CSSProperties} role="img" aria-label={`${pct}% de acerto`}><b>{answered ? `${pct}%` : "–"}</b></div>
        <div className="rr-title">
          <h4>Rodada concluída</h4>
          <p>{verdict(pct, answered)}</p>
        </div>
        <div className="rr-acts">
          <button type="button" className="tpn-next" onClick={onNew} disabled={!canRenew}><RefreshCw aria-hidden="true" /> {renewText}</button>
          <button type="button" className="tpn-ghost" onClick={onBack}>Rever questões</button>
          {onExit && <button type="button" className="tpn-ghost" onClick={onExit}><Square aria-hidden="true" /> Parar</button>}
        </div>
      </header>

      <dl className="rr-facts">
        <div data-k="ok"><dt><Check aria-hidden="true" /> Certas</dt><dd>{right}<small>de {list.length}</small></dd></div>
        <div data-k="erro"><dt><X aria-hidden="true" /> Erradas</dt><dd>{wrong}<small>de {list.length}</small></dd></div>
        <div data-k="skip"><dt><SkipForward aria-hidden="true" /> Puladas</dt><dd>{list.length - answered}<small>de {list.length}</small></dd></div>
        <div data-k="time"><dt><Clock aria-hidden="true" /> Tempo</dt><dd>{seconds > 0 ? clockText(seconds) : "–"}{seconds > 0 && answered > 0 && <small>{clockText(Math.round(seconds / answered))} por questão</small>}</dd></div>
      </dl>

      <div className="rr-cols">
        <section aria-labelledby="rr-topics">
          <h5 id="rr-topics"><Target aria-hidden="true" /> Desempenho por assunto</h5>
          <ul className="rr-topics">
            {topics.map((g) => (
              <li key={g.label}>
                <span><b>{g.label}</b><small>{g.ok} de {g.n}</small></span>
                <i aria-hidden="true"><u data-k="ok" style={{ width: `${(g.ok / g.n) * 100}%` }} /><u data-k="erro" style={{ width: `${(g.erro / g.n) * 100}%` }} /></i>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="rr-review">
          <h5 id="rr-review"><ListChecks aria-hidden="true" /> Para rever{review.length > 0 && <small>{plural(review.length, "questão", "questões")}</small>}</h5>
          {review.length ? (
            <ul className="rr-review">
              {review.map(({ q, index, topic, state }) => (
                <li key={index}>
                  <button type="button" data-k={state} onClick={() => onGo(index)}>
                    <b>{index + 1}</b>
                    <span><em>{tidyText(parseQuestion(q.text).stem)}</em><small>{state === "erro" ? "Errada" : "Pulada"} · {topic}</small></span>
                    <ChevronRight aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          ) : <p className="rr-none">Nenhum erro e nenhuma pulada. Você fechou a rodada inteira.</p>}
        </section>

        <section className="rr-plan" aria-labelledby="rr-next">
          <h5 id="rr-next"><RefreshCw aria-hidden="true" /> Próxima rodada</h5>
          {plan?.ids.length ? (
            <>
              <p className="rr-count"><b>{plan.ids.length}</b> {plan.ids.length === 1 ? "questão aberta" : "questões abertas"}</p>
              <ul>
                {plan.reinforced > 0 && <li data-k="erro"><b>{plan.reinforced}</b> dos assuntos que você errou</li>}
                {fresh > 0 && <li data-k="ok"><b>{fresh}</b> {fresh === 1 ? "nova" : "novas"}</li>}
                {plan.skipped > 0 && <li data-k="skip"><b>{plan.skipped}</b> que você pulou</li>}
              </ul>
            </>
          ) : <p>Você já viu todas as questões deste conteúdo. Escolha outro assunto abaixo.</p>}
          {onTopic && (
            <div className="rr-else">
              {elsewhere.length > 0 && <>
                <span>Abertas em outros assuntos</span>
                <ul>{elsewhere.map((t) => <li key={t.id}><button type="button" onClick={() => onTopic(t.id)}><span>{t.text}</span><b>{t.open.toLocaleString("pt-BR")}</b></button></li>)}</ul>
              </>}
              <button type="button" className="tpn-ghost" onClick={() => onTopic()}>Ver todas as disciplinas</button>
            </div>
          )}
          {focus && (
            <div className="rr-focus">
              <span>Estude antes</span>
              <b>{focus.label}</b>
              <small>{plural(focus.erro, "erro", "erros")} nesta rodada</small>
              {onTheory && focusRow && <button type="button" className="tpn-ghost" onClick={() => onTheory(focusRow.q, focusRow.index + 1)}><BookOpen aria-hidden="true" /> Abrir a teoria</button>}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
