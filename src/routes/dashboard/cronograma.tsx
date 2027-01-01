import { plannedPractice } from "@/lib/plannedStudy";
import { AreaWait } from "@/components/dashboard/AreaWait";
import { examDaysLeft } from "@/lib/examClock";
import { buildRoadmap } from "@/lib/cronogramaRoadmap";
import { platformDate } from "@/lib/platformClock";
import { PCAC_EXAM_DATE } from "@/lib/pcAcreStudyPlan";
import { libraryCollection } from "@/lib/libraryOrganization";
import * as React from "react";
import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import {
  ArrowLeft, BookOpen, Play, CalendarClock, Layers, Loader2, Lock, Mic, NotebookPen, Plus, Sparkles, Target, Trash2, Trophy,
} from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuthStatus } from "@/hooks/useDashboard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSlidingTabIndicator } from "@/hooks/useSlidingTabIndicator";
import { LockedState, PageHero, HeroStat } from "@/components/dashboard/PageHero";
import { MODELOS_CRONOGRAMA, type ModeloCronograma } from "@/data/cronogramaModelos";
import {
  canonicalDiscipline, accuracy, buildWeek, catchUpMinutes, coverage, discStats, dueRevisions, essayMinutes, explainWeek, simuladoMinutes, studyPhase, isGenericDiscipline, EMPTY_PROGRESS, nextTopic, topicDone, withRealDiscStats,
  type CronoConfig, type CronoDisc, type TopicProgress,
} from "@/lib/cronograma";
import { usePerformanceOverview } from "@/hooks/usePerformanceOverview";
import { confirmDialog } from "@/lib/confirm";
import { checkFeatureAccess } from "@/lib/subscriptions.config";
import { acreDateKey, acreDaysAgoKey } from "@/lib/acreTime";
import { DayRun } from "@/components/cronograma/DayRun";
import { ContentTab, TheoryButton } from "@/components/cronograma/ContentTab";
import { useQuery } from "@tanstack/react-query";
import { useStudyMaterialList } from "@/lib/studyMaterials";
import { useMediaCatalog } from "@/lib/mediaStore";
import { buildTheoryIndex, findTheory, findVideoLesson, theoryTarget, type TheorySyllabus, type TheoryTarget } from "@/lib/cronogramaTeoria";
import { buildDaySteps, discColor } from "@/lib/cronogramaDia";
import { cn } from "@/lib/utils";
import { hasActiveEdital, activeEditalLabel } from "@/lib/cronogramaGuard";
import { MockService } from "@/services/mockService";
import { EditalFocusNotice } from "@/components/dashboard/EditalFocusNotice";


export const Route = createFileRoute("/dashboard/cronograma")({
  component: CronogramaPage,
  validateSearch: (s: Record<string, unknown>): { plano?: string | undefined; painel?: string | undefined } => ({
    plano: typeof s["plano"] === "string" ? s["plano"] : undefined,
    painel: typeof s["painel"] === "string" || typeof s["painel"] === "number" ? String(s["painel"]) : undefined,
  }),
});

interface Plan {
  id: string;
  name: string;
  model_id: string | null;
  custom: boolean;
  exam_date: string | null;
  config: CronoConfig;
}

const DAY_SHORT = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0];
const DAY_NAMES_FULL = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const uid = () => Math.random().toString(36).slice(2, 8);
const fmtH = (min: number) => `${Math.floor(min / 60)}h${min % 60 ? String(min % 60).padStart(2, "0") : ""}`;

function discsFromModel(m: ModeloCronograma): CronoDisc[] {
  return m.disciplinas.map((d, i) => ({
    id: `d${i}`, nome: d.nome, peso: d.peso, topicos: d.topicos.map((t, j) => ({ id: `d${i}.${j}`, t })),
    ...(d.pontos != null ? { pontos: d.pontos } : {}),
  }));
}

/** Catálogo para o cronograma personalizado: todas as disciplinas dos modelos, sem repetir. */
const CATALOGO = (() => {
  const map = new Map<string, ModeloCronograma["disciplinas"][number]>();
  for (const m of MODELOS_CRONOGRAMA)
    for (const d of m.disciplinas) if (!isGenericDiscipline(d.nome) && (!map.has(d.nome) || d.topicos.length > map.get(d.nome)!.topicos.length)) map.set(d.nome, d);
  return [...map.values()].sort((a, b) => a.nome.localeCompare(b.nome));
})();

