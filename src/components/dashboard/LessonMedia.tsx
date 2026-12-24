import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookText, Check, CreditCard, GitBranch, Layers, ListChecks, type LucideIcon, NotebookPen, PlayCircle, Scale, StickyNote, Table2, Waypoints } from "lucide-react";
import { QuickTips } from "@/components/dashboard/QuickTips";
import { VideoWatchDialog, type WatchableVideo } from "@/components/media/VideoWatchDialog";
import { AULA_VIDEOS } from "@/data/aulaVideos";
import type { VisualCard } from "@/data/visualCards";
import { useWatchedVideos } from "@/lib/watchedVideos";
import { pieceProgressId } from "@/lib/lessonStudyState";
import { useMediaCatalog } from "@/lib/mediaStore";
import { isPlaylistId } from "@/lib/arsenal";
import { supportArea, videosSearch, visualSearch } from "@/lib/lessonSupport";
import { topicIdentity } from "@/lib/subjects";
import { isDrawing } from "@/data/lessonDrawings";
import { useLessonPieces } from "@/lib/lessonPieces";
import "@/styles/lesson-media.css";

/** Resolução de questões que o título não anuncia (conferido na capa do vídeo). */
const DRILL_IDS = new Set(["K2a6sSvJs2k"]);

/** Peças do Estudo Visual e videoaulas da Videoteca ligadas a uma aula do painel. */
function useLessonMedia(area: string, topicId: string) {
  const { catalog } = useMediaCatalog();
  const { pieces: areaCards, loading } = useLessonPieces(area);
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
  return { cards, areaTotal: areaCards.length, videos, loading };
}

export const KIND: Record<string, string> = { caderno: "Caderno", ficha: "Ficha", resumo: "Resumo visual", flashcard: "Flashcard", dica: "Dica", mnemonico: "Mnemônico", esquema: "Mapa mental", comparativo: "Comparativo", linha: "Linha do tempo", postit: "Post-it", interativo: "Resumo interativo", fluxograma: "Fluxograma", tabela: "Tabela", checklist: "Checklist", exemplo: "Exemplo resolvido", lei: "Lei comentada", historia: "História visual" };

export const KIND_ICON: Record<string, LucideIcon> = { caderno: NotebookPen, flashcard: CreditCard, esquema: GitBranch, postit: StickyNote, tabela: Table2, comparativo: Table2, fluxograma: Waypoints, linha: Waypoints, checklist: ListChecks, lei: Scale, resumo: BookText };

