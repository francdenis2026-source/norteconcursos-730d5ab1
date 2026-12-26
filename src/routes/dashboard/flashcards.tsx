import { MaterialSignature } from "@/components/brand/MaterialSignature";
import { AreaWait } from "@/components/dashboard/AreaWait";
import { materialTopic } from "@/lib/materialPractice";
import { scrollAppToTop } from "@/lib/appScroll";
import { PlanGate } from "@/components/dashboard/PlanGate";
import { platformDate } from "@/lib/platformClock";
import { acreDate } from "@/lib/acreTime";
import { canonicalSubject } from "@/lib/subjects";
import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  CalendarCheck,
  Layers,
  Loader2,
  Pencil,
  Plus,
  RotateCw,
  Search,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuthStatus } from "@/hooks/useDashboard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { LockedState } from "@/components/dashboard/PageHero";
import { confirmDialog } from "@/lib/confirm";
import { formatInterval, nextState, RATING_LABEL, type Rating } from "@/lib/flashcards";
import { CAREERS } from "@/lib/studyEngine";
import { topicsFor } from "@/data/studyTopics";
import { cn } from "@/lib/utils";
import { VisualCardsHub } from "@/components/flashcards/VisualCardsHub";

type Mode = "visual" | "deck" | "lab";
const StudyLab = React.lazy(() => import("@/components/lab/StudyLab"));

function ModeSwitch({ mode, onMode }: { mode: Mode; onMode: (m: Mode) => void }) {
  return (
    <div className="vcx-mode" role="group" aria-label="Modo dos flashcards">
      <button type="button" aria-pressed={mode === "visual"} onClick={() => onMode("visual")}>
        Acervo visual
      </button>
      <button type="button" aria-pressed={mode === "deck"} onClick={() => onMode("deck")}>
        Meus cartões
      </button>
      <button type="button" aria-pressed={mode === "lab"} onClick={() => onMode("lab")}>
        Laboratório
      </button>
    </div>
  );
}

function FlashcardsArea() {
  const s = Route.useSearch();
  const navigate = Route.useNavigate();
  const [chosen, setMode] = React.useState<Mode>(s.planned || s.subject || s.topic ? "deck" : "visual");
  // O endereço guarda a área do Laboratório: dá para voltar, salvar e mandar o link.
  const mode: Mode = s.lab ? "lab" : chosen;
  const sw = <ModeSwitch mode={mode} onMode={(m) => {
    setMode(m === "lab" ? "visual" : m);
    if (m === "lab") void navigate({ search: { lab: "conectivos" } });
    else if (s.lab) void navigate({ search: {} });
  }} />;
  if (mode === "lab") return (
    <React.Suspense fallback={<AreaWait label="Abrindo o Laboratório…" />}>
      <StudyLab modeSwitch={sw} lab={s.lab} onLab={(lab) => void navigate({ search: { lab }, replace: true, resetScroll: false })} />
    </React.Suspense>
  );
  return mode === "visual" ? <VisualCardsHub key={`${s.area}:${s.assunto}:${s.peca}`} modeSwitch={sw} initialArea={s.area} initialTopic={s.assunto} initialPiece={s.peca} /> : <FlashcardsPage modeSwitch={sw} />;
}

export const Route = createFileRoute("/dashboard/flashcards")({
  validateSearch: (
    s: Record<string, unknown>,
  ): {
    planned?: string | undefined;
    subject?: string | undefined;
    topic?: string | undefined;
    /** Estudo visual já aberto na área, no assunto ou em uma peça. */
    area?: string | undefined;
    assunto?: string | undefined;
    peca?: string | undefined;
    /** Área do Laboratório de lógica e matemática. */
    lab?: string | undefined;
  } => ({
    lab: typeof s["lab"] === "string" && /^[a-z]{1,20}$/.test(s["lab"]) ? s["lab"] : undefined,
    area: typeof s["area"] === "string" ? s["area"] : undefined,
    assunto: typeof s["assunto"] === "string" ? s["assunto"] : undefined,
    peca: typeof s["peca"] === "string" ? s["peca"] : undefined,
    planned: s["planned"] === "1" ? "1" : undefined,
    subject: typeof s["subject"] === "string" ? s["subject"] : undefined,
    topic: typeof s["topic"] === "string" ? s["topic"] : undefined,
  }),
  component: () => (
    <PlanGate feature="flashcards" title="Estudo visual">
      <FlashcardsArea />
    </PlanGate>
  ),
});

