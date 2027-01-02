import { distinctReviewedPcac, reviewedPcacQuestion, reviewedProgressIdentity, isSupplementaryLesson } from "@/lib/pcacReviewedLessons";
import { reviewedStudyTopic } from "@/lib/investigatorStudyAliases";
import { historicalIncidence, recentPoliceEvidence } from "@/lib/investigatorPriority";
import { errorsSearch, examNote } from "@/lib/lessonSupport";
import { ARQ_PRIORIDADE, ARQ_ROTULO, isArqTopic } from "@/data/arquivologiaCobranca";
import { SmartBackLink } from "@/components/dashboard/SmartBackLink";
import { TRAINER_ANSWER_SAVED } from "@/lib/trainerAnswerQueue";
import { PanelTools } from "@/components/dashboard/PanelTools";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Archive, ListChecks, BookOpen, Brain, BriefcaseBusiness, Calculator, ChartColumn,
  Database, FileText, Landmark, MapPin, Monitor, Scale,
  ShieldCheck, ScrollText, ChevronRight, Target } from "lucide-react";
import { hydrateQuestionTexts, useQuestionCatalog } from "@/hooks/useQuestionCatalog";
import { pcAcVerticalCargos } from "@/data/pcAcreVerticalizado";
import conteudo from "@/data/estudoPcAcConteudo.json";
import { alignArquivologia } from "@/data/arquivologiaInvestigador";
import { drawingPart } from "@/data/lessonDrawings";
import { INVESTIGATOR_LOCAL_IDS as LOCAL_ID } from "@/lib/investigatorStudyRoutes";
import { MaterialSignature } from "@/components/brand/MaterialSignature";
import "@/styles/investigator-reading-workspace.css";
import { TopicPanel, TopicPanelLoading, type TopicDesk } from "@/components/dashboard/TopicPanel";
import { TopicTheory } from "@/components/dashboard/TopicTheory";
import { readingPartIds } from "@/lib/lessonReadingProgress";
import { useStudiedIds } from "@/hooks/useStudiedIds";
import { lessonHtml, locatePart, splitTheory } from "@/lib/theoryParts";
import { lessonPanelFit } from "@/lib/lessonPanelFit";
import { supabase } from "@/integrations/supabase/client";
import { indexCatalog, type InvestigatorItem, type MappedQuestion, originKeys, origins, originOf, type Origin } from "@/lib/investigatorCatalog";
import { questionIdentity } from "@/lib/questionIdentity";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { arqReadTopic } from "@/data/arqSubtemas";
import { arqQuestionTopic } from "@/lib/arqQuestionTopic";
import { materialPracticePool, materialTopic } from "@/lib/materialPractice";
import { classifyTopic } from "@/lib/questionTopics";
import { parseQuestion, type Question } from "@/lib/questionFormat";
import { contLida, contQuestionTopic } from "@/data/contSubtemas";
import { pointOfQuestion, pointsOf, topicOfQuestion } from "@/lib/studyPoints";
import { ALL_TOPICS } from "@/lib/disciplineViews";
import "@/styles/investigador-panel.css";
import "@/styles/painel-home.css";
import { DisciplineContents, InvestigatorDesk, TheoryShelf, type DeskBlock, type DeskDiscipline, type TopicOutline } from "@/components/dashboard/InvestigatorDesk";
import { fetchAllRows } from "@/lib/catalog";
import { readPanelTotals, samePanelTotals, type PanelTotals } from "@/lib/panelTotals";


