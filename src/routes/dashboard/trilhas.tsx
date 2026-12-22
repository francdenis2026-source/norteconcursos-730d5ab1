import { RailHead, useRail } from "@/components/library/RailHead";
import { SmartBackLink } from "@/components/dashboard/SmartBackLink";
import { MaterialStudyTabs } from "@/components/library/MaterialStudyTabs";
import { MaterialPractice } from "@/components/library/MaterialPractice";
import { materialPracticeSearch, materialTopic } from "@/lib/materialPractice";
import React from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  BookOpenText,
  Brain,
  Building2,
  Calculator,
  ChartColumn,
  Check,
  ChevronDown,
  ChevronRight,
  Circle,
  CircleAlert,
  CircleCheck,
  FlaskConical,
  HeartHandshake,
  Landmark,
  Languages,
  Library,
  Lightbulb,
  ListChecks,
  Monitor,
  PenLine,
  Percent,
  RotateCcw,
  Search,
  Table2,
  Target,
  X,
  type LucideIcon,
} from "lucide-react";
import "@/styles/library-explorer.css";
import "@/styles/study-route.css";
import { GlossaryText } from "@/components/library/GlossaryText";
import type { GlossaryEntry } from "@/lib/glossary";
import { TRACKS, type Track, type TrackLesson } from "@/data/tracks";
import { useFocusMode } from "@/hooks/useFocusMode";
import { toolsAreaFor } from "@/components/study/StudyTools";
import { TRACK_SUBJECT } from "@/lib/practiceLink";
import { useAuthStatus } from "@/hooks/useDashboard";
import { useStudyMaterialList, type StudyMaterialSummary } from "@/lib/studyMaterials";
import {
  doneStudyIds,
  ensureStudyProgress,
  markStudied,
  trackLessonProgressId,
  unmarkStudied,
} from "@/lib/studyProgress";
import {
  materialsForTrackLesson,
  isIntegratedTrackLesson,
  TRACK_MATERIALS,
} from "@/lib/trackMaterials";
import { ContentSearchResults } from "@/components/library/ContentSearchResults";

export const Route = createFileRoute("/dashboard/trilhas")({
  component: TracksPage,
  validateSearch: (
    s: Record<string, unknown>,
  ): { t?: string | undefined; l?: string | undefined } => ({
    t: typeof s["t"] === "string" ? s["t"] : undefined,
    l: typeof s["l"] === "string" ? s["l"] : undefined,
  }),
  head: () => ({ meta: [{ title: "Roteiro de estudo | Norte Concursos" }] }),
});

// Progresso único por usuário (antes: `trilha-feitas:<slug>`, sem usuário —
// vazava entre contas; a migração reivindica a chave antiga p/ o 1º usuário).
function loadDone(userId: string, slug: string): string[] {
  const prefix = `trilha:${slug}:`;
  return [...doneStudyIds(ensureStudyProgress(userId), prefix)].map((id) =>
    id.slice(prefix.length),
  );
}
function saveDone(userId: string, slug: string, ids: string[]) {
  const before = new Set(loadDone(userId, slug));
  for (const id of ids)
    if (!before.has(id)) markStudied(userId, trackLessonProgressId(slug, id), "trilhas");
  for (const id of before)
    if (!ids.includes(id)) unmarkStudied(userId, trackLessonProgressId(slug, id), "trilhas");
}

