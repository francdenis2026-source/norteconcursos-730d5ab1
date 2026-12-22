import * as React from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, BookOpen, BrainCircuit, CalendarPlus, ChevronDown, ExternalLink, PanelRightClose, PanelRightOpen, PenLine, PlayCircle } from "lucide-react";
import { DisciplineRail, Finder } from "@/components/exam-board/ExamParts";
import { useRail } from "@/components/library/RailHead";
import { VideoWatchDialog, type WatchableVideo } from "@/components/media/VideoWatchDialog";
import type { TopicVideo } from "@/data/topicVideos";
import { supabase } from "@/integrations/supabase/client";
import { DESK_GROUPS, DESK_SUBJECTS, deskSubject, deskVideos, ESSAY, groupOf, HOW_TO, matches, type DeskTopic } from "@/lib/enemDesk";
import { ENEM_DAYS, ENEM_SCHEDULE_URL, enemDaysLeft, saveEnemDates } from "@/lib/enemCalendar";
import { useMediaCatalog } from "@/lib/mediaStore";
import { readSlugs, useStudyMaterialList, type StudyMaterialSummary } from "@/lib/studyMaterials";
import { userStorageKey } from "@/lib/userStorage";
import { EnemExams } from "./EnemExams";
import "@/styles/enem-desk.css";

export type EnemView = "disciplinas" | "materiais" | "provas";

const VIEWS: { id: EnemView; label: string }[] = [
  { id: "disciplinas", label: "Disciplinas" },
  { id: "materiais", label: "Guias" },
  { id: "provas", label: "Provas e questões" },
];
const count = (n: number, one: string, many: string) => `${n.toLocaleString("pt-BR")} ${n === 1 ? one : many}`;
const cleanTitle = (title: string) => title.replace(/^ENEM\s*[—–-]\s*/, "");

function useChecks() {
  const key = userStorageKey("norte_enem_check");
  const [state, setState] = React.useState<Record<string, true>>({});
  React.useEffect(() => {
    try {
      setState(JSON.parse(localStorage.getItem(key) ?? "{}") as Record<string, true>);
    } catch {
      setState({});
    }
  }, [key]);
  const toggle = (id: string) => {
    const next = { ...state };
    if (next[id]) delete next[id];
    else next[id] = true;
    setState(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* sem armazenamento */
    }
  };
  return { state, toggle };
}

/** Questões do ENEM por disciplina, com o nome gravado no banco. */
function useEnemQuestions() {
  return useQuery({
    queryKey: ["enem-questions-by-subject"],
    staleTime: 10 * 60_000,
    queryFn: async () => {
      const results = await Promise.all(
        (["curated_question_catalog", "official_exam_questions"] as const).map((table) =>
          supabase.from(table).select("subject").ilike("contest_name", "%enem%").eq("content_status", "active").limit(1000),
        ),
      );
      const bySubject: Record<string, number> = {};
      for (const { data, error } of results) {
        if (error) throw error;
        for (const row of data ?? []) if (row.subject) bySubject[row.subject] = (bySubject[row.subject] ?? 0) + 1;
      }
      return Object.entries(bySubject).map(([subject, total]) => ({ subject, total })).sort((a, b) => b.total - a.total);
    },
  });
}