const DISC_ICON: Record<string, typeof BookOpen> = {
  port: BookOpen, rl: Brain, info: Monitor, acre: MapPin,
  const: Landmark, dadm: FileText, penal: Scale, leginst: ScrollText,
  contabilidade: Calculator, estatistica: ChartColumn, arquivologia: Archive,
  ti: ShieldCheck, analise: Database, adm: BriefcaseBusiness,
};
const BLOCO: [RegExp, "basicos" | "juridicos" | "especificos"][] = [[/b[aá]sic/i, "basicos"], [/jur[ií]d/i, "juridicos"], [/espec/i, "especificos"]];
const PESOS = {
  basicos: { points: 24, pct: 15, label: "Conhecimentos básicos" },
  juridicos: { points: 16, pct: 10, label: "Conhecimentos jurídicos" },
  especificos: { points: 120, pct: 75, label: "Conhecimentos específicos (peso 2)" },
} as const;
const QUESTOES: Record<string, number> = { port: 6, rl: 6, info: 8, acre: 4, const: 3, dadm: 3, penal: 6, leginst: 4 };
const TIER = { maxima: "Prioridade máxima", alta: "Alta incidência", media: "Média incidência", baixa: "Baixa incidência", sem: "Sem classificação" } as const;
const TIER_ORDER = ["maxima", "alta", "media", "baixa", "sem"] as const;
const PRIO_TIER: Record<string, Tier> = { maxima: "maxima", alta: "alta", media: "media", "média": "media", baixa: "baixa" };
type Tier = keyof typeof TIER;
type Local = { id: string; nome: string; titulo?: string; teoria?: string; exemplo?: string; receita?: string; item?: string; prio?: string; edital?: string; motivo?: string; macete?: string };
const TREINO: Record<string, string> = {
  port: "Língua Portuguesa", rl: "Raciocínio Lógico", info: "Noções de Informática", acre: "Realidade do Acre",
  const: "Direito Constitucional", dadm: "Direito Administrativo", penal: "Direito Penal e Processual Penal", leginst: "Legislação Institucional",
  contabilidade: "Contabilidade Geral e Análise Financeira", estatistica: "Estatística", arquivologia: "Arquivologia",
  ti: "Tecnologia da Informação e Segurança da Informação", analise: "Análise de Dados e Informações", adm: "Noções de Administração",
};
const SHORT = { basicos: "Básicos", juridicos: "Jurídicos", especificos: "Específicos" } as const;
/** Página de teoria de cada disciplina do edital. */
const MATERIAL: Record<string, string> = Object.fromEntries(Object.entries({
  port: "portugues", rl: "raciocinio", info: "informatica", acre: "realidade-acre", const: "const", dadm: "dadm", penal: "penal",
  leginst: "leginst", contabilidade: "contabilidade", estatistica: "estatistica", arquivologia: "arquivologia", ti: "ti-seguranca",
  analise: "analise-dados", adm: "administracao",
}).map(([lid, slug]) => [lid, `/dashboard/${slug}-pcac`]));
const num = (n: number) => n.toLocaleString("pt-BR");
const originalSubjects = conteudo as unknown as { subjects: { id: string; topics?: Local[] }[]; topics: Local[] };
const subjects = alignArquivologia(originalSubjects);
const localTopics = (id: string): Local[] => (id === "estatistica" ? subjects.topics : subjects.subjects.find((s) => s.id === id)?.topics ?? []);
/** Títulos das partes de cada aula, calculados uma vez: a contagem do que foi lido usa todas as aulas. */
const labelCache = new WeakMap<Local, string[]>();
const partLabels = (lesson: Local) => {
  let labels = labelCache.get(lesson);
  if (!labels) labelCache.set(lesson, labels = lesson.teoria ? splitTheory(lessonHtml(lesson)).map((p) => p.label) : []);
  return labels;
};

const fold = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
const words = (t: string) => new Set(fold(t).split(/[^a-z0-9]+/).filter((w) => w.length >= 5));
function totals(pool: Question[]) {
  let idecan = 0, outras = 0, autorais = 0;
  for (const q of pool) {
    const bucket = originOf(q);
    if (bucket === "authored") autorais++;
    else if (bucket === "pc" || bucket === "idecan") idecan++;
    else outras++;
  }
  return { idecan, outras, autorais };
}

/** Ponto do assunto que a questão cobra: o da aula, onde o assunto já tem pontos; senão, o tema que a questão declara. */
const OTHER = { id: "geral", name: "Outras questões do assunto" };
function subtopicFor(topicId: string, q: Question): { id: string; name: string } {
  const label = q.testedTopic || q.subtopic || "";
  if (!pointsOf(topicId)) return label ? { id: label, name: label } : OTHER;
  const point = pointOfQuestion(topicId, q.id, labelsOf(q));
  return point ? { id: point.id, name: point.nome } : OTHER;
}
/** Questões do assunto por ponto: na ordem da aula ou, sem pontos definidos, do maior para o menor. */
function subtopicsOf(topicId: string, items: Question[], answer: (q: Question) => boolean | undefined) {
  const map = new Map<string, { id: string; name: string; total: number; done: number; right: number }>();
  for (const q of items) {
    const point = subtopicFor(topicId, q);
    const s = map.get(point.id) ?? { ...point, total: 0, done: 0, right: 0 };
    s.total++;
    const a = answer(q);
    if (a !== undefined) { s.done++; if (a) s.right++; }
    map.set(point.id, s);
  }
  const points = pointsOf(topicId);
  if (points) return [...points.flatMap((p) => map.get(p.id) ?? []), ...(map.has(OTHER.id) ? [map.get(OTHER.id)!] : [])];
  return [...map.values()].sort((a, b) => b.total - a.total || a.name.localeCompare(b.name, "pt-BR"));
}

function StudyPool({ items, origin, subject, row, userId, desk, label }: {
  /** Nome da rodada guardada: cada ponto tem a sua. */ label: string; items: Question[]; origin: Origin; subject: string; row: Sub; userId: string; desk: TopicDesk;
}) {
  const result = useQuery({
    queryKey: ["investigator-practice", userId, origin, subject, row.id, items.map(questionIdentity)],
    enabled: items.length > 0,
    staleTime: 3 * 60_000,
    retry: 1,
    queryFn: async () => {
      const full = await hydrateQuestionTexts(items);
      if (full.some(q => !q.text.trim() || !parseQuestion(q.text).stem.trim())) throw new Error("Carregamento incompleto");
      // Nos cadernos da Bahia, a seta de implicação foi extraída na área privada da fonte.
      const readable = full.map(q => q.table === "board_exam_questions" && q.contest.startsWith("PC BA ") && q.year === "2022" &&
          (q.itemNumber === 11 || q.itemNumber === 14) && q.text.includes("\uf0e0")
        ? { ...q, text: q.text.replaceAll("\uf0e0", "→") } : q);
      return materialPracticePool(readable, {});
    },
  });
  if (items.length && result.isError) return <p role="alert">Não foi possível carregar as questões. <button type="button" onClick={() => void result.refetch()}>Tentar novamente</button></p>;
  if (items.length && !result.data) return <TopicPanelLoading title={desk.title} text="Preparando as questões…" />;
  const pool = result.data ?? [];
  return <>
    {pool.length ? <TopicPanel subject={subject} topicLabel={label} selection={{ pool, origin }} desk={desk} topicId={row.id} />
      : <p>Este conteúdo ainda não tem questões nesta origem.</p>}
  </>;
}

