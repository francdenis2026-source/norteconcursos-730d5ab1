import { examOriginLabel } from "@/lib/examLabel";
import { ReadingSizeInline } from "@/components/accessibility/ReadingSizeInline";
import { QuestionText } from "@/components/dashboard/QuestionText";
import { QuestionCode } from "@/components/dashboard/QuestionCode";
import { QuestionTimer } from "@/components/dashboard/QuestionTimer";
import { QuestionProse } from "@/components/dashboard/QuestionProse";
import { QuestionSupportText } from "@/components/library/QuestionSupportText";
import { QuestionStudyCompanion } from "@/components/dashboard/QuestionStudyCompanion";
import { useQuestionResponseClock } from "@/hooks/useQuestionResponseClock";
import { AnswerFeedback } from "@/components/dashboard/AnswerFeedback";
import { TacticalCrosshair } from "@/components/brand/TacticalCrosshair";
import { dispatchAimFeedback } from "@/lib/aimFeedback";
import "@/styles/daily-challenge.css";
import "@/styles/daily-mobile-fit.css";
import { PublicPage } from "@/components/landing/PublicPage";
import { QuestionFigures } from "@/components/dashboard/QuestionFigures";
import {
  dailyGuestQuestionPreviews,
  pendingGuestQuestions,
  guestContentKey,
} from "@/lib/dailyGuestQuestions";
import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BookOpenCheck,
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { guestChallengeSupabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import {
  GUEST_DAILY_LIMIT,
  getAcreDateKey,
  onAcreDayChange,
} from "@/lib/guestQuota";
import {
  type Answer,
  type Question,
  basisHref,
  shuffled,
  parseQuestion,
  splitExplanation,
  parseBasis,
} from "@/lib/questionFormat";

// Página pública do Desafio Diário — as MESMAS 10 questões oficiais pra
// todo visitante, no mesmo dia (fuso do Acre, relógio do servidor). Fica
// FORA do /dashboard de propósito: quem não tem conta nunca entra no
// painel/área do cliente. A única porta de leitura do banco pra visitante
// é public.get_daily_guest_questions() (SECURITY DEFINER) — a tabela
// official_exam_questions não tem policy de SELECT para anon.
export const Route = createFileRoute("/desafio-diario")({
  component: DesafioDiario,
  head: () => ({
    title: "Desafio diário grátis | Norte Concurso",
    meta: [
      {
        name: "description",
        content:
          "Responda 10 questões oficiais de concursos públicos por dia, sem cadastro. Mesmas questões pra todo mundo, todo dia.",
      },
      { property: "og:title", content: "Desafio diário grátis | Norte Concurso" },
      { property: "og:description", content: "Seu Campo de Treino Norte: 10 questões oficiais por dia, sem cadastro." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

type Step = "loading" | "blocked" | "intro" | "playing" | "done" | "error" | "unavailable";

function DesafioDiario() {
  const [step, setStep] = React.useState<Step>("loading");
  const [questions, setQuestions] = React.useState<Question[]>([]);
  const sessionToken = React.useRef<string | null>(null);
  const submitting = React.useRef(false);
  const [remaining, setRemaining] = React.useState(GUEST_DAILY_LIMIT);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [index, setIndex] = React.useState(0);
  const [selected, setSelected] = React.useState<Answer | null>(null);
  const [answered, setAnswered] = React.useState(false);
  const [correct, setCorrect] = React.useState(0);
  const [wrong, setWrong] = React.useState(0);
  const [roundDate, setRoundDate] = React.useState("");
  const [dayChanged, setDayChanged] = React.useState(false);
  const answerClock = useQuestionResponseClock(`${roundDate}:${index}:${questions[index]?.id ?? "none"}`, step === "playing" && !answered);

  // Virou o dia no Acre: as 10 questões grátis foram renovadas. Se a pessoa deixou a
  // aba aberta, recarrega para buscar o novo conjunto (sem interromper quem está jogando).
  React.useEffect(() => onAcreDayChange(() => setDayChanged(true)), []);
  React.useEffect(() => {
    if (dayChanged && step !== "playing") window.location.reload();
  }, [dayChanged, step]);

  React.useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const day = await getAcreDateKey(true);

        // A identidade anônima é criada pela Supabase Auth e persiste separada
        // da conta do estudante. O limite de signup anônimo por IP dificulta
        // reiniciar a cota simplesmente apagando o token local do desafio.
        const { data: authData, error: authError } = await guestChallengeSupabase.auth.getSession();
        if (authError) throw authError;
        if (!authData.session?.user) {
          const { data: anonymousData, error: anonymousError } =
            await guestChallengeSupabase.auth.signInAnonymously();
          if (anonymousError) throw anonymousError;
          if (!anonymousData.user) throw new Error("Não foi possível criar uma sessão gratuita.");
        }

        let existingToken: string | null = null;
        try {
          existingToken = window.localStorage.getItem(`norteconcurso:guest-session:${day}`);
        } catch {
          // A identidade anônima continua persistida pelo cliente Supabase.
        }
        const { data: token, error: sessionError } = await guestChallengeSupabase.rpc(
          "start_daily_guest_session",
          { p_existing_token: existingToken },
        );
        if (sessionError || !token) throw sessionError ?? new Error("Não foi possível iniciar a sessão.");
        sessionToken.current = String(token);
        try {
          window.localStorage.setItem(`norteconcurso:guest-session:${day}`, String(token));
        } catch {
          // O token permanece em memória até a aba ser fechada.
        }
        const [{ data: progressData, error: progressError }, { data, error }] = await Promise.all([
          guestChallengeSupabase.rpc("get_daily_guest_progress", { p_session_token: token }),
          guestChallengeSupabase
            .rpc("get_daily_guest_questions", { p_limit: 10 })
            .select(
              "id,contest_name,exam_year,career_name,exam_board,subject,question_text,difficulty,state,career_category",
            ),
        ]);
        if (progressError) throw progressError;
        if (error) throw error;
        if ((await getAcreDateKey(true)) !== day) {
          if (active) window.location.reload();
          return;
        }
        const progressRow = (Array.isArray(progressData) ? progressData[0] : progressData) as
          | { used?: number; answers?: Array<{ id: string; correct: boolean }> }
          | null;
        const preview = dailyGuestQuestionPreviews((data || []) as Record<string, unknown>[]);
        const serverAnswers = Array.isArray(progressRow?.answers) ? progressRow.answers : [];
        const progress = {
          day,
          used: Number(progressRow?.used ?? 0),
          answers: serverAnswers.map((answer: { id: string; correct: boolean }) => ({
            id: String(answer.id),
            key: guestContentKey(preview.find((q) => q.id === String(answer.id))?.text ?? String(answer.id)),
            correct: Boolean(answer.correct),
          })),
          legacyUsed: 0,
        };
        const remainingToday = Math.max(0, GUEST_DAILY_LIMIT - progress.used);
        const daily = shuffled(pendingGuestQuestions(preview, progress));
        if (!active) return;
        setRoundDate(day);
        setRemaining(remainingToday);
        setCorrect(progress.answers.filter((a) => a.correct).length);
        setWrong(progress.answers.filter((a) => !a.correct).length);
        setQuestions(daily);
        setStep(remainingToday <= 0 ? "blocked" : !daily.length ? "unavailable" : "intro");
      } catch (err) {
        if (active) {
          setErrorMessage(err instanceof Error ? err.message : "Não foi possível carregar.");
          setStep("error");
        }
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const startChallenge = () => {
    setIndex(0);
    setSelected(null);
    setAnswered(false);
    setStep("playing");
  };

  const question = questions[index];
  const submit = async () => {
    if (!answerClock.canAnswer() || !selected || !question || answered || submitting.current) return;
    submitting.current = true;
    try {
      if (!sessionToken.current) throw new Error("Sessão de visitante inválida. Recarregue o desafio.");
      const { data, error } = await guestChallengeSupabase.rpc("grade_daily_guest_answer", {
        p_session_token: sessionToken.current,
        p_question_id: question.id,
        p_selected_answer: selected,
      });
      if (error) throw error;
      const graded = (Array.isArray(data) ? data[0] : data) as
        | {
            is_correct: boolean;
            official_answer: string;
            explanation?: string | null;
            legal_basis?: unknown;
            law_version_checked_at?: string | null;
            used: number;
          }
        | null;
      if (!graded) throw new Error("O servidor não retornou a correção da questão.");
      const isCorrect = Boolean(graded.is_correct);
      const serverAnswer = String(graded.official_answer) as Answer;
      setQuestions((current) =>
        current.map((item) =>
          item.id === question.id
            ? {
                ...item,
                answer: serverAnswer,
                explanation: String(graded.explanation ?? ""),
                legalBasis: parseBasis(graded.legal_basis),
                checkedAt: graded.law_version_checked_at ? String(graded.law_version_checked_at) : null,
              }
            : item,
        ),
      );
      setRemaining(Math.max(0, GUEST_DAILY_LIMIT - Number(graded.used ?? 0)));
      setAnswered(true);
      dispatchAimFeedback(isCorrect ? "hit" : "miss");
      if (isCorrect) setCorrect((value) => value + 1);
      else setWrong((value) => value + 1);
    } catch {
      setErrorMessage(
        "Não foi possível registrar sua resposta no servidor. Verifique sua conexão e tente novamente.",
      );
      setStep("error");
    } finally {
      submitting.current = false;
    }
  };
  const next = () => {
    setSelected(null);
    setAnswered(false);
    if (index + 1 >= questions.length || remaining <= 0) {
      setStep("done");
    } else {
      setIndex((value) => value + 1);
    }
  };

  if (step === "intro") {
    return (
      <IntroBriefing
        day={roundDate}
        questions={questions}
        remaining={remaining}
        onStart={startChallenge}
      />
    );
  }

  if (step !== "playing") {
    const total = correct + wrong;
    const accuracy = total ? Math.round((correct / total) * 100) : 0;
    const reload = (
      <button type="button" className="np-submit" onClick={() => window.location.reload()}>
        Tentar de novo
      </button>
    );
    const register = (
      <Link to="/auth" search={{ mode: "register" }} className="np-submit">
        Criar conta grátis <ArrowRight aria-hidden="true" />
      </Link>
    );
    if (step === "loading")
      return <ChallengeEntry title="Desafio diário" text="Preparando as questões de hoje." busy />;
    if (step === "error")
      return (
        <ChallengeEntry
          title="O desafio não carregou"
          text={
            errorMessage?.startsWith("Não")
              ? errorMessage
              : "Verifique sua conexão com a internet e tente de novo. Suas respostas já registradas continuam salvas."
          }
          action={reload}
        />
      );
    if (step === "unavailable")
      return (
        <ChallengeEntry
          title="Sem novas questões agora"
          text="Não há novas questões liberadas para você nesta rodada. Sua cota não foi consumida por esta consulta."
          action={reload}
        />
      );
    return (
      <ChallengeEntry
        title={step === "done" ? `${accuracy}% de acerto` : "Treino de hoje concluído"}
        text={
          step === "done"
            ? "Você concluiu o desafio de hoje. Crie uma conta para continuar a preparação com o acervo da plataforma."
            : `Você já usou as ${GUEST_DAILY_LIMIT} respostas de hoje neste aparelho. Crie uma conta para continuar estudando.`
        }
        action={register}
      >
        <h2>Resultado de hoje</h2>
        <dl className="np-score">
          <div>
            <dt>certas</dt>
            <dd>{correct}</dd>
          </div>
          <div>
            <dt>erradas</dt>
            <dd>{wrong}</dd>
          </div>
        </dl>
        <Progress value={accuracy} aria-label={`${accuracy}% de acerto`} />
        <p>
          Já tem conta? <Link to="/auth">Entrar</Link>
        </p>
      </ChallengeEntry>
    );
  }

  return (
    <div className="daily-page" data-step={step}>
      <div className="daily-art" aria-hidden="true" />
      <div className="daily-controls">
        <div className="daily-identity"><ShieldCheck aria-hidden="true" /><span>NORTE <small>CAMPO DE TREINO</small></span></div>
        <Link to="/" className="daily-exit"><ArrowLeft aria-hidden="true" /> Sair do treino</Link>
      </div>

      <main className="daily-container daily-main">
        <div className="daily-workspace">
          {question && (
            <QuestionPlayer
              key={question.id}
              question={question}
              index={index}
              total={questions.length}
              remaining={remaining}
              selected={selected}
              answered={answered}
              correct={correct}
              wrong={wrong}
              onSelect={(letter) => {
                if (answered || !answerClock.canAnswer()) return;
                setSelected(letter);
              }}
              answerClock={answerClock}
              onSubmit={submit}
              onNext={next}
              isLast={index + 1 >= questions.length || remaining <= 0}
            />
          )}
        </div>
      </main>
    </div>
  );
}

function IntroBriefing({
  day,
  questions,
  remaining,
  onStart,
}: {
  day: string;
  questions: Question[];
  remaining: number;
  onStart: () => void;
}) {
  const subjects = new Map<string, number>();
  for (const { subject } of questions) {
    subjects.set(subject, (subjects.get(subject) ?? 0) + 1);
  }
  const completed = GUEST_DAILY_LIMIT - remaining;
  const dateLabel = new Date(day + "T12:00:00-05:00").toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    timeZone: "America/Rio_Branco",
  });

  return (
    <ChallengeEntry
      title="Desafio diário"
      text="Questões de provas oficiais, com gabarito comentado após cada resposta. Grátis e sem cadastro."
      action={
        <button type="button" className="np-submit" onClick={onStart}>
          {completed > 0 ? "Continuar desafio" : "Iniciar desafio"}
          <ArrowRight aria-hidden="true" />
        </button>
      }
    >
      <h2>
        Rodada de <time dateTime={day}>{dateLabel}</time>
      </h2>
      <dl className="np-score">
        <div>
          <dt>{remaining === 1 ? "questão restante" : "questões restantes"}</dt>
          <dd>{Math.min(remaining, questions.length)}</dd>
        </div>
        <div>
          <dt>{subjects.size === 1 ? "disciplina" : "disciplinas"}</dt>
          <dd>{subjects.size}</dd>
        </div>
      </dl>
      <ol className="np-bubbles" aria-label={`${completed} de ${GUEST_DAILY_LIMIT} questões respondidas`}>
        {Array.from({ length: GUEST_DAILY_LIMIT }, (_, i) => (
          <li key={i} aria-hidden="true" data-complete={i < completed} />
        ))}
      </ol>
      <ul className="np-subjects" aria-label="Questões por disciplina">
        {Array.from(subjects).map(([name, count]) => (
          <li key={name}>
            {name} <b>{count}</b>
          </li>
        ))}
      </ul>
    </ChallengeEntry>
  );
}

/** Entrada e estados do desafio: chamada, relógio sobre a prancheta e resumo da rodada. */
function ChallengeEntry({
  title,
  text,
  action,
  busy = false,
  children,
}: {
  title: string;
  text: string;
  action?: React.ReactNode;
  busy?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <PublicPage page="/desafio-diario" name="challenge">
      <section className="np-challenge__call" aria-busy={busy}>
        <h1>{title}</h1>
        <p role={busy ? "status" : undefined}>{text}</p>
        {busy ? <Loader2 className="np-spin" aria-hidden="true" /> : action}
        <small>Nova rodada à meia-noite, no horário do Acre.</small>
      </section>
      <img
        className="np-challenge__watch"
        src="/media/brand/carreiras-relogio.webp"
        alt=""
        width={719}
        height={892}
        fetchPriority="high"
      />
      {children && <section className="np-challenge__brief">{children}</section>}
    </PublicPage>
  );
}

function QuestionPlayer({
  question,
  index,
  total,
  remaining,
  selected,
  answered,
  correct,
  wrong,
  onSelect,
  answerClock,
  onSubmit,
  onNext,
  isLast,
}: {
  question: Question;
  index: number;
  total: number;
  remaining: number;
  selected: Answer | null;
  answered: boolean;
  correct: number;
  wrong: number;
  onSelect: (answer: Answer) => void;
  answerClock: ReturnType<typeof useQuestionResponseClock>;
  onSubmit: () => void;
  onNext: () => void;
  isLast: boolean;
}) {
  const seconds = answerClock.seconds;
  const paused = answerClock.paused;
  const parsed = parseQuestion(question.text);
  const explanation = splitExplanation(question.explanation);
  const isCorrect = selected === question.answer;
  const explanationRef = React.useRef<HTMLElement>(null);
  React.useEffect(() => {
    if (answered) explanationRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [answered]);
  return (
    <div className="daily-player">
      <aside className="daily-session" aria-label="Progresso do desafio">
        <img className="daily-session__photo" src="/media/hero/study-desk.webp" alt="" aria-hidden="true" decoding="async" />
        <span className="daily-eyebrow">DESAFIO DIÁRIO</span>
        <h1>Seu treino de hoje</h1>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="secondary">Desafio de segurança pública</Badge>
          <Badge variant="outline">{remaining} restantes hoje</Badge>
        </div>
        <div className="rounded-xl border bg-card px-4 py-3">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold">
              Questão {index + 1} de {total}
            </span>
            <span className="text-muted-foreground">
              {Math.round(((index + (answered ? 1 : 0)) / total) * 100)}% da rodada
            </span>
          </div>
          <Progress value={((index + (answered ? 1 : 0)) / total) * 100} className="h-1.5" />
        </div>
        <div className="daily-session__scores">
          <div data-kind="right">
            <strong>{correct}</strong>
            <span>Certas hoje</span>
          </div>
          <div data-kind="wrong">
            <strong>{wrong}</strong>
            <span>Erradas hoje</span>
          </div>
        </div>
        <p className="daily-session__tip">
          <BookOpenCheck size={18} /> Leia com atenção. As alternativas liberam após quatro segundos. A explicação aparece depois de confirmar sua
          resposta.
        </p>
        <p className="daily-session__renewal">Nova rodada à meia-noite do Acre.</p>
      </aside>
      <div className="daily-question-column">
        <div className="daily-reading" tabIndex={0} role="region" aria-label="Questão e explicação">
        <Card className="daily-question-card overflow-hidden">
          <CardContent className="p-5 md:p-7">
            <div className="daily-question-heading">
              <div>
                <span className="daily-eyebrow">SUA PRÁTICA DE HOJE</span>
                <h2>
                  Questão {index + 1} <span>de {total}</span>
                </h2>
              </div>
              <div className="question-timing-row" aria-label="Tempo de resolução">
                <QuestionTimer seconds={seconds} completed={answered} paused={paused} compact />
              </div>
            </div>
            <div className="daily-question-meta">
              <Badge>{examOriginLabel(question)}</Badge>
              <Badge variant="outline">Certo ou errado</Badge>
              <Badge variant="outline">{question.subject}</Badge>
              <Badge variant="outline">
                {question.contest} · {question.year}
              </Badge>
              <Badge variant="outline">{question.career}</Badge>
            </div>
            {parsed.base && (
              <details open className="mb-4 rounded-xl border bg-muted/40">
                <summary className="cursor-pointer px-4 py-3 text-sm font-semibold">
                  {parsed.baseLabel}
                </summary>
                <div className="max-h-80 overflow-y-auto px-4 pb-4">
                  <QuestionSupportText
                    text={parsed.base}
                    citesLines={/(^|\W)linhas?\s+\d+/i.test(parsed.stem)}
                  />
                </div>
              </details>
            )}
            <div className="daily-toolbar-row">
              <QuestionCode question={question} className="daily-question-code" />
              <ReadingSizeInline />
            </div>
            <QuestionProse text={parsed.stem} className="text-base font-medium md:text-lg" />
            <QuestionFigures urls={question.figures} illustrations={parsed.illustrations} />
          </CardContent>
        </Card>
        {answered && (
          <>
            <AnswerFeedback
              selected={selected === "C" ? "Certo" : "Errado"}
              answer={question.answer === "C" ? "Certo" : "Errado"}
              correct={isCorrect}
              sourceLabel="Gabarito oficial"
              elapsedSeconds={seconds}
            />
            <section
              ref={explanationRef}
              aria-label="Explicação da resposta"
              className="space-y-4 rounded-2xl border bg-card p-5 md:p-7"
            >
              <div>
                <h3 className="mb-2 text-sm font-bold">Entenda a resposta</h3>
                <p className="whitespace-pre-line text-sm leading-7">{explanation.main}</p>
              </div>
              {explanation.example && (
                <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950 dark:border-amber-700 dark:bg-amber-950/30 dark:text-amber-100">
                  <h3 className="mb-2 text-sm font-bold">Exemplo prático</h3>
                  <p className="whitespace-pre-line text-sm leading-7">{explanation.example}</p>
                </div>
              )}
              {question.legalBasis.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {question.legalBasis.map((basis, i) => (
                    <a
                      key={i}
                      href={basisHref(basis)}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border px-3 py-2 text-xs underline"
                    >
                      {basis.title || basis.lei || "Consultar fonte oficial"}
                    </a>
                  ))}
                </div>
              )}

            </section>
          </>
        )}
        {answered && (
          <details className="daily-study-extra">
            <summary>Continuar estudando esta disciplina <BookOpenCheck size={16} /></summary>
            <QuestionStudyCompanion subject={question.subject} answered={answered} />
          </details>
        )}
        </div>
        <div className="daily-answer-dock" aria-label="Responder à questão">
            <TacticalCrosshair />
            <p className="mt-5 text-xs font-bold uppercase tracking-wide text-muted-foreground">
              Julgue o item
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {(["C", "E"] as const).map((answer) => (
                <button
                  key={answer}
                  type="button"
                  data-aim
                  data-answer={answer}
                  aria-pressed={selected === answer}
                  disabled={answered || !answerClock.ready}
                  onClick={() => onSelect(answer)}
                  className={cn(
                    "daily-answer min-h-16 rounded-xl border-2 px-4 font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
                    selected === answer && !answered
                      ? "daily-answer-selected"
                      : "border-border bg-background",
                    answered &&
                      answer === question.answer &&
                      "border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200",
                    answered &&
                      selected === answer &&
                      !isCorrect &&
                      "border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200",
                  )}
                >
                  <span>{answer === "C" ? "Certo" : "Errado"}</span>
                  {answered && (answer === question.answer || selected === answer) && (
                    <span className="daily-answer__outcome">
                      {answer === question.answer ? (
                        <Check aria-hidden="true" size={14} />
                      ) : (
                        <XCircle aria-hidden="true" size={14} />
                      )}
                      {answer === question.answer ? "Gabarito" : "Sua resposta"}
                    </span>
                  )}
                </button>
              ))}
            </div>
            {!answered ? (
              <div className="mt-6 flex justify-end">
                <Button size="lg" data-aim disabled={!answerClock.ready || !selected} onClick={onSubmit}>
                  Confirmar resposta <Check className="ml-2 h-4 w-4" />
                </Button>
              </div>
            ) : (
              <Button size="lg" onClick={onNext}>{isLast ? "Ver resultado" : "Próxima questão"}<ArrowRight className="ml-2 h-4 w-4" /></Button>
            )}
        </div>
      </div>
    </div>
  );
}