function CronogramaPage() {
  const { user, isLoading, isAdmin } = useAuthStatus();
  const real = !!user && user.id !== "demo-user";
  // Criar cronograma é do Essencial para cima; no Gratuito os cronogramas já criados continuam abertos para leitura.
  const canCreate = isAdmin || checkFeatureAccess(user?.subscription_tier ?? "free", "cronograma").included;
  const [activeContest, setActiveContest] = React.useState<Awaited<ReturnType<typeof MockService.getFocusedContest>>>();
  const [plans, setPlans] = React.useState<Plan[] | null>(null);
  const [openId, setOpenId] = React.useState<string | "new" | null>(null);
  const liveSearch = Route.useSearch();
  const navigate = Route.useNavigate();
  // Os parâmetros iniciais (vindos de um link) são lidos uma vez (a cópia
  // local nunca muda) e removidos da barra de endereço.
  const { plano, painel } = React.useState(liveSearch)[0];
  React.useEffect(() => {
    if (liveSearch.plano || liveSearch.painel) void navigate({ search: {}, replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só na montagem
  }, []);
  const consumed = React.useRef(false);

  const load = React.useCallback(async () => {
    const { data } = await supabase.from("cronograma_plans").select("*").order("updated_at", { ascending: false });
    setPlans(
      ((data ?? []) as Plan[]).map((p) => ({
        ...p,
        // Plano PC-AC criado antes da retificação guardou 24/01/2027: a data oficial atual manda.
        exam_date: p.model_id?.startsWith("pcac-2026-") ? PCAC_EXAM_DATE : p.exam_date,
        config: { ...p.config, discs: p.config.discs.map((d) => ({ ...d, nome: canonicalDiscipline(d.nome) })) },
      })),
    );
  }, []);
  React.useEffect(() => {
    if (!isLoading && real) void load();
  }, [isLoading, real, load]);
  React.useEffect(() => {
    if (!real) return;
    void MockService.getFocusedContest().then(setActiveContest).catch(() => setActiveContest(undefined));
  }, [real]);

  // voltando da Biblioteca/Edital (?plano=…&painel=1): reabre o plano e o painel do dia uma única vez
  React.useEffect(() => {
    if (consumed.current || !plans || !plano) return;
    consumed.current = true;
    if (plans.some((p) => p.id === plano)) setOpenId(plano);
  }, [plans, plano]);

  if (isLoading || (real && !plans))
    return <AreaWait label="Carregando sua agenda" />;
  if (!real)
    return <LockedState image="journey" title={<>Agenda <em>por edital</em></>} description="Entre na sua conta para montar e acompanhar o seu cronograma de estudos por edital." />;

  const open = plans!.find((p) => p.id === openId);
  return (
    <div className="agenda-workspace-window mx-auto w-full max-w-none space-y-4">
      <PageHero image="journey" size="sm" kicker="Planejamento" icon={CalendarClock} title={<>Agenda <em>de estudos</em></>}
        description="Execute o cronograma do seu edital, acompanhe os tópicos concluídos e organize as atividades de cada dia.">
        <div className="page-hero__stats">
          <HeroStat icon={NotebookPen} label="Cronogramas" value={plans?.length ?? 0} />
          <HeroStat
            icon={Target}
            label="Próxima prova (dias)"
            value={(() => {
              const dates = (plans ?? [])
                .map((p) => p.exam_date)
                .filter((d): d is string => !!d)
                .map((d) => examDaysLeft(d) ?? -1)
                .filter((d) => d >= 0);
              return dates.length ? Math.min(...dates) : "—";
            })()}
          />
        </div>
      </PageHero>
      {openId === "new" && hasActiveEdital(activeContest) ? (
        <ActiveEditalLocked contest={activeContest!} onBack={() => setOpenId(null)} />
      ) : openId === "new" && !canCreate ? (
        <CreateLocked onBack={() => setOpenId(null)} />
      ) : openId === "new" ? (
        <NewPlan userId={user!.id} onBack={() => setOpenId(null)} onCreated={async (id) => { await load(); setOpenId(id); }} />
      ) : open ? (
        <PlanView key={open.id} plan={open} userId={user!.id} autoRun={painel === "1" && open.id === plano} onBack={() => setOpenId(null)}
          onChange={(p) => setPlans((all) => all!.map((x) => (x.id === p.id ? p : x)))}
          onDeleted={async () => { setOpenId(null); await load(); }} />
      ) : (
        <PlanList plans={plans!} onOpen={setOpenId} canCreate={canCreate} creationLocked={hasActiveEdital(activeContest)} editalLabel={hasActiveEdital(activeContest) ? activeEditalLabel(activeContest!) : undefined} />
      )}
    </div>
  );
}

function CreateLocked({ onBack }: { onBack: () => void }) {
  return (
    <div className="space-y-4 rounded-xl border bg-card p-6">
      <Button variant="ghost" size="sm" onClick={onBack}><ArrowLeft className="mr-1 h-4 w-4" /> Voltar</Button>
      <p className="font-bold">Montar cronograma por edital é do plano Essencial em diante</p>
      <p className="text-sm text-muted-foreground">
        Seus cronogramas já criados continuam disponíveis para consulta. Para criar um novo, conheça os planos.
      </p>
      <Button asChild><Link to="/dashboard/subscriptions">Ver planos</Link></Button>
    </div>
  );
}

function ActiveEditalLocked({ contest, onBack }: { contest: NonNullable<Awaited<ReturnType<typeof MockService.getFocusedContest>>>; onBack: () => void }) {
  return (
    <div className="space-y-4 rounded-xl border border-amber-500/30 bg-card p-6">
      <Button variant="ghost" size="sm" onClick={onBack}><ArrowLeft className="mr-1 h-4 w-4" /> Voltar</Button>
      <div className="flex items-start gap-4">
        <svg viewBox="0 0 48 48" aria-hidden="true" className="mt-1 h-10 w-10 shrink-0 text-amber-400">
          <path d="M14 21v-5a10 10 0 0 1 20 0v5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="10" y="20" width="28" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="24" cy="29" r="2" fill="currentColor" /><path d="M24 31v4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <div>
          <p className="font-bold">Seu edital ativo está protegido</p>
          <p className="mt-1 text-sm text-muted-foreground">O cronograma de <strong>{activeEditalLabel(contest)}</strong> está em foco. Para evitar misturar disciplinas e assuntos de cargos diferentes, não é possível criar ou trocar o planejamento enquanto este edital estiver ativo.</p>
          <Link className="mt-3 inline-flex text-sm font-semibold text-primary underline-offset-4 hover:underline" to="/dashboard/my-contest">Gerenciar meu concurso</Link>
        </div>
      </div>
    </div>
  );
}

function PlanList({ plans, onOpen, canCreate, creationLocked, editalLabel }: { plans: Plan[]; onOpen: (id: string | "new") => void; canCreate: boolean; creationLocked: boolean; editalLabel?: string | undefined }) {
  return (
    <div className="space-y-3">
      {plans.length === 0 && creationLocked && <Navigate to="/dashboard/plano-estudo-pcac" replace />}
      {plans.length === 0 && !creationLocked && (
        <p className="nc-empty-hint">
          Você ainda não tem cronograma. Escolha o modelo do edital do seu concurso: ele já traz as
          disciplinas e os tópicos, e a semana se ajusta ao que você estuda.
        </p>
      )}
    <div className="grid gap-3 sm:grid-cols-2">
      {plans.map((p) => (
        <button key={p.id} type="button" onClick={() => onOpen(p.id)} className="rounded-xl border bg-card p-4 text-left transition hover:border-primary">
          <p className="font-bold">{p.name}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            {p.config.discs.length} disciplinas · {p.config.weeklyHours} h/semana · {p.custom ? "Personalizado" : "Modelo do edital"}
            {p.exam_date && ` · prova ${p.exam_date.split("-").reverse().join("/")}`}
          </p>
        </button>
      ))}
      {!(creationLocked && plans.length === 0) && <button type="button" onClick={() => onOpen("new")} disabled={creationLocked} aria-disabled={creationLocked} title={creationLocked ? "O edital ativo bloqueia a criação de outro cronograma." : undefined} className="flex items-center justify-center gap-2 rounded-xl border border-dashed p-6 text-sm font-semibold text-muted-foreground hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:border-dashed disabled:hover:text-muted-foreground">
        {creationLocked || !canCreate ? <Lock className="h-4 w-4" /> : <Plus className="h-4 w-4" />} {creationLocked ? "Cronograma bloqueado pelo edital ativo" : "Novo cronograma"}
      </button>}
    </div>
    </div>
  );
}

function SettingsFields({ cfg, onChange }: { cfg: Pick<CronoConfig, "days" | "startTime" | "weeklyHours">; onChange: (p: Partial<CronoConfig>) => void }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 [&>*]:min-w-0">
      <div className="space-y-1.5">
        <Label>Horas de estudo por semana</Label>
        <Input type="number" min={1} max={80} value={cfg.weeklyHours} onChange={(e) => onChange({ weeklyHours: Math.min(80, Math.max(1, Number(e.target.value) || 1)) })} />
      </div>
      <div className="space-y-1.5">
        <Label>Começo do estudo</Label>
        <Input type="time" value={cfg.startTime} onChange={(e) => e.target.value && onChange({ startTime: e.target.value })} />
      </div>
      <div className="space-y-1.5 sm:col-span-2">
        <Label>Dias de estudo</Label>
        <div className="flex flex-wrap gap-1.5">
          {DAY_ORDER.map((d) => {
            const on = cfg.days.includes(d);
            return (
              <button key={d} type="button" aria-pressed={on}
                onClick={() => { const days = on ? cfg.days.filter((x) => x !== d) : [...cfg.days, d]; if (days.length) onChange({ days }); }}
                className={cn("rounded-full px-3 py-1 text-xs font-semibold", on ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
                {DAY_SHORT[d]}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function NewPlan({ userId, onBack, onCreated }: { userId: string; onBack: () => void; onCreated: (id: string) => void }) {
  const [model, setModel] = React.useState<ModeloCronograma | "custom" | null>(null);
  const [name, setName] = React.useState("");
  const [examDate, setExamDate] = React.useState("");
  const [cfg, setCfg] = React.useState({ weeklyHours: 15, startTime: "19:00", days: [1, 2, 3, 4, 5, 6] });
  const [picked, setPicked] = React.useState<Set<string>>(new Set());
  const [saving, setSaving] = React.useState(false);

  const choose = (m: ModeloCronograma | "custom") => {
    setModel(m);
    setName(m === "custom" ? "Meu cronograma" : `${m.orgao} — ${m.cargo}`);
    setExamDate(m !== "custom" && m.id.startsWith("pcac-2026-") ? PCAC_EXAM_DATE : "");
  };

  const create = async () => {
    if (!model) return;
    const discs: CronoDisc[] = model === "custom"
      ? CATALOGO.filter((d) => picked.has(d.nome)).map((d, i) => ({
          id: `d${i}`, nome: d.nome, peso: d.peso, topicos: d.topicos.map((t, j) => ({ id: `d${i}.${j}`, t })),
        }))
      : discsFromModel(model);
    if (!discs.length) {
      toast.error("Escolha ao menos uma disciplina.");
      return;
    }
    setSaving(true);
    const { data, error } = await supabase.from("cronograma_plans").insert({
      user_id: userId, name: name.trim() || "Meu cronograma", model_id: model === "custom" ? null : model.id,
      custom: model === "custom", exam_date: examDate || null, config: { ...cfg, simulado: true, essay: true, discs },
    }).select("id").single();
    setSaving(false);
    if (error || !data) {
      toast.error("Não foi possível criar o cronograma. Tente novamente.");
      return;
    }
    onCreated(data.id as string);
  };

  return (
    <div className="space-y-4">
      <Button variant="ghost" size="sm" onClick={model ? () => setModel(null) : onBack}><ArrowLeft className="mr-1 h-4 w-4" /> Voltar</Button>
      {!model ? (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Modelos de edital</CardTitle>
              <CardDescription>Disciplinas e conteúdo programático prontos. Você ajusta pesos, dias e horas depois.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              {MODELOS_CRONOGRAMA.map((m) => (
                <button key={m.id} type="button" onClick={() => choose(m)} className="rounded-xl border p-3 text-left transition hover:border-primary">
                  <p className="text-sm font-bold">{m.orgao} — {m.cargo}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{m.banca} · {m.nivel} · {m.metodo} · {m.questoes} questões · edital {m.ano}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{m.disciplinas.length} disciplinas · {m.disciplinas.reduce((s, d) => s + d.topicos.length, 0)} conteúdos</p>
                </button>
              ))}
            </CardContent>
          </Card>
          <button type="button" onClick={() => choose("custom")} className="flex w-full items-center gap-3 rounded-xl border border-dashed p-4 text-left hover:border-primary">
            <Sparkles className="h-5 w-5 text-primary" />
            <span><span className="block text-sm font-bold">Montar do zero (personalizável)</span>
              <span className="text-xs text-muted-foreground">Escolha as disciplinas e edite tudo: pesos, conteúdos, dias e horas.</span></span>
          </button>
        </>
      ) : (
        <Card>
          <CardHeader><CardTitle>{model === "custom" ? "Cronograma personalizado" : `${model.orgao} — ${model.cargo}`}</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 [&>*]:min-w-0">
              <div className="space-y-1.5"><Label>Nome</Label><Input value={name} maxLength={120} onChange={(e) => setName(e.target.value)} /></div>
              <div className="space-y-1.5"><Label>Data da prova (opcional)</Label><Input type="date" value={examDate} onChange={(e) => setExamDate(e.target.value)} /></div>
            </div>
            <SettingsFields cfg={cfg} onChange={(p) => setCfg((c) => ({ ...c, ...p }))} />
            {model === "custom" && (
              <div className="space-y-1.5">
                <Label>Disciplinas</Label>
                <div className="grid gap-1.5 sm:grid-cols-2">
                  {CATALOGO.map((d) => (
                    <label key={d.nome} className="flex items-center gap-2 text-sm">
                      <Checkbox checked={picked.has(d.nome)} onCheckedChange={(v) => setPicked((s) => { const n = new Set(s); if (v) n.add(d.nome); else n.delete(d.nome); return n; })} />
                      {d.nome}
                    </label>
                  ))}
                </div>
              </div>
            )}
            <Button onClick={create} disabled={saving}>{saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Criar cronograma</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function PlanView({ plan, userId, autoRun, onBack, onChange, onDeleted }: {
  plan: Plan; userId: string; autoRun: boolean; onBack: () => void; onChange: (p: Plan) => void; onDeleted: () => void;
}) {
  const [progress, setProgress] = React.useState<Record<string, TopicProgress> | null>(null);
  const [studiedMin, setStudiedMin] = React.useState<number | null>(null);
  const [running, setRunning] = React.useState(autoRun); // hooks sempre antes de qualquer return antecipado
  // teoria específica: guias da Biblioteca + assuntos do Edital eletrônico (hooks antes de qualquer return antecipado)
  const materials = useStudyMaterialList(true);
  const syllabus = useQuery({
    queryKey: ["cronograma-syllabus"], staleTime: 10 * 60_000,
    queryFn: async (): Promise<TheorySyllabus[]> => {
      const { data, error } = await supabase.from("syllabus_topics").select("id,discipline,topic_text").limit(1000);
      if (error) throw error;
      return (data ?? []) as TheorySyllabus[];
    },
  });
  const { catalog: mediaCatalog } = useMediaCatalog();
  // Reforça o tempo de quem vai mal de verdade (histórico real de respostas), não só de quem
  // digitou um número baixo de acertos no tópico — sem mudar o que está digitado/salvo.
  const { data: performance } = usePerformanceOverview(userId, true);
  const realBySubject = React.useMemo(() => {
    const map: Record<string, { qtde: number; acertos: number }> = {};
    for (const s of performance?.trainer.bySubject ?? []) map[s.subject] = { qtde: s.total, acertos: s.correct };
    return map;
  }, [performance]);
  const tabsListRef = React.useRef<HTMLDivElement>(null);
  const indicatorStyle = useSlidingTabIndicator(tabsListRef);
  const theoryIndex = React.useMemo(() => buildTheoryIndex(materials.data ?? [], syllabus.data ?? []), [materials.data, syllabus.data]);
  const backUrl = `/dashboard/cronograma?plano=${plan.id}&painel=1`;
  const theoryOf = React.useCallback(
    (nome: string, topic: string) => {
      const base = theoryTarget(findTheory(theoryIndex, nome, topic, 1)[0], topic, backUrl);
      const target = base.direct ? base : { ...base, search: { ...base.search, discipline: nome, collection: libraryCollection({slug: "", discipline: nome}) === "subjects" ? "subjects" : "laws" } };
      const video = findVideoLesson(mediaCatalog.topicVideos, nome, topic);
      return video ? { ...target, video } : target;
    },
    [theoryIndex, backUrl, mediaCatalog],
  );
  const timers = React.useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  // planos criados antes dos pontos da prova ganham os pontos do modelo do edital (pelo nome da disciplina)
  const cfg = React.useMemo<CronoConfig>(() => {
    const model = plan.model_id ? MODELOS_CRONOGRAMA.find((m) => m.id === plan.model_id) : undefined;
    if (!model?.disciplinas.some((d) => d.pontos != null)) return plan.config;
    const pts = new Map(model.disciplinas.map((d) => [canonicalDiscipline(d.nome), d.pontos]));
    return { ...plan.config, discs: plan.config.discs.map((d) => { const p = d.pontos ?? pts.get(canonicalDiscipline(d.nome)); return p != null ? { ...d, pontos: p } : d; }) };
  }, [plan.config, plan.model_id]);

  React.useEffect(() => {
    void supabase.from("cronograma_progress").select("*").eq("plan_id", plan.id).then(({ data }) => {
      const m: Record<string, TopicProgress> = {};
      for (const r of (data ?? []) as Record<string, unknown>[])
        m[r["topic_id"] as string] = {
          video: !!r["video"], pdf: !!r["pdf"], podcast: !!r["podcast"], qtde: Number(r["qtde"]), acertos: Number(r["acertos"]),
          revPdf: !!r["rev_pdf"], revQuestoes: !!r["rev_questoes"], updatedAt: r["updated_at"] as string | undefined,
        };
      setProgress(m);
    });
    const since = acreDaysAgoKey(6);
    void supabase.from("study_sessions").select("active_seconds").eq("user_id", userId).gte("study_date", since)
      .then(({ data }) => setStudiedMin(Math.round(((data ?? []) as { active_seconds: number }[]).reduce((s, r) => s + r.active_seconds, 0) / 60)));
    return () => Object.values(timers.current).forEach(clearTimeout);
  }, [plan.id, userId]);

  const setTopic = (topicId: string, patch: Partial<TopicProgress>) => {
    setProgress((cur) => {
      const next = { ...(cur ?? {}) };
      const p = { ...(next[topicId] ?? EMPTY_PROGRESS), ...patch };
      p.qtde = Math.max(0, Math.floor(p.qtde));
      p.acertos = Math.min(Math.max(0, Math.floor(p.acertos)), p.qtde);
      next[topicId] = p;
      clearTimeout(timers.current[topicId]);
      timers.current[topicId] = setTimeout(() => {
        void supabase.from("cronograma_progress").upsert({
          plan_id: plan.id, user_id: userId, topic_id: topicId, video: p.video, pdf: p.pdf, podcast: p.podcast,
          qtde: p.qtde, acertos: p.acertos, rev_pdf: p.revPdf, rev_questoes: p.revQuestoes, updated_at: platformDate().toISOString(),
        }).then(({ error }) => error && toast.error("Não foi possível salvar o progresso."));
      }, 500);
      return next;
    });
  };

  const save = async (patch: Partial<Plan>) => {
    const next = { ...plan, ...patch };
    onChange(next);
    const { error } = await supabase.from("cronograma_plans").update({
      name: next.name, exam_date: next.exam_date, custom: next.custom, config: next.config, updated_at: platformDate().toISOString(),
    }).eq("id", plan.id);
    if (error) toast.error("Não foi possível salvar as alterações.");
  };
  const setCfg = (p: Partial<CronoConfig>) => save({ config: { ...cfg, ...p } });
  const setDisc = (id: string, p: Partial<CronoDisc>) => setCfg({ discs: cfg.discs.map((d) => (d.id === id ? { ...d, ...p } : d)) });

  const remove = async () => {
    if (!(await confirmDialog({ title: "Excluir cronograma?", message: "O cronograma e todo o seu progresso serão excluídos. Esta ação não pode ser desfeita.", confirmLabel: "Excluir" }))) return;
    const { error } = await supabase.from("cronograma_plans").delete().eq("id", plan.id);
    if (error) {
      toast.error("Não foi possível excluir.");
      return;
    }
    onDeleted();
  };

  if (!progress)
    return <div className="flex justify-center py-10"><Loader2 className="h-5 w-5 animate-spin text-muted-foreground" aria-label="Carregando" /></div>;

  const all = cfg.discs.map((d) => ({ d, s: discStats(d, progress) }));
  const done = all.reduce((s, x) => s + x.s.done, 0);
  const total = all.reduce((s, x) => s + x.s.total, 0);
  const pct = total ? Math.round((100 * done) / total) : 0;
  const carry = catchUpMinutes(cfg.weeklyHours, studiedMin);
  const weighted = withRealDiscStats(cfg, progress, realBySubject);
  const week = buildWeek(cfg, weighted, { carryMinutes: carry });
  const explain = explainWeek(cfg, weighted, week);
  const revisions = dueRevisions(cfg, progress);
  const cover = coverage(cfg, progress, examDaysLeft(plan.exam_date));
  const phase = studyPhase(examDaysLeft(plan.exam_date));
  const next = nextTopic(cfg, weighted);
  const dateKey = acreDateKey();
  const roadmap = buildRoadmap(cfg, progress, plan.exam_date, dateKey);
  const todayDow = new Date(`${dateKey}T12:00:00Z`).getUTCDay();
  const studyDays = [...cfg.days].sort((a, b) => a - b);
  const todayBlocks = week[todayDow];
  const todaySteps = todayBlocks
    ? buildDaySteps(cfg, todayBlocks, progress, {
        simulado: !!cfg.simulado, essay: !!cfg.essay,
        isLastStudyDay: studyDays.at(-1) === todayDow,
        isSecondLastOrOnly: (studyDays.length > 1 ? studyDays.at(-2) : studyDays[0]) === todayDow,
        daysLeft: examDaysLeft(plan.exam_date),
      })
    : [];
  const daysLeft = examDaysLeft(plan.exam_date);

  return (
    <div className="agenda-plan-view space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button variant="ghost" size="sm" onClick={onBack}><ArrowLeft className="mr-1 h-4 w-4" /> Meus cronogramas</Button>
        <Button variant="ghost" size="sm" className="text-destructive" onClick={remove}><Trash2 className="mr-1 h-4 w-4" /> Excluir</Button>
      </div>
      <div className="rounded-2xl border bg-card p-4">
        <div className="grid gap-4 sm:grid-cols-[1fr_auto_auto] sm:items-center">
          <div>
            <p className="text-lg font-black">{plan.name}</p>
            <div className="mt-2 flex items-center gap-2"><Progress value={pct} className="h-2.5 flex-1" /><span className="text-sm font-bold tabular-nums">{pct}%</span></div>
            <p className="mt-1 text-xs text-muted-foreground">{done} de {total} conteúdos concluídos</p>
          </div>
          <Stat label="Estudado (7 dias)" value={studiedMin === null ? "…" : fmtH(studiedMin)} sub={`meta ${cfg.weeklyHours} h`} />
          <Stat label="Prova" value={daysLeft === null ? "—" : daysLeft >= 0 ? `${daysLeft} dias` : "passou"} sub={plan.exam_date ? plan.exam_date.split("-").reverse().join("/") : "sem data"} />
        </div>
      </div>
      <div className={cn("flex flex-wrap items-center gap-3 rounded-2xl border-2 p-4", todaySteps.length ? "border-emerald-300 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30" : "border-dashed bg-muted/30")}>
        <span className="text-3xl" aria-hidden="true">{todaySteps.length ? "🚀" : "😴"}</span>
        <div className="min-w-0 flex-1">
          {todaySteps.length ? (
            <>
              <p className="font-black">Hoje é dia de estudo: {DAY_NAMES_FULL[todayDow]}</p>
              <p className="text-xs text-muted-foreground">
                {todayBlocks!.length} {todayBlocks!.length === 1 ? "disciplina" : "disciplinas"} · {fmtH(todayBlocks!.reduce((s, b) => s + b.minutes, 0))} de estudo, a partir das {todayBlocks![0]!.start}. O painel guia você etapa por etapa, com cronômetro.
              </p>
            </>
          ) : (
            <>
              <p className="font-black">Hoje é dia de descanso</p>
              <p className="text-xs text-muted-foreground">Seus dias de estudo: {studyDays.map((d) => DAY_SHORT[d]).join(", ")}. Descansar também faz parte do plano.</p>
            </>
          )}
        </div>
        {todaySteps.length > 0 && <Button size="lg" onClick={() => setRunning(true)} className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow"><Play className="mr-2 h-5 w-5" /> Iniciar o dia de estudo</Button>}
      </div>
      {running && <DayRun planId={plan.id} dateKey={dateKey} title={plan.name} cfg={cfg} steps={todaySteps} progress={progress} setTopic={setTopic} theoryOf={theoryOf} onClose={() => setRunning(false)} />}
      {next && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-sky-300 bg-gradient-to-r from-sky-50 to-amber-50 p-3 text-sm dark:from-sky-950/30 dark:to-amber-950/30">
          <Target className="h-4 w-4 text-sky-600" />
          <span className="min-w-0 flex-1"><b>Próximo passo:</b> {next.d.nome} — {next.t.t}</span>
          <ToolLinks topic={next.t.t} nome={next.d.nome} theory={theoryOf(next.d.nome, next.t.t)} />
        </div>
      )}
      <Tabs defaultValue="semana">
        <TabsList className="relative grid h-auto w-full grid-cols-3 bg-slate-100 p-1 dark:bg-slate-900/70" ref={tabsListRef}><span className="signature-tab-indicator" style={indicatorStyle} aria-hidden="true" /><TabsTrigger value="semana">Semana</TabsTrigger><TabsTrigger value="conteudo">Conteúdo</TabsTrigger><TabsTrigger value="ajustes">Ajustes</TabsTrigger></TabsList>

        <TabsContent value="semana" className="space-y-3">
          <p className="text-xs text-muted-foreground">Tempo por disciplina = pontos da prova (ou peso) × o que falta × reforço proporcional ao erro. Fase atual: <b>{phase === "base" ? "base (teoria)" : phase === "pratica" ? "prática (mais questões)" : "revisão final (erros e revisão)"}</b>. Mude o progresso e a semana se reorganiza.</p>
          {revisions.length > 0 && (
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-base">Revisar hoje</CardTitle></CardHeader>
              <CardContent className="space-y-1.5 text-sm">
                <p className="text-xs text-muted-foreground">Conteúdos concluídos que pedem revisão (1, 7 e 30 dias depois de estudar). Marque a revisão de questões no conteúdo quando terminar.</p>
                {revisions.map((r) => <div key={r.topicId} className="flex flex-wrap items-center gap-2"><span className="font-medium">{r.nome}</span><span className="min-w-0 flex-1 truncate text-muted-foreground">{r.topic}</span><span className="text-xs text-muted-foreground">há {r.daysSince} dias</span></div>)}
              </CardContent>
            </Card>
          )}
          {carry > 0 && <p className="rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-100">Você ficou abaixo da meta nos últimos 7 dias: somei {fmtH(carry)} a esta semana para recuperar o atraso.</p>}
          <details className="rounded-xl border border-sky-300 bg-sky-50/60 p-3 text-sm dark:border-sky-500/40 dark:bg-sky-500/10" open>
            <summary className="cursor-pointer font-bold">
              Trilha até {roadmap.mode === "prova" ? "a prova" : "a conclusão"}: {roadmap.endDate.split("-").reverse().join("/")} · {roadmap.mode === "prova" ? `${roadmap.daysLeft} dias` : `cerca de ${roadmap.weeksLeft} semanas`}
            </summary>
            <div className="mt-2 space-y-2">
              <ol className="space-y-1.5">
                {roadmap.phases.map((ph) => (
                  <li key={ph.label} className="rounded-lg border bg-card p-2">
                    <p className="font-semibold">{ph.label} <span className="font-normal text-muted-foreground">· {ph.start.split("-").reverse().slice(0, 2).join("/")} a {ph.end.split("-").reverse().join("/")} ({ph.weeks} sem.)</span></p>
                    <p className="text-xs text-muted-foreground">{ph.focus}</p>
                  </li>
                ))}
              </ol>
              <p className="text-xs text-muted-foreground">
                Toda semana: {cfg.discs.length} disciplinas{roadmap.weekly.essayMin ? ` · redação ${roadmap.weekly.essayMin} min` : ""}{roadmap.weekly.simuladoMin ? ` · simulado ${fmtH(roadmap.weekly.simuladoMin)}` : ""} · revisão {roadmap.weekly.reviewMin} min. Faltam {roadmap.remainingTopics} conteúdos (≈ {fmtH(roadmap.neededMinutes)}).
              </p>
              {roadmap.notes.map((n) => <p key={n} className={cn("text-xs", !roadmap.fits && "font-semibold text-rose-700 dark:text-rose-300")}>{n}</p>)}
              {roadmap.mode === "prova" && roadmap.requiredWeeklyHours !== cfg.weeklyHours && (
                <Button size="sm" variant="outline" onClick={() => setCfg({ weeklyHours: Math.min(80, roadmap.requiredWeeklyHours) })}>
                  Ajustar para {Math.min(80, roadmap.requiredWeeklyHours)} h por semana
                </Button>
              )}
              {!cfg.essay && <Button size="sm" variant="outline" onClick={() => setCfg({ essay: true })}>Incluir redação semanal</Button>}
            </div>
          </details>
          {cover && !cover.ok && <p className="rounded-md border border-rose-300 bg-rose-50 px-3 py-2 text-xs text-rose-900 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-100">No ritmo atual, faltam cerca de {fmtH(cover.need - cover.have)} para ver todo o conteúdo até a prova. Priorize {cover.priority.join(", ")}, ou aumente as horas semanais.</p>}
          <details className="rounded-md border px-3 py-2 text-xs">
            <summary className="cursor-pointer font-semibold">Por que cada disciplina recebeu este tempo</summary>
            <ul className="mt-2 space-y-1">{explain.map((e) => <li key={e.discId}><b>{e.nome}</b> — {fmtH(e.minutes)} · <span className="text-muted-foreground">{e.reason}</span></li>)}</ul>
          </details>
          {DAY_ORDER.filter((d) => week[d]).map((d) => (
            <Card key={d}>
              <CardHeader className="pb-2"><CardTitle className="text-base">{DAY_NAMES_FULL[d]} {d === todayDow && <Badge className="ml-1 bg-emerald-500 hover:bg-emerald-500">hoje</Badge>} <span className="text-xs font-normal text-muted-foreground">· {fmtH(week[d]!.reduce((s, b) => s + b.minutes, 0))}</span></CardTitle></CardHeader>
              <CardContent className="space-y-2">
                {week[d]!.map((b, i) => (
                  <div key={i} className="relative flex flex-wrap items-center gap-2 overflow-hidden rounded-lg border p-2 pl-4 text-sm">
                    <span className={cn("absolute inset-y-0 left-0 w-1.5", discColor(cfg, b.discId).bar)} aria-hidden="true" />
                    <span className="w-28 shrink-0 font-mono text-xs text-muted-foreground">{b.start} – {b.end}</span>
                    <span className="min-w-0 flex-1 font-semibold">{b.nome}{b.first && <Badge className="ml-2 bg-amber-400 text-amber-950 hover:bg-amber-400">1ª vez</Badge>}</span>
                    <ToolLinks topic={cfg.discs.find((d) => d.id === b.discId)?.topicos.find((t) => !topicDone(progress[t.id]))?.t} nome={b.nome} theory={(() => { const nt = cfg.discs.find((d) => d.id === b.discId)?.topicos.find((t) => !topicDone(progress[t.id])); return nt ? theoryOf(b.nome, nt.t) : undefined; })()} />
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="conteudo">
          <ContentTab cfg={cfg} progress={progress} setTopic={setTopic} theoryOf={theoryOf} />
        </TabsContent>

        <TabsContent value="ajustes" className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Rotina</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5"><Label>Nome</Label><Input defaultValue={plan.name} maxLength={120} onBlur={(e) => e.target.value.trim() && e.target.value !== plan.name && void save({ name: e.target.value.trim() })} /></div>
                <div className="space-y-1.5"><Label>Data da prova</Label><Input type="date" value={plan.exam_date ?? ""} onChange={(e) => void save({ exam_date: e.target.value || null })} /></div>
              </div>
              <SettingsFields cfg={cfg} onChange={setCfg} />
              <div className="space-y-2 rounded-xl border bg-gradient-to-r from-amber-50 to-sky-50 p-3 dark:from-amber-950/20 dark:to-sky-950/20">
                <p className="text-sm font-bold">Extras no painel do dia</p>
                <label className="flex items-center gap-2 text-sm"><Checkbox checked={!!cfg.simulado} onCheckedChange={(v) => setCfg({ simulado: !!v })} />🏆 Simulado de {fmtH(simuladoMinutes(cfg.weeklyHours))} no último dia de estudo da semana</label>
                <label className="flex items-center gap-2 text-sm"><Checkbox checked={!!cfg.essay} onCheckedChange={(v) => setCfg({ essay: !!v })} />✍️ Redação de {essayMinutes(cfg.weeklyHours)} min no penúltimo dia de estudo</label>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Disciplinas e pesos</CardTitle>
              <CardDescription>
                Peso 2 = maior peso no edital ou mais difícil (ganha mais tempo).{" "}
                {plan.custom ? "Neste cronograma você também pode adicionar ou remover disciplinas e conteúdos." : "Quer mexer nas disciplinas e conteúdos? Torne o cronograma personalizável."}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {cfg.discs.map((d) => (
                <div key={d.id} className="flex flex-wrap items-center gap-2 rounded-lg border p-2 text-sm">
                  <span className="min-w-0 flex-1 font-semibold">{d.nome}</span>
                  <div className="flex gap-1">
                    {([1, 2] as const).map((w) => (
                      <button key={w} type="button" aria-pressed={d.peso === w} onClick={() => setDisc(d.id, { peso: w })}
                        className={cn("rounded-full px-3 py-1 text-xs font-semibold", d.peso === w ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>Peso {w}</button>
                    ))}
                  </div>
                  {plan.custom && (
                    <Button variant="ghost" size="icon" aria-label={`Remover ${d.nome}`} onClick={() => setCfg({ discs: cfg.discs.filter((x) => x.id !== d.id) })}><Trash2 className="h-4 w-4" /></Button>
                  )}
                </div>
              ))}
              {plan.custom ? <CustomEditor cfg={cfg} setCfg={setCfg} /> : (
                <Button variant="outline" size="sm" onClick={() => void save({ custom: true })}>Tornar personalizável</Button>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function CustomEditor({ cfg, setCfg }: { cfg: CronoConfig; setCfg: (p: Partial<CronoConfig>) => void }) {
  const [disc, setDisc] = React.useState("");
  const [topicDisc, setTopicDisc] = React.useState("");
  const [topic, setTopic] = React.useState("");
  const addDisc = () => {
    const nome = disc.trim();
    if (!nome || cfg.discs.some((d) => d.nome.toLowerCase() === nome.toLowerCase())) return;
    const cat = CATALOGO.find((c) => c.nome.toLowerCase() === nome.toLowerCase());
    const id = `d${uid()}`;
    setCfg({ discs: [...cfg.discs, { id, nome: cat?.nome ?? nome, peso: cat?.peso ?? 1, topicos: (cat?.topicos ?? []).map((t, j) => ({ id: `${id}.${j}`, t })) }] });
    setDisc("");
  };
  const addTopic = () => {
    const t = topic.trim();
    const target = topicDisc || cfg.discs[0]?.id;
    if (!t || !target) return;
    setCfg({ discs: cfg.discs.map((d) => (d.id === target ? { ...d, topicos: [...d.topicos, { id: `${d.id}.${uid()}`, t }] } : d)) });
    setTopic("");
  };
  return (
    <div className="space-y-3 border-t pt-3">
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input className="min-w-0 flex-1" list="cronograma-catalogo" placeholder="Adicionar disciplina (ex.: Direito Penal)" value={disc} onChange={(e) => setDisc(e.target.value)} />
        <datalist id="cronograma-catalogo">{CATALOGO.map((c) => <option key={c.nome} value={c.nome} />)}</datalist>
        <Button variant="outline" onClick={addDisc}><Plus className="h-4 w-4" /></Button>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <select aria-label="Disciplina do conteúdo" className="h-10 min-w-0 rounded-md border bg-background px-2 text-sm sm:max-w-[18rem]" value={topicDisc || cfg.discs[0]?.id || ""} onChange={(e) => setTopicDisc(e.target.value)}>
          {cfg.discs.map((d) => <option key={d.id} value={d.id}>{d.nome}</option>)}
        </select>
        <Input className="min-w-0 flex-1" placeholder="Adicionar conteúdo" value={topic} onChange={(e) => setTopic(e.target.value)} />
        <Button variant="outline" onClick={addTopic}><Plus className="h-4 w-4" /></Button>
      </div>
    </div>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-xl bg-muted/50 px-4 py-2 text-center">
      <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="text-xl font-black tabular-nums">{value}</p>
      <p className="text-[11px] text-muted-foreground">{sub}</p>
    </div>
  );
}

/** Atalhos para as ferramentas da plataforma já filtradas pela disciplina. */
function ToolLinks({ nome, topic, theory }: { nome: string; topic?: string | undefined; theory?: TheoryTarget | undefined }) {
  const cls = "inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs font-semibold transition-[background-color,color,transform] duration-150 hover:bg-primary hover:text-primary-foreground active:scale-95 motion-reduce:active:scale-100";
  return (
    <span className="flex flex-wrap gap-1.5">
      {theory ? <TheoryButton target={theory} /> : <Link to="/dashboard/library" search={{ collection: libraryCollection({ slug: "", discipline: nome }) === "subjects" ? "subjects" : "laws", discipline: nome, q: topic }} className={cls}><BookOpen className="h-3 w-3" />Teoria</Link>}
      <Link to="/dashboard/question-trainer" search={plannedPractice(nome, topic)} className={cls}><Target className="h-3 w-3" />Questões</Link>
      <Link to="/dashboard/flashcards" search={{ subject: nome, topic, planned: "1" }} className={cls}><Layers className="h-3 w-3" />Flashcards</Link>
      <Link to="/dashboard/media" search={{ subject: nome, topic }} className={cls}><Mic className="h-3 w-3" />Podcast</Link>
      <Link to="/dashboard/errors" search={{ subject: nome, topic }} className={cls}><NotebookPen className="h-3 w-3" />Erros</Link>
      <Link to="/dashboard/mock-exams" search={plannedPractice(nome, topic)} className={cls}><Trophy className="h-3 w-3" />Simulado</Link>
    </span>
  );
}