/** Passo 3: duas telas. A teoria, em partes, e o painel de treino, que guarda a questão aberta durante a consulta. */
function TopicStudy({ entry, row, tierLabel, stats, disc, subject, origin, userId, syncing, training, part, subtopic }: {
  entry: DeskDiscipline; row: Sub; tierLabel: string; stats: { done: number | null; right: number | null }; disc: { id: string; key: string; lid: string };
  subject: string; origin: Origin; userId: string; syncing: boolean; training: boolean; part: number; subtopic?: string | undefined;
}) {
  const navigate = useNavigate();
  // Link antigo, com o tema escrito por extenso, abre o assunto inteiro.
  const chosen = useMemo(() => (subtopic ? row.items.filter((q) => subtopicFor(row.id, q).id === subtopic) : []), [row.id, row.items, subtopic]);
  const pool = chosen.length ? chosen : row.items;
  const point = chosen[0] ? subtopicFor(row.id, chosen[0]).name : undefined;
  const whole = row.id === ALL_TOPICS;
  const parts = useMemo(() => (row.lesson?.teoria ? splitTheory(lessonHtml(row.lesson)) : []), [row.lesson]);
  const [asked, setAsked] = useState<number | null>(null);
  const workspace = useRef<HTMLElement>(null);
  useEffect(() => {
    const panel = workspace.current?.closest<HTMLElement>(".pnl");
    if (!panel) return;
    const dashboard = document.getElementById("dashboard-content");
    const nav = document.querySelector<HTMLElement>(".app-bottom-nav");
    const topbar = document.querySelector<HTMLElement>(".app-topbar");
    const resize = () => {
      // Com a barra principal à vista, tela cheia, tema e sair já estão nela.
      panel.dataset["topbar"] = String(!!topbar?.getClientRects().length && topbar.getBoundingClientRect().height > 0);
      if (window.innerWidth > 1000) {
        panel.style.removeProperty("--ir-available");
        const fit = lessonPanelFit(panel, topbar);
        panel.style.setProperty("--ir-top", `${fit.top}px`);
        panel.style.setProperty("--ir-bottom", `${fit.bottom}px`);
        return;
      }
      panel.style.removeProperty("--ir-top");
      panel.style.removeProperty("--ir-bottom");
      const viewport = window.visualViewport;
      const bottom = (viewport?.offsetTop ?? 0) + (viewport?.height ?? window.innerHeight);
      const navVisible = nav && nav.getClientRects().length && getComputedStyle(nav).display !== "none";
      // A faixa "volta em…" (agendamento fixado) também ocupa a base: a leitura precisa parar acima dela.
      const docked = document.querySelector<HTMLElement>('.floating-schedule[data-docked="true"]');
      const dockedTop = docked?.getClientRects().length ? docked.getBoundingClientRect().top : Infinity;
      const limit = Math.min(bottom, navVisible ? nav.getBoundingClientRect().top : Infinity, dockedTop);
      const next = `${Math.max(180, Math.floor(limit - panel.getBoundingClientRect().top))}px`;
      // Só grava quando a altura muda de fato: regravar a cada evento mexia no tamanho do painel à toa.
      if (panel.style.getPropertyValue("--ir-available") !== next) panel.style.setProperty("--ir-available", next);
    };
    dashboard?.scrollTo({ top: 0 });
    resize();
    // A barra principal termina de se ajustar um instante depois da troca de tela.
    const late = [400, 1200, 2400].map(ms => window.setTimeout(resize, ms));
    const observer = new ResizeObserver(resize);
    if (nav) observer.observe(nav);
    window.addEventListener("resize", resize);
    window.visualViewport?.addEventListener("resize", resize);
    return () => {
      late.forEach(id => window.clearTimeout(id));
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.visualViewport?.removeEventListener("resize", resize);
      panel.style.removeProperty("--ir-available");
      panel.style.removeProperty("--ir-top");
      panel.style.removeProperty("--ir-bottom");
      delete panel.dataset["topbar"];
    };
  }, [row.id]);
  const search = { d: disc.id, a: row.id };
  /** Área de questões da disciplina, já neste assunto. */
  const hub = { d: disc.id, v: "questoes", ...(row.id === ALL_TOPICS ? {} : { a: row.id }) };
  const leave = () => {
    setAsked(null);
    void navigate({ to: "/dashboard/painel-investigador", search: { ...search, s: part } as never });
  };
  const consult = (q: Question, number: number) => {
    setAsked(number);
    const s = locatePart(parts, [q.testedTopic, q.subtopic, q.text, q.explanation].filter(Boolean).join(" "));
    void navigate({ to: "/dashboard/painel-investigador", search: { ...search, s } as never });
  };
  const previous = (disc.lid === "estatistica" ? originalSubjects.topics : originalSubjects.subjects.find(d => d.id === disc.lid)?.topics ?? []).find(t => t.id === row.id);
  const legacyLabels = useMemo(() => previous?.teoria ? splitTheory(previous.teoria).map(p => p.label) : [], [previous?.teoria]);
  const priority = `${tierLabel} · ${num(row.items.length)} questões${row.provas ? ` de ${row.provas} ${row.provas === 1 ? "prova" : "provas"}` : ""}${row.autorais ? " e autorais" : ""}`;
  return (
    <section ref={workspace} className="ir-workspace" aria-label="Área de estudo" data-mode={training ? "training" : "reading"}>
      {training ? (<>
        <header className="ir-command ir-command--training">
          <div className="ir-identity">
            <Link className="ir-control ir-icon" to="/dashboard/painel-investigador" search={hub as never} aria-label="Voltar às questões da disciplina" title="Voltar às questões da disciplina"><ArrowLeft aria-hidden="true" /></Link>
            <div><small>{subject}</small><h1>{row.text}</h1></div>
          </div>
          <span className="ir-training-count">{point ? <>{num(pool.length)} {pool.length === 1 ? "questão" : "questões"} de <b>{point}</b></> : <>{num(row.items.length)} questões</>} · {origins[origin]}</span>
          {parts.length > 0 && <button type="button" className="ir-control" onClick={leave}><BookOpen aria-hidden="true" /> Voltar à aula</button>}
          <PanelTools />
        </header>
        <section className="ir-train" aria-label="Questões do assunto">
          {syncing && !row.items.length ? <TopicPanelLoading title={row.text} text="Preparando as questões…" />
            : <StudyPool key={origin + ":" + row.id + ":" + (subtopic ?? "")} items={pool} origin={origin} subject={subject} row={row} userId={userId} label={point ? `${row.text} › ${point}` : row.text}
                desk={{ title: `${subject} · ${point ?? row.text}`, paused: false, back: { to: "/dashboard/painel-investigador", search: { ...search, v: "treino", ...(point && subtopic ? { sub: subtopic } : {}) }, origin }, elsewhere: entry.topics.filter((t) => !whole && t.id !== row.id && t.done !== null && t.questions > t.done).map((t) => ({ id: t.id, text: t.text, open: t.questions - t.done! })),
                  onTopic: (id) => void navigate({ to: "/dashboard/painel-investigador", search: (id ? { d: disc.id, a: id, v: "treino" } : {}) as never }),
                  compact: true, onExit: () => void navigate({ to: "/dashboard/painel-investigador", search: hub as never }), ...(parts.length ? { onTheory: consult } : {}) }} />}
        </section>
        <MaterialSignature />
      </>) : parts.length ? <TopicTheory userId={userId} legacyLabels={legacyLabels} localDiscipline={disc.lid} subject={subject} title={row.text} priority={priority} parts={parts} part={part} search={search} backTo={asked} syncing={syncing}
        macete={row.lesson?.macete} motivo={row.lesson?.motivo} questions={row.items.length} done={stats.done} right={stats.right} /> : <>
        <header className="ir-command ir-command--training">
          <div className="ir-identity"><Link className="ir-control ir-icon" to="/dashboard/painel-investigador" search={{ d: disc.id } as never} aria-label="Voltar aos assuntos"><ArrowLeft aria-hidden="true" /></Link><div><small>{subject}</small><h1>{row.text}</h1></div></div><PanelTools />
        </header>
        <section className="lx iv iv-train" aria-label="Treino deste conteúdo">
          <div className="lx-detail">
            <header className="lx-detail__head"><h2>Treino deste conteúdo</h2>
              <p>{row.items.length ? "Estas questões ainda não têm aula própria. Use-as para revisar depois de estudar a teoria da disciplina." : "Nenhuma questão disponível nesta origem. Troque a origem na página da disciplina ou estude uma das aulas abaixo."}</p></header>
            <dl className="iv-facts">
              <div><dt>questões</dt><dd>{num(row.items.length)}</dd></div>
              <div><dt>respondidas</dt><dd>{stats.done === null ? "…" : num(stats.done)}</dd></div>
              <div><dt>de acerto</dt><dd>{stats.done ? `${Math.round((100 * (stats.right ?? 0)) / stats.done)}%` : "–"}</dd></div>
              <div><dt>provas de origem</dt><dd>{num(row.provas)}</dd></div>
            </dl>
            {row.recent > 0 && <p>Na amostra desde {new Date().getFullYear() - 5}, este assunto aparece em {num(row.recent)} cadernos policiais identificados, sendo {num(row.recentIdecan)} da IDECAN. A contagem depende das provas disponíveis.</p>}
            <div className="lx-acts">
              {!!row.items.length && <Link className="lx-go" to="/dashboard/painel-investigador" search={{ ...search, v: "treino" } as never}><ListChecks aria-hidden="true" /> Iniciar treino</Link>}
              <Link to="/dashboard/painel-investigador" search={{ d: disc.id } as never}><ArrowLeft aria-hidden="true" /> Todos os conteúdos</Link>
            </div>
            <TheoryShelf disc={entry} except={row.id} />
            <aside className="lx-scene" aria-label="Próximo passo"><div><p>Errou uma questão? Ela fica guardada para revisão.</p><Link to="/dashboard/errors" search={errorsSearch(disc.lid, row.id)}><ListChecks aria-hidden="true" /> Caderno de erros</Link></div></aside>
          </div>
        </section>
      </>}
    </section>
  );
}

