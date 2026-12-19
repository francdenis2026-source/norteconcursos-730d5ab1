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
import { acreDateKey } from "@/lib/acreTime";
import "@/styles/daily-player.css";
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
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  X,
} from "lucide-react";
import { guestChallengeSupabase } from "@/integrations/supabase/client";
import { Progress } from "@/components/ui/progress";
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

const SCENE = ["/media/hero/exam-hall.webp", "/media/brand/carreiras-relogio.webp"] as const;
let scene: Promise<unknown> | null = null;
/** Fundo e relógio prontos para pintar; aparecem no mesmo quadro. */
function sceneReady() {
  if (typeof window === "undefined") return Promise.resolve();
  scene ??= Promise.race([
    Promise.all(
      SCENE.map((src) => {
        const image = new Image();
        image.src = src;
        return image.decode().catch(() => undefined);
      }),
    ),
    new Promise((resolve) => window.setTimeout(resolve, 4000)),
  ]);
  return scene;
}

type Round = { day: string; remaining: number; available: number; subjects: [string, number][] };
const ROUND_KEY = "norte:desafio-rodada";
/** Último resumo visto hoje, só para mostrar o quadro na hora; o servidor continua decidindo a rodada. */
function readRound(): Round | null {
  try {
    const saved = JSON.parse(localStorage.getItem(ROUND_KEY) ?? "null") as Round | null;
    return saved && saved.day === acreDateKey() && Array.isArray(saved.subjects) ? saved : null;
  } catch {
    return null;
  }
}


