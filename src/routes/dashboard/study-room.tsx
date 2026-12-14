import { SmartBackLink } from "@/components/dashboard/SmartBackLink";
import "@/styles/study-enem-fit.css";
import "@/styles/material-pdf-page.css";
import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpenCheck,
  BrainCircuit,
  CheckCircle2,
  Coffee,
  ExternalLink,
  FileText,
  Headphones,
  Layers,
  Loader2,
  Pause,
  Play,
  PlayCircle,
  NotebookPen,
  RotateCcw,
  SkipForward,
  Timer as TimerIcon,
} from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuthStatus } from "@/hooks/useDashboard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Markdown } from "@/components/library/Markdown";
import { StudyPractice } from "@/components/library/StudyPractice";
import { LockedState } from "@/components/dashboard/PageHero";
import { youtubeEmbedUrl, youtubePlaylistUrl, youtubeSearchUrl } from "@/data/mediaCatalog";
import { readingMinutes, useStudyMaterial, useStudyMaterialList } from "@/lib/studyMaterials";
import { isPlaylistId, loadArsenal, mentionsTopic, type Arsenal } from "@/lib/arsenal";
import { AudioPlayer } from "@/components/media/AudioPlayer";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  advance,
  fmtClock,
  initialState,
  makeSegments,
  pause,
  skip,
  start,
  type Segment,
  type TimerState,
} from "@/lib/studyTimer";
import { cn } from "@/lib/utils";
import { Hint } from "@/components/ui/hint";
import { useStudyContext } from "@/components/study/useStudyContext";
import { StudySubjectPicker } from "@/components/study/StudySubjectPicker";
import { resolveStudySelection, STUDY_PICK_KEY, type StudySelection } from "@/lib/studySelection";
import { topicsFor } from "@/data/studyTopics";
import { libraryCollection } from "@/lib/libraryOrganization";
import { editalFold } from "@/lib/editalCatalog";
import { sameDiscipline } from "@/lib/disciplineHub";

function readSavedPick(): StudySelection | null {
  try {
    const v = JSON.parse(localStorage.getItem(STUDY_PICK_KEY) ?? "null") as StudySelection | null;
    return v && typeof v.subject === "string" ? v : null;
  } catch {
    return null;
  }
}

type Search = {
  edital?: string | undefined;
  subject?: string | undefined;
  topic?: string | undefined;
  kind?: string | undefined;
  minutes?: string | undefined;
  plan?: string | undefined;
  week?: string | undefined;
  key?: string | undefined;
};
// O roteador converte "60" em número ao ler a URL: aceita os dois.
const pick = (v: unknown) =>
  typeof v === "string" && v ? v : typeof v === "number" ? String(v) : undefined;

export const Route = createFileRoute("/dashboard/study-room")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    edital: pick(s["edital"]),
    subject: pick(s["subject"]),
    topic: pick(s["topic"]),
    kind: pick(s["kind"]),
    minutes: pick(s["minutes"]),
    plan: pick(s["plan"]),
    week: pick(s["week"]),
    key: pick(s["key"]),
  }),
  component: StudyRoomPage,
});

// ───────────────────────── Cronômetro ─────────────────────────

function useBlockTimer(storageKey: string, segments: Segment[]) {
  const load = React.useCallback((): TimerState => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as TimerState;
        if (segments[parsed.seg]) return advance(parsed, segments, Date.now()).state;
      }
    } catch {
      /* sem storage */
    }
    return initialState(segments);
  }, [storageKey, segments]);
  const [state, setState] = React.useState<TimerState>(load);
  // Se o bloco (ou o tempo programado) mudar, recarrega o estado daquele bloco.
  const loaded = React.useRef(storageKey);
  React.useEffect(() => {
    if (loaded.current !== storageKey) {
      loaded.current = storageKey;
      setState(load());
    }
  }, [storageKey, load]);
  const ref = React.useRef(state);
  ref.current = state;

  const beep = React.useCallback(() => {
    try {
      const Ctx =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new Ctx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 880;
      gain.gain.value = 0.08;
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch {
      /* sem áudio */
    }
  }, []);

  React.useEffect(() => {
    const id = window.setInterval(() => {
      if (!ref.current.running) return; // parado: nada a atualizar
      const r = advance(ref.current, segments, Date.now());
      if (r.changed) beep();
      setState(r.state);
    }, 250);
    return () => window.clearInterval(id);
  }, [segments, beep]);

  React.useEffect(() => {
    if (loaded.current !== storageKey) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      /* ignora */
    }
  }, [state, storageKey]);

  return {
    state,
    toggle: () =>
      setState((s) => (s.running ? pause(s, segments, Date.now()) : start(s, Date.now()))),
    skip: () => setState((s) => skip(s, segments, Date.now())),
    reset: () => setState(initialState(segments)),
  };
}

