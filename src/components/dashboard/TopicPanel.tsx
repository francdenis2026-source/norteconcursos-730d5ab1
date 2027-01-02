import { matchesTopicMapFilter, nextUnansweredTopicMapIndex, type TopicMapState, type TopicMapFilter } from "@/lib/topicPanelMap";
import { QuestionCode } from "@/components/dashboard/QuestionCode";
import { QuestionCrowd } from "@/components/dashboard/QuestionCrowd";
import { RoundReport, type OpenTopic } from "@/components/dashboard/RoundReport";
// Painel de questões do assunto: sessão de até 50 questões, nativa e integrada ao histórico do treinador.
// Regras mantidas: uma tentativa por questão (o histórico trava a resposta), tempo mínimo de leitura,
// registro em question_training_responses e pulos em question_skips.
import { tidyText } from "@/lib/tidyText";
import * as React from "react";
import { ArrowLeft, BookOpen, Check, ChevronLeft, ChevronRight, Loader2, PanelLeftClose, PanelLeftOpen, Play, RefreshCw, SkipForward, Square, X } from "lucide-react";
import { toast } from "sonner";
import { useQuery } from "@tanstack/react-query";
import { hydrateQuestionTexts, useQuestionCatalog } from "@/hooks/useQuestionCatalog";
import { useLockedAnswers } from "@/hooks/useLockedAnswers";
import { useQuestionResponseClock } from "@/hooks/useQuestionResponseClock";
import { useAuthStatus } from "@/hooks/useDashboard";
import { materialPracticePool, materialTopic, matchesMaterialScope } from "@/lib/materialPractice";
import { isStoredQuestionFigureUrl, extractQuestionIllustrations } from "@/lib/questionMedia";
import { questionIdentity } from "@/lib/questionIdentity";
import { questionTopic } from "@/lib/filterTaxonomy";
import { originOf } from "@/lib/investigatorCatalog";
import { isPlaceholderExplanation, parseQuestion, type Answer, type Question } from "@/lib/questionFormat";
import { insertTrainerAnswer, type TrainerAnswerRow } from "@/lib/trainerAnswerQueue";
import { saveFirstTrainerAnswer } from "@/lib/firstTrainerAnswer";
import { isQuestionTable } from "@/lib/questionIdentity";
import { recordQuestionSkip } from "@/lib/questionSkips";
import { StrikeButton, StrikeSummary } from "@/components/questions/StrikeButton";
import { useStrikes, type Strikes } from "@/hooks/useStrikes";
import { AnsweredTag } from "@/components/questions/AnsweredTag";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { TrainingClock } from "@/components/dashboard/TrainingClock";
import { clockText } from "@/lib/clockText";
import { planNextRound } from "@/lib/nextRound";
import { hasStudyPoints, interleaveByTopic, topicOfQuestionFactory } from "@/lib/topicPanelGrouping";
import { setStudyPaused } from "@/lib/studyClock";
import type { PanelResumeInfo } from "@/lib/sessionResume";
import "@/styles/topic-panel.css";
import "@/styles/question-map.css";
import "@/styles/training-pause.css";
import "@/styles/training-landscape.css";

const EMPTY_QUESTIONS: Question[] = [];
const PANEL_SIZE = 50;
const AUTO_DELAY_MS = 1100;
/** Descanso entre rodadas: a nova só é liberada depois deste tempo. */
const REST_SECONDS = 10;
type Option = { letter: Answer; text: string };

type Grid = { intro: string[]; head: string[]; rows: string[][] };

/** Lê a tabela transcrita com "|". Só vale se todas as linhas tiverem as mesmas colunas; senão, fica a imagem ou o texto. */
function supportTable(base: string): Grid | null {
  const lines = base.split("\n").map((line) => line.trim()).filter(Boolean);
  const first = lines.findIndex((line) => line.includes(" | "));
  const cells = lines.slice(first).map((line) => line.split(" | ").map((cell) => cell.trim()));
  const [head, ...rows] = cells;
  if (first < 0 || !head || !rows.length || rows.some((row) => row.length !== head.length)) return null;
  return { intro: lines.slice(0, first), head, rows };
}

function SupportTable({ intro, head, rows }: Grid) {
  return (
    <div className="tpn-grid">
      {intro.length > 0 && <p>{intro.map((line) => <span key={line}>{line}</span>)}</p>}
      <table>
        <thead><tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => i === 0
                ? <th key={head[i]} scope="row">{cell}</th>
                : <td key={head[i]} data-label={head[i]}>{cell.split("; ").map((part) => <span key={part}>{part}</span>)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function optionsOf(q: Question): { stem: string; base: string; options: Option[] } {
  const parsed = parseQuestion(q.text);
  if (parsed.options.length) return { stem: parsed.stem, base: parsed.base, options: parsed.options };
  return { stem: parsed.stem || q.text, base: parsed.base, options: [{ letter: "C", text: "Certo" }, { letter: "E", text: "Errado" }] };
}
const storeKey = (userId: string, subject: string, topic: string) => `topic-panel:v1:${userId}:${subject}:${topic}`;

/** Sessão guardada: rodada, puladas e onde o aluno parou (questão, tempos e pausa). */
type Saved = { ids: string[]; skipped: string[]; at?: string; ms?: number; total?: number; paused?: boolean; doneAt?: number; explicitStart?: boolean; strikes?: Strikes; /** Presente só quando a rodada foi começada e não terminou: alimenta o aviso do painel do aluno. */ resume?: PanelResumeInfo };
function readSaved(key: string): Saved | null {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || "null") as Saved | null;
    if (!raw || !Array.isArray(raw.ids)) return null;
    const ms = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v > 0 ? v : 0);
    const strikes = Object.fromEntries(Object.entries(raw.strikes ?? {}).filter(([, list]) => Array.isArray(list)));
    return { ids: raw.ids, strikes, ...(raw.resume ? { resume: raw.resume } : {}), skipped: Array.isArray(raw.skipped) ? raw.skipped : [], ms: ms(raw.ms), total: ms(raw.total), paused: raw.paused === true, explicitStart: raw.explicitStart === true, ...(typeof raw.at === "string" ? { at: raw.at } : {}), ...(ms(raw.doneAt) ? { doneAt: ms(raw.doneAt) } : {}) };
  } catch { return null; }
}
function writeSaved(key: string, value: Saved) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* armazenamento indisponível */ }
}

