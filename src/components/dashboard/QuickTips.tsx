import { type ReactNode, useEffect, useRef, useState } from "react";
import { Check, CheckCircle2, ChevronLeft, ChevronRight, ExternalLink, GripVertical, Maximize, Minimize, PlayCircle, Volume2, Zap } from "lucide-react";
import { useBackLayer } from "@/lib/backLayer";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { DICAS_RAPIDAS, tipLength, tipUrl, type QuickTip } from "@/data/dicasRapidas";
import { useWatchedVideos } from "@/lib/watchedVideos";
import "@/styles/quick-tips.css";

const PLAYER = "https://www.tiktok.com";

type WindowProps<T extends QuickTip> = {
  tip: T | null;
  /** Sequência em que o vídeo está, para ir ao anterior e ao próximo. */
  list: readonly T[];
  onSelect: (tip: T | null) => void;
  children?: ReactNode;
};

/** Janela flutuante da dica: arrasta pelo título e deixa a página utilizável. O player do TikTok só carrega aqui. */
export function QuickTipDialog<T extends QuickTip>({ tip: open, list, onSelect, children }: WindowProps<T>) {
  useBackLayer(!!open, () => onSelect(null));
  const { watched, toggleWatched, markWatched } = useWatchedVideos();
  const frame = useRef<HTMLIFrameElement>(null);
  const quiet = useRef(false);
  const openId = open?.id;
  // Reflete o estado real de mudo que o próprio player reporta, pra mostrar o botão "Ativar som"
  // enquanto o navegador não deixar o aviso automático de som funcionar.
  const [muted, setMuted] = useState(true);
  // O player avisa quando toca (1) e quando termina (0). Ele toma o foco ao abrir: devolvemos à janela, senão Esc não fecha.
  useEffect(() => {
    if (!openId) return;
    setMuted(true);
    let started = false, soundAt = 0;
    const command = (type: "unMute" | "mute" | "play") => frame.current?.contentWindow?.postMessage({ type, "x-tiktok-player": true }, PLAYER);
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== PLAYER || event.source !== frame.current?.contentWindow) return;
      const data = event.data as { type?: unknown; value?: unknown } | null;
      if (data?.type === "onStateChange" && data.value === 0) markWatched(openId);
      if (!started && document.activeElement === frame.current) frame.current?.closest<HTMLElement>('[role="dialog"]')?.focus();
      if (data?.type === "onMute") {
        setMuted(data.value === true);
        // Quem silencia um vídeo continua no silêncio nos próximos.
        if (started) quiet.current = data.value === true;
      }
      if (data?.type !== "onStateChange") return;
      // O TikTok começa mudo quando o vídeo inicia sozinho: o som é ligado assim que ele toca.
      if (data.value === 1 && !started) {
        started = true;
        if (!quiet.current) { soundAt = Date.now(); command("unMute"); }
      } else if (data.value === 2 && Date.now() - soundAt < 700) {
        // Navegador que não deixa ligar o som sem toque pausa o vídeo: volta a tocar mudo.
        soundAt = 0;
        command("mute");
        command("play");
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [openId, markWatched]);
  // Ligar o som exige um toque direto do aluno no player (o navegador bloqueia o aviso
  // automático quando o celular/PC nunca tocou som de tiktok.com antes) — por isso o botão
  // "Ativar som" some sozinho assim que o player confirma que o som já está ligado.
  const unmute = () => {
    quiet.current = false;
    frame.current?.contentWindow?.postMessage({ type: "unMute", "x-tiktok-player": true }, PLAYER);
  };
  // O próprio navegador restaura a janela ao apertar Esc ou o botão nativo "sair da tela cheia";
  // este botão só espelha o estado real (document.fullscreenElement) pra alternar os dois sentidos.
  const [fullscreenOn, setFullscreenOn] = useState(false);
  useEffect(() => {
    const onChange = () => setFullscreenOn(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);
  const fullscreen = () => {
    if (document.fullscreenElement) { void document.exitFullscreen(); return; }
    const el = frame.current as (HTMLIFrameElement & { webkitRequestFullscreen?: () => void }) | null;
    if (el?.requestFullscreen) el.requestFullscreen();
    else el?.webkitRequestFullscreen?.();
  };
  const done = !!open && watched.has(open.id);
  const at = open ? list.findIndex((tip) => tip.id === open.id) : -1;
  const previous = list[at - 1], next = at < 0 ? undefined : list[at + 1];
  return (
    <Dialog modal={false} open={!!open} onOpenChange={(value) => { if (!value) onSelect(null); }}>
      {open && <DialogContent className="qt">
        <div className="qt-head" data-dialog-drag title="Arraste para mover a janela">
          <GripVertical aria-hidden="true" />
          <div>
            <DialogTitle className="qt-title">{open.title}</DialogTitle>
            <DialogDescription className="qt-by">{open.author}, no TikTok</DialogDescription>
          </div>
        </div>
        {open.note && <p className="qt-note"><b>Atenção para a prova:</b> {open.note}</p>}
        <div className="qt-video">
          <iframe key={open.id} ref={frame} src={`${PLAYER}/player/v1/${open.id}?rel=0&description=0&music_info=0&autoplay=1`} title={open.title} allow="autoplay; fullscreen; encrypted-media" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
          {muted && <button type="button" className="qt-unmute" onClick={unmute}><Volume2 aria-hidden="true" /> Ativar som</button>}
        </div>
        <div className="qt-bar">
          {list.length > 1 && <button type="button" disabled={!previous} aria-label="Dica anterior" title="Dica anterior" onClick={() => previous && onSelect(previous)}><ChevronLeft aria-hidden="true" /></button>}
          <button type="button" className="qt-done" aria-pressed={done} onClick={() => toggleWatched(open.id)}>{done ? <CheckCircle2 aria-hidden="true" /> : <Check aria-hidden="true" />} {done ? "Assistida" : "Marcar assistida"}</button>
          {children}
          <button type="button" aria-label={fullscreenOn ? "Sair da tela cheia" : "Tela cheia"} title={fullscreenOn ? "Sair da tela cheia" : "Tela cheia"} onClick={fullscreen}>{fullscreenOn ? <Minimize aria-hidden="true" /> : <Maximize aria-hidden="true" />}</button>
          <a href={tipUrl(open)} target="_blank" rel="noopener noreferrer" aria-label="Abrir no TikTok" title="Abrir no TikTok"><ExternalLink aria-hidden="true" /></a>
          {list.length > 1 && <button type="button" disabled={!next} aria-label="Próxima dica" title="Próxima dica" onClick={() => next && onSelect(next)}><ChevronRight aria-hidden="true" /></button>}
        </div>
      </DialogContent>}
    </Dialog>
  );
}

/** Dicas rápidas da aula, em vídeos do TikTok. */
export function QuickTips({ topicId, desk = false }: { topicId: string; desk?: boolean }) {
  const tips = DICAS_RAPIDAS[topicId];
  const [open, setOpen] = useState<QuickTip | null>(null);
  const { watched } = useWatchedVideos();
  if (!tips?.length) return null;
  return (
    <section>
      <h3>{!desk && <i><Zap aria-hidden="true" /></i>} Dicas rápidas</h3>
      <ul className={desk ? "dk-videos" : "is-cards qt-list"}>{tips.map((tip) => (
        <li key={tip.id}><button type="button" className="qt-tip" onClick={() => setOpen(tip)}>
          <i className={desk ? "no-tone" : undefined} aria-hidden="true"><PlayCircle /></i>
          <span><b>{tip.title}</b><small className={desk && watched.has(tip.id) ? "dk-seen" : undefined}>{watched.has(tip.id) && <><Check aria-hidden="true" /> Assistida, </>}{tip.author}, {tipLength(tip.seconds)}</small></span>
        </button></li>
      ))}</ul>
      <QuickTipDialog tip={open} list={tips} onSelect={setOpen} />
    </section>
  );
}