// Página pública do Desafio Diário — as MESMAS 10 questões oficiais pra
// todo visitante, no mesmo dia (fuso do Acre, relógio do servidor). Fica
// FORA do /dashboard de propósito: quem não tem conta nunca entra no
// painel/área do cliente. A única porta de leitura do banco pra visitante
// é public.get_daily_guest_questions() (SECURITY DEFINER) — a tabela
// official_exam_questions não tem policy de SELECT para anon.
export const Route = createFileRoute("/desafio-diario")({
  component: DesafioDiario,
  // Ao apontar ou tocar no link, as duas imagens já começam a baixar.
  loader: () => void sceneReady(),
  head: () => ({
    links: SCENE.map((href) => ({ rel: "preload", as: "image", href, type: "image/webp", fetchPriority: "high" as const })),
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
  const [round, setRound] = React.useState<Round | null>(null);
  React.useEffect(() => setRound(readRound()), []);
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
        const bySubject = new Map<string, number>();
        for (const { subject } of daily) bySubject.set(subject, (bySubject.get(subject) ?? 0) + 1);
        try {
          localStorage.setItem(
            ROUND_KEY,
            JSON.stringify({ day, remaining: remainingToday, available: daily.length, subjects: [...bySubject] } satisfies Round),
          );
        } catch {
          /* sem armazenamento: o quadro aparece quando a rodada chegar */
        }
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
    const bySubject = new Map<string, number>();
    for (const { subject } of questions) bySubject.set(subject, (bySubject.get(subject) ?? 0) + 1);
    const current: Round = { day: roundDate, remaining, available: questions.length, subjects: [...bySubject] };
    return (
      <IntroBriefing
        round={current}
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
      return <IntroBriefing round={round} onStart={startChallenge} busy />;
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

  if (!question) return null;
  return (
    <QuestionPlayer
      key={question.id}
      question={question}
      index={index}
      total={questions.length}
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
  );
}

function IntroBriefing({ round, onStart, busy = false }: { round: Round | null; onStart: () => void; busy?: boolean }) {
  const completed = round ? GUEST_DAILY_LIMIT - round.remaining : 0;
  const dateLabel = round
    ? new Date(round.day + "T12:00:00-05:00").toLocaleDateString("pt-BR", { day: "numeric", month: "long", timeZone: "America/Rio_Branco" })
    : "hoje";

  return (
    <ChallengeEntry
      title="Desafio diário"
      text="Questões de provas oficiais, com gabarito comentado após cada resposta. Grátis e sem cadastro."
      action={
        <button type="button" className="np-submit" onClick={onStart} disabled={busy} aria-busy={busy}>
          {completed > 0 ? "Continuar desafio" : "Iniciar desafio"}
          {busy ? <Loader2 className="np-spin" aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
        </button>
      }
    >
      <h2>
        Rodada de <time dateTime={round?.day}>{dateLabel}</time>
      </h2>
      <dl className="np-score">
        <div>
          <dt>{round?.remaining === 1 ? "questão restante" : "questões restantes"}</dt>
          <dd>{round ? Math.min(round.remaining, round.available) : GUEST_DAILY_LIMIT}</dd>
        </div>
        <div>
          <dt>{round?.subjects.length === 1 ? "disciplina" : "disciplinas"}</dt>
          <dd>{round ? round.subjects.length : "…"}</dd>
        </div>
      </dl>
      <ol className="np-bubbles" aria-label={`${completed} de ${GUEST_DAILY_LIMIT} questões respondidas`}>
        {Array.from({ length: GUEST_DAILY_LIMIT }, (_, i) => (
          <li key={i} aria-hidden="true" data-complete={i < completed} />
        ))}
      </ol>
      <ul className="np-subjects" aria-label="Questões por disciplina">
        {round
          ? round.subjects.map(([name, count]) => (
              <li key={name}>
                {name} <b>{count}</b>
              </li>
            ))
          : Array.from({ length: 8 }, (_, i) => <li key={i} className="np-ghost" aria-hidden="true">&nbsp;</li>)}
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
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => {
    let active = true;
    void sceneReady().then(() => active && setReady(true));
    return () => {
      active = false;
    };
  }, []);
  const shown = ready ? "" : undefined;
  return (
    <PublicPage page="/desafio-diario" name="challenge">
      <section className="np-challenge__call" aria-busy={busy}>
        <h1>{title}</h1>
        <p role={busy ? "status" : undefined}>{text}</p>
        {busy ? <Loader2 className="np-spin" aria-hidden="true" /> : action}
        <small>Nova rodada à meia-noite, no horário do Acre.</small>
      </section>
      <img className="np-challenge__scene" src={SCENE[0]} alt="" width={1440} height={810} data-ready={shown} fetchPriority="high" decoding="sync" />
      <img
        className="np-challenge__watch"
        src={SCENE[1]}
        data-ready={shown}
        decoding="sync"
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
    <div className="nh dq" data-answered={answered || undefined}>
      <header className="dq-top">
        <Link to="/" className="nh-btn" aria-label="Sair do desafio">
          <ArrowLeft aria-hidden="true" /> <span>Sair</span>
        </Link>
        <div className="dq-progress">
          <h1>
            Questão {index + 1} <span>de {total}</span>
          </h1>
          <ol aria-label={`${index + (answered ? 1 : 0)} de ${total} questões respondidas nesta rodada`}>
            {Array.from({ length: total }, (_, i) => (
              <li key={i} aria-hidden="true" data-state={i < index || (i === index && answered) ? "done" : i === index ? "now" : undefined} />
            ))}
          </ol>
        </div>
        <dl aria-label="Resultado de hoje">
          <div data-kind="right">
            <dt>certas</dt>
            <dd>{correct}</dd>
          </div>
          <div data-kind="wrong">
            <dt>erradas</dt>
            <dd>{wrong}</dd>
          </div>
        </dl>
        <QuestionTimer seconds={seconds} completed={answered} paused={paused} compact />
      </header>

      <main className="dq-body north-page">
        <article className="dq-question" tabIndex={0} aria-label="Questão">
          <header>
            <p>
              <strong>{question.subject}</strong>
              <span>{examOriginLabel(question)}</span>
            </p>
            <ReadingSizeInline />
          </header>
          {parsed.base && (
            <section aria-label={parsed.baseLabel} className="dq-base">
              <QuestionSupportText text={parsed.base} citesLines={/(^|\W)linhas?\s+\d+/i.test(parsed.stem)} />
            </section>
          )}
          <QuestionProse text={parsed.stem} className="dq-stem" />
          <QuestionFigures urls={question.figures} illustrations={parsed.illustrations} />
          <QuestionCode question={question} className="dq-code" />
        </article>
        {answered && (
          <section ref={explanationRef} className="dq-explain" aria-label="Explicação da resposta" tabIndex={0}>
            <AnswerFeedback
              selected={selected === "C" ? "Certo" : "Errado"}
              answer={question.answer === "C" ? "Certo" : "Errado"}
              correct={isCorrect}
              sourceLabel="Gabarito oficial"
              elapsedSeconds={seconds}
            />
            {explanation.main ? (
              <>
                <h2>Entenda a resposta</h2>
                <p>{explanation.main}</p>
              </>
            ) : (
              <h2>Consulte as fontes oficiais abaixo</h2>
            )}
            {explanation.example && (
              <>
                <h2>Exemplo prático</h2>
                <p>{explanation.example}</p>
              </>
            )}
            {question.legalBasis.length > 0 && (
              <nav aria-label="Fontes oficiais">
                {question.legalBasis.map((basis, i) => (
                  <a key={i} href={basisHref(basis)} target="_blank" rel="noreferrer">
                    {basis.title || basis.lei || "Consultar fonte oficial"}
                  </a>
                ))}
              </nav>
            )}
            <details>
              <summary>Continuar estudando esta disciplina</summary>
              <QuestionStudyCompanion subject={question.subject} answered={answered} />
            </details>
          </section>
        )}
      </main>

      <footer role="group" aria-label="Responder à questão" className="dq-dock">
        <TacticalCrosshair />
        {(["C", "E"] as const).map((answer) => (
          <button
            key={answer}
            type="button"
            data-aim
            data-answer={answer}
            className="dq-answer"
            aria-pressed={selected === answer}
            data-state={
              answered ? (answer === question.answer ? "right" : selected === answer ? "wrong" : undefined) : undefined
            }
            disabled={answered || !answerClock.ready}
            onClick={() => onSelect(answer)}
          >
            {answer === "C" ? <Check aria-hidden="true" /> : <X aria-hidden="true" />}
            {answer === "C" ? "Certo" : "Errado"}
          </button>
        ))}
        {answered ? (
          <button type="button" className="np-submit" onClick={onNext}>
            {isLast ? "Ver resultado" : "Próxima questão"} <ArrowRight aria-hidden="true" />
          </button>
        ) : (
          <button type="button" data-aim className="np-submit" disabled={!answerClock.ready || !selected} onClick={onSubmit}>
            {!answerClock.ready ? `Leia por mais ${answerClock.remaining}s` : "Confirmar resposta"}
          </button>
        )}
      </footer>
    </div>
  );
}
