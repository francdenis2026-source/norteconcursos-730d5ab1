import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookText, CreditCard, GitBranch, Layers, ListChecks, type LucideIcon, NotebookPen, PlayCircle, Scale, StickyNote, Table2, Waypoints } from "lucide-react";
import { VideoWatchDialog, type WatchableVideo } from "@/components/media/VideoWatchDialog";
import { AULA_VIDEOS } from "@/data/aulaVideos";
import type { VisualCard } from "@/data/visualCards";
import { useMediaCatalog } from "@/lib/mediaStore";
import { isPlaylistId } from "@/lib/arsenal";
import { supportArea, videosSearch, visualSearch } from "@/lib/lessonSupport";
import { topicIdentity } from "@/lib/subjects";
import { useRemovedVisualPieces } from "@/lib/visualRemovals";
import "@/styles/lesson-media.css";

/** Resolução de questões que o título não anuncia (conferido na capa do vídeo). */
const DRILL_IDS = new Set(["K2a6sSvJs2k"]);

/** Peças do Estudo Visual e videoaulas da Videoteca ligadas a uma aula do painel. */
function useLessonMedia(area: string, topicId: string) {
  const { catalog } = useMediaCatalog();
  const removed = useRemovedVisualPieces();
  // O acervo visual é grande: só é baixado quando a aula aparece.
  const pieces = useQuery({
    queryKey: ["lesson-visuals", area],
    staleTime: Infinity,
    queryFn: async () => {
      const [{ VISUAL_CARDS }, { PACKAGE_CARDS }] = await Promise.all([import("@/data/visualCards"), import("@/data/visualPackages")]);
      return [...VISUAL_CARDS, ...PACKAGE_CARDS].filter((c) => c.area === area) as VisualCard[];
    },
  });
  const areaCards = useMemo(() => (pieces.data ?? []).filter((c) => !removed.has(c.id)), [pieces.data, removed]);
  const cards = useMemo(() => areaCards.filter((c) => c.topic === topicId), [areaCards, topicId]);
  const videos = useMemo(() => {
    const lists = (AULA_VIDEOS[area]?.[topicId] ?? []).map(([subject, theme]) =>
      Object.entries(catalog.topicVideos[subject] ?? {}).filter(([name]) => topicIdentity(name) === topicIdentity(theme)).flatMap(([name, list]) => list.map((v) => ({ ...v, subject, topic: name }))));
    // Um vídeo de cada tema antes de repetir o tema, sem o mesmo vídeo duas vezes.
    const out: (WatchableVideo & { subject: string; topic: string })[] = [];
    for (let i = 0; i < Math.max(0, ...lists.map((l) => l.length)); i++)
      for (const list of lists) { const v = list[i]; if (v && !out.some((x) => x.id === v.id)) out.push(v); }
    // Primeiro a aula que ensina; resolução de questões fica para depois.
    const drill = (v: WatchableVideo) => Number(DRILL_IDS.has(v.id) || /^concurso\b|quest(?:ões|ao|ão)|exercícios|simulado/i.test(v.title));
    return out.sort((a, b) => drill(a) - drill(b));
  }, [catalog, area, topicId]);
  return { cards, areaTotal: areaCards.length, videos, loading: pieces.isPending };
}

const KIND: Record<string, string> = { caderno: "Caderno", ficha: "Ficha", resumo: "Resumo visual", flashcard: "Flashcard", dica: "Dica", mnemonico: "Mnemônico", esquema: "Mapa mental", comparativo: "Comparativo", linha: "Linha do tempo", postit: "Post-it", interativo: "Resumo interativo", fluxograma: "Fluxograma", tabela: "Tabela", checklist: "Checklist", exemplo: "Exemplo resolvido", lei: "Lei comentada", historia: "História visual" };

const KIND_ICON: Record<string, LucideIcon> = { caderno: NotebookPen, flashcard: CreditCard, esquema: GitBranch, postit: StickyNote, tabela: Table2, comparativo: Table2, fluxograma: Waypoints, linha: Waypoints, checklist: ListChecks, lei: Scale, resumo: BookText };

/** Uma peça de cada formato, com prioridade para as mais recentes. */
function pickCards(cards: VisualCard[], n: number) {
  const sorted = [...cards].sort((a, b) => Number(b.generatedWith === "claude") - Number(a.generatedWith === "claude") || (a.order ?? 99) - (b.order ?? 99));
  const kinds = new Set<string>();
  const first = sorted.filter((c) => !kinds.has(c.kind) && !!kinds.add(c.kind));
  return [...first, ...sorted.filter((c) => !first.includes(c))].slice(0, n);
}