interface Card_ {
  id: string;
  subject: string;
  topic: string | null;
  front: string;
  back: string;
  ease: number;
  interval_days: number;
  reps: number;
  lapses: number;
  due_at: string;
  last_reviewed_at: string | null;
}

const SUBJECTS = [...new Set(CAREERS.flatMap((c) => c.subjects.map((s) => s.name)))].sort((a, b) =>
  a.localeCompare(b, "pt-BR"),
);
const RATINGS: Rating[] = ["again", "hard", "good", "easy"];
const RATING_STYLE: Record<Rating, string> = {
  again: "border-rose-500/50 bg-rose-500/10 hover:bg-rose-500/20",
  hard: "border-amber-500/50 bg-amber-500/10 hover:bg-amber-500/20",
  good: "border-emerald-500/50 bg-emerald-500/10 hover:bg-emerald-500/20",
  easy: "border-sky-500/50 bg-sky-500/10 hover:bg-sky-500/20",
};
const isSameAcreDay = (iso: string | null) =>
  !!iso &&
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Rio_Branco" }).format(new Date(iso)) ===
    new Intl.DateTimeFormat("en-CA", { timeZone: "America/Rio_Branco" }).format(platformDate());

function CardForm({
  initial,
  onSave,
  onCancel,
}: {
  initial: { subject: string; topic: string; front: string; back: string; id?: string };
  onSave: (v: {
    subject: string;
    topic: string;
    front: string;
    back: string;
    id?: string;
  }) => Promise<void>;
  onCancel?: () => void;
}) {
  const [v, setV] = React.useState(initial);
  const [busy, setBusy] = React.useState(false);
  const topics = React.useMemo(() => topicsFor(v.subject), [v.subject]);
  const ok = v.subject && v.front.trim() && v.back.trim();
  return (
    <form
      className="space-y-3"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!ok) return;
        setBusy(true);
        await onSave(v);
        setBusy(false);
        if (!initial.id) setV({ ...v, front: "", back: "" });
      }}
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="fc-subject">Matéria</Label>
          <select
            id="fc-subject"
            value={v.subject}
            onChange={(e) => setV({ ...v, subject: e.target.value, topic: "" })}
            className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="">Escolha…</option>
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="fc-topic">Assunto (opcional)</Label>
          <Input
            id="fc-topic"
            list="fc-topics"
            value={v.topic}
            maxLength={120}
            onChange={(e) => setV({ ...v, topic: e.target.value })}
            placeholder="Ex.: Crase"
          />
          <datalist id="fc-topics">
            {topics.map((t) => (
              <option key={t} value={t} />
            ))}
          </datalist>
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="fc-front">Pergunta (frente)</Label>
        <Textarea
          id="fc-front"
          value={v.front}
          maxLength={600}
          rows={2}
          onChange={(e) => setV({ ...v, front: e.target.value })}
          placeholder="Uma pergunta objetiva, que se responde de cabeça."
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="fc-back">Resposta (verso)</Label>
        <Textarea
          id="fc-back"
          value={v.back}
          maxLength={1500}
          rows={3}
          onChange={(e) => setV({ ...v, back: e.target.value })}
          placeholder="A resposta curta. Lei seca: confira o texto vigente antes de decorar."
        />
      </div>
      <div className="flex gap-2">
        <Button type="submit" disabled={!ok || busy}>
          {busy ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : initial.id ? (
            "Salvar alterações"
          ) : (
            "Adicionar aos meus cartões"
          )}
        </Button>
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancelar
          </Button>
        )}
      </div>
    </form>
  );
}

