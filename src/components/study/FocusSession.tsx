import * as React from "react";
import {
  BrainCircuit,
  CheckCircle2,
  Coffee,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Timer as TimerIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Hint } from "@/components/ui/hint";
import { cn } from "@/lib/utils";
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

export function TimerPanel({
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


/** Sessão de foco avulsa (sem cronograma): cronômetro com pausas e anotações guardadas por disciplina. */
export function FocusSession({ subject, topic = "", minutes = 30 }: { subject: string; topic?: string; minutes?: number }) {
  const segments = React.useMemo(() => makeSegments(minutes), [minutes]);
  const storageKey = `norte_room_${subject}|${topic}_${minutes}_`;
  const [notes, setNotes] = React.useState(() => {
    try {
      return localStorage.getItem(`${storageKey}_notes`) ?? "";
    } catch {
      return "";
    }
  });
  React.useEffect(() => {
    try {
      setNotes(localStorage.getItem(`${storageKey}_notes`) ?? "");
    } catch {
      /* ignora */
    }
  }, [storageKey]);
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
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <TimerPanel
        segments={segments}
        storageKey={storageKey}
        planned={minutes}
        onFinish={() => undefined}
        canRegister={false}
        registering={false}
        registered={false}
      />
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Anotações de {subject}</CardTitle>
          <CardDescription>Fica salvo neste aparelho enquanto você estuda.</CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={9}
            placeholder="O que você aprendeu? Dúvidas, macetes, artigos para revisar…"
            aria-label={`Anotações de ${subject}`}
          />
        </CardContent>
      </Card>
    </div>
  );
}