function TimerPanel({
  segments,
  storageKey,
  planned,
  onFinish,
  canRegister,
  registering,
  registered,
}: {
  segments: Segment[];
  storageKey: string;
  planned: number;
  onFinish: (studiedSeconds: number) => void;
  canRegister: boolean;
  registering: boolean;
  registered: boolean;
}) {
  const t = useBlockTimer(storageKey, segments);
  const { state } = t;
  const seg = segments[state.seg];
  const focusSegs = segments.filter((s) => s.type === "focus");
  const focusIndex = segments.slice(0, state.seg + 1).filter((s) => s.type === "focus").length;
  const studiedMin = Math.floor(state.studiedMs / 60_000);
  const pct = Math.min(100, Math.round((100 * state.studiedMs) / (planned * 60_000)));
  const onBreak = seg?.type === "break";

  React.useEffect(() => {
    document.title = state.running
      ? `${fmtClock(state.remainingMs)} · ${onBreak ? "Pausa" : "Foco"} — Norte Concurso`
      : "Sala de estudo — Norte Concurso";
    return () => {
      document.title = "Norte Concurso";
    };
  }, [state.running, state.remainingMs, onBreak]);

  return (
    <Card
      className={cn(
        "border-2",
        onBreak ? "border-emerald-500/50" : state.running ? "border-primary/60" : "",
      )}
    >
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <TimerIcon className="h-5 w-5 text-primary" /> Cronômetro de estudo
        </CardTitle>
        <CardDescription>
          {planned} min de estudo programados · foco{" "}
          {focusSegs.length > 1 ? "com pausas" : "contínuo"}.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center" role="timer" aria-live="off">
          <Badge
            className={cn("mb-2 gap-1", onBreak ? "bg-emerald-600" : "")}
            variant={onBreak ? "default" : "secondary"}
          >
            {onBreak ? (
              <>
                <Coffee className="h-3.5 w-3.5" /> Pausa
              </>
            ) : (
              <>
                <BrainCircuit className="h-3.5 w-3.5" /> Foco {focusIndex}/{focusSegs.length}
              </>
            )}
          </Badge>
          <p className="text-6xl font-black tabular-nums tracking-tight">
            {state.finished ? "00:00" : fmtClock(state.remainingMs)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {state.finished
              ? "Tempo programado concluído"
              : onBreak
                ? "Levante, beba água, descanse os olhos"
                : state.running
                  ? "Concentração total no assunto"
                  : "Pronto para começar"}
          </p>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs font-semibold">
            <span>Estudado</span>
            <span className="tabular-nums">
              {studiedMin} de {planned} min · {pct}%
            </span>
          </div>
          <Progress value={pct} className="h-2.5" />
        </div>

        <ol className="flex gap-1" aria-label="Fases do bloco">
          {segments.map((s, i) => (
            <Hint key={i} content={`${s.type === "focus" ? "Foco" : "Pausa"} ${s.ms / 60_000} min`}>
              <li
                className={cn(
                  "h-1.5 rounded-full",
                  i < state.seg || state.finished
                    ? s.type === "focus"
                      ? "bg-primary"
                      : "bg-emerald-500"
                    : i === state.seg
                      ? "bg-primary/60"
                      : "bg-muted",
                )}
                style={{ flexGrow: s.ms }}
              />
            </Hint>
          ))}
        </ol>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <Button onClick={t.toggle} disabled={state.finished} className="col-span-3 h-11">
            {state.running ? (
              <>
                <Pause className="h-4 w-4" /> Pausar
              </>
            ) : (
              <>
                <Play className="h-4 w-4" /> {state.studiedMs > 0 ? "Continuar" : "Iniciar estudo"}
              </>
            )}
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="col-span-2"
            onClick={t.skip}
            disabled={state.finished}
          >
            <SkipForward className="h-4 w-4" /> Pular fase
          </Button>
          <Button variant="outline" size="sm" onClick={t.reset} aria-label="Reiniciar cronômetro">
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>

        {canRegister && (
          <Button
            variant={state.finished ? "default" : "secondary"}
            className="w-full"
            disabled={registering || registered || state.studiedMs < 60_000}
            onClick={() => onFinish(Math.round(state.studiedMs / 1000))}
          >
            {registered ? (
              <>
                <CheckCircle2 className="h-4 w-4" /> Registrado no cronograma
              </>
            ) : registering ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              "Concluir e marcar como estudado"
            )}
          </Button>
        )}
        <p className="text-[0.7rem] text-muted-foreground">
          O tempo de pausa não conta como estudo. O cronômetro continua se você trocar de página e
          voltar.
        </p>
      </CardContent>
    </Card>
  );
}

