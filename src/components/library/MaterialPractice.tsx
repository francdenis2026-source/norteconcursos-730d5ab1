import { useQuestionResponseClock } from "@/hooks/useQuestionResponseClock";
import { examOriginLabel } from "@/lib/examLabel";
import { DidacticSourceNotice } from "@/components/dashboard/DidacticSourceNotice";
import { AnswerFeedback } from "@/components/dashboard/AnswerFeedback";
import { isPracticeOfficialSource } from "@/lib/materialPracticeReview";
import { useEffect, useMemo, useState } from "react";
import { useLockedAnswers } from "@/hooks/useLockedAnswers";
import { AnsweredTag } from "@/components/questions/AnsweredTag";
import { questionIdentity } from "@/lib/questionIdentity";
import type { PreviousAnswer } from "@/lib/answerHistory";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "@tanstack/react-router";
import { useQuestionCatalog, useQuestionTexts } from "@/hooks/useQuestionCatalog";
import { Button } from "@/components/ui/button";
import { QuestionFigures } from "@/components/dashboard/QuestionFigures";
import { QuestionSupportText } from "@/components/library/QuestionSupportText";
import { QuestionText } from "@/components/dashboard/QuestionText";
import { parseQuestion, shuffled, type Answer, type Question } from "@/lib/questionFormat";
import {
  materialPracticePool,
  matchesMaterialScope,
  authoredMaterialPractice,
  mergeMaterialPractice,
  materialPracticeSearch,
  MATERIAL_PRACTICE_BATTERY_SIZE,
  type MaterialPracticeScope,
} from "@/lib/materialPractice";

