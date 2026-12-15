import { useQuestionResponseClock } from "@/hooks/useQuestionResponseClock";
// Prática por assunto, nativa na plataforma: resolve as questões do treinador do tema, uma por vez,
// e grava cada resposta no mesmo histórico do treinador (desempenho, painel e acompanhamento por assunto).
import * as React from "react";
import { CheckCircle2, ChevronRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useQuestionCatalog } from "@/hooks/useQuestionCatalog";
import { useLockedAnswers } from "@/hooks/useLockedAnswers";
import { materialPracticePool, materialTopic } from "@/lib/materialPractice";
import { questionIdentity } from "@/lib/questionIdentity";
import { questionTopic } from "@/lib/filterTaxonomy";
import { parseQuestion, type Answer, type Question } from "@/lib/questionFormat";
import { insertTrainerAnswer, type TrainerAnswerRow } from "@/lib/trainerAnswerQueue";
import { useAuthStatus } from "@/hooks/useDashboard";

type Option = { letter: Answer; text: string };

function optionsOf(q: Question): { stem: string; base: string; options: Option[] } {
  const parsed = parseQuestion(q.text);
  if (parsed.options.length) return { stem: parsed.stem, base: parsed.base, options: parsed.options };
  // Itens Certo/Errado (C ou E) não trazem alternativas no texto.
  return { stem: parsed.stem || q.text, base: parsed.base, options: [{ letter: "C", text: "Certo" }, { letter: "E", text: "Errado" }] };
}