/** Modo tela cheia: lateral fixa com o mapa de questões e a consulta à teoria em outra tela. */
export type TopicDesk = { title: string; paused: boolean; compact?: boolean; /** Endereço que reabre esta rodada. */ back?: Pick<PanelResumeInfo, "to" | "search" | "origin">; onTheory?: (question: Question, number: number) => void; onExit?: () => void; /** Outros assuntos da disciplina com questões ainda sem resposta. */ elsewhere?: OpenTopic[]; /** Abre o treino de outro assunto; sem id, a lista de disciplinas. */ onTopic?: (id?: string) => void };

/** Carregamento no formato do painel: a lateral e a questão já ficam no lugar definitivo. */
export function TopicPanelLoading({ title, text }: { title: string; text: string }) {
  return (
    <section className="tpn tpn-loading" data-desk="" aria-busy="true">
      <div className="tpn-side">
        <div className="tpn-title"><h1>{title}</h1></div>
        <div className="tpn-ghosts" data-kind="map" aria-hidden="true">{Array.from({ length: 21 }, (_, i) => <i key={i} />)}</div>
      </div>
      <div className="tpn-q">
        <div className="tpn-body">
          <span className="tpn-wait" role="status"><Loader2 className="tpn-spin" aria-hidden="true" /> {text}</span>
          <div className="tpn-ghosts" data-kind="question" aria-hidden="true">{Array.from({ length: 7 }, (_, i) => <i key={i} />)}</div>
        </div>
      </div>
    </section>
  );
}

/** Ordem do painel da disciplina inteira: IDECAN em Polícia Civil, IDECAN em outros concursos, outras polícias, demais e autorais; o cargo de investigador vem primeiro em cada faixa. */
const ORIGIN_RANK: Record<string, number> = { pc: 0, idecan: 1, police: 2, rest: 3, authored: 4 };
const INVESTIGATOR = /investiga|agente\s+de\s+pol/i;
function subjectOrder(list: Question[]): Question[] {
  const rank = (q: Question) => (ORIGIN_RANK[originOf(q)] ?? 5) * 2 + (INVESTIGATOR.test(`${q.career} ${q.contest}`) ? 0 : 1);
  return list.map((q, i) => ({ q, i, r: rank(q) })).sort((a, b) => a.r - b.r || a.i - b.i).map((x) => x.q);
}

