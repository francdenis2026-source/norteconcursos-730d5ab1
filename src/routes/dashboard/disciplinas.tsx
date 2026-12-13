import { MaterialStudyTabs } from "@/components/library/MaterialStudyTabs";
import { useQuery } from "@tanstack/react-query";
import { MaterialPractice } from "@/components/library/MaterialPractice";
import { materialTopic } from "@/lib/materialPractice";
import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ChevronRight,
  Atom,
  BarChart3,
  BookOpen,
  Calculator,
  Check,
  Cpu,
  FlaskConical,
  GraduationCap,
  Languages,
  PenLine,
  PlayCircle,
  Sigma,
  Target,
  Timer,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { PageHero, LockedState, type HeroImage } from "@/components/dashboard/PageHero";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthStatus } from "@/hooks/useDashboard";
import { supabase } from "@/integrations/supabase/client";
import { fetchAllRows } from "@/lib/catalog";
import { ACTIVE_STUDY_EDITION_EVENT, readActiveStudyEdition, type ActiveStudyEdition } from "@/lib/activeStudyEdition";
import { readSlugs, useStudyMaterial, useStudyMaterialList } from "@/lib/studyMaterials";
import {
  doneStudyIds,
  editalProgressId,
  ensureStudyProgress,
  isStudyDone,
  markStudied,
  subscribeStudyProgress,
  unmarkStudied,
} from "@/lib/studyProgress";
import { TRACKS } from "@/data/tracks";
import { youtubePlaylistUrl } from "@/data/mediaCatalog";
import { useMediaCatalog } from "@/lib/mediaStore";
import { disciplineBridge, subjectGuideFor, subjectGuideUrl } from "@/lib/materialAreas";
import {
  disciplineCards,
  disciplineGroup,
  sameDiscipline,
  materialsOf,
  playlistsOf,
  tracksOf,
  type DisciplineCard,
} from "@/lib/disciplineHub";
import { disciplinePracticeSearch } from "@/lib/practiceLink";
import { canonicalSubject } from "@/lib/subjects";
import type { SubjectIcon } from "@/lib/materialHub";
import "@/styles/study-area-compact.css";
import { disciplineTheme } from "@/lib/disciplineTheme";
import { useSmartBack } from "@/components/dashboard/SmartBackLink";
import { ACRE_DISCIPLINE, AcreRealityArea } from "@/components/dashboard/AcreRealityArea";
import "@/styles/discipline-experience.css";
import "@/styles/material-reader-full.css";
import { AreaHint } from "@/components/ui/area-hint";
import { LegalMapExplorer } from "@/components/dashboard/LegalMapExplorer";
import { legalMapFor } from "@/data/legalMaps";

export const Route = createFileRoute("/dashboard/disciplinas")({
  component: DisciplinesPage,
  validateSearch: (s: Record<string, unknown>): { d?: string | undefined; eixo?: string | undefined } => ({
    d: typeof s["d"] === "string" && s["d"].trim() ? s["d"] : undefined,
    eixo: typeof s["eixo"] === "string" && s["eixo"].trim() ? s["eixo"] : undefined,
  }),
  head: () => ({ meta: [{ title: "Disciplinas | Norte Concurso" }] }),
});

const ICONS: Record<SubjectIcon, LucideIcon> = {
  portugues: PenLine,
  matematica: Calculator,
  logica: Sigma,
  informatica: Cpu,
  quimica: FlaskConical,
  fisica: Atom,
  estatistica: BarChart3,
  contabilidade: Wallet,
  ingles: Languages,
  geral: BookOpen,
};
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
type SyllabusTopic = { id: string; discipline: string; topic_text: string; topic_order: number | null };

