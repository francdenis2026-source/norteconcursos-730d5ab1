import { alignArquivologia } from "@/data/arquivologiaInvestigador";
import { MaterialSignature } from "@/components/brand/MaterialSignature";
import { PcAcLegalReader } from "@/components/library/PcAcLegalReader";
import { useQuestionResponseClock } from "@/hooks/useQuestionResponseClock";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { PanelLeftClose, PanelLeftOpen, BookOpen, ListChecks, ChevronRight, CalendarDays, FileText, Info, Sparkles } from "lucide-react";
import "@/styles/estudo-nativo.css";
import "@/styles/estudo-pro-v2.css";
import "@/styles/study-mobile-pro.css";
import "@/styles/estudo-lesson-workspace.css";
import { useStudyMaterialList } from "@/lib/studyMaterials";
import { useAuthStatus } from "@/hooks/useDashboard";
import { useTopicPracticeStats, type TopicPracticeStats } from "@/hooks/useTopicPracticeStats";
import { TopicPanel } from "@/components/dashboard/TopicPanel";
import { LessonCommandBar, LessonOutline } from "@/components/dashboard/LessonCommandBar";
import { lessonSections } from "@/lib/lessonSections";
import { useQuestionCatalog } from "@/hooks/useQuestionCatalog";
import { useLockedAnswers } from "@/hooks/useLockedAnswers";
import { questionIdentity } from "@/lib/questionIdentity";
import { questionTopic } from "@/lib/filterTaxonomy";
import { insertTrainerAnswer } from "@/lib/trainerAnswerQueue";
import pcAcAliases from "@/data/pcAcQuestionAliases.json";
import { parseQuestion } from "@/lib/questionFormat";
import { canonicalSubject, canonicalTopic } from "@/lib/subjects";
import { pcAcVerticalCargos } from "@/data/pcAcreVerticalizado";

function itensDoEdital(t: { item?: string; edital?: string }, official: string[]): string[] {
  const item = (t.item ?? "").trim();
  if (/^\d+(\s*,\s*\d+)*$/.test(item)) {
    const r = item.split(",").map((n) => official[Number(n.trim()) - 1]).filter((x): x is string => !!x);
    if (r.length) return r;
  }
  if (/^\d+(\.\d+)+$/.test(item)) {
    const re = new RegExp(`(^|\\s)${item.replace(/\./g, "\\.")}(\\s|$)`);
    const r = official.filter((o) => re.test(o));
    if (r.length) return r;
  }
  return (t.edital ?? "").split(" · ").map((x) => x.trim()).filter(Boolean);
}
const ESTADO = { novo: "Não iniciado", andamento: "Em andamento", dominado: "Dominado" } as const;
function estadoDe(st?: { total: number; answered: number; correct: number }): keyof typeof ESTADO {
  if (!st || !st.answered) return "novo";
  if (st.total && st.answered >= st.total && st.correct / st.answered >= 0.7) return "dominado";
  return "andamento";
}

const EDITAL_IDS: Record<string,string> = { port:"portugues", rl:"raciocinio-logico", info:"informatica", acre:"realidade-acre", const:"nocoes-constitucional", dadm:"nocoes-administrativo", penal:"nocoes-penal-processual", leginst:"legislacao-institucional-nocoes", contabilidade:"contabilidade-analise-financeira", estatistica:"estatistica", arquivologia:"arquivologia", ti:"tecnologia-informacao-seguranca", analise:"analise-dados", adm:"nocoes-administracao" };
const official = pcAcVerticalCargos.find(c => c.id === "investigador")?.blocks.flatMap(b => b.disciplines) ?? [];


type Topico = {
  id: string;
  nome: string;
  titulo?: string;
  edital?: string;
  prio?: string;
  motivo?: string;
  teoria?: string;
  macete?: string;
  exemplo?: string;
  receita?: string;
};
type Disciplina = { id: string; nome: string; bloco: string; topics?: Topico[] };
type Questao = { u?: string; t: string; q: string; ops: string[]; c: number; exp?: string };
type Conteudo = { subjects: Disciplina[]; topics: Topico[]; questions: Questao[] };

function statLine(st: TopicPracticeStats | undefined): string | null {
  if (!st) return null;
  if (!st.total) return "sem questões registráveis no treinador";
  const pct = st.answered ? Math.round((st.correct / st.answered) * 100) : 0;
  const nf = new Intl.NumberFormat("pt-BR");
  return `${nf.format(st.answered)} de ${nf.format(st.total)} respondidas${st.answered ? ` · ${pct}% de acerto` : ""}`;
}

