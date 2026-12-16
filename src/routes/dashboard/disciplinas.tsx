import { MaterialStudyTabs } from "@/components/library/MaterialStudyTabs";
import { useQuery } from "@tanstack/react-query";
import { MaterialPractice } from "@/components/library/MaterialPractice";
import { materialTopic } from "@/lib/materialPractice";
import * as React from "react";
import { FocusSession } from "@/components/study/FocusSession";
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
import { LockedState, type HeroImage } from "@/components/dashboard/PageHero";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthStatus } from "@/hooks/useDashboard";
import { supabase } from "@/integrations/supabase/client";
import { fetchAllRows } from "@/lib/catalog";
import { ACTIVE_STUDY_EDITION_EVENT, readActiveStudyEdition, type ActiveStudyEdition } from "@/lib/activeStudyEdition";
import { readSlugs, useStudyMaterial, useStudyMaterialList, type StudyMaterialSummary } from "@/lib/studyMaterials";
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
  materials: StudyMaterialSummary[];
  onBack: () => void;
}) {
  const { user } = useAuthStatus();
  const [practiceTopic, setPracticeTopic] = React.useState("");
  const [focusOpen, setFocusOpen] = React.useState(false);
  const Icon = ICONS[card.icon];
  const presentation = disciplinePresentation(card.name);
  const items = materialsOf(card.name, materials);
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
      <header className="discipline-compact-hero" style={{"--discipline-accent":disciplineTheme(card.name).tone} as React.CSSProperties}>
        <div className="discipline-compact-title"><span className="discipline-compact-icon"><Icon aria-hidden="true" size={22}/></span><div><h1>{card.name}</h1><p>{plural(items.length,"material","materiais")} · {read.size ? items.filter(m=>read.has(m.slug)).length : 0} lidos</p></div></div>
        <div className="discipline-quick-actions">
          <a data-tone="blue" href="#foco" onClick={() => setFocusOpen(true)}><Timer aria-hidden="true"/>Sessão de foco</a>
          {bridge?.estudoArea ? <Link data-tone="violet" to="/dashboard/estudo-pc-acre" search={{area:bridge.estudoArea} as never}><GraduationCap aria-hidden="true"/>Estudo PC-AC</Link> : bridge?.guideRoute ? <Link data-tone="violet" to={bridge.guideRoute as never}><GraduationCap aria-hidden="true"/>Guia interativo</Link> : null}
          {guide && <a data-tone="green" href={subjectGuideUrl(guide.id)}><BookOpen aria-hidden="true"/>Guia da biblioteca</a>}
        </div>
      </header>

      <details id="foco" className="discipline-extra" open={focusOpen} onToggle={(e) => setFocusOpen((e.currentTarget as HTMLDetailsElement).open)}>
        <summary>Sessão de foco: cronômetro com pausas e anotações</summary>
        {focusOpen && <FocusSession subject={card.name} />}
      </details>

      <DisciplineSyllabusPanel
        edition={activeEdition}
        loading={syllabusQuery.isLoading}
        topics={syllabusTopics}
        completed={completedTopics}
        onToggle={toggleSyllabusTopic}
      />

      {(() => {
        const legalMap = legalMapFor(canonicalSubject(card.name));
        return legalMap ? <details className="discipline-extra"><summary>Mapa jurídico da disciplina</summary><LegalMapExplorer key={legalMap.id} map={legalMap} /></details> : null;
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
                <ThematicMaterials items={items} read={read} />
              )}
            </section>
          </>
        }
        explanation={
          <>
            {" "}
            <section aria-labelledby="d-track" className="discipline-resource-block space-y-2" data-tone="blue">
              <h2 id="d-track" className="discipline-h">
                <GraduationCap aria-hidden="true" size={20} /> Roteiro de estudo
              </h2>
              {tracks.length === 0 ? (
                <p className="discipline-none">O roteiro desta disciplina está em preparação.</p>
              ) : (
                <ul className="discipline-resource-grid">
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
            <section aria-labelledby="d-videos" className="discipline-resource-block space-y-2" data-tone="violet">
              <h2 id="d-videos" className="discipline-h">
                <PlayCircle aria-hidden="true" size={20} /> Videoaulas
              </h2>
              {playlists.length === 0 ? (
                <p className="discipline-none">
                  As videoaulas desta disciplina estão em preparação.
                </p>
              ) : (
                <ul className="discipline-resource-grid">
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
  items: StudyMaterialSummary[];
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

const MATERIAL_AXES: Record<string,string> = {"pcac-2026-guia-administracao-publica-01-patrimonialismo-e-separacao-publico-privado":"Modelos e reformas administrativas","pcac-2026-guia-administracao-publica-02-burocracia-e-reforma-de-1930-1938":"Modelos e reformas administrativas","pcac-2026-guia-administracao-publica-03-administracao-gerencial":"Modelos e reformas administrativas","pcac-2026-guia-administracao-publica-04-administracao-direta-indireta-e-descentralizacao":"Organização administrativa","pcac-2026-guia-administracao-publica-05-decreto-lei-n-200-1967-e-organizacao-federal":"Organização administrativa","pcac-2026-guia-administracao-publica-06-reforma-gerencial-e-controles-institucionais":"Modelos e reformas administrativas","pcac-2026-guia-analise-dados-01-fundamentos-ciclo-analitico":"Fundamentos e organização","pcac-2026-guia-analise-dados-02-tipos-fontes-organizacao":"Fundamentos e organização","pcac-2026-guia-analise-dados-03-qualidade-limpeza-padronizacao":"Cruzamento e vínculos","pcac-2026-guia-analise-dados-04-cruzamento-registros-vinculacao":"Cruzamento e vínculos","pcac-2026-guia-analise-dados-05-analise-temporal-padroes":"Análise temporal, geográfica e de comunicações","pcac-2026-guia-analise-dados-06-vinculos-comunicacoes-redes":"Análise temporal, geográfica e de comunicações","pcac-2026-guia-analise-dados-07-analise-geografica-espacial":"Análise temporal, geográfica e de comunicações","pcac-2026-guia-analise-dados-08-estatistica-outliers-hipoteses":"Métodos, relatórios e qualidade","pcac-2026-guia-analise-dados-09-relatorios-visualizacao-rastreabilidade-protecao":"Métodos, relatórios e qualidade","pcac-2026-guia-analise-dados-10-protecao-qualidade-rastreabilidade":"Métodos, relatórios e qualidade","pcac-2026-analise-dados-cruzamento-hipoteses-relatorios":"Cruzamento e vínculos","pcac-2026-analise-dados-vinculos-redes-linhas-tempo-geografia":"Análise temporal, geográfica e de comunicações","pcac-2026-guia-arquivologia-01-arquivo-e-documento-arquivistico":"Fundamentos e princípios","pcac-2026-guia-arquivologia-02-ciclo-vital-e-tres-idades":"Fundamentos e princípios","pcac-2026-guia-arquivologia-03-classificacao-ordenacao-e-protocolo":"Gestão e classificação documental","pcac-2026-guia-arquivologia-04-avaliacao-e-temporalidade":"Gestão e classificação documental","pcac-2026-guia-arquivologia-05-documentos-digitais-sigad-e-e-arq-brasil":"Documentos digitais e metadados","pcac-2026-guia-arquivologia-06-digitalizacao-acesso-e-privacidade":"Acesso e sigilo","pcac-2026-guia-arquivologia-07-proveniencia-organicidade-e-ordem-original":"Fundamentos e princípios","pcac-2026-guia-arquivologia-08-fundo-serie-especie-tipo-e-suporte":"Fundamentos e princípios","pcac-2026-guia-arquivologia-09-gestao-documental-da-producao-a-destinacao":"Gestão e classificação documental","pcac-2026-guia-arquivologia-10-digitalizacao-e-preservacao-distincoes-essenciais":"Preservação e conservação","pcac-2026-guia-arquivologia-11-acesso-sigilo-e-documentos-com-dados-pessoais":"Acesso e sigilo","pcac-2026-guia-arquivologia-12-metodos-de-arquivamento-e-recuperacao":"Gestão e classificação documental","pcac-2026-guia-arquivologia-13-acondicionamento-e-conservacao-preventiva":"Preservação e conservação","pcac-2026-guia-arquivologia-14-metadados-e-indexacao-documental":"Documentos digitais e metadados","pcac-2026-guia-arquivologia-15-autenticidade-integridade-e-versoes":"Documentos digitais e metadados","pcac-2026-guia-arquivologia-16-gestao-da-informacao-e-sigilo-arquivistico":"Acesso e sigilo","pcac-2026-arquivologia-protocolo-classificacao-avaliacao-temporalidade":"Gestão e classificação documental","acre-geografia-fisica-e-politica":"Geografia do Acre","acre-historia-formacao-territorio":"História do Acre","acre-economia-extrativismo-agropecuaria":"Economia e sociedade","acre-sociedade-povos-ambiental":"Economia e sociedade","acre-atualidades-politicas-publicas":"Atualidades","contabilidade-gabriel-rabelo-exemplos-cfc-2020-1-simulado":"Contabilidade de Custos","contabilidade-balancete-verificacao-finalidade-limitacoes":"Escrituração e regimes","pcac-2026-contabilidade-01-fundamentos-patrimonio-ativo-passivo":"Fundamentos, patrimônio e contas","pcac-2026-contabilidade-02-contas-receitas-despesas-fatos":"Fundamentos, patrimônio e contas","pcac-2026-contabilidade-03-escrituracao-partidas-dobradas":"Escrituração e regimes","pcac-2026-contabilidade-04-demonstracoes-balanco-dre-regimes":"Escrituração e regimes","pcac-2026-contabilidade-05-matematica-financeira-juros-descontos":"Matemática financeira","pcac-2026-contabilidade-06-sistema-bancario-extratos-pix-ted":"Análise financeira e bancária","pcac-2026-contabilidade-07-analise-movimentacoes-financeiras-conciliacao":"Análise financeira e bancária","pcac-2026-contabilidade-08-custos-materia-prima-rateio-departamentalizacao":"Custos e mercadorias","pcac-2026-contabilidade-17-sistema-bancario-conciliacao-extrato-razao":"Análise financeira e bancária","pcac-2026-contabilidade-09-investimentos-dividendos-mep-metodo-custo":"Ativos, passivos e mensuração","contabilidade-conceito-objeto-usuarios":"Fundamentos, patrimônio e contas","pcac-2026-contabilidade-10-impairment-goodwill-reducao-valor-recuperavel":"Ativos, passivos e mensuração","pcac-2026-contabilidade-11-estoques-mensuracao-avp-inventarios":"Ativos, passivos e mensuração","pcac-2026-contabilidade-12-moeda-estrangeira-cpc02-moeda-funcional":"Análise financeira e bancária","pcac-2026-contabilidade-13-custeio-rkw-variavel-ponto-equilibrio":"Custos e mercadorias","pcac-2026-contabilidade-14-imobilizado-depreciacao-provisoes-contingencias":"Ativos, passivos e mensuração","pcac-2026-contabilidade-15-dfc-dva-fluxos-caixa-demonstracoes":"Demonstrações contábeis","pcac-2026-contabilidade-16-patrimonio-liquido-reservas-dividendos":"Demonstrações contábeis","contabilidade-bases-de-mensuracao":"Ativos, passivos e mensuração","pcac-2026-contabilidade-18-folha-pagamento-encargos-inss-fgts":"Ativos, passivos e mensuração","contabilidade-patrimonio-equacao-fundamental":"Fundamentos, patrimônio e contas","contabilidade-atos-fatos-contabeis":"Fundamentos, patrimônio e contas","contabilidade-gabriel-rabelo-fundamentos-classificacao-2026":"Fundamentos, patrimônio e contas","contabilidade-gabriel-rabelo-exemplos-cfc-2020-2":"Exercícios resolvidos","contabilidade-contas-plano-de-contas":"Fundamentos, patrimônio e contas","contabilidade-escrituracao-partidas-dobradas-livros":"Escrituração e regimes","contabilidade-regimes-caixa-competencia":"Escrituração e regimes","contabilidade-lancamentos-operacoes-diversas":"Escrituração e regimes","contabilidade-provisoes-passivo-contingente-epcld":"Ativos, passivos e mensuração","contabilidade-provisao-ferias-regime-competencia":"Ativos, passivos e mensuração","pcac-2026-contabilidade-analise-financeira-conciliacao-fracionamento-atipicidade":"Análise financeira e bancária","contabilidade-balanco-patrimonial-estrutura":"Demonstrações contábeis","contabilidade-mercadorias-cmv-resultado-bruto":"Custos e mercadorias","contabilidade-depreciacao-amortizacao-exaustao":"Ativos, passivos e mensuração","contabilidade-patrimonio-liquido-capital-reservas":"Demonstrações contábeis","contabilidade-demonstracoes-contabeis-lei-6404":"Demonstrações contábeis","contabilidade-notas-explicativas-grande-porte-avp":"Demonstrações contábeis","administrativo-fundamentos-fontes-regime-juridico":"Fundamentos e organização","administrativo-organizacao-direta-indireta-orgaos":"Fundamentos e organização","administrativo-poderes-vinculado-discricionario-hierarquico":"Atos e poderes administrativos","administrativo-poder-de-policia-ciclo-prescricao":"Atos e poderes administrativos","administrativo-improbidade-lei-8429-reforma-14230":"Responsabilidade, improbidade e controle","administrativo-responsabilidade-civil-do-estado":"Responsabilidade, improbidade e controle","administrativo-licitacoes-lei-14133-modalidades":"Fundamentos e organização","servidores-lei-8112-posse-exercicio-vacancia-remocao":"Agentes e processo administrativo","servidores-lei-8112-pad-sindicancia-ritos-prescricao":"Agentes e processo administrativo","administrativo-atos-administrativos-requisitos-atributos":"Atos e poderes administrativos","administrativo-processo-administrativo-lei-9784":"Agentes e processo administrativo","administrativo-controle-da-administracao-publica":"Responsabilidade, improbidade e controle","administrativo-contratos-administrativos-lei-14133":"Atos e poderes administrativos","administrativo-bens-publicos-classificacao-uso":"Licitações, contratos e bens","administrativo-acervo-fundamentos-organizacao":"Fundamentos e organização","administrativo-acervo-atos":"Atos e poderes administrativos","constitucional-principios-fundamentais-federacao-republica":"Princípios e organização do Estado","constitucional-direitos-fundamentais-teoria-geral":"Direitos e garantias fundamentais","constitucional-nacionalidade-medidas-retirada":"Nacionalidade e direitos políticos","constitucional-vida-igualdade":"Direitos e garantias fundamentais","constitucional-liberdades-constitucionais":"Direitos e garantias fundamentais","constitucional-propriedade-funcao-social":"Direitos e garantias fundamentais","constitucional-seguranca-juridica-processo":"Direitos e garantias fundamentais","constitucional-remedios-constitucionais":"Direitos e garantias fundamentais","constitucional-direitos-sociais-trabalho":"Direitos e garantias fundamentais","constitucional-organizacao-estado-competencias":"Princípios e organização do Estado","constitucional-administracao-publica-constituicao":"Administração pública e servidores","constitucional-judiciario-garantias-carreira":"Judiciário e funções essenciais","constitucional-direitos-politicos-elegibilidade":"Nacionalidade e direitos políticos","constitucional-tribunais-competencias-cnj":"Judiciário e funções essenciais","constitucional-funcoes-essenciais-justica":"Judiciário e funções essenciais","constitucional-privacidade-dados":"Direitos e garantias fundamentais","constitucional-acumulacao-ec138-casos":"Administração pública e servidores","legislacao-marco-civil-internet-2026":"Direito Digital","penal-principios-direito-penal":"Código Penal e jurisprudência","penal-confissao-sumulas-545-630":"Código Penal e jurisprudência","penal-lei-no-tempo":"Lei penal e teoria do crime","penal-lei-no-espaco":"Lei penal e teoria do crime","penal-erros-tentativa-dolo-fixacao":"Lei penal e teoria do crime","processo-penal-cpp-provas-flagrante-revisao":"Direito Processual Penal","legislacao-menor-potencial-ofensivo-revisao":"Direitos Humanos","legislacao-uso-forca-revisao":"Direitos Humanos","pcac-2026-estatistica-01-fundamentos-populacao-amostra-variaveis":"Fundamentos e amostragem","pcac-2026-estatistica-11-tecnicas-basicas-amostragem":"Fundamentos e amostragem","pcac-2026-estatistica-02-distribuicao-frequencias":"Estatística descritiva","pcac-2026-estatistica-03-tabelas-graficos-interpretacao":"Estatística descritiva","pcac-2026-estatistica-04-medidas-tendencia-central-media":"Estatística descritiva","pcac-2026-estatistica-mediana-moda-quartis-percentis":"Estatística descritiva","pcac-2026-estatistica-05-dispersao-coeficiente-variacao":"Estatística descritiva","pcac-2026-estatistica-06-probabilidade-eventos-condicional":"Probabilidade e distribuições","pcac-2026-estatistica-probabilidade-condicional-distribuicoes-aplicacao":"Probabilidade e distribuições","pcac-2026-estatistica-12-distribuicoes-probabilidade":"Probabilidade e distribuições","pcac-2026-estatistica-07-relacoes-variaveis-correlacao-regressao":"Análise e interpretação de dados","pcac-2026-estatistica-08-series-temporais-padroes-tendencias":"Análise e interpretação de dados","pcac-2026-estatistica-09-outliers-indicadores-limitacoes":"Análise e interpretação de dados","informatica-01-01":"Hardware e sistemas operacionais","informatica-01-02":"Hardware e sistemas operacionais","informatica-01-03":"Hardware e sistemas operacionais","informatica-03-01":"Hardware e sistemas operacionais","informatica-03-02":"Hardware e sistemas operacionais","informatica-03-03":"Hardware e sistemas operacionais","informatica-03-04":"Internet e redes","informatica-03-041":"Internet e redes","informatica-04-01":"Segurança da informação","informatica-04-02":"Segurança da informação","informatica-04-03":"Segurança da informação","informatica-04-04":"Internet e redes","informatica-05-01":"Produtividade e escritório","informatica-05-02":"Produtividade e escritório","informatica-05-03":"Produtividade e escritório","informatica-05-04":"Internet e redes","informatica-05-05":"Internet e redes","legislacao-antifaccao-marco-legal":"Crimes e organizações","legislacao-drogas-revisao":"Crimes e organizações","legislacao-tortura-revisao":"Crimes e organizações","legislacao-abuso-revisao":"Segurança e fiscalização","legislacao-organizacoes-revisao":"Crimes e organizações","legislacao-hediondos-revisao":"Crimes e organizações","legislacao-maria-penha-revisao":"Proteção de pessoas e direitos","legislacao-interceptacao-revisao":"Investigação, identificação e processo","legislacao-lavagem-revisao":"Crimes e organizações","legislacao-eca-revisao":"Proteção de pessoas e direitos","legislacao-ambientais-revisao":"Crimes e organizações","legislacao-temporaria-revisao":"Investigação, identificação e processo","legislacao-juizados-revisao":"Investigação, identificação e processo","legislacao-delegado-revisao":"Investigação, identificação e processo","legislacao-identificacao-criminal-revisao":"Investigação, identificação e processo","legislacao-terrorismo-revisao":"Crimes e organizações","legislacao-trafico-pessoas-revisao":"Crimes e organizações","legislacao-testemunhas-revisao":"Proteção de pessoas e direitos","legislacao-racismo-revisao":"Crimes e organizações","legislacao-idosa-revisao":"Proteção de pessoas e direitos","legislacao-pcd-revisao":"Proteção de pessoas e direitos","legislacao-henry-borel-revisao":"Proteção de pessoas e direitos","legislacao-transito-revisao":"Segurança e fiscalização","legislacao-lep-revisao":"Investigação, identificação e processo","legislacao-contravencoes-revisao":"Crimes e organizações","legislacao-armas-revisao":"Segurança e fiscalização","legislacao-seguranca-privada-revisao":"Segurança e fiscalização","legislacao-quimicos-revisao":"Segurança e fiscalização","legislacao-migracao-revisao":"Proteção de pessoas e direitos","legislacao-pf-interestadual-revisao":"Conteúdos integradores e complementares","legislacao-icn-revisao":"Investigação, identificação e processo","legislacao-cpf-revisao":"Investigação, identificação e processo","legislacao-identidade-revisao":"Investigação, identificação e processo","legislacao-cin-revisao":"Investigação, identificação e processo","legislacao-sic-revisao":"Investigação, identificação e processo","legislacao-budapeste-revisao":"Segurança e fiscalização","legislacao-ric-revisao":"Investigação, identificação e processo","pcac-2026-legislacao-institucional-policia-civil-acre":"Segurança pública e investigação","pcac-2026-legislacao-carreira-deveres-disciplina":"Carreira e PCCR","pcac-2026-legislacao-lei-organica-nacional-14735":"Lei Orgânica Nacional das Polícias Civis","pcac-2026-legislacao-lc129-atualizacoes-496-526":"Lei Orgânica da Polícia Civil do Acre","pcac-2026-legislacao-lei-2250-pccr":"Carreira e PCCR","pcac-2026-legislacao-lc39-regime-servidor":"Estatuto dos servidores do Acre","pcac-2026-lc129-deveres-investigacao-e-processo-disciplinar":"Lei Orgânica da Polícia Civil do Acre","pcac-2026-lc129-transgressoes-penalidades-responsabilidades":"Lei Orgânica da Polícia Civil do Acre","pcac-2026-lc129-sindicancia-prazos-prescricao-extincao":"Lei Orgânica da Polícia Civil do Acre","pcac-2026-lc129-afastamento-preventivo-direitos-tempo-servico":"Lei Orgânica da Polícia Civil do Acre","pcac-2026-lc129-pad-instrucao-defesa-relatorio-recursos":"Lei Orgânica da Polícia Civil do Acre","pcac-2026-lc129-direitos-funcionais-carteira-porte-bolsa":"Lei Orgânica da Polícia Civil do Acre","pcac-2026-lei14735-principios-competencias-estrutura":"Lei Orgânica Nacional das Polícias Civis","pcac-2026-lei14735-cargos-concurso-atribuicoes":"Lei Orgânica Nacional das Polícias Civis","pcac-2026-lei14735-direitos-deveres-disposicoes-finais":"Lei Orgânica Nacional das Polícias Civis","pcac-2026-lei2250-estrutura-ingresso-progressao-promocao":"Carreira e PCCR","pcac-2026-lc129-atualizacao-lc526-2026-ingresso-formacao-lotacao":"Lei Orgânica da Polícia Civil do Acre","pcac-2026-lc39-regime-geral-provimento-vacancia-direitos":"Estatuto dos servidores do Acre","pcac-2026-lc39-deveres-acumulacao-penalidades-prescricao-pad":"Estatuto dos servidores do Acre","pcac-2026-lc39-licenca-premio-regras-aquisicao-concessao":"Estatuto dos servidores do Acre","pcac-2026-pccr-lei-2250-2009-lei-3228-2017-lc-496-2025":"Carreira e PCCR","pcac-2026-lc39-deveres-proibicoes-responsabilidades-servidor":"Estatuto dos servidores do Acre","pcac-2026-lei12830-investigacao-delegado-adi5043":"Segurança pública e investigação","pcac-2026-lei13675-susp-politica-seguranca":"Segurança pública e investigação","pcac-2026-constituicao-seguranca-publica-art144-acre":"Segurança pública e investigação","legislacao-crimes-ciberneticos-atualizado-2026":"Legislação Penal Especial","pcac-2026-portugues-01-leitura-compreensao-interpretacao":"Interpretação e textualidade","pcac-2026-portugues-02-estrutura-textual-progressao-ideias":"Interpretação e textualidade","pcac-2026-portugues-03-articulacao-referencias-conectivos":"Interpretação e textualidade","pcac-2026-portugues-04-coesao-coerencia-textual":"Interpretação e textualidade","pcac-2026-portugues-05-reescrita-equivalencia-paralelismo":"Reescrita e equivalência","pcac-2026-portugues-06-semantica-sinonimia-ambiguidade":"Semântica e figuras de linguagem","pcac-2026-portugues-07-ortografia-acentuacao-pontuacao":"Ortografia e acentuação","pcac-2026-portugues-08-morfologia-formacao-palavras":"Morfologia e classes de palavras","pcac-2026-portugues-09-classes-de-palavras":"Morfologia e classes de palavras","pcac-2026-portugues-10-sintaxe-oracao-periodo":"Sintaxe e pontuação","pcac-2026-portugues-11-concordancia-verbal-nominal":"Sintaxe e pontuação","pcac-2026-portugues-regencia-verbal-nominal":"Sintaxe e pontuação","portugues-pronomes-referentes-relativos":"Morfologia e classes de palavras","pcac-2026-portugues-colocacao-pronominal":"Sintaxe e pontuação","portugues-verbos-tempos-vozes":"Morfologia e classes de palavras","pcac-2026-portugues-crase-emprego-casos":"Sintaxe e pontuação","pcac-2026-portugues-variacao-linguistica-registros":"Variação, gêneros e comunicação","pcac-2026-portugues-figuras-linguagem":"Semântica e figuras de linguagem","pcac-2026-portugues-linguagem-digital-tecnologia":"Variação, gêneros e comunicação","portugues-pontuacao-estrutura-sentido":"Sintaxe e pontuação","portugues-redacao-oficial-atual":"Redação oficial","pcac-2026-portugues-interpretacao-inferencia-coesao-reescrita":"Interpretação e textualidade","portugues-coordenacao-subordinacao":"Sintaxe e pontuação","portugues-oracoes-adverbiais-conectores":"Sintaxe e pontuação","portugues-adjetivas-substantivas-pontuacao":"Sintaxe e pontuação","rlm-acervo-matematica-basica":"Matemática básica","pcac-2026-guia-administracao-geral-01-administracao-e-organizacao":"Fundamentos e funções administrativas","pcac-2026-guia-administracao-geral-02-funcoes-administrativas-podc":"Fundamentos e funções administrativas","pcac-2026-guia-administracao-geral-03-eficiencia-eficacia-efetividade-e-economicidade":"Fundamentos e funções administrativas","pcac-2026-guia-administracao-geral-04-niveis-organizacionais-e-habilidades":"Fundamentos e funções administrativas","pcac-2026-guia-administracao-geral-05-administracao-de-materiais-e-patrimonio":"Materiais e patrimônio","pcac-2026-guia-administracao-geral-06-papeis-do-administrador-e-situacoes-gerenciais":"Fundamentos e funções administrativas","pcac-2026-guia-administracao-geral-07-planejamento-estrategico-tatico-e-operacional":"Planejamento, estrutura e controle","pcac-2026-guia-administracao-geral-08-estrutura-formal-informal-e-comunicacao":"Planejamento, estrutura e controle","pcac-2026-guia-administracao-geral-09-tomada-de-decisao-e-controle":"Planejamento, estrutura e controle","pcac-2026-guia-administracao-geral-10-estoques-inventarios-e-controle-patrimonial":"Materiais e patrimônio","pcac-2026-guia-administracao-geral-11-trabalho-em-equipe-e-relacoes-interpessoais":"Pessoas, informação e processos","pcac-2026-guia-administracao-geral-12-gestao-do-tempo-e-definicao-de-prioridades":"Planejamento, estrutura e controle","pcac-2026-guia-administracao-geral-13-gestao-da-informacao-e-do-conhecimento":"Pessoas, informação e processos","pcac-2026-guia-administracao-geral-14-melhoria-continua-e-gestao-por-processos":"Pessoas, informação e processos","pcac-2026-guia-administracao-geral-15-atendimento-ao-publico-etica-e-sigilo":"Atendimento e revisão","pcac-2026-administracao-publica-funcoes-processos-equipes-recursos":"Atendimento e revisão","pcac-2026-direito-administrativo-01-principios-administracao-publica":"Fundamentos e organização","pcac-2026-direito-administrativo-02-organizacao-direta-indireta":"Fundamentos e organização","pcac-2026-direito-administrativo-03-poderes-administrativos":"Atos e poderes administrativos","pcac-2026-direito-administrativo-04-poder-de-policia":"Atos e poderes administrativos","pcac-2026-direito-administrativo-05-atos-administrativos":"Atos e poderes administrativos","pcac-2026-direito-administrativo-06-agentes-publicos":"Agentes e processo administrativo","pcac-2026-direito-administrativo-07-responsabilidade-civil-estado":"Responsabilidade, improbidade e controle","pcac-2026-direito-administrativo-08-improbidade-administrativa":"Responsabilidade, improbidade e controle","pcac-2026-administrativo-casos-praticos-atos-poderes-agentes":"Atos e poderes administrativos","pcac-2026-constituicao-federal-fundamentos-direitos-administracao-seguranca":"Fundamentos e direitos fundamentais","pcac-2026-constitucional-remedios-art37-art144":"Administração pública e segurança","pcac-2026-constitucional-constituicao-acre-policia-civil":"Administração pública e segurança","pcac-2026-constitucional-art5-direitos-garantias-aplicacao-pratica":"Fundamentos e direitos fundamentais","pcac-2026-constitucional-art37-41-servidores-administracao":"Administração pública e segurança","pcac-2026-direito-penal-01-aplicacao-lei-penal":"Direito Penal — parte geral","pcac-2026-direito-penal-02-teoria-do-crime":"Direito Penal — parte geral","pcac-2026-direito-penal-03-crimes-pessoa-patrimonio":"Direito Penal — crimes em espécie","pcac-2026-direito-penal-04-crimes-sexuais-mortos-fe-publica":"Direito Penal — crimes em espécie","pcac-2026-direito-penal-05-crimes-administracao-publica":"Direito Penal — crimes em espécie","pcac-2026-direito-penal-06-tortura-abuso-autoridade":"Direito Penal — crimes em espécie","pcac-2026-processo-penal-07-inquerito-policial":"Processo Penal — investigação e provas","pcac-2026-processo-penal-08-provas-cadeia-custodia-peritos":"Processo Penal — investigação e provas","pcac-2026-processo-penal-09-identificacao-criminal-prisoes-medidas-cautelares":"Processo Penal — investigação e provas","pcac-2026-penal-crimes-fe-publica-mortos-testemunho-fraude":"Direito Penal — crimes em espécie","pcac-2026-informatica-windows-ubuntu-permissoes":"Sistemas operacionais","pcac-2026-informatica-office-planilhas-nuvem-bancos-dados":"Produtividade e escritório","pcac-2026-informatica-word-writer-documentos-estilos-revisao":"Produtividade e escritório","pcac-2026-informatica-excel-calc-funcoes-tabelas-graficos":"Produtividade e escritório","pcac-2026-informatica-apresentacoes-integracao-pdf":"Produtividade e escritório","pcac-2026-informatica-internet-busca-navegadores-https":"Internet e colaboração","pcac-2026-informatica-email-protocolos-phishing":"Internet e colaboração","pcac-2026-informatica-nuvem-colaboracao-permissoes":"Internet e colaboração","pcac-2026-informatica-sistemas-informacao-governanca-publica":"Sistemas de informação","pericia-contabil-financeira-simba-ccs-pf-2025":"Perícia Contábil e Financeira","legislacao-lgpd-atualizada-2026":"Proteção de Dados Pessoais (LGPD)","pcac-2026-raciocinio-logico-01-numeros-reais-problemas":"Matemática aplicada","pcac-2026-raciocinio-logico-02-proposicoes-simples-compostas":"Lógica proposicional","pcac-2026-raciocinio-logico-03-conectivos-logicos":"Lógica proposicional","pcac-2026-raciocinio-logico-04-tabelas-verdade":"Lógica proposicional","pcac-2026-raciocinio-logico-05-equivalencias-negacoes-de-morgan":"Lógica proposicional","pcac-2026-raciocinio-logico-06-argumentacao-validade":"Argumentação e problemas lógicos","pcac-2026-raciocinio-logico-07-verdades-mentiras":"Argumentação e problemas lógicos","pcac-2026-raciocinio-logico-08-sequencias-pa-pg":"Sequências e progressões","pcac-2026-raciocinio-logico-09-conjuntos-relacoes-ordem-equivalencia":"Conjuntos e relações","pcac-2026-raciocinio-logico-10-porcentagem-juros-razao-proporcao-regra-tres":"Matemática aplicada","pcac-2026-raciocinio-logico-11-combinatoria-probabilidade":"Contagem e probabilidade","pcac-2026-raciocinio-logico-12-medias-graficos-tabelas":"Médias e interpretação de dados","pcac-2026-rlm-progressao-aritmetica-geometrica":"Sequências e progressões","pcac-2026-rlm-probabilidade-uniao-condicional-independencia":"Contagem e probabilidade","pcac-2026-rlm-medias-graficos-tabelas-interpretacao":"Médias e interpretação de dados","pcac-2026-raciocinio-logico-proposicoes-negacao-equivalencias":"Lógica proposicional","rlm-proposicoes-negacao-condicionais":"Lógica proposicional","rlm-conjuntos-quantificadores":"Conjuntos e relações","rlm-contagem-probabilidade-basica":"Contagem e probabilidade","rlm-acervo-algebra-funcoes":"Matemática aplicada","rlm-acervo-sequencias-progressoes":"Sequências e progressões","rlm-acervo-matrizes-determinantes-sistemas":"Matemática aplicada","rlm-acervo-geometria-trigonometria":"Matemática aplicada","rlm-acervo-combinatoria-probabilidade":"Contagem e probabilidade","rlm-acervo-logica-proposicional":"Lógica proposicional","rlm-acervo-argumentacao-associacao":"Argumentação e problemas lógicos","pcac-2026-realidade-acre-historia-geografia-economia":"História e formação territorial","pcac-2026-acre-municipios-fronteiras-integracao-regional":"Geografia e integração","pcac-2026-realidade-acre-tratado-petropolis-ciclos-borracha":"História e formação territorial","pcac-2026-realidade-acre-tratado-ayacucho-formacao-historica":"História e formação territorial","pcac-2026-realidade-acre-geografia-fuso-bacias-relevo":"Geografia e integração","pcac-2026-realidade-acre-constituicao-indigenas-indicadores":"Sociedade, ambiente e segurança","pcac-2026-acre-chico-mendes-reservas-seguranca-fronteira":"Sociedade, ambiente e segurança","redacao-dissertativa-argumentacao-conclusao":"Redação","pcac-2026-ti-seguranca-informacao-fundamentos-redes":"Redes e protocolos","pcac-2026-ti-protocolos-criptografia-backup-evidencias":"Redes e protocolos","pcac-2026-ti-sistemas-operacionais-arquivos-permissoes":"Sistemas e arquivos digitais","pcac-2026-ti-planilhas-analise-dados-importacao-deduplicacao":"Planilhas e bancos de dados","pcac-2026-ti-bancos-dados-tabelas-chaves-consultas":"Planilhas e bancos de dados","pcac-2026-ti-redes-ip-protocolos-servicos":"Redes e protocolos","pcac-2026-ti-metadados-propriedades-arquivos-rastreabilidade":"Sistemas e arquivos digitais","pcac-2026-ti-organizacao-tratamento-dados-digitais":"Organização de informações","pcac-2026-ti-seguranca-informacao-controle-acesso-backup":"Segurança e proteção","pcac-2026-ti-redes-ip-dns-dhcp-tcp-udp-servicos":"Redes e protocolos"};
function ThematicMaterials({items,read}:{items:StudyMaterialSummary[];read:Set<string>}) {
 const [open,setOpen]=React.useState<string|null>(null);
 const [query,setQuery]=React.useState("");
 const fold=(v:string)=>v.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
 const groups=new Map<string,typeof items>();
 for(const m of items){const axis=MATERIAL_AXES[m.slug]??"Novos materiais · classificação pendente";if(query&&!fold(axis+" "+m.title+" "+m.topic_label).includes(fold(query.trim())))continue;groups.set(axis,[...(groups.get(axis)??[]),m]);}
 return <div className="thematic-materials"><label className="thematic-search"><span>Localizar conteúdo</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Ex.: sintaxe, concordância, juros…" /></label><p className="thematic-count">{groups.size} eixos temáticos · {items.length} materiais na disciplina</p><div className="thematic-axes">{[...groups].map(([axis,list])=><section key={axis} className="thematic-axis" data-tone={axisTone(axis)}><button type="button" aria-expanded={open===axis||!!query.trim()} onClick={()=>setOpen(open===axis?null:axis)}><span className="thematic-icon">{axisIcon(axis)}</span><span><strong>{axis}</strong><small>{plural(list.length,"material","materiais")} · {list.filter(m=>read.has(m.slug)).length} lidos</small></span><ChevronRight aria-hidden="true" size={16}/></button>{(open===axis||!!query.trim())&&<div className="thematic-topics">{list.map(m=><Link key={m.slug} to="/dashboard/library/$slug" params={{slug:m.slug}} className="thematic-topic">{read.has(m.slug)?<Check size={15}/>:<BookOpen size={15}/>}<strong>{m.title}</strong><small>{read.has(m.slug)?"Revisar":"Estudar"} →</small></Link>)}</div>}</section>)}</div>{!groups.size&&<p>Nenhum conteúdo encontrado.</p>}</div>;
}

function axisTone(axis:string) {
 const v=axis.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
 if(/sintaxe|atos|poder|escritur|calculo|matematica/.test(v))return "blue";
 if(/semant|morfolog|logica|princip|fundament/.test(v))return "violet";
 if(/interpret|textual|analise|dados|redes/.test(v))return "cyan";
 if(/ortograf|direitos|seguranca|preservacao/.test(v))return "green";
 if(/redacao|legis|lei |carreira|estatuto|crimes/.test(v))return "amber";
 if(/reescrita|gestao|organizacao|processo/.test(v))return "rose";
 const palette=["blue","violet","cyan","green","amber","rose"];
 return palette[Array.from(v).reduce((n,ch)=>n+ch.charCodeAt(0),0)%palette.length];
}
function axisIcon(axis:string) {
 const tone=axisTone(axis);
 const Glyph=({blue:Calculator,violet:GraduationCap,cyan:BarChart3,green:Check,amber:PenLine,rose:BookOpen} as const)[tone as "blue"|"violet"|"cyan"|"green"|"amber"|"rose"] ?? BookOpen;
 return <Glyph aria-hidden="true" size={19}/>;
}