/** `rail`: coluna de apoio da aula. `end`: fim da aula. `desk`: ficha do conteúdo no painel. */
export function LessonMedia({ area, topicId, variant, onFound }: { area: string; topicId: string; variant: "rail" | "end" | "desk"; onFound?: (found: { topic: string; cards: number | null; videos: number; theme: readonly [string, string] | undefined }) => void }) {
  const { cards, areaTotal, videos, loading } = useLessonMedia(area, topicId);
  const areaName = supportArea(area)?.nome ?? "disciplina";
  const [watching, setWatching] = useState<WatchableVideo | null>(null);
  const shownCards = pickCards(cards, variant === "end" ? 6 : 4);
  const shownVideos = videos.slice(0, variant === "end" ? 4 : 3);
  const allCards = visualSearch(area, topicId);
  const cardItems = shownCards.map((c) => (
    <li key={c.id}><Link to="/dashboard/flashcards" search={{ ...allCards, peca: c.id } as never}><span>{c.title}</span><ArrowRight aria-hidden="true" /></Link></li>
  ));
  const videoItems = shownVideos.map((v) => (
    <li key={v.id}><button type="button" onClick={() => setWatching(v)}><span>{v.title}</span><PlayCircle aria-hidden="true" /></button></li>
  ));
  const moreCards = cards.length > shownCards.length
    ? <Link className="lm-more" to="/dashboard/flashcards" search={allCards as never}>Ver as {cards.length} peças deste assunto <ArrowRight aria-hidden="true" /></Link>
    : !cards.length && areaTotal ? <Link className="lm-more" to="/dashboard/flashcards" search={visualSearch(area) as never}>Ver as {areaTotal} peças de {areaName} <ArrowRight aria-hidden="true" /></Link> : null;
  const moreVideos = videos.length > shownVideos.length
    ? <Link className="lm-more" to="/dashboard/media" search={videosSearch(area, [videos[0]!.subject, videos[0]!.topic]) as never}>Ver os vídeos deste assunto <ArrowRight aria-hidden="true" /></Link>
    : !videos.length ? <Link className="lm-more" to="/dashboard/media" search={videosSearch(area) as never}>Ver os vídeos da disciplina <ArrowRight aria-hidden="true" /></Link> : null;
  const noCards = <p className="lm-none">{loading ? "Carregando as peças…" : "Ainda não há peça visual deste assunto."}</p>;
  const noVideos = <p className="lm-none">Ainda não há videoaula conferida só sobre este assunto.</p>;
  const dialog = <VideoWatchDialog video={watching} onClose={() => setWatching(null)} backLabel="Voltar à aula" />;
  const theme = videos[0];
  useEffect(() => {
    onFound?.({ topic: topicId, cards: loading ? null : cards.length, videos: videos.length, theme: theme ? [theme.subject, theme.topic] : undefined });
  }, [onFound, topicId, loading, cards.length, videos.length, theme]);
  if (variant === "desk") return (
    <div className="dk-col">
      <section>
        <h3>Assista agora</h3>
        {shownVideos.length ? <ul className="dk-videos">{shownVideos.map((v) => (
          <li key={v.id}><button type="button" onClick={() => setWatching(v)}>
            <i className="no-tone">{!isPlaylistId(v.id) && <img src={`https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/mqdefault.jpg`} alt="" loading="lazy" onError={(e) => { e.currentTarget.hidden = true; }} />}<PlayCircle aria-hidden="true" /></i>
            <span><b>{v.title}</b>{v.channel && <small>{v.channel}</small>}</span>
          </button></li>
        ))}</ul> : noVideos}{moreVideos}
      </section>
      <section>
        <h3>Veja e memorize</h3>
        {shownCards.length ? <ul className="dk-cards">{shownCards.map((c) => (
          <li key={c.id}><Link to="/dashboard/flashcards" search={{ ...allCards, peca: c.id } as never}><small>{KIND[c.kind] ?? "Peça visual"}</small><b>{c.title}</b></Link></li>
        ))}</ul> : noCards}{moreCards}
      </section>
      {dialog}
    </div>
  );
  if (variant === "rail") return (
    <>
      <section>
        <h3><i><PlayCircle aria-hidden="true" /></i> Videoaulas</h3>
        {shownVideos.length ? <ul className="is-videos">{shownVideos.map((v) => (
          <li key={v.id}><button type="button" onClick={() => setWatching(v)}>
            <i aria-hidden="true">{!isPlaylistId(v.id) && <img src={`https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/mqdefault.jpg`} alt="" loading="lazy" onError={(e) => { e.currentTarget.hidden = true; }} />}<PlayCircle /></i><span>{v.title}</span>
          </button></li>
        ))}</ul> : noVideos}{moreVideos}
      </section>
      <section>
        <h3><i><Layers aria-hidden="true" /></i> Estudo visual</h3>
        {shownCards.length ? <ul className="is-cards">{shownCards.map((c) => {
          const Icon = KIND_ICON[c.kind] ?? Layers;
          return <li key={c.id}><Link to="/dashboard/flashcards" search={{ ...allCards, peca: c.id } as never}><i aria-hidden="true"><Icon /></i><span><small>{KIND[c.kind] ?? "Peça visual"}</small><b>{c.title}</b></span></Link></li>;
        })}</ul> : noCards}{moreCards}
      </section>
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
  return <aside className="lm-end" aria-label="Fixe este assunto">{sections}</aside>;
}