/** Casa o rótulo de assunto da questão com UM assunto do edital: igualdade, inclusão ou palavras em comum. */
function bestLesson(lessons: Local[], label: string): number {
  const l = fold(label);
  if (!l) return -1;
  const lw = words(label);
  let best = -1, bestScore = 0;
  lessons.forEach((lesson, i) => {
    const n = fold(lesson.nome);
    let score = 0;
    if (n === l) score = 100;
    else if (n.includes(l) || l.includes(n)) score = 50;
    else for (const w of words(lesson.nome)) if (lw.has(w)) score += 5;
    if (score > bestScore) { bestScore = score; best = i; }
  });
  return best;
}
const labelsOf = (q: Question): string[] => {
  const explicit = [q.testedTopic, q.subtopic].filter((v): v is string => !!v && v !== "Sem microtema");
  if (explicit.length) return explicit;
  if (!q.text) return [];
  const c = classifyTopic(q.subject, q.text);
  return c ? [c] : [];
};

type Sub = { items: Question[]; id: string; text: string; lesson: Local | null; idecan: number; outras: number; autorais: number; provas: number; score: number; recent: number; recentIdecan: number; tier: Tier };
const tierName = (r: Sub) => isSupplementaryLesson(r.id) ? "Complementar" : r.score > 0 ? TIER[r.tier] : isArqTopic(r.id) ? ARQ_ROTULO[ARQ_PRIORIDADE[r.id]] + " · orientação editorial" : TIER[r.tier] + (r.tier === "sem" ? "" : " · orientação editorial");
type DiscData = { subs: Sub[]; idecan: number; outras: number; autorais: number };