/** Uma afirmação por vez: responde, lê o porquê e segue. */
function Quiz({ lesson }: { lesson: TrackLesson }) {
  const [answers, setAnswers] = React.useState<Record<number, boolean>>({});
  const [i, setI] = React.useState(0);
  const total = lesson.quiz.length;
  const item = lesson.quiz[i];
  const right = lesson.quiz.filter((q, n) => answers[n] === q.a).length;
  const picked = answers[i];
  return (
    <section aria-label="Teste rápido" className="tr-quiz">
      <h3>
        <ListChecks aria-hidden="true" /> Certo ou errado?
      </h3>
      <div className="tr-quiz__dots">
        {lesson.quiz.map((q, n) => (
          <button
            key={q.q}
            type="button"
            aria-label={`Item ${n + 1}${answers[n] === undefined ? "" : answers[n] === q.a ? ", acertou" : ", errou"}`}
            aria-current={n === i ? "step" : undefined}
            data-r={answers[n] === undefined ? undefined : answers[n] === q.a ? "ok" : "no"}
            onClick={() => setI(n)}
          >
            {n + 1}
          </button>
        ))}
      </div>
      {item ? (
        <>
          <p className="tr-quiz__q">{item.q}</p>
          <div className="tr-quiz__opts">
            {([true, false] as const).map((v) => (
              <button
                key={String(v)}
                type="button"
                disabled={picked !== undefined}
                aria-pressed={picked === v}
                data-r={picked === undefined ? undefined : v === item.a ? "ok" : picked === v ? "no" : undefined}
                onClick={() => setAnswers((s) => ({ ...s, [i]: v }))}
              >
                {v ? <Check aria-hidden="true" /> : <X aria-hidden="true" />} {v ? "Certo" : "Errado"}
              </button>
            ))}
          </div>
          {picked !== undefined && (
            <div className="tr-quiz__why" role="status">
              <p>
                <b>{picked === item.a ? "Você acertou." : `A afirmação está ${item.a ? "certa" : "errada"}.`}</b> {item.why}
              </p>
              <button type="button" className="lx-go" onClick={() => setI((n) => n + 1)}>
                {i < total - 1 ? "Próxima afirmação" : "Ver resultado"} <ArrowRight aria-hidden="true" />
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="tr-quiz__why" role="status">
          <p>
            <b>
              {right} de {total} certas.
            </b>{" "}
            {right === total ? "Assunto dominado: siga para as questões de prova." : "Releia a explicação dos itens em vermelho e refaça."}
          </p>
          <button
            type="button"
            className="lx-tool"
            onClick={() => {
              setAnswers({});
              setI(0);
            }}
          >
            <RotateCcw aria-hidden="true" /> Refazer teste
          </button>
        </div>
      )}
    </section>
  );
}

/** Matérias cujo conteúdo está na Biblioteca de leis; nas demais, buscar artigos de lei não faz sentido. */
const LAW_TRACKS = new Set(["constitucional", "administrativo", "direitos-humanos"]);

const TRACK_ICON: Record<string, LucideIcon> = {
  contabilidade: Calculator,
  informatica: Monitor,
  portugues: PenLine,
  "raciocinio-logico": Brain,
  constitucional: Landmark,
  administrativo: Building2,
  "direitos-humanos": HeartHandshake,
  estatistica: ChartColumn,
  matematica: Percent,
  fisica: Atom,
  quimica: FlaskConical,
  ingles: Languages,
};

const practiceSearch = (trackSlug: string, title: string) =>
  materialPracticeSearch({
    subject: TRACK_SUBJECT[trackSlug] ?? title,
    topic: materialTopic(TRACK_SUBJECT[trackSlug] ?? title, title),
  }) as never;

/** Liga a aula ao restante da plataforma; artigos de lei só aparecem nas matérias de direito. */
function Complement({ lesson, trackSlug }: { lesson: TrackLesson; trackSlug: string }) {
  const { user } = useAuthStatus();
  const [open, setOpen] = React.useState(false);
  const isLaw = LAW_TRACKS.has(trackSlug);
  const query = lesson.title.replace(/\s*\(.*?\)\s*/g, " ").trim();
  return (
    <aside className="tr-more" aria-label="Material complementar">
      <h3>Continue neste assunto</h3>
      <ul>
        <li>
          <Link to="/dashboard/question-trainer" search={practiceSearch(trackSlug, lesson.title)}>
            <Target aria-hidden="true" />
            <span>
              <b>Questões de prova</b>
              <small>Só deste assunto</small>
            </span>
            <ChevronRight aria-hidden="true" />
          </Link>
        </li>
        <li>
          <Link to="/dashboard/dicionario" search={{ q: query } as never}>
            <BookOpenText aria-hidden="true" />
            <span>
              <b>Dicionário</b>
              <small>Significado dos termos</small>
            </span>
            <ChevronRight aria-hidden="true" />
          </Link>
        </li>
        {isLaw && (
          <li>
            <Link to="/dashboard/library" search={{ q: query, back: undefined }}>
              <Library aria-hidden="true" />
              <span>
                <b>Biblioteca de leis</b>
                <small>Texto oficial comentado</small>
              </span>
              <ChevronRight aria-hidden="true" />
            </Link>
          </li>
        )}
      </ul>
      {isLaw && user && user.id !== "demo-user" && (
        <details className="lx-fold" onToggle={(e) => setOpen(e.currentTarget.open)}>
          <summary>
            Artigos de lei que tratam disto <ChevronDown aria-hidden="true" />
          </summary>
          {open && <ContentSearchResults query={query} userId={user.id} />}
        </details>
      )}
    </aside>
  );
}

/** "Termo: explicação" vira termo em destaque, para bater o olho e lembrar. */
function splitTerm(point: string): [string | null, string] {
  const at = point.indexOf(": ");
  return at > 0 && at <= 48 ? [point.slice(0, at), point.slice(at + 2)] : [null, point];
}

type LessonProps = {
  trackSlug: string;
  materials: StudyMaterialSummary[];
  lesson: TrackLesson;
  position?: string;
  done: boolean;
  toggleDone: () => void;
  onNext?: () => void;
  onPrev?: () => void;
};

function Lesson({ trackSlug, materials, lesson, position, onNext, onPrev, done, toggleDone }: LessonProps) {
  const { user } = useAuthStatus();
  const discipline = TRACK_SUBJECT[trackSlug] ?? trackSlug;
  const seenGlossary = new Set<GlossaryEntry>();
  const linked = materialsForTrackLesson(trackSlug, lesson.id, materials);
  const integrated = linked.length > 0 && isIntegratedTrackLesson(trackSlug, lesson.id);
  const gloss = (text: string) => <GlossaryText text={text} discipline={discipline} seen={seenGlossary} />;
  return (
    <article className="tr-lesson">
      <header className="tr-head">
        {position && <small>{position}</small>}
        <h2>{lesson.title}</h2>
        <p>No edital: {lesson.edital}</p>
      </header>
      {linked.length > 0 && (
        <section className="tr-mats" data-full={integrated || undefined} aria-label={integrated ? "Materiais deste passo" : "Leituras complementares"}>
          <p>
            {integrated
              ? "Teoria, explicação e prática deste passo estão no material principal. Leia, volte aqui e marque como concluído."
              : "Leitura extra para aprofundar parte do assunto."}
          </p>
          <ul>
            {linked.map((material) => (
              <li key={material.slug}>
                <Link to="/dashboard/library/$slug" params={{ slug: material.slug }}>
                  <BookOpenText aria-hidden="true" />
                  <span>
                    <b>{material.title}</b>
                    {integrated && material.summary && <small>{material.summary}</small>}
                  </span>
                  <em>
                    Abrir material <ArrowRight aria-hidden="true" />
                  </em>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {integrated ? (
        <div className="lx-scene">
          <div>
            <p>Terminou a leitura? Teste o que ficou com questões de prova só deste assunto.</p>
            <Link to="/dashboard/question-trainer" search={practiceSearch(trackSlug, lesson.title)}>
              <Target aria-hidden="true" /> Treinar questões
            </Link>
          </div>
        </div>
      ) : (
        <div className="tr-tabs">
          <MaterialStudyTabs
            key={`${trackSlug}:${lesson.id}`}
            textLabel="Teoria"
            explanationLabel="Explicação e exemplo"
            practiceLabel="Praticar"
            text={
              <div className="tr-cols">
                <section className="tr-points">
                  <h3>Conteúdo do assunto</h3>
                  <ul>
                    {lesson.pontos.map((p) => {
                      const [term, rest] = splitTerm(p);
                      return (
                        <li key={p}>
                          {term && <b>{gloss(term)}</b>}
                          <span>{gloss(rest)}</span>
                        </li>
                      );
                    })}
                  </ul>
                </section>
                <Complement lesson={lesson} trackSlug={trackSlug} />
              </div>
            }
            explanation={
              <div className="tr-explain">
                <section>
                  <h3>
                    <Lightbulb aria-hidden="true" /> O que é
                  </h3>
                  <p>{gloss(lesson.simples)}</p>
                </section>
                <section>
                  <h3>
                    <Table2 aria-hidden="true" /> Exemplo prático
                  </h3>
                  <p>{gloss(lesson.exemplo)}</p>
                </section>
                <section data-wide="">
                  <h3>
                    <CircleAlert aria-hidden="true" /> Onde a prova costuma pegar
                  </h3>
                  <ul>
                    {lesson.atencao.map((p) => (
                      <li key={p}>{gloss(p)}</li>
                    ))}
                  </ul>
                </section>
              </div>
            }
            practice={
              <div className="tr-cols" data-even="">
                <Quiz lesson={lesson} key={`q-${lesson.id}`} />
                {user && (
                  <MaterialPractice
                    key={`${trackSlug}:${lesson.id}`}
                    userId={user.id}
                    authoredQuiz={lesson.quiz}
                    authoredKey={`${trackSlug}:${lesson.id}`}
                    label={lesson.title}
                    scope={{
                      subject: TRACK_SUBJECT[trackSlug] ?? trackSlug,
                      topic: materialTopic(TRACK_SUBJECT[trackSlug] ?? trackSlug, lesson.title),
                    }}
                  />
                )}
              </div>
            }
          />
        </div>
      )}
      <footer className="tr-foot">
        <button type="button" className={done ? "lx-tool" : "lx-go"} aria-pressed={done} onClick={toggleDone}>
          <CircleCheck aria-hidden="true" /> {done ? "Aula concluída" : "Marcar como concluída"}
        </button>
        <span>
          <button type="button" className="lx-tool" disabled={!onPrev} onClick={onPrev}>
            <ArrowLeft aria-hidden="true" /> Anterior
          </button>
          <button type="button" className="lx-tool" disabled={!onNext} onClick={onNext}>
            Próxima <ArrowRight aria-hidden="true" />
          </button>
        </span>
      </footer>
    </article>
  );
}

const plain = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

function TracksPage() {
  const initialSearch = Route.useSearch();
  const { user } = useAuthStatus();
  const signedIn = !!user && user.id !== "demo-user";
  const catalog = useStudyMaterialList(signedIn);
  const navigate = useNavigate({ from: "/dashboard/trilhas" });
  const [t, setT] = React.useState(initialSearch.t);
  const [l, setL] = React.useState(initialSearch.l);
  // Trocar de aula ou de trilha não deve escrever na URL; o parâmetro inicial
  // (vindo de um link) é lido uma vez e removido da barra de endereço.
  React.useEffect(() => {
    if (initialSearch.t || initialSearch.l) void navigate({ search: {}, replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só na montagem
  }, []);
  const rail = useRail("trilhas");
  const [step, setStep] = React.useState<"rail" | "detail">(initialSearch.l ? "detail" : "rail");
  const [picking, setPicking] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [folds, setFolds] = React.useState<Record<string, boolean>>({});
  const track: Track = TRACKS.find((x) => x.slug === t) ?? TRACKS[0]!;
  const owner = user?.id ?? "guest";
  const [done, setDone] = React.useState<string[]>([]);
  React.useEffect(() => setDone(loadDone(owner, track.slug)), [track.slug, owner]);
  const doneCount = track.lessons.filter((x) => done.includes(x.id)).length;
  // Sem aula escolhida, abre a primeira que falta estudar.
  const chosen = track.lessons.findIndex((x) => x.id === l);
  const index = Math.max(0, chosen >= 0 ? chosen : track.lessons.findIndex((x) => !done.includes(x.id)));
  const lesson = track.lessons[index]!;
  const open = (slug: string, id: string | undefined) => {
    setT(slug);
    setL(id);
    setQuery("");
    setPicking(false);
  };
  const go = (i: number) => {
    open(track.slug, track.lessons[i]!.id);
    setStep("detail");
  };
  const toggle = () => {
    const next = done.includes(lesson.id)
      ? done.filter((x) => x !== lesson.id)
      : [...done, lesson.id];
    setL(lesson.id);
    setDone(next);
    saveDone(owner, track.slug, next);
  };
  const fm = useFocusMode();
  const groups = [...new Set(track.lessons.map((x) => x.group))];
  const pct = Math.round((doneCount / track.lessons.length) * 100);
  const needle = plain(query.trim());
  const found =
    needle.length < 2
      ? null
      : TRACKS.flatMap((x) =>
          x.lessons
            .filter((y) => plain(`${y.title} ${y.group} ${y.edital}`).includes(needle))
            .map((y) => ({ track: x, lesson: y })),
        );
  const TrackIcon = TRACK_ICON[track.slug] ?? BookOpenText;
  const law = LAW_TRACKS.has(track.slug);
  const lessonView =
    signedIn && catalog.isPending ? (
      <div className="lx-wait" role="status" aria-label="Carregando materiais do roteiro">
        <i />
        <i />
        <i />
      </div>
    ) : catalog.isError && TRACK_MATERIALS[track.slug]?.[lesson.id] ? (
      <section className="lx-none" role="alert">
        <CircleAlert aria-hidden="true" />
        <h2>O material deste passo não carregou</h2>
        <p>Confira sua conexão e tente de novo. Suas marcações continuam salvas.</p>
        <button type="button" className="lx-go" onClick={() => void catalog.refetch()}>
          <RotateCcw aria-hidden="true" /> Tentar novamente
        </button>
      </section>
    ) : (
      <Lesson
        trackSlug={track.slug}
        materials={catalog.data ?? []}
        key={lesson.id}
        lesson={lesson}
        position={`Aula ${index + 1} de ${track.lessons.length} de ${track.title}`}
        done={done.includes(lesson.id)}
        toggleDone={toggle}
        {...(index < track.lessons.length - 1 ? { onNext: () => go(index + 1) } : {})}
        {...(index > 0 ? { onPrev: () => go(index - 1) } : {})}
      />
    );
  return (
    <div className={fm.focus ? fm.containerClass : undefined}>
      {fm.bar({
        kicker: track.title,
        title: lesson.title,
        position: `aula ${index + 1} de ${track.lessons.length}`,
        progress: pct,
        onPrev: index > 0 ? () => go(index - 1) : undefined,
        onNext: index < track.lessons.length - 1 ? () => go(index + 1) : undefined,
        prevLabel: "Aula anterior",
        nextLabel: "Próxima aula",
        tools: toolsAreaFor(track.title),
        notesKey: `curso:${track.slug}`,
        extra: (
          <Link
            to="/dashboard/question-trainer"
            search={practiceSearch(track.slug, lesson.title)}
            className="flex items-center gap-1 rounded-lg bg-emerald-400 px-3 py-2 text-sm font-bold text-emerald-950 hover:bg-emerald-300"
          >
            Questões
          </Link>
        ),
      })}
      <section className="lx tr" data-step={step} data-rail={rail.mini && !fm.focus ? "shut" : undefined} data-focus={fm.focus || undefined} aria-label="Roteiro de estudo">
        {!fm.focus && (
          <header className="lx-bar">
            <h1>Roteiro de estudo</h1>
            <label className="lx-find">
              <Search aria-hidden="true" />
              <input
                type="search"
                value={query}
                placeholder="Buscar aula"
                aria-label="Buscar aula em todas as disciplinas"
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (rail.mini) rail.toggle();
                  setStep("rail");
                }}
              />
              {query && (
                <button type="button" aria-label="Limpar busca" onClick={() => setQuery("")}>
                  <X aria-hidden="true" />
                </button>
              )}
            </label>
            <span className="tr-timer">{fm.button}</span>
          </header>
        )}
        <div className="lx-body">
          {!fm.focus && (
            <aside className="lx-rail" aria-label="Aulas da trilha">
              <RailHead title="Aulas" mini={rail.mini} onToggle={rail.toggle} />
              {!found && (
                <button type="button" className="tr-subject" aria-expanded={picking} onClick={() => setPicking((v) => !v)}>
                  <TrackIcon aria-hidden="true" />
                  <span>
                    <b>{track.title}</b>
                    <small>{picking ? "Escolha a disciplina" : "Trocar disciplina"}</small>
                  </span>
                  <ChevronDown aria-hidden="true" />
                </button>
              )}
              <div className="lx-rail__scroll">
                {found ? (
                  <section>
                    <p className="tr-found" aria-live="polite">
                      {found.length ? `${found.length} ${found.length === 1 ? "aula encontrada" : "aulas encontradas"}` : "Nenhuma aula com esse nome. Tente um termo do edital."}
                    </p>
                    <ul>
                      {found.slice(0, 40).map((x) => (
                        <li key={`${x.track.slug}:${x.lesson.id}`}>
                          <button
                            type="button"
                            onClick={() => {
                              open(x.track.slug, x.lesson.id);
                              setStep("detail");
                            }}
                          >
                            {React.createElement(TRACK_ICON[x.track.slug] ?? BookOpenText, { "aria-hidden": true })}
                            <span className="iv-topic">
                              <b>{x.lesson.title}</b>
                              <small>{x.track.title}</small>
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>
                ) : picking ? (
                  <ul>
                    {TRACKS.map((x) => (
                      <li key={x.slug}>
                        <button type="button" aria-current={x.slug === track.slug ? "true" : undefined} onClick={() => open(x.slug, undefined)}>
                          {React.createElement(TRACK_ICON[x.slug] ?? BookOpenText, { "aria-hidden": true })}
                          <span>{x.title}</span>
                          <small>
                            {loadDone(owner, x.slug).length}/{x.lessons.length}
                          </small>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  groups.map((g) => {
                    const list = track.lessons.filter((x) => x.group === g);
                    const shown = folds[`${track.slug}:${g}`] ?? (g === lesson.group || groups.length < 4);
                    return (
                      <section key={g}>
                        <button
                          type="button"
                          className="lx-rail__fold tr-fold"
                          aria-expanded={shown}
                          onClick={() => setFolds((f) => ({ ...f, [`${track.slug}:${g}`]: !shown }))}
                        >
                          <span>{g}</span>
                          <small>
                            {list.filter((x) => done.includes(x.id)).length}/{list.length}
                          </small>
                          <ChevronDown aria-hidden="true" />
                        </button>
                        {shown && (
                          <ul>
                            {list.map((x) => (
                              <li key={x.id}>
                                <button
                                  type="button"
                                  onClick={() => go(track.lessons.indexOf(x))}
                                  aria-current={x === lesson ? "true" : undefined}
                                  data-done={done.includes(x.id) || undefined}
                                >
                                  {done.includes(x.id) ? <CircleCheck aria-label="Concluída" /> : <Circle aria-hidden="true" />}
                                  <span className="iv-topic">
                                    <b>{x.title}</b>
                                  </span>
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}
                      </section>
                    );
                  })
                )}
              </div>
              <footer>
                <span className="tr-progress">
                  <b>{doneCount}</b> de {track.lessons.length} aulas concluídas
                  <i aria-hidden="true">
                    <u style={{ width: `${pct}%` }} />
                  </i>
                </span>
                <SmartBackLink
                  to={law ? "/dashboard/library" : "/dashboard/disciplinas"}
                  search={
                    (law
                      ? {
                          collection: "laws",
                          ...(track.slug !== "direitos-humanos" ? { discipline: track.title } : {}),
                        }
                      : { d: track.title }) as never
                  }
                  className="tr-back"
                >
                  <ArrowLeft aria-hidden="true" /> Materiais da disciplina
                </SmartBackLink>
                <small>{track.source}. Na dúvida, confira a norma citada.</small>
              </footer>
            </aside>
          )}
          <div className="lx-main">
            {!fm.focus && (
              <button type="button" className="lx-back" onClick={() => setStep("rail")}>
                <ArrowLeft aria-hidden="true" /> Todas as aulas de {track.discipline}
              </button>
            )}
            {lessonView}
          </div>
        </div>
      </section>
    </div>
  );
}