function FlashcardsPage({ modeSwitch }: { modeSwitch: React.ReactNode }) {
  const { user, isLoading: authLoading } = useAuthStatus();
  const routeSearch = Route.useSearch();
  const navigate = Route.useNavigate();
  // Parâmetros vindos de um link são lidos uma vez (a cópia local abaixo nunca
  // muda) e removidos da barra de endereço; não devem continuar visíveis.
  const [search] = React.useState(routeSearch);
  React.useEffect(() => {
    if (routeSearch.planned || routeSearch.subject || routeSearch.topic)
      void navigate({ search: {}, replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só na montagem
  }, []);
  const [cards, setCards] = React.useState<Card_[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [tab, setTab] = React.useState<"study" | "cards">(
    search.planned === "1" ? "study" : search.subject || search.topic ? "cards" : "study",
  );
  const [queue, setQueue] = React.useState<Card_[]>([]);
  const [flipped, setFlipped] = React.useState(false);
  const [reviewed, setReviewed] = React.useState(0);
  const [ratingBusy, setRatingBusy] = React.useState(false);
  const ratingLock = React.useRef(false);
  const [studySubject, setStudySubject] = React.useState(
    search.subject ? canonicalSubject(search.subject) : "all",
  );
  const [editing, setEditing] = React.useState<Card_ | null>(null);
  const [filter, setFilter] = React.useState(
    search.subject ? canonicalSubject(search.subject) : "all",
  );
  const [query, setQuery] = React.useState("");
  const real = !!user && user.id !== "demo-user";
  React.useEffect(() => {
    setStudySubject(search.subject ? canonicalSubject(search.subject) : "all");
    setFilter(search.subject ? canonicalSubject(search.subject) : "all");
    if (search.planned === "1") setTab("study");
  }, [search.subject, search.topic, search.planned]);

  const load = React.useCallback(async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from("flashcards")
      .select("*")
      .eq("user_id", user.id)
      .order("due_at", { ascending: true })
      .limit(3000);
    if (error) {
      toast.error("Não foi possível carregar seus flashcards.");
      setLoading(false);
      return;
    }
    setCards(
      ((data as Card_[] | null) ?? []).map((card) => ({
        ...card,
        subject: canonicalSubject(card.subject),
      })),
    );
    setLoading(false);
  }, [user]);

  React.useEffect(() => {
    if (authLoading) return;
    if (!real) {
      setLoading(false);
      return;
    }
    void load();
  }, [authLoading, real, load]);

  const dueNow = React.useMemo(
    () =>
      cards.filter(
        (c) =>
          new Date(c.due_at) <= platformDate() &&
          (!search.topic ||
            materialTopic(c.subject, c.topic ?? "") ===
              materialTopic(search.subject ?? c.subject, search.topic)),
      ),
    [cards, search.subject, search.topic],
  );
  const doneToday = cards.filter((c) => isSameAcreDay(c.last_reviewed_at)).length;

  const startSession = React.useCallback(() => {
    const pool = dueNow
      .filter((c) => studySubject === "all" || c.subject === studySubject)
      .slice(0, 30);
    setQueue(pool);
    setFlipped(false);
    setReviewed(0);
  }, [dueNow, studySubject]);

  React.useEffect(() => {
    if (!loading && tab === "study")
      startSession(); /* eslint-disable-next-line react-hooks/exhaustive-deps */
  }, [loading, tab, studySubject]);

  const current = queue[0];

  const rate = React.useCallback(
    async (rating: Rating) => {
      const card = queue[0];
      if (!card || !user || ratingLock.current) return;
      ratingLock.current = true;
      setRatingBusy(true);
      const next = nextState(card, rating);
      const patch = {
        ease: next.ease,
        interval_days: next.interval_days,
        reps: next.reps,
        lapses: next.lapses,
        due_at: next.due_at,
        last_reviewed_at: platformDate().toISOString(),
      };
      try {
        const [a, b] = await Promise.all([
          supabase.from("flashcards").update(patch).eq("id", card.id).eq("user_id", user.id),
          supabase.from("flashcard_reviews").insert({ user_id: user.id, card_id: card.id, rating }),
        ]);
        if (a.error || b.error) {
          await load();
          setQueue([]);
          setReviewed(0);
          setFlipped(false);
          toast.error("A revisão não foi confirmada. Seus cartões foram atualizados; inicie a sessão novamente.");
          return;
        }
        setQueue((q) => (rating === "again" ? [...q.slice(1), { ...card, ...next }] : q.slice(1)));
        setCards((cs) => cs.map((c) => (c.id === card.id ? { ...c, ...patch } : c)));
        setReviewed((n) => n + 1);
        setFlipped(false);
      } catch {
        await load();
        setQueue([]);
        setReviewed(0);
        setFlipped(false);
        toast.error("Falha de conexão ao salvar a revisão. Confira seus cartões e tente novamente.");
      } finally {
        ratingLock.current = false;
        setRatingBusy(false);
      }
    },
    [load, queue, user],
  );

  // Atalhos: espaço vira o cartão; 1 a 4 avaliam.
  React.useEffect(() => {
    if (tab !== "study" || !current) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (/INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped && ["1", "2", "3", "4"].includes(e.key))
        void rate(RATINGS[Number(e.key) - 1]!);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tab, current, flipped, rate]);

  async function save(v: {
    subject: string;
    topic: string;
    front: string;
    back: string;
    id?: string;
  }) {
    if (!user) return;
    const row = {
      subject: v.subject,
      topic: v.topic.trim() || null,
      front: v.front.trim(),
      back: v.back.trim(),
    };
    const { error } = v.id
      ? await supabase.from("flashcards").update(row).eq("id", v.id).eq("user_id", user.id)
      : await supabase.from("flashcards").insert({ ...row, user_id: user.id });
    if (error) {
      toast.error("Não foi possível salvar o cartão.");
      return;
    }
    toast.success(
      v.id ? "Cartão atualizado." : "Cartão adicionado. Ele já entra na revisão de hoje.",
    );
    setEditing(null);
    await load();
  }

  async function remove(c: Card_) {
    if (!user) return;
    if (
      !(await confirmDialog({
        title: "Excluir cartão?",
        message: `"${c.front.slice(0, 80)}" será excluído dos seus cartões. Esta ação não pode ser desfeita.`,
        confirmLabel: "Excluir cartão",
      }))
    )
      return;
    const { error } = await supabase.from("flashcards").delete().eq("id", c.id).eq("user_id", user.id);
    if (error) {
      toast.error("Não foi possível excluir.");
      return;
    }
    toast.success("Cartão excluído.");
    await load();
  }

  if (authLoading || loading)
    return <AreaWait label="Carregando seus flashcards" />;
  if (!real)
    return (
      <LockedState
        image="toolkit"
        title={
          <>
            Meus <em>flashcards</em>
          </>
        }
        description="Entre na sua conta para criar cartões e revisá-los na hora certa."
      />
    );

  const subjectsInDeck = [...new Set(cards.map((c) => c.subject))].sort();
  const shown = cards.filter(
    (c) =>
      (filter === "all" || c.subject === filter) &&
      (!query ||
        `${c.front} ${c.back} ${c.topic ?? ""}`.toLowerCase().includes(query.toLowerCase())),
  );
  const sessionTotal = reviewed + queue.length;

  return (
    <div className="nc-learning-workspace question-workspace question-flashcards">
      <div className="vcx vcx--deck">
        <header className="vcx-bar">
          <div className="vcx-title">
            <h1>Meus cartões</h1>
            <p>Crie cartões e revise na hora certa</p>
          </div>
          {modeSwitch}
        </header>
      </div>

      <div className="question-workspace__metrics question-workspace__metrics--three">
        {[
          ["Para revisar agora", dueNow.length],
          ["Revisados hoje", doneToday],
          ["Total de cartões", cards.length],
        ].map(([l, v]) => (
          <div key={String(l)} className="question-workspace__metric">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted-foreground">
              {l}
            </p>
            <p className="text-2xl font-black tabular-nums">{v}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-2" role="tablist" aria-label="Flashcards">
        {(
          [
            ["study", "Estudar"],
            ["cards", "Meus cartões"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-semibold",
              tab === id
                ? "border-primary bg-primary text-primary-foreground"
                : "hover:border-primary/50",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "study" && (
        <Card>
          <CardHeader className="gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <CalendarCheck className="h-5 w-5 text-primary" /> Sessão de revisão
              </CardTitle>
              <CardDescription>
                Espaço vira o cartão · 1 Errei · 2 Difícil · 3 Bom · 4 Fácil
              </CardDescription>
            </div>
            <select
              aria-label="Matéria da sessão"
              value={studySubject}
              onChange={(e) => setStudySubject(e.target.value)}
              className="h-9 rounded-md border border-input bg-background px-2 text-sm"
            >
              <option value="all">Todas as matérias</option>
              {subjectsInDeck.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </CardHeader>
          <CardContent className="space-y-4">
            {cards.length === 0 ? (
              <div className="py-8 text-center text-sm text-muted-foreground">
                Seus cartões estão vazios.{" "}
                <button
                  className="font-semibold text-primary underline"
                  onClick={() => setTab("cards")}
                >
                  Crie o primeiro cartão
                </button>{" "}
                ou salve os flashcards de um material da Biblioteca.
              </div>
            ) : !current ? (
              <div className="space-y-2 py-8 text-center">
                <p className="text-lg font-bold">
                  {reviewed > 0
                    ? `Sessão concluída: ${reviewed} cartões revisados.`
                    : "Nada para revisar agora."}
                </p>
                <p className="text-sm text-muted-foreground">
                  Os próximos cartões voltam no tempo certo. Volte amanhã ou adicione novos cartões.
                </p>
              </div>
            ) : (
              <>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>
                      {current.subject}
                      {current.topic ? ` · ${current.topic}` : ""}
                    </span>
                    <span className="tabular-nums">
                      {reviewed}/{sessionTotal}
                    </span>
                  </div>
                  <Progress
                    value={sessionTotal ? (100 * reviewed) / sessionTotal : 0}
                    className="h-1.5"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setFlipped((f) => !f)}
                  aria-label={flipped ? "Ver a pergunta" : "Ver a resposta"}
                  className="flex min-h-56 w-full flex-col items-center justify-center gap-3 rounded-2xl border bg-gradient-to-br from-card to-muted/50 p-6 text-center shadow-sm transition-colors hover:border-primary/50"
                >
                  <span className="text-[0.6875rem] font-bold uppercase tracking-widest text-muted-foreground">
                    {flipped ? "Resposta" : "Pergunta · toque para virar"}
                  </span>
                  <span
                    className={cn(
                      "fc-face-text whitespace-pre-wrap leading-relaxed",
                      flipped ? "text-base" : "text-xl font-bold",
                    )}
                  >
                    {flipped ? current.back : current.front}
                  </span>
                </button>
                {flipped ? (
                  <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                    {RATINGS.map((r, i) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => void rate(r)}
                        disabled={ratingBusy}
                        aria-busy={ratingBusy}
                        className={cn(
                          "rounded-xl border p-3 text-center transition-colors",
                          RATING_STYLE[r],
                        )}
                      >
                        <span className="block text-sm font-bold">{RATING_LABEL[r]}</span>
                        <span className="block text-[0.7rem] text-muted-foreground">
                          {nextState(current, r).label}
                        </span>
                        <span className="sr-only">tecla {i + 1}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <Button className="w-full" onClick={() => setFlipped(true)}>
                    <RotateCw className="h-4 w-4" /> Mostrar resposta
                  </Button>
                )}
              </>
            )}
            <MaterialSignature />
          </CardContent>
        </Card>
      )}

      {tab === "cards" && (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-primary" />{" "}
                {editing ? "Editar cartão" : "Novo cartão"}
              </CardTitle>
              <CardDescription>
                Cartões bons têm uma ideia só. Escreva a pergunta como se fosse cair na prova.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CardForm
                key={editing?.id ?? "new"}
                initial={
                  editing
                    ? {
                        id: editing.id,
                        subject: editing.subject,
                        topic: editing.topic ?? "",
                        front: editing.front,
                        back: editing.back,
                      }
                    : {
                        subject: search.subject ?? "",
                        topic: search.topic ?? "",
                        front: "",
                        back: "",
                      }
                }
                onSave={save}
                {...(editing ? { onCancel: () => setEditing(null) } : {})}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="gap-3 md:flex-row md:items-center md:justify-between">
              <CardTitle>Meus cartões ({shown.length})</CardTitle>
              <div className="flex flex-wrap gap-2">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    aria-label="Buscar cartão"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Buscar"
                    className="h-9 w-40 pl-8"
                  />
                </div>
                <select
                  aria-label="Filtrar por matéria"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="h-9 rounded-md border border-input bg-background px-2 text-sm"
                >
                  <option value="all">Todas</option>
                  {subjectsInDeck.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </CardHeader>
            <CardContent>
              {shown.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  Nenhum cartão encontrado.
                </p>
              ) : (
                <ul className="divide-y">
                  {shown.map((c) => {
                    const due = new Date(c.due_at) <= platformDate();
                    return (
                      <li key={c.id} className="flex items-start justify-between gap-3 py-3">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold">{c.front}</p>
                          <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                            {c.back}
                          </p>
                          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[0.6875rem]">
                            <Badge variant="outline">{c.subject}</Badge>
                            {c.topic && <Badge variant="outline">{c.topic}</Badge>}
                            <span
                              className={cn(
                                "font-semibold",
                                due ? "text-amber-600 dark:text-amber-400" : "text-muted-foreground",
                              )}
                            >
                              {due
                                ? "Revisar agora"
                                : `Próxima: ${acreDate(c.due_at).toLocaleDateString("pt-BR", { timeZone: "America/Rio_Branco", day: "2-digit", month: "2-digit" })} (${formatInterval(c.interval_days)})`}
                            </span>
                          </div>
                        </div>
                        <div className="flex shrink-0 gap-1">
                          <Button
                            size="icon"
                            variant="ghost"
                            aria-label="Editar cartão"
                            onClick={() => {
                              setEditing(c);
                              scrollAppToTop();
                            }}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="text-destructive hover:bg-destructive/10"
                            aria-label="Excluir cartão"
                            onClick={() => void remove(c)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