function buildDiscipline(pool: MappedQuestion[], lid: string): DiscData {
  pool = distinctReviewedPcac(pool);
  const subject = TREINO[lid] ?? lid;
  // Disciplina já dividida em pontos: a leitura e o nome do tema dizem o assunto.
  const place = new Map(pool.map(q => {
    const labels = labelsOf(q);
    const read = lid === "arquivologia" && !q.panelTopic?.startsWith("+") ? arqReadTopic(q.id) : undefined;
    return [q, reviewedPcacQuestion(q)?.topic ?? read ?? topicOfQuestion(lid, q.id, labels, q.panelTopic) ?? q.panelTopic ?? reviewedStudyTopic(lid, labels)] as const;
  }));
  const extras = Array.from(new Set([...place.values()]
    .filter((key): key is string => !!key?.startsWith("+")))).sort();
  const lessons: Local[] = [...localTopics(lid), ...extras.map(key => ({
    id: key, nome: "Complementar · " + key.slice(1),
  }))];

  const buckets = lessons.map(() => [] as Question[]);
  const unmatched: Question[] = [];
  for (const q of pool) {
    let idx = place.get(q) && !(lid === "contabilidade" && contLida(q.id) && !reviewedPcacQuestion(q)) ? lessons.findIndex(l => l.id === place.get(q)) : -1;
    if (idx < 0 && (!q.panelTopic?.startsWith("+") || (lid === "contabilidade" && contLida(q.id)))) for (const label of labelsOf(q)) {
      const known = lid === "arquivologia" ? arqQuestionTopic(label) : lid === "contabilidade" ? contQuestionTopic(q.id, label) : null;
      idx = known ? lessons.findIndex((l) => l.id === known) : bestLesson(localTopics(lid), materialTopic(subject, label));
      if (idx >= 0) break;
    }
    if (idx >= 0) buckets[idx]!.push(q); else unmatched.push(q);
  }
  const groups = lessons.map((lesson, i) => ({ lesson, qs: buckets[i]! }));
  if (unmatched.length) groups.push({ lesson: { id: lid + "_pending", nome: "Revisão geral da disciplina" }, qs: unmatched });
  const subs: Sub[] = groups.map(({ lesson, qs }) => {
    const { idecan, outras, autorais } = totals(qs);
    const { papers: provas, score } = historicalIncidence(qs);
    const recent = recentPoliceEvidence(qs);
    return { items: qs, id: lesson.id, text: lesson.titulo ?? lesson.nome, lesson, idecan, outras, autorais, provas, score: isSupplementaryLesson(lesson.id) ? 0 : score, recent: recent.police, recentIdecan: recent.idecan, tier: "sem" as Tier };
  });
  const ranked = subs.filter((r) => r.score > 0 && !r.id.endsWith("_pending") && !isSupplementaryLesson(r.id)).sort((a, b) => b.score - a.score);
  for (const r of subs) {
    const i = ranked.indexOf(r);
    r.tier = isSupplementaryLesson(r.id) ? "sem" : i >= 0 ? (i / ranked.length < 0.15 ? "maxima" : i / ranked.length < 0.4 ? "alta" : i / ranked.length < 0.7 ? "media" : "baixa") : PRIO_TIER[r.lesson?.prio ?? ""] ?? "sem";
  }
  // A evidência histórica orienta todas as disciplinas; sem amostra, usa-se a prioridade editorial.
  subs.sort((a, b) => Number(isSupplementaryLesson(a.id)) - Number(isSupplementaryLesson(b.id)) || b.score - a.score || (a.lesson?.nome ?? "").localeCompare(b.lesson?.nome ?? "", "pt-BR"));
  return { subs, ...totals(pool) };
}

