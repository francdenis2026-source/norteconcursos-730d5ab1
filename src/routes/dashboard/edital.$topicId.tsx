import { MaterialSignature } from "@/components/brand/MaterialSignature";
import { AreaWait } from "@/components/dashboard/AreaWait";
import { TRACKS } from "@/data/tracks";
import { editalLessonLinks } from "@/lib/editalStudy";
import { useLegalCourses } from "@/lib/legalCourses";
import { useQuestionCatalog, useQuestionTexts } from "@/hooks/useQuestionCatalog";
import { syllabusQuestions, isEnemContest } from "@/lib/trainerFilters";
import { needsMissingSupportText } from "@/lib/questionText";
import { hasReviewedExplanation } from "@/lib/questionFormat";
import { useStudyMaterialList } from "@/lib/studyMaterials";
import { disciplineMaterials, editalMaterials, editalSourceUrl } from "@/lib/editalCatalog";
import { libraryCollection } from "@/lib/libraryOrganization";
import { sameDiscipline } from "@/lib/disciplineHub";
import { canonicalSubject } from "@/lib/subjects";
import React from "react";
import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  FileText,
    Scale,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuthStatus } from "@/hooks/useDashboard";
import { SmartBackLink } from "@/components/dashboard/SmartBackLink";
import { Badge } from "@/components/ui/badge";
import { LockedState } from "@/components/dashboard/PageHero";
import { Button } from "@/components/ui/button";
import { BackToPlan } from "@/components/cronograma/BackToPlan";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { LibraryVideos } from "@/components/library/LibraryVideos";
import { useMediaCatalog } from "@/lib/mediaStore";
import { relatedVideos } from "@/lib/relatedVideos";
import {
  basisHref,
  parseBasis,
  splitExplanation,
  isEligibleQuestion,
  type LegalBasis,
} from "@/lib/questionFormat";


export const Route = createFileRoute("/dashboard/edital/$topicId")({
  component: TopicPage,
  validateSearch: (
    s: Record<string, unknown>,
  ): { back?: string | undefined; tema?: string | undefined } => ({
    back: typeof s["back"] === "string" ? s["back"] : undefined,
    tema: typeof s["tema"] === "string" ? s["tema"] : undefined,
  }),
});

interface TopicRow {
  id: string;
  discipline: string;
  topic_text: string;
  topic_order: number | null;
  edition_id: string;
}
interface EditionRow {
  status: string;
  contest_name: string;
  role_name: string;
  contest_year: number;
  exam_board: string | null;
  source: { url: string; title: string; source_type: string; status: string } | null;
}
interface StudyCard {
  id: string;
  subtopic: string | null;
  subject: string;
  explanation: string;
  legalBasis: LegalBasis[];
  difficulty: string;
}