// ───────────────────────── Página ─────────────────────────

function StudyRoomPage() {
  const liveSp = Route.useSearch();
  const navigate = Route.useNavigate();
  // Parâmetros vindos de um link são lidos uma vez (a cópia local nunca
  // muda) e removidos da barra de endereço; não devem continuar visíveis.
  const sp = React.useState(liveSp)[0];
  React.useEffect(() => {
    if (Object.values(liveSp).some((value) => value !== undefined))
      void navigate({ search: {}, replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só na montagem
  }, []);
  const { user, isLoading: authLoading } = useAuthStatus();
  const real = !!user && user.id !== "demo-user";
  // Disciplina e assunto: link do cronograma > última escolha neste aparelho > matéria prioritária do plano.
  const ctx = useStudyContext();
  const [saved] = React.useState<StudySelection | null>(() => readSavedPick());
  const [picked, setPicked] = React.useState<StudySelection | null>(null);
  const chosen = picked ?? resolveStudySelection({ subjects: ctx.subjects, suggested: ctx.suggested, urlSubject: sp.subject, urlTopic: sp.topic, saved });
  const subject = chosen.subject;
  const subjectTopics = React.useMemo(() => topicsFor(subject), [subject]);
  const topic = subjectTopics.includes(chosen.topic) ? chosen.topic : (subjectTopics[0] ?? "");
  // Vindo do hub, do edital ou do cronograma, o assunto já está definido: o seletor só abre se o aluno pedir.
  const fromContext = !!(sp.subject || sp.edital || sp.plan);
  const [changing, setChanging] = React.useState(false);
  const choose = (next: StudySelection) => {
    setPicked(next);
    try {
      localStorage.setItem(STUDY_PICK_KEY, JSON.stringify(next));
    } catch {
      /* armazenamento indisponível */
    }
  };
  const planned = Math.max(5, Math.min(240, Number(sp.minutes) || 30));
  const segments = React.useMemo(() => makeSegments(planned), [planned]);
  const storageKey = `norte_room_${sp.key ?? `${subject}|${topic}`}_${planned}_${sp.week ?? ""}`;

  const { data: list, isPending } = useStudyMaterialList(real);
  // Só materiais da disciplina escolhida e do assunto escolhido. Nada de outra matéria, nem de outro assunto
  // da mesma matéria que apenas compartilhe palavras (ex.: "administrativos").
  const exact = React.useMemo(() => {
    // O rótulo do material pode vir numerado ("3. Poderes administrativos"): compara só o nome do assunto.
    const topicName = (label: string) => editalFold(label.replace(/^\s*\d+\s*[.)-]\s*/, ""));
    const topicKey = topicName(topic);
    return (list ?? [])
      .filter(
        (m) =>
          libraryCollection(m) !== "enem" &&
          sameDiscipline(m.discipline, subject) &&
          topicName(m.topic_label ?? "") === topicKey,
      )
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((m) => ({ m, score: 1 }));
  }, [list, subject, topic]);
  const [slug, setSlug] = React.useState<string | null>(null);
  // O material aberto vale só enquanto pertence ao assunto atual (trocar de matéria não o mantém).
  const currentSlug = slug && exact.some((r) => r.m.slug === slug) ? slug : (exact[0]?.m.slug ?? "");
  const { data: material, isPending: loadingMaterial } = useStudyMaterial(
    currentSlug,
    real && !!currentSlug,
  );

  const qc = useQueryClient();
  const { data: arsenal } = useQuery<Arsenal>({
    queryKey: ["arsenal", user?.id, subject, topic],
    enabled: real && !!subject,
    staleTime: 5 * 60_000,
    queryFn: () => loadArsenal(qc, user!.id, subject, topic),
  });
  // Só videoaulas catalogadas para o assunto escolhido (sem as "gerais da matéria").
  const topicVideos = arsenal?.videosAreTopic ? arsenal.videos : [];
  const [videoId, setVideoId] = React.useState<string | null>(null);
  const activeVideo = topicVideos.find((v) => v.id === videoId) ?? topicVideos[0];
  const podcasts = (arsenal?.podcasts ?? []).filter((p) => mentionsTopic(topic, p.title));
  const [podcastId, setPodcastId] = React.useState<string | null>(null);
  const activePodcast = podcasts.find((p) => p.id === podcastId) ?? podcasts[0];

  const [notes, setNotes] = React.useState(() => {
    try {
      return localStorage.getItem(`${storageKey}_notes`) ?? "";
    } catch {
      return "";
    }
  });
  React.useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        localStorage.setItem(`${storageKey}_notes`, notes);
      } catch {
        /* ignora */
      }
    }, 400);
    return () => window.clearTimeout(id);
  }, [notes, storageKey]);

  const [registering, setRegistering] = React.useState(false);
  const [registered, setRegistered] = React.useState(false);
  const canRegister = !!(user && sp.plan && sp.week && sp.key && sp.kind);

  async function register(studiedSeconds: number) {
    if (!user || !sp.plan || !sp.week || !sp.key) return;
    setRegistering(true);
    const { error } = await supabase.from("study_plan_checks").upsert(
      {
        user_id: user.id,
        plan_id: sp.plan,
        week_start: sp.week,
        block_key: sp.key,
        subject,
        kind: sp.kind ?? "Teoria",
        topics: topic ? [topic] : [],
        minutes: planned,
        actual_seconds: studiedSeconds,
      },
      { onConflict: "user_id,plan_id,week_start,block_key" },
    );
    setRegistering(false);
    if (error) {
      toast.error("Não foi possível registrar. Tente novamente.");
      return;
    }
    setRegistered(true);
    toast.success("Bloco registrado no seu cronograma.");
  }

  if (authLoading)
    return (
      <div className="flex justify-center py-16">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" aria-label="Carregando" />
      </div>
    );
  if (!real)
    return (
      <LockedState
        image="study-desk"
        title={
          <>
            Sala de <em>estudo</em>
          </>
        }
        description="Entre na sua conta para estudar com o cronômetro e o material do seu cronograma."
      />
    );
  if (!subject) {
    return (
      <div className="mx-auto max-w-xl space-y-4 py-10 text-center">
        <p className="text-lg font-bold">{ctx.loading ? "Carregando suas disciplinas…" : "Ainda não há disciplinas para estudar."}</p>
      </div>
    );
  }

  const questionSearch = sp.edital
    ? { syllabus: sp.edital, go: "1" }
    : { area: subject, go: "1", ...(topic ? { topic } : {}) };

  return (
    <div className="study-room w-full space-y-5">
      {(!fromContext || changing) && (
        <StudySubjectPicker
          subjects={ctx.subjects}
          suggested={ctx.suggested}
          subject={subject}
          topic={topic}
          topics={subjectTopics}
          onChange={(next) => {
            choose(next);
            setChanging(false);
          }}
        />
      )}
      <div className="workspace-banner workspace-banner--study-room">
        {(sp.edital || sp.plan) && (
          <Button asChild variant="ghost" size="sm" className="-ml-2 mb-2 gap-1.5">
            {sp.edital ? (
              <SmartBackLink to="/dashboard/edital/$topicId" params={{ topicId: sp.edital }}>
                <ArrowLeft className="h-4 w-4" /> Voltar ao assunto do edital
              </SmartBackLink>
            ) : (
              <SmartBackLink to="/dashboard/study-coach">
                <ArrowLeft className="h-4 w-4" /> Voltar ao cronograma
              </SmartBackLink>
            )}
          </Button>
        )}
        {sp.kind && (
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">{sp.kind}</Badge>
            <Badge variant="secondary">{planned} min</Badge>
          </div>
        )}
        <h1 className="mt-2 text-2xl font-black leading-tight md:text-3xl">{topic || subject}</h1>
        <p className="text-sm text-muted-foreground">
          {subject}
          {fromContext && !changing && (
            <>
              {" · "}
              <button
                type="button"
                onClick={() => setChanging(true)}
                className="font-semibold text-primary hover:underline"
              >
                Trocar assunto
              </button>
            </>
          )}
        </p>
        <nav className="mt-3 flex flex-wrap gap-2" aria-label="Praticar este assunto">
          <Link
            to="/dashboard/question-trainer"
            search={questionSearch}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border/80 bg-background/40 px-3 py-2 text-sm font-semibold hover:border-primary/60"
          >
            <BookOpenCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> Praticar questões deste assunto
          </Link>
          <Link
            to="/dashboard/flashcards"
            search={{ subject, ...(topic ? { topic } : {}) }}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border/80 bg-background/40 px-3 py-2 text-sm font-semibold hover:border-primary/60"
          >
            <Layers className="h-4 w-4 text-cyan-600 dark:text-cyan-400" /> Flashcards do assunto
          </Link>
        </nav>
      </div>

      <div className="grid gap-5">
        <div className="space-y-5">
          {/* Material: sem moldura de cartão, para a folha ficar como a da Biblioteca. */}
          <section className="space-y-3" aria-labelledby="study-material-title">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 id="study-material-title" className="flex items-center gap-2 text-base font-bold">
                <FileText className="h-5 w-5 text-primary" /> Material de estudo
              </h2>
              <p className="text-sm text-muted-foreground">
                {isPending
                  ? "Buscando na Biblioteca…"
                  : exact.length
                    ? `${exact.length} ${exact.length === 1 ? "material encontrado" : "materiais encontrados"} para este assunto.`
                    : "Ainda não há material escrito deste assunto."}
              </p>
            </div>
            <div className="space-y-4">
              {exact.length > 1 && (
                <label className="flex flex-col gap-1 text-sm font-semibold">
                  Material
                  <select
                    value={currentSlug ?? ""}
                    onChange={(e) => setSlug(e.target.value)}
                    className="h-11 rounded-lg border border-border bg-background px-3 text-sm font-medium text-foreground"
                  >
                    {exact.slice(0, 8).map(({ m, score }) => (
                      <option key={m.slug} value={m.slug}>
                        {score > 0 ? "★ " : ""}
                        {m.title}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              {currentSlug && loadingMaterial && (
                <Loader2
                  className="mx-auto h-5 w-5 animate-spin text-muted-foreground"
                  aria-label="Carregando material"
                />
              )}
              {material && (
                <article>
                  <h2 className="text-lg font-bold">{material.title}</h2>
                  <p className="mb-3 text-xs text-muted-foreground">
                    {material.topic_label} · {readingMinutes(material.body_md)} min de leitura
                  </p>
                  <div className="surface-card library-body">
                    <Markdown source={material.body_md} />
                  </div>
                  <Link
                    to="/dashboard/library/$slug"
                    params={{ slug: material.slug }}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    Abrir na Biblioteca <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/dashboard/disciplinas"
                    search={{ d: subject } as never}
                    className="ml-4 mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    Ver a disciplina completa
                  </Link>
                  <StudyPractice
                    flashcards={material.flashcards ?? []}
                    quiz={material.quiz ?? []}
                    slug={material.slug}
                    subject={material.discipline}
                    topic={material.topic_label}
                  />
                </article>
              )}
              {!isPending && exact.length === 0 && (
                <div className="space-y-2 rounded-xl border border-dashed p-5 text-sm text-muted-foreground">
                  <p>
                    Nenhum material cadastrado para "{topic || subject}". Resolva questões deste
                    assunto e registre o que aprendeu nas anotações.
                  </p>
                  <Link
                    to="/dashboard/library"
                    search={{ q: subject, back: undefined, collection: libraryCollection({ slug: "", discipline: subject }) === "subjects" ? "subjects" : "laws" }}
                    className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                  >
                    Ver os materiais de {subject} na Biblioteca <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </section>

          {/* Videoaulas */}
          <Card className="study-room-videos">
            <CardHeader className="flex-row items-start justify-between gap-3 space-y-0 pb-3">
              <div className="min-w-0">
                <CardTitle className="flex items-center gap-2 text-base">
                  <PlayCircle className="h-5 w-5 shrink-0 text-primary" /> Videoaulas gratuitas
                </CardTitle>
                <CardDescription className="mt-1 text-[13px] leading-snug">
                  {activeVideo
                    ? `${topicVideos.length} ${topicVideos.length === 1 ? "aula" : "aulas"} para "${topic}", do YouTube.`
                    : "Ainda não há videoaulas catalogadas para este assunto."}
                </CardDescription>
              </div>
              {activeVideo && (
                <a
                  href={
                    isPlaylistId(activeVideo.id)
                      ? youtubePlaylistUrl(activeVideo.id)
                      : `https://www.youtube.com/watch?v=${activeVideo.id}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-border px-2.5 text-xs font-semibold text-primary hover:border-primary/60"
                  aria-label="Abrir no YouTube"
                >
                  YouTube <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </CardHeader>
            <CardContent className="space-y-3">
              {activeVideo ? (
                <>
                  <div className="overflow-hidden rounded-xl border bg-black">
                    <div className="aspect-video w-full">
                      <iframe
                        key={activeVideo.id}
                        src={
                          isPlaylistId(activeVideo.id)
                            ? youtubeEmbedUrl(activeVideo.id)
                            : `https://www.youtube-nocookie.com/embed/${activeVideo.id}?rel=0`
                        }
                        title={activeVideo.title}
                        className="h-full w-full"
                        loading="lazy"
                        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                      />
                    </div>
                  </div>
                  {topicVideos.length > 1 && (
                    <ul className="grid gap-1.5" aria-label="Outras aulas">
                      {topicVideos.map((v, idx) => {
                        const on = v.id === activeVideo.id;
                        const playlist = isPlaylistId(v.id);
                        return (
                          <li key={v.id}>
                            <button
                              type="button"
                              onClick={() => setVideoId(v.id)}
                              aria-current={on || undefined}
                              className={cn(
                                "flex w-full items-center gap-3 rounded-xl border p-2 text-left transition-colors",
                                on ? "border-primary/70 bg-primary/10" : "border-border/70 hover:border-primary/50",
                              )}
                            >
                              <span className="relative grid h-12 w-20 shrink-0 place-items-center overflow-hidden rounded-lg bg-muted">
                                {playlist ? (
                                  <PlayCircle className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                                ) : (
                                  <img
                                    src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`}
                                    alt=""
                                    loading="lazy"
                                    className="h-full w-full object-cover"
                                  />
                                )}
                                {on && (
                                  <span className="absolute inset-0 grid place-items-center bg-black/50" aria-label="Tocando agora">
                                    <PlayCircle className="h-6 w-6 text-white" aria-hidden="true" />
                                  </span>
                                )}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="line-clamp-2 text-[13px] font-semibold leading-snug text-foreground">{v.title}</span>
                                <span className="mt-0.5 block text-[11.5px] text-muted-foreground">
                                  {playlist ? "Curso completo" : `Aula ${idx + 1}`}
                                </span>
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </>
              ) : (
                <a
                  href={youtubeSearchUrl(topic || subject)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  Buscar aulas grátis deste assunto no YouTube{" "}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </CardContent>
          </Card>

          {/* Podcasts: só aparece quando há episódios */}
          {activePodcast && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Headphones className="h-5 w-5 text-primary" /> Podcasts de estudo
              </CardTitle>
              <CardDescription>
                {activePodcast
                  ? "Reforce o assunto em áudio."
                  : "Ainda não há podcasts desta matéria. Os episódios gerados no NotebookLM chegam em breve."}
              </CardDescription>
            </CardHeader>
            {activePodcast && (
              <CardContent className="space-y-3">
                <AudioPlayer
                  src={activePodcast.src}
                  title={activePodcast.title}
                  subtitle={activePodcast.discipline}
                  resumeKey={activePodcast.id}
                />
                {podcasts.length > 1 && (
                  <div className="flex flex-wrap gap-2">
                    {podcasts.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPodcastId(p.id)}
                        className={cn(
                          "rounded-full border px-3 py-1 text-xs font-semibold",
                          p.id === activePodcast.id
                            ? "border-primary bg-primary text-primary-foreground"
                            : "hover:border-primary/50",
                        )}
                      >
                        {p.title}
                      </button>
                    ))}
                  </div>
                )}
              </CardContent>
            )}
          </Card>
          )}

          {/* Anotações */}
          <Card className="study-room-notes">
            <CardHeader className="space-y-1 pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <NotebookPen className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" /> Anotações da sessão
              </CardTitle>
              <CardDescription className="text-[13px] leading-snug">
                Só neste aparelho. Ao final, escreva 3 pontos que não pode esquecer.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                aria-label="Anotações"
                rows={4}
                className="min-h-28 resize-y text-[15px]"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Resumo com as suas palavras, dúvidas, pegadinhas da banca…"
              />
            </CardContent>
          </Card>
        </div>

        <aside className="space-y-5">
          {canRegister && (
            <TimerPanel
              segments={segments}
              storageKey={storageKey}
              planned={planned}
              canRegister={canRegister}
              registering={registering}
              registered={registered}
              onFinish={(s) => void register(s)}
            />
          )}


        </aside>
      </div>
    </div>
  );
}
