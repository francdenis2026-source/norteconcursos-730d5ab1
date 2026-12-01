import { useEffect, useRef, useState } from "react";
import { insertTrainerAnswer } from "@/lib/trainerAnswerQueue";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Eye,
  Loader2,
  LogIn,
  Search,
  Timer,
  X,
  XCircle,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuthStatus } from "@/components/auth/AuthStatusProvider";
import { questionCode, isQuestionTable } from "@/lib/questionIdentity";
import { parseQuestion } from "@/lib/questionFormat";
import "@/styles/question-code-lookup.css";

/** Código curto válido: NC- + 8 caracteres do alfabeto do banco (sem I, L, O, 0 e 1). */
const SHORT_CODE = /^NC-[A-HJKMNP-Z2-9]{8}$/;
/** Digita só o que pode compor o código; formata como NC-XXXXXXXX enquanto o usuário escreve. */
function sanitizeCodeInput(raw: string): string {
  let body = raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (body.startsWith("NC")) body = body.slice(2);
  body = body.replace(/[^A-HJKMNP-Z2-9]/g, "").slice(0, 8);
  return body ? `NC-${body}` : "";
}

// Questões com alternativas A) a E) escritas dentro do enunciado chegavam como Certo/Errado.
// Aqui o enunciado é separado das alternativas reais, para exibir múltipla escolha.
function normalizeQuestion(q: PublicQuestion): PublicQuestion {
  const parsed = parseQuestion(q.stem ?? "");
  if (parsed.options.length < 2) return q;
  const options = Object.fromEntries(parsed.options.map((o) => [o.letter, o.text]));
  const stem = [parsed.base, parsed.stem].filter(Boolean).join("\n\n") || q.stem;
  return { ...q, kind: "multiple_choice", stem, options };
}

type PublicQuestion = {
  code: string;
  kind: "multiple_choice" | "certo_errado";
  board: string | null;
  contest: string | null;
  career: string | null;
  year: number | null;
  subject: string | null;
  support_text: string | null;
  stem: string;
  options: Record<string, string>;
  needs_visual: boolean;
};

/**
 * Consulta uma questão pelo código curto (NC-XXXXXXXX).
 * Visitante: lê enunciado e alternativas, sem gabarito e sem responder.
 * Logado: além de ler, abre a questão no Treinador, que já grava a 1ª resposta única,
 * o tempo gasto e a pontuação do ranking.
 */
