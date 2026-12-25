import { type ReactNode, useEffect, useRef, useState } from "react";
import { Check, CheckCircle2, ExternalLink, PlayCircle, Zap } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { DICAS_RAPIDAS, tipLength, tipUrl, type QuickTip } from "@/data/dicasRapidas";
import { useWatchedVideos } from "@/lib/watchedVideos";
import "@/styles/quick-tips.css";

const PLAYER = "https://www.tiktok.com";

/** Janela da dica. O player do TikTok só carrega aqui, quando o aluno abre o vídeo. */
export function QuickTipDialog({ tip: open, onClose, children }: { tip: QuickTip | null; onClose: () => void; children?: ReactNode }) {
  const { watched, toggleWatched, markWatched } = useWatchedVideos();
  const frame = useRef<HTMLIFrameElement>(null);
  const openId = open?.id;
  // O player avisa quando toca (1) e quando termina (0). Ele toma o foco ao abrir: devolvemos à janela, senão Esc não fecha.
  useEffect(() => {
    if (!openId) return;
    let started = false;
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== PLAYER || event.source !== frame.current?.contentWindow) return;
      const data = event.data as { type?: unknown; value?: unknown } | null;
      if (data?.type === "onStateChange" && data.value === 0) markWatched(openId);
      if (!started && document.activeElement === frame.current) frame.current?.closest<HTMLElement>('[role="dialog"]')?.focus();
      if (data?.type === "onStateChange" && data.value === 1) started = true;
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [openId, markWatched]);
  const done = !!open && watched.has(open.id);
  return (
    <Dialog open={!!open} onOpenChange={(value) => { if (!value) onClose(); }}>
      {open && <DialogContent className="qt">
        <DialogTitle className="qt-title">{open.title}</DialogTitle>
        <DialogDescription className="qt-by">Vídeo de {open.author}{open.author !== `@${open.user}` && ` (@${open.user})`} no TikTok</DialogDescription>
        <div className="qt-body">
          <iframe ref={frame} src={`${PLAYER}/player/v1/${open.id}?rel=0&description=0&music_info=0&autoplay=1`} title={open.title} allow="autoplay; fullscreen; encrypted-media" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
          <div className="qt-side">
            {open.note && <p className="qt-note"><b>Atenção para a prova</b>{open.note}</p>}
            <button type="button" aria-pressed={done} onClick={() => toggleWatched(open.id)}>{done ? <CheckCircle2 aria-hidden="true" /> : <Check aria-hidden="true" />} {done ? "Assistida" : "Marcar como assistida"}</button>
            <a href={tipUrl(open)} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden="true" /> Abrir no TikTok</a>
            {children}
          </div>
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
      <QuickTipDialog tip={open} onClose={() => setOpen(null)} />
    </section>
  );
}