export function InvestigadorPanel({ userId, disciplineId, topicId, training = false, hub = false, part = 0, pieceId, subtopic }: { /** Área de questões da disciplina. */ hub?: boolean; userId: string; disciplineId: string | undefined; topicId?: string | undefined; training?: boolean; part?: number; pieceId?: string | undefined; subtopic?: string | undefined }) {
  const trainer = useQuestionCatalog(userId, true);
  const cargo = pcAcVerticalCargos.find((c) => c.id === "investigador");
  const [origin, setOrigin] = useState<Origin>(() => {
    try { return originKeys.find(k => k === sessionStorage.getItem("pcac-origin")) ?? "all"; }
    catch { return "all"; }
  });
  const mapping = useQuery({
    queryKey: ["investigator-map-v2", userId],
    staleTime: 5 * 60_000,
    retry: 1,
    queryFn: async ({ signal }) => {
      const data = await fetchAllRows<InvestigatorItem>((from, to) => supabase.from("pcac_investigator_items" as never)
        .select("question_id,representative_id,topic_key", from === 0 ? { count: "exact" } : {}).order("question_id").range(from, to)
        .abortSignal(AbortSignal.any([signal, AbortSignal.timeout(20000)])) as never, 1000);
      if (!data.length) throw new Error("Mapeamento indisponível");
      return data;
    },
  });
  const indexed = useMemo(() => indexCatalog(mapping.data ? trainer.catalog : [], TREINO, mapping.data ?? []),
    [trainer.catalog, mapping.data]);
  // Primeira resposta do aluno em cada questão: base do progresso e do acerto por disciplina.
  const mine = useQuery({
    queryKey: ["investigator-progress-v2", userId],
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: "always",
    refetchOnReconnect: "always",
    queryFn: async ({ signal }) => {
      const rows = await fetchAllRows<{ question_id: string; question_table: string; is_correct: boolean }>((from, to) => supabase.from("question_first_answers" as never)
        .select("question_id,question_table,is_correct", from === 0 ? { count: "exact" } : {}).eq("user_id", userId).order("answered_at").order("question_id").order("question_table").range(from, to)
        .abortSignal(AbortSignal.any([signal, AbortSignal.timeout(20000)])) as never, 1000);
      return new Map(rows.map((r) => [`${r.question_table}:${r.question_id}`, r.is_correct]));
    },
  });
  // Totais guardados na última visita: aparecem com a tela, antes de a lista de questões chegar.
  const saved = useQuery({
    queryKey: ["panel-totals", userId],
    staleTime: Infinity,
    retry: false,
    queryFn: async ({ signal }) => {
      const { data, error } = await supabase.rpc("get_panel_totals" as never).abortSignal(AbortSignal.any([signal, AbortSignal.timeout(20000)]));
      if (error) throw error;
      return readPanelTotals(data);
    },
  });
  const refetchProgress = mine.refetch;
  useEffect(() => {
    const onSaved = (event: Event) => {
      if ((event as CustomEvent<{ userId: string }>).detail?.userId === userId) void refetchProgress();
    };
    window.addEventListener(TRAINER_ANSWER_SAVED, onSaved);
    return () => window.removeEventListener(TRAINER_ANSWER_SAVED, onSaved);
  }, [userId, refetchProgress]);
  // Resolve equivalent physical questions to the same progress identity.
  const representativeByQuestion = useMemo(() => new Map(
    (mapping.data ?? []).filter(m => !m.topic_key.startsWith("!")).map(m => [
      "board_exam_questions:" + m.question_id,
      "board_exam_questions:" + m.representative_id,
    ]),
  ), [mapping.data]);
  const answerOf = (q: Question) => representativeProgress?.get(representativeByQuestion.get(questionIdentity(q)) ?? reviewedProgressIdentity(questionIdentity(q)));
  const representativeProgress = useMemo(() => {
    if (!mine.data) return undefined;
    const result = new Map<string, boolean>();
    // The query is ordered by answered_at: preserve the earliest answer per group.
    for (const [identity, correct] of mine.data) {
      const key = representativeByQuestion.get(identity) ?? reviewedProgressIdentity(identity);
      if (!result.has(key)) result.set(key, correct);
    }
    return result;
  }, [mine.data, representativeByQuestion]);
  // Modo painel: ocupa a janela inteira, sem barra de menus; a página não rola no desktop.
  useEffect(() => {
    document.documentElement.classList.add("pnl-lock");
    return () => document.documentElement.classList.remove("pnl-lock");
  }, []);

  // Um passo só por disciplina: cada questão vai para UM assunto do edital (sem misturar conteúdos).
  const data = useMemo(() => {
    const m = new Map<string, DiscData>();
    for (const b of cargo?.blocks ?? []) for (const d of b.disciplines) {
      const lid = LOCAL_ID[d.id] ?? d.id;
      m.set(lid, buildDiscipline((indexed.get(lid) ?? []).filter(x => origin === "all" || x.origin === origin).map(x => x.q), lid));
    }
    return m;
  }, [cargo, indexed, origin]);

  const blocks = useMemo(() => (cargo?.blocks ?? []).map((b) => {
    const key = BLOCO.find(([re]) => re.test(b.title))?.[1] ?? "basicos";
    const discs = b.disciplines.map((d) => {
      const lid = LOCAL_ID[d.id] ?? d.id;
      const dd = data.get(lid);
      // O edital informa apenas o total do bloco específico, sem repartir por disciplina.
      const qs = QUESTOES[lid] ?? 0;
      return { id: d.id, lid, name: d.name, qs, idecan: dd?.idecan ?? 0, outras: dd?.outras ?? 0, autorais: dd?.autorais ?? 0,
        top: dd?.subs.filter((r) => r.tier === "maxima").length ?? 0, count: localTopics(lid).length };
    }).sort((a, b) => b.qs - a.qs || b.idecan + b.outras - (a.idecan + a.outras));
    return { key, title: PESOS[key].label, ...PESOS[key], discs };
  }).sort((a, b) => b.pct - a.pct), [cargo, data]);

  const syncing = trainer.loading || mapping.isPending;
  const openLid = disciplineId ? (LOCAL_ID[disciplineId] ?? disciplineId) : "";
  const seen = useStudiedIds(userId);
  const outline = useCallback((topicId: string): TopicOutline => {
    const lesson = localTopics(openLid).find((t) => t.id === topicId);
    const parts = lesson ? partLabels(lesson) : [];
    return {
      parts,
      edital: (lesson?.edital ?? "").replace(/<[^>]+>/g, "").replace(/[.\s]+$/, "").trim(),
      read: readingPartIds(disciplineId ?? "", topicId, parts).map((id) => seen.has(id)),
      macete: (lesson?.macete ?? "").replace(/<[^>]+>/g, "").trim(),
      reason: examNote(lesson?.motivo).replace(/[.\s]+$/, ""),
    };
  }, [openLid, disciplineId, seen]);
  const Bar = ({ crumb, parent, stats }: { crumb?: string; parent?: string; stats?: ReactNode }) => (
    <header className="pnl-bar">
      {crumb
        ? <Link to="/dashboard/painel-investigador" search={{ d: undefined } as never} className="pnl-home" aria-label="Voltar às disciplinas"><ArrowLeft aria-hidden="true" /><span>Voltar</span></Link>
        : <SmartBackLink to="/dashboard" className="pnl-home" aria-label="Voltar à tela anterior"><ArrowLeft aria-hidden="true" /><span>Voltar</span></SmartBackLink>}
      <nav className="pnl-crumb" aria-label="Você está em">
        {crumb ? (<><Link to="/dashboard/painel-investigador" search={{ d: undefined } as never} className="pnl-crumb-root">Disciplinas</Link><ChevronRight aria-hidden="true" />{parent && <><Link to="/dashboard/painel-investigador" search={{ d: parent } as never} className="pnl-crumb-root">{crumb}</Link><ChevronRight aria-hidden="true" /><b>{training ? "Treinar" : "Estudar"}</b></>}{!parent && <b>{crumb}</b>}</>) : (<b><Target aria-hidden="true" /> Painel do Investigador</b>)}
      </nav>
      {syncing && <span className="pnl-sync" role="status">Atualizando…</span>}
      {stats ?? <span className="pnl-tag">PC-AC · Oficial Investigador · IDECAN</span>}
      <PanelTools />
    </header>
  );

  const disc = disciplineId ? blocks.flatMap((b) => b.discs.map((d) => ({ ...d, block: b }))).find((d) => d.id === disciplineId) : undefined;

  const scope = disc ? [disc] : blocks.flatMap(b => b.discs);
  const counts = new Map<Origin, number>();
  for (const d of scope) for (const x of indexed.get(d.lid) ?? []) {
    counts.set(x.origin, (counts.get(x.origin) ?? 0) + 1);
    counts.set("all", (counts.get("all") ?? 0) + 1);
  }
  const filter = <div className="pnl-origin">
    <label>Origem
      <select value={origin} onChange={e => {
        const value = e.target.value as Origin;
        setOrigin(value);
        try { sessionStorage.setItem("pcac-origin", value); } catch { /* armazenamento indisponível */ }
      }}>
        {originKeys.map(k => <option key={k} value={k}>{origins[k]} · {syncing ? "…" : num(counts.get(k) ?? 0)}</option>)}
      </select>
    </label>
    {trainer.error || mapping.isError ? <span role="alert">Falha ao carregar. <button type="button" onClick={() => { void trainer.reload(); void mapping.refetch(); }}>Recarregar</button></span>
      : <small role="status">{syncing ? "Atualizando acervo…" : "As provas policiais auditadas contam uma vez por questão. Temas complementares ficam separados do edital."}</small>}
  </div>;
  const lessonRead = (disciplineSlug: string, lesson: Local | null | undefined) => {
    const labels = lesson ? partLabels(lesson) : [];
    return { parts: labels.length, read: lesson ? readingPartIds(disciplineSlug, lesson.id, labels).filter((id) => seen.has(id)).length : 0 };
  };
  const desk: DeskBlock[] = blocks.map((b) => ({
    key: b.key, title: b.title.replace(/\s*\(.*\)$/, ""), short: SHORT[b.key], points: b.points, pct: b.pct, weight2: b.key === "especificos",
    discs: b.discs.map((d) => {
      const subs = data.get(d.lid)?.subs ?? [];
      const max = Math.max(1, ...subs.map((r) => r.score));
      const answered = (items: Question[]) => {
        let n = 0, ok = 0;
        for (const q of items) {
          const identity = questionIdentity(q);
          const hit = representativeProgress?.get(representativeByQuestion.get(identity) ?? reviewedProgressIdentity(identity));
          if (hit !== undefined) { n++; if (hit) ok++; }
        }
        return mine.data ? { done: n, right: ok } : { done: null, right: null };
      };
      return {
        id: d.id, name: d.name, subject: TREINO[d.lid] ?? d.name, icon: DISC_ICON[d.lid] ?? BookOpen, material: MATERIAL[d.lid],
        exam: d.qs, topicsCount: d.count, history: d.idecan + d.outras, authored: d.autorais,
        topics: subs.map((r) => ({ id: r.id, text: r.text, tier: r.tier, tierLabel: tierName(r), weight: Math.round((100 * r.score) / max), questions: r.items.length, history: r.idecan + r.outras, hasTheory: !!r.lesson?.teoria, ...lessonRead(d.id, r.lesson), ...answered(r.items), subtopics: subtopicsOf(r.id, r.items, answerOf) })),
        ...answered(subs.flatMap((r) => r.items)),
      };
    }),
  }));
  // Só o painel completo (todas as origens, tudo carregado) vira o resumo da próxima visita.
  const exact = !syncing && !!mine.data && !mine.isError && !trainer.error && !mapping.isError;
  const fresh: PanelTotals["data"] | null = exact && origin === "all"
    ? Object.fromEntries(desk.flatMap((b) => b.discs).filter((d) => d.history + d.authored > 0)
      .map((d) => [d.id, { t: d.history + d.authored, h: d.history, d: d.done, r: d.right }])) : null;
  const freshKey = fresh && !saved.isPending && !saved.isError && Object.keys(fresh).length
    && !(saved.data?.own && samePanelTotals(fresh, saved.data.data)) ? JSON.stringify(fresh) : "";
  const queryClient = useQueryClient();
  useEffect(() => {
    if (!freshKey) return;
    const timer = setTimeout(() => {
      const totals = JSON.parse(freshKey) as PanelTotals["data"];
      void supabase.from("panel_totals" as never).upsert({ user_id: userId, data: totals, updated_at: new Date().toISOString() } as never)
        .then(({ error }) => { if (!error) queryClient.setQueryData<PanelTotals>(["panel-totals", userId], { own: true, data: totals }); });
    }, 1500);
    return () => clearTimeout(timer);
  }, [freshKey, userId, queryClient]);

  if (disc) {
    const rows = data.get(disc.lid)?.subs ?? [];
    const whole = topicId === ALL_TOPICS;
    const at = topicId && !hub ? rows.findIndex((r) => r.id === topicId) : -1;
    const row: Sub | undefined = whole && training
      ? { items: rows.flatMap((r) => r.items), id: ALL_TOPICS, text: `Todas as questões de ${disc.name}`, lesson: null, idecan: disc.idecan, outras: disc.outras, autorais: disc.autorais, provas: 0, score: 0, recent: 0, recentIdecan: 0, tier: "sem" }
      : rows[at];
    const linkedPart = pieceId && row?.lesson ? drawingPart(pieceId, partLabels(row.lesson)) : -1;
    const block = desk.find((b) => b.key === disc.block.key)!;
    const entry = block.discs.find((d) => d.id === disc.id)!;
    return (
      <div className="pnl" data-view={row ? "lesson" : "steps"}>
        {!row && <Bar crumb={disc.name} />}
        {row ? <TopicStudy key={userId + ":" + disc.id + ":" + row.id} entry={entry} row={row} tierLabel={tierName(row)} stats={entry.topics[at] ?? { done: null, right: null }}
          disc={{ id: disc.id, key: disc.block.key, lid: disc.lid }} subject={TREINO[disc.lid] ?? disc.name} origin={origin} userId={userId} syncing={syncing} training={training} part={linkedPart >= 0 ? linkedPart : part} subtopic={subtopic} />
          : <DisciplineContents key={disc.id} disc={entry} block={block} originFilter={filter} syncing={syncing} outline={outline} userId={userId} seen={seen} hub={hub || whole} focus={topicId} />}
      </div>
    );
  }

  const early = (syncing || !mine.data) && origin === "all" ? saved.data ?? null : null;
  const shown: DeskBlock[] = early ? desk.map((b) => ({ ...b, discs: b.discs.map((d) => {
    const e = early.data[d.id];
    return e ? { ...d, history: e.h, authored: e.t - e.h, done: e.d, right: e.r } : d;
  }).sort((x, y) => y.exam - x.exam || y.history - x.history) })) : desk; // mesma ordem do painel completo: nada muda de lugar depois
  const waiting = syncing && !early;
  const noAnswers = early ? !early.own : waiting || !mine.data;
  const sum = (pick: (d: DeskBlock["discs"][number]) => number) => shown.reduce((n, b) => n + b.discs.reduce((m, d) => m + pick(d), 0), 0);
  const answered = sum((d) => d.done ?? 0);
  return (
    <div className="pnl" data-view="home">
      <Bar stats={
        <dl className="idk-stats">
          <div><dt>questões</dt><dd>{waiting ? "…" : num(sum((d) => d.history + d.authored))}</dd></div>
          <div><dt>respondidas</dt><dd>{noAnswers ? "…" : num(answered)}</dd></div>
          <div><dt>de acerto</dt><dd>{noAnswers ? "…" : answered ? `${Math.round((100 * sum((d) => d.right ?? 0)) / answered)}%` : "—"}</dd></div>
        </dl>
      } />
      <InvestigatorDesk blocks={shown} originFilter={filter} syncing={waiting} />
    </div>
  );
}