function subjectKey(name: string) {
  const value = canonicalSubject(name).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  if (value.includes("portugues") || value.includes("redacao")) return "portugues";
  if (value.includes("matematica")) return "matematica";
  if (value.includes("raciocinio") || value.includes("logica")) return "logica";
  if (value.includes("informatica") || value.includes("comput")) return "informatica";
  if (value.includes("quimica")) return "quimica";
  if (value.includes("fisica")) return "fisica";
  if (value.includes("estatistica")) return "estatistica";
  if (value.includes("contabilidade")) return "contabilidade";
  if (value.includes("ingles")) return "ingles";
  return "geral";
}

function disciplinePresentation(name: string): { key: string; image: HeroImage; description: string } {
  const key = subjectKey(name);
  const images: Record<string, HeroImage> = {
    portugues: "study-desk",
    matematica: "toolkit",
    logica: "command-room",
    informatica: "dashboard",
    quimica: "field-map",
    fisica: "field-map",
    estatistica: "dashboard",
    contabilidade: "exam-hall",
    ingles: "careers-team",
    geral: "journey",
  };
  const descriptions: Record<string, string> = {
    portugues: "Interpretação, gramática e leitura estratégica para resolver questões com segurança.",
    matematica: "Conceitos, cálculos e resolução de problemas com prática progressiva.",
    logica: "Raciocínio estruturado, padrões e estratégias para ganhar precisão nas questões.",
    informatica: "Conceitos digitais, sistemas e tecnologia organizados para a prova.",
    quimica: "Fundamentos, relações e aplicações organizados por assunto.",
    fisica: "Princípios, fórmulas e interpretação de fenômenos com aplicação prática.",
    estatistica: "Leitura de dados, medidas e interpretação de resultados.",
    contabilidade: "Conceitos, demonstrações e lançamentos com foco na resolução de questões.",
    ingles: "Vocabulário, leitura e compreensão de textos voltados para concursos.",
    geral: "Materiais, trilhas e prática organizados para sua preparação.",
  };
  return { key, image: images[key] ?? "study-desk", description: descriptions[key] ?? descriptions["geral"]! };
}

const doneLessons = (userId: string, slug: string) =>
  doneStudyIds(ensureStudyProgress(userId), `trilha:${slug}:`).size;

function DisciplinesPage() {
  const { user, isLoading } = useAuthStatus();
  const signedIn = !!user && user.id !== "demo-user";
  const initialSearch = Route.useSearch();
  const navigate = Route.useNavigate();
  const [d, setD] = React.useState(initialSearch.d);
  const [eixo, setEixo] = React.useState(initialSearch.eixo);
  // Mantém disciplina/eixo na URL para permitir recarregar, compartilhar e recuperar a área aberta.
  const smartBack = useSmartBack();
  // Voltar de verdade (tela de onde o aluno veio); sem histórico, abre o hub de materiais.
  const toHub = React.useCallback(() => {
    if (!smartBack()) void navigate({ to: "/dashboard/material", hash: "hub-subjects", replace: true });
  }, [navigate, smartBack]);
  const { data, isPending } = useStudyMaterialList(signedIn);
  const materials = data ?? [];
  const { catalog } = useMediaCatalog();
  const cards = React.useMemo(() => disciplineCards(materials, TRACKS, catalog.playlists), [materials, catalog.playlists]);
  if (!isLoading && !signedIn)
    return (
      <LockedState
        image="study-desk"
        title={
          <>
            <em>Disciplinas</em> para concursos
          </>
        }
        description="Entre na sua conta para estudar por disciplina."
      />
    );
  // Compara pelo nome canônico: a disciplina clicada sempre bate com seu cartão, mesmo que o
  // parâmetro "d" chegue com variação de acento, maiúscula ou nome alternativo da mesma matéria.
  const current = d
    ? (cards.find((card) => card.name === d) ??
      cards.find((card) => card.name === disciplineGroup(d)))
    : undefined;
  if (d === ACRE_DISCIPLINE)
    return (
      <AcreRealityArea
        axisId={eixo}
        onExit={() => {
          setEixo(undefined);
          toHub();
        }}
        onAxisChange={setEixo}
      />
    );
  return current ? (
    <DisciplineDetail
      key={current.name}
      card={current}
      materials={materials}
      onBack={toHub}
    />
  ) : (
    <HubRedirect loading={isPending && signedIn} go={toHub} />
  );
}

