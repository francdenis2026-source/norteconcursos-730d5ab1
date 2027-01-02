import { reviewNeed } from "@/lib/investigatorPriority";
import { RailHead, useRail } from "@/components/library/RailHead";
import { INVESTIGATOR_LOCAL_IDS } from "@/lib/investigatorStudyRoutes";
import { lazy, Suspense, useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import { EXTRAS_ID, extraKey, extraQuestions, firstAnswers } from "@/lib/extraQuestions";
import { errorsSearch, videosSearch, visualSearch } from "@/lib/lessonSupport";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, FileText, Layers, Lightbulb, ListChecks, PlayCircle, RotateCcw, Search, X, type LucideIcon } from "lucide-react";
import "@/styles/investigator-desk.css";
import "@/styles/library-explorer.css";
import { relatedTopics } from "@/lib/relatedTopics";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { MASTERY_LABEL, masteryOf, studyState, type StudyState } from "@/lib/lessonStudyState";
import "@/styles/discipline-desk.css";
import "@/styles/discipline-questions-hub.css";
import { DisciplineQuestions } from "@/components/dashboard/DisciplineQuestions";
import { pointOfPart, pointsOf } from "@/lib/studyPoints";

const LessonMedia = lazy(() => import("@/components/dashboard/LessonMedia").then((m) => ({ default: m.LessonMedia })));

const PcAcLegalReader = lazy(() => import("@/components/library/PcAcLegalReader").then((m) => ({ default: m.PcAcLegalReader })));

export type DeskTopic = { id: string; text: string; tier: string; tierLabel: string; weight: number; questions: number; history: number; hasTheory: boolean; /** Questões do assunto por ponto (ou pelo tema declarado na questão). */ subtopics?: { id: string; name: string; total: number; done: number; right: number }[]; /** Partes da aula e quantas o aluno já leu. */ parts: number; read: number; done: number | null; right: number | null };
export type DeskDiscipline = {
  id: string; name: string; subject: string; icon: LucideIcon; material: string | undefined;
  exam: number; topicsCount: number; history: number; authored: number; topics: DeskTopic[];
  /** Questões deste catálogo que o aluno já respondeu; null enquanto não se sabe. */
  done: number | null; right: number | null;
};
export type DeskBlock = { key: string; title: string; short: string; points: number; pct: number; weight2: boolean; discs: DeskDiscipline[] };

const num = (n: number) => n.toLocaleString("pt-BR");
const pct = (a: number, b: number) => (b ? Math.round((100 * a) / b) : 0);
const fold = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const total = (d: DeskDiscipline) => d.history + d.authored;
/** Peso de cada questão e quantas o bloco tem na prova (Anexo II do edital). */
const weightOf = (b: DeskBlock) => (b.weight2 ? 2 : 1);
const examQuestions = (b: DeskBlock) => b.points / weightOf(b);

/** Usa o peso do bloco e a necessidade de revisão observada no aluno. */
function nextDiscipline(blocks: DeskBlock[]) {
  const left = blocks.flatMap((b) => b.discs.map((d) => {
    const progress = Math.min(1, (d.done ?? 0) / Math.max(1, total(d)));
    const need = reviewNeed(d.done, d.right);
    return { d, need, worth: weightOf(b) * (1 - progress + 2 * need) };
  })).filter((x) => x.d.done !== null && total(x.d) > 0);
  return left.sort((a, b) => b.worth - a.worth)[0]?.d ?? null;
}