export function TopicPractice({ subject, topicLabel }: { subject: string; topicLabel: string }) {
  const { user } = useAuthStatus();
  const userId = user?.id;
  const enabled = !!userId && userId !== "demo-user";
  const { catalog, loading: catalogLoading } = useQuestionCatalog(userId, enabled);
  const { locked, loading: historyLoading, markLocked } = useLockedAnswers(userId, enabled, catalog);

  const pool = React.useMemo(
    () => materialPracticePool(catalog, { subject, topic: materialTopic(subject, topicLabel) }),
    [catalog, subject, topicLabel],
  );
  const answeredCount = pool.reduce((n, q) => n + (locked.has(questionIdentity(q)) ? 1 : 0), 0);
  const correctCount = pool.reduce((n, q) => n + (locked.get(questionIdentity(q))?.isCorrect ? 1 : 0), 0);
  const pending = React.useMemo(() => pool.filter((q) => !locked.has(questionIdentity(q))), [pool, locked]);

  const [current, setCurrent] = React.useState<Question | null>(null);
  const [selected, setSelected] = React.useState<Answer | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [saveError, setSaveError] = React.useState<string | null>(null);
  const answerClock = useQuestionResponseClock(current ? questionIdentity(current) : "none", enabled && !!current && selected === null && !saving && !catalogLoading && !historyLoading);

  // Mantém a questão atual enquanto ela não foi respondida; depois usa a próxima pendente.
  React.useEffect(() => {
    if (current && selected === null && pending.some((q) => questionIdentity(q) === questionIdentity(current))) return;
    if (selected !== null) return;
    const next = pending[0] ?? null;
    setCurrent(next);
  }, [pending, current, selected]);

  const feedback = selected !== null && current ? selected === current.answer : null;

  const choose = async (letter: Answer) => {
    if (!answerClock.canAnswer() || !current || !userId || selected !== null || saving) return;
    const isCorrect = letter === current.answer;
    setSelected(letter);
    setSaving(true);
    setSaveError(null);
    const row: TrainerAnswerRow = {
      id: crypto.randomUUID(),
      user_id: userId,
      question_id: current.id,
      question_source: current.source,
      question_table: current.table,
      contest_name: current.contest,
      subject: current.subject,
      selected_answer: letter,
      official_answer: current.answer,
      is_correct: isCorrect,
      asked_for_help: false,
      topic: questionTopic(current),
      response_seconds: answerClock.readSeconds(),
    };
    try {
      const error = await insertTrainerAnswer(row);
      if (error) throw error;
      markLocked(current, { selected: letter, isCorrect });
    } catch (error) {
      console.error("Falha ao gravar resposta por assunto", error);
      setSaveError("Não foi possível salvar esta resposta agora. Tente novamente.");
      toast.warning("A resposta não foi gravada. Tente de novo.");
      setSelected(null);
    } finally {
      setSaving(false);
    }
  };

  const next = () => {
    setSelected(null);
    setSaveError(null);
    setCurrent(null);
  };

  if (!enabled) {
    return <p className="en-tp-note">Entre na sua conta para resolver as questões deste assunto e registrar seu desempenho.</p>;
  }
  if (catalogLoading || historyLoading) {
    return <p className="en-tp-note"><Loader2 className="en-tp-spin" aria-hidden="true" /> Preparando as questões deste assunto…</p>;
  }
  if (!pool.length) {
    return <p className="en-tp-note">Ainda não há questões registráveis para este assunto no treinador.</p>;
  }

  const pct = answeredCount ? Math.round((correctCount / answeredCount) * 100) : 0;
  const done = !current && selected === null;

  return (
    <section className="en-tp" aria-label={`Questões do assunto ${topicLabel}`}>
      <header className="en-tp-head">
        <div>
          <p className="en-tp-kicker">Prática registrada · {subject}</p>
          <h3>Questões do assunto</h3>
        </div>
        <dl className="en-tp-stats">
          <div><dt>Respondidas</dt><dd>{answeredCount} de {pool.length}</dd></div>
          <div><dt>Acerto</dt><dd>{answeredCount ? `${pct}%` : "—"}</dd></div>
        </dl>
      </header>
      <div className="en-tp-bar" aria-hidden="true"><span style={{ width: `${pool.length ? (answeredCount / pool.length) * 100 : 0}%` }} /></div>

      {done && (
        <div className="en-tp-done" role="status">
          <CheckCircle2 aria-hidden="true" />
          <div>
            <strong>{pending.length ? "Próxima questão" : "Você respondeu todas as questões deste assunto."}</strong>
            <span>{pending.length ? "" : "Revise seus erros no treinador, com todas as tentativas registradas."}</span>
          </div>
        </div>
      )}

      {current && (() => {
        const view = optionsOf(current);
        return (
          <article className="en-tp-q">
            <p className="en-tp-meta">{current.contest} · {current.year} · {current.board}</p>
            {view.base ? <div className="en-tp-base">{view.base}</div> : null}
            <p className="en-tp-stem">{view.stem}</p>
            <p role="timer" className="text-sm tabular-nums">Tempo: {answerClock.seconds}s{selected === null && answerClock.remaining > 0 ? ` · Leia por mais ${answerClock.remaining}s` : ""}</p>
            <div className="en-tp-opts" role="group" aria-label="Alternativas">
              {view.options.map((o) => {
                const state =
                  selected === null ? "" : o.letter === current.answer ? "ok" : o.letter === selected ? "erro" : "";
                return (
                  <button
                    key={o.letter}
                    type="button"
                    className="en-tp-opt"
                    data-s={state}
                    disabled={!answerClock.ready || selected !== null || saving}
                    onClick={() => void choose(o.letter)}
                  >
                    <b>{o.letter}</b>
                    <span>{o.text}</span>
                  </button>
                );
              })}
            </div>
            {saveError ? <p className="en-tp-error" role="alert">{saveError}</p> : null}
            {selected !== null && (
              <div className="en-tp-feedback" data-ok={feedback} role="status">
                <strong>{feedback ? "Resposta correta" : `Gabarito: ${current.answer}`}</strong>
                {current.explanation?.trim() ? <p>{current.explanation}</p> : null}
                <button type="button" className="en-tp-next" onClick={next} disabled={saving}>
                  {pending.length > 1 ? "Próxima questão" : "Concluir"} <ChevronRight aria-hidden="true" />
                </button>
              </div>
            )}
          </article>
        );
      })()}
    </section>
  );
}
