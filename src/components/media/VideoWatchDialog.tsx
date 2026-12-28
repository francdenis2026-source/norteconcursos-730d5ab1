import * as React from "react";
import { ArrowLeft, Check, CheckCircle2, ChevronDown, ListVideo, PlayCircle } from "lucide-react";
import { VIDEO_NOTES } from "@/data/pcAcVideoLessonGaps";
import { useBackLayer } from "@/lib/backLayer";
import { isPlaylistId } from "@/lib/arsenal";
import { useMediaCatalog } from "@/lib/mediaStore";
import { canonicalSubject, topicIdentity } from "@/lib/subjects";
import { useWatchedVideos } from "@/lib/watchedVideos";
import { LessonPlayer } from "./LessonPlayer";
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
  useBackLayer(!!video, onClose);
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
  // Anterior e próxima seguem a ordem da lista ao lado, passando de um tópico para o outro.
  const queue = topics.flatMap(([name, list]) => list.map((item) => ({ item, name })));
  const exact = queue.findIndex((x) => x.item.id === current?.id && x.name === currentTopic);
  const index = exact >= 0 ? exact : queue.findIndex((x) => x.item.id === current?.id);
  const before = index > 0 ? queue[index - 1] : undefined;
  const after = index >= 0 ? queue[index + 1] : undefined;
  const { watched, toggleWatched, markWatched } = useWatchedVideos();
  const done = !!current && watched.has(current.id);
  const list = topics.find(([name]) => name === currentTopic)?.[1] ?? [];
  const place = list.findIndex((item) => item.id === current?.id) + 1;

  return (
    <Dialog open={!!video} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="vp"
        data-has-side={topics.length > 0 || undefined}
        // Sem tela cheia do navegador (iPhone), Esc primeiro volta ao tamanho normal: quem trata é o player.
        onEscapeKeyDown={(event) => { if (document.querySelector('.vp .vp2:not([data-display="normal"])')) event.preventDefault(); }}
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
            </header>
            <div className="vp__body">
              <div className="vp__main">
                <div className="vp__player">
                  <LessonPlayer
                    autoStart
                    source={{ ...current, subject: originSubject ?? "Videoaula", ...(originTopic ? { topic: originTopic } : {}) }}
                    onPrevious={before && (() => play(before.item, before.name))}
                    onNext={after && (() => play(after.item, after.name))}
                    onEnded={() => { if (!isPlaylistId(current.id)) markWatched(current.id); }}
                    onCast={onClose}
                  />
                </div>
                {VIDEO_NOTES[current.id] && <p className="vp__note"><b>Atenção:</b> {VIDEO_NOTES[current.id]}</p>}
                <div className="vp__meta">
                  <div>
                    {originSubject && <small>{originSubject}{originTopic ? ` · ${originTopic === "*" ? "Revisões e aulas gerais" : originTopic}` : ""}</small>}
                    <span>{[current.channel && `Canal: ${current.channel}`, place > 0 && `aula ${place} de ${list.length} deste tópico`].filter(Boolean).join(" · ")}</span>
                  </div>
                  <button type="button" className="vp__done" aria-pressed={done} onClick={() => toggleWatched(current.id)}>
                    {done ? <CheckCircle2 size={16} aria-hidden="true" /> : <Check size={16} aria-hidden="true" />} {done ? "Assistida" : "Marcar como assistida"}
                  </button>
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
                                  {watched.has(item.id) ? <CheckCircle2 size={13} data-done="" role="img" aria-label="Assistida" /> : <PlayCircle size={13} aria-hidden="true" />}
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
