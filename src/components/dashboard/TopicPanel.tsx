import { QuestionCode } from "@/components/dashboard/QuestionCode";
// Painel de questões do assunto: sessão de até 50 questões, nativa e integrada ao histórico do treinador.
// Regras mantidas: uma tentativa por questão (o histórico trava a resposta), tempo mínimo de leitura,
// registro em question_training_responses e pulos em question_skips.
import * as React from "react";
import { BookOpen, Check, ChevronLeft, ChevronRight, Loader2, RefreshCw, SkipForward, Trophy, X } from "lucide-react";
import { toast } from "sonner";
import { useQuestionCatalog } from "@/hooks/useQuestionCatalog";
import { useLockedAnswers } from "@/hooks/useLockedAnswers";
import { useQuestionResponseClock } from "@/hooks/useQuestionResponseClock";
import { useAuthStatus } from "@/hooks/useDashboard";
import { materialPracticePool, materialTopic } from "@/lib/materialPractice";
import { isStoredQuestionFigureUrl, extractQuestionIllustrations } from "@/lib/questionMedia";
import { questionIdentity } from "@/lib/questionIdentity";
import { questionTopic } from "@/lib/filterTaxonomy";
import { parseQuestion, type Answer, type Question } from "@/lib/questionFormat";
import { insertTrainerAnswer, type TrainerAnswerRow } from "@/lib/trainerAnswerQueue";
import { recordQuestionSkip } from "@/lib/questionSkips";
import { AnsweredTag } from "@/components/questions/AnsweredTag";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import "@/styles/topic-panel.css";

const PANEL_SIZE = 50;
const AUTO_DELAY_MS = 1100;
type Option = { letter: Answer; text: string };

function optionsOf(q: Question): { stem: string; base: string; options: Option[] } {
  const parsed = parseQuestion(q.text);
  if (parsed.options.length) return { stem: parsed.stem, base: parsed.base, options: parsed.options };
  return { stem: parsed.stem || q.text, base: parsed.base, options: [{ letter: "C", text: "Certo" }, { letter: "E", text: "Errado" }] };
}
const labelOf = (q: Question) => (q.testedTopic || q.subtopic || questionTopic(q) || "Geral").trim();
const storeKey = (userId: string, subject: string, topic: string) => `topic-panel:v1:${userId}:${subject}:${topic}`;

type Saved = { ids: string[]; skipped: string[] };
function readSaved(key: string): Saved | null {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || "null") as Saved | null;
    return raw && Array.isArray(raw.ids) ? { ids: raw.ids, skipped: Array.isArray(raw.skipped) ? raw.skipped : [] } : null;
  } catch { return null; }
}
function writeSaved(key: string, value: Saved) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* armazenamento indisponível */ }
}

/** Modo tela cheia: lateral fixa com o mapa de questões e a consulta à teoria em outra tela. */
export type TopicDesk = { title: string; paused: boolean; onTheory?: (question: Question, number: number) => void };