function TopicPage() {
  const { back: backToPlan, tema } = Route.useSearch();
  const navigate = Route.useNavigate();
  // Os parâmetros iniciais (vindos de um link) são lidos uma vez e removidos
  // da barra de endereço; não devem continuar visíveis enquanto o aluno navega.
  React.useEffect(() => {
    if (backToPlan || tema) void navigate({ search: {}, replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só na montagem
  }, []);
  const { topicId } = useParams({ from: "/dashboard/edital/$topicId" });
  const { user, isLoading: authLoading } = useAuthStatus();
  const [topic, setTopic] = React.useState<TopicRow | null>(null);
  const [edition, setEdition] = React.useState<EditionRow | null>(null);
  const real = !!user && user.id !== "demo-user";
  const {
    catalog: questionCatalog,
    loading: questionsLoading,
    error: questionsError,
    reload: reloadQuestions,
  } = useQuestionCatalog(user?.id, real);
  const library = useStudyMaterialList(real);
  const legalCourses = useLegalCourses(real ? user?.id : undefined);
  const learning = React.useMemo(
    () =>
      topic && edition && !isEnemContest(edition.contest_name)
        ? editalLessonLinks(topic.discipline, topic.topic_text, TRACKS)
        : { lessons: [], tracks: [] },
    [topic, edition],
  );
  const [showAllComments, setShowAllComments] = React.useState(false);
  const [aba, setAba] = React.useState("");
  const [revision, setRevision] = React.useState(0);
  const linkedQuestions = React.useMemo(
    () =>
      edition?.status === "active"
        ? syllabusQuestions(questionCatalog, topicId).filter((q) => !needsMissingSupportText(q))
        : [],
    [questionCatalog, topicId, edition?.status],
  );
  // O catálogo vem sem o comentário: busca o texto só dos cartões que aparecem.
  const reviewed = React.useMemo(() => linkedQuestions.filter(hasReviewedExplanation), [linkedQuestions]);
  const reviewedShown = React.useMemo(() => (showAllComments ? reviewed : reviewed.slice(0, 6)), [reviewed, showAllComments]);
  const comments = useQuestionTexts(reviewedShown);
  const cards = React.useMemo(
    () =>
      comments.questions.map((q) => ({
        id: `${q.source}:${q.id}`,
        subtopic: q.subtopic,
        subject: q.subject,
        explanation: q.explanation,
        legalBasis: q.legalBasis,
        difficulty: q.difficulty,
      })),
    [comments.questions],
  );
  const { materials, materialsBroad } = React.useMemo(() => {
    if (!topic || !edition) return { materials: [], materialsBroad: false };
    const pool = (library.data ?? []).filter(
      (m) => (libraryCollection(m) === "enem") === isEnemContest(edition.contest_name),
    );
    // Material que o admin ligou a este assunto (ordem no edital) vem sempre primeiro.
    const pinned = (topic.topic_order == null
      ? []
      : pool.filter(
          (m) =>
            m.syllabus_topic_order === topic.topic_order &&
            sameDiscipline(m.discipline, topic.discipline),
        )
    ).map((m) => ({ kind: "material" as const, id: m.slug, label: m.title, score: 9 }));
    const found = editalMaterials(pool, topic.discipline, topic.topic_text);
    const exact = [...pinned, ...found.filter((h) => !pinned.some((p) => p.id === h.id))];
    if (exact.length) return { materials: exact, materialsBroad: false };
    const broad = disciplineMaterials(pool, topic.discipline).map((m) => ({
      kind: "material" as const,
      id: m.slug,
      label: m.title,
      score: 0,
    }));
    return { materials: broad, materialsBroad: broad.length > 0 };
  }, [library.data, topic, edition]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const { catalog: mediaCatalog } = useMediaCatalog();
  const videos = React.useMemo(
    () =>
      topic
        ? relatedVideos(
            mediaCatalog,
            topic.discipline,
            topic.topic_text,
            4,
            edition && isEnemContest(edition.contest_name) ? "enem" : "general",
          )
        : [],
    [mediaCatalog, topic, edition],
  );

  React.useEffect(() => {
    if (authLoading || !real) {
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    setError(null);
    setTopic(null);
    setEdition(null);
    setShowAllComments(false);
    void (async () => {
      const topicResult = await supabase
        .from("syllabus_topics")
        .select("id,discipline,topic_text,topic_order,edition_id")
        .eq("id", topicId)
        .eq("content_status", "current")
        .maybeSingle();
      if (!active) return;
      if (topicResult.error || !topicResult.data) {
        setError(topicResult.error?.message || "Assunto não encontrado.");
        setLoading(false);
        return;
      }
      const topicRow = topicResult.data as TopicRow;
      setTopic(topicRow);
      const editionResult = await supabase
        .from("syllabus_editions")
        .select(
          "contest_name,role_name,contest_year,exam_board,status,source:content_sources(url,title,source_type,status)",
        )
        .eq("id", topicRow.edition_id)
        .in("status", ["active", "archived"])
        .maybeSingle();
      if (!active) return;
      if (editionResult.error || !editionResult.data)
        setError("A edição deste assunto está indisponível.");
      else setEdition(editionResult.data as unknown as EditionRow);
      setLoading(false);
    })().catch(() => {
      if (active) {
        setError("Não foi possível carregar o assunto. Tente novamente.");
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [authLoading, real, user?.id, topicId, revision]);

  if (authLoading || loading)
    return <AreaWait label="Carregando o tópico" />;
  if (!user || user.id === "demo-user")
    return (
      <LockedState
        image="field-map"
        title={
          <>
            Estude este <em>assunto</em>
          </>
        }
        description="Entre na sua conta para acessar o resumo, as explicações revisadas e o treino deste assunto do edital."
      />
    );
  if (error || !topic)
    return (
      <div className="space-y-4">
        <p role="alert" className="text-destructive">
          {error || "Assunto não encontrado."}
        </p>
        <Button variant="outline" onClick={() => setRevision((n) => n + 1)}>
          Tentar novamente
        </Button>
        <Button asChild variant="outline">
          <SmartBackLink to="/dashboard/edital" search={{ edition: topic?.edition_id }}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Voltar ao edital
          </SmartBackLink>
        </Button>
      </div>
    );

  const materialSlugs = new Set(materials.map((material) => material.id));
  const relatedLawSlugs = new Set(
    (library.data ?? [])
      .filter((material) => materialSlugs.has(material.slug))
      .map((material) => material.law_course_slug)
      .filter(Boolean),
  );
  const lawCourses =
    edition && !isEnemContest(edition.contest_name)
      ? (legalCourses.data ?? []).filter(
          (course) =>
            course.syllabus_topic_id === topic.id ||
            relatedLawSlugs.has(course.slug) ||
            materialSlugs.has(course.material_slug),
        )
      : [];
  const practiceSearch = {
    syllabus: topic.id,
    mode: "catalog",
    limit: "all",
    ...(edition && isEnemContest(edition.contest_name) ? { contest: "ENEM" } : {}),
  };
  const abas = [
    { id: "ler", label: "Ler", n: materials.length },
    { id: "assistir", label: "Assistir", n: videos.length },
    { id: "aulas", label: "Aulas", n: learning.lessons.length },
    { id: "lei", label: "Legislação", n: lawCourses.length },
    { id: "praticar", label: "Praticar", n: linkedQuestions.length },
  ].filter((a) => a.n > 0 || a.id === "praticar");
  const abaAtual = abas.some((a) => a.id === aba) ? aba : (abas[0]?.id ?? "");

  return (
    <div className="nc-student-workspace etp">
      <header className="etp-bar">
        <div className="etp-bar__nav">
          <BackToPlan back={backToPlan} topic={tema} />
          <SmartBackLink to="/dashboard/edital" search={{ edition: topic?.edition_id }} className="etp-back">
            <ArrowLeft aria-hidden="true" /> Edital
          </SmartBackLink>
        </div>
        <div className="etp-bar__id">
          <small>{topic.discipline}</small>
          <h1 title={topic.topic_text}>{topic.topic_text}</h1>
          <p>
            {edition?.contest_name} · {edition?.role_name} · {edition?.contest_year}
            {edition?.exam_board ? ` · ${edition.exam_board}` : ""}
            {edition?.status === "archived" ? " · edição arquivada" : ""}
          </p>
        </div>
        <div className="etp-bar__acts">
          {edition && !isEnemContest(edition.contest_name) && (materials.length > 0 || videos.length > 0) && (
            <Link
              className="etp-btn etp-btn--gold"
              to="/dashboard/study-room"
              search={{ subject: topic.discipline, topic: topic.topic_text, kind: "Teoria", minutes: "30", edital: topic.id }}
            >
              Sessão de 30 min
            </Link>
          )}
          {linkedQuestions.length > 0 && (
            <Link className="etp-btn" to="/dashboard/question-trainer" search={practiceSearch}>
              Praticar {linkedQuestions.length}
            </Link>
          )}
          {edition && editalSourceUrl(edition.source) && (
            <a className="etp-btn" href={editalSourceUrl(edition.source)!} target="_blank" rel="noreferrer">
              {edition.source?.source_type === "edital" ? "Documento do edital" : "Documento de referência"}
            </a>
          )}
        </div>
      </header>

      {(library.isLoading || legalCourses.isLoading) && (
        <p role="status" className="etp-msg">Consultando materiais e legislação…</p>
      )}
      {(library.isError || legalCourses.isError) && (
        <p role="status" className="etp-msg">
          Parte dos materiais não pôde ser carregada.{" "}
          <button type="button" onClick={() => { void library.refetch(); void legalCourses.refetch(); }}>Tentar novamente</button>
        </p>
      )}

      {abas.length === 0 ? (
        <p className="etp-msg">
          Ainda não há conteúdo da plataforma ligado a este assunto. Consulte a fonte do edital e busque na biblioteca.
        </p>
      ) : (
        <>
          <nav className="etp-tabs" role="tablist" aria-label="Conteúdo da plataforma para este assunto">
            {abas.map((a) => (
              <button key={a.id} type="button" role="tab" aria-selected={a.id === abaAtual} onClick={() => setAba(a.id)}>
                {a.label} <em>{a.n}</em>
              </button>
            ))}
          </nav>
          <div className="etp-body" role="tabpanel">
            {abaAtual === "ler" && (
              <>
                <p className="etp-hint">{materialsBroad ? "Nenhum material trata exatamente deste texto; estes são da mesma disciplina." : "Materiais de estudo em texto sobre o assunto."}</p>
                <ul className="etp-list">
                  {materials.map((material) => (
                    <li key={material.id}>
                      <Link to="/dashboard/library/$slug" params={{ slug: material.id }} search={{ back: backToPlan, tema: topic.topic_text, edital: topic.id }}>
                        {material.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {abaAtual === "assistir" && <div className="etp-videos"><LibraryVideos videos={videos} /></div>}
            {abaAtual === "aulas" && (
              <>
                <ul className="etp-list">
                  {learning.lessons.map((lesson) => (
                    <li key={`${lesson.track}:${lesson.lesson}`}>
                      <Link to="/dashboard/trilhas" search={{ t: lesson.track, l: lesson.lesson }}>
                        {lesson.title}<small>Aula com explicação, exemplos e exercícios</small>
                      </Link>
                    </li>
                  ))}
                </ul>
                {learning.tracks.length > 0 && (
                  <details className="etp-fold">
                    <summary>Trilhas da disciplina — conteúdo geral</summary>
                    <p>As trilhas podem abranger outros tópicos e concursos. Consulte o programa antes de ampliar o estudo.</p>
                    <div className="etp-chips">
                      {learning.tracks.map((track) => (
                        <Link key={track.slug} to="/dashboard/trilhas" search={{ t: track.slug }}>{track.title}</Link>
                      ))}
                    </div>
                  </details>
                )}
              </>
            )}
            {abaAtual === "lei" && (
              <>
                <p className="etp-hint">Percursos vinculados ao tópico ou aos materiais relacionados. Confira quais artigos o edital exige.</p>
                <ul className="etp-list">
                  {lawCourses.map((course) => (
                    <li key={course.id}>
                      <Link to="/dashboard/legal-course/$slug" params={{ slug: course.slug }}>
                        {course.title}<small>Texto normativo, explicações e revisão</small>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {abaAtual === "praticar" && (
              <div className="etp-acts">
                {linkedQuestions.length > 0 && (
                  <Link className="etp-btn etp-btn--gold" to="/dashboard/question-trainer" search={practiceSearch}>Praticar {linkedQuestions.length} questões</Link>
                )}
                <Link className="etp-btn" to="/dashboard/mock-exams">Fazer simulado</Link>
                <Link className="etp-btn" to="/dashboard/plano-estudo-pcac">Organizar no plano</Link>
                {edition && isEnemContest(edition.contest_name) ? (
                  <Link className="etp-btn" to="/dashboard/enem" search={{ tab: "materiais" }}>Materiais do ENEM</Link>
                ) : (
                  <Link
                    className="etp-btn"
                    to="/dashboard/library"
                    search={{ collection: libraryCollection({ slug: "", discipline: topic.discipline, law_course_slug: null }) === "subjects" ? "subjects" : "laws", q: topic.discipline }}
                  >
                    Buscar na biblioteca
                  </Link>
                )}
              </div>
            )}
          </div>
        </>
      )}
      {questionsError && (
        <p role="status" className="text-sm text-muted-foreground">
          Não foi possível consultar o acervo agora. O tópico e os materiais continuam disponíveis.{" "}
          <Button variant="ghost" size="sm" onClick={reloadQuestions}>
            Tentar carregar questões
          </Button>
        </p>
      )}
      {edition?.status === "archived" ? null : questionsLoading ? (
        <p role="status" className="text-sm text-muted-foreground">
          Carregando comentários vinculados…
        </p>
      ) : cards.length === 0 ? null : (
        <details className="edital-comments space-y-4">
          <summary className="cursor-pointer font-semibold">
            Revisar comentários das questões ({reviewed.length})
          </summary>
          {comments.loading && <p role="status" className="text-sm text-muted-foreground">Carregando comentários…</p>}
          {cards.map((card) => {
            const { main, example } = splitExplanation(card.explanation);
            return (
              <Card key={card.id}>
                <CardHeader>
                  <CardTitle className="text-base">{card.subtopic || card.subject}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm leading-relaxed">
                  <p className="whitespace-pre-line text-foreground/90">{main}</p>
                  {example && (
                    <div className="rounded-lg border border-primary/20 bg-primary/5 p-3">
                      <p className="whitespace-pre-line text-foreground/80">{example}</p>
                    </div>
                  )}
                  {card.legalBasis.length > 0 && (
                    <>
                      <Separator />
                      <div className="flex flex-wrap gap-2">
                        {card.legalBasis.map((basis, i) => (
                          <a
                            key={i}
                            href={basisHref(basis)}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs text-muted-foreground hover:bg-muted"
                          >
                            <Scale className="h-3 w-3" />
                            {basis.title || (basis as { norma?: string }).norma || "Fonte legal"}
                          </a>
                        ))}
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            );
          })}
          {reviewed.length > 6 && (
            <Button variant="outline" onClick={() => setShowAllComments((value) => !value)}>
              {showAllComments
                ? "Mostrar menos comentários"
                : `Ver todos os ${reviewed.length} comentários`}
            </Button>
          )}
        </details>
      )}
      <MaterialSignature />
    </div>
  );
}
