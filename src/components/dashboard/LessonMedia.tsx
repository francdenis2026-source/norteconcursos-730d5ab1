import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Layers, PlayCircle } from "lucide-react";
import { VideoWatchDialog, type WatchableVideo } from "@/components/media/VideoWatchDialog";
import { ARQ_VIDEO_TEMAS } from "@/data/arquivologiaMidia";
import { isArqTopic } from "@/data/arquivologiaCobranca";
import type { VisualCard } from "@/data/visualCards";
import { useMediaCatalog } from "@/lib/mediaStore";
import { canonicalSubject, topicIdentity } from "@/lib/subjects";
import { useRemovedVisualPieces } from "@/lib/visualRemovals";
import "@/styles/lesson-media.css";

const AREA = "arquivologia";
const SUBJECT = "Arquivologia";

/** Peças do Estudo Visual e videoaulas da Videoteca ligadas a uma aula do painel. */
function useLessonMedia(topicId: string) {
  const { catalog } = useMediaCatalog();
  const removed = useRemovedVisualPieces();
  // O acervo visual é grande: só é baixado quando a aula aparece.
  const pieces = useQuery({
    queryKey: ["lesson-visuals", AREA],
    staleTime: Infinity,
    queryFn: async () => {
      const [{ VISUAL_CARDS }, { PACKAGE_CARDS }] = await Promise.all([import("@/data/visualCards"), import("@/data/visualPackages")]);
      return [...VISUAL_CARDS, ...PACKAGE_CARDS].filter((c) => c.area === AREA) as VisualCard[];
    },
  });
  const cards = useMemo(() => (pieces.data ?? []).filter((c) => c.topic === topicId && !removed.has(c.id)), [pieces.data, removed, topicId]);
  const videos = useMemo(() => {
    const key = Object.keys(catalog.topicVideos).find((s) => canonicalSubject(s) === SUBJECT);
    const byTopic = Object.entries((key && catalog.topicVideos[key]) || {});
    const lists = (isArqTopic(topicId) ? ARQ_VIDEO_TEMAS[topicId] : []).map((theme) =>
      byTopic.filter(([name]) => topicIdentity(name) === topicIdentity(theme)).flatMap(([name, list]) => list.map((v) => ({ ...v, subject: key!, topic: name }))));
    // Um vídeo de cada tema antes de repetir o tema, sem o mesmo vídeo duas vezes.
    const out: (WatchableVideo & { topic: string })[] = [];
    for (let i = 0; i < Math.max(0, ...lists.map((l) => l.length)); i++)
      for (const list of lists) { const v = list[i]; if (v && !out.some((x) => x.id === v.id)) out.push(v); }
    return out;
  }, [catalog, topicId]);
  return { cards, videos, loading: pieces.isPending };
}

/** Uma peça de cada formato, com prioridade para as mais recentes. */
function pickCards(cards: VisualCard[], n: number) {
  const sorted = [...cards].sort((a, b) => Number(b.generatedWith === "claude") - Number(a.generatedWith === "claude") || (a.order ?? 99) - (b.order ?? 99));
  const kinds = new Set<string>();
  const first = sorted.filter((c) => !kinds.has(c.kind) && !!kinds.add(c.kind));
  return [...first, ...sorted.filter((c) => !first.includes(c))].slice(0, n);
}

/** `rail`: coluna de apoio da aula. `end`: fim da aula. `desk`: ficha do conteúdo no painel. */
export function LessonMedia({ topicId, variant }: { topicId: string; variant: "rail" | "end" | "desk" }) {
  const { cards, videos, loading } = useLessonMedia(topicId);
  const [watching, setWatching] = useState<WatchableVideo | null>(null);
  const shownCards = pickCards(cards, variant === "rail" ? 4 : 6);
  const shownVideos = videos.slice(0, variant === "rail" ? 3 : 4);
  const allCards = { area: AREA, assunto: topicId };
  const cardItems = shownCards.map((c) => (
    <li key={c.id}><Link to="/dashboard/flashcards" search={{ ...allCards, peca: c.id } as never}><span>{c.title}</span><ArrowRight aria-hidden="true" /></Link></li>
  ));
  const videoItems = shownVideos.map((v) => (
    <li key={v.id}><button type="button" onClick={() => setWatching(v)}><span>{v.title}</span><PlayCircle aria-hidden="true" /></button></li>
  ));
  const moreCards = cards.length > shownCards.length
    ? <Link className="lm-more" to="/dashboard/flashcards" search={allCards as never}>Ver as {cards.length} peças <ArrowRight aria-hidden="true" /></Link> : null;
  const moreVideos = videos.length > shownVideos.length
    ? <Link className="lm-more" to="/dashboard/media" search={{ tab: "assuntos", subject: SUBJECT, topic: videos[0]!.topic } as never}>Abrir a Videoteca <ArrowRight aria-hidden="true" /></Link> : null;
  const noCards = <p className="lm-none">{loading ? "Carregando as peças…" : "Ainda não há peça visual deste assunto."}</p>;
  const noVideos = <p className="lm-none">Ainda não há videoaula conferida só sobre este assunto.</p>;
  const dialog = <VideoWatchDialog video={watching} onClose={() => setWatching(null)} backLabel="Voltar à aula" />;
  if (variant === "desk") return (
    <>
      <details className="lx-fold">
        <summary>Estudo visual deste assunto <small>{loading ? "…" : cards.length}</small><ChevronDown aria-hidden="true" /></summary>
        {cardItems.length ? <ul className="lx-index">{cardItems}</ul> : noCards}{moreCards}
      </details>
      <details className="lx-fold">
        <summary>Videoaulas deste assunto <small>{videos.length}</small><ChevronDown aria-hidden="true" /></summary>
        {videoItems.length ? <ul className="lx-index">{videoItems}</ul> : noVideos}{moreVideos}
      </details>
      {dialog}
    </>
  );
  const sections = (
    <>
      <section><h3><i><Layers aria-hidden="true" /></i> Estudo visual</h3>{cardItems.length ? <ul>{cardItems}</ul> : noCards}{moreCards}</section>
      <section><h3><i><PlayCircle aria-hidden="true" /></i> Videoaulas</h3>{videoItems.length ? <ul>{videoItems}</ul> : noVideos}{moreVideos}</section>
      {dialog}
    </>
  );
  return variant === "end" ? <aside className="lm-end" aria-label="Fixe este assunto">{sections}</aside> : sections;
}
