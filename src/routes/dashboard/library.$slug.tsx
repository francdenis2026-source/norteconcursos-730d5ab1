import { MaterialSignature } from "@/components/brand/MaterialSignature";
import { MaterialAudio } from "@/components/study/MaterialAudio";
import { MaterialPrintButton } from "@/components/study/MaterialPrint";
import { disciplineTheme } from "@/lib/disciplineTheme";
import { PortugueseStudyReading } from "@/components/library/PortugueseStudyReading";
import { materialPracticeSearch, materialTopic } from "@/lib/materialPractice";
import { LibraryDailyGate } from "@/components/dashboard/LibraryDailyGate";
import { lazy, Suspense, memo, useEffect, useMemo, useRef, useState, type CSSProperties, type RefObject } from "react";
import { ReadingToc } from "@/components/library/ReadingToc";
import { createFileRoute, Link, Navigate, useParams } from "@tanstack/react-router";
import { isPanelOnly, panelOnlyLink } from "@/lib/panelOnly";
import { SmartBackLink } from "@/components/dashboard/SmartBackLink";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Library,
  ScrollText,
  ShieldCheck,
} from "lucide-react";
import { useAuthStatus } from "@/hooks/useDashboard";
import { LockedState } from "@/components/dashboard/PageHero";
import { LibraryVideos } from "@/components/library/LibraryVideos";
import { MaterialQuiz } from "@/components/library/MaterialQuiz";
import { StudyPriorityBadges } from "@/components/library/StudyPriorityBadges";
import { ShareStudyButton } from "@/components/library/ShareStudyButton";
import { Markdown, moveOpeningAnswer } from "@/components/library/Markdown";
import { LegalStudyReading } from "@/components/library/LegalStudyReading";
import { materialLawSlug } from "@/lib/legalLibrary";
import { useFocusMode } from "@/hooks/useFocusMode";
import { toolsAreaFor } from "@/components/study/StudyTools";
import { LegalUpdateNotice } from "@/components/library/LegalUpdateNotice";
import { Button } from "@/components/ui/button";
import { safeBack } from "@/components/cronograma/BackToPlan";
import "@/styles/material-reader-toolbar.css";
import { Skeleton } from "@/components/ui/skeleton";
import { isStudySourceUrl } from "@/lib/studySourceUrl";
import { useMediaCatalog } from "@/lib/mediaStore";
import { libraryCollection } from "@/lib/libraryOrganization";
import { relatedVideos } from "@/lib/relatedVideos";
import { panelLinkFor } from "@/lib/panelLink";
import {
  markSlugRead,
  getMaterialStudyState,
  readingMinutes,
  saveMaterialStudyState,
  useStudyMaterial,
  useStudyMaterialList,
} from "@/lib/studyMaterials";

/** Corpo do material. Memoizado: a barra de progresso muda enquanto se rola e não deve refazer o texto inteiro. */
const UnderstandMaterial = lazy(() => import("@/components/study/Understand").then((m) => ({ default: m.UnderstandMaterial })));
const MaterialBody = memo(function MaterialBody({
  discipline,
  contestName,
  source,
  legal,
  sheetRef,
}: {
  discipline: string;
  contestName: string | null;
  source: string;
  legal: boolean;
  sheetRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div className="lr-reader">
      <div
        ref={sheetRef}
        className={`surface-card library-body ${discipline === "Língua Portuguesa" ? "library-body--portuguese" : ""}`}
      >
        {discipline === "Língua Portuguesa" ? (
          <PortugueseStudyReading source={source} discipline={discipline} contestName={contestName} externalIndex />
        ) : legal ? (
          <LegalStudyReading source={source} markdown discipline={discipline} contestName={contestName} />
        ) : (
          <Markdown source={source} discipline={discipline} contestName={contestName} />
        )}
        <Suspense fallback={null}><UnderstandMaterial root={sheetRef} watch={source} discipline={discipline} /></Suspense>
        <MaterialSignature />
      </div>
    </div>
  );
});