export function QuestionCodeLookup({
  className,
  variant = "section",
  openCode,
  openNonce = 0,
  hideForm = false,
}: {
  className?: string;
  /** "compact": campo discreto de uma linha para a Área do aluno; o resultado abre em um painel flutuante. */
  variant?: "section" | "compact";
  /** Código a abrir direto no modal (variante compacta). */
  openCode?: string | undefined;
  /** Muda a cada clique para reabrir o mesmo código. */
  openNonce?: number | undefined;
  /** Esconde o campo e usa só o modal. */
  hideForm?: boolean;
}) {
  const { isAuthenticated, user } = useAuthStatus();
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<{ correct: boolean; answer: string; first: boolean } | null>(
    null,
  );
  const [saving, setSaving] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [showHelp, setShowHelp] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const startedRef = useRef(0);
  const navigate = useNavigate();
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [opening, setOpening] = useState(false);
  const [question, setQuestion] = useState<PublicQuestion | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  type Prior = { selected_answer: string; is_correct: boolean; answered_at: string };
  const [ref, setRef] = useState<{ table: string; id: string } | null>(null);
  const [prior, setPrior] = useState<Prior | null>(null);
  const canAnswer = variant === "compact" && isAuthenticated && !!user;
  useEffect(() => {
    setSelected(null);
    setResult(null);
    setElapsed(0);
    setConfirming(false);
    setExplanation(null);
    setShowHelp(false);
    setRef(null);
    setPrior(null);
    if (!question || !canAnswer || !user) return;
    startedRef.current = Date.now();
    let alive = true;
    void (async () => {
      const { data } = await supabase.rpc("resolve_question_short_code", { p_code: question.code });
      const r = Array.isArray(data) ? data[0] : data;
      if (!alive || !r || !isQuestionTable(r.question_table)) return;
      setRef({ table: r.question_table, id: r.question_id });
      const { data: first } = await supabase
        .from("question_first_answers")
        .select("selected_answer,is_correct,answered_at")
        .eq("user_id", user.id)
        .eq("question_table", r.question_table)
        .eq("question_id", r.question_id)
        .maybeSingle();
      if (alive && first) {
        setPrior(first as Prior);
        return;
      }
      // Área de estudo PC-AC sem identificador: as respostas ficam em tabela própria, pelo texto.
      const { data: study } = await supabase
        .from("pcac_study_responses" as never)
        .select("selected,is_correct,answered_at")
        .eq("user_id", user.id)
        .eq("question_text", question.stem.slice(0, 600))
        .order("answered_at", { ascending: true })
        .limit(1)
        .maybeSingle();
      const st = study as { selected: string; is_correct: boolean; answered_at: string } | null;
      if (alive && st)
        setPrior({
          selected_answer: st.selected,
          is_correct: st.is_correct,
          answered_at: st.answered_at,
        });
    })();
    return () => {
      alive = false;
    };
  }, [question, canAnswer, user]);

  useEffect(() => {
    if (!question || !canAnswer || result) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible")
        setElapsed(Math.floor((Date.now() - startedRef.current) / 1000));
    }, 1000);
    return () => window.clearInterval(id);
  }, [question, canAnswer, result]);

  // Trava a rolagem da página enquanto o modal está aberto.
  const modalOpen = variant === "compact" && (!!question || !!message);
  useEffect(() => {
    if (!modalOpen) return;
    const html = document.documentElement;
    const prev = [html.style.overflow, document.body.style.overflow];
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev[0]!;
      document.body.style.overflow = prev[1]!;
    };
  }, [modalOpen]);

  const loadExplanationAndKey = async (table: string, id: string) => {
    const cols =
      table === "official_exam_questions" ? "official_answer" : "official_answer,explanation";
    const { data } = await supabase
      .from(table as "board_exam_questions")
      .select(cols)
      .eq("id", id)
      .maybeSingle();
    const row = (data ?? null) as { official_answer?: string; explanation?: string | null } | null;
    setExplanation(row?.explanation ?? null);
    return row?.official_answer ?? null;
  };

  const submitAnswer = async () => {
    if (!question || !selected || !user || saving || result || !ref) return;
    setSaving(true);
    setMessage(null);
    const seconds = Math.max(1, Math.round((Date.now() - startedRef.current) / 1000));
    try {
      if (prior) {
        // Já respondida: corrige só para treino, sem gravar nova entrada nem pontuar.
        const key = await loadExplanationAndKey(ref.table, ref.id);
        if (!key) throw new Error("answer-key-unavailable");
        setResult({ correct: selected === key, answer: key, first: false });
      } else {
        const id = crypto.randomUUID();
        const err = await insertTrainerAnswer({
          id,
          user_id: user.id,
          question_id: ref.id,
          question_source: ref.table === "curated_question_catalog" ? "curated" : "official",
          question_table: ref.table,
          contest_name: question.contest,
          subject: question.subject,
          selected_answer: selected,
          official_answer: selected, // o servidor substitui pelo gabarito oficial
          is_correct: false, // o servidor recalcula
          asked_for_help: false,
          topic: null,
          response_seconds: seconds,
        });
        if (err) throw err;
        const { data: row, error: readError } = await supabase
          .from("question_training_responses")
          .select("is_correct,official_answer,ranking_first")
          .eq("id", id)
          .maybeSingle();
        if (readError || !row) throw readError ?? new Error("answer-not-confirmed");
        setResult({
          correct: !!row.is_correct,
          answer: String(row.official_answer),
          first: !!(row as { ranking_first?: boolean }).ranking_first,
        });
        void loadExplanationAndKey(ref.table, ref.id);
      }
      setElapsed(seconds);
      setConfirming(false);
    } catch (error) {
      console.error("Falha ao responder por código", error);
      setMessage("Não foi possível registrar sua resposta. Tente novamente.");
    } finally {
      setSaving(false);
    }
  };

  const search = async (event: React.FormEvent) => {
    event.preventDefault();
    await lookup(value.trim());
  };

  // Abertura externa (ex.: lista de códigos): consulta o código informado e abre o modal.
  useEffect(() => {
    if (!openCode) return;
    setValue(openCode);
    void lookup(openCode);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openCode, openNonce]);

  const closePopup = () => {
    setQuestion(null);
    setMessage(null);
  };

  async function lookup(code: string) {
    if (!code || loading) return;
    if (!SHORT_CODE.test(code.trim())) {
      setQuestion(null);
      setMessage(
        "O código tem 8 letras e números, no formato NC-XXXXXXXX (ex.: NC-7K3M9QX2). Copie-o na página Códigos das questões.",
      );
      return;
    }
    setLoading(true);
    setMessage(null);
    setQuestion(null);
    try {
      const { data, error } = await supabase.rpc("get_public_question_by_code", { p_code: code });
      if (error) throw error;
      if (!data)
        setMessage("Não encontramos uma questão ativa com esse código. Confira e tente de novo.");
      else setQuestion(normalizeQuestion(data as PublicQuestion));
    } catch (error) {
      console.error("Falha ao consultar questão por código", error);
      setMessage("Não foi possível consultar agora. Tente novamente em instantes.");
    } finally {
      setLoading(false);
    }
  }

  const answer = async () => {
    if (!question || opening) return;
    setOpening(true);
    setMessage(null);
    try {
      const { data, error } = await supabase.rpc("resolve_question_short_code", {
        p_code: question.code,
      });
      if (error) throw error;
      const row = Array.isArray(data) ? data[0] : data;
      if (!row || !isQuestionTable(row.question_table)) throw new Error("code-not-resolved");
      const catalogQuery = questionCode({
        id: row.question_id,
        table: row.question_table,
        source: row.question_table === "curated_question_catalog" ? "curated" : "official",
      });
      await navigate({
        to: "/dashboard/question-trainer",
        search: { catalogQuery, mode: "catalog", limit: "all", go: "1" } as never,
      });
    } catch (error) {
      console.error("Falha ao abrir questão por código", error);
      setMessage("Não foi possível abrir a questão para responder. Tente novamente.");
    } finally {
      setOpening(false);
    }
  };

  const meta = question
    ? [question.subject, question.board, question.contest, question.year]
        .filter(Boolean)
        .join(" · ")
    : "";

  const compact = variant === "compact";
  const resultNode = (
    <div aria-live="polite">
      {message && <p className="qcl__msg">{message}</p>}
      {question && (
        <article
          className="qcl__card"
          role={compact ? "dialog" : undefined}
          aria-label={compact ? "Questão consultada" : undefined}
        >
          <div className="qcl__meta">
            <code>{question.code}</code>
            {canAnswer && (
              <span className="qcl__timer" aria-label="Tempo nesta questão">
                <Timer aria-hidden="true" /> {String(Math.floor(elapsed / 60)).padStart(2, "0")}:
                {String(elapsed % 60).padStart(2, "0")}
              </span>
            )}
            <span>{meta}</span>
          </div>
          {question.support_text && <p className="qcl__support">{question.support_text}</p>}
          {canAnswer && prior && (
            <p className="qcl__prior">
              Você já respondeu esta questão em{" "}
              {new Date(prior.answered_at).toLocaleDateString("pt-BR")} (
              {prior.is_correct ? "acertou" : "errou"}). Pode responder de novo para treinar; esta
              tentativa não será registrada nem pontuará no ranking.
            </p>
          )}
          <p className="qcl__stem">{question.stem}</p>
          {question.needs_visual && (
            <p className="qcl__note">
              Esta questão depende de figura, tabela ou gráfico que não aparece aqui.
            </p>
          )}
          <ol
            className={`qcl__options${Object.values(question.options).every((t) => String(t).length <= 40) ? " qcl__options--short" : ""}`}
          >
            {Object.entries(question.options).map(([letter, text]) => (
              <li
                key={letter}
                data-state={
                  result
                    ? letter === result.answer
                      ? "right"
                      : letter === selected
                        ? "wrong"
                        : undefined
                    : letter === selected
                      ? "picked"
                      : undefined
                }
                onClick={canAnswer && !result ? () => setSelected(letter) : undefined}
                role={canAnswer ? "button" : undefined}
                tabIndex={canAnswer && !result ? 0 : undefined}
                onKeyDown={
                  canAnswer && !result
                    ? (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelected(letter);
                        }
                      }
                    : undefined
                }
              >
                <b>{letter}</b>
                <span>{text}</span>
              </li>
            ))}
          </ol>
          <footer className="qcl__foot">
            {canAnswer ? (
              result ? (
                <span className={`qcl__verdict ${result.correct ? "is-right" : "is-wrong"}`}>
                  {result.correct ? (
                    <CheckCircle2 aria-hidden="true" />
                  ) : (
                    <XCircle aria-hidden="true" />
                  )}
                  {result.correct ? "Acertou" : `Errou · gabarito ${result.answer}`}
                  {result.first && ` · ${Math.floor(elapsed / 60)}min ${elapsed % 60}s registrados`}
                  {!result.first && " · treino, não registrado"}
                </span>
              ) : (
                <>
                  <span className="qcl__ro">
                    {selected ? `Marcada: ${selected}` : "Escolha uma alternativa"}
                  </span>
                  {confirming ? (
                    <span className="qcl__confirm">
                      <span>Confirmar a alternativa {selected}?</span>
                      <button
                        type="button"
                        className="qcl__ghost"
                        onClick={() => setConfirming(false)}
                        disabled={saving}
                      >
                        Voltar
                      </button>
                      <button
                        type="button"
                        className="qcl__cta"
                        onClick={submitAnswer}
                        disabled={saving}
                      >
                        {saving ? (
                          <Loader2 className="qcl__spin" aria-hidden="true" />
                        ) : (
                          <CheckCircle2 aria-hidden="true" />
                        )}
                        Sim, confirmar
                      </button>
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="qcl__cta"
                      onClick={() => setConfirming(true)}
                      disabled={!selected || !ref}
                    >
                      <CheckCircle2 aria-hidden="true" /> Responder
                    </button>
                  )}
                </>
              )
            ) : (
              <>
                <span className="qcl__ro">
                  <Eye aria-hidden="true" /> Somente leitura · o gabarito não é exibido
                </span>
                {isAuthenticated ? (
                  <button type="button" className="qcl__cta" onClick={answer} disabled={opening}>
                    {opening ? (
                      <Loader2 className="qcl__spin" aria-hidden="true" />
                    ) : (
                      <ArrowRight aria-hidden="true" />
                    )}
                    Responder esta questão
                  </button>
                ) : (
                  <Link to="/auth" className="qcl__cta">
                    <LogIn aria-hidden="true" /> Entrar para responder
                  </Link>
                )}
              </>
            )}
          </footer>
          {canAnswer && result && explanation && (
            <div className="qcl__help">
              <button
                type="button"
                className="qcl__ghost"
                onClick={() => setShowHelp(true)}
                aria-haspopup="dialog"
              >
                <Lightbulb aria-hidden="true" /> Entender a questão
              </button>
            </div>
          )}
        </article>
      )}
    </div>
  );

  if (compact) {
    return (
      <div
        className={`qcl-mini ${className ?? ""}`}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            if (showHelp) setShowHelp(false);
            else {
              setQuestion(null);
              setMessage(null);
            }
          }
        }}
      >
        <form className="qcl-mini__form" onSubmit={search} role="search" hidden={hideForm}>
          <label htmlFor="qcl-mini-input" className="qcl__sr">
            Consultar questão por código
          </label>
          <Search aria-hidden="true" />
          <input
            id="qcl-mini-input"
            value={value}
            onChange={(event) => setValue(sanitizeCodeInput(event.target.value))}
            placeholder="Código da questão"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            maxLength={11}
          />
          <button type="submit" disabled={loading || !SHORT_CODE.test(value.trim())} aria-label="Consultar código">
            {loading ? (
              <Loader2 className="qcl__spin" aria-hidden="true" />
            ) : (
              <ArrowRight aria-hidden="true" />
            )}
          </button>
        </form>
        {(message || question) && (
          <div
            className="qcl-mini__overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Questão consultada"
            onClick={(event) => {
              if (event.target === event.currentTarget) closePopup();
            }}
          >
            <div className="qcl-mini__pop">
              {resultNode}
              <button type="button" className="qcl__close" aria-label="Fechar" onClick={closePopup}>
                <X aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
        {showHelp && explanation && question && (
          <div
            className="qcl-help__overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="qcl-help-title"
          >
            <section className="qcl-help">
              <header className="qcl-help__head">
                <span className="qcl-help__icon">
                  <Lightbulb aria-hidden="true" />
                </span>
                <div>
                  <h3 id="qcl-help-title">Entenda a questão</h3>
                  <p>
                    {question.code} · {question.subject}
                  </p>
                </div>
              </header>
              {result && (
                <p className="qcl-help__key">
                  Gabarito: <b>{result.answer}</b>
                  {question.options[result.answer] ? ` · ${question.options[result.answer]}` : ""}
                </p>
              )}
              <div className="qcl-help__body">{explanation}</div>
              <footer className="qcl-help__foot">
                <button type="button" className="qcl__cta" onClick={() => setShowHelp(false)}>
                  Fechar
                </button>
              </footer>
            </section>
          </div>
        )}
      </div>
    );
  }

  return (
    <section className={`qcl ${className ?? ""}`} aria-labelledby="qcl-title">
      <div className="qcl__inner">
        <header className="qcl__head">
          <span className="qcl__tag">
            <Search aria-hidden="true" /> Consulta por código
          </span>
          <h2 id="qcl-title">Tem o código de uma questão? Digite e leia.</h2>
          <p>
            Cada questão tem um código próprio, como <strong>NC-7K3M9QX2</strong>. Qualquer pessoa
            pode ler o enunciado e as alternativas. Para responder, marcar o tempo e entrar no
            ranking, é preciso ter conta.
          </p>
        </header>

        <form className="qcl__form" onSubmit={search} role="search">
          <label htmlFor="qcl-input" className="qcl__sr">
            Código da questão
          </label>
          <input
            id="qcl-input"
            value={value}
            onChange={(event) => setValue(sanitizeCodeInput(event.target.value))}
            placeholder="NC-XXXXXXXX"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            maxLength={11}
            inputMode="text"
          />
          <button type="submit" disabled={loading || !SHORT_CODE.test(value.trim())}>
            {loading ? (
              <Loader2 className="qcl__spin" aria-hidden="true" />
            ) : (
              <Search aria-hidden="true" />
            )}
            Consultar
          </button>
        </form>

        {resultNode}
      </div>
    </section>
  );
}