export function TopicPanel({ subject, topicLabel, renderTheory, selection, desk, wholeSubject, topicId }: { wholeSubject?: boolean; desk?: TopicDesk; selection?: { pool: Question[]; origin: string }; subject: string; topicLabel: string; renderTheory?: (() => React.ReactNode) | undefined; /** Id do assunto (ex.: "arq_gest") para agrupar "Assuntos desta rodada" pelo ponto de estudo, quando existir. */ topicId?: string }) {
  const topicOf = React.useMemo(() => topicOfQuestionFactory(topicId), [topicId]);
  const balanced = hasStudyPoints(topicId);
  const { user } = useAuthStatus();
  const userId = user?.id;
  const enabled = !!userId && userId !== "demo-user";
  const { catalog, loading: catalogLoading, error: catalogError, reload: reloadCatalog } = useQuestionCatalog(userId, enabled, undefined, selection ? undefined : subject);
  // O catálogo chega leve, sem enunciado: hidrata apenas a disciplina. Só `selection` já vem com os textos.
  const candidates = React.useMemo(() => !selection
    ? catalog.filter(q => q.source !== "personal" && matchesMaterialScope(q, { subject }))
    : [], [catalog, selection, subject]);
  const prepared = useQuery({
    queryKey: ["lesson-topic-full", userId, subject, candidates.map(questionIdentity)],
    enabled: enabled && !selection && !catalogLoading && candidates.length > 0,
    staleTime: 5 * 60_000,
    retry: 1,
    queryFn: async () => {
      const hydrated = await hydrateQuestionTexts(candidates);
      const readable = hydrated.filter(q => q.text.trim() && !!parseQuestion(q.text).stem.trim());
      if (candidates.length && !readable.length) throw new Error("Não foi possível carregar os enunciados.");
      return readable;
    },
  });
  const loadingTexts = !selection && candidates.length > 0 && prepared.isPending;
  const fullCatalog = !selection ? prepared.data ?? EMPTY_QUESTIONS : catalog;
  const { locked, loading: historyLoading, error: historyError, reload: reloadHistory, markLocked } = useLockedAnswers(userId, enabled, catalog);

  const topicPool = React.useMemo(() => selection?.pool ?? (wholeSubject ? subjectOrder(materialPracticePool(fullCatalog, { subject })) : materialPracticePool(fullCatalog, { subject, topic: materialTopic(subject, topicLabel) })), [fullCatalog, subject, topicLabel, selection, wholeSubject]);
  const subjectPool = React.useMemo(() => (selection || wholeSubject || topicPool.length >= PANEL_SIZE ? [] : materialPracticePool(fullCatalog, { subject })), [fullCatalog, subject, topicPool.length, selection, wholeSubject]);
  const byId = React.useMemo(() => {
    const m = new Map<string, Question>();
    for (const q of [...topicPool, ...subjectPool]) m.set(questionIdentity(q), q);
    return m;
  }, [topicPool, subjectPool]);
  const topicIds = React.useMemo(() => new Set(topicPool.map(questionIdentity)), [topicPool]);

  const key = userId ? storeKey(userId, subject, selection ? topicLabel + ":" + selection.origin : topicLabel) : "";
  const [ids, setIds] = React.useState<string[]>([]);
  const [skipped, setSkipped] = React.useState<Set<string>>(new Set());
  const [index, setIndex] = React.useState(0);
  const [mapFilter, setMapFilter] = React.useState<TopicMapFilter>("all");
  const { strikes, setStrikes, toggle: toggleStrike } = useStrikes();
  const [auto, setAuto] = React.useState(() => { try { return localStorage.getItem("topic-panel-auto") !== "off"; } catch { return true; } });
  /** Painel lateral recolhido: a escolha fica guardada no aparelho. */
  const [slim, setSlim] = React.useState(() => { try { return localStorage.getItem("topic-panel-side") === "slim"; } catch { return false; } });
  const toggleSlim = () => setSlim((was) => { try { localStorage.setItem("topic-panel-side", was ? "open" : "slim"); } catch { /* armazenamento indisponível */ } return !was; });
  const [theoryOpen, setTheoryOpen] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [saveError, setSaveError] = React.useState<string | null>(null);
  const [showReport, setShowReport] = React.useState(false);
  const [fresh, setFresh] = React.useState<{ id: string; ok: boolean } | null>(null);
  const [paused, setPaused] = React.useState(false);
  const [engaged, setEngaged] = React.useState(false);
  const [doneAt, setDoneAt] = React.useState<number | null>(null);
  const [now, setNow] = React.useState(() => Date.now());
  const [round, setRound] = React.useState(0);
  const resume = React.useRef<{ at: string; ms: number; total: number }>({ at: "", ms: 0, total: 0 });
  const timer = React.useRef<number | undefined>(undefined);

  // Monta o painel: pendentes do assunto primeiro, depois pendentes da disciplina e, por fim, já respondidas.
  const build = React.useCallback((exclude?: Set<string>) => {
    const pend = (q: Question) => !locked.has(questionIdentity(q)) && !exclude?.has(questionIdentity(q));
    const pick: string[] = [];
    const add = (list: Question[]) => { for (const q of list) { const id = questionIdentity(q); if (pick.length < PANEL_SIZE && !pick.includes(id)) pick.push(id); } };
    const orderedTopicPool = balanced ? interleaveByTopic(topicPool, topicOf) : topicPool;
    add(orderedTopicPool.filter(pend));
    add(subjectPool.filter((q) => pend(q) && !topicIds.has(questionIdentity(q))));
    add(topicPool.filter((q) => !pend(q)));
    return pick;
  }, [locked, topicPool, subjectPool, topicIds, balanced, topicOf]);

  const ready = enabled && !catalogLoading && !loadingTexts && !historyLoading && !historyError && !catalogError && !prepared.isError && byId.size > 0;
  React.useEffect(() => {
    if (!ready || ids.length || !key) return;
    const saved = readSaved(key);
    const valid = saved?.ids.filter((id) => byId.has(id)) ?? [];
    const next = valid.length ? valid : build();
    setIds(next);
    setSkipped(new Set(saved?.skipped.filter((id) => next.includes(id)) ?? []));
    const kept = valid.length ? saved : null;
    setStrikes(kept?.strikes ?? {});
    const skips = new Set(kept?.skipped ?? []);
    const at = kept?.at ? next.indexOf(kept.at) : -1;
    const open = next.findIndex((id) => !locked.has(id) && !skips.has(id));
    const here = at >= 0 && (!!selection || !locked.has(next[at]!)) ? at : Math.max(0, open);
    const trustedClock = !desk?.compact || !!selection || kept?.explicitStart;
    resume.current = { at: next[here] ?? "", ms: trustedClock && here === at ? kept?.ms ?? 0 : 0, total: trustedClock ? kept?.total ?? 0 : 0 };
    setIndex(here);
    setPaused(!!trustedClock && !!kept?.paused && open >= 0);
    setEngaged(!!kept?.resume);
    setDoneAt(kept?.doneAt ?? null);
    setShowReport(open < 0 && !!kept);
  }, [ready, ids.length, key, byId, build, locked, setStrikes]);
  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  const list = React.useMemo(() => ids.map((id) => byId.get(id)).filter((q): q is Question => !!q), [ids, byId]);
  const q = list[index];
  const id = q ? questionIdentity(q) : "none";
  const past = q ? locked.get(id) : undefined;
  const answeredN = list.reduce((n, x) => n + (locked.has(questionIdentity(x)) ? 1 : 0), 0);
  const correctN = list.reduce((n, x) => n + (locked.get(questionIdentity(x))?.isCorrect ? 1 : 0), 0);
  const pendingN = list.length - answeredN;
  const pendingIds = ids.filter((x) => byId.has(x) && !locked.has(x) && !skipped.has(x));
  /** Ciclo concluído: todas respondidas ou puladas. */
  const cycleDone = list.length > 0 && pendingIds.length === 0;
  const active = ready && !!q && !!q.text.trim() && !theoryOpen && !desk?.paused && !paused && !showReport;
  const sessionActive = React.useRef(active);
  sessionActive.current = active;
  React.useEffect(() => { sessionActive.current = active; return () => { sessionActive.current = false; }; }, [active]);
  React.useEffect(() => { if (!active) window.clearTimeout(timer.current); }, [active]);
  const clock = useQuestionResponseClock(id, active && !past && !saving, id === resume.current.at ? resume.current.ms : 0);
  const total = useQuestionResponseClock(q ? `round:${round}` : "none", active && (!desk?.compact || (!past && !saving)), round ? 0 : resume.current.total);

  // Em pausa, o relógio de estudo da plataforma também para; ao sair da tela, volta ao normal.
  const halted = paused && !desk?.paused;
  React.useEffect(() => { setStudyPaused(halted); return () => setStudyPaused(false); }, [halted]);

  // Guarda a sessão a cada mudança, a cada 5 s e ao sair, para retomar no mesmo ponto.
  const persist = () => {
    if (!key || !ids.length) return;
    writeSaved(key, { ids, strikes, skipped: [...skipped], at: id, ms: past ? 0 : clock.readSeconds() * 1000, total: total.readSeconds() * 1000, paused, ...(desk?.compact ? { explicitStart: true } : {}), ...(doneAt ? { doneAt } : {}),
      ...(engaged && pendingIds.length && desk?.back ? { resume: { ...desk.back, title: desk.title, correct: correctN, wrong: answeredN - correctN, savedAt: Date.now() } } : {}) });
  };
  const save = React.useRef(persist);
  save.current = persist;
  React.useEffect(() => { save.current(); }, [key, ids, skipped, strikes, index, paused, doneAt, engaged, answeredN]);
  React.useEffect(() => {
    const run = () => save.current();
    const beat = window.setInterval(run, 5000);
    window.addEventListener("pagehide", run);
    return () => { window.clearInterval(beat); window.removeEventListener("pagehide", run); run(); };
  }, []);

  // Fim do ciclo: 10 segundos de descanso e a nova rodada é liberada.
  React.useEffect(() => {
    if (!cycleDone) { setDoneAt(null); return; }
    setDoneAt((t) => t ?? Date.now());
  }, [cycleDone]);
  const rest = doneAt ? Math.min(REST_SECONDS, Math.max(0, Math.ceil((doneAt + REST_SECONDS * 1000 - now) / 1000))) : REST_SECONDS;
  React.useEffect(() => {
    if (!doneAt) return;
    setNow(Date.now());
    const tick = window.setInterval(() => { setNow(Date.now()); if (Date.now() >= doneAt + REST_SECONDS * 1000) window.clearInterval(tick); }, 250);
    return () => window.clearInterval(tick);
  }, [doneAt]);
  const plan = React.useMemo(() => cycleDone
    ? planNextRound({ pool: [...byId.values()], round: new Set(ids), answers: locked, skipped, size: PANEL_SIZE, idOf: questionIdentity, topicOf, balance: balanced })
    : null, [cycleDone, byId, ids, locked, skipped, topicOf, balanced]);
  const canRenew = !!plan?.ids.length && rest === 0;
  const renewText = !plan ? `Nova rodada: faltam ${pendingIds.length}` : !plan.ids.length ? "Sem novas questões" : rest > 0 ? `Nova rodada em ${rest} s` : plan.ids.length === 1 ? "Responder a 1 aberta" : `Responder as ${plan.ids.length} abertas`;

  const go = (i: number) => {
    window.clearTimeout(timer.current);
    setFresh(null); setSaveError(null); setShowReport(false);
    setIndex(Math.min(Math.max(0, i), Math.max(0, list.length - 1)));
  };
  /** Próxima ainda aberta; as puladas só voltam na rodada seguinte (ou pelo mapa). */
  const nextPending = (from: number, skips: ReadonlySet<string> = skipped) => {
    for (let step = 1; step < list.length; step++) {
      const i = (from + step) % list.length;
      const other = questionIdentity(list[i]!);
      if (!locked.has(other) && !skips.has(other)) return i;
    }
    return -1;
  };

  const choose = async (letter: Answer) => {
    if (!q || !userId || past || !active || saving || !clock.canAnswer()) return;
    let isCorrect = letter === q.answer;
    let recordedLetter = letter;
    setSaving(true); setSaveError(null);
    const row: TrainerAnswerRow = {
      id: crypto.randomUUID(), user_id: userId, question_id: q.id, question_source: q.source, question_table: q.table,
      contest_name: q.contest, subject: q.subject, selected_answer: letter, official_answer: q.answer, is_correct: isCorrect,
      asked_for_help: false, topic: questionTopic(q), response_seconds: clock.readSeconds(),
    };
    try {
      if (isQuestionTable(q.table) && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(q.id)) {
        const result = await saveFirstTrainerAnswer(row);
        recordedLetter = result.selected;
        isCorrect = result.isCorrect;
      } else {
        const error = await insertTrainerAnswer(row);
        if (error) throw error;
      }
      markLocked(q, { selected: recordedLetter, isCorrect });
      setEngaged(true);
      setSkipped((s) => { const n = new Set(s); n.delete(id); return n; });
      setFresh({ id, ok: isCorrect });
      if (isCorrect && auto && sessionActive.current) {
        timer.current = window.setTimeout(() => {
          if (!sessionActive.current) return;
          const n = nextPending(index);
          if (n < 0) setShowReport(true); else go(n);
        }, AUTO_DELAY_MS);
      } else if (answeredN + 1 >= list.length) {
        setShowReport(false);
      }
    } catch (error) {
      console.error("Falha ao gravar resposta do painel", error);
      setSaveError("Não foi possível salvar esta resposta. Tente novamente.");
      toast.warning("A resposta não foi gravada. Tente de novo.");
    } finally { setSaving(false); }
  };

  const skip = () => {
    if (!q || !userId || past || !active || saving) return;
    const skips = new Set(skipped).add(id);
    setSkipped(skips);
    setEngaged(true);
    void recordQuestionSkip({ id: crypto.randomUUID(), user_id: userId, question_id: q.id, question_source: q.source, question_table: q.table,
      contest_name: q.contest, subject: q.subject, topic: questionTopic(q), seconds_before_skip: clock.readSeconds() });
    const n = nextPending(index, skips);
    if (n >= 0) go(n); else setShowReport(true);
  };

  /** Começa a rodada seguinte; `at` abre direto a questão escolhida no mapa. */
  const newPanel = (at = 0) => {
    if (!canRenew || !plan) return;
    window.clearTimeout(timer.current);
    resume.current = { at: "", ms: 0, total: 0 };
    setIds(plan.ids); setMapFilter("all"); setSkipped(new Set()); setStrikes({}); setIndex(at); setFresh(null); setShowReport(false); setDoneAt(null); setEngaged(false); setRound((n) => n + 1);
    toast.success(`Nova rodada com ${plan.ids.length} ${plan.ids.length === 1 ? "questão" : "questões"}${plan.reinforced ? `, ${plan.reinforced} de reforço no que você errou` : ""}.`);
  };
  const halt = () => { sessionActive.current = false; window.clearTimeout(timer.current); setPaused(true); };
  /** Pausa pedida pelo aluno: a rodada passa a ser lembrada no painel, mesmo sem resposta. */
  const pause = () => { halt(); setEngaged(true); };
  const [leaving, setLeaving] = React.useState(false);
  // Trocar de questão volta ao começo dela quando a área de treino rola inteira (celular).
  const questionCard = React.useRef<HTMLElement>(null);
  React.useEffect(() => { questionCard.current?.closest(".ir-train")?.scrollTo({ top: 0 }); }, [index]);
  const wasPaused = React.useRef(false);
  const askExit = () => { wasPaused.current = paused; if (!paused && !showReport) halt(); setLeaving(true); };
  /** Em pausa o progresso já está guardado: sair não precisa de confirmação. */
  const leaveNow = () => { save.current(); desk?.onExit?.(); };
  const resumeAt = (i: number) => { go(i); setPaused(false); };
  const keepTraining = () => { setLeaving(false); if (!wasPaused.current) setPaused(false); };
  const toggleAuto = () => setAuto((a) => { const v = !a; try { localStorage.setItem("topic-panel-auto", v ? "on" : "off"); } catch { /* noop */ } return v; });

  // Mensagem em tela cheia sempre com saída: sem o botão, quem abria uma disciplina sem questões ficava preso.
  const notice = (body: React.ReactNode) => !desk?.onExit ? body : (
    <div className="tpr-void"><div>{body}<button type="button" onClick={desk.onExit}><ArrowLeft aria-hidden="true" size={16} /> Voltar</button></div></div>
  );
  if (enabled && (catalogError || historyError || prepared.isError)) return notice(<p className="tpn-note" role="alert">{historyError || catalogError || "Não foi possível carregar os enunciados."} <button type="button" className="tpn-ghost" onClick={() => { if (catalogError) void reloadCatalog(); if (historyError) void reloadHistory(); if (prepared.isError) void prepared.refetch(); }}>Tentar novamente</button></p>);
  if (!enabled) return notice(<p className="tpn-note">Entre na sua conta para resolver as questões deste assunto e registrar seu desempenho.</p>);
  if (desk && (catalogLoading || loadingTexts || historyLoading || (byId.size > 0 && !q))) return <TopicPanelLoading title={desk.title} text="Preparando as questões…" />;
  if (catalogLoading || historyLoading) return <p className="tpn-note"><Loader2 className="tpn-spin" aria-hidden="true" /> Preparando o painel de questões…</p>;
  if (!byId.size) return notice(<p className="tpn-note">Ainda não há questões cadastradas para este conteúdo.</p>);
  if (!q) return <p className="tpn-note"><Loader2 className="tpn-spin" aria-hidden="true" /> Montando o painel…</p>;

  const view = optionsOf(q);
  const images = new Map(extractQuestionIllustrations(q.text).illustrations.map(x => [x.url, x.description]));
  for (const url of q.figures ?? []) {
    if (isStoredQuestionFigureUrl(url) && !images.has(url)) images.set(url, "Figura da questão");
  }
  // Tabela transcrita com "|": abre só quando o aluno pede, e a imagem da prova, quando existe, vale no lugar da transcrição.
  const table = view.base.split("\n").filter((line) => line.split(" | ").length > 2).length > 1;
  const grid = table ? supportTable(view.base) : null;
  const figures = Array.from(images, ([url, description]) => (
    <a key={url} href={url} target="_blank" rel="noopener noreferrer">
      <img src={url} alt={table ? tidyText(view.base) : description} style={{ maxWidth: "100%", height: "auto" }} />
    </a>
  ));
  const fromTopic = list.filter((x) => topicIds.has(questionIdentity(x))).length;
  const pct = answeredN ? Math.round((correctN / answeredN) * 100) : 0;
  const stateOf = (x: Question): TopicMapState => {
    const xi = questionIdentity(x);
    const p = locked.get(xi);
    return p ? (p.isCorrect ? "ok" : "erro") : skipped.has(xi) ? "skip" : "pend";
  };

  // Abertas fora desta rodada: as puladas já estão no mapa acima.
  const inRound = new Set(ids);
  const openIds = plan ? plan.ids.filter((x) => !inRound.has(x)) : [];
  const openN = [...byId.keys()].reduce((n, x) => n + (locked.has(x) || inRound.has(x) ? 0 : 1), 0);
  // A contagem vem das questões desta rodada, sem misturar pulos de outras sessões.
  const skippedN = list.filter((x) => stateOf(x) === "skip").length;
  const mapStates = list.map(stateOf);
  const visibleChips = list.map((x, i) => ({ x, i, state: mapStates[i]! }))
    .filter(({ state }) => matchesTopicMapFilter(state, mapFilter));
  const goToUnanswered = () => {
    const target = nextUnansweredTopicMapIndex(mapStates, index);
    if (target >= 0) resumeAt(target);
  };
  const chips = (
    <>
      <div className="tpn-map-tools">
        <div className="tpn-map-filters" role="group" aria-label="Filtrar mapa de questões">
          {([
            ["all", "Todas", list.length],
            ["unanswered", "Sem resposta", pendingN],
            ["wrong", "Erradas", answeredN - correctN],
            ["skipped", "Puladas", skippedN],
          ] as const).map(([value, label, count]) => (
            <button key={value} type="button" aria-pressed={mapFilter === value} onClick={() => setMapFilter(value)}>
              {label} <b>{count}</b>
            </button>
          ))}
        </div>
        {skippedN > 0 && <small className="tpn-map-hint">Sem resposta inclui as puladas.</small>}
        <button className="tpn-map-next" type="button" disabled={!pendingN} onClick={goToUnanswered}>
          <SkipForward aria-hidden="true" /> Próxima sem resposta
        </button>
      </div>
      <div className="tpn-chips" role="group" aria-label="Escolher questão">
        {visibleChips.map(({ x, i, state }) => (
          <button key={questionIdentity(x)} type="button" className="tpn-chip" data-s={state} data-now={i === index && !showReport ? "true" : undefined}
            aria-current={i === index && !showReport ? "true" : undefined}
            title={"Questão " + (i + 1) + " · " + { ok: "certa", erro: "errada", skip: "pulada", pend: "sem resposta" }[state]}
            aria-label={"Questão " + (i + 1) + ": " + { ok: "certa", erro: "errada", skip: "pulada", pend: "sem resposta" }[state]}
            onClick={() => resumeAt(i)}>{i + 1}</button>
        ))}
      </div>
      {!visibleChips.length && <p className="tpn-map-empty">Nenhuma questão neste filtro.</p>}
      {openN > 0 && (openIds.length ? (
        <>
          <p className="tpn-open"><b>{openN}</b> ainda {openN === 1 ? "aberta" : "abertas"} neste conteúdo{openN > openIds.length ? "; estas são as próximas " + openIds.length : ""}</p>
          <div className="tpn-chips" role="group" aria-label="Questões da próxima rodada">
            {openIds.map((x, i) => (
              <button key={x} type="button" className="tpn-chip" data-s="pend" disabled={!canRenew} aria-label={"Próxima rodada, questão " + (i + 1)}
                onClick={() => newPanel(plan!.ids.indexOf(x))}>{i + 1}</button>
            ))}
          </div>
        </>
      ) : <p className="tpn-open">Mais <b>{openN}</b> {openN === 1 ? "aberta" : "abertas"} depois desta rodada</p>)}
    </>
  );

  return (
    <section className="tpn" data-desk={desk ? "" : undefined} data-paused={paused || undefined} data-compact={desk?.compact ? "" : undefined} data-slim={(desk?.compact && slim) || undefined} aria-label={`Painel de questões: ${topicLabel}`}>
      <div className="tpn-side" inert={!!desk?.paused}>
      {desk && !desk.compact && <div className="tpn-title">{desk.onExit && <button type="button" onClick={paused ? leaveNow : askExit} aria-label="Voltar para a tela anterior" title="Voltar"><ArrowLeft aria-hidden="true" /></button>}<h1>{desk.title}</h1></div>}
      {desk?.compact && (
        <button type="button" className="tpn-fold" onClick={toggleSlim} aria-expanded={!slim} aria-label={slim ? "Mostrar o painel de questões" : "Recolher o painel de questões"} title={slim ? "Mostrar o painel" : "Recolher o painel"}>
          {slim ? <PanelLeftOpen aria-hidden="true" /> : <PanelLeftClose aria-hidden="true" />}
          {slim && <span aria-hidden="true"><b>{index + 1}</b><i />{list.length}</span>}
        </button>
      )}
      <header className="tpn-head">
        <div>
          <p className="tpn-kicker">Painel de questões · {subject}</p>
          <h3>{list.length} questões para treinar</h3>
          {fromTopic < list.length ? <small>{fromTopic} do assunto e {list.length - fromTopic} de reposição da mesma disciplina.</small> : null}
        </div>
        <dl className="tpn-stats">
          <div><dt>Respondidas</dt><dd>{answeredN}/{list.length}</dd></div>
          <div><dt>Acerto</dt><dd>{answeredN ? `${pct}%` : "—"}</dd></div>
        </dl>
      </header>
      <div className="tpn-bar" aria-hidden="true"><span style={{ width: `${list.length ? (answeredN / list.length) * 100 : 0}%` }} /></div>

      <div className="tpn-tools">
        <ul className="tpn-legend">
          <li data-k="ok">{correctN} certas</li>
          <li data-k="erro">{answeredN - correctN} erradas</li>
          <li data-k="skip">{skippedN} puladas</li>
          <li data-k="pend">{pendingN} sem resposta</li>
        </ul>
        <label className="tpn-auto"><input type="checkbox" checked={auto} onChange={toggleAuto} /> Avançar ao acertar</label>
        <button type="button" className="tpn-ghost" data-renew={canRenew || undefined} onClick={() => newPanel()} disabled={!canRenew} title="Liberada 10 segundos depois que você responde ou pula todas as questões desta rodada"><RefreshCw aria-hidden="true" /> {renewText}</button>
      </div>

      {desk?.compact ? <details className="tpn-map" open><summary>Mapa de questões · {pendingN} sem resposta</summary>{chips}</details> : chips}
      {!showReport && <QuestionCrowd questionId={q.id} source={q.source} answered={!!past} />}

      </div>

      {paused ? (
        <PauseView number={index + 1} total={list.length} answered={answeredN} pct={answeredN ? pct : null}
          question={clockText(past ? 0 : clock.seconds)} round={clockText(total.seconds)}
          topics={list} stateOf={stateOf} topicOf={topicOf} onGo={resumeAt} onContinue={() => setPaused(false)}
          onExit={desk?.onExit ? leaveNow : undefined}
          onTheory={desk?.onTheory ? () => desk.onTheory?.(q, index + 1) : renderTheory ? () => setTheoryOpen(true) : undefined} />
      ) : showReport ? (
        <RoundReport list={list} stateOf={stateOf} topicOf={topicOf} seconds={total.seconds} plan={plan} renewText={renewText} canRenew={canRenew} onNew={() => newPanel()} elsewhere={desk?.elsewhere} onTopic={desk?.onTopic} onGo={go}
          onBack={() => { const i = list.findIndex((x) => !locked.has(questionIdentity(x))); go(i >= 0 ? i : 0); }}
          onExit={desk?.onExit ? askExit : undefined} onTheory={desk?.onTheory} />
      ) : (
        <article ref={questionCard} className="tpn-q" data-fresh={fresh?.id === id ? (fresh.ok ? "ok" : "erro") : undefined}>
          <div className="tpn-top">
            <div className="tpn-meta">
              <span><b>Questão {index + 1} de {list.length}</b><QuestionCode question={q} /><AnsweredTag past={past} /></span>
              <span className="tpn-source" title={`${q.contest} · ${q.year} · ${q.board}`}>{q.contest} · {q.year} · {q.board}</span>
            </div>
            <TrainingClock seconds={clock.seconds} total={total.seconds} wait={clock.remaining} answered={!!past} finished={false} onPause={pause} onExit={desk?.onExit ? askExit : undefined} />
          </div>
          <div className="tpn-body" key={desk ? id : undefined}>
          {view.base && !table ? <div className="tpn-base">{tidyText(view.base)}</div> : null}
          <p className="tpn-stem">{tidyText(view.stem)}</p>
          {table ? (
            <details className="tpn-table" key={id}>
              <summary>Ver a tabela da questão</summary>
              {grid ? <SupportTable {...grid} /> : figures.length ? figures : <div className="tpn-base">{tidyText(view.base)}</div>}
              {grid && Array.from(images.keys(), (url) => <a key={url} className="tpn-original" href={url} target="_blank" rel="noopener noreferrer">Ver a imagem original da prova</a>)}
            </details>
          ) : figures}
          <div className="tpn-opts" role="group" aria-label="Alternativas">
            {view.options.map((o) => {
              const state = !past ? "" : o.letter === q.answer ? "ok" : o.letter === past.selected ? "erro" : "";
              const struck = !past && !!strikes[id]?.includes(o.letter);
              return (
                <div key={o.letter} className="alt-row">
                <button type="button" className="tpn-opt" data-struck={struck || undefined} title={struck ? `Descartada: ${tidyText(o.text)}` : undefined} data-s={state} data-mine={past && o.letter === past.selected ? "true" : undefined}
                  disabled={!!past || !active || !clock.ready || saving || theoryOpen} onClick={() => (struck ? toggleStrike(id, o.letter) : void choose(o.letter))}>
                  <b>{o.letter}</b><span>{tidyText(o.text)}</span>
                  {state === "ok" ? <Check className="tpn-mark" aria-hidden="true" /> : state === "erro" ? <X className="tpn-mark" aria-hidden="true" /> : null}
                </button>
                {!past && view.options.length > 2 && <StrikeButton letter={o.letter} on={struck} last={(strikes[id]?.length ?? 0) >= view.options.length - 1} disabled={!active || saving} onToggle={() => toggleStrike(id, o.letter)} />}
                </div>
              );
            })}
          </div>
          {!past && view.options.length > 2 && <StrikeSummary shortcut letters={view.options.map((o) => o.letter)} struck={strikes[id] ?? []} disabled={!active || saving || theoryOpen} onToggle={(letter) => toggleStrike(id, letter)} />}
          {saveError ? <p className="tpn-error" role="alert">{saveError}</p> : null}
          {past ? (
            <div className="tpn-feedback" data-ok={past.isCorrect} role="status">
              <strong>{past.isCorrect ? "Resposta correta" : `Você marcou ${past.selected} · gabarito ${q.answer}`}</strong>
              {q.explanation?.trim() ? <p>{isPlaceholderExplanation(q.explanation) ? "O comentário desta questão está em elaboração. O gabarito é o definitivo da banca." : q.explanation}</p> : null}
              {q.id === "ab2b155f-ee47-46d1-830d-271be7b7d47e" ? (
                <section className="mt-3" aria-label="Comentário didático">
                  <h4 className="font-semibold">Comentário didático — D, descrição</h4>
                  <p><b>O que pede?</b> Identificar a função típica dos arquivos permanentes.</p>
                  <p><b>Como funciona?</b> A descrição identifica e contextualiza o acervo. Guias e inventários ajudam o pesquisador a localizar e compreender os documentos.</p>
                  <p><b>Por que as outras não?</b> Avaliação define prazos e destino. Criação e produção tratam da elaboração. Classificação organiza por funções e atividades. A descrição pode ocorrer em outras fases.</p>
                  <details><summary className="cursor-pointer">Ver post-it ilustrado</summary><img src="/media/visuais/arquivologia/nc-arq-descricao-permanente-postit.webp" alt="Post-it sobre descrição arquivística" className="mt-2 max-h-[32rem] w-full object-contain" /></details>
                </section>
              ) : null}
              {q.id === "8bd6bf68-a0f2-4b9b-8570-16a9818531cb" ? (
                <section className="mt-3" aria-label="Comentário didático">
                  <h4 className="font-semibold">Comentário didático — gabarito E</h4>
                  <p><b>O que a questão pede?</b> Julgar se reversibilidade significa manter os documentos como o produtor os acumulou.</p>
                  <p><b>Entenda a reversibilidade.</b> É a possibilidade de desfazer um tratamento quando viável. Se o arquivista registra a classificação anterior antes de alterar os códigos, pode recuperá-la caso a mudança seja inadequada.</p>
                  <p><b>Onde está o erro?</b> Manter a organização estabelecida pelo produtor corresponde ao respeito à ordem original. A questão atribuiu essa definição à reversibilidade.</p>
                  <details><summary className="cursor-pointer">Ver post-it ilustrado</summary>
                    <img src="/media/visuais/arquivologia/nc-arq-reversibilidade-postit.webp" alt="Post-it sobre reversibilidade" className="mt-2 max-h-[32rem] w-full object-contain" />
                  </details>
                </section>
              ) : null}
              {q.id === "8a3ea525-c3e8-41ab-873e-6cfee5e3687d" ? (
                <details className="mt-3"><summary className="cursor-pointer font-semibold">Entenda a questão passo a passo</summary>
                  <p><b>1. O que pede?</b> Julgar se preservar a ordem original significa manter qualquer disposição física anterior.</p>
                  <p><b>2. Pense no processo 12.</b> Pedido, parecer e decisão estão relacionados. A organização do produtor permite entender como a decisão foi tomada.</p>
                  <p><b>3. Compare.</b> Caixas empilhadas ao acaso também tiveram uma posição anterior. Essa posição não prova a organização original.</p>
                  <p><b>4. Conclusão.</b> Errado. Preserve a organização estabelecida pelo produtor e seus vínculos. A disposição física pode refletir essa organização quando houver evidências.</p>
                  <img src="/media/visuais/arquivologia/nc-arq-ordem-original-postit.webp" alt="Post-it sobre ordem original" className="mt-2 max-h-[32rem] w-full object-contain" />
                </details>
              ) : null}
              {!past.isCorrect && q.id === "8a3ea525-c3e8-41ab-873e-6cfee5e3687d" ? (
                <details className="mt-3"><summary className="cursor-pointer font-semibold">Revisão visual — ordem original</summary>
                  <img src="/media/visuais/arquivologia/nc-arq-ordem-original-postit.webp" alt="Post-it sobre ordem original e vínculos documentais" className="mt-2 max-h-[32rem] w-full object-contain" />
                </details>
              ) : null}
              {!past.isCorrect && ["168e7cdd-8338-4944-8cbf-a7c24d9dbe27", "19b70a47-b7f1-4623-9062-2e08a383fb4f"].includes(q.id) ? (
                <details className="mt-3"><summary className="cursor-pointer font-semibold">Revisão visual do conceito</summary>
                  <img src={q.id === "19b70a47-b7f1-4623-9062-2e08a383fb4f" ? "/media/visuais/arquivologia/nc-arq-fundo-postit.webp" : "/media/visuais/arquivologia/nc-arq-caracteres-externos-postit.webp"} alt="Post-it de revisão do conceito da questão" className="mt-2 max-h-[32rem] w-full object-contain" />
                </details>
              ) : null}
              {!past.isCorrect && q.id === "13b46478-454c-4eae-97e6-502b3cddd306" ? (
                <details className="mt-3"><summary className="cursor-pointer font-semibold">Revisão visual — espécie e tipo</summary>
                  <img src="/media/visuais/arquivologia/nc-arq-especie-tipo-postit.webp" alt="Post-it: requerimento é espécie; requerimento de aposentadoria é tipo" className="mt-2 max-h-[32rem] w-full object-contain" />
                </details>
              ) : null}
              {!past.isCorrect && q.id === "67746af8-4c13-4369-83cc-a47a155b8517" ? (
                <details className="mt-3"><summary className="cursor-pointer font-semibold">Revisão visual do método geográfico</summary>
                  <img src="/media/visuais/arquivologia/nc-arq-metodo-geografico-postit.webp" alt="Post-it sobre capital e ordem alfabética no método geográfico" className="mt-2 max-h-[32rem] w-full object-contain" />
                </details>
              ) : null}
              {!past.isCorrect && q.id === "4ecede0b-cd74-47a2-934a-bdaa4ad3d443" ? (
                <details className="mt-3"><summary className="cursor-pointer font-semibold">Revisão visual dos quatro níveis</summary>
                  <img src="/media/visuais/arquivologia/nc-arq-niveis-gestao-rhoads.webp" alt="Comparação ilustrada dos quatro níveis de gestão documental" className="mt-2 max-h-[32rem] w-full object-contain" />
                </details>
              ) : null}
              {!past.isCorrect ? (
                <ul className="tpn-alts" aria-label="Análise das alternativas">
                  {view.options.map((o) => (
                    <li key={o.letter} data-s={o.letter === q.answer ? "ok" : o.letter === past.selected ? "erro" : "out"}>
                      <b>{o.letter}</b> {o.letter === q.answer ? "Correta." : o.letter === past.selected ? "Sua resposta, incorreta." : "Incorreta."}
                    </li>
                  ))}
                </ul>
              ) : null}
              {q.wrongFeedback && !past.isCorrect ? <p>{q.wrongFeedback}</p> : null}
            </div>
          ) : null}
          </div>
          <div className="tpn-nav">
            <button type="button" className="tpn-ghost" onClick={() => go(index - 1)} disabled={index === 0}><ChevronLeft aria-hidden="true" /> Anterior</button>
            {desk?.onTheory ? <button type="button" className="tpn-ghost" data-theory onClick={() => { sessionActive.current = false; window.clearTimeout(timer.current); desk.onTheory?.(q, index + 1); }}><BookOpen aria-hidden="true" /> Consultar teoria</button> : null}
            {renderTheory ? <button type="button" className="tpn-ghost" onClick={() => { sessionActive.current = false; window.clearTimeout(timer.current); setTheoryOpen(true); }}><BookOpen aria-hidden="true" /> Consultar teoria</button> : null}
            {!past ? <button type="button" className="tpn-ghost" onClick={skip} disabled={!active || saving}><SkipForward aria-hidden="true" /> Pular</button> : null}
            <button type="button" className="tpn-next" onClick={() => {
              if (cycleDone) setShowReport(true);
              else if (index < list.length - 1) go(index + 1);
              else { const p = nextPending(index); if (p >= 0) go(p); }
            }}>{cycleDone ? "Ver resultado" : index < list.length - 1 ? "Próxima" : "Ir à pendente"} <ChevronRight aria-hidden="true" /></button>
          </div>
        </article>
      )}

      {renderTheory ? (
        <Dialog open={theoryOpen} onOpenChange={setTheoryOpen}>
          <DialogContent className="tpn-dialog">
            <DialogHeader className="tpn-leave-head">
              <DialogTitle>Teoria · {topicLabel}</DialogTitle>
              <DialogDescription>O cronômetro da questão está pausado. Feche para continuar de onde parou.</DialogDescription>
            </DialogHeader>
            <div className="tpn-dialog-body">{renderTheory()}</div>
          </DialogContent>
        </Dialog>
      ) : null}
      {desk?.onExit ? (
        <Dialog open={leaving} onOpenChange={(o) => { if (!o) keepTraining(); }}>
          <DialogContent className="tpn-leave" aria-describedby="tpn-leave-d">
            <div className="tpn-leave-art"><img src="/media/hero/exam-hall.webp" alt="" decoding="async" /><span><i aria-hidden="true" /> Tempo parado</span></div>
            <DialogHeader className="tpn-leave-head">
              <DialogTitle>Parar o treino agora?</DialogTitle>
              <DialogDescription id="tpn-leave-d">As respostas que você já enviou continuam registradas no seu histórico. Você pode voltar depois e continuar de onde parou.</DialogDescription>
            </DialogHeader>
            <dl className="tpn-leave-stats"><div><dt>Respondidas</dt><dd>{answeredN}/{list.length}</dd></div><div><dt>Na rodada</dt><dd>{clockText(total.seconds)}</dd></div><div><dt>Questão</dt><dd>{index + 1}</dd></div></dl>
            <div className="tpn-leave-actions">
              <button type="button" className="tpn-leave-stop" onClick={() => { setLeaving(false); save.current(); desk.onExit?.(); }}>Parar e sair</button>
              <button type="button" className="tpn-leave-go" autoFocus onClick={keepTraining}><Play aria-hidden="true" /> Continuar treinando</button>
            </div>
          </DialogContent>
        </Dialog>
      ) : null}
    </section>
  );
}