/** Passo 1: as disciplinas no desenho da prova, com o espaço de cada bloco proporcional ao que ele vale. */
export function InvestigatorDesk({ blocks, originFilter, syncing }: { blocks: DeskBlock[]; originFilter: ReactNode; syncing: boolean }) {
  const [query, setQuery] = useState("");
  const term = fold(query);
  const visible = blocks
    .map((b) => ({ ...b, discs: b.discs.filter((d) => !term || fold(`${b.title} ${d.name}`).includes(term)) }))
    .filter((b) => b.discs.length);
  const next = syncing ? null : nextDiscipline(blocks);
  return (
    <div className="lx iv">
      <div className="lx-bar">
        <div className="lx-find">
          <Search aria-hidden="true" />
          <input type="text" inputMode="search" aria-label="Buscar disciplina" placeholder="Buscar disciplina"
            value={query} onChange={(e) => setQuery(e.target.value)} />
          {query && <button type="button" aria-label="Limpar busca" onClick={() => setQuery("")}><X aria-hidden="true" /></button>}
        </div>
        {originFilter}
      </div>
      {!visible.length && <div className="lx-none" role="status"><h2>Nenhuma disciplina encontrada</h2><p>Tente outro nome ou limpe a busca.</p><button type="button" className="lx-go" onClick={() => setQuery("")}>Limpar busca</button></div>}
      <div className="iv-board" data-found={term ? "" : undefined}>
        {visible.map((b) => (
          <section key={b.key} data-k={b.key} aria-labelledby={`iv-${b.key}`}>
            <h2 id={`iv-${b.key}`}>{b.title}</h2>
            <p className="iv-exam"><span><b>{examQuestions(b)}</b> questões</span><em data-w={weightOf(b)} title={`Cada questão vale ${weightOf(b) === 2 ? "2 pontos" : "1 ponto"}`}>Peso {weightOf(b)}</em><small>{b.pct}%<span> da prova</span></small></p>
            <ul>
              {b.discs.map((d) => {
                const Icon = d.icon;
                return (
                  <li key={d.id}>
                    <Link to="/dashboard/painel-investigador" search={{ d: d.id } as never}>
                      <Icon aria-hidden="true" />
                      <span>
                        <b>{d.name}</b>
                        {studied(d) && <small className="iv-studied" data-all={studied(d)!.all || undefined}>{studied(d)!.all && <Check aria-hidden="true" />}{studied(d)!.text}</small>}
                        <small>{syncing ? (studied(d) ? "" : "Atualizando acervo…") : d.done ? `${num(d.done)} de ${num(total(d))} questões, ${pct(d.right ?? 0, d.done)}% de acerto` : total(d) ? `${d.topicsCount} conteúdos, ${num(total(d))} questões` : `${d.topicsCount} conteúdos`}</small>
                      </span>
                      <Meter value={d.done ?? 0} max={total(d)} />
                    </Link>
                  </li>
                );
              })}
              {b.key === "especificos" && !term && (
                <li className="lx-scene iv-scene">
                  <div>
                    <p>{next ? <>{next.done ? "Continue por" : "Comece por"} {next.name}, considerando o peso do bloco e seu desempenho.</> : "Treine com as provas que a banca já aplicou."}</p>
                    {next && <Link to="/dashboard/painel-investigador" search={{ d: next.id } as never}>Estudar agora <ArrowRight aria-hidden="true" /></Link>}
                    <Link to="/dashboard/question-bank" search={{ area: "policia-civil" }} className="idk-police-exams">
                      <FileText aria-hidden="true" /> Provas da Polícia Civil
                    </Link>
                  </div>
                </li>
              )}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

/** Quanto da disciplina já foi estudado; nada aparece enquanto o aluno não começou. */
function studied(d: DeskDiscipline) {
  const topics = d.topics.filter((t) => !isExtra(t));
  const done = topics.filter((t) => ["lida", "feitas", "dominado"].includes(masteryOf(t))).length;
  const doing = topics.filter((t) => masteryOf(t) === "doing").length;
  if (!done && !doing) return null;
  if (!done) return { all: false, text: `${doing} ${doing === 1 ? "assunto em andamento" : "assuntos em andamento"}` };
  return { all: done === topics.length, text: `${done} de ${topics.length} ${topics.length === 1 ? "assunto concluído" : "assuntos concluídos"}` };
}

function Meter({ value, max }: { value: number; max: number }) {
  return <i aria-hidden="true"><em style={{ width: `${value ? Math.max(2, pct(value, max)) : 0}%` }} /></i>;
}

const isExtra = (t: DeskTopic) => t.id.startsWith("+") || t.id.endsWith("_pending");
const STAGES = [
  { key: "base", title: "Estude primeiro", hint: "O que mais cai", has: (t: DeskTopic) => !isExtra(t) && (t.tier === "maxima" || t.tier === "alta") },
  { key: "next", title: "Depois, aprofunde", hint: "Cai com menos frequência", has: (t: DeskTopic) => !isExtra(t) && t.tier !== "maxima" && t.tier !== "alta" },
  { key: "extra", title: "Revise e complemente", hint: "Questões sem aula própria", has: isExtra },
] as const;
const GOAL = 70;

/** Nome limpo: a coluna já diz que é revisão ou complemento. */
function topicName(t: DeskTopic) {
  if (t.id.endsWith("_pending")) return "Revisão geral da disciplina";
  return t.text.replace(/^Complementar · /, "");
}
/** Onde o aluno está no conteúdo, em palavras. */
function topicStatus(t: DeskTopic) {
  if (!t.questions) return t.hasTheory ? "Só teoria" : "Em preparação";
  const count = `${num(t.questions)} ${t.questions === 1 ? "questão" : "questões"}`;
  return t.done ? `${num(t.done)} de ${num(t.questions)}` : count;
}
/** Situação do assunto no menu, em palavras; as questões vêm depois, quando o acervo chega. */
function railNote(t: DeskTopic, syncing: boolean): [string, string | undefined] {
  const m = masteryOf(t);
  const aula = t.parts > 0 ? (t.read >= t.parts ? "Aula lida" : t.read ? `Aula: ${t.read} de ${t.parts} partes` : "Aula por ler") : undefined;
  const note = m === "dominado" ? MASTERY_LABEL.dominado : aula ?? MASTERY_LABEL[m];
  if (syncing || !t.questions) return [note, undefined];
  return [note, `${num(t.done ?? 0)} de ${num(t.questions)} ${t.questions === 1 ? "questão" : "questões"}`];
}
/** Próximo passo: primeiro o que ainda não é dominado; nele, o que não começou, depois acerto abaixo da meta, depois o menos avançado. */
function nextTopic(topics: DeskTopic[]): DeskTopic | null {
  const pending = topics.filter((t) => masteryOf(t) !== "dominado");
  if (pending.length && pending.length < topics.length) return nextTopic(pending) ?? nextOpen(topics);
  return nextOpen(topics);
}
function nextOpen(topics: DeskTopic[]): DeskTopic | null {
  for (const stage of STAGES) {
    const open = topics.filter((t) => stage.has(t) && t.questions && (t.done ?? 0) < t.questions);
    const pick = open.filter((t) => (t.done ?? 0) >= 5 && pct(t.right ?? 0, t.done ?? 0) < GOAL)
        .sort((a, b) => reviewNeed(b.done, b.right) - reviewNeed(a.done, a.right))[0]
      ?? open.find((t) => !t.done)
      ?? open.filter((t) => pct(t.right ?? 0, t.done ?? 0) < GOAL).sort((a, b) => pct(a.right ?? 0, a.done ?? 0) - pct(b.right ?? 0, b.done ?? 0))[0]
      ?? [...open].sort((a, b) => (a.done ?? 0) / a.questions - (b.done ?? 0) / b.questions)[0];
    if (pick) return pick;
  }
  return null;
}

export type TopicOutline = { parts: string[]; edital: string; reason: string; macete: string; read: boolean[] };

/** Números com o título da parte ("3 Classificação…") saem: a posição já aparece ao lado. */
const partName = (label: string) => label.replace(/^\d+(?:\.\d+)*[.)]?\s+(?=\p{L})/u, "");

/** Um passo do percurso: abre direto a área, já no conteúdo escolhido. */
function Step({ kind, icon, title, detail, done, ...link }: { done?: boolean | undefined; kind: string; icon: LucideIcon; title: string; detail: string; to: string; search: Record<string, unknown> }) {
  const Icon = done ? Check : icon;
  return (
    <li data-step-kind={kind} data-done={done || undefined}>
      <Link to={link.to as never} search={link.search as never}>
        <i className="no-tone"><Icon aria-hidden="true" /></i>
        <span><b>{title}</b><small>{detail}</small></span>
      </Link>
    </li>
  );
}

/** Partes da aula agrupadas pelos pontos do assunto; sem pontos definidos, a aula segue em lista. */
function partGroups(topicId: string, labels: string[]) {
  const points = pointsOf(topicId);
  if (!points) return null;
  const at = labels.map((label, i) => ({ label, i, point: pointOfPart(topicId, label)?.id }));
  const first = at.findIndex((p) => p.point);
  return [
    { id: "inicio", name: "Para começar", parts: at.filter((p) => !p.point && p.i < first) },
    ...points.map((s) => ({ id: s.id, name: s.nome, parts: at.filter((p) => p.point === s.id) })),
    { id: "revisao", name: "Revisão e complementos", parts: at.filter((p) => !p.point && p.i > first) },
  ].filter((g) => g.parts.length || !["inicio", "revisao"].includes(g.id));
}

/** Passo 2: a ordem de estudo à esquerda e, ao lado, o percurso do conteúdo escolhido. */
export function DisciplineContents({ disc, block, originFilter, syncing, outline, userId, seen, hub, focus }: { /** Mostra a área de questões em vez da de estudo. */ hub: boolean; /** Assunto que chega aberto na área de questões. */ focus: string | undefined; userId: string; seen: ReadonlySet<string>; disc: DeskDiscipline; block: DeskBlock; originFilter: ReactNode; syncing: boolean; outline: (topicId: string) => TopicOutline }) {
  const [picked, setPicked] = useState<string | null>(null);
  const [closed, setClosed] = useState<string[]>([]);
  const [step, setStep] = useState<"rail" | "detail">("rail");
  const [media, setMedia] = useState<{ topic: string; cards: number | null; videos: number; watched: number; seenCards: number; theme: readonly [string, string] | undefined } | null>(null);
  const rail = useRail("investigador");
  const area = INVESTIGATOR_LOCAL_IDS[disc.id];
  const stages = STAGES.map((s) => ({ ...s, topics: disc.topics.filter(s.has) })).filter((s) => s.topics.length);
  const order = stages.flatMap((s) => s.topics.map((t) => t.id));
  const next = syncing || disc.done === null ? null : nextTopic(disc.topics);
  const topic = disc.topics.find((t) => t.id === picked) ?? next ?? stages[0]?.topics[0];
  const stage = stages.find((s) => topic && s.has(topic));
  const plan = useMemo<TopicOutline>(() => (topic ? outline(topic.id) : { parts: [], edital: "", reason: "", macete: "", read: [] }), [topic, outline]);
  const link = (extra: Record<string, unknown>) => ({ d: disc.id, a: topic?.id, ...extra });
  const hit = topic?.done ? pct(topic.right ?? 0, topic.done) : null;
  const read = plan.read.filter(Boolean).length;
  const resume = read && read < plan.parts.length ? plan.read.indexOf(false) : 0;
  const wrong = topic?.done ? topic.done - (topic.right ?? 0) : 0;
  const found = media && media.topic === topic?.id ? media : null;
  const own = !!topic && !isExtra(topic) && !!area;
  /** Cada assunto tem a sua cor, no menu, no cabeçalho e nas ligações. */
  const tone = (id: string) => Math.max(0, order.indexOf(id)) % 7;
  const related = topic ? relatedTopics(topic.id, order) : [];
  const detail = useRef<HTMLDivElement>(null);
  const show = (id: string) => { setPicked(id); setStep("detail"); detail.current?.scrollTo({ top: 0 }); };
  const extras = topic ? extraQuestions(topic.id).length : 0;
  const extraAnswers = useQuery({
    queryKey: ["extra-answers", userId, topic?.id],
    enabled: extras > 0,
    refetchOnMount: "always",
    queryFn: async () => {
      const list = extraQuestions(topic!.id);
      const { data, error } = await supabase.from("pcac_study_responses" as never)
        .select("question_key,selected,is_correct").eq("user_id", userId).in("topic_id", [...new Set([topic!.id, ...list.map((q) => q.t)])])
        .order("answered_at").order("id").limit(1000);
      if (error) throw error;
      const first = firstAnswers((data ?? []) as never);
      return list.filter((q) => first.has(extraKey(q))).length;
    },
  });
  const extrasDone = extraAnswers.data ?? 0;
  const groups = topic ? partGroups(topic.id, plan.parts) : null;
  /** Ponto que abre sozinho: o da próxima parte por ler. */
  const current = groups?.find((g) => g.id !== "inicio" && g.parts.some((p) => p.i >= resume))?.id;
  const partItem = (label: string, i: number) => (
    <li key={`${i}-${label}`}><Link to="/dashboard/painel-investigador" search={link({ s: i }) as never} data-read={plan.read[i] || undefined}><em className="dk-n no-tone">{plan.read[i] ? <Check aria-label="Lida" /> : groups ? null : i + 1}</em><span>{partName(label)}</span>{plan.read[i] ? <small>Lida</small> : read > 0 && i === resume && <small data-next="">Continue aqui</small>}</Link></li>
  );
  const lessons = disc.topics.filter((t) => !isExtra(t));
  const finished = lessons.filter((t) => masteryOf(t) === "dominado").length;
  const state: StudyState = topic ? studyState(topic) : "new";
  const onMedia = useCallback((value: NonNullable<typeof media>) => setMedia(value), []);
  return (
    <div className="lx iv dk" data-view={hub ? "questoes" : "estudar"} data-step={step} data-k={block.key} data-rail={rail.mini ? "mini" : undefined}>
      <div className="lx-bar">
        <nav className="dk-tabs" aria-label={`Áreas de ${disc.name}`}>
          <Link to="/dashboard/painel-investigador" search={{ d: disc.id } as never} activeOptions={{ exact: true, includeSearch: true }} data-on={hub ? undefined : ""}><BookOpen aria-hidden="true" /> Estudar</Link>
          <Link to="/dashboard/painel-investigador" search={{ d: disc.id, v: "questoes" } as never} activeOptions={{ includeSearch: true }} data-on={hub ? "" : undefined}><ListChecks aria-hidden="true" /> Questões{!syncing && total(disc) > 0 && <small>{num(total(disc))}</small>}</Link>
        </nav>
        <p className="iv-note">{block.weight2 ? `${examQuestions(block)} questões no bloco` : `${disc.exam} questões na prova`}, peso {weightOf(block)}</p>
        {originFilter}
      </div>
      {hub ? <DisciplineQuestions discId={disc.id} name={disc.name} waiting={syncing || disc.done === null} start={focus ?? next?.id ?? order[0]} errors={errorsSearch(area)}
        all={{ total: total(disc), done: disc.done ?? 0, right: disc.right ?? 0 }}
        topics={stages.flatMap((s) => s.topics).filter((t) => t.questions > 0).map((t) => ({
          id: t.id, name: topicName(t), note: isExtra(t) ? "Questões sem aula própria" : t.tierLabel, tone: tone(t.id), hasTheory: t.hasTheory,
          total: t.questions, done: t.done ?? 0, right: t.right ?? 0, points: t.subtopics ?? [],
        }))} />
      : <div className="lx-body">
        <nav className="lx-rail" aria-label={`Conteúdos de ${disc.name}`}>
          <RailHead title="Ordem de estudo" mini={rail.mini} onToggle={rail.toggle} />
          <div className="lx-rail__scroll">
            {!stages.length && <p className="iv-note" role="status">{syncing ? "Carregando os conteúdos…" : "Nenhum conteúdo com esta origem."}</p>}
            {lessons.length > 0 && <p className="dk-total"><span><b>{finished} de {lessons.length}</b> {lessons.length === 1 ? "assunto dominado" : "assuntos dominados"}</span><i aria-hidden="true"><u style={{ width: `${pct(finished, lessons.length)}%` }} /></i></p>}
            {stages.map((s) => {
              const open = !closed.includes(s.key);
              return (
                <section key={s.key} data-stage={s.key} aria-label={s.title}>
                  <button type="button" className="lx-rail__fold" aria-expanded={open} onClick={() => setClosed(open ? [...closed, s.key] : closed.filter((k) => k !== s.key))}>
                    <span><b>{s.title}</b><small>{s.hint}</small></span><ChevronDown aria-hidden="true" />
                  </button>
                  {open && (
                    <ul>
                      {s.topics.map((t) => {
                        const mark = studyState(t);
                        const [note, more] = railNote(t, syncing);
                        return (
                          <li key={t.id} data-tone={tone(t.id)} data-study={mark}>
                            <button type="button" title={`${topicName(t)}: ${MASTERY_LABEL[masteryOf(t)].toLowerCase()}`} aria-current={t.id === topic?.id ? "true" : undefined} onClick={() => show(t.id)}>
                              <em className="dk-n no-tone">{mark === "done" ? <Check aria-label="Estudado" /> : order.indexOf(t.id) + 1}</em>
                              <span className="iv-topic"><b>{topicName(t)}</b><small className="dk-state">{note}</small>{more && <small>{more}</small>}</span>
                              {!syncing && t.done ? <i className="dk-bar" aria-hidden="true"><u style={{ width: `${Math.max(3, pct(t.done, t.questions))}%` }} /></i> : null}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </section>
              );
            })}
          </div>
        </nav>
        <div className="lx-main" ref={detail}>
          <button type="button" className="lx-back" onClick={() => setStep("rail")}><ArrowLeft aria-hidden="true" /> Todos os conteúdos</button>
          {topic && (
            <div className="lx-detail" data-stage={stage?.key} data-tone={tone(topic.id)}>
              <header className="dk-head">
                <div>
                  <h2><em className="dk-n no-tone">{order.indexOf(topic.id) + 1}</em><span>{topicName(topic)} <mark className="dk-pill" data-study={state}>{masteryOf(topic) === "dominado" && <Check aria-hidden="true" />}{MASTERY_LABEL[masteryOf(topic)]}</mark></span></h2>
                  <p><b className="dk-tier">{topic.id === next?.id ? "Próximo passo: " : ""}{topic.tierLabel}</b> {plan.reason ? `${plan.reason}.` : isExtra(topic) ? "Questões da disciplina para revisar depois da teoria." : topic.history ? `${num(topic.history)} questões já cobradas em provas.` : "Conteúdo do programa do edital."}</p>
                </div>
                {topic.hasTheory
                  ? <Link className="lx-go" to="/dashboard/painel-investigador" search={link(resume ? { s: resume } : {}) as never}>{resume ? "Continuar a aula" : read ? "Rever a aula" : "Começar a aula"} <ArrowRight aria-hidden="true" /></Link>
                  : topic.questions > 0 && <Link className="lx-go" to="/dashboard/painel-investigador" search={link({ v: "treino" }) as never}>Treinar questões <ArrowRight aria-hidden="true" /></Link>}
              </header>
              <ol className="dk-steps" aria-label="Percurso deste conteúdo">
                {topic.hasTheory && <Step kind="ler" icon={BookOpen} title="Ler a aula" done={state === "done"} detail={read ? `${read} de ${plan.parts.length} partes lidas` : `${plan.parts.length} ${plan.parts.length === 1 ? "parte" : "partes"}`} to="/dashboard/painel-investigador" search={link({})} />}
                <Step kind="ver" icon={PlayCircle} title="Assistir" done={!!found?.videos && found.watched >= found.videos} detail={own && !found ? "Carregando…" : found?.watched ? `${found.watched} de ${found.videos} assistidas` : found?.videos ? `${found.videos} ${found.videos === 1 ? "videoaula" : "videoaulas"}` : "Vídeos da disciplina"} to="/dashboard/media" search={videosSearch(area, found?.videos ? found.theme : undefined)} />
                <Step kind="fixar" icon={Layers} title="Estudo visual" done={!!found?.cards && found.seenCards >= found.cards} detail={own && (!found || found.cards === null) ? "Carregando…" : found?.seenCards ? `${found.seenCards} de ${found.cards} vistas` : found?.cards ? `${found.cards} ${found.cards === 1 ? "peça" : "peças"}` : "Peças da disciplina"} to="/dashboard/flashcards" search={visualSearch(area, topic.id)} />
                {(syncing || topic.questions > 0) && <Step kind="treinar" icon={ListChecks} title="Treinar" done={topic.questions > 0 && (topic.done ?? 0) >= topic.questions} detail={syncing ? "Carregando questões…" : topic.done ? `${num(topic.done)} de ${num(topic.questions)}, ${hit}% de acerto` : `${num(topic.questions)} ${topic.questions === 1 ? "questão" : "questões"}`} to="/dashboard/painel-investigador" search={link({ v: "treino" })} />}
                <Step kind="revisar" icon={RotateCcw} title="Rever erros" detail={wrong ? `${num(wrong)} neste conteúdo` : "Caderno da disciplina"} to="/dashboard/errors" search={errorsSearch(area, topic.id)} />
              </ol>
              <div className="dk-cols" data-single={own ? undefined : ""}>
                <div className="dk-col">
                  {plan.parts.length > 0 ? (
                    <section>
                      <h3>O que você vai estudar</h3>
                      {/^\d[\d.–-]*:/.test(plan.edital) && <p className="dk-edital"><b>No edital, item {plan.edital.split(":")[0]}:</b>{plan.edital.slice(plan.edital.indexOf(":") + 1)}.</p>}
                      {groups ? groups.map((g) => {
                        if (g.id === "inicio") return <ol key={g.id} className="dk-parts dk-first">{g.parts.map(({ label, i }) => partItem(label, i))}</ol>;
                        const lidas = g.parts.filter((p) => plan.read[p.i]).length;
                        const own = topic.subtopics?.find((p) => p.id === g.id);
                        return (
                          <details key={topic.id + g.id} className="dk-point" open={g.id === current}>
                            <summary data-read={(g.parts.length > 0 && lidas === g.parts.length) || undefined}>
                              <em className="dk-n no-tone">{g.parts.length > 0 && lidas === g.parts.length ? <Check aria-label="Lido" /> : <BookOpen aria-hidden="true" />}</em>
                              <span><b>{g.name}</b><small>{g.parts.length ? `${lidas} de ${g.parts.length} ${g.parts.length === 1 ? "parte lida" : "partes lidas"}` : "Só questões"}{own && !syncing ? `, ${num(own.done)} de ${num(own.total)} ${own.total === 1 ? "questão respondida" : "questões respondidas"}` : ""}</small></span>
                              <ChevronDown aria-hidden="true" />
                            </summary>
                            {g.parts.length > 0 && <ol className="dk-parts">{g.parts.map(({ label, i }) => partItem(label, i))}</ol>}
                            {own && <Link className="dk-train" to="/dashboard/painel-investigador" search={link({ v: "treino", sub: g.id }) as never}><ListChecks aria-hidden="true" /> {own.done < own.total ? `Resolver ${num(own.total - own.done)} deste ponto` : "Rever as questões deste ponto"}</Link>}
                          </details>
                        );
                      }) : null}
                      {(!groups || extras > 0) && <ol className="dk-parts">
                        {!groups && plan.parts.map(partItem)}
                        {extras > 0 && <li><Link to="/dashboard/painel-investigador" search={link({ s: plan.parts.length - 1 }) as never} hash={EXTRAS_ID} data-read={extrasDone >= extras || undefined}><em className="dk-n no-tone">{extrasDone >= extras ? <Check aria-hidden="true" /> : <ListChecks aria-hidden="true" />}</em><span>Questões extras ({extras})</span>{extrasDone > 0 && <small>{extrasDone >= extras ? "Respondidas" : `${extrasDone} de ${extras} respondidas`}</small>}</Link></li>}
                      </ol>}
                    </section>
                  ) : <TheoryShelf disc={disc} except={topic.id} />}
                  {plan.macete && <section className="dk-tip"><h3><Lightbulb aria-hidden="true" /> Macete</h3><p>{plan.macete}</p></section>}
                </div>
                {own && <Suspense fallback={<div className="dk-col" />}><LessonMedia key={topic.id} area={area!} topicId={topic.id} variant="desk" onFound={onMedia} seen={seen} /></Suspense>}
                {LAWS[disc.id] && <LawShelf key={disc.id} group={LAWS[disc.id]!} />}
              </div>
              {related.length > 0 && (
                <section className="dk-links" aria-label="Assuntos ligados">
                  <h3>Este assunto se liga a</h3>
                  <ul>
                    {related.map((r) => {
                      const target = disc.topics.find((t) => t.id === r.id)!;
                      return (
                        <li key={r.id} data-tone={tone(r.id)} data-study={studyState(target)}>
                          <button type="button" onClick={() => show(r.id)}>
                            <em className="dk-n no-tone">{masteryOf(target) === "dominado" ? <Check aria-label="Dominado" /> : order.indexOf(r.id) + 1}</em>
                            <span><b>{topicName(target)}</b><small>{masteryOf(target) === "dominado" ? "Você já domina este assunto" : r.why}</small></span>
                            <ArrowRight aria-hidden="true" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              )}
            </div>
          )}
        </div>
      </div>}
    </div>
  );
}

/** Disciplinas com guia de leitura da lei seca. */
const LAWS: Record<string, "institucional" | "constitucional" | "administrativo" | "penal"> = {
  "legislacao-institucional-nocoes": "institucional", "nocoes-constitucional": "constitucional",
  "nocoes-administrativo": "administrativo", "nocoes-penal-processual": "penal",
};
function LawShelf({ group }: { group: (typeof LAWS)[string] }) {
  const [open, setOpen] = useState(false);
  return (
    <details className="lx-fold dk-law" onToggle={(e) => { if (e.target === e.currentTarget) setOpen(e.currentTarget.open); }}>
      <summary>Leitura da lei desta disciplina<ChevronDown aria-hidden="true" /></summary>
      {open && <div><Suspense fallback={<p className="lm-none">Carregando a lei…</p>}><PcAcLegalReader group={group} /></Suspense></div>}
    </details>
  );
}

/** Aulas da disciplina para quem abre um conteúdo que ainda só tem questões. */
export function TheoryShelf({ disc, except }: { disc: Pick<DeskDiscipline, "id" | "topics">; except: string }) {
  const lessons = disc.topics.filter((t) => t.hasTheory && t.id !== except);
  if (!lessons.length) return null;
  return (
    <details className="lx-fold" open>
      <summary>Estude a teoria antes de treinar <small>{lessons.length}</small><ChevronDown aria-hidden="true" /></summary>
      <ul className="lx-index">
        {lessons.map((t) => (
          <li key={t.id}><Link to="/dashboard/painel-investigador" search={{ d: disc.id, a: t.id } as never}><span>{topicName(t)}</span><small>{topicStatus(t)}</small></Link></li>
        ))}
      </ul>
    </details>
  );
}
