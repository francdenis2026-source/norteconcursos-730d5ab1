import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Pause, Play, Square, Volume2, VolumeX } from "lucide-react";
import { narrationVoices, savedVoice, saveVoice } from "@/lib/narration";
import { speechChunks } from "@/lib/speechText";
import "@/styles/material-audio.css";

/**
 * Ouvir o material. Quando todas as partes têm narração gravada, toca os arquivos; sem gravação, ou se ela
 * falhar, usa a voz do próprio aparelho (speechSynthesis).
 * Sem infraestrutura: lê só o texto recebido (sem menu, questões nem
 * alternativas — a limpeza é de speechText), em frases curtas enfileiradas,
 * com voz em português quando o aparelho tem uma. Ao sair da tela ou trocar
 * de material (resetKey), a leitura é cancelada.
 */
type Status = "idle" | "speaking" | "paused" | "done" | "unsupported";

const RATES = [0.85, 1, 1.15, 1.3, 1.5] as const;

export function MaterialAudio({
  title,
  text,
  resetKey,
  extra,
  compact = false,
  host,
  parts,
}: {
  /** Título falado antes do texto (nome do material/parte). */
  title: string;
  /** Texto do material (markdown ou HTML); a limpeza acontece aqui. */
  text: string;
  /** Muda ao trocar de material/parte: cancela a leitura em curso. */
  resetKey: string;
  /** Ação companheira na mesma faixa (ex.: imprimir / PDF). */
  extra?: ReactNode;
  /** Controles em linha no cabeçalho; mantém a faixa original nas demais áreas. */
  compact?: boolean;
  /** Mantém a narração na troca de cabeçalho normal/cronometrado. */
  host?: HTMLElement | null;
  /** HTML de cada parte da aula, para procurar a narração gravada. */
  parts?: string[];
}) {
  const chunks = useMemo(() => speechChunks(`${title}.\n${text}`), [title, text]);
  const [status, setStatus] = useState<Status>("idle");
  const [rate, setRate] = useState<number>(1);
  const [voiceName, setVoiceName] = useState<string | null>(null);
  const [hasPtVoice, setHasPtVoice] = useState<boolean | null>(null);
  const [position, setPosition] = useState(0);
  // Geração da leitura: callbacks de uma leitura cancelada não mexem no estado.
  const runRef = useRef(0);
  const [voice, setVoice] = useState(savedVoice);
  const voices = useMemo(() => narrationVoices(parts), [parts]);
  /** A voz escolhida; nas aulas em que ela não gravou, a padrão. */
  const current = voices.find(({ id }) => id === voice) ?? voices[0];
  const [broken, setBroken] = useState(false);
  const recorded = broken ? null : current?.tracks ?? null;
  const player = useRef<HTMLAudioElement>(null);
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;

  // Voz em português do aparelho (a lista pode chegar depois, via voiceschanged).
  useEffect(() => {
    if (!supported) {
      setStatus("unsupported");
      return;
    }
    const pick = () => {
      const voices = window.speechSynthesis.getVoices();
      if (!voices.length) return;
      const pt =
        voices.find((v) => v.lang.toLowerCase().replace("_", "-") === "pt-br") ??
        voices.find((v) => v.lang.toLowerCase().startsWith("pt"));
      setHasPtVoice(Boolean(pt));
      setVoiceName(pt?.name ?? null);
    };
    pick();
    window.speechSynthesis.addEventListener("voiceschanged", pick);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", pick);
  }, [supported]);

  const stop = () => {
    runRef.current += 1;
    player.current?.pause();
    if (!supported) {
      setStatus("unsupported");
      return;
    }
    window.speechSynthesis.cancel();
    setStatus("idle");
    setPosition(0);
  };

  // Trocar de material/parte ou sair da tela cancela a leitura.
  useEffect(() => {
    setBroken(false);
    stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só na troca de material
  }, [resetKey]);
  useEffect(
    () => () => {
      runRef.current += 1;
      if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    },
    [],
  );

  const speakFrom = (start: number, speed: number) => {
    if (!supported || !chunks.length) return;
    const run = ++runRef.current;
    window.speechSynthesis.cancel();
    const voices = window.speechSynthesis.getVoices();
    const voice =
      voices.find((v) => v.lang.toLowerCase().replace("_", "-") === "pt-br") ??
      voices.find((v) => v.lang.toLowerCase().startsWith("pt")) ??
      null;
    setStatus("speaking");
    chunks.slice(start).forEach((chunk, offset) => {
      const utterance = new SpeechSynthesisUtterance(chunk);
      utterance.lang = voice?.lang ?? "pt-BR";
      if (voice) utterance.voice = voice;
      utterance.rate = speed;
      utterance.onstart = () => {
        if (runRef.current === run) setPosition(start + offset);
      };
      utterance.onend = () => {
        if (runRef.current === run && start + offset === chunks.length - 1) {
          setStatus("done");
          setPosition(0);
        }
      };
      utterance.onerror = (event) => {
        // "interrupted"/"canceled" são o nosso próprio cancelar/pausar.
        if (runRef.current === run && event.error !== "interrupted" && event.error !== "canceled") {
          setStatus("idle");
          setPosition(0);
        }
      };
      window.speechSynthesis.speak(utterance);
    });
  };

  const playTrack = (index: number, speed: number) => {
    const audio = player.current, url = recorded?.[index];
    if (!audio || !url) return;
    const run = ++runRef.current;
    if (supported) window.speechSynthesis.cancel();
    audio.src = url;
    audio.defaultPlaybackRate = speed;
    audio.playbackRate = speed;
    setPosition(index);
    setStatus("speaking");
    audio.play().catch((error: unknown) => {
      // Falha do arquivo chega por onError; aqui só o bloqueio de som do navegador.
      if (runRef.current === run && error instanceof DOMException && error.name === "NotAllowedError") setStatus("paused");
    });
  };
  /** Troca a voz mantendo o ponto da leitura: as gravações têm durações diferentes. */
  const changeVoice = (next: string) => {
    setVoice(next);
    saveVoice(next);
    const audio = player.current, url = voices.find(({ id }) => id === next)?.tracks[position];
    if (!audio || !url || (status !== "speaking" && status !== "paused")) return;
    const done = audio.duration ? audio.currentTime / audio.duration : 0;
    audio.onloadedmetadata = () => {
      audio.onloadedmetadata = null;
      audio.currentTime = done * audio.duration;
    };
    audio.preload = "metadata";
    audio.src = url;
    if (status === "speaking") void audio.play().catch(() => {});
  };
  const start = () => (recorded ? playTrack(0, rate) : speakFrom(0, rate));
  const trackEnded = () => {
    if (recorded && position + 1 < recorded.length) return playTrack(position + 1, rate);
    setStatus("done");
    setPosition(0);
  };
  const trackFailed = () => {
    if (!recorded || status === "idle" || status === "done") return;
    setBroken(true);
    if (supported) speakFrom(0, rate);
    else setStatus("unsupported");
  };

  const togglePause = () => {
    if (recorded) {
      if (status === "speaking") {
        player.current?.pause();
        setStatus("paused");
      } else if (status === "paused") {
        void player.current?.play().then(() => setStatus("speaking")).catch(() => {});
      }
      return;
    }
    if (!supported) return;
    if (status === "speaking") {
      window.speechSynthesis.pause();
      setStatus("paused");
    } else if (status === "paused") {
      window.speechSynthesis.resume();
      setStatus("speaking");
    }
  };

  const changeRate = (next: number) => {
    setRate(next);
    if (recorded) {
      if (player.current) player.current.playbackRate = next;
      return;
    }
    // A velocidade nova vale já: retoma do trecho atual.
    if (status === "speaking" || status === "paused") speakFrom(position, next);
  };

  if (!chunks.length && !extra) return null;

  const controls = (
    <div className={`nc-audio no-print${compact ? " nc-audio--compact" : ""}`} data-status={status} data-recorded={recorded ? "" : undefined} data-voice-warning={(!recorded && hasPtVoice === false) || undefined} role="group" aria-label={`Ouvir: ${title}`}>
      {recorded && <audio ref={player} preload="none" hidden onEnded={trackEnded} onError={trackFailed} />}
      {!compact && <span className="nc-audio__label" aria-hidden="true">
        <Volume2 size={15} /> {chunks.length ? "Ouvir" : "Material"}
      </span>}
      {!chunks.length ? (
        extra
      ) : status === "unsupported" && !recorded ? (
        <>
          {compact ? (
            <button type="button" disabled className="nc-audio__btn" title="Este navegador não tem leitura em voz alta." aria-label="Leitura em voz alta indisponível">
              <VolumeX size={15} aria-hidden="true" />
            </button>
          ) : <span className="nc-audio__note" role="status">Este navegador não tem leitura em voz alta.</span>}
          {extra}
        </>
      ) : (
        <>
          {status === "idle" || status === "done" || status === "unsupported" ? (
            <button type="button" className="nc-audio__btn nc-audio__btn--main" onClick={start} title={status === "done" ? "Ouvir de novo" : "Ouvir o material"} aria-label={status === "done" ? "Ouvir de novo" : "Ouvir o material"}>
              {compact ? <Volume2 size={16} aria-hidden="true" /> : <><Play size={14} aria-hidden="true" /> <span>{status === "done" ? "Ouvir de novo" : "Ouvir o material"}</span></>}
            </button>
          ) : (
            <>
              <button
                type="button"
                className="nc-audio__btn nc-audio__btn--main"
                onClick={togglePause}
                aria-pressed={status === "paused"}
                title={status === "paused" ? "Continuar áudio" : "Pausar áudio"}
                aria-label={status === "paused" ? "Continuar áudio" : "Pausar áudio"}
              >
                {status === "paused" ? (
                  <>
                    <Play size={14} aria-hidden="true" /> {!compact && <span>Continuar</span>}
                  </>
                ) : (
                  <>
                    <Pause size={14} aria-hidden="true" /> {!compact && <span>Pausar</span>}
                  </>
                )}
              </button>
              <button type="button" className="nc-audio__btn nc-audio__stop" onClick={stop} title="Parar áudio" aria-label="Parar áudio">
                <Square size={13} aria-hidden="true" /> {!compact && <span>Parar</span>}
              </button>
            </>
          )}
          {recorded && voices.length > 1 && <label className="nc-audio__rate">
            {!compact && <span>Voz</span>}
            <select value={current?.id} onChange={(event) => changeVoice(event.target.value)} aria-label="Voz da narração" title="Voz da narração">
              {voices.map(({ id, nome }) => <option key={id} value={id}>{nome}</option>)}
            </select>
          </label>}
          <label className="nc-audio__rate">
            {!compact && <span>Velocidade</span>}
            <select
              value={rate}
              onChange={(event) => changeRate(Number(event.target.value))}
              aria-label="Velocidade da leitura"
            >
              {RATES.map((value) => (
                <option key={value} value={value}>
                  {value.toLocaleString("pt-BR")}×
                </option>
              ))}
            </select>
          </label>
          {compact && !recorded && hasPtVoice === false && <span className="nc-audio__warning" title="Sem voz em português: será usada a voz padrão do aparelho." aria-label="Sem voz em português"><VolumeX size={14} aria-hidden="true" /></span>}
          {extra}
          <span className={compact ? "sr-only" : "nc-audio__note"} role="status" aria-live="polite">
            {status === "speaking"
              ? recorded
                ? `Narração gravada, parte ${position + 1} de ${recorded.length}`
                : `Lendo trecho ${position + 1} de ${chunks.length}${voiceName ? ` · voz ${voiceName}` : ""}`
              : status === "paused"
                ? "Leitura pausada."
                : status === "done"
                  ? "Leitura concluída."
                  : recorded
                    ? "Narração gravada."
                  : hasPtVoice === false
                    ? "Sem voz em português neste aparelho: a leitura usa a voz padrão."
                    : "Voz do aparelho, sem gastar dados."}
          </span>
        </>
      )}
    </div>
  );
  return host === undefined ? controls : host ? createPortal(controls, host) : null;
}