type ChipState = "ok" | "erro" | "skip" | "pend";

/** Treino em pausa: placar da rodada e os assuntos dela, cada um levando à sua próxima questão. */
function PauseView({ number, total, answered, pct, question, round, topics, stateOf, topicOf, onGo, onContinue, onExit, onTheory }: {
  number: number; total: number; answered: number; pct: number | null; question: string; round: string;
  topics: Question[]; stateOf: (q: Question) => ChipState; topicOf: (q: Question) => string; onGo: (index: number) => void; onContinue: () => void;
  onExit?: (() => void) | undefined; onTheory?: (() => void) | undefined;
}) {
  const groups = new Map<string, { n: number; done: number; ok: number; next: number }>();
  topics.forEach((q, i) => {
    const g = groups.get(topicOf(q)) ?? { n: 0, done: 0, ok: 0, next: -1 };
    const state = stateOf(q);
    g.n += 1;
    if (state === "ok" || state === "erro") g.done += 1;
    if (state === "ok") g.ok += 1;
    if (g.next < 0 && (state === "pend" || state === "skip")) g.next = i;
    groups.set(topicOf(q), g);
  });
  const rows = [...groups.entries()].map(([label, g]) => ({ label, ...g, first: topics.findIndex((q) => topicOf(q) === label) }));
  const wrong = topics.findIndex((q) => stateOf(q) === "erro");
  const skipped = topics.findIndex((q) => stateOf(q) === "skip");
  return (
    <div className="tpr" role="region" aria-label="Treino em pausa">
      <header>
        {onExit && <button type="button" className="tpr-back" onClick={onExit}><ArrowLeft aria-hidden="true" /> Voltar</button>}
        <div>
          <h2>Treino em pausa</h2>
          <p role="status">Você parou na questão {number} de {total}. O tempo está parado e tudo fica guardado.</p>
        </div>
        <button type="button" className="tpr-go" autoFocus onClick={onContinue}><Play aria-hidden="true" /> Continuar na questão {number}</button>
      </header>
      <dl>
        <div><dt>Nesta questão</dt><dd>{question}</dd></div>
        <div><dt>Na rodada</dt><dd>{round}</dd></div>
        <div><dt>Respondidas</dt><dd>{answered}/{total}</dd></div>
        <div><dt>Acerto</dt><dd>{pct === null ? "—" : `${pct}%`}</dd></div>
      </dl>
      <div className="tpr-cols">
        <section aria-label="Assuntos desta rodada">
          <h3>Assuntos desta rodada <small>Clique para continuar por um deles</small></h3>
          <ul>
            {rows.map((g) => (
              <li key={g.label}>
                <button type="button" onClick={() => onGo(g.next >= 0 ? g.next : g.first)} title={g.next >= 0 ? `Ir para a questão ${g.next + 1}` : "Rever as questões deste assunto"}>
                  <span>{g.label}</span>
                  <small>{g.done ? `${g.ok} ${g.ok === 1 ? "certa" : "certas"} de ${g.done}` : g.n === 1 ? "1 questão" : `${g.n} questões`}</small>
                  <i aria-hidden="true"><u style={{ width: `${(g.ok / g.n) * 100}%` }} /><u data-k="erro" style={{ width: `${((g.done - g.ok) / g.n) * 100}%` }} /></i>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <aside aria-label="Aproveite a pausa">
          <h3>Aproveite a pausa</h3>
          {onTheory && <button type="button" onClick={onTheory}><BookOpen aria-hidden="true" /><span>Consultar a teoria<small>A questão fica esperando</small></span></button>}
          <button type="button" disabled={wrong < 0} onClick={() => onGo(wrong)}><X aria-hidden="true" /><span>Rever a primeira errada<small>{wrong < 0 ? "Nenhum erro nesta rodada" : `Questão ${wrong + 1}, com a correção`}</small></span></button>
          <button type="button" disabled={skipped < 0} onClick={() => onGo(skipped)}><SkipForward aria-hidden="true" /><span>Responder uma pulada<small>{skipped < 0 ? "Você não pulou nenhuma" : `Questão ${skipped + 1}`}</small></span></button>
          {onExit && <button type="button" onClick={onExit}><Square aria-hidden="true" /><span>Encerrar por agora<small>Você retoma daqui quando voltar</small></span></button>}
          <p>Leia primeiro o comando da questão e só depois o texto. Você já lê procurando a resposta.</p>
        </aside>
      </div>
    </div>
  );
}