/** Carregamento no formato do painel: a lateral e a questão já ficam no lugar definitivo. */
export function TopicPanelLoading({ title, text }: { title: string; text: string }) {
  return (
    <section className="tpn tpn-loading" data-desk="" aria-busy="true">
      <div className="tpn-side">
        <div className="tpn-cover"><img src="/media/hero/pcpr-investigacao.webp" alt="" decoding="async" /><h1>{title}</h1></div>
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

export function TopicPanel({ subject, topicLabel, renderTheory, selection, desk }: { desk?: TopicDesk; selection?: { pool: Question[]; origin: string }; subject: string; topicLabel: string; renderTheory?: (() => React.ReactNode) | undefined }) {
  const { user } = useAuthStatus();
  const userId = user?.id;
  const enabled = !!userId && userId !== "demo-user";
  const { catalog, loading: catalogLoading } = useQuestionCatalog(userId, enabled);
  const { locked, loading: historyLoading, markLocked } = useLockedAnswers(userId, enabled, catalog);

  const topicPool = React.useMemo(() => selection?.pool ?? materialPracticePool(catalog, { subject, topic: materialTopic(subject, topicLabel) }), [catalog, subject, topicLabel, selection]);
  const subjectPool = React.useMemo(() => (selection || topicPool.length >= PANEL_SIZE ? [] : materialPracticePool(catalog, { subject })), [catalog, subject, topicPool.length, selection]);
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
  const [auto, setAuto] = React.useState(() => { try { return localStorage.getItem("topic-panel-auto") !== "off"; } catch { return true; } });
  const [theoryOpen, setTheoryOpen] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [saveError, setSaveError] = React.useState<string | null>(null);
  const [showReport, setShowReport] = React.useState(false);
  const [fresh, setFresh] = React.useState<{ id: string; ok: boolean } | null>(null);
  const timer = React.useRef<number | undefined>(undefined);

  // Monta o painel: pendentes do assunto primeiro, depois pendentes da disciplina e, por fim, já respondidas.
  const build = React.useCallback((exclude?: Set<string>) => {
    const pend = (q: Question) => !locked.has(questionIdentity(q)) && !exclude?.has(questionIdentity(q));
    const pick: string[] = [];
    const add = (list: Question[]) => { for (const q of list) { const id = questionIdentity(q); if (pick.length < PANEL_SIZE && !pick.includes(id)) pick.push(id); } };
    add(topicPool.filter(pend));
    add(subjectPool.filter((q) => pend(q) && !topicIds.has(questionIdentity(q))));
    add(topicPool.filter((q) => !pend(q)));
    return pick;
  }, [locked, topicPool, subjectPool, topicIds]);

  const ready = enabled && !catalogLoading && !historyLoading && byId.size > 0;
  React.useEffect(() => {
    if (!ready || ids.length || !key) return;
    const saved = readSaved(key);
    const valid = saved?.ids.filter((id) => byId.has(id)) ?? [];
    const next = valid.length ? valid : build();
    setIds(next);
    setSkipped(new Set(saved?.skipped.filter((id) => next.includes(id)) ?? []));
    const firstPending = next.findIndex((id) => !locked.has(id));
    setIndex(Math.max(0, firstPending));
    if (!valid.length) writeSaved(key, { ids: next, skipped: [] });
  }, [ready, ids.length, key, byId, build, locked]);
  React.useEffect(() => { if (key && ids.length) writeSaved(key, { ids, skipped: [...skipped] }); }, [key, ids, skipped]);
  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  const list = React.useMemo(() => ids.map((id) => byId.get(id)).filter((q): q is Question => !!q), [ids, byId]);
  const q = list[index];
  const id = q ? questionIdentity(q) : "none";
  const past = q ? locked.get(id) : undefined;
  const answeredN = list.reduce((n, x) => n + (locked.has(questionIdentity(x)) ? 1 : 0), 0);
  const correctN = list.reduce((n, x) => n + (locked.get(questionIdentity(x))?.isCorrect ? 1 : 0), 0);
  const pendingN = list.length - answeredN;
  const clock = useQuestionResponseClock(id, enabled && !!q && !past && !saving && !theoryOpen && !desk?.paused && !showReport);

  const go = (i: number) => {
    window.clearTimeout(timer.current);
    setFresh(null); setSaveError(null); setShowReport(false);
    setIndex(Math.min(Math.max(0, i), Math.max(0, list.length - 1)));
  };
  const nextPending = (from: number) => {
    for (let step = 1; step <= list.length; step++) {
      const i = (from + step) % list.length;
      if (!locked.has(questionIdentity(list[i]!))) return i;
    }
    return -1;
  };

  const choose = async (letter: Answer) => {
    if (!q || !userId || past || saving || !clock.canAnswer()) return;
    const isCorrect = letter === q.answer;
    setSaving(true); setSaveError(null);
    const row: TrainerAnswerRow = {
      id: crypto.randomUUID(), user_id: userId, question_id: q.id, question_source: q.source, question_table: q.table,
      contest_name: q.contest, subject: q.subject, selected_answer: letter, official_answer: q.answer, is_correct: isCorrect,
      asked_for_help: false, topic: questionTopic(q), response_seconds: clock.readSeconds(),
    };
    try {
      const error = await insertTrainerAnswer(row);
      if (error) throw error;
      markLocked(q, { selected: letter, isCorrect });
      setSkipped((s) => { const n = new Set(s); n.delete(id); return n; });
      setFresh({ id, ok: isCorrect });
      if (isCorrect && auto) {
        timer.current = window.setTimeout(() => {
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
    if (!q || !userId || past) return;
    setSkipped((s) => new Set(s).add(id));
    void recordQuestionSkip({ id: crypto.randomUUID(), user_id: userId, question_id: q.id, question_source: q.source, question_table: q.table,
      contest_name: q.contest, subject: q.subject, topic: questionTopic(q), seconds_before_skip: clock.readSeconds() });
    const n = nextPending(index);
    if (n >= 0 && n !== index) go(n);
  };

  const newPanel = () => {
    const used = new Set(ids);
    let next = build(used);
    if (!next.length) next = build();
    setIds(next); setSkipped(new Set()); setIndex(0); setFresh(null); setShowReport(false);
    if (key) writeSaved(key, { ids: next, skipped: [] });
    toast.success(`Novo painel com ${next.length} questões.`);
  };
  const toggleAuto = () => setAuto((a) => { const v = !a; try { localStorage.setItem("topic-panel-auto", v ? "on" : "off"); } catch { /* noop */ } return v; });

  if (!enabled) return <p className="tpn-note">Entre na sua conta para resolver as questões deste assunto e registrar seu desempenho.</p>;
  if (desk && (catalogLoading || historyLoading || (byId.size > 0 && !q))) return <TopicPanelLoading title={desk.title} text="Preparando as questões…" />;
  if (catalogLoading || historyLoading) return <p className="tpn-note"><Loader2 className="tpn-spin" aria-hidden="true" /> Preparando o painel de questões…</p>;
  if (!byId.size) return <p className="tpn-note">Ainda não há questões registráveis para este assunto.</p>;
  if (!q) return <p className="tpn-note"><Loader2 className="tpn-spin" aria-hidden="true" /> Montando o painel…</p>;

  const view = optionsOf(q);
  const images = new Map(extractQuestionIllustrations(q.text).illustrations.map(x => [x.url, x.description]));
  for (const url of q.figures ?? []) {
    if (isStoredQuestionFigureUrl(url) && !images.has(url)) images.set(url, "Figura da questão");
  }
  const fromTopic = list.filter((x) => topicIds.has(questionIdentity(x))).length;
  const complete = list.length > 0 && pendingN === 0;
  const pct = answeredN ? Math.round((correctN / answeredN) * 100) : 0;
  const stateOf = (x: Question) => {
    const xi = questionIdentity(x);
    const p = locked.get(xi);
    return p ? (p.isCorrect ? "ok" : "erro") : skipped.has(xi) ? "skip" : "pend";
  };

  return (
    <section className="tpn" data-desk={desk ? "" : undefined} aria-label={`Painel de questões: ${topicLabel}`}>
      <div className="tpn-side">
      {desk && <div className="tpn-cover"><img src="/media/hero/pcpr-investigacao.webp" alt="" decoding="async" /><h1>{desk.title}</h1></div>}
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
          <li data-k="skip">{[...skipped].filter((s) => !locked.has(s)).length} puladas</li>
          <li data-k="pend">{pendingN} pendentes</li>
        </ul>
        <label className="tpn-auto"><input type="checkbox" checked={auto} onChange={toggleAuto} /> Avançar ao acertar</label>
        <button type="button" className="tpn-ghost" onClick={newPanel} title="Gerar um novo painel com questões ainda não respondidas"><RefreshCw aria-hidden="true" /> Novo painel</button>
      </div>

      <div className="tpn-chips" role="group" aria-label="Escolher questão">
        {list.map((x, i) => (
          <button key={questionIdentity(x)} type="button" className="tpn-chip" data-s={stateOf(x)} data-now={i === index && !showReport ? "true" : undefined}
            aria-current={i === index && !showReport ? "true" : undefined}
            aria-label={`Questão ${i + 1}: ${{ ok: "certa", erro: "errada", skip: "pulada", pend: "pendente" }[stateOf(x)]}`} onClick={() => go(i)}>{i + 1}</button>
        ))}
      </div>

      </div>

      {showReport || (complete && !past && !fresh) ? (
        <Report list={list} locked={locked} onNew={newPanel} onBack={() => { setShowReport(false); }} />
      ) : (
        <article className="tpn-q" data-fresh={fresh?.id === id ? (fresh.ok ? "ok" : "erro") : undefined}>
          <div className="tpn-body" key={desk ? id : undefined}>
          <div className="tpn-meta">
            <span>Questão {index + 1} de {list.length} · {q.contest} · {q.year} · {q.board}</span>
            <AnsweredTag past={past} />
            <QuestionCode question={q} />
          </div>
          {view.base ? <div className="tpn-base">{view.base}</div> : null}
          <p className="tpn-stem">{view.stem}</p>
          {Array.from(images, ([url, description]) => (
            <a key={url} href={url} target="_blank" rel="noopener noreferrer">
              <img src={url} alt={description} style={{ maxWidth: "100%", height: "auto" }} />
            </a>
          ))}
          {!past ? <p role="timer" className="tpn-timer" data-paused={theoryOpen || undefined}>{theoryOpen ? "Tempo pausado" : `Tempo: ${clock.seconds}s${clock.remaining > 0 ? ` · leia por mais ${clock.remaining}s` : ""}`}</p> : null}
          <div className="tpn-opts" role="group" aria-label="Alternativas">
            {view.options.map((o) => {
              const state = !past ? "" : o.letter === q.answer ? "ok" : o.letter === past.selected ? "erro" : "";
              return (
                <button key={o.letter} type="button" className="tpn-opt" data-s={state} data-mine={past && o.letter === past.selected ? "true" : undefined}
                  disabled={!!past || !clock.ready || saving || theoryOpen} onClick={() => void choose(o.letter)}>
                  <b>{o.letter}</b><span>{o.text}</span>
                  {state === "ok" ? <Check className="tpn-mark" aria-hidden="true" /> : state === "erro" ? <X className="tpn-mark" aria-hidden="true" /> : null}
                </button>
              );
            })}
          </div>
          {saveError ? <p className="tpn-error" role="alert">{saveError}</p> : null}
          {past ? (
            <div className="tpn-feedback" data-ok={past.isCorrect} role="status">
              <strong>{past.isCorrect ? "Resposta correta" : `Você marcou ${past.selected} · gabarito ${q.answer}`}</strong>
              {q.explanation?.trim() ? <p>{q.explanation}</p> : null}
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
            {desk?.onTheory ? <button type="button" className="tpn-ghost" data-theory onClick={() => { window.clearTimeout(timer.current); desk.onTheory?.(q, index + 1); }}><BookOpen aria-hidden="true" /> Consultar teoria</button> : null}
            {renderTheory ? <button type="button" className="tpn-ghost" onClick={() => setTheoryOpen(true)}><BookOpen aria-hidden="true" /> Consultar teoria</button> : null}
            {!past ? <button type="button" className="tpn-ghost" onClick={skip}><SkipForward aria-hidden="true" /> Pular</button> : null}
            <button type="button" className="tpn-next" onClick={() => {
              const n = past || index < list.length - 1 ? (index < list.length - 1 ? index + 1 : -1) : -1;
              if (n >= 0) go(n); else if (complete) setShowReport(true); else { const p = nextPending(index); if (p >= 0) go(p); }
            }}>{index < list.length - 1 ? "Próxima" : complete ? "Ver resultado" : "Ir à pendente"} <ChevronRight aria-hidden="true" /></button>
          </div>
        </article>
      )}

      {renderTheory ? (
        <Dialog open={theoryOpen} onOpenChange={setTheoryOpen}>
          <DialogContent className="tpn-dialog">
            <DialogHeader>
              <DialogTitle>Teoria · {topicLabel}</DialogTitle>
              <DialogDescription>O cronômetro da questão está pausado. Feche para continuar de onde parou.</DialogDescription>
            </DialogHeader>
            <div className="tpn-dialog-body">{renderTheory()}</div>
          </DialogContent>
        </Dialog>
      ) : null}
    </section>
  );
}

function Report({ list, locked, onNew, onBack }: { list: Question[]; locked: Map<string, { selected: Answer; isCorrect: boolean }>; onNew: () => void; onBack: () => void }) {
  const rows = list.map((q) => ({ q, p: locked.get(questionIdentity(q)) })).filter((r) => !!r.p);
  const total = rows.length;
  const ok = rows.filter((r) => r.p!.isCorrect).length;
  const pct = total ? Math.round((ok / total) * 100) : 0;
  const groups = new Map<string, { n: number; ok: number }>();
  for (const r of rows) {
    const g = groups.get(labelOf(r.q)) ?? { n: 0, ok: 0 };
    g.n += 1; g.ok += r.p!.isCorrect ? 1 : 0;
    groups.set(labelOf(r.q), g);
  }
  const ranked = [...groups.entries()].map(([label, g]) => ({ label, ...g, rate: g.ok / g.n })).sort((a, b) => b.rate - a.rate || b.n - a.n);
  const strong = ranked.filter((g) => g.rate >= 0.8).slice(0, 4);
  const weak = [...ranked].filter((g) => g.rate < 0.6).sort((a, b) => a.rate - b.rate || b.n - a.n).slice(0, 4);
  const msg = pct >= 85 ? "Excelente! Você domina este assunto." : pct >= 70 ? "Muito bem! Você está no caminho certo." : pct >= 50 ? "Bom progresso. Ainda há pontos a reforçar." : "Você concluiu o painel. Os erros mostram exatamente o que estudar agora.";
  return (
    <div className="tpn-report" role="status">
      <Trophy aria-hidden="true" />
      <h4>Painel concluído · {ok} de {total} ({pct}%)</h4>
      <p>{msg}</p>
      <div className="tpn-report-cols">
        <div><h5>Pontos fortes</h5>{strong.length ? <ul>{strong.map((g) => <li key={g.label}>{g.label} <small>{g.ok}/{g.n}</small></li>)}</ul> : <p>Ainda sem ponto forte consolidado neste painel.</p>}</div>
        <div><h5>Pontos fracos</h5>{weak.length ? <ul>{weak.map((g) => <li key={g.label}>{g.label} <small>{g.ok}/{g.n}</small></li>)}</ul> : <p>Nenhum ponto fraco evidente. Continue assim.</p>}</div>
      </div>
      <p className="tpn-report-do"><b>O que estudar:</b> {weak.length ? `releia a teoria de ${weak.map((g) => g.label).join(", ")} e refaça um novo painel.` : "avance para o próximo assunto e volte aqui para revisar de tempos em tempos."}</p>
      <div className="tpn-nav"><button type="button" className="tpn-ghost" onClick={onBack}>Rever questões</button><button type="button" className="tpn-next" onClick={onNew}><RefreshCw aria-hidden="true" /> Novo painel para treinar</button></div>
    </div>
  );
}
