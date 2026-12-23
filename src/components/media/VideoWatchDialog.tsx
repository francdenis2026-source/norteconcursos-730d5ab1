import * as React from "react";
import { ArrowLeft, ChevronDown, ExternalLink, ListVideo, Maximize2, Minimize2, PlayCircle, Tv } from "lucide-react";
import { castVideo } from "@/lib/tvLink";
import { isPlaylistId } from "@/lib/arsenal";
import { youtubeEmbedUrl, youtubePlaylistUrl } from "@/data/mediaCatalog";
import { useMediaCatalog } from "@/lib/mediaStore";
import { canonicalSubject, topicIdentity } from "@/lib/subjects";
import { enterVideoDisplay, exitVideoDisplay, type VideoDisplay } from "./videoFullscreen";
import "@/styles/video-player-window.css";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export interface WatchableVideo {
  id: string;
  title: string;
  channel?: string;
  embeddable?: false;
  /** Disciplina e assunto de origem: habilitam a lista "Outros tópicos" dentro do player. */
  subject?: string;
  topic?: string;
}

const externalUrl = (video: WatchableVideo) =>
  isPlaylistId(video.id) ? youtubePlaylistUrl(video.id) : `https://www.youtube.com/watch?v=${video.id}`;

/**
 * Player da plataforma: janela única com o vídeo e, ao lado, os outros assuntos da disciplina.
 * "Voltar" fecha a janela e devolve o aluno exatamente à área em que ele estava (sem navegar).
 */
