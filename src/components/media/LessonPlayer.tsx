import { useEffect, useRef, useState } from "react";
import {
  Captions,
  CaptionsOff,
  ExternalLink,
  Gauge,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  Tv,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useBackLayer } from "@/lib/backLayer";
import { isPlaylistId } from "@/lib/arsenal";
import { loadYoutubePlayer, type LessonYoutubePlayer } from "@/lib/youtubePlayer";
import { platformNow } from "@/lib/platformClock";
import { trackVideoWatch } from "@/lib/videoClock";
import { castVideo, openTv, useTv } from "@/lib/tvLink";
import { enterVideoDisplay, exitVideoDisplay, type VideoDisplay } from "./videoFullscreen";
import { useVideoMobile } from "./useVideoMobile";
import "./video-library.css";

export interface LessonSource {
  id: string;
  title: string;
  subject: string;
  topic?: string;
  channel?: string;
  embeddable?: false;
}
const time = (seconds: number) => {
  const s = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rest = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${rest}` : `${m}:${rest}`;
};

type Status = "idle" | "loading" | "playing" | "paused" | "ended" | "error";
const STATUS_LABEL: Record<Status, string> = {
  idle: "Pronto para estudar",
  loading: "Carregando aula…",
  playing: "Em reprodução",
  paused: "Em pausa",
  ended: "Aula finalizada",
  error: "Não foi possível carregar",
};

/** Player da plataforma: palco 16:9, barra de progresso e botões coloridos, atalhos de teclado e velocidade. */
/** Legendas desligadas por padrão: o YouTube só obedece cc_load_policy se o aluno não tiver ligado nas preferências dele, então também descarregamos o módulo. */
const CC_KEY = "norte:video-captions";
function readCaptions() {
  try { return localStorage.getItem(CC_KEY) === "1"; } catch { return false; }
}
/** Liga ou desliga as legendas do YouTube (em português quando houver). */
function applyCaptions(target: unknown, on: boolean) {
  const p = target as {
    unloadModule?: (m: string) => void;
    loadModule?: (m: string) => void;
    setOption?: (m: string, k: string, v: unknown) => void;
  };
  try {
    if (on) {
      p.loadModule?.("captions");
      p.setOption?.("captions", "track", { languageCode: "pt" });
    } else {
      p.unloadModule?.("captions");
      p.unloadModule?.("cc");
    }
  } catch { /* sem módulo */ }
}

export function LessonPlayer({
  source,
  onPrevious,
  onNext,
  onEnded,
  onStart,
  autoStart = false,
  onCast,
}: {
  source: LessonSource;
  onPrevious?: (() => void) | undefined;
  onNext?: (() => void) | undefined;
  onEnded?: (() => void) | undefined;
  /** O aluno tocou em assistir (não vale para o começo automático). */
  onStart?: (() => void) | undefined;
  /** Começa sozinho: use quando o aluno já tocou no vídeo para abri-lo. */
  autoStart?: boolean;
  /** Chamado antes de abrir o controle da TV, que fica fora da janela. */
  onCast?: (() => void) | undefined;
}) {
  const mount = useRef<HTMLDivElement>(null);
  const shell = useRef<HTMLDivElement>(null);
  const player = useRef<LessonYoutubePlayer | null>(null);
  const endedRef = useRef(onEnded);
  endedRef.current = onEnded;
  const [started, setStarted] = useState(autoStart);
  const [native, setNative] = useState(false);
  const [retry, setRetry] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [ready, setReady] = useState(false);
  /** A aula já começou de fato? Até lá o toque vai direto ao vídeo: no iPhone só ele pode dar a partida. */
  const [played, setPlayed] = useState(false);
  /** 0: endereço sem cookies. 1: segunda tentativa, pelo endereço comum do YouTube. */
  const [attempt, setAttempt] = useState({ id: source.id, n: 0 });
  const second = attempt.id === source.id && attempt.n > 0;
  const [help, setHelp] = useState<"" | "tap" | "slow">("");
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const seeking = useRef(false);
  const [muted, setMuted] = useState(false);
  const [rate, setRate] = useState(1);
  const [captions, setCaptions] = useState(false);
  const captionsRef = useRef(false);
  useEffect(() => {
    const v = readCaptions();
    captionsRef.current = v;
    setCaptions(v);
  }, []);
  const [rates, setRates] = useState<number[]>([1]);
  const [videoTitle, setVideoTitle] = useState("");
  const mobile = useVideoMobile();
  const [fullscreen, setFullscreen] = useState(false);
  const [display, setDisplay] = useState<VideoDisplay>("normal");
  const fullButton = useRef<HTMLButtonElement>(null);
  const fullExit = useRef<HTMLButtonElement>(null);
  const switchingDisplay = useRef(false);
  const expanded = display !== "normal";
  /** Tela cheia: os controles somem após 3 s de reprodução sem interação, deixando só o vídeo. */
  const [quiet, setQuiet] = useState(false);
  const quietRef = useRef(false);
  const touchTap = useRef<"show" | "hide" | null>(null);
  const [thumbFailed, setThumbFailed] = useState(false);
  const [note, setNote] = useState("");
  const playlist = isPlaylistId(source.id);
  const external = `https://www.youtube.com/${playlist ? `playlist?list=${encodeURIComponent(source.id)}` : `watch?v=${encodeURIComponent(source.id)}`}`;

  useEffect(() => {
    setFullscreen(!!document.fullscreenEnabled && !!shell.current?.requestFullscreen);
    const sync = () => setDisplay((previous) => shell.current && document.fullscreenElement === shell.current ? "native" : previous === "native" ? "normal" : previous);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);
  useEffect(() => {
    if (display !== "expanded" || !shell.current) return;
    // Modalização sem mover o iframe: bloqueia a navegação e preserva o scroll ao sair.
    const changed: HTMLElement[] = [];
    let branch: HTMLElement | null = shell.current;
    while (branch?.parentElement && branch !== document.body) {
      for (const sibling of Array.from(branch.parentElement.children)) {
        if (sibling !== branch && sibling instanceof HTMLElement && !sibling.inert) {
          sibling.inert = true;
          changed.push(sibling);
        }
      }
      branch = branch.parentElement;
    }
    fullExit.current?.focus({ preventScroll: true });
    return () => {
      for (const sibling of changed) sibling.inert = false;
    };
  }, [display]);
  useEffect(() => {
    if (display === "native" && mobile) fullExit.current?.focus({ preventScroll: true });
  }, [display, mobile]);
  useEffect(() => {
    const element = shell.current;
    return () => {
      if (element?.hasAttribute("popover")) {
        try { element.hidePopover?.(); } catch { /* já fechado */ }
        element.removeAttribute("popover");
      }
    };
  }, []);
  useEffect(() => setThumbFailed(false), [source.id]);
  // Carregando um trecho também é "rodando": o botão continua sendo o de pausar.
  const running = ready && played && (status === "playing" || status === "loading");
  const hideControls = (hidden: boolean) => { quietRef.current = hidden; setQuiet(hidden); };
  useEffect(() => {
    const element = shell.current;
    hideControls(false);
    touchTap.current = null;
    if (!element || !expanded || native || !ready) return;
    let timer = 0;
    const arm = () => {
      window.clearTimeout(timer);
      if (!running) return;
      timer = window.setTimeout(() => {
        // Com o mouse parado sobre a barra, ou arrastando a posição, os controles continuam à mostra.
        if (seeking.current || (window.matchMedia("(hover: hover)").matches && element.querySelector(".vp2__bar:hover"))) return arm();
        hideControls(true);
      }, 3000);
    };
    const wake = (event: Event) => {
      // No toque, a tela só mostra ou esconde os controles; quem pausa é o botão.
      if (event.type === "pointerdown") touchTap.current = (event as PointerEvent).pointerType !== "touch" ? null : quietRef.current ? "show" : "hide";
      else if (event.type === "pointermove" && (event as PointerEvent).pointerType === "touch") return;
      hideControls(false);
      arm();
    };
    const events = ["pointermove", "pointerdown", "focusin"] as const;
    for (const name of events) element.addEventListener(name, wake);
    document.addEventListener("keydown", wake);
    arm();
    return () => {
      window.clearTimeout(timer);
      for (const name of events) element.removeEventListener(name, wake);
      document.removeEventListener("keydown", wake);
    };
  }, [expanded, native, ready, running]);

  useEffect(() => {
    if (!started || native || source.embeddable === false || !mount.current) {
      setReady(false);
      setPosition(0);
      setDuration(0);
      setVideoTitle("");
      setStatus("idle");
      return;
    }
    let cancelled = false;
    let failed = false;
    let instance: LessonYoutubePlayer | null = null;
    setReady(false);
    setPlayed(false);
    setHelp("");
    setStatus("loading");
    setPosition(0);
    setDuration(0);
    setVideoTitle("");
    setMuted(false);
    setRate(1);
    const node = document.createElement("div");
    mount.current.replaceChildren(node);
    const timeout = window.setTimeout(() => {
      if (!cancelled) {
        failed = true;
        setStatus("error");
        setReady(false);
        instance?.destroy();
        instance = null;
        player.current = null;
      }
    }, 30000);
    void loadYoutubePlayer()
      .then((api) => {
        if (cancelled || failed) return;
        instance = new api.Player(node, {
          host: second ? "https://www.youtube.com" : "https://www.youtube-nocookie.com",
          ...(playlist ? {} : { videoId: source.id }),
          playerVars: {
            autoplay: 1,
            controls: 0,
            disablekb: 1,
            fs: 0,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            cc_load_policy: 0,
            iv_load_policy: 3,
            enablejsapi: 1,
            origin: window.location.origin,
            ...(playlist ? { listType: "playlist", list: source.id } : {}),
          },
          events: {
            onReady: ({ target }) => {
              if (cancelled || failed) return;
              clearTimeout(timeout);
              player.current = target;
              target.getIframe().title = source.title;
              target
                .getIframe()
                .setAttribute("allow", "autoplay; encrypted-media; picture-in-picture; fullscreen");
              target.getIframe().setAttribute("allowfullscreen", "");
              setReady(true);
              setRates(target.getAvailablePlaybackRates() || [1]);
              target.playVideo();
              applyCaptions(target, captionsRef.current);
            },
            onStateChange: ({ data, target }) => {
              if (cancelled || failed) return;
              if (data === 1) {
                applyCaptions(target, captionsRef.current);
                setPlayed(true);
                setHelp("");
              }
              setStatus(
                data === 1 ? "playing" : data === 0 ? "ended" : data === 3 ? "loading" : "paused",
              );
              if (data === 0) endedRef.current?.();
              setVideoTitle(target.getVideoData()?.title || "");
              setDuration(target.getDuration() || 0);
            },
            onError: () => {
              if (cancelled) return;
              // O YouTube às vezes recusa a primeira abertura; o outro endereço costuma aceitar.
              if (!second) setAttempt({ id: source.id, n: 1 });
              else {
                failed = true;
                player.current?.pauseVideo?.();
                clearTimeout(timeout);
                setStatus("error");
                setReady(false);
              }
            },
            onPlaybackRateChange: ({ data }) => {
              if (!cancelled && !failed) setRate(data);
            },
          },
        });
        player.current = instance;
      })
      .catch(() => {
        if (!cancelled) {
          clearTimeout(timeout);
          setStatus("error");
        }
      });
    return () => {
      cancelled = true;
      clearTimeout(timeout);
      instance?.destroy();
      player.current = null;
    };
  }, [started, native, source.id, source.title, source.embeddable, playlist, retry, second]);

  // Partida: confere a cada segundo se a aula começou. Parada esperando toque (iPhone) mostra o
  // aviso; carregando sem fim tenta uma vez o outro endereço do YouTube e depois oferece saídas.
  const broken = status === "error";
  useEffect(() => {
    if (!started || native || played || broken || source.embeddable === false) return;
    let waiting = 0;
    let stuck = 0;
    const timer = window.setInterval(() => {
      const state = player.current?.getPlayerState?.();
      if (state === -1 || state === 5 || state === 2) {
        stuck = 0;
        if (++waiting < 3) return;
        setStatus("paused");
        setHelp("tap");
        return;
      }
      waiting = 0;
      stuck += 1;
      if (ready) setStatus("loading");
      setHelp((current) => (current === "tap" ? "" : current));
      if (stuck < (ready ? 8 : 12)) return;
      if (second) setHelp("slow");
      else setAttempt({ id: source.id, n: 1 });
    }, 1000);
    return () => clearInterval(timer);
  }, [started, native, played, ready, second, broken, source.id, source.embeddable, retry]);

  useEffect(() => {
    if (!ready || status !== "playing") return;
    const update = () => {
      const p = player.current;
      if (!p) return;
      // Enquanto o aluno arrasta a bolinha, não sobrescrever a posição com o tempo real de
      // reprodução: a cada 500ms isso puxava o controle de volta e impedia o arraste.
      if (!seeking.current) setPosition(p.getCurrentTime() || 0);
      setDuration(p.getDuration() || 0);
      setMuted(p.isMuted());
    };
    update();
    const timer = window.setInterval(update, 500);
    // Tempo de tela realmente assistido: só conta com a aba visível, no mesmo passo do
    // relógio de estudo (studyClock) — não soma avanços de posição (seek), só tempo de parede.
    let lastTick = platformNow();
    const watchTimer = window.setInterval(() => {
      const now = platformNow();
      const delta = (now - lastTick) / 1000;
      lastTick = now;
      if (document.visibilityState === "visible" && delta > 0 && delta < 5)
        trackVideoWatch({ videoId: source.id, title: videoTitle || source.title, subject: source.subject, topic: source.topic ?? null }, delta);
    }, 1000);
    return () => {
      clearInterval(timer);
      clearInterval(watchTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, status, source.id, source.subject, source.topic]);

  const tv = useTv();
  const onTv = tv.video?.id === source.id && tv.tv?.view === "video";
  const tvEnded = onTv && tv.tv?.video?.status === "ended";
  useEffect(() => { if (tvEnded) endedRef.current?.(); }, [tvEnded]);
  const sendToTv = () => {
    player.current?.pauseVideo?.();
    onCast?.();
    castVideo({ id: source.id, title: source.title, subject: source.subject, topic: source.topic }, position);
  };

  const start = () => {
    if (status === "error") setRetry((v) => v + 1);
    setStarted(true);
    onStart?.();
  };
  const toggle = () => {
    if (!ready) start();
    else if (!played) player.current?.playVideo(); // ainda não começou: o play nunca pode virar pausa
    else {
      // Pergunta o estado real ao player: durante o carregamento ("buffering") a aula já está
      // rodando, e um clique deve pausar — não mandar "reproduzir" de novo.
      const state = player.current?.getPlayerState?.();
      if (state === 1 || state === 3 || (state === undefined && status === "playing")) player.current?.pauseVideo();
      else player.current?.playVideo();
    }
  };
  const seekBy = (delta: number) => {
    const p = player.current;
    if (!p) return;
    const next = Math.min(Math.max(0, (p.getCurrentTime() || 0) + delta), p.getDuration() || Infinity);
    p.seekTo(next, true);
    setPosition(next);
  };
  const changeMute = () => {
    const p = player.current;
    if (!p) return;
    if (p.isMuted()) p.unMute();
    else p.mute();
    setMuted(p.isMuted());
  };
  const toggleCaptions = () => {
    const next = !captionsRef.current;
    captionsRef.current = next;
    setCaptions(next);
    try { localStorage.setItem(CC_KEY, next ? "1" : "0"); } catch { /* sem armazenamento */ }
    applyCaptions(player.current, next);
  };
  const cycleRate = () => {
    const list = rates.length ? rates : [1];
    const next = list[(list.indexOf(rate) + 1) % list.length] ?? 1;
    player.current?.setPlaybackRate(next);
    setRate(next);
  };
  const full = async () => {
    const element = shell.current;
    if (!element || switchingDisplay.current) return;
    switchingDisplay.current = true;
    setNote("");
    try {
      if (display !== "normal") {
        await exitVideoDisplay(element, document, display);
        setDisplay("normal");
        requestAnimationFrame(() => fullButton.current?.focus({ preventScroll: true }));
      } else {
        const next = await enterVideoDisplay(element, document, mobile);
        setDisplay(next);
        if (next === "normal") setNote("O navegador não permitiu tela cheia.");
      }
    } catch {
      setNote("Não foi possível alterar a tela cheia. Tente novamente.");
    } finally {
      switchingDisplay.current = false;
    }
  };
  // No iPhone a tela cheia é da própria página: o Voltar do aparelho reduz o vídeo em vez de sair da aula.
  useBackLayer(display === "expanded", () => void full());
  const onKeyDown = (event: KeyboardEvent) => {
    if (display !== "normal" && event.key === "Escape") {
      event.preventDefault();
      void full();
      return;
    }
    if (display === "expanded" && event.key === "Tab") {
      const controls = Array.from(shell.current?.querySelectorAll<HTMLElement>('button:not(:disabled):not([tabindex="-1"]), a[href], input:not(:disabled), iframe') ?? []).filter((node) => node.getClientRects().length > 0);
      const first = controls[0], last = controls[controls.length - 1];
      if (first && last && (event.shiftKey ? document.activeElement === first : document.activeElement === last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
      return;
    }
    const tag = (event.target as HTMLElement | null)?.tagName;
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || event.ctrlKey || event.metaKey || event.altKey) return;
    if (!shell.current?.isConnected) return;
    if (!ready && event.key !== " " && !["k", "f"].includes(event.key.toLowerCase())) return;
    const key = event.key.toLowerCase();
    const run = (fn: () => void) => {
      event.preventDefault();
      fn();
    };
    if (key === " " || key === "k") {
      // Só o espaço é ignorado com foco em botão (o próprio <button> já ativa no espaço);
      // "k" nunca ativa um botão nativo, então deve sempre pausar/retomar.
      if (key === " " && tag === "BUTTON") return;
      run(toggle);
    } else if (key === "j" || key === "arrowleft") run(() => seekBy(-10));
    else if (key === "l" || key === "arrowright") run(() => seekBy(10));
    else if (key === "m") run(changeMute);
    else if (key === "c") run(toggleCaptions);
    else if (key === "f") run(() => void full());
  };
  // Ouvinte no document (não no onKeyDown do React): o botão "Assistir aula" some do DOM assim
  // que a aula começa, levando o foco de volta ao <body> — depois disso um onKeyDown preso à
  // div nunca mais recebia a tecla, porque não havia mais foco dentro dela. Um ouvinte vivo
  // enquanto o player está montado funciona não importa onde o foco esteja na página (exceto
  // dentro do iframe do YouTube em si, que tem documento próprio e nunca propaga pra cá).
  const onKeyDownRef = useRef(onKeyDown);
  onKeyDownRef.current = onKeyDown;
  useEffect(() => {
    const handler = (event: KeyboardEvent) => onKeyDownRef.current(event);
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  const unavailable = source.embeddable === false;
  const blocked = unavailable || status === "error";
  const showPoster = (!native && (!started || blocked)) || unavailable;
  const progress = duration > 0 ? Math.min(100, (position / duration) * 100) : 0;
  const poster = !playlist && !thumbFailed ? `https://i.ytimg.com/vi/${encodeURIComponent(source.id)}/hqdefault.jpg` : "";

  return (
    <div className="vp2" ref={shell} data-status={status} data-native={native || undefined} data-display={display} data-quiet={quiet || undefined} data-played={played || undefined}
      role={display === "expanded" ? "dialog" : undefined} aria-modal={display === "expanded" ? true : undefined} aria-label={display === "expanded" ? "Videoaula em tela ampliada" : undefined}>
      {expanded && (
        <div className="vp2__full-head">
          <span>{videoTitle || source.title}</span>
          <button ref={fullExit} type="button" onClick={() => void full()} aria-label="Voltar ao modo normal"><Minimize2 size={20} aria-hidden="true" /> Voltar</button>
        </div>
      )}
      <div className="vp2__stage">
        <div ref={mount} className="vp2__embed" />
        {native && !unavailable && (
          <iframe
            key={source.id}
            className="vp2__native"
            title={source.title}
            src={`https://www.youtube.com/embed/${playlist ? `videoseries?list=${encodeURIComponent(source.id)}&` : `${encodeURIComponent(source.id)}?`}enablejsapi=1&controls=1&playsinline=1&rel=0&cc_load_policy=0&autoplay=1`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}
        {!native && started && !blocked && ready && played && <button type="button" className="vp2__tap" tabIndex={-1} aria-label={running ? "Pausar aula" : "Reproduzir aula"} onClick={() => {
          const tap = touchTap.current;
          touchTap.current = null;
          if (!expanded || !tap) toggle();
          else if (tap === "hide") hideControls(true);
        }} />}
        {showPoster && (
          <div className="vp2__poster">
            {poster && <img src={poster} alt="" onError={() => setThumbFailed(true)} />}
            <div className="vp2__poster-copy">
              <span className="vp2__chip">{source.subject.replace(/^ENEM\s*[—-]\s*/, "")}</span>
              <h2>{source.title}</h2>
              {source.topic && <p>{source.topic === "*" ? "Revisões e aulas gerais" : source.topic}</p>}
              {unavailable ? (
                <a href={external} target="_blank" rel="noopener noreferrer" className="vp2__start">
                  <ExternalLink size={22} aria-hidden="true" /> Assistir no YouTube
                </a>
              ) : (
                <button type="button" onClick={start} className="vp2__start">
                  {status === "error" ? <RotateCcw size={22} aria-hidden="true" /> : <Play size={24} fill="currentColor" aria-hidden="true" />}
                  {status === "error" ? "Tentar novamente" : "Assistir aula"}
                </button>
              )}
              {status === "error" && !unavailable && (
                <button type="button" className="vp2__link" onClick={() => setNative(true)}>
                  Usar controles do YouTube aqui
                </button>
              )}
              {blocked && (
                <p role="alert" className="vp2__alert">
                  {unavailable
                    ? "O canal não permite reproduzir esta aula fora do YouTube."
                    : "Confira sua conexão, abra no YouTube ou siga para a próxima aula."}
                </p>
              )}
              {blocked && onNext && (
                <button type="button" className="vp2__link" onClick={onNext}>
                  Ir para a próxima aula
                </button>
              )}
            </div>
          </div>
        )}
        {started && !ready && !blocked && !native && <div className="vp2__loading" role="status">Carregando aula…</div>}
      </div>
      {help && started && !played && !blocked && !native && (
        <div className="vp2__help" aria-live="polite">
          <span>{help === "tap" ? "Toque no vídeo para começar." : "O YouTube está demorando para responder."}</span>
          {help === "slow" && <button type="button" onClick={() => { setAttempt({ id: source.id, n: 0 }); setRetry((v) => v + 1); }}>Tentar de novo</button>}
          <button type="button" onClick={() => setNative(true)}>Abrir no player do YouTube</button>
        </div>
      )}

      <div className="vp2__bar">
        <div className="vp2__timeline" style={{ "--p": `${progress}%` } as React.CSSProperties}>
          <span>{time(position)}</span>
          <input
            type="range"
            aria-label="Posição da aula"
            aria-valuetext={`${time(position)} de ${time(duration)}`}
            min={0}
            max={Math.max(duration, 1)}
            step={1}
            value={Math.min(position, Math.max(duration, 1))}
            disabled={!ready || duration <= 0}
            onPointerDown={() => { seeking.current = true; }}
            onPointerUp={() => { seeking.current = false; }}
            onPointerCancel={() => { seeking.current = false; }}
            onChange={(e) => {
              const value = Number(e.target.value);
              player.current?.seekTo(value, true);
              setPosition(value);
            }}
          />
          <span>{duration ? time(duration) : "--:--"}</span>
        </div>
        <div className="vp2__buttons">
          <div className="vp2__group">
            <button type="button" className="vp2__btn vp2__btn--blue" aria-label="Aula anterior" title="Aula anterior" disabled={!onPrevious && (!playlist || !ready)} onClick={() => (onPrevious ? onPrevious() : player.current?.previousVideo())}>
              <SkipBack size={18} aria-hidden="true" />
            </button>
            <button type="button" className="vp2__btn vp2__btn--indigo" aria-label="Voltar 10 segundos" title="Voltar 10 s (J)" disabled={!ready} onClick={() => seekBy(-10)}>
              <RotateCcw size={18} aria-hidden="true" /> <b>10</b>
            </button>
            <button
              type="button"
              className="vp2__btn vp2__btn--play"
              aria-label={running ? "Pausar aula" : "Reproduzir aula"}
              title={running ? "Pausar (K)" : "Reproduzir (K)"}
              disabled={unavailable || (started && !ready && status !== "error")}
              onClick={toggle}
            >
              {running ? <Pause size={22} fill="currentColor" aria-hidden="true" /> : <Play size={22} fill="currentColor" aria-hidden="true" />}
            </button>
            <button type="button" className="vp2__btn vp2__btn--indigo" aria-label="Avançar 10 segundos" title="Avançar 10 s (L)" disabled={!ready} onClick={() => seekBy(10)}>
              <b>10</b> <RotateCw size={18} aria-hidden="true" />
            </button>
            <button type="button" className="vp2__btn vp2__btn--blue" aria-label="Próxima aula" title="Próxima aula" disabled={!onNext && (!playlist || !ready)} onClick={() => (onNext ? onNext() : player.current?.nextVideo())}>
              <SkipForward size={18} aria-hidden="true" />
            </button>
          </div>
          <div className="vp2__group">
            <button type="button" className="vp2__btn vp2__btn--teal" aria-label={muted ? "Ativar som" : "Silenciar aula"} title="Som (M)" aria-pressed={muted} disabled={!ready} onClick={changeMute}>
              {muted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
            </button>
            <button type="button" className="vp2__btn vp2__btn--cc" aria-label={captions ? "Desativar legendas" : "Ativar legendas"} title="Legendas (C)" aria-pressed={captions} disabled={!ready} onClick={toggleCaptions}>
              {captions ? <Captions size={18} aria-hidden="true" /> : <CaptionsOff size={18} aria-hidden="true" />}
              <span>Legendas</span>
            </button>
            <button type="button" className="vp2__btn vp2__btn--amber" aria-label={`Velocidade ${rate}×. Alterar`} title="Velocidade" disabled={!ready} onClick={cycleRate}>
              <Gauge size={18} aria-hidden="true" /> <b>{rate}×</b>
            </button>
            <button type="button" className="vp2__btn vp2__btn--teal vp2__btn--tv" aria-label={onTv ? "Aula na TV: abrir o controle" : "Assistir na TV"} title={onTv ? "Aula na TV" : "Assistir na TV"} aria-pressed={onTv} disabled={unavailable} onClick={onTv ? () => { onCast?.(); openTv(); } : sendToTv}>
              <Tv size={18} aria-hidden="true" /> <span>TV</span>
            </button>
            <a className="vp2__btn vp2__btn--red" href={external} target="_blank" rel="noopener noreferrer" aria-label="Abrir aula no YouTube" title="Abrir no YouTube">
              <ExternalLink size={18} aria-hidden="true" /> <span>YouTube</span>
            </a>
            <button ref={fullButton} type="button" className="vp2__btn vp2__btn--violet" aria-label={expanded ? "Voltar ao modo normal" : "Tela cheia"} title={expanded ? "Voltar ao modo normal (F)" : "Tela cheia (F)"} aria-pressed={expanded} disabled={!fullscreen && !mobile && !expanded} onClick={() => void full()}>
              {expanded ? <Minimize2 size={18} aria-hidden="true" /> : <Maximize2 size={18} aria-hidden="true" />}
              <span className="vp2-mobile-full-label">{expanded ? "Voltar" : "Tela cheia"}</span>
            </button>
          </div>
        </div>
        <div className="vp2__status" role="status" data-note={note ? true : undefined}>
          {native ? "Controles no vídeo" : unavailable ? "Abrir no YouTube" : STATUS_LABEL[status]}
          <span className="vp2__hotkeys">
            Atalhos
            <kbd>K</kbd> pausa
            <kbd>J</kbd><kbd>L</kbd> ±10 s
            <kbd>M</kbd> som
            <kbd>C</kbd> legendas
            <kbd>F</kbd> tela cheia
          </span>
          {note && <em>{note}</em>}
          <b className="vp2__brand">Norte Concursos <small>· desenvolvido por Franc D'nis</small></b>
        </div>
        {native && (
          <button type="button" className="vp2__link" onClick={() => { setNative(false); setRetry((v) => v + 1); }}>
            Tentar controles personalizados
          </button>
        )}
      </div>
      <span className="sr-only">{videoTitle || source.title}</span>
    </div>
  );
}
