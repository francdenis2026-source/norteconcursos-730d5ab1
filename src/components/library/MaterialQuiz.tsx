import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, X, RotateCcw, Target, ListChecks } from "lucide-react";
import type { QuizItem } from "@/lib/studyMaterials";

const KEY = "norte:material-quiz:v1";

function uid(): string {
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i) ?? "";
      if (/^sb-.*-auth-token$/.test(k)) {
        const id = (JSON.parse(localStorage.getItem(k) || "{}") as { user?: { id?: string } }).user?.id;
        if (id) return id;
      }
    }
  } catch { /* sem armazenamento */ }
  return "anon";
}
function load(slug: string): Record<number, boolean> {
  try { return ((JSON.parse(localStorage.getItem(KEY) || "{}") as Record<string, Record<string, Record<number, boolean>>>)[uid()] ?? {})[slug] ?? {}; } catch { return {}; }
}
function save(slug: string, answers: Record<number, boolean>) {
  try {
    const all = JSON.parse(localStorage.getItem(KEY) || "{}") as Record<string, Record<string, Record<number, boolean>>>;
    const id = uid();
    all[id] = { ...(all[id] ?? {}), [slug]: answers };
    localStorage.setItem(KEY, JSON.stringify(all));
    window.dispatchEvent(new Event("norte:study-state-changed"));
  } catch { /* sem armazenamento */ }
}

/**
 * Bateria de exercícios do próprio material (Certo ou Errado, no estilo das bancas).
 * Corrige na hora, explica o erro, guarda as respostas do aluno e leva ao Treinador para mais questões do assunto.
 */
export function MaterialQuiz({ slug, items, practice }: { slug: string; items: QuizItem[]; practice?: { search: Record<string, unknown> } }) {
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  useEffect(() => setAnswers(load(slug)), [slug]);
  const total = items.length;
  const done = Object.keys(answers).length;
  const right = useMemo(() => items.reduce((n, it, i) => n + (answers[i] !== undefined && answers[i] === it.a ? 1 : 0), 0), [answers, items]);
  if (!total) return null;
  const answer = (i: number, value: boolean) => {
    if (answers[i] !== undefined) return;
    const next = { ...answers, [i]: value };
    setAnswers(next);
    save(slug, next);
  };
  const reset = () => { setAnswers({}); save(slug, {}); };
  const pct = done ? Math.round((right / done) * 100) : 0;
  return (
    <section className="mq no-print" aria-label="Bateria de exercícios do material">
      <header className="mq-head">
        <div>
          <h2><Target aria-hidden="true" /> Bateria de exercícios</h2>
          <p>Julgue cada item como Certo ou Errado. A correção e a explicação aparecem na hora.</p>
        </div>
        <div className="mq-score" data-tone={!done ? "idle" : pct >= 70 ? "ok" : pct >= 50 ? "mid" : "low"}>
          <b>{right}/{done || 0}</b>
          <span>{done}/{total} respondidos</span>
          <i><em style={{ width: `${(done / total) * 100}%` }} /></i>
        </div>
      </header>
      <ol className="mq-list">
        {items.map((it, i) => {
          const a = answers[i];
          const answered = a !== undefined;
          const ok = answered && a === it.a;
          return (
            <li key={i} className="mq-item" data-state={!answered ? undefined : ok ? "ok" : "err"}>
              <div className="mq-q"><span className="mq-n">{i + 1}</span><p>{it.q}</p></div>
              <div className="mq-btns" role="group" aria-label={`Item ${i + 1}`}>
                {[true, false].map((v) => (
                  <button key={String(v)} type="button" disabled={answered} aria-pressed={a === v}
                    data-pick={a === v || undefined} data-right={answered && it.a === v || undefined}
                    onClick={() => answer(i, v)}>
                    {v ? "Certo" : "Errado"}
                  </button>
                ))}
              </div>
              {answered && (
                <div className="mq-fb">
                  <strong>{ok ? <><Check aria-hidden="true" /> Você acertou.</> : <><X aria-hidden="true" /> O item está {it.a ? "CERTO" : "ERRADO"}.</>}</strong>
                  <p>{!ok && it.wrong_feedback ? `${it.wrong_feedback} ` : ""}{it.why}</p>
                  {it.tip && <p className="mq-tip"><b>Dica:</b> {it.tip}</p>}
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <footer className="mq-foot">
        {done === total && <span className="mq-final">Bateria concluída: {right} de {total} ({pct}%).</span>}
        {done > 0 && <button type="button" onClick={reset}><RotateCcw aria-hidden="true" /> Refazer</button>}
        {practice && (
          <Link to="/dashboard/question-trainer" search={practice.search as never} className="mq-more">
            <ListChecks aria-hidden="true" /> Mais questões deste assunto
          </Link>
        )}
      </footer>
    </section>
  );
}