export function VideoWatchDialog({
  video,
  onClose,
  subject,
  topic,
  backLabel = "Voltar",
}: {
  video: WatchableVideo | null;
  onClose: () => void;
  subject?: string | undefined;
  topic?: string | undefined;
  backLabel?: string;
}) {
  const { catalog } = useMediaCatalog();
  const [current, setCurrent] = React.useState<WatchableVideo | null>(video);
  const [openTopic, setOpenTopic] = React.useState<string>("");
  React.useEffect(() => setCurrent(video), [video]);

  const originSubject = current?.subject ?? subject ?? video?.subject;
  const originTopic = current?.topic ?? topic ?? video?.topic;
  const subjectKey = originSubject
    ? Object.keys(catalog.topicVideos).find((key) => canonicalSubject(key) === canonicalSubject(originSubject))
    : undefined;
  const topics = subjectKey
    ? Object.entries(catalog.topicVideos[subjectKey] ?? {}).filter(([name, list]) => name !== "*" && list.length)
    : [];
  const currentTopic = topics.find(([name]) => originTopic && topicIdentity(name) === topicIdentity(originTopic))?.[0];
  React.useEffect(() => setOpenTopic(currentTopic ?? topics[0]?.[0] ?? ""), [currentTopic, subjectKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const play = (item: { id: string; title: string; channel?: string; embeddable?: false }, name: string) =>
    setCurrent({ ...item, ...(subjectKey ? { subject: subjectKey } : {}), topic: name });
  const external = current ? externalUrl(current) : "";

  // Tela cheia só do vídeo: o iframe continua no mesmo lugar, então a aula não recomeça.
  const screen = React.useRef<HTMLDivElement>(null);
  const [display, setDisplay] = React.useState<VideoDisplay>("normal");
  React.useEffect(() => {
    const sync = () => setDisplay((now) => (screen.current && document.fullscreenElement === screen.current ? "native" : now === "native" ? "normal" : now));
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);
  React.useEffect(() => { if (!video) setDisplay("normal"); }, [video]);
  const full = display !== "normal";
  const canExpand = !!current && current.embeddable !== false;
  const toggleFull = async () => {
    const el = screen.current;
    if (!el || !canExpand) return;
    if (full) {
      await exitVideoDisplay(el, document, display).catch(() => {});
      setDisplay("normal");
    } else setDisplay(await enterVideoDisplay(el, document, true));
  };
  return (
    <Dialog open={!!video} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="vp"
        data-has-side={topics.length > 0 || undefined}
        // Sem tela cheia do navegador (iPhone), Esc primeiro volta ao tamanho normal.
        onEscapeKeyDown={(event) => { if (full) { event.preventDefault(); void toggleFull(); } }}
        onKeyDown={(event) => { if (event.key.toLowerCase() === "f" && !event.ctrlKey && !event.metaKey && !event.altKey && !event.repeat) void toggleFull(); }}
      >
        {current && (
          <>
            <header className="vp__bar">
              <button type="button" className="vp__back" onClick={onClose}>
                <ArrowLeft size={16} aria-hidden="true" /> {backLabel}
              </button>
              <DialogTitle className="vp__title">
                <PlayCircle size={16} aria-hidden="true" />
                <span>{current.title}</span>
              </DialogTitle>
              <DialogDescription className="sr-only">Player de videoaula da plataforma</DialogDescription>
              {canExpand && (
                <button type="button" className="vp__full" onClick={() => void toggleFull()} title="Tela cheia (F)">
                  <Maximize2 size={16} aria-hidden="true" /> <span>Tela cheia</span>
                </button>
              )}
            </header>
            <div className="vp__body">
              <div className="vp__main">
                <div ref={screen} className="vp__screen" data-display={display}>
                  {current.embeddable === false ? (
                    <div className="vp__blocked">
                      <p>Este canal não permite reproduzir a aula aqui.</p>
                      <a href={external} target="_blank" rel="noopener noreferrer">
                        Assistir no YouTube <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    </div>
                  ) : (
                    <iframe
                      key={current.id}
                      title={current.title}
                      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                      src={
                        isPlaylistId(current.id)
                          ? youtubeEmbedUrl(current.id)
                          : `https://www.youtube-nocookie.com/embed/${current.id}?rel=0&cc_load_policy=0&enablejsapi=1`
                      }
                    />
                  )}
                  {full && (
                    <button type="button" className="vp__exit" onClick={() => void toggleFull()} title="Sair da tela cheia (Esc)">
                      <Minimize2 size={16} aria-hidden="true" /> Sair da tela cheia
                    </button>
                  )}
                </div>
                <div className="vp__meta">
                  <div>
                    {originSubject && <small>{originSubject}{originTopic ? ` · ${originTopic === "*" ? "Revisões e aulas gerais" : originTopic}` : ""}</small>}
                    {current.channel && <span>Canal: {current.channel}</span>}
                  </div>
                  {current.embeddable !== false && (
                    <button type="button" className="vp__tv" onClick={() => { onClose(); castVideo({ id: current.id, title: current.title, subject: originSubject ?? "", topic: originTopic }); }}>
                      Assistir na TV <Tv size={14} aria-hidden="true" />
                    </button>
                  )}
                  <a href={external} target="_blank" rel="noopener noreferrer">
                    Abrir no YouTube <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>
              {topics.length > 0 && (
                <aside className="vp__side" aria-label="Outros tópicos do edital">
                  <h3><ListVideo size={15} aria-hidden="true" /> Outros tópicos do edital</h3>
                  <ul>
                    {topics.map(([name, list]) => (
                      <li key={name} data-open={openTopic === name || undefined}>
                        <button type="button" aria-expanded={openTopic === name} onClick={() => setOpenTopic(openTopic === name ? "" : name)}>
                          <span>{name}</span>
                          <small>{list.length}</small>
                          <ChevronDown size={14} aria-hidden="true" />
                        </button>
                        {openTopic === name && (
                          <ol>
                            {list.map((item) => (
                              <li key={`${name}:${item.id}`}>
                                <button
                                  type="button"
                                  aria-current={item.id === current.id || undefined}
                                  onClick={() => play(item, name)}
                                >
                                  <PlayCircle size={13} aria-hidden="true" />
                                  <span>{item.title}</span>
                                </button>
                              </li>
                            ))}
                          </ol>
                        )}
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