function Lessons({ videos, onPlay }: { videos: TopicVideo[]; onPlay: (video: TopicVideo) => void }) {
  return (
    <ul className="en-lessons">
      {videos.map((video) => (
        <li key={video.id}>
          <button type="button" onClick={() => onPlay(video)}>
            <PlayCircle aria-hidden="true" />
            <span>{video.title}<small>{video.channel}</small></span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function Guide({ item, read }: { item: StudyMaterialSummary; read: boolean }) {
  return (
    <li>
      <Link to="/dashboard/library/$slug" params={{ slug: item.slug }}>
        <BookOpen aria-hidden="true" />
        <span><b>{cleanTitle(item.title)}</b><small>{item.summary || item.topic_label}</small></span>
        {read && <mark>lido</mark>}
      </Link>
    </li>
  );
}

export function EnemDesk({ initialView, initialSubject }: { initialView: EnemView; initialSubject: string }) {
  const rail = useRail("enem");
  const side = useRail("enem-prova");
  const [view, setView] = React.useState(initialView);
  const [step, setStep] = React.useState<"rail" | "detail">(initialSubject === ESSAY ? "detail" : "rail");
  const [name, setName] = React.useState(initialSubject);
  const [openTopic, setOpenTopic] = React.useState<string | null | undefined>(undefined);
  const [search, setSearch] = React.useState("");
  const [watching, setWatching] = React.useState<WatchableVideo | null>(null);
  const { catalog } = useMediaCatalog();
  const checks = useChecks();
  const questions = useEnemQuestions();
  const materials = useStudyMaterialList(true);
  const [read] = React.useState(() => readSlugs());

  const guides = React.useMemo(() => (materials.data ?? []).filter((m) => m.contest_name === "ENEM"), [materials.data]);
  const guidesOf = (subject: string) => guides.filter((m) => deskSubject(m.discipline) === subject);
  const subject = DESK_SUBJECTS.find((s) => s.name === name) ?? DESK_SUBJECTS[0]!;
  const group = groupOf(subject.name);
  const videos = React.useMemo(() => deskVideos(catalog.topicVideos, subject), [catalog.topicVideos, subject]);
  const doneIn = (topics: DeskTopic[]) => topics.filter((t) => checks.state[t.key]).length;
  const total = DESK_SUBJECTS.reduce((n, s) => n + s.topics.length, 0);
  const done = DESK_SUBJECTS.reduce((n, s) => n + doneIn(s.topics), 0);
  // Sem escolha do aluno, o primeiro assunto ainda não estudado já aparece aberto.
  const own = guidesOf(subject.name);
  const hasDetail = (t: DeskTopic) => !!t.tips || own.length > 0 || (videos.byTopic.get(t.key)?.length ?? 0) > 0;
  const [firstOpen, setFirstOpen] = React.useState<string | null>(null);
  React.useEffect(() => {
    setOpenTopic(undefined);
    setFirstOpen(subject.topics.find((t) => !checks.state[t.key] && hasDetail(t))?.key ?? null);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- marcar um assunto não deve abrir outro sozinho
  }, [subject, videos]);
  const opened = openTopic === undefined ? firstOpen : openTopic;

  const term = search.trim();
  const found = React.useMemo(() => {
    if (term.length < 2) return null;
    const lessons = new Map<string, TopicVideo & { from: string }>();
    for (const s of DESK_SUBJECTS) {
      const { byTopic, general } = deskVideos(catalog.topicVideos, s);
      for (const t of s.topics) for (const v of byTopic.get(t.key) ?? []) if (matches(`${v.title} ${t.name} ${s.name}`, term)) lessons.set(v.id, { ...v, from: s.name });
      for (const v of general) if (matches(`${v.title} ${s.name}`, term)) lessons.set(v.id, { ...v, from: s.name });
    }
    return {
      topics: DESK_SUBJECTS.flatMap((s) => s.topics.filter((t) => matches(`${t.name} ${s.name}`, term)).map((t) => ({ ...t, subject: s.name }))),
      guides: guides.filter((m) => matches(`${m.title} ${m.topic_label} ${m.discipline}`, term)),
      lessons: [...lessons.values()],
    };
  }, [term, catalog.topicVideos, guides]);

  const play = (video: TopicVideo, from: string, topic?: string) =>
    setWatching({ id: video.id, title: video.title, subject: `ENEM — ${from}`, ...(video.channel ? { channel: video.channel } : {}), ...(video.embeddable === false ? { embeddable: false as const } : {}), ...(topic ? { topic } : {}) });
  const pick = (id: string, topic?: string) => {
    setName(id);
    setSearch("");
    setView("disciplinas");
    setStep("detail");
    // Depois do efeito que abre o primeiro assunto da disciplina.
    if (topic) window.setTimeout(() => setOpenTopic(topic));
  };

  const bank = (questions.data ?? []).filter((q) => deskSubject(q.subject) === subject.name);
  const bankTotal = bank.reduce((n, q) => n + q.total, 0);
  const days = enemDaysLeft();
  const past = days[1]! < 0;
  const reviewed = doneIn(subject.topics);

  return (
    <section className="lx sd eb en" data-step={step} data-rail={rail.mini ? "mini" : undefined} data-view={found ? "busca" : view} aria-label="Área ENEM">
      <header className="lx-bar">
        <h1>ENEM</h1>
        <nav className="lx-tabs" aria-label="Seções do ENEM">
          {VIEWS.map((v) => (
            <button key={v.id} type="button" aria-current={v.id === view ? "page" : undefined} onClick={() => { setView(v.id); setSearch(""); }}>{v.label}</button>
          ))}
        </nav>
        <Finder value={search} onChange={setSearch} placeholder="Buscar assunto, aula ou guia" />
      </header>

      <div className="lx-body">
        {view === "disciplinas" && !found && (
          <DisciplineRail
            title="Disciplinas"
            mini={rail.mini}
            onToggle={rail.toggle}
            active={subject.name}
            onPick={(id) => pick(id)}
            groups={DESK_GROUPS.map((g) => ({
              title: g.title,
              bloco: g.id,
              note: g.note,
              items: g.subjects.map((s) => ({
                id: s.name,
                name: s.name,
                bar: s.topics.length ? doneIn(s.topics) / s.topics.length : 0,
                value: s.topics.length ? `${doneIn(s.topics)}/${s.topics.length}` : "aulas",
              })),
            }))}
            footer={<span><b>{done}</b> de <b>{total}</b> assuntos revisados</span>}
          />
        )}
        <div className="lx-main">
          {found ? (
            <div className="eb-open">
              <header className="eb-head">
                <div>
                  <h2>Resultados para “{term}”</h2>
                  <p>{count(found.topics.length, "assunto", "assuntos")}, {count(found.guides.length, "guia", "guias")} e {count(found.lessons.length, "aula", "aulas")}.</p>
                </div>
              </header>
              {found.topics.length > 0 && (
                <section className="en-part">
                  <h3>Assuntos</h3>
                  <ul className="en-lessons">
                    {found.topics.map((t) => (
                      <li key={t.key}><button type="button" onClick={() => pick(t.subject, t.key)}><BookOpen aria-hidden="true" /><span>{t.name}<small>{t.subject}</small></span></button></li>
                    ))}
                  </ul>
                </section>
              )}
              {found.guides.length > 0 && <section className="en-part"><h3>Guias</h3><ul className="en-guides">{found.guides.map((m) => <Guide key={m.id} item={m} read={read.has(m.slug)} />)}</ul></section>}
              {found.lessons.length > 0 && <section className="en-part"><h3>Aulas</h3><Lessons videos={found.lessons} onPlay={(v) => play(v, found.lessons.find((x) => x.id === v.id)!.from)} /></section>}
              {!found.topics.length && !found.guides.length && !found.lessons.length && <p className="eb-empty">Nada encontrado. Tente outra palavra, como genética, crase ou funções.</p>}
            </div>
          ) : view === "provas" ? (
            <EnemExams questions={questions.data ?? null} failed={questions.isError} onRetry={() => void questions.refetch()} />
          ) : view === "materiais" ? (
            <div className="eb-open">
              <header className="eb-head">
                <div>
                  <h2>Guias de estudo</h2>
                  <p>Um guia por disciplina, com exemplos resolvidos, flashcards e perguntas de fixação.</p>
                </div>
                <span className="lx-acts">
                  <a href="https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/outros-documentos" target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden="true" /> Matriz e cartilha do Inep</a>
                </span>
              </header>
              {materials.isPending ? (
                <div className="lx-wait" role="status" aria-label="Carregando os guias">{Array.from({ length: 8 }, (_, i) => <i key={i} />)}</div>
              ) : materials.isError ? (
                <div className="lx-none"><h2>Os guias não carregaram</h2><p>Verifique a conexão e tente de novo.</p><button type="button" className="lx-go" onClick={() => void materials.refetch()}>Tentar de novo</button></div>
              ) : !guides.length ? (
                <p className="eb-empty">Os guias do ENEM ainda não foram publicados. As aulas já estão em Disciplinas.</p>
              ) : (
                DESK_GROUPS.map((g) => {
                  const list = guides.filter((m) => g.subjects.some((s) => s.name === deskSubject(m.discipline)));
                  return list.length ? <section key={g.id} className="en-part" data-bloco={g.id}><h3 className="en-area">{g.title}</h3><ul className="en-guides">{list.map((m) => <Guide key={m.id} item={m} read={read.has(m.slug)} />)}</ul></section> : null;
                })
              )}
            </div>
          ) : (
            <>
              <button type="button" className="lx-back" onClick={() => setStep("rail")}><ArrowLeft aria-hidden="true" /> Todas as disciplinas</button>
              <div className="eb-split" data-side={side.mini ? "shut" : undefined} data-bloco={group.id}>
                <article className="eb-open">
                  <header className="eb-head">
                    <div>
                      <h2>{subject.name}</h2>
                      <p>
                        {subject.name === HOW_TO
                          ? "Rotina, revisão e estratégia de prova."
                          : subject.name === ESSAY
                            ? `Vale até 1000 pontos: 200 por competência. ${reviewed} de 5 competências revisadas.`
                            : `${group.title}, ${group.note} de prova. ${reviewed} de ${count(subject.topics.length, "assunto revisado", "assuntos revisados")}.`}
                        {videos.total > 0 && ` ${count(videos.total, "aula gratuita", "aulas gratuitas")}.`}
                      </p>
                    </div>
                    <span className="lx-acts">
                      {own[0] && <Link to="/dashboard/library/$slug" params={{ slug: own[0].slug }}><BookOpen aria-hidden="true" /> Estudar</Link>}
                      {subject.name === ESSAY ? (
                        <Link to="/dashboard/essays" className="lx-go"><PenLine aria-hidden="true" /> Escrever redação</Link>
                      ) : bank.length === 1 ? (
                        <Link to="/dashboard/question-trainer" search={{ contest: "ENEM", subject: bank[0]!.subject }} className="lx-go"><BrainCircuit aria-hidden="true" /> Treinar {count(bankTotal, "questão", "questões")}</Link>
                      ) : subject.name === HOW_TO ? null : (
                        <button type="button" className="lx-go" onClick={() => setView("provas")}><BrainCircuit aria-hidden="true" /> Ver questões</button>
                      )}
                    </span>
                    <button type="button" className="eb-fold" aria-expanded={!side.mini} aria-label={side.mini ? "Abrir painel: a prova" : "Recolher painel: a prova"} title={side.mini ? "Abrir painel" : "Recolher painel"} onClick={side.toggle}>
                      {side.mini ? <PanelRightOpen aria-hidden="true" /> : <PanelRightClose aria-hidden="true" />}
                    </button>
                  </header>

                  {subject.topics.length > 0 && (
                    <>
                      <div className="eb-sub"><h3>{subject.name === ESSAY ? "As 5 competências" : "Assuntos mais cobrados"}</h3><small>Marque o que já estudou</small></div>
                      <ol className="en-topics">
                        {subject.topics.map((topic, i) => {
                          const list = videos.byTopic.get(topic.key) ?? [];
                          const open = opened === topic.key;
                          const label = <><b>{topic.name}</b><small>{topic.tips ? `competência ${i + 1}, até 200 pontos` : list.length ? count(list.length, "aula", "aulas") : own.length ? count(own.length, "guia", "guias") : ""}</small></>;
                          return (
                            <li key={topic.key} data-done={checks.state[topic.key] || undefined}>
                              <input type="checkbox" checked={!!checks.state[topic.key]} onChange={() => checks.toggle(topic.key)} aria-label={`Já estudei: ${topic.name}`} />
                              {hasDetail(topic) ? (
                                <button type="button" aria-expanded={open} onClick={() => setOpenTopic(open ? null : topic.key)}>{label}<ChevronDown aria-hidden="true" /></button>
                              ) : (
                                <span>{label}</span>
                              )}
                              {open && (
                                <div className="en-detail">
                                  {topic.tips && <ul className="en-tips">{topic.tips.map((tip) => <li key={tip}>{tip}</li>)}</ul>}
                                  {!topic.tips && own.length > 0 && <ul className="en-guides">{own.map((m) => <Guide key={m.id} item={m} read={read.has(m.slug)} />)}</ul>}
                                  {list.length > 0 && <Lessons videos={list} onPlay={(v) => play(v, subject.name, topic.name)} />}
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ol>
                    </>
                  )}
                  {videos.general.length > 0 && <section className="en-part"><h3>{subject.name === HOW_TO ? "Aulas" : "Aulas que cobrem a disciplina inteira"}</h3><Lessons videos={videos.general} onPlay={(v) => play(v, subject.name)} /></section>}
                  <aside className="lx-scene" aria-label="Próximo passo"><div><p>Estudou a disciplina? Resolva uma prova completa no tempo real do ENEM.</p><button type="button" onClick={() => setView("provas")}><BrainCircuit aria-hidden="true" /> Provas e questões</button></div></aside>
                </article>
                {!side.mini && (
                  <aside className="eb-side" aria-label="A prova">
                    <h3>A prova</h3>
                    <dl className="en-days">
                      {ENEM_DAYS.map((day, i) => (
                        <div key={day.date} data-on={(i === 0) === (group.note === "1º dia") || undefined}>
                          <dt>{day.title}<small>{day.time}</small></dt>
                          <dd>{day.subjects}</dd>
                          {!past && <dd><b>{day.short}</b>: {days[i]! < 0 ? "já passou" : days[i] === 0 ? "é hoje" : `${days[i] === 1 ? "falta" : "faltam"} ${count(days[i]!, "dia", "dias")}`}</dd>}
                        </div>
                      ))}
                    </dl>
                    <p>São 180 questões, 45 por área, e uma redação de até 1000 pontos.</p>
                    {past && <p>A edição de 2026 foi em 8 e 15 de novembro. As próximas datas saem no cronograma do Inep.</p>}
                    <ul className="en-links">
                      {!past && <li><button type="button" onClick={saveEnemDates}><CalendarPlus aria-hidden="true" /> Salvar datas no calendário</button></li>}
                      <li><a href={ENEM_SCHEDULE_URL} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden="true" /> Cronograma do Inep</a></li>
                      <li><a href="https://enem.inep.gov.br/participante/" target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden="true" /> Página do Participante</a></li>
                    </ul>
                    <h3>Seu avanço por área</h3>
                    <ul className="en-areas">
                      {DESK_GROUPS.map((g) => {
                        const topics = g.subjects.flatMap((s) => s.topics);
                        const next = g.subjects.find((s) => doneIn(s.topics) < s.topics.length) ?? g.subjects[0]!;
                        return (
                          <li key={g.id} data-bloco={g.id}>
                            <button type="button" aria-current={g.id === group.id ? "true" : undefined} title={`Continuar em ${next.name}`} onClick={() => pick(next.name)}>
                              <span>{g.title}</span><em>{doneIn(topics)} de {topics.length}</em>
                              <i aria-hidden="true"><u style={{ width: `${(doneIn(topics) / topics.length) * 100}%` }} /></i>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                    <p>As aulas são públicas, de canais do YouTube que não pertencem à Norte Concursos.</p>
                  </aside>
                )}
              </div>
            </>
          )}
        </div>
      </div>
      <VideoWatchDialog video={watching} onClose={() => setWatching(null)} backLabel="Voltar ao ENEM" />
    </section>
  );
}