/** A lista de disciplinas é única: fica no hub de Materiais. Esta rota só abre uma disciplina específica. */
function HubRedirect({ loading, go }: { loading: boolean; go: () => void }) {
  React.useEffect(() => {
    if (!loading) go();
  }, [loading, go]);
  return (
    <div className="flex h-64 items-center justify-center">
      <Skeleton className="h-24 w-full max-w-md rounded-2xl" />
    </div>
  );
}

function DisciplineDetail({
  card,
  materials,
  onBack,
}: {
  card: DisciplineCard;
  materials: Parameters<typeof materialsOf>[1];
  onBack: () => void;
}) {
  const { user } = useAuthStatus();
  const [practiceTopic, setPracticeTopic] = React.useState("");
  const Icon = ICONS[card.icon];
  const presentation = disciplinePresentation(card.name);
  const items = materialsOf(card.name, materials as never) as typeof materials;
  const tracks = tracksOf(card.name, TRACKS);
  const { catalog } = useMediaCatalog();
  const playlists = playlistsOf(card.name, catalog.playlists);
  const bridge = disciplineBridge(card.name);
  const guide = subjectGuideFor(card.name);
  const [read, setRead] = React.useState<Set<string>>(new Set());
  const [activeEdition, setActiveEdition] = React.useState<ActiveStudyEdition | null>(null);
  const [completedTopics, setCompletedTopics] = React.useState<Record<string, boolean>>({});
  React.useEffect(() => setRead(readSlugs()), []);
  React.useEffect(() => {
    const sync = () => setActiveEdition(readActiveStudyEdition(user?.id));
    sync();
    window.addEventListener(ACTIVE_STUDY_EDITION_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(ACTIVE_STUDY_EDITION_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [user?.id]);
  const activeEditionId = activeEdition?.id;
  const syllabusQuery = useQuery({
    queryKey: ["active-syllabus-topics", activeEditionId],
    enabled: !!activeEditionId,
    queryFn: () =>
      fetchAllRows<SyllabusTopic>((from, to) =>
        supabase
          .from("syllabus_topics")
          .select("id,discipline,topic_text,topic_order")
          .eq("edition_id", activeEditionId!)
          .eq("content_status", "current")
          .order("topic_order", { ascending: true })
          .order("id", { ascending: true })
          .range(from, to),
      ),
  });
  const syllabusTopics = (syllabusQuery.data ?? []).filter(
    (topic) => sameDiscipline(topic.discipline, card.name),
  );
  // Progresso único por usuário: mesma fonte do edital geral (a chave antiga
  // `norte-edital-progress:<userId>:<editionId>` é migrada, não mais escrita).
  React.useEffect(() => {
    if (!activeEditionId) {
      setCompletedTopics({});
      return;
    }
    const sync = () => {
      const state = ensureStudyProgress(user?.id ?? "guest");
      const prefix = `edital:${activeEditionId}:`;
      const next: Record<string, boolean> = {};
      for (const id of Object.keys(state.items))
        if (id.startsWith(prefix) && isStudyDone(state, id)) next[id.slice(prefix.length)] = true;
      setCompletedTopics(next);
    };
    sync();
    return subscribeStudyProgress(sync);
  }, [activeEditionId, user?.id]);
  const toggleSyllabusTopic = (topicId: string) => {
    if (!activeEditionId) return;
    const done = !completedTopics[topicId];
    if (done) markStudied(user?.id ?? "guest", editalProgressId(activeEditionId, topicId), "disciplinas");
    else unmarkStudied(user?.id ?? "guest", editalProgressId(activeEditionId, topicId), "disciplinas");
    setCompletedTopics((current) => ({ ...current, [topicId]: done }));
  };
  return (
    <div
      className="discipline-workspace discipline-workspace--detail space-y-4 pb-8"
      data-subject={presentation.key}
      style={
        presentation.key === "geral"
          ? ({ "--discipline-accent": disciplineTheme(card.name).tone } as React.CSSProperties)
          : undefined
      }
    >
      <button type="button" onClick={onBack} className="discipline-back">
        <ArrowLeft aria-hidden="true" size={16} /> Todas as disciplinas
      </button>
      <PageHero
        image={presentation.image}
        size="sm"
        kicker="Sua área de estudo"
        icon={Icon}
        title={<>{card.name}</>}
        description={presentation.description}
        actions={
          <Link
            to="/dashboard/question-trainer"
            search={disciplinePracticeSearch(card.name) as never}
            className="discipline-practice"
          >
            <Target aria-hidden="true" size={18} /> Praticar com questões
          </Link>
        }
      >
        <div className="discipline-hero-meta" aria-label="Conteúdo disponível nesta disciplina">
          <Link to="/dashboard/study-room" search={{ subject: card.name } as never}>
            <Timer aria-hidden="true" /> Estudar com cronômetro
          </Link>
          {card.materials > 0 && <span><BookOpen aria-hidden="true" /> {plural(card.materials, "material", "materiais")}</span>}
          {card.lessons > 0 && <span><GraduationCap aria-hidden="true" /> {plural(card.lessons, "aula na trilha", "aulas na trilha")}</span>}
          {card.videos > 0 && <span><PlayCircle aria-hidden="true" /> {plural(card.videos, "playlist de videoaulas", "playlists de videoaulas")}</span>}
          {guide && <a href={subjectGuideUrl(guide.id)}><BookOpen aria-hidden="true" /> Guia na Biblioteca · {guide.lessons} aulas</a>}
          {bridge?.guideRoute && <Link to={bridge.guideRoute as never}><GraduationCap aria-hidden="true" /> Guia interativo PC-AC</Link>}
          {bridge?.estudoArea && <Link to="/dashboard/estudo-pc-acre" search={{ area: bridge.estudoArea } as never}><Target aria-hidden="true" /> Teoria e questões no Estudo PC-AC</Link>}
        </div>
      </PageHero>

      <DisciplineSyllabusPanel
        edition={activeEdition}
        loading={syllabusQuery.isLoading}
        topics={syllabusTopics}
        completed={completedTopics}
        onToggle={toggleSyllabusTopic}
      />

      {(() => {
        const legalMap = legalMapFor(canonicalSubject(card.name));
        return legalMap ? <LegalMapExplorer key={legalMap.id} map={legalMap} /> : null;
      })()}

      <MaterialStudyTabs
        key={card.name}
        textLabel="Materiais"
        explanationLabel="Roteiro e vídeos"
        practiceLabel="Praticar"
        text={
          <>
            {" "}
            <section aria-labelledby="d-materials" className="space-y-3">
              <h2 id="d-materials" className="discipline-h">
                <BookOpen aria-hidden="true" size={20} /> Materiais de estudo
              </h2>
              {items.length === 0 ? (
                <p className="discipline-none">
                  Ainda não há material de texto desta disciplina na Biblioteca.
                  {bridge?.guideRoute || bridge?.estudoArea
                    ? " A teoria dela está no guia interativo e no Estudo PC-AC, nos atalhos acima."
                    : ""}
                </p>
              ) : (
                <ul className="grid gap-3 sm:grid-cols-2">
                  {items.map((item) => {
                    const m = item as unknown as {
                      slug: string;
                      title: string;
                      topic_label: string;
                    };
                    return (
                      <li key={m.slug}>
                        <Link
                          to="/dashboard/library/$slug"
                          params={{ slug: m.slug }}
                          className="material-card"
                        >
                          <span className="material-card__icon" data-tone="subject" data-subject={presentation.key}>
                            {read.has(m.slug) ? (
                              <Check aria-hidden="true" />
                            ) : (
                              <BookOpen aria-hidden="true" />
                            )}
                          </span>
                          <span className="material-card__body">
                            <strong>{m.title}</strong>
                            <span>
                              {m.topic_label}
                              {read.has(m.slug) ? " · lido" : ""}
                            </span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          </>
        }
        explanation={
          <>
            {" "}
            <section aria-labelledby="d-track" className="space-y-3">
              <h2 id="d-track" className="discipline-h">
                <GraduationCap aria-hidden="true" size={20} /> Roteiro de estudo
              </h2>
              {tracks.length === 0 ? (
                <p className="discipline-none">O roteiro desta disciplina está em preparação.</p>
              ) : (
                <ul className="grid gap-3 sm:grid-cols-2">
                  {tracks.map((track) => {
                    const done = doneLessons(user?.id ?? "guest", track.slug);
                    return (
                      <li key={track.slug}>
                        <Link
                          to="/dashboard/trilhas"
                          search={{ t: track.slug }}
                          className="material-card"
                        >
                          <span className="material-card__icon" data-tone="more" data-subject={presentation.key}>
                            <GraduationCap aria-hidden="true" />
                          </span>
                          <span className="material-card__body">
                            <strong>{track.title}</strong>
                            <span>
                              {plural(track.lessons.length, "aula", "aulas")}
                              {done > 0 ? ` · ${done} concluída${done === 1 ? "" : "s"}` : ""}
                            </span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
            <section aria-labelledby="d-videos" className="space-y-3">
              <h2 id="d-videos" className="discipline-h">
                <PlayCircle aria-hidden="true" size={20} /> Videoaulas
              </h2>
              {playlists.length === 0 ? (
                <p className="discipline-none">
                  As videoaulas desta disciplina estão em preparação.
                </p>
              ) : (
                <ul className="grid gap-3 sm:grid-cols-2">
                  {playlists.map((list) => (
                    <li key={list.id}>
                      <Link to="/dashboard/media" className="material-card">
                        <span className="material-card__icon" data-tone="law" data-subject={presentation.key}>
                          <PlayCircle aria-hidden="true" />
                        </span>
                        <span className="material-card__body">
                          <strong>{list.title}</strong>
                          <span>Abrir na Central de mídia</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {playlists.length > 0 && (
                <p className="text-xs text-muted-foreground">
                  Playlists gratuitas e públicas de terceiros; os direitos são dos autores dos
                  canais.{" "}
                  <a
                    href={youtubePlaylistUrl(playlists[0]!.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    Ver a primeira no YouTube
                  </a>
                  .
                </p>
              )}
            </section>
          </>
        }
        practice={
          <>
            <label className="block text-sm font-semibold">
              Assunto
              <select
                className="mt-2 min-h-11 w-full rounded-xl border bg-background px-3"
                value={practiceTopic}
                onChange={(e) => setPracticeTopic(e.target.value)}
              >
                <option value="">Toda a disciplina</option>
                {[
                  ...new Set([
                    ...items
                      .map((m) => (m as { topic_label?: string }).topic_label)
                      .filter((x): x is string => !!x),
                    ...tracks.flatMap((t) => t.lessons.map((l) => l.title)),
                  ]),
                ].map((label) => (
                  <option key={label} value={label}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            {user && (
              <DisciplinePracticePanel
                key={`${card.name}:${practiceTopic}`}
                userId={user.id}
                subject={card.name}
                topic={practiceTopic}
                items={items}
              />
            )}
          </>
        }
      />
    </div>
  );
}


function DisciplineSyllabusPanel({
  edition,
  loading,
  topics,
  completed,
  onToggle,
}: {
  edition: ActiveStudyEdition | null;
  loading: boolean;
  topics: SyllabusTopic[];
  completed: Record<string, boolean>;
  onToggle: (topicId: string) => void;
}) {
  if (!edition) {
    // Sem edição ativa: o concurso do aluno é escolhido em "Meu concurso" (PC-AC); aqui só um atalho discreto.
    return (
      <Link to="/dashboard/pc-acre-edital" search={{ view: "digital" } as never} className="discipline-edital-strip">
        <span className="discipline-edital-strip__tag">Edital PC-AC</span>
        <span>Ver o que o edital cobra desta disciplina</span>
        <ChevronRight aria-hidden="true" size={15} />
      </Link>
    );
  }

  const completedCount = topics.filter((topic) => completed[topic.id]).length;
  const percent = topics.length ? Math.round((completedCount / topics.length) * 100) : 0;
  const pending = topics.filter((topic) => !completed[topic.id]);
  const visibleTopics = (pending.length ? pending : topics).slice(0, 4);

  return (
    <section className="discipline-edital-panel" aria-label="Progresso desta disciplina no edital ativo">
      <header className="discipline-edital-panel__header">
        <div className="discipline-edital-panel__identity">
          <span className="discipline-edital-panel__eyebrow">EDITAL ATIVO</span>
          <strong>{edition.contestName} · {edition.year}</strong>
          <span>{edition.roleName} · {topics.length} {topics.length === 1 ? "assunto" : "assuntos"} nesta disciplina</span>
        </div>
        <div className="discipline-edital-panel__score">
          <strong>{percent}%</strong>
          <span>{completedCount} de {topics.length} concluídos</span>
        </div>
      </header>
      <div className="discipline-edital-panel__progress" role="progressbar" aria-label="Progresso dos assuntos desta disciplina" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-valuetext={percent + "% concluído"}>
        <span style={{ width: percent + "%" }} />
      </div>
      {loading ? (
        <p className="discipline-edital-panel__empty">Carregando os assuntos do edital…</p>
      ) : topics.length ? (
        <ul className="discipline-edital-panel__topics">
          {visibleTopics.map((topic) => (
            <li key={topic.id}>
              <label>
                <input
                  type="checkbox"
                  checked={!!completed[topic.id]}
                  onChange={() => onToggle(topic.id)}
                  aria-label={(completed[topic.id] ? "Marcar como pendente: " : "Marcar como concluído: ") + topic.topic_text}
                />
                <span>{topic.topic_text}</span>
              </label>
              <AreaHint side="left" description="Abrir o assunto.">
              <Link
                to="/dashboard/edital/$topicId"
                params={{ topicId: topic.id }}
                aria-label={"Abrir assunto: " + topic.topic_text}
              >
                <ChevronRight aria-hidden="true" size={17} />
              </Link>
              </AreaHint>
            </li>
          ))}
        </ul>
      ) : (
        <p className="discipline-edital-panel__empty">
          Esta disciplina não possui assuntos publicados nesta edição. Consulte o programa completo para conferir a estrutura do edital.
        </p>
      )}
      <footer className="discipline-edital-panel__footer">
        <Link to="/dashboard/edital" search={{ edition: edition.id }}>
          Ver edital completo <ChevronRight aria-hidden="true" size={15} />
        </Link>
        {topics.length > 0 && <span>{topics.length - completedCount} pendentes</span>}
      </footer>
    </section>
  );
}

function DisciplinePracticePanel({
  userId,
  subject,
  topic,
  items,
}: {
  userId: string;
  subject: string;
  topic: string;
  items: Parameters<typeof materialsOf>[1];
}) {
  const selected = topic
    ? items.find((item) => {
        const label = (item as { topic_label?: string }).topic_label;
        return (
          label &&
          (label === topic || materialTopic(subject, label) === materialTopic(subject, topic))
        );
      })
    : items[0];
  const material = useStudyMaterial(selected?.slug ?? "", !!selected);
  return (
    <MaterialPractice
      userId={userId}
      materialId={material.data?.id}
      label={topic || subject}
      scope={{ subject, ...(topic ? { topic: materialTopic(subject, topic) } : {}) }}
      authoredKey={selected?.slug ?? subject}
      authoredQuiz={material.data?.quiz ?? []}
      authoredReview={material.data?.practice_review}
    />
  );
}