export function MaterialPractice({
  userId,
  materialId,
  scope,
  label,
  authoredQuiz = [],
  authoredKey = label,
  authoredReview,
}: {
  userId: string;
  materialId?: string | undefined;
  scope: MaterialPracticeScope;
  label: string;
  authoredQuiz?: { q: string; a: boolean; why: string }[] | undefined;
  authoredKey?: string | undefined;
  authoredReview?: unknown;
}) {
  // O acervo só é baixado quando o aluno pede a bateria: abrir a aba não transfere dados.
  const [requested, setRequested] = useState(false);
  const { catalog, loading: catalogLoading, error: catalogError, reload } = useQuestionCatalog(
    userId,
    requested && !!userId && userId !== "demo-user",
  );
  // O catálogo vem sem enunciado: busca o texto só das questões deste recorte antes de montar a bateria.
  const { law, article, subject, contest, topic } = scope;
  const candidates = useMemo(
    () => catalog.filter((q) => q.source !== "personal" && matchesMaterialScope(q, { law, article, subject, contest, topic })),
    [catalog, law, article, subject, contest, topic],
  );
  const texts = useQuestionTexts(candidates, requested);
  const loading = catalogLoading || texts.loading;
  const error = catalogError ?? (texts.error ? "Não foi possível carregar o texto das questões." : null);
  const catalogPool = useMemo(
    () => materialPracticePool(texts.questions.filter((q) => q.text.trim()), { law, article, subject, contest, topic }),
    [texts.questions, law, article, subject, contest, topic],
  );
  const authored = useMemo(
    () => authoredMaterialPractice(authoredQuiz, scope, authoredKey, label, authoredReview),
    [authoredQuiz, scope, authoredKey, label, authoredReview],
  );
  // A presença de quiz no banco não equivale a uma revisão válida: a validação
  // compara cada item com a versão efetivamente aprovada, não só um status legado.
  // Não liberar exercícios normativos sem a conferência formal correspondente.
  const reviewRequired = Boolean(
    scope.law ||
      scope.article ||
      /direito|legisla|contabilidade|reda[çc][ãa]o oficial/i.test(
        `${scope.subject ?? ""} ${label}`,
      ),
  );
  const authoredAwaitingReview = (reviewRequired || authoredKey.startsWith("pcac-2026-") || /^informatica-(?:01|03|04|05)-/.test(authoredKey)) && authoredQuiz.length > 0 && authored.length === 0;
  const pool = useMemo(() => mergeMaterialPractice(catalogPool, authored), [catalogPool, authored]);
  const [session, setSession] = useState<{ questions: Question[]; id: number } | null>(null);
  const search = materialPracticeSearch(scope);
  return (
    <section
      className="surface-card min-w-0 space-y-4 p-4 sm:p-5"
      aria-label={`Praticar: ${label}`}
    >
      <header className="space-y-1">
        <h3 className="font-bold">Praticar: {label}</h3>
        <p className="text-sm text-muted-foreground">
          Bateria de até {MATERIAL_PRACTICE_BATTERY_SIZE} questões do assunto, sem repetir itens para completar a quantidade.
        </p>
      </header>
      {authoredAwaitingReview && (
        <p className="rounded-lg border p-3 text-sm text-muted-foreground">
          Este material possui {authoredQuiz.length} exercício(s) autoral(is) em revisão de
          conteúdo e fontes. Eles não entram na bateria até a validação correspondente.
          Questões já elegíveis do acervo geral continuam acessíveis.
        </p>
      )}
      {!requested ? (
        <div className="space-y-2">
          <p className="text-sm" aria-live="polite">
            {authored.length > 0 ? `${authored.length} exercícios autorais deste material. ` : ""}
            As questões do acervo são carregadas só quando você decide praticar.
          </p>
          <Button variant="outline" onClick={() => setRequested(true)}>
            Preparar bateria de questões
          </Button>
        </div>
      ) : loading && !authored.length ? (
        <p role="status">Conferindo questões disponíveis…</p>
      ) : error && !authored.length ? (
        <div role="alert">
          <p>Não foi possível carregar as questões.</p>
          <Button variant="outline" onClick={() => void (catalogError ? reload() : texts.retry())}>
            Tentar novamente
          </Button>
        </div>
      ) : (
        <>
          <p className="text-sm" aria-live="polite">
            <strong>{pool.length}</strong> itens disponíveis neste recorte.
            {authored.length > 0 && (
              <span className="mt-1 block text-xs text-muted-foreground">
                {authored.length} exercícios autorais do material ·{" "}
                {loading ? "consultando o acervo…" : `${catalogPool.length} questões do acervo`}. O
                link abaixo explora o acervo separado.
              </span>
            )}
            {error && authored.length > 0 && (
              <span role="status" className="mt-1 block text-xs">
                O acervo está indisponível; os exercícios do material continuam disponíveis.
              </span>
            )}
            {pool.length < MATERIAL_PRACTICE_BATTERY_SIZE && ` A cobertura de ${MATERIAL_PRACTICE_BATTERY_SIZE} questões ainda não foi atingida.`}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              disabled={!pool.length}
              onClick={() => setSession({ questions: shuffled(pool).slice(0, MATERIAL_PRACTICE_BATTERY_SIZE), id: Date.now() })}
            >
              {session ? "Nova bateria" : `Iniciar ${Math.min(MATERIAL_PRACTICE_BATTERY_SIZE, pool.length)} questões`}
            </Button>
            <Button asChild variant="outline">
              <Link to="/dashboard/question-trainer" search={search}>
                Explorar questões deste assunto
              </Link>
            </Button>
          </div>
          {!pool.length && (
            <p className="text-sm text-muted-foreground">
              Não há questões elegíveis identificadas para este assunto. O filtro permanece
              específico; continue com a leitura e a explicação.
            </p>
          )}
        </>
      )}
      <p className="text-xs text-muted-foreground">
        {materialId
          ? "As respostas dos exercícios autorais deste material são salvas automaticamente no seu histórico e desempenho. Para registrar questões do acervo geral, use o treinador completo."
          : "Este teste rápido é complementar. Para registrar suas respostas no histórico e desempenho, use o treinador completo."}
      </p>
      {session && <PracticeSession key={session.id} questions={session.questions} userId={userId} materialId={materialId} authoredKey={authoredKey} />}
    </section>
  );
}
export function PracticeSession({ questions, userId, materialId, authoredKey, materialIdForQuestion }: { questions: Question[]; userId: string; materialIdForQuestion?: ((q: Question) => string | undefined) | undefined; materialId?: string | undefined; authoredKey: string }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const correct = questions.filter((q, i) => answers[i] === q.answer).length;
  const [finished, setFinished] = useState(false);
  const [round, setRound] = useState(0);
  const answerClock = useQuestionResponseClock(`${round}:${index}:${questions[index]?.id ?? "none"}`, !finished && !answers[index]);
  const [savedAnswers, setSavedAnswers] = useState(0);
  const [saveErrors, setSaveErrors] = useState(0);
  const [pendingSaves, setPendingSaves] = useState(0);
  // Trava de primeira tentativa: respostas já dadas (no treinador ou nos exercícios do material) aparecem marcadas e não contam de novo.
  const live = !!userId && userId !== "demo-user";
  const { locked } = useLockedAnswers(userId, live, questions);
  const [materialPast, setMaterialPast] = useState<Map<string, PreviousAnswer>>(() => new Map());
  useEffect(() => {
    if (!live) return;
    const ids = [...new Set(questions.map((q) => materialIdForQuestion?.(q) ?? materialId).filter((v): v is string => !!v))];
    if (!ids.length) return;
    let alive = true;
    void Promise.resolve(
      supabase.from("material_practice_responses").select("material_id,item_index,selected_answer,is_correct,created_at")
        .eq("user_id", userId).in("material_id", ids).order("created_at").limit(5000),
    ).then(({ data }) => {
      if (!alive || !data) return;
      const m = new Map<string, PreviousAnswer>();
      for (const r of data) { const k = `${r.material_id}:${r.item_index}`; if (!m.has(k)) m.set(k, { selected: r.selected_answer as Answer, isCorrect: r.is_correct, at: r.created_at }); }
      setMaterialPast(m);
    }).catch(() => { /* sem histórico: segue como primeira tentativa */ });
    return () => { alive = false; };
  }, [live, userId, materialId, materialIdForQuestion, questions]);
  const recordIdOf = (q: Question) => materialIdForQuestion ? materialIdForQuestion(q) : materialId && q.id.startsWith(`material:${authoredKey}:`) ? materialId : undefined;
  const pastOf = (q: Question): PreviousAnswer | undefined => {
    const rid = recordIdOf(q);
    if (rid) return materialPast.get(`${rid}:${Number(q.id.slice(q.id.lastIndexOf(":") + 1))}`);
    return (locked as Map<string, PreviousAnswer>).get(questionIdentity(q));
  };
  if (finished)
    return (
      <div role="status" className="rounded-xl border bg-muted/40 p-4">
        <h4 className="font-bold">
          Resultado: {correct} de {questions.length}
        </h4>
        <p className="mt-2 text-sm">
          {savedAnswers > 0
            ? `${savedAnswers} resposta(s) dos exercícios do material registrada(s) no seu histórico e desempenho.`
            : "As respostas desta bateria não foram registradas no histórico."}
          {saveErrors > 0 && ` ${saveErrors} resposta(s) não puderam ser salvas; confira sua conexão e tente novamente no próximo treino.`}
        </p>
        <Button
          className="mt-3"
          variant="outline"
          onClick={() => {
            setRound(n => n + 1);
            setIndex(0);
            setAnswers({});
            setFinished(false);
          }}
        >
          Refazer bateria
        </Button>
      </div>
    );
  const q = questions[index]!;
  const parsed = parseQuestion(q.text);
  const hasOptions = parsed.options.length > 0;
  const options = hasOptions
    ? parsed.options
    : [
        { letter: "C" as const, text: "Certo" },
        { letter: "E" as const, text: "Errado" },
      ];
  const labelFor = (answer: Answer) => (hasOptions ? `Alternativa ${answer}` : answer === "C" ? "Certo" : "Errado");
  const past = pastOf(q);
  // Questão já respondida antes: mostra a resposta anterior e não deixa responder de novo.
  const picked = answers[index] ?? past?.selected;
  const isCorrect = picked === q.answer;
  return (
    <div className="min-w-0 space-y-4 border-t pt-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <p>Questão {index + 1} de {questions.length} · {examOriginLabel(q)}</p>
        <span className="rounded-full border px-2.5 py-1 font-semibold" aria-label={`Dificuldade ${q.difficulty}`}>
          Dificuldade: {q.difficulty}
        </span>
      </div>
      <p role="timer" className="text-sm tabular-nums text-muted-foreground">Tempo: {answerClock.seconds}s{!picked && answerClock.remaining > 0 ? ` · Leia por mais ${answerClock.remaining}s` : ""}</p>
      {past && (
        <p className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground" role="note">
          <AnsweredTag past={past} /> Você já respondeu esta questão. Não responda de novo: veja a sua resposta e a explicação abaixo.
        </p>
      )}
      <DidacticSourceNotice provenance={q.didacticProvenance} />
      {parsed.base && (
        <aside className="max-h-80 overflow-auto whitespace-pre-wrap rounded-xl border bg-muted/40 p-3 text-sm">
          <strong>{parsed.baseLabel}</strong>
          <QuestionSupportText text={parsed.base} citesLines={/linhas?\s+\d+/i.test(q.text)} />
        </aside>
      )}
      <QuestionText text={parsed.stem} />
      <QuestionFigures urls={q.figures} illustrations={parsed.illustrations} />
      <div className="space-y-2">
        {options.map((o) => (
          <button
            type="button"
            key={o.letter}
            disabled={!!picked || !answerClock.ready}
            aria-pressed={picked === o.letter}
            onClick={() => {
              if (picked || !answerClock.canAnswer()) return;
              setAnswers((a) => ({ ...a, [index]: o.letter }));
              const recordId = recordIdOf(q);
              if (recordId && userId !== "demo-user" && !past) {
                const itemIndex = Number(q.id.slice(q.id.lastIndexOf(":") + 1));
                setPendingSaves((n) => n + 1);
                void Promise.resolve(
                  supabase.rpc("record_material_practice_answer", {
                    p_attempt_id: crypto.randomUUID(),
                    p_material_id: recordId,
                    p_item_index: itemIndex,
                    p_selected_answer: o.letter === "C" ? "C" : "E",
                    p_response_seconds: Math.min(
                      900,
                      answerClock.readSeconds(),
                    ),
                  }),
                )
                  .then(({ error }) => {
                    if (error) setSaveErrors((n) => n + 1);
                    else setSavedAnswers((n) => n + 1);
                  })
                  .catch(() => setSaveErrors((n) => n + 1))
                  .finally(() => setPendingSaves((n) => Math.max(0, n - 1)));
              }
            }}
            className={`flex min-h-11 w-full gap-3 rounded-xl border p-3 text-left text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${picked && o.letter === q.answer ? "border-emerald-500 bg-emerald-500/10" : picked === o.letter ? "border-rose-500 bg-rose-500/10" : "hover:bg-muted"}`}
          >
            <strong>{o.letter}</strong>
            <span className="min-w-0 break-words">
              <QuestionText text={o.text} />
            </span>
          </button>
        ))}
      </div>
      {picked && (
        <div className="space-y-3">
          <AnswerFeedback
            selected={labelFor(picked)}
            answer={labelFor(q.answer)}
            correct={isCorrect}
            sourceLabel="Gabarito"
          >
            <div className="space-y-3">
              <section>
                <h3 className="mb-1 text-sm font-bold">Entenda a resposta</h3>
                <QuestionText text={q.explanation} />
              </section>
              {!isCorrect && q.wrongFeedback && (
                <section className="rounded-lg border border-rose-500/30 bg-rose-500/5 p-3">
                  <h3 className="mb-1 text-sm font-bold">Onde estava o erro</h3>
                  <QuestionText text={q.wrongFeedback} />
                </section>
              )}
              {q.resolutionSteps && q.resolutionSteps.length > 0 && (
                <section>
                  <h3 className="mb-1 text-sm font-bold">Como resolver</h3>
                  <ol className="list-decimal space-y-1 pl-5 text-sm">
                    {q.resolutionSteps.map((step, stepIndex) => <li key={stepIndex}><QuestionText text={step} /></li>)}
                  </ol>
                </section>
              )}
              {q.studyTip && (
                <section className="rounded-lg border bg-muted/40 p-3">
                  <h3 className="mb-1 text-sm font-bold">Dica de prova</h3>
                  <QuestionText text={q.studyTip} />
                </section>
              )}
            </div>
          </AnswerFeedback>
          {q.legalBasis
            .filter((b) => b.url && isPracticeOfficialSource(b.url))
            .map((b) => (
              <a
                key={`${b.url}:${b.artigo}`}
                href={b.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm underline"
              >
                Conferir fonte oficial{b.artigo ? ` · ${b.artigo}` : ""}
              </a>
            ))}
          <Button
            disabled={pendingSaves > 0}
            onClick={() =>
              index + 1 === questions.length ? setFinished(true) : setIndex(index + 1)
            }
          >
            {pendingSaves > 0 ? "Salvando resposta…" : index + 1 === questions.length ? "Ver resultado" : "Próxima questão"}
          </Button>
        </div>
      )}
    </div>
  );
}