export const Route = createFileRoute("/dashboard/library/$slug")({
  component: MaterialPageGated,
  validateSearch: (
    s: Record<string, unknown>,
  ): { back?: string | undefined; tema?: string | undefined; edital?: string | undefined } => ({
    back: typeof s["back"] === "string" ? s["back"] : undefined,
    tema: typeof s["tema"] === "string" ? s["tema"] : undefined,
    edital: typeof s["edital"] === "string" ? s["edital"] : undefined,
  }),
});

function MaterialPageGated() {
  const { slug } = useParams({ from: "/dashboard/library/$slug" });
  return (
    <LibraryDailyGate slug={slug}>
      <MaterialPage />
    </LibraryDailyGate>
  );
}

function MaterialPage() {
  const fm = useFocusMode();
  const navigate = Route.useNavigate();
  const { slug } = useParams({ from: "/dashboard/library/$slug" });
  const { back: backToPlan, tema, edital } = Route.useSearch();
  // Os parâmetros iniciais (vindos de um link de outra tela) são lidos uma
  // vez e removidos da barra de endereço; não devem continuar visíveis.
  useEffect(() => {
    if (backToPlan || tema || edital) void navigate({ search: {}, replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só na montagem
  }, []);
  const { user, isLoading: authLoading } = useAuthStatus();
  const signedIn = !!user && user.id !== "demo-user";
  const { data: material, isPending, isError } = useStudyMaterial(slug, signedIn);
  const { data: list } = useStudyMaterialList(signedIn);
  const sheetRef = useRef<HTMLDivElement>(null);
  const [audioHost, setAudioHost] = useState<HTMLDivElement | null>(null);
  const source = useMemo(() => moveOpeningAnswer(material?.body_md ?? ""), [material?.body_md]);
  const { catalog } = useMediaCatalog();
  const [studyState, setStudyState] = useState(() => getMaterialStudyState(slug));

  useEffect(() => {
    setStudyState(getMaterialStudyState(slug));
  }, [slug]);

  useEffect(() => {
    if (material && !isPanelOnly(material.discipline)) {
      markSlugRead(material.slug);
      saveMaterialStudyState(material.slug, { lastReadAt: new Date().toISOString() });
      window.dispatchEvent(new CustomEvent("norte:study-context", { detail: { discipline: material.discipline, topic: material.topic_label ?? material.title } }));
    }
  }, [material]);

  // Registro automático da leitura: o leitor informa quanto do material foi percorrido (por seção),
  // e o tempo de tela confirma que houve leitura de verdade. Sem depender da leitura cronometrada.
  const [autoDone, setAutoDone] = useState(false);
  useEffect(() => {
    if (!material) return;
    const openedAt = Date.now();
    const minMs = Math.max(30_000, readingMinutes(material.body_md) * 60_000 * 0.4);
    let lastPct = 0;
    let check = 0;
    const tryComplete = () => {
      if (lastPct < 100 || Date.now() - openedAt < minMs) return;
      setStudyState((current) => {
        if (current.completed) return current;
        const next = { progress: 100, completed: true, lastReadAt: new Date().toISOString() };
        saveMaterialStudyState(material.slug, next);
        setAutoDone(true);
        return next;
      });
    };
    const onProgress = (event: Event) => {
      const pct = (event as CustomEvent<{ percent?: number }>).detail?.percent ?? 0;
      lastPct = Math.max(lastPct, pct);
      setStudyState((current) => {
        if (current.completed || pct <= current.progress) return current;
        const capped = pct >= 100 ? 99 : pct;
        saveMaterialStudyState(material.slug, { progress: capped });
        return { ...current, progress: capped, lastReadAt: new Date().toISOString() };
      });
      tryComplete();
    };
    window.addEventListener("norte:reading-progress", onProgress);
    check = window.setInterval(tryComplete, 5000);
    // Qualquer tipo de material: a rolagem da área de leitura também conta.
    let raf = 0;
    const onScroll = (e: Event) => {
      const el = e.target as HTMLElement;
      if (!(el instanceof HTMLElement) || !el.classList.contains("lr-doc")) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const pct = el.scrollHeight <= el.clientHeight + 4 ? 100 : Math.round(((el.scrollTop + el.clientHeight) / el.scrollHeight) * 100);
        onProgress(new CustomEvent("x", { detail: { percent: pct >= 98 ? 100 : pct } }));
      });
    };
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    return () => {
      window.removeEventListener("norte:reading-progress", onProgress);
      window.clearInterval(check);
      document.removeEventListener("scroll", onScroll, { capture: true });
      cancelAnimationFrame(raf);
    };
  }, [material]);

  useEffect(() => {
    const refresh = (event: Event) => {
      const detail = (event as CustomEvent<{ slug?: string; state?: typeof studyState }>).detail;
      if (detail?.slug === slug && detail.state) setStudyState(detail.state);
    };
    window.addEventListener("norte:material-progress", refresh);
    return () => window.removeEventListener("norte:material-progress", refresh);
  }, [slug]);

  const videos = useMemo(() => {
    if (!material) return [];
    return relatedVideos(
      catalog,
      material.discipline,
      material.topic_label ?? material.title,
      4,
      libraryCollection(material) === "enem" ? "enem" : "general",
    );
  }, [catalog, material]);

  const siblings = useMemo(() => {
    if (!material || !list) return { prev: null, next: null };
    const same = list.filter(
      (item) =>
        item.discipline === material.discipline &&
        libraryCollection(item) === libraryCollection(material),
    );
    const index = same.findIndex((item) => item.slug === material.slug);
    return {
      prev: index > 0 ? (same[index - 1] ?? null) : null,
      next: index >= 0 && index < same.length - 1 ? (same[index + 1] ?? null) : null,
    };
  }, [material, list]);

  // Link antigo de uma disciplina com fonte única: abre a aula equivalente do painel.
  const panel = material ? panelOnlyLink(material.discipline, `${material.topic_label ?? ""} ${material.title}`) : null;
  if (panel) return <Navigate to="/dashboard/painel-investigador" search={panel as never} replace />;

  if (!authLoading && !signedIn) {
    return (
      <LockedState
        image="study-desk"
        title={
          <>
            Material de <em>estudo</em>
          </>
        }
        description="Entre na sua conta para ler este material."
      />
    );
  }

  const back = edital ? (
    <SmartBackLink to="/dashboard/edital/$topicId" params={{ topicId: edital }} className="library-back">
      <ArrowLeft /> Voltar ao assunto do edital
    </SmartBackLink>
  ) : material && libraryCollection(material) === "enem" ? (
    <SmartBackLink to="/dashboard/enem" search={{ tab: "materiais" }} className="library-back">
      <ArrowLeft /> Materiais do ENEM
    </SmartBackLink>
  ) : (
    <SmartBackLink
      to="/dashboard/library"
      search={{
        collection: material && libraryCollection(material) === "subjects" ? "subjects" : "laws",
      }}
      className="library-back"
    >
      <ArrowLeft />{" "}
      {material && libraryCollection(material) === "subjects"
        ? `Materiais · ${material?.discipline ?? "disciplina"}`
        : `Legislação · ${material?.discipline ?? "biblioteca"}`}
    </SmartBackLink>
  );

  if (isPending && signedIn) {
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        {back}
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    );
  }

  if (isError || !material) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        {back}
        <div className="surface-card library-empty">
          <span className="metric-tile__icon h-12 w-12 rounded-2xl">
            <Library />
          </span>
          <div>
            <p className="font-semibold">Material não encontrado</p>
            <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">
              Ele pode ter sido despublicado ou ainda estar em revisão.
            </p>
          </div>
          <Button asChild>
            <Link to="/dashboard/library">Ver a biblioteca</Link>
          </Button>
        </div>
      </div>
    );
  }

  const sources = (material.legal_basis ?? []).filter((item) => item.title || item.url);
  const plan = safeBack(backToPlan);
  const readingControls = (
    <div className="lr-reading-controls no-print">
      <ReadingToc rootRef={sheetRef} watch={source} />
      <div className="lr-audio-host" ref={setAudioHost} />
    </div>
  );

  return (
    <article
      className={`nc-learning-workspace library-reading-workspace lr-themed lr-v3 space-y-2 pb-8 ${fm.containerClass}`}
      style={{ "--ak-tone": disciplineTheme(material.discipline).tone } as CSSProperties}
    >
      {fm.bar({
        kicker: material.discipline,
        title: material.title,
        onPrev: siblings.prev
          ? () =>
              void navigate({
                to: "/dashboard/library/$slug",
                params: { slug: siblings.prev!.slug },
              })
          : undefined,
        onNext: siblings.next
          ? () =>
              void navigate({
                to: "/dashboard/library/$slug",
                params: { slug: siblings.next!.slug },
              })
          : undefined,
        prevLabel: "Material anterior",
        nextLabel: "Próximo material",
        tools: toolsAreaFor(material.discipline),
        notesKey: `material:${material.slug}`,
        extra: (
          <>
          {fm.focus && readingControls}
          <Link
            to="/dashboard/question-trainer"
            search={
              {
                ...materialPracticeSearch({
                  subject: material.discipline,
                  topic: materialTopic(material.discipline, material.topic_label ?? material.title),
                  ...(materialLawSlug(material) ? { law: materialLawSlug(material)! } : {}),
                }),
                ...(libraryCollection(material) === "enem" ? { contest: "ENEM" } : {}),
              } as never
            }
            className="flex items-center gap-1 rounded-lg bg-emerald-400 px-3 py-2 text-sm font-bold text-emerald-950 hover:bg-emerald-300"
          >
            Questões
          </Link>
          </>
        ),
      })}
      {!fm.focus && <header className="lr-bar lr-bar--unified no-print" aria-label="Controles do material">
        <div className="lr-bar__nav">
            {plan && <Link to={plan.path as never} search={plan.search as never} className="lr-plan-back" title="Voltar ao painel do dia" aria-label="Voltar ao painel do dia"><ArrowLeft aria-hidden="true" /><span>Plano</span></Link>}
            {back}
        </div>
        <div className="lr-bar__title">
          <small>
            <ScrollText size={12} aria-hidden="true" /> {material.discipline}
            {material.topic_label && material.topic_label !== material.title ? ` · ${material.topic_label}` : ""}
          </small>
          <h1 title={material.title}>{material.title}</h1>
        </div>
        <ul className="lr-bar__meta">
          <li className="lr-meta-priority">
            <StudyPriorityBadges
              contestName={material.contest_name}
              discipline={material.discipline}
              topic={`${material.topic_label} ${material.title}`}
            />
          </li>
          <li>
            <Clock3 aria-hidden="true" /> {readingMinutes(material.body_md)} min
          </li>
        </ul>
        <div className="lr-bar__progress" aria-label="Progresso deste material">
          <progress value={studyState.progress} max={100} aria-label={`${studyState.progress}% do material lido`} />
          <strong>{studyState.progress}%</strong>
          <button
            type="button"
            title={studyState.completed ? "Material estudado" : "Marcar como estudado"}
            aria-label={studyState.completed ? "Material estudado" : "Marcar como estudado"}
            data-completed={studyState.completed || undefined}
            onClick={() => {
              const next = { progress: 100, completed: true, lastReadAt: new Date().toISOString() };
              saveMaterialStudyState(material.slug, next);
              markSlugRead(material.slug);
              setStudyState(next);
            }}
          >
            {studyState.completed ? <CheckCircle2 size={15} aria-hidden="true" /> : <Check size={15} aria-hidden="true" />}
            <span>{studyState.completed ? "Estudado" : "Concluir"}</span>
          </button>
        </div>
        <div className="lr-bar__tools">
          {readingControls}
          <span className="lr-share-control"><ShareStudyButton title={`${material.title} — ${material.discipline}`} /></span>
          {fm.compactButton}
        </div>
      </header>}
      <MaterialAudio title={material.title} text={source} resetKey={slug} compact host={audioHost}
        extra={<MaterialPrintButton title={material.title} compact targetRef={sheetRef}
          kicker={material.topic_label && material.topic_label !== material.title
            ? `${material.discipline} · ${material.topic_label}` : material.discipline} />}
      />

      <div className="lr-doc">
      {autoDone && (
        <div className="lr-autodone" role="status">
          <span><b>Leitura registrada.</b> Você percorreu todo o material, e ele já aparece como estudado no seu progresso.</span>
          {(() => {
            const link = panelLinkFor(material.discipline, `${material.topic_label ?? ""} ${material.title}`);
            return link ? <Link to="/dashboard/painel-investigador" search={{ d: link.d, a: link.a, v: "treino" } as never}>Treinar este assunto</Link> : null;
          })()}
          <button type="button" onClick={() => setAutoDone(false)} aria-label="Fechar aviso">×</button>
        </div>
      )}
      <LegalUpdateNotice review={material.legal_review} slug={material.slug} />
            {materialLawSlug(material) && (
              <Link
                to="/dashboard/legal-course/$slug"
                params={{ slug: materialLawSlug(material)! }}
                className="inline-flex min-h-11 items-center rounded-xl border px-3 text-sm font-semibold"
              >
                Estudar o texto oficial por artigo →
              </Link>
            )}

            <MaterialBody
              discipline={material.discipline}
              contestName={material.contest_name}
              source={source}
              legal={Boolean(materialLawSlug(material) || material.legal_review)}
              sheetRef={sheetRef}
            />

            {(sources.length > 0 || material.source_note) && (
              <details className="surface-card library-sources" aria-label="Fontes">
                <summary>Fontes e transparência <span>{sources.length} {sources.length === 1 ? "fonte" : "fontes"}</span></summary>
                {material.source_note && <p>{material.source_note}</p>}
                {sources.length > 0 && (
                  <ul>
                    {sources.map((source, index) => (
                      <li key={`${source.url ?? source.title}-${index}`}>
                        {source.url && isStudySourceUrl(source.url) ? (
                          <a href={source.url} target="_blank" rel="noopener noreferrer">
                            {source.title || source.url} <ExternalLink />
                          </a>
                        ) : (
                          <span>{source.title}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </details>
            )}
      {Array.isArray(material.quiz) && material.quiz.length > 0 && (
        <MaterialQuiz
          slug={material.slug}
          items={material.quiz}
          practice={{
            search: {
              ...materialPracticeSearch({
                subject: material.discipline,
                topic: materialTopic(material.discipline, material.topic_label ?? material.title),
                ...(materialLawSlug(material) ? { law: materialLawSlug(material)! } : {}),
              }),
              ...(libraryCollection(material) === "enem" ? { contest: "ENEM" } : {}),
            },
          }}
        />
      )}
      {(videos.length > 0 || material.summary) && (
        <details className="lr-extra">
          <summary>Complementos{videos.length > 0 ? ` · ${videos.length} ${videos.length === 1 ? "vídeo" : "vídeos"}` : ""}</summary>
          {material.summary && <p className="lr-extra__sum">{material.summary}</p>}
          <LibraryVideos
            videos={videos}
            {...(materialLawSlug(material) ? { law: { slug: materialLawSlug(material)!, materialSlug: material.slug } } : {})}
          />
        </details>
      )}

      {(() => {
        const link = panelLinkFor(material.discipline, `${material.topic_label ?? ""} ${material.title}`);
        return link ? (
          <Link to="/dashboard/painel-investigador" search={{ d: link.d, a: link.a, v: "treino" } as never} className="library-train no-print">
            <span><b>Treinar este assunto no painel</b><small>Questões do assunto, com teoria resumida e macetes</small></span>
            <ArrowRight aria-hidden="true" />
          </Link>
        ) : null;
      })()}
      <nav className="library-pager no-print" aria-label="Outros materiais da matéria">
        {siblings.prev ? (
          <Link to="/dashboard/library/$slug" params={{ slug: siblings.prev.slug }}>
            <span>
              <ArrowLeft /> Anterior
            </span>
            <strong>{siblings.prev.title}</strong>
          </Link>
        ) : (
          <span />
        )}
        {siblings.next ? (
          <Link
            to="/dashboard/library/$slug"
            params={{ slug: siblings.next.slug }}
            className="is-next"
          >
            <span>
              Próximo <ArrowRight />
            </span>
            <strong>{siblings.next.title}</strong>
          </Link>
        ) : (
          <span />
        )}
      </nav>
      </div>
    </article>
  );
}