/** `rail`: coluna de apoio da aula. `end`: fim da aula. `desk`: ficha do conteúdo no painel. */
export function LessonMedia({ area, topicId, variant, onFound, seen }: { /** Itens já estudados (ficha do conteúdo). */ seen?: ReadonlySet<string>; area: string; topicId: string; variant: "rail" | "end" | "desk"; onFound?: (found: { topic: string; cards: number | null; videos: number; watched: number; seenCards: number; theme: readonly [string, string] | undefined }) => void }) {
  const { cards, areaTotal, videos, loading } = useLessonMedia(area, topicId);
  const areaName = supportArea(area)?.nome ?? "disciplina";
  const [watching, setWatching] = useState<WatchableVideo | null>(null);
  const shownCards = cards.filter(isDrawing).slice(0, 4);
  const shownVideos = videos.slice(0, variant === "end" ? 4 : 3);
  const allCards = visualSearch(area, topicId);
  const moreCards = cards.length > shownCards.length
    ? <Link className="lm-more" to="/dashboard/flashcards" search={allCards as never}>Ver as {cards.length} peças deste assunto <ArrowRight aria-hidden="true" /></Link>
    : !cards.length && areaTotal ? <Link className="lm-more" to="/dashboard/flashcards" search={visualSearch(area) as never}>Ver as {areaTotal} peças de {areaName} <ArrowRight aria-hidden="true" /></Link> : null;
  const moreVideos = videos.length > shownVideos.length
    ? <Link className="lm-more" to="/dashboard/media" search={videosSearch(area, [videos[0]!.subject, videos[0]!.topic]) as never}>Ver os vídeos deste assunto <ArrowRight aria-hidden="true" /></Link>
    : !videos.length ? <Link className="lm-more" to="/dashboard/media" search={videosSearch(area) as never}>Ver os vídeos da disciplina <ArrowRight aria-hidden="true" /></Link> : null;
  const noCards = loading || !cards.length ? <p className="lm-none">{loading ? "Carregando as peças…" : "Ainda não há peça visual deste assunto."}</p> : null;
  const noVideos = <p className="lm-none">Ainda não há videoaula conferida só sobre este assunto.</p>;
  const dialog = <VideoWatchDialog video={watching} onClose={() => setWatching(null)} backLabel="Voltar à aula" />;
  const theme = videos[0];
  const { watched: watchedIds } = useWatchedVideos();
  const watched = videos.filter((v) => watchedIds.has(v.id)).length;
  const seenCards = seen ? cards.filter((c) => seen.has(pieceProgressId(c.id))).length : 0;
  useEffect(() => {
    onFound?.({ topic: topicId, cards: loading ? null : cards.length, videos: videos.length, watched, seenCards, theme: theme ? [theme.subject, theme.topic] : undefined });
  }, [onFound, topicId, loading, cards.length, videos.length, watched, seenCards, theme]);
  if (variant === "desk") return (
    <div className="dk-col">
      <section>
        <h3>Assista agora</h3>
        {shownVideos.length ? <ul className="dk-videos">{shownVideos.map((v) => (
          <li key={v.id}><button type="button" onClick={() => setWatching(v)}>
            <i className="no-tone">{!isPlaylistId(v.id) && <img src={`https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/mqdefault.jpg`} alt="" loading="lazy" onError={(e) => { e.currentTarget.hidden = true; }} />}<PlayCircle aria-hidden="true" /></i>
            <span><b>{v.title}</b>{watchedIds.has(v.id) ? <small className="dk-seen"><Check aria-hidden="true" /> Assistida</small> : v.channel && <small>{v.channel}</small>}</span>
          </button></li>
        ))}</ul> : noVideos}{moreVideos}
      </section>
      <QuickTips topicId={topicId} desk />
      <section>
        <h3>Veja e memorize</h3>
        {shownCards.length ? <ul className="dk-cards">{shownCards.map((c) => (
          <li key={c.id}><Link to="/dashboard/flashcards" search={{ ...allCards, peca: c.id } as never}><small className={seen?.has(pieceProgressId(c.id)) ? "dk-seen" : undefined}>{seen?.has(pieceProgressId(c.id)) && <Check aria-hidden="true" />}{KIND[c.kind] ?? "Peça visual"}{seen?.has(pieceProgressId(c.id)) && ", já vista"}</small><b>{c.title}</b></Link></li>
        ))}</ul> : noCards}{moreCards}
      </section>
      {dialog}
    </div>
  );
  const sections = (
    <>
      <section>
        <h3><i><PlayCircle aria-hidden="true" /></i> Videoaulas</h3>
        {shownVideos.length ? <ul className="is-videos">{shownVideos.map((v) => (
          <li key={v.id}><button type="button" onClick={() => setWatching(v)}>
            <i aria-hidden="true">{!isPlaylistId(v.id) && <img src={`https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/mqdefault.jpg`} alt="" loading="lazy" onError={(e) => { e.currentTarget.hidden = true; }} />}<PlayCircle /></i><span>{v.title}</span>
          </button></li>
        ))}</ul> : noVideos}{moreVideos}
      </section>
      <QuickTips topicId={topicId} />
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
  return variant === "end" ? <aside className="lm-end is-panel no-tone" data-tab="midia" aria-label="Fixe este assunto">{sections}</aside> : sections;
}
