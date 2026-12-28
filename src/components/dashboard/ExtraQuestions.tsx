import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Lightbulb, RotateCcw, X } from "lucide-react";
import { StrikeButton, StrikeSummary } from "@/components/questions/StrikeButton";
import { useStrikes } from "@/hooks/useStrikes";
import { supabase } from "@/integrations/supabase/client";
import { useQuestionResponseClock } from "@/hooks/useQuestionResponseClock";
import { EXTRAS_ID, extraKey, extraQuestions, firstAnswers, type ExtraAnswer } from "@/lib/extraQuestions";
import { PC_AC_STUDY_SAVED_EVENT } from "@/lib/pcAcStudyBridge";
import "@/styles/extra-questions.css";

/** Texto corrido, para não repetir a dica que já está na explicação. */
const plain = (html: string) => html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const LETTERS = ["A", "B", "C", "D", "E"] as const;

/** Questões extras do assunto, uma por vez, no fim da aula. A primeira resposta fica no histórico do aluno. */
export function ExtraQuestions({ userId, topicId, topic, subject }: { userId: string; topicId: string; topic: string; subject: string }) {
  const list = useMemo(() => extraQuestions(topicId), [topicId]);
  const [answers, setAnswers] = useState<Map<string, ExtraAnswer>>(new Map());
  const [history, setHistory] = useState<"loading" | "ready" | "error">("loading");
  const [at, setAt] = useState(0);
  const [retry, setRetry] = useState<Record<string, number | null>>({});
  const { strikes, setStrikes, toggle: toggleStrike } = useStrikes();
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  /** Altura da tela em que a questão deve continuar depois da troca. */
  const keep = useRef<number | null>(null);
  const busy = useRef(false);
  const hash = useLocation({ select: (l) => l.hash });

  const load = useCallback(async () => {
    setHistory("loading");
    const { data, error } = await supabase.from("pcac_study_responses" as never)
      .select("question_key,selected,is_correct").eq("user_id", userId).in("topic_id", [...new Set([topicId, ...list.map((q) => q.t)])])
      .order("answered_at").order("id").limit(1000);
    if (error) { setHistory("error"); return; }
    const first = firstAnswers((data ?? []) as never);
    setAnswers(first);
    setHistory("ready");
    const next = list.findIndex((q) => !first.has(extraKey(q)));
    setAt(Math.max(0, next));
  }, [userId, topicId, list]);
  useEffect(() => { void load(); }, [load]);
  useEffect(() => {
    if (hash !== EXTRAS_ID) return;
    const frame = requestAnimationFrame(() => root.current?.scrollIntoView({ block: "start" }));
    return () => cancelAnimationFrame(frame);
  }, [hash]);
  // O tempo só conta com a questão na tela: quem está lendo a teoria não consome o relógio dela.
  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting), { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [list.length]);

  const q = list[at];
  const key = q ? extraKey(q) : "";
  const saved = answers.get(key);
  const redoing = key in retry;
  const chosen = redoing ? retry[key] ?? undefined : saved?.selected;
  const clock = useQuestionResponseClock(`${key}:${redoing}`, visible && !!q && chosen === undefined && history === "ready");
  // A questão nova abre no mesmo lugar da anterior, mesmo quando a explicação some e a página encolhe.
  useLayoutEffect(() => {
    const el = card.current, box = el?.closest<HTMLElement>(".ir-reading"), top = keep.current;
    keep.current = null;
    if (!el || !box || top === null) return;
    el.style.minHeight = "";
    const move = () => { box.scrollTop += el.getBoundingClientRect().top - top; return el.getBoundingClientRect().top - top; };
    const missing = move();
    if (missing > 1) { el.style.minHeight = `${Math.ceil(el.offsetHeight + missing)}px`; move(); }
  }, [at, redoing]);
  if (!q) return null;

  const done = list.filter((x) => answers.has(extraKey(x)));
  const right = done.filter((x) => answers.get(extraKey(x))?.ok).length;
  const hold = () => {
    if (card.current && bar.current) keep.current = Math.max(card.current.getBoundingClientRect().top, bar.current.getBoundingClientRect().bottom + 12);
  };
  const go = (i: number) => {
    if (i === at) return;
    hold();
    setAt(i);
    setFailed(false);
  };
  const redo = () => {
    if (!redoing) hold();
    setRetry((now) => ({ ...now, [key]: null }));
    setStrikes((now) => ({ ...now, [key]: [] }));
  };
  const choose = async (k: number) => {
    if (busy.current || chosen !== undefined || !clock.canAnswer()) return;
    if (redoing) { setRetry((now) => ({ ...now, [key]: k })); return; }
    const selected = LETTERS[k], correct = LETTERS[q.c];
    if (!selected || !correct) return;
    busy.current = true;
    setSaving(true);
    setFailed(false);
    const { error } = await supabase.from("pcac_study_responses" as never).insert({
      id: crypto.randomUUID(), user_id: userId, question_key: key, question_text: q.q.slice(0, 600),
      topic_id: topicId.slice(0, 60), topic_name: topic.slice(0, 120), subject_name: subject.slice(0, 120), mode: "estudo",
      selected, correct, is_correct: k === q.c, response_seconds: clock.readSeconds(),
    } as never).then((r) => r, (reason: unknown) => ({ error: reason }));
    busy.current = false;
    setSaving(false);
    if (error) { setFailed(true); return; }
    setAnswers((now) => new Map(now).set(key, { selected: k, ok: k === q.c }));
    window.dispatchEvent(new Event(PC_AC_STUDY_SAVED_EVENT));
  };

  return (
    <section ref={root} id={EXTRAS_ID} className="xq" aria-labelledby="xq-title">
      <header>
        <h3 id="xq-title">Questões extras do assunto</h3>
        <p>{done.length} de {list.length} respondidas{done.length ? `, ${Math.round((100 * right) / done.length)}% de acerto` : ""}. Só existem aqui na aula e ficam no seu histórico, separadas das questões do Treinar.</p>
      </header>
      {history === "error" && <p className="xq-alert" role="alert">Não foi possível carregar suas respostas. <button type="button" onClick={() => void load()}>Tentar novamente</button></p>}
      {list.length > 1 && <ol className="xq-map" aria-label="Questões extras">
        {list.map((x, i) => {
          const past = answers.get(extraKey(x));
          return <li key={x.u}><button type="button" onClick={() => go(i)} aria-current={i === at ? "true" : undefined} data-s={past ? (past.ok ? "ok" : "erro") : undefined}
            aria-label={`Questão ${i + 1}${past ? (past.ok ? ", certa" : ", errada") : ""}`}>{i + 1}</button></li>;
        })}
      </ol>}
      <nav ref={bar} className="xq-nav" aria-label="Navegar pelas questões extras">
        <p><span>Questão </span><b>{at + 1}</b> de {list.length}</p>
        {chosen !== undefined && <button type="button" onClick={redo} aria-label="Refazer questão" title="Refaz sem mudar a primeira resposta do histórico"><RotateCcw aria-hidden="true" /> <span>Refazer</span></button>}
        <button type="button" disabled={at === 0} onClick={() => go(at - 1)} aria-label="Questão anterior"><ArrowLeft aria-hidden="true" /> <span>Anterior</span></button>
        <button type="button" disabled={at === list.length - 1} onClick={() => go(at + 1)} aria-label="Próxima questão" data-ready={chosen !== undefined || undefined}>Próxima <ArrowRight aria-hidden="true" /></button>
      </nav>
      <div ref={card} className="xq-card">
        {q.nova && <p className="xq-new">Questão inédita, não é de prova. Gerado com Claude.</p>}
        <p className="xq-stem">{q.q}</p>
        <ul className="xq-opts">
          {q.ops.map((o, k) => {
            const state = chosen === undefined ? undefined : k === q.c ? "ok" : k === chosen ? "erro" : "out";
            const letter = LETTERS[k] ?? "", struck = chosen === undefined && !!strikes[key]?.includes(letter);
            return <li key={k} className="alt-row"><button type="button" data-s={state} data-struck={struck || undefined} title={struck ? `Descartada: ${o}` : undefined} disabled={chosen !== undefined || saving || !clock.ready} onClick={() => (struck ? toggleStrike(key, letter) : void choose(k))}>
              <i aria-hidden="true">{state === "ok" ? <Check /> : state === "erro" ? <X /> : LETTERS[k]}</i>
              <span>{o}{state === "ok" && <small>Resposta certa</small>}{state === "erro" && <small>Sua resposta</small>}</span>
            </button>{chosen === undefined && q.ops.length > 2 && <StrikeButton letter={letter} on={struck} last={(strikes[key]?.length ?? 0) >= q.ops.length - 1} disabled={saving} onToggle={() => toggleStrike(key, letter)} />}</li>;
          })}
        </ul>
        {chosen === undefined && q.ops.length > 2 && <StrikeSummary letters={LETTERS.slice(0, q.ops.length)} struck={strikes[key] ?? []} disabled={saving} onToggle={(letter) => toggleStrike(key, letter)} />}
        {chosen === undefined && <p className="xq-wait" role="status">{history === "loading" ? "Carregando suas respostas…" : history === "error" ? "" : saving ? "Salvando…" : clock.remaining > 0 ? `Leia a questão: libera em ${clock.remaining} s` : "Escolha uma alternativa"}</p>}
        {failed && <p className="xq-alert" role="alert">A resposta não foi salva. Verifique a internet e marque de novo.</p>}
        {chosen !== undefined && <div className="xq-why" role="status" data-ok={chosen === q.c}>
          <h4>{chosen === q.c ? "Você acertou" : `Gabarito ${LETTERS[q.c]}`}</h4>
          <div dangerouslySetInnerHTML={{ __html: q.exp }} />
          {q.dica && !plain(q.exp).includes(plain(q.dica).slice(0, 40)) && <p className="xq-tip"><Lightbulb aria-hidden="true" /> <span dangerouslySetInnerHTML={{ __html: q.dica }} /></p>}
        </div>}
      </div>
    </section>
  );
}