const CORES: Record<string, string> = {
  port: "#4c8dff", rl: "#9a7bff", info: "#2aa7c4", acre: "#3fb27f", const: "#e5654f", dadm: "#f08a3c", penal: "#d94f8a", leginst: "#c9a227",
  contabilidade: "#2fae78", estatistica: "#5c7cfa", arquivologia: "#b07a4f", ti: "#22b8cf", analise: "#dcb566", adm: "#8c9ab0",
};
const BLOCOS: Record<string, string> = { basicos: "Básicos", juridicos: "Jurídicos", especificos: "Específicos" };
const LETRAS = "ABCDE";
const PESOS: Record<string, { points: number; questions: number; percent: number }> = {
  basicos: { points: 24, questions: 24, percent: 15 },
  juridicos: { points: 16, questions: 16, percent: 10 },
  especificos: { points: 120, questions: 60, percent: 75 },
};
const QUESTOES: Record<string, number> = { port: 6, rl: 6, info: 8, acre: 4, const: 3, dadm: 3, penal: 6, leginst: 4 };

const TREINO: Record<string, string> = {
  port: "Língua Portuguesa",
  rl: "Raciocínio Lógico",
  info: "Noções de Informática",
  acre: "Realidade do Acre",
  const: "Direito Constitucional",
  dadm: "Direito Administrativo",
  penal: "Direito Penal e Processual Penal",
  leginst: "Legislação Institucional",
  contabilidade: "Contabilidade Geral e Análise Financeira",
  estatistica: "Estatística",
  arquivologia: "Arquivologia",
  ti: "Tecnologia da Informação e Segurança da Informação",
  analise: "Análise de Dados e Informações",
  adm: "Noções de Administração",
};



/** Caixa de destaque com botão (i) que recolhe e expande o conteúdo. */
function InfoBox({ className, kind, desc, children }: { className: string; kind: string; desc: string; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className={`${className} en-box`} data-info={kind} data-collapsed={!open}>
      <button type="button" className="en-ib" aria-expanded={open} aria-label={`${desc}: recolher ou expandir`} title={desc} onClick={() => setOpen((v) => !v)}>i</button>
      {children}
    </div>
  );
}

const INFO_RE = /^(Em uma frase|Analogia|Macete|Atenção|Cuidado|Pegadinha|Dica|Importante|Observação|Obs\.?|Nota|Cai em prova|Lembre-se|Regra de ouro|Exemplo)\s*[:：—–-]/i;
const INFO_KIND: Record<string, [string, string]> = {
  "em uma frase": ["resumo", "Resumo em uma frase para fixar a ideia"],
  analogia: ["analogia", "Comparação do dia a dia para entender o conceito"],
  macete: ["macete", "Truque de memorização para a prova"],
  atenção: ["alerta", "Ponto de atenção: costuma ser cobrado e gera erro"],
  cuidado: ["alerta", "Ponto de atenção: costuma ser cobrado e gera erro"],
  pegadinha: ["alerta", "Pegadinha comum nas bancas"],
  importante: ["alerta", "Informação importante do assunto"],
  "cai em prova": ["alerta", "Tema com alta chance de cair"],
  exemplo: ["exemplo", "Exemplo prático do conceito"],
};
/** Marca trechos de destaque do conteúdo com o botão (i), que recolhe e expande o trecho. */
function enhanceInfo(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>(".en-teoria p, .en-teoria li, .en-teoria div").forEach((el) => {
    if (el.dataset["info"] || el.closest("[data-info]") || el.querySelector("[data-info]")) return;
    if (el.tagName === "DIV" && !/\b(macete|exemplo|leg|mc)\b/.test(el.className) && !/^en-/.test(el.className)) return;
    const m = (el.textContent ?? "").trim().match(INFO_RE);
    if (!m) return;
    const key = (m[1] ?? "").toLowerCase().replace(/\.$/, "");
    const [kind, desc] = INFO_KIND[key] ?? (key.startsWith("obs") || key === "nota" || key.startsWith("lembre") || key.startsWith("regra") || key.startsWith("dica") ? ["dica", "Observação útil sobre o assunto"] : ["dica", "Observação útil sobre o assunto"]);
    el.dataset["info"] = kind;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "en-i";
    btn.setAttribute("aria-expanded", "true");
    btn.setAttribute("aria-label", `${m[1]}: recolher ou expandir`);
    btn.title = desc;
    btn.textContent = "i";
    el.prepend(btn);
  });
}

// Preserve the original lesson HTML, separating its existing headings into reading sections.
export function LessonTheory({ html, showOutline = true }: { html: string; showOutline?: boolean }) {
  const sections = useMemo(() => lessonSections(html), [html]);
  const root = useRef<HTMLDivElement>(null);
  if (!html.trim())
    return (
      <div className="en-theory-layout">
        <p className="en-vazio">Este assunto ainda não tem teoria publicada. Use “Treinar este assunto” enquanto o conteúdo é preparado.</p>
      </div>
    );
  return <div className="en-theory-layout" ref={root}>
    {showOutline && <LessonOutline sections={sections} onJump={index => root.current?.querySelector(`[data-lesson-section="${index}"]`)?.scrollIntoView({ block: "start", behavior: "instant" })} />}
    <div className="en-teoria" lang="pt-BR">{sections.map(s => <section key={s.index} data-lesson-section={s.index} className="en-theory-section" data-tone={s.tone} data-level={s.level} dangerouslySetInnerHTML={{__html:s.chunk}} />)}</div>
  </div>;
}

