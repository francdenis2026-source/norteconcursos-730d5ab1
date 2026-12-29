import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Check, ChevronDown, NotebookPen } from "lucide-react";
import { ALL_TOPICS } from "@/lib/disciplineViews";

export type QuestionCount = { total: number; done: number; right: number };
export type HubTopic = QuestionCount & {
  id: string; name: string; note: string; tone: number; hasTheory: boolean;
  points: (QuestionCount & { id: string; name: string })[];
};

const num = (n: number) => n.toLocaleString("pt-BR");
const pct = (a: number, b: number) => (b ? Math.round((100 * a) / b) : 0);
const left = (c: QuestionCount) => Math.max(0, c.total - c.done);
const questions = (n: number) => `${num(n)} ${n === 1 ? "questão" : "questões"}`;

/** Certas, erradas e por responder na mesma barra. Os números ao lado dizem o mesmo em palavras. */
function Bar({ total, done, right }: QuestionCount) {
  const share = (n: number) => ({ width: `${total ? (100 * n) / total : 0}%` });
  return <i className="dq-bar" aria-hidden="true"><u data-k="right" style={share(right)} /><u data-k="wrong" style={share(done - right)} /></i>;
}

/** Área de questões da disciplina: o que já foi respondido em cada assunto e em cada ponto dele, com o treino a um toque. */
export function DisciplineQuestions({ discId, name, topics, all, start, waiting, errors }: {
  errors: Record<string, unknown>; discId: string; name: string; topics: HubTopic[]; all: QuestionCount; start: string | undefined; waiting: boolean;
}) {
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  const train = (a: string, sub?: string) => ({ d: discId, a, v: "treino", ...(sub ? { sub } : {}) }) as never;
  const wrong = all.done - all.right;
  if (waiting) return <div className="dq"><p className="dq-wait" role="status">Contando as questões que você já respondeu…</p></div>;
  if (!all.total) return <div className="dq"><p className="dq-wait" role="status">Nenhuma questão com esta origem. Troque a origem no alto da tela.</p></div>;
  return (
    <div className="dq">
      <section className="dq-sum" aria-label={`Resumo das questões de ${name}`}>
        <div className="dq-sum__top">
          <h2><b>{num(all.done)}</b> de {questions(all.total)} já respondidas</h2>
          <div className="dq-acts">
            {wrong > 0 && <Link className="dq-alt" to="/dashboard/errors" search={errors as never}><NotebookPen aria-hidden="true" /> Caderno de erros</Link>}
            <Link className="lx-go" to="/dashboard/painel-investigador" search={train(ALL_TOPICS)}>{left(all) ? `Resolver as ${num(left(all))} que faltam` : "Rever todas"} <ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
        <Bar {...all} />
        <ul className="dq-key">
          <li data-k="right"><b>{num(all.right)}</b> {all.right === 1 ? "certa" : "certas"}</li>
          <li data-k="wrong"><b>{num(wrong)}</b> {wrong === 1 ? "errada" : "erradas"}</li>
          <li data-k="left"><b>{num(left(all))}</b> por responder</li>
          {all.done > 0 && <li><b>{pct(all.right, all.done)}%</b> de acerto</li>}
        </ul>
      </section>
      <ol className="dq-list" aria-label="Assuntos">
        {topics.map((t, i) => {
          const open = toggled[t.id] ?? t.id === start;
          const bad = t.done - t.right;
          return (
            <li key={t.id} data-tone={t.tone} data-open={open || undefined}>
              <div className="dq-row">
                <button type="button" aria-expanded={open} aria-controls={`dq-${i}`} onClick={() => setToggled((was) => ({ ...was, [t.id]: !open }))}>
                  <em className="dk-n no-tone">{t.total > 0 && !left(t) ? <Check aria-label="Todas respondidas" /> : i + 1}</em>
                  <span><b>{t.name}</b><small>{t.note}</small></span>
                  <ChevronDown aria-hidden="true" />
                </button>
                <div className="dq-count">
                  <p><span><b>{num(t.done)} de {num(t.total)}</b> {t.total === 1 ? "respondida" : "respondidas"}</span>{t.done > 0 && <small>{num(t.right)} {t.right === 1 ? "certa" : "certas"}, {num(bad)} {bad === 1 ? "errada" : "erradas"}</small>}</p>
                  <Bar {...t} />
                </div>
                {t.total > 0 && <Link className="dq-go" to="/dashboard/painel-investigador" search={train(t.id)} aria-label={left(t) ? `Resolver ${questions(left(t))} de ${t.name}` : `Rever as questões de ${t.name}`}>{left(t) ? `Resolver ${num(left(t))}` : "Rever"}</Link>}
              </div>
              {open && (
                <div className="dq-open" id={`dq-${i}`}>
                  {t.points.length > 1 && (
                    <ul className="dq-points" aria-label={`Pontos de ${t.name}`}>
                      {t.points.map((p) => (
                        <li key={p.id}>
                          <Link to="/dashboard/painel-investigador" search={train(t.id, p.id)}>
                            <b>{p.name}</b>
                            <span>{num(p.done)} de {num(p.total)} {p.total === 1 ? "respondida" : "respondidas"}{p.done > 0 && `, ${pct(p.right, p.done)}% de acerto`}</span>
                            <Bar {...p} />
                            <strong>{left(p) ? `Resolver ${num(left(p))}` : "Rever"}</strong>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  {t.points.length < 2 && <p className="dq-one">As questões deste assunto não se dividem em pontos.</p>}
                  {t.hasTheory && <Link className="dq-more" to="/dashboard/painel-investigador" search={{ d: discId, a: t.id } as never}><BookOpen aria-hidden="true" /> Abrir a aula deste assunto</Link>}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