function TimedLocalExercise({ exerciseKey, children, answered }: { exerciseKey: string; answered: boolean; children: (clock: ReturnType<typeof useQuestionResponseClock>) => ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting), { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const clock = useQuestionResponseClock(exerciseKey, visible && !answered);
  return <article ref={ref} className="en-qi"><p role="timer" className="text-sm tabular-nums">Tempo: {clock.seconds}s{!answered && clock.remaining > 0 ? ` · Leia por mais ${clock.remaining}s` : ""}</p>{children(clock)}</article>;
}

function Questoes({ lista, subject, topic, theory }: { lista: Questao[]; subject: string; topic: string; theory: string }) {
  const [resp, setResp] = useState<Record<number, number>>({});
  const [fixationOpen, setFixationOpen] = useState(false);
  const [rounds, setRounds] = useState<Record<number, number>>({});
  const { user } = useAuthStatus();
  const userId = user?.id;
  const enabled = !!userId && userId !== "demo-user";
  const { catalog, loading: catalogLoading } = useQuestionCatalog(userId, enabled);
  const { locked, loading: historyLoading, error: historyError, markLocked, reload } = useLockedAnswers(userId, enabled, catalog);
  const [saving, setSaving] = useState<number | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const busy = useRef(false);
  const aliases: Record<string, string> = pcAcAliases;
  const byId = useMemo(() => new Map(catalog.filter(q => q.table === "board_exam_questions").map(q => [q.id, q])), [catalog]);
  const normalized = (v: string) => v.normalize("NFC").replace(/\\s+/g, " ").trim();
  const linked = (q: Questao) => {
    const item = q.u ? byId.get(aliases[q.u] ?? q.u) : undefined;
    if (!item || item.answer !== LETRAS[q.c]) return undefined;
    const options = parseQuestion(item.text).options;
    if (options.length !== q.ops.length || !options.every((o,k) => o.letter === LETRAS[k] && normalized(o.text) === normalized(q.ops[k] ?? ""))) return undefined;
    return item;
  };
  const chooseLocal = async (q: Questao, i: number, k: number, seconds: number) => {
    if (seconds < 4 || busy.current || catalogLoading || historyLoading || historyError) return;
    const item = linked(q);
    if (!enabled || !userId) { setResp(p => ({ ...p, [i]: k })); return; }
    if (!item) {
      busy.current = true; setSaving(i); setSaveError(null);
      try {
        const { error } = await supabase.from("pcac_study_responses").insert({
          user_id: userId, question_key: `local:${q.t}:${q.u ?? i}`.slice(0,80), question_text: q.q.slice(0,600),
          topic_id: q.t.slice(0,60), topic_name: topic, subject_name: subject, mode: "estudo",
          selected: LETRAS[k], correct: LETRAS[q.c], is_correct: k === q.c,
          response_seconds: seconds,
        });
        if (error) throw error;
        setResp(p => ({ ...p, [i]: k }));
      } catch { setSaveError("Não foi possível registrar a resposta. Tente novamente."); }
      finally { busy.current = false; setSaving(null); }
      return;
    }
    if (locked.has(questionIdentity(item))) return;
    busy.current = true;
    setSaving(i);
    setSaveError(null);
    try {
      const letter = (["A", "B", "C", "D", "E"] as const)[k];
      if (!letter) return;
      const isCorrect = letter === item.answer;
      const error = await insertTrainerAnswer({ id: crypto.randomUUID(), user_id: userId, question_id: item.id, question_source: item.source, question_table: item.table, contest_name: item.contest, subject: item.subject, selected_answer: letter, official_answer: item.answer, is_correct: isCorrect, asked_for_help: false, topic: questionTopic(item), response_seconds: seconds });
      if (error) throw error;
      markLocked(item, { selected: letter, isCorrect });
      setResp(p => ({ ...p, [i]: k }));
    } catch { setSaveError("Não foi possível registrar a resposta. Tente novamente."); void reload(); }
    finally { busy.current = false; setSaving(null); }
  };
  return (
    <section className="en-q en-fixation" aria-label="Exercícios complementares">
      <details className="en-local-exercises" open={fixationOpen} onToggle={e => setFixationOpen(e.currentTarget.open)}>
        <summary>Exercícios de fixação · {lista.length} {lista.length === 1 ? "item" : "itens"}</summary>
        {fixationOpen && <>
      <Link className="en-link-sec" to="/dashboard/question-trainer" search={{ studySubject: subject, materialTopic: topic }}>Abrir treinador completo</Link>
      {lista.length ? <>
      <p>Questões vinculadas ao acervo registram o desempenho na sua conta; sem vínculo, ficam como fixação, sem pontos competitivos.</p>
      {enabled && (catalogLoading || historyLoading) && <p role="status">Conferindo acervo e histórico…</p>}
      {historyError && <p role="alert">{historyError} <button type="button" onClick={() => void reload()}>Tentar novamente</button></p>}
      {saveError && <p role="alert">{saveError}</p>}
      {lista.map((q, i) => {
        const item = linked(q);
        const past = item ? locked.get(questionIdentity(item)) : undefined;
        const r = past ? LETRAS.indexOf(past.selected) : resp[i];
        return (
          <TimedLocalExercise key={i} exerciseKey={`${q.t}:${i}:${rounds[i] ?? 0}`} answered={r !== undefined}>{clock => <>
            <p className="en-qt">
              <b>{i + 1}.</b> {q.q}
              <small style={{display:"block"}}>{item && enabled ? "Questão vinculada ao desempenho" : "Exercício de fixação · sem pontos competitivos"}</small>
            </p>
            <div className="en-ops">
              {q.ops.map((o, k) => {
                const estado = r === undefined ? "" : k === q.c ? "ok" : k === r ? "erro" : "";
                return (
                  <button
                    key={k}
                    type="button"
                    className="en-op"
                    data-s={estado}
                    disabled={!clock.ready || r !== undefined || saving !== null || (enabled && (catalogLoading || historyLoading || !!historyError))}
                    onClick={() => { if (clock.canAnswer()) void chooseLocal(q, i, k, clock.readSeconds()); }}
                  >
                    <b>{LETRAS[k]}</b>
                    <span>{o}</span>
                  </button>
                );
              })}
            </div>
            {r !== undefined ? (
              <div className="en-exp" data-ok={r === q.c}>
                <div role="status" style={{display:"grid",gap:12}}>
                  <strong>{r === q.c ? "Resposta correta!" : "Vamos entender o erro"}</strong>
                  {r !== q.c && <div style={{borderInlineStart:"3px solid #dc7272",paddingInlineStart:12}}><strong>Sua resposta · {LETRAS[r]}</strong><p>{q.ops[r]}</p></div>}
                  <div style={{borderInlineStart:"3px solid #36a77d",paddingInlineStart:12}}><strong>Gabarito · {LETRAS[q.c]}</strong><p>{q.ops[q.c]}</p></div>
                  <div><strong>Explicação da questão</strong>{q.exp?.trim() ? <div className="en-theory-section" data-tone="example" dangerouslySetInnerHTML={{__html:q.exp}} /> : <p>Este exercício ainda não possui resolução individual comentada. Consulte a teoria abaixo para revisar o conceito.</p>}</div>
                  {r !== q.c && <><details className="en-official"><summary>Revisar o conteúdo · {topic}</summary><div className="en-teoria" lang="pt-BR" dangerouslySetInnerHTML={{__html:theory}} /></details><p>Compare sua alternativa com o gabarito, identifique a regra aplicável e tente resolver novamente sem consultar a resposta.</p>{!item && <button type="button" className="en-link" onClick={()=>{setRounds(prev=>({...prev,[i]:(prev[i]??0)+1}));setResp(prev=>{const next={...prev};delete next[i];return next;});}}>Refazer exercício</button>}</>}
                </div>
              </div>
            ) : null}
          </>}</TimedLocalExercise>
        );
      })}
      </>
      : <p>Não há exercícios complementares neste assunto.</p>}
      </>}
      </details>
    </section>
  );
}

export function EstudoPcAcNativo({ area, topic }: { area: string | undefined; topic: string | undefined }) {
  const navigate = useNavigate();
  const { user } = useAuthStatus();
  const materials = useStudyMaterialList(!!user && user.id !== "demo-user");
  const [filter, setFilter] = useState("");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [mobileNav, setMobileNav] = useState(false);
  const [trainingTopic, setTrainingTopic] = useState<string | null>(null);
  const [trainingNav, setTrainingNav] = useState(false);
  const readingRef = useRef<HTMLElement>(null);
  const [navOpen, setNavOpen] = useState(() => { try { return localStorage.getItem("en-nav-open") !== "0"; } catch { return true; } });
  const toggleNav = () => setNavOpen((v) => { const n = !v; try { localStorage.setItem("en-nav-open", n ? "1" : "0"); } catch { /* ignora */ } return n; });
  const contentRef = useRef<HTMLElement>(null);

  const activeRef = useRef<HTMLButtonElement>(null);
  const [falha, setFalha] = useState(false);
  const [dados, setDados] = useState<Conteudo | null>(null);
  const disc = area ?? null;
  const top = topic ?? null;

  useEffect(() => {
    let vivo = true;
    void import("@/data/estudoPcAcConteudo.json").then((m) => {
      if (vivo) {
        const base = alignArquivologia(m.default as unknown as Conteudo);
        setDados({ ...base, subjects: base.subjects.map((s) => (s.topics ? { ...s, topics: s.topics.map((t) => ({ ...t, nome: t.titulo ?? t.nome })) } : s)) });
      }
    }).catch(() => { if (vivo) setFalha(true); });
    return () => {
      vivo = false;
    };
  }, []);


  const atual = useMemo(() => dados?.subjects.find((s) => s.id === disc) ?? null, [dados, disc]);
  useEffect(() => {
    const root = contentRef.current;
    if (!root) return;
    let raf = 0;
    const run = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => enhanceInfo(root)); };
    const click = (e: MouseEvent) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>(".en-i");
      const host = btn?.parentElement;
      if (!btn || !host) return;
      const collapsed = host.dataset["collapsed"] !== "true";
      host.dataset["collapsed"] = String(collapsed);
      btn.setAttribute("aria-expanded", String(!collapsed));
    };
    run();
    const mo = new MutationObserver(run);
    mo.observe(root, { childList: true, subtree: true });
    root.addEventListener("click", click);
    return () => { cancelAnimationFrame(raf); mo.disconnect(); root.removeEventListener("click", click); };
  }, [Boolean(dados)]);
  const lista: Topico[] = useMemo(() => (atual ? (atual.topics ?? (disc === "estatistica" ? (dados?.topics ?? []) : [])) : []), [atual, dados, disc]);
  const aberto = lista.find((t) => t.id === top) ?? null;
  const lessonKey = aberto ? disc + ":" + aberto.id : null;
  const training = !!lessonKey && trainingTopic === lessonKey;
  // The shell has legacy fixed footer/padding rules. Measure only this route's
  // available viewport, subtracting the visible navigation rather than guessing its height.
  useEffect(() => {
    if (!lessonKey) return;
    const dashboard = contentRef.current?.closest<HTMLElement>("#dashboard-content");
    if (!dashboard) return;
    const nav = dashboard.parentElement?.querySelector<HTMLElement>(".app-bottom-nav");
    const props = ["height", "flex", "padding", "overflow"] as const;
    const previous = props.map(name => [name, dashboard.style.getPropertyValue(name), dashboard.style.getPropertyPriority(name)] as const);
    const size = () => {
      const view = window.visualViewport;
      const bottom = (view?.offsetTop ?? 0) + (view?.height ?? window.innerHeight);
      const navVisible = nav && nav.getClientRects().length > 0 && getComputedStyle(nav).display !== "none";
      const navHeight = navVisible ? nav.getBoundingClientRect().height : 0;
      const room = Math.max(180, Math.floor(bottom - dashboard.getBoundingClientRect().top - (navHeight || (window.innerWidth >= 1101 ? 32 : 0))));
      dashboard.style.setProperty("height", room + "px", "important");
      dashboard.style.setProperty("flex", "0 0 auto", "important");
      dashboard.style.setProperty("padding", "0", "important");
      dashboard.style.setProperty("overflow", "hidden", "important");
    };
    size();
    const observer = new ResizeObserver(size);
    const header = dashboard.parentElement?.querySelector<HTMLElement>(".app-topbar");
    if (header) observer.observe(header);
    if (nav) observer.observe(nav);
    window.addEventListener("resize", size);
    window.visualViewport?.addEventListener("resize", size);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", size);
      window.visualViewport?.removeEventListener("resize", size);
      for (const [name, value, priority] of previous) {
        if (value) dashboard.style.setProperty(name, value, priority);
        else dashboard.style.removeProperty(name);
      }
    };
  }, [lessonKey]);
  // A mudança de assunto/rota encerra a sessão anterior, inclusive pelo histórico do navegador.
  useEffect(() => { setTrainingTopic(null); setTrainingNav(false); }, [disc, top]);
  const startTraining = () => { setMobileNav(false); setTrainingNav(false); setTrainingTopic(lessonKey); };
  const leaveTraining = () => { setTrainingTopic(null); setTrainingNav(false); requestAnimationFrame(() => contentRef.current?.querySelector<HTMLButtonElement>(".en-command-train")?.focus()); };
  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0 });
    readingRef.current?.scrollTo({ top: 0 });
    activeRef.current?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [disc, top, dados]);
  const questoes = useMemo(() => (dados && aberto ? dados.questions.filter((q) => q.t === aberto.id) : []), [dados, aberto]);

  const officialTopics = official.find(d => d.id === EDITAL_IDS[disc ?? ""])?.topics ?? [];
  const subjects = disc === "penal" ? ["Direito Penal","Direito Processual Penal"] : [TREINO[disc ?? ""] ?? ""];
  const disciplineMaterials = (materials.data ?? []).filter(m => subjects.some(s => canonicalSubject(s) === m.discipline));
  const topicMaterials = aberto ? disciplineMaterials.filter(m => m.topic_label === canonicalTopic(aberto.nome) || m.title === aberto.nome) : [];
  const practiceSubject = disc ? (TREINO[disc] ?? null) : null;
  const practiceTopics = useMemo(() => lista.map((t) => ({ id: t.id, label: t.nome })), [lista]);
  const { stats: topicStats } = useTopicPracticeStats(
    user?.id,
    !!user && user.id !== "demo-user",
    practiceSubject,
    practiceTopics,
  );
  const abrir = (area?: string, topic?: string) => {
    setMobileNav(false);
    setTrainingTopic(null);
    void navigate({ to: "/dashboard/estudo-pc-acre", search: { area, topic, leitura: "continua" } });
  };
  if (falha) return <p role="alert" className="en-carga">Não foi possível carregar o conteúdo. Atualize a página para tentar novamente.</p>;
  if (!dados) return <p className="en-carga">Carregando o conteúdo…</p>;

  return (
    <div className={atual ? "en" : "en en-overview"} data-nav={(training ? trainingNav : navOpen) ? "open" : "closed"} data-lesson={aberto ? "" : undefined} data-training={training ? "" : undefined}>
      {atual && !aberto && <button type="button" className="en-mobile-toggle" aria-expanded={mobileNav} onClick={() => setMobileNav(v => !v)}> {mobileNav ? "Fechar índice" : "Disciplinas e assuntos"} · {atual.nome}</button>}
      {atual && <nav className="en-nav" data-mobile-open={mobileNav} aria-label="Disciplinas e assuntos">
        <div className="en-index-head"><button type="button" className="en-nav-close" onClick={() => { if (window.matchMedia("(max-width: 860px)").matches) setMobileNav(false); else if (training) setTrainingNav(false); else toggleNav(); }} title="Recolher o índice" aria-label="Recolher o índice"><PanelLeftClose aria-hidden="true" /></button><strong>Índice de estudos</strong><small>Disciplinas e conteúdos</small><input type="search" aria-label="Buscar disciplina ou assunto" placeholder="Buscar conteúdo…" value={filter} onChange={e => setFilter(e.target.value)} /></div>
        {Object.entries(BLOCOS).map(([b, nome]) => (
          <div key={b}>
            <h2>{nome} · {PESOS[b]!.points} pontos ({PESOS[b]!.percent}%)</h2>
            {dados.subjects
              .filter((s) => s.bloco === b)
              .map((s) => {
                const topics = s.topics ?? (s.id === "estatistica" ? dados.topics : []);
                const normalize = (v: string) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
                const query = normalize(filter.trim());
                const subjectMatch = normalize(s.nome).includes(query);
                const visible = subjectMatch ? topics : topics.filter(t => normalize(t.nome).includes(query));
                if (query && !subjectMatch && !visible.length) return null;
                const isOpen = !!query || (expanded[s.id] ?? s.id === disc);
                return <div className="en-index-group" key={s.id} style={{ "--sc": CORES[s.id] ?? "#dcb566" } as React.CSSProperties}>
                  <div className="en-index-row">
                    <button type="button" data-on={s.id === disc} onClick={() => { setExpanded(p => ({...p, [s.id]: true})); abrir(s.id); }}><span>{s.nome}</span><small>{topics.length}</small></button>
                    <button type="button" className="en-expand" aria-label={`${isOpen ? "Recolher" : "Expandir"} ${s.nome}`} aria-expanded={isOpen} onClick={() => setExpanded(p => ({...p, [s.id]: !isOpen}))}><ChevronRight aria-hidden="true" /></button>
                  </div>
                  {isOpen && <div className="en-index-topics">{visible.map(t => <button type="button" key={t.id} ref={s.id === disc && t.id === top ? activeRef : undefined} aria-current={s.id === disc && t.id === top ? "page" : undefined} onClick={() => abrir(s.id,t.id)}>{t.nome}</button>)}</div>}
                </div>;
              })}
          </div>
        ))}
      </nav>}
      <main className="en-main" ref={contentRef} tabIndex={aberto ? 0 : undefined} aria-label={aberto ? "Área de leitura da aula" : undefined}>
        {atual && !aberto && !navOpen && <button type="button" className="en-nav-toggle" onClick={toggleNav} aria-pressed={!navOpen} title={navOpen ? "Recolher o menu lateral" : "Mostrar o menu lateral"}>{navOpen ? <PanelLeftClose aria-hidden="true" /> : <PanelLeftOpen aria-hidden="true" />}<span>{navOpen ? "Recolher menu" : "Mostrar menu"}</span></button>}
        {!atual ? (
          <section className="en-atlas">
            <header className="en-strip">
              <div>
                <p className="en-kicker">PC-AC 2027 · Oficial Investigador</p>
                <h1>Central de preparação</h1>
              </div>
              <p>Escolha uma disciplina para estudar teoria, assuntos e questões.</p>
            </header>
            <ol className="en-steps" aria-label="Como estudar">
              <li data-n="1"><b>Escolha a disciplina</b><span>Cada cartão mostra assuntos e peso.</span></li>
              <li data-n="2"><b>Leia a teoria e o macete</b><span>Cada assunto traz exemplo resolvido.</span></li>
              <li data-n="3"><b>Treine com registro</b><span>Suas respostas entram no desempenho.</span></li>
            </ol>
            <nav className="en-quick" aria-label="Atalhos do concurso">
              <Link to="/dashboard/plano-estudo-pcac"><CalendarDays aria-hidden="true" size={15} />Plano de estudo</Link>
              <Link to="/dashboard/pc-acre-edital" search={{ cargo: "investigador" }}><FileText aria-hidden="true" size={15} />Edital completo</Link>
              <Link to="/dashboard/inteligencia-idecan"><Sparkles aria-hidden="true" size={15} />O que a banca cobra</Link>
              <Link to="/dashboard/essays"><BookOpen aria-hidden="true" size={15} />Discursiva · 40 pontos</Link>
            </nav>
            {Object.entries(BLOCOS).map(([b,nome]) => <section key={b} className="en-block" data-b={b}>
              <div className="en-block-head"><h2>{nome}</h2><strong>{PESOS[b]!.points} pontos · {PESOS[b]!.percent}%</strong></div>
              <div className="en-meter"><span style={{width: PESOS[b]!.percent + "%"}} /></div>
              <div className="en-grid-cards">{dados.subjects.filter(s => s.bloco === b).map(s => <button type="button" className="en-card" key={s.id} onClick={() => abrir(s.id)}><b>{s.nome}</b><small>{(s.topics ?? (s.id === "estatistica" ? dados.topics : [])).length} assuntos disponíveis</small><em>{QUESTOES[s.id] ? QUESTOES[s.id] + " pts" : "peso 2"}</em><ChevronRight aria-hidden="true" /></button>)}</div>
            </section>)}
            <p className="en-note"><Info aria-hidden="true" size={16} /> O bloco específico tem 60 questões no total; o edital não fixa a quantidade por disciplina. Prioridades dos assuntos são orientações de estudo, não probabilidades oficiais.</p>
          </section>
        ) : !aberto ? (
          <>
            <header className="en-head">
              <div><button type="button" className="en-voltar" onClick={() => void navigate({ to: "/dashboard/painel-investigador", search: { d: undefined } })}>← Painel do Investigador</button><h1>{atual.nome}</h1><p className="en-kicker">{PESOS[atual.bloco]?.points} pontos no bloco · {QUESTOES[atual.id] ? QUESTOES[atual.id] + " questões na disciplina" : "peso 2 por questão"}</p></div>
              {TREINO[atual.id] ? (
                <Link to="/dashboard/question-trainer" search={{ subject: TREINO[atual.id] }} className="en-link">
                  <ListChecks aria-hidden="true" /> Fazer questões da disciplina
                </Link>
              ) : null}
            </header>
            {!lista.length && <p>Nenhum assunto interativo disponível. Consulte o edital completo.</p>}
            <div className="en-geral" aria-label="Progresso na disciplina">
              {(() => {
                const all = lista.map((t) => topicStats[t.id]).filter((x): x is NonNullable<typeof x> => !!x);
                const tot = all.reduce((a, x) => a + x.total, 0);
                const ans = all.reduce((a, x) => a + x.answered, 0);
                const ok = all.reduce((a, x) => a + x.correct, 0);
                return (
                  <>
                    <div className="en-geral-bar" aria-hidden="true"><span style={{ width: `${tot ? (ans / tot) * 100 : 0}%` }} /></div>
                    <p><b>{ans.toLocaleString("pt-BR")}</b> de {tot.toLocaleString("pt-BR")} questões respondidas · <b>{ans ? Math.round((ok / ans) * 100) : 0}%</b> de acerto · {lista.length} {lista.length === 1 ? "bloco" : "blocos"}</p>
                  </>
                );
              })()}
            </div>
            <ol className="en-blocos">
              {lista.map((t, i) => {
                const st = topicStats[t.id];
                const estado = estadoDe(st);
                const itens = itensDoEdital(t, officialTopics);
                const pct = st?.total ? Math.round((st.answered / st.total) * 100) : 0;
                return (
                  <li key={t.id} className="en-bloco" data-e={estado}>
                    <header>
                      <span className="en-bloco-n">Bloco {i + 1}</span>
                      <h2>{t.nome}</h2>
                      {t.prio ? <em data-p={t.prio}>{t.prio === "alta" ? "Alta prioridade" : t.prio === "media" ? "Média" : "Baixa"}</em> : null}
                    </header>
                    {t.motivo ? <p className="en-bloco-motivo" title={t.motivo}>{t.motivo}</p> : null}
                    <details className="en-bloco-edital" open={i === 0}>
                      <summary>O que pode ser cobrado no edital · {itens.length} {itens.length === 1 ? "item" : "itens"}</summary>
                      <ul>{itens.map((x, k) => <li key={k}>{x}</li>)}</ul>
                    </details>
                    <div className="en-bloco-prog">
                      <div className="en-geral-bar" aria-hidden="true"><span style={{ width: `${pct}%` }} /></div>
                      <small>{ESTADO[estado]}{st?.answered ? ` · ${new Intl.NumberFormat("pt-BR").format(st.answered)}/${new Intl.NumberFormat("pt-BR").format(st.total)} respondidas · ${Math.round((st.correct / st.answered) * 100)}% de acerto` : st?.total ? ` · ${new Intl.NumberFormat("pt-BR").format(st.total)} questões` : ""}</small>
                    </div>
                    <div className="en-bloco-acoes">
                      <button type="button" className="en-btn-p" onClick={() => abrir(atual.id, t.id)}>{estado === "novo" ? "Estudar" : "Continuar"}</button>
                    </div>
                  </li>
                );
              })}
            </ol>
            <details className="en-official"><summary>Conteúdo programático integral · {officialTopics.length} itens</summary><ol>{officialTopics.map((t,i) => <li key={i}>{t}</li>)}</ol></details>
            {atual.id === "leginst" && <PcAcLegalReader key="institucional" group="institucional" />}
            {atual.id === "const" && <PcAcLegalReader key="constitucional" group="constitucional" />}
            {atual.id === "dadm" && <PcAcLegalReader key="administrativo" group="administrativo" />}
            {atual.id === "penal" && <PcAcLegalReader key="penal" group="penal" />}
            <section className="en-resources"><h3>Materiais da disciplina</h3>{materials.isLoading ? <p>Carregando biblioteca…</p> : materials.isError ? <button type="button" onClick={() => void materials.refetch()}>Tentar carregar novamente</button> : disciplineMaterials.length ? disciplineMaterials.map(m => <Link key={m.id} to="/dashboard/library/$slug" params={{slug:m.slug}}>{m.title}</Link>) : <p>Nenhum material correspondente encontrado na biblioteca.</p>}</section>
          </>
        ) : (
          <article className="en-art" key={lessonKey} data-mode={training ? "training" : "reading"}>
            <LessonCommandBar
              key={aberto.id}
              subject={atual.nome}
              topic={aberto.nome}
              sections={training ? [] : lessonSections(aberto.teoria ?? "")}
              record={statLine(topicStats[aberto.id])}
              shortRecord={topicStats[aberto.id]?.total ? `${topicStats[aberto.id]!.answered}/${topicStats[aberto.id]!.total}` : null}
              reason={aberto.motivo}
              macete={aberto.macete}
              navOpen={training ? trainingNav : navOpen}
              mobileNav={mobileNav}
              onToggleNav={training ? () => setTrainingNav(v => !v) : toggleNav}
              onToggleMobileNav={() => setMobileNav(v => !v)}
              onBack={() => abrir(atual.id)}
              onJump={index => contentRef.current?.querySelector(`[data-lesson-section="${index}"]`)?.scrollIntoView({ block: "start", behavior: "instant" })}
              training={training}
              position={lista.indexOf(aberto) + 1}
              total={lista.length}
              onPrevious={lista.indexOf(aberto) > 0 ? () => abrir(atual.id, lista[lista.indexOf(aberto)-1]?.id) : undefined}
              onNext={lista.indexOf(aberto) < lista.length - 1 ? () => abrir(atual.id, lista[lista.indexOf(aberto)+1]?.id) : undefined}
              onTrain={training ? leaveTraining : startTraining}
            />
            {training ? (
              <section className="en-train-panel" aria-label="Treino do assunto">
                <TopicPanel key={lessonKey} subject={TREINO[atual.id] ?? atual.nome} topicLabel={aberto.nome}
                  desk={{ title: aberto.nome, paused: mobileNav, onExit: leaveTraining, compact: true }}
                  renderTheory={() => <LessonTheory html={aberto.teoria ?? ""} />} />
              </section>
            ) : (
            <section className="en-reading-body" ref={readingRef} tabIndex={0} aria-label="Conteúdo da aula">
            <LessonTheory key={aberto.id} html={aberto.teoria ?? ""} showOutline={false} />
            {aberto.exemplo ? (
              <InfoBox className="en-exemplo" kind="exemplo" desc="Exemplo prático do conceito">
                <h3>
                  <BookOpen aria-hidden="true" /> Exemplo resolvido
                </h3>
                <p dangerouslySetInnerHTML={{ __html: aberto.exemplo }} />
              </InfoBox>
            ) : null}
            {aberto.receita ? (
              <InfoBox className="en-receita" kind="dica" desc="Passo a passo para resolver questões do assunto">
                <h3>Receita para resolver</h3>
                <p>{aberto.receita}</p>
              </InfoBox>
            ) : null}
            <details className="en-support"><summary>Acervo relacionado{topicMaterials.length ? " · " + topicMaterials.length : ""}</summary>
              <section className="en-resources">{topicMaterials.map(m => <Link key={m.id} to="/dashboard/library/$slug" params={{slug:m.slug}}>{m.title}</Link>)}{!topicMaterials.length && <p>Nenhum material com correspondência exata de assunto identificado.</p>}{subjects.filter(Boolean).map(s => <Link key={s} to="/dashboard/question-trainer" search={{subject:s, board:"IDECAN", topic:canonicalTopic(aberto.nome) ?? aberto.nome}}>Buscar questões IDECAN · {s}</Link>)}</section>
            </details>
            <Questoes key={aberto.id} lista={questoes} subject={TREINO[atual.id] ?? atual.nome} topic={aberto.nome} theory={aberto.teoria ?? ""} />
            <MaterialSignature />
            </section>
            )}
          </article>
        )}
      </main>
    </div>
  );
}
