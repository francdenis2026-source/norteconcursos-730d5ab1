import { MaterialSignature } from "@/components/brand/MaterialSignature";
import { MaterialAudio } from "@/components/study/MaterialAudio";
import { MaterialPrintButton } from "@/components/study/MaterialPrint";
import * as React from "react";
import { Link } from "@tanstack/react-router";
import { crossTopicGroups, normalizeVisualQuery, filterFormat, initialCatalogSelection, STAGES, visualCatalog, type CatalogFilter } from "@/lib/visualCatalog";
import { subjectLook, VisualNav } from "@/components/flashcards/VisualNav";
import { VisualPiece } from "@/components/flashcards/VisualPiece";
import { VisualTools } from "@/components/flashcards/VisualTools";
import {
  BookOpen,
  Brain,
  ChevronLeft,
  ChevronRight,
  FileText,
  Columns2,
  History,
  Layers,
  Lightbulb,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCw,
  Download,
  Search,
  Star,
  Target,
  Workflow,
  UserRound,
  CarFront,
  MapPin,
  Wrench,
  X,
  MoreHorizontal,
  Maximize2,
  Minimize2,
  ChevronDown,
  SlidersHorizontal,
  ZoomIn,
  ZoomOut,
  Scan,
  Trash2,
  StickyNote,
  MousePointerClick,
  Table2,
  ListChecks,
  Footprints,
  Scale,
  type LucideIcon,
} from "lucide-react";
import { ESTUDO_PCAC_INDEX } from "@/data/estudoPcAcIndex";
import {
  VISUAL_AREAS,
  VISUAL_CARDS,
  type VisualBlock,
  type VisualCard,
  type VisualKind,
} from "@/data/visualCards";
import { PACKAGE_CARDS } from "@/data/visualPackages";
import { useAuthStatus } from "@/hooks/useDashboard";
import { markStudied, readDoneStudyIds, subscribeStudyProgress } from "@/lib/studyProgress";
import { pieceProgressId } from "@/lib/lessonStudyState";
import { visualStudyDestination } from "@/lib/investigatorStudyRoutes";
import { lessonSection } from "@/data/lessonDrawings";
import { OwnerRemoveDialog } from "@/components/flashcards/OwnerRemoveDialog";
import { useRemovedVisualPieces } from "@/lib/visualRemovals";
import { downloadSignedVisual, isSignedInFile } from "@/lib/visualDownload";
import "@/styles/visual-cards.css";
import "@/styles/visual-library.css";

const KIND_ICON: Record<VisualKind, LucideIcon> = {
  caderno: BookOpen,
  ficha: Target,
  resumo: FileText,
  flashcard: Layers,
  dica: Lightbulb,
  mnemonico: Brain,
  esquema: Workflow,
  comparativo: Columns2,
  linha: History,
  postit: StickyNote,
  interativo: MousePointerClick,
  fluxograma: Workflow,
  tabela: Table2,
  checklist: ListChecks,
  exemplo: Footprints,
  lei: Scale,
  historia: BookOpen,
};
const KIND_RANK: Record<VisualKind, number> = { interativo: 1, resumo: 1, caderno: 2, esquema: 2, mnemonico: 3, postit: 3, dica: 3, ficha: 4, flashcard: 4, comparativo: 5, tabela: 5, fluxograma: 5, linha: 5, exemplo: 5, lei: 5, checklist: 6, historia: 1 };
const studyOrder = (c: VisualCard) => c.order ?? KIND_RANK[c.kind];
const KIND_SINGULAR: Record<VisualKind, string> = { caderno: "Caderno manuscrito", ficha: "Ficha de memorização", resumo: "Resumo visual", flashcard: "Flashcard", dica: "Dica", mnemonico: "Mnemônico", esquema: "Mapa mental", comparativo: "Comparativo", linha: "Linha do tempo", postit: "Post-it", interativo: "Resumo interativo", fluxograma: "Fluxograma", tabela: "Tabela", checklist: "Checklist", exemplo: "Exemplo resolvido", lei: "Lei comentada", historia: "História visual" };
const AREA = Object.fromEntries(VISUAL_AREAS.map((a) => [a.id, a]));
const TOPIC_TITLE: Record<string, string> = Object.fromEntries(
  Object.values(ESTUDO_PCAC_INDEX).flatMap((list) => list.map((t) => [t.id, t.title])),
);
/* v9: cor por bloco do edital (Básicos dourado, Jurídicos violeta,
   Específicos esmeralda) sobre a base marinho/dourado — sem arco-íris. */
const BLOCK_OF: Record<string, string> = {
  port: "basicos", rl: "basicos", info: "basicos", acre: "basicos",
  const: "juridicos", dadm: "juridicos", penal: "juridicos", leginst: "juridicos",
  contabilidade: "especificos", estatistica: "especificos", arquivologia: "especificos",
  ti: "especificos", analise: "especificos", adm: "especificos",
};
const blockOf = (area: string) => BLOCK_OF[area] ?? "demais";
/** Pacote da peça: mesma disciplina + mesmo assunto, na ordem de estudo. */
const packageOf = (all: VisualCard[], card: VisualCard) =>
  all
    .filter((c) => c.area === card.area && (c.topic ?? "") === (card.topic ?? "") && (c.sub ?? "") === (card.sub ?? ""))
    .sort((x, y) => studyOrder(x) - studyOrder(y) || x.title.localeCompare(y.title, "pt-BR"));
const FAV_KEY = "norte:visual-cards:fav";
const NAV_KEY = "vcx-nav-open";

function readSet(key: string): Set<string> {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return new Set(Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
  } catch {
    return new Set();
  }
}

const GROUPS = [
  { id: "basicos", label: "Conhecimentos básicos" },
  { id: "juridicos", label: "Conhecimentos jurídicos" },
  { id: "especificos", label: "Conhecimentos específicos" },
  { id: "demais", label: "Outras disciplinas" },
];
const PIECE = { width: 176, height: 204, gap: 10 };
const PIN_KEY = "norte:visual-tools";
const NO_IDS: ReadonlySet<string> = new Set();
const isWide = () => window.innerWidth >= 900;

export function VisualCardsHub({ modeSwitch, initialArea, initialTopic, initialPiece, initialQuery, onDeck }: {
  modeSwitch: React.ReactNode; initialArea?: string | undefined; initialTopic?: string | undefined; initialPiece?: string | undefined; initialQuery?: string | undefined; onDeck: () => void;
}) {
  // Um link de aula pode abrir direto na disciplina, no assunto e na peça. Assunto ainda sem peça abre a disciplina.
  const startArea = initialArea && AREA[initialArea] ? initialArea : "all";
  const [area, setArea] = React.useState(startArea);
  const [topic, setTopic] = React.useState(startArea !== "all" && !initialQuery && initialTopic && [...VISUAL_CARDS, ...PACKAGE_CARDS].some((c) => c.area === startArea && c.topic === initialTopic) ? initialTopic : "all");
  const [kind, setKind] = React.useState<CatalogFilter>("all");
  const [query, setQuery] = React.useState(initialQuery ?? "");
  const [fav, setFav] = React.useState<Set<string>>(() => new Set());
  const [navOpen, setNavOpen] = React.useState(false);
  const [pinned, setPinned] = React.useState(false);
  const [sheet, setSheet] = React.useState(false);
  const [viewerId, setViewerId] = React.useState<string | null>(initialPiece ?? null);
  const [page, setPage] = React.useState(0);
  const [layout, setLayout] = React.useState({ columns: 5, rows: 2, space: 0 });
  const rootRef = React.useRef<HTMLElement>(null);
  const navToggleRef = React.useRef<HTMLButtonElement>(null);
  const gridRef = React.useRef<HTMLDivElement>(null);
  const { user } = useAuthStatus();
  const userId = user?.id;
  const [seen, setSeen] = React.useState<ReadonlySet<string>>(NO_IDS);
  const removedIds = useRemovedVisualPieces();
  const [toRemove, setToRemove] = React.useState<VisualCard | null>(null);
  const cards = React.useMemo(() => [...VISUAL_CARDS, ...PACKAGE_CARDS].filter((c) => !removedIds.has(c.id)), [removedIds]);
  React.useEffect(() => {
    setFav(readSet(FAV_KEY));
    try {
      setNavOpen(isWide() && localStorage.getItem(NAV_KEY) !== "0");
      setPinned(localStorage.getItem(PIN_KEY) === "1");
    } catch { /* preferências locais opcionais */ }
  }, []);
  React.useEffect(() => {
    if (!userId) return;
    const read = () => setSeen(readDoneStudyIds(userId, "peca:"));
    read();
    return subscribeStudyProgress(read);
  }, [userId]);
  const remember = (key: string, on: boolean) => { try { localStorage.setItem(key, on ? "1" : "0"); } catch { /* opcional */ } };
  const toggleNav = () => { remember(NAV_KEY, !navOpen); setNavOpen(!navOpen); };
  const togglePin = () => { remember(PIN_KEY, !pinned); setPinned(!pinned); };
  const toggleFav = (id: string) => setFav((prev) => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    try { localStorage.setItem(FAV_KEY, JSON.stringify([...next])); } catch { /* opcional */ }
    return next;
  });
  // A janela cabe na tela: a altura livre decide quantas fileiras entram por página, em vez de alongar a área.
  React.useLayoutEffect(() => {
    const root = rootRef.current;
    const grid = gridRef.current;
    if (!root || !grid) return;
    let frame = 0;
    const fit = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const signature = document.querySelector(".app-signature")?.getBoundingClientRect().height ?? 0;
        const viewport = window.visualViewport?.height ?? window.innerHeight;
        const free = Math.floor(viewport - Math.max(0, root.getBoundingClientRect().top) - Math.max(isWide() ? 44 : 16, signature + 12));
        const fitted = isWide() && free >= 380;
        root.style.setProperty("--ev-free", fitted ? `${free}px` : "none");
        const columns = Math.max(2, Math.floor((grid.clientWidth + PIECE.gap) / (PIECE.width + PIECE.gap)));
        const space = free - (grid.getBoundingClientRect().top - root.getBoundingClientRect().top) - 52;
        const rows = fitted ? Math.max(1, Math.min(4, Math.floor((space + PIECE.gap) / (PIECE.height + PIECE.gap)))) : 4;
        setLayout((prev) => prev.columns === columns && prev.rows === rows && prev.space === space ? prev : { columns, rows, space: fitted ? space : 0 });
      });
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(grid);
    window.addEventListener("resize", fit);
    window.visualViewport?.addEventListener("resize", fit);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", fit);
      window.visualViewport?.removeEventListener("resize", fit);
    };
  }, []);
  const scope = React.useMemo(() => cards.filter((c) => area === "all" || c.area === area), [cards, area]);
  const q = normalizeVisualQuery(query);
  const groups = React.useMemo(() => area === "all" || q ? [] : crossTopicGroups(scope, topic), [area, scope, topic, q]);
  const matching = React.useMemo(() => !q ? scope : scope.filter((c) =>
    normalizeVisualQuery(`${c.title} ${AREA[c.area]?.label ?? ""} ${c.sub ?? ""} ${KIND_SINGULAR[c.kind]} ${c.caption ?? ""} ${c.topic ? TOPIC_TITLE[c.topic] ?? "" : ""} ${c.body ? JSON.stringify(c.body) : ""}`).includes(q)
  ), [scope, q]);
  const catalog = React.useMemo(() => visualCatalog(matching, ESTUDO_PCAC_INDEX[area] ?? [], topic, fav), [matching, area, topic, fav]);
  const inOrder = (list: VisualCard[]) => list.sort((a, b) => studyOrder(a) - studyOrder(b) || a.title.localeCompare(b.title, "pt-BR"));
  const shown = React.useMemo(() => inOrder(filterFormat(catalog.selected, kind, fav)), [catalog, kind, fav]);
  const perPage = layout.columns * layout.rows;
  const lastPage = Math.max(0, Math.ceil(shown.length / perPage) - 1);
  const currentPage = Math.min(page, lastPage);
  const start = currentPage * perPage;
  const visible = shown.slice(start, start + perPage);
  // Filtro com poucas peças: as fileiras que sobram mostram o resto da mesma disciplina.
  const spare = (layout.rows - Math.ceil(visible.length / layout.columns)) * layout.columns;
  const others = area !== "all" && !q && !lastPage && shown.length > 0 && spare > 0 && (kind !== "all" || topic !== "all")
    ? inOrder(scope.filter((c) => !shown.includes(c))).slice(0, spare) : [];
  // As peças crescem até ocupar a altura livre e mostram mais do conteúdo, em vez de deixar a tela vazia.
  const usedRows = Math.ceil(visible.length / layout.columns) + (others.length ? Math.ceil(others.length / layout.columns) : 0);
  const height = Math.round(Math.max(PIECE.height, Math.min(300, (layout.space - (others.length ? 40 : 0) - PIECE.gap * usedRows) / Math.max(1, usedRows))));
  const face = height - 98;
  const current = area === "all" ? null : AREA[area]!;
  const topics = catalog.topics.filter((t) => t.count || t.id === topic);
  const activeTopic = catalog.topics.find((t) => t.id === topic);
  const viewerIndex = viewerId ? shown.findIndex((c) => c.id === viewerId) : -1;
  const isSeen = (c: VisualCard) => seen.has(pieceProgressId(c.id));
  const seenCount = catalog.selected.filter(isSeen).length;
  React.useEffect(() => { setPage(0); }, [area, kind, topic, q, perPage]);
  const pickArea = (id: string) => {
    const next = initialCatalogSelection(id);
    setArea(next.area); setTopic(next.topic); setKind(next.kind); setQuery(next.query);
  };
  const pickTopic = (id: string) => { setTopic(id); setKind("all"); };
  const search = (term: string) => { setQuery(term); setKind("all"); setTopic("all"); };
  const leaveNav = () => { if (!isWide()) { setNavOpen(false); navToggleRef.current?.focus(); } };
  const jumpToCard = (card: VisualCard) => {
    if (!shown.some((c) => c.id === card.id)) pickArea(card.area);
    setViewerId(card.id);
  };
  const stage = STAGES.find((s) => s.id === kind);
  const format = kind !== "all" && !stage ? kind === "fav" ? "Favoritos" : KIND_SINGULAR[kind as VisualKind] : null;
  const look = subjectLook(area);
  const filtered = area !== "all" || kind !== "all" || !!q;
  const piece = (c: VisualCard) => (
    <VisualPiece key={c.id} card={c} icon={KIND_ICON[c.kind]} kindLabel={KIND_SINGULAR[c.kind]} fav={fav.has(c.id)} seen={isSeen(c)}
      detail={area === "all" ? AREA[c.area]?.label : topic === "all" && c.topic ? TOPIC_TITLE[c.topic] : c.sub} onFav={() => toggleFav(c.id)} onOpen={() => jumpToCard(c)} onRemove={() => setToRemove(c)} />
  );
  return (
    <section ref={rootRef} className="vcx ev" aria-label="Estudo visual" data-nav={navOpen || undefined} data-pinned={pinned || undefined} data-area={area}>
      <header className="ev-bar">
        <button ref={navToggleRef} type="button" className="ev-btn ev-navbtn" onClick={toggleNav} aria-expanded={navOpen} aria-controls="ev-nav" aria-label={navOpen ? "Recolher disciplinas" : "Mostrar disciplinas"} title={navOpen ? "Recolher disciplinas" : "Mostrar disciplinas"}>
          {navOpen ? <PanelLeftClose aria-hidden="true" /> : <PanelLeftOpen aria-hidden="true" />}
          <span className="ev-navbtn__label">Disciplinas</span>
        </button>
        <h1>Estudo visual</h1>
        {modeSwitch}
        <label className="ev-search"><Search aria-hidden="true" /><input type="search" value={query} onChange={(e) => search(e.target.value)} placeholder={current ? "Buscar nesta disciplina" : "Buscar assunto ou peça"} aria-label="Buscar no acervo visual" /></label>
        <button type="button" className="ev-btn ev-toolsbtn" onClick={() => setSheet(true)} aria-expanded={sheet}><Wrench aria-hidden="true" /> Ferramentas</button>
      </header>
      <div className="ev-body">
        <aside id="ev-nav" className="ev-nav" aria-label="Disciplinas e assuntos" hidden={!navOpen} onKeyDown={(event) => { if (event.key === "Escape") { toggleNav(); navToggleRef.current?.focus(); } }}>
          <div className="ev-nav__head">
            <strong>Disciplinas e assuntos</strong>
            <button type="button" className="ev-close ev-nav__close" onClick={() => { toggleNav(); navToggleRef.current?.focus(); }} aria-label="Fechar lista de disciplinas"><X aria-hidden="true" /></button>
          </div>
          <VisualNav groups={GROUPS} blockOf={blockOf} cards={cards} area={area} topic={topic} isSeen={isSeen}
            onArea={(id) => { pickArea(id); leaveNav(); }}
            onTopic={(id, next) => { pickArea(id); setTopic(next); leaveNav(); }} />
        </aside>
        <section className="ev-main" aria-label="Peças do acervo">
          <div className="ev-context">
            <div className="ev-where" style={look?.style}>
              <h2>{look && <i aria-hidden="true"><look.Icon /></i>}{current?.label ?? "Todas as disciplinas"}</h2>
              <p aria-live="polite">
                {activeTopic ? `${activeTopic.title}, ` : topic === "__geral" ? "Visão geral, " : ""}{catalog.selected.length} {catalog.selected.length === 1 ? "peça" : "peças"}{seenCount > 0 && `, ${seenCount} ${seenCount === 1 ? "vista" : "vistas"}`}
              </p>
            </div>
            {groups.map(([name, group]) => (
              <button key={name} type="button" className="ev-btn ev-group" onClick={() => search(name)}>
                <Layers aria-hidden="true" />{name} <small>{group.count}</small>
              </button>
            ))}
            {q && <button type="button" className="ev-btn" onClick={() => search("")}><X aria-hidden="true" /> Limpar busca</button>}
            {current && !q && !navOpen && topics.length > 0 && (
              <select className="ev-select" aria-label="Assunto" value={topic} onChange={(e) => pickTopic(e.target.value)}>
                <option value="all">Todos os assuntos</option>
                {topics.map((t) => <option key={t.id} value={t.id}>{t.title} ({t.count})</option>)}
                {catalog.general > 0 && <option value="__geral">Visão geral ({catalog.general})</option>}
              </select>
            )}
            {format && <button type="button" className="ev-chip" onClick={() => setKind("all")} aria-label={`Tirar o filtro ${format}`}>{format} <X aria-hidden="true" /></button>}
            <div className="ev-stages" role="group" aria-label="Etapa do estudo">
              <button type="button" aria-pressed={kind === "all"} onClick={() => setKind("all")}>Tudo <small>{catalog.selected.length}</small></button>
              {catalog.stages.map((s) => <button key={s.id} type="button" data-stage={s.id} title={s.hint} disabled={!s.count} aria-pressed={kind === s.id} onClick={() => setKind(kind === s.id ? "all" : s.id)}>{s.label} <small>{s.count}</small></button>)}
            </div>
          </div>
          <div ref={gridRef} className="ev-gridspace" data-tall={height > 250 || undefined} style={{ "--ev-cols": layout.columns, "--ev-h": `${height}px`, "--ev-lines": Math.floor(face / 18) } as React.CSSProperties}>
            {shown.length ? <div key={`${area}:${topic}:${kind}:${currentPage}`} className="ev-grid">{visible.map(piece)}</div> : (
              <div className="ev-empty">
                {kind === "fav" ? <Star aria-hidden="true" /> : <Search aria-hidden="true" />}
                <strong>{kind === "fav" ? "Nenhum favorito aqui" : "Nenhuma peça encontrada"}</strong>
                <span>{kind === "fav" ? "Toque na estrela de uma peça para guardá-la." : "Tente outra palavra ou veja todas as peças."}</span>
                {filtered && <button type="button" className="ev-btn" onClick={() => pickArea("all")}>Ver todas as peças</button>}
              </div>
            )}
            {others.length > 0 && <><h3 className="ev-more">Mais de {current!.label}</h3><div className="ev-grid">{others.map(piece)}</div></>}
          </div>
          {lastPage > 0 && (
            <footer className="ev-pager">
              <span>{start + 1} a {Math.min(start + perPage, shown.length)} de {shown.length}</span>
              <div role="group" aria-label="Páginas"><button type="button" className="ev-btn" disabled={currentPage === 0} onClick={() => setPage(currentPage - 1)} aria-label="Página anterior"><ChevronLeft aria-hidden="true" /></button>
                <span aria-live="polite">{currentPage + 1} / {lastPage + 1}</span>
                <button type="button" className="ev-btn" disabled={currentPage === lastPage} onClick={() => setPage(currentPage + 1)} aria-label="Próxima página"><ChevronRight aria-hidden="true" /></button></div>
            </footer>
          )}
        </section>
        {(sheet || navOpen) && <button type="button" className="ev-veil" aria-label="Fechar" onClick={() => { setSheet(false); if (navOpen) leaveNav(); }} />}
        <VisualTools area={area} topic={activeTopic?.id} topicTitle={activeTopic?.title} title={activeTopic?.title ?? current?.label ?? "Todas as disciplinas"} catalog={catalog} kind={kind} icons={KIND_ICON}
          pinned={pinned} sheet={sheet} onPin={togglePin} onCloseSheet={() => setSheet(false)} onKind={setKind} onDeck={onDeck} />
      </div>
      {viewerIndex >= 0 && <Viewer cards={shown} allCards={cards} onJump={jumpToCard} index={viewerIndex} onIndex={(i) => setViewerId(shown[i]?.id ?? null)} onClose={() => { setPage(Math.floor(viewerIndex / perPage)); setViewerId(null); }} fav={fav} onFav={toggleFav} onRemove={(c) => { setViewerId(null); setToRemove(c); }} />}
      <OwnerRemoveDialog card={toRemove} onClose={() => setToRemove(null)} onRemoved={() => setViewerId(null)} />
    </section>
  );
}

/** Texto falado da peça: blocos de estudo, sem as perguntas/respostas (qa). */
function visualPieceText(card: VisualCard): string {
  return (card.body ?? [])
    .flatMap((b) => [
      b.h ?? "",
      b.p ?? "",
      ...(b.items ?? []),
      b.alert ?? "",
      ...(b.steps ?? []),
      ...(b.network ? [...b.network.links.map((link, i) => `${b.network!.nodes[i]?.name}: ${link.relation} com ${b.network!.nodes[i + 1]?.name}. Fonte: ${link.source}`), b.network.note] : []),
      ...(b.table ? [b.table.head.join(", "), ...b.table.rows.map((row) => row.join(", "))] : []),
      ...(b.check ?? []),
    ])
    .filter(Boolean)
    .join("\n");
}

/* Celular em pé ou deitado: barra de uma linha, que some ao rolar. Igual ao CSS do leitor. */
const COMPACT_READER = "(max-width: 720px), (max-height: 500px) and (pointer: coarse)";

type ImageView = { zoom: number; pan: { x: number; y: number } };
type StagePoint = { x: number; y: number };

/* Amplia em torno de um ponto (medido a partir do centro) e segura a imagem dentro da área. */
function zoomAround(previous: ImageView, bounds: DOMRect, point: StagePoint, factor: number, shift: StagePoint = { x: 0, y: 0 }): ImageView {
  const next = Math.min(4, Math.max(1, previous.zoom * factor));
  if (next === 1) return { zoom: 1, pan: { x: 0, y: 0 } };
  const ratio = next / previous.zoom;
  const maxX = bounds.width * (next - 1) / 2;
  const maxY = bounds.height * (next - 1) / 2;
  return {
    zoom: next,
    pan: {
      x: Math.max(-maxX, Math.min(maxX, point.x - (point.x - previous.pan.x) * ratio + shift.x)),
      y: Math.max(-maxY, Math.min(maxY, point.y - (point.y - previous.pan.y) * ratio + shift.y)),
    },
  };
}

function Viewer({
  cards, allCards, onJump, index, onIndex, onClose, fav, onFav, onRemove,
}: {
  cards: VisualCard[];
  allCards: VisualCard[];
  onJump: (card: VisualCard) => void;
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
  fav: Set<string>;
  onFav: (id: string) => void;
  onRemove?: ((card: VisualCard) => void) | undefined;
}) {
  const card = cards[index]!;
  const lesson = visualStudyDestination(card);
  const lessonLabel = lessonSection(card.id) ?? (card.topic ? TOPIC_TITLE[card.topic] ?? card.topic : "");
  const { user } = useAuthStatus();
  const userId = user?.id;
  // Peça aberta por alguns segundos conta como vista na ficha do assunto.
  React.useEffect(() => {
    if (!userId) return;
    const timer = window.setTimeout(() => { if (!document.hidden) markStudied(userId, pieceProgressId(card.id), "estudo-visual"); }, 6000);
    return () => window.clearTimeout(timer);
  }, [userId, card.id]);
  const [flipped, setFlipped] = React.useState(false);
  const [focusMode, setFocusMode] = React.useState(false);
  const [fullscreen, setFullscreen] = React.useState(false);
  const [fullscreenNotice, setFullscreenNotice] = React.useState(false);
  const [scope, setScope] = React.useState<"pack" | "all">("pack");
  const [more, setMore] = React.useState(false);
  const [font, setFont] = React.useState(100);
  const [imageView, setImageView] = React.useState<ImageView>({ zoom: 1, pan: { x: 0, y: 0 } });
  const { zoom, pan } = imageView;
  const [downloading, setDownloading] = React.useState(false);
  const [downloadError, setDownloadError] = React.useState(false);
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const titleRef = React.useRef<HTMLHeadingElement>(null);
  const [toolsOpen, setToolsOpen] = React.useState(false);
  const [barHidden, setBarHidden] = React.useState(false);
  const lastScroll = React.useRef(0);
  const shellRef = React.useRef<HTMLDivElement>(null);
  const textStageRef = React.useRef<HTMLDivElement>(null);
  const imageStageRef = React.useRef<HTMLDivElement>(null);
  // Dedos (ou mouse) sobre a imagem: um arrasta, dois fazem a pinça.
  const pointers = React.useRef(new Map<number, StagePoint>());
  const exitImmersiveRef = React.useRef<HTMLButtonElement>(null);
  const [immersive, setImmersive] = React.useState(false);
  const moved = React.useRef(false);
  const a = AREA[card.area];
  const Icon = KIND_ICON[card.kind];
  const pack = packageOf(allCards, card);
  const packPos = pack.findIndex((c) => c.id === card.id);
  const inPack = scope === "pack" && pack.length > 1 && packPos >= 0;
  const position = inPack ? packPos : index;
  const total = inPack ? pack.length : cards.length;
  const go = (delta: number) => {
    const next = position + delta;
    if (next < 0 || next >= total) return;
    if (inPack) onJump(pack[next]!);
    else onIndex(next);
  };
  const resetView = () => setImageView({ zoom: 1, pan: { x: 0, y: 0 } });
  React.useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const previous = document.activeElement;
    if (dialog && !dialog.open) dialog.showModal();
    titleRef.current?.focus();
    const shell = shellRef.current;
    const syncFullscreen = () => {
      const active = document.fullscreenElement === shell;
      setFullscreen(active);
      if (!active) setImmersive(false);
    };
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => {
      document.removeEventListener("fullscreenchange", syncFullscreen);
      if (shell && document.fullscreenElement === shell) void document.exitFullscreen().catch(() => undefined);
      if (dialog?.open) dialog.close();
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
    };
  }, []);
  React.useEffect(() => {
    setFlipped(false);
    setDownloadError(false);
    setMore(false);
    setBarHidden(false);
    lastScroll.current = 0;
    resetView();
    textStageRef.current?.scrollTo({ top: 0, left: 0 });
  }, [card.id]);
  // Captura no painel (inclusive em tela cheia), antes de qualquer listener
  // de rolagem descendente. A área inteira da imagem aceita a roda.
  React.useLayoutEffect(() => {
    const shell = shellRef.current;
    if (!shell || card.body) return;
    const handleWheel = (event: WheelEvent) => {
      // Preserva os atalhos de zoom do próprio navegador.
      if (event.ctrlKey || event.metaKey || event.deltaY === 0) return;
      const stage = imageStageRef.current;
      if (!stage || !shell.contains(event.target as Node)) return;
      if (event.target instanceof Element &&
          event.target.closest("select, input, textarea, .vcr-menu")) return;
      event.preventDefault();
      const bounds = stage.getBoundingClientRect();
      const x = Math.max(-bounds.width / 2, Math.min(bounds.width / 2, event.clientX - bounds.left - bounds.width / 2));
      const y = Math.max(-bounds.height / 2, Math.min(bounds.height / 2, event.clientY - bounds.top - bounds.height / 2));
      const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? bounds.height : 1;
      const delta = Math.max(-180, Math.min(180, event.deltaY * units));
      setImageView((previous) => zoomAround(previous, bounds, { x, y }, Math.exp(-delta * 0.0025)));
    };
    shell.addEventListener("wheel", handleWheel, { capture: true, passive: false });
    return () => shell.removeEventListener("wheel", handleWheel, true);
  }, [card.id, card.body]);
  const toggleFullscreen = async () => {
    const shell = shellRef.current;
    if (!shell) return;
    setFullscreenNotice(false);
    try {
      // O dialog nativo não pode ser o alvo da Fullscreen API.
      // O painel interno continua dentro do dialog e leva todos os controles.
      if (document.fullscreenElement === shell) await document.exitFullscreen();
      else if (document.fullscreenEnabled && shell.requestFullscreen) await shell.requestFullscreen();
      else { setFullscreenNotice(true); setFocusMode(true); }
    } catch {
      setFullscreenNotice(true);
      setFocusMode(true);
    }
  };
  // Só a imagem na tela. Onde o navegador não libera a tela cheia (iPhone),
  // o leitor já ocupa a janela toda e basta esconder o resto.
  const enterImmersive = () => {
    setMore(false);
    setToolsOpen(false);
    resetView();
    setImmersive(true);
    const shell = shellRef.current;
    if (shell?.requestFullscreen && document.fullscreenEnabled && !document.fullscreenElement) void shell.requestFullscreen().catch(() => undefined);
  };
  const exitImmersive = () => {
    setImmersive(false);
    setBarHidden(false);
    resetView();
    if (document.fullscreenElement === shellRef.current) void document.exitFullscreen().catch(() => undefined);
  };
  React.useEffect(() => { (immersive ? exitImmersiveRef.current : titleRef.current)?.focus({ preventScroll: true }); }, [immersive]);
  // Rolar para baixo recolhe a barra; subir um pouco traz de volta.
  const handleReadingScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const top = e.currentTarget.scrollTop;
    const delta = top - lastScroll.current;
    if (top > 48 && Math.abs(delta) < 8) return;
    lastScroll.current = top;
    const hide = top > 48 && delta > 0;
    setBarHidden(hide);
    if (hide && window.matchMedia(COMPACT_READER).matches) { setToolsOpen(false); setMore(false); }
  };
  // Virar o celular muda o tamanho da área: a imagem volta a caber inteira.
  React.useEffect(() => {
    const landscape = window.matchMedia("(orientation: landscape)");
    landscape.addEventListener("change", resetView);
    return () => landscape.removeEventListener("change", resetView);
  }, []);
  const movePointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const last = pointers.current.get(e.pointerId);
    if (!last) return;
    const now = { x: e.clientX, y: e.clientY };
    const other = [...pointers.current].find(([id]) => id !== e.pointerId)?.[1];
    pointers.current.set(e.pointerId, now);
    const bounds = e.currentTarget.getBoundingClientRect();
    if (other) {
      moved.current = true;
      const before = Math.hypot(last.x - other.x, last.y - other.y);
      const after = Math.hypot(now.x - other.x, now.y - other.y);
      const middle = { x: (last.x + other.x) / 2 - bounds.left - bounds.width / 2, y: (last.y + other.y) / 2 - bounds.top - bounds.height / 2 };
      const shift = { x: (now.x - last.x) / 2, y: (now.y - last.y) / 2 };
      setImageView((previous) => zoomAround(previous, bounds, middle, after / Math.max(1, before), shift));
    } else if (zoom > 1) {
      moved.current = true;
      const shift = { x: now.x - last.x, y: now.y - last.y };
      setImageView((previous) => zoomAround(previous, bounds, { x: 0, y: 0 }, 1, shift));
    }
  };
  const releasePointer = (e: React.PointerEvent<HTMLDivElement>) => { pointers.current.delete(e.pointerId); };
  const zoomBy = (delta: number) => setImageView((previous) => {
    const next = Math.min(4, Math.max(1, previous.zoom + delta));
    return { zoom: next, pan: next === 1 ? { x: 0, y: 0 } : previous.pan };
  });
  const resizeText = (delta: number) => setFont((value) => Math.min(150, Math.max(85, value + delta)));
  const currentImage = flipped && card.back ? card.back : card.image;
  const signed = isSignedInFile(currentImage, card.signedImage && currentImage === card.image);
  const download = async () => {
    if (!currentImage || downloading) return;
    setDownloading(true);
    setDownloadError(false);
    try {
      await downloadSignedVisual(currentImage, flipped && card.back ? card.id + "-verso" : card.id, signed);
    } catch {
      setDownloadError(true);
    } finally {
      setDownloading(false);
    }
  };
  const showCaption = card.caption && !(card.body && (card.kind === "interativo" ||
    (card.kind === "comparativo" && !card.body.some((b) => b.alert))));

  return (
    <dialog ref={dialogRef} className="vcx-viewer vc-reader" aria-labelledby="vcr-title"
      onCancel={(e) => { e.preventDefault(); if (immersive) exitImmersive(); else if (document.fullscreenElement === shellRef.current) void toggleFullscreen(); else if (more) setMore(false); else onClose(); }}
      onClick={(e) => { if (!(e.target as HTMLElement).closest(".vcr-more")) setMore(false); }}
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).closest("input,select,textarea,[contenteditable]") || e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(e.key === "ArrowRight" ? 1 : -1); }
        else if (e.key === "+" || e.key === "=") { e.preventDefault(); if (card.body) resizeText(10); else zoomBy(0.5); }
        else if (e.key === "-") { e.preventDefault(); if (card.body) resizeText(-10); else zoomBy(-0.5); }
        else if (e.key === "0") { if (card.body) setFont(100); else resetView(); }
      }}
    >
      <div ref={shellRef} className="vcx-viewer__box vc9-box vcr-shell" data-block={blockOf(card.area)} data-kind={card.kind} data-wheel-zoom={!card.body || undefined} data-immersive={immersive || undefined} data-text={!!card.body || undefined} data-bar-hidden={barHidden || undefined} data-tools-open={toolsOpen || undefined}
        style={{ "--c": a?.color ?? "var(--g)", "--vcr-font": font / 100 } as React.CSSProperties}>
        <header className="vcr-head" onFocus={() => setBarHidden(false)}>
          <div className="vcr-heading">
            <div className="vcr-kicker"><Icon aria-hidden="true" /> {KIND_SINGULAR[card.kind]} <span>· {a?.label}</span></div>
            <h2 id="vcr-title" ref={titleRef} tabIndex={-1}>{card.title}</h2>
          </div>
          <nav className="vcr-nav" aria-label="Navegação entre materiais">
            <button type="button" className="vcx-icon" disabled={position === 0} onClick={() => go(-1)} aria-label="Material anterior" title="Anterior (←)"><ChevronLeft /></button>
            <div className="vcr-position">
              <span aria-live="polite">{position + 1} / {total}</span>
              <progress value={position + 1} max={total} aria-label="Progresso entre materiais" />
            </div>
            <button type="button" className="vcx-icon" disabled={position + 1 === total} onClick={() => go(1)} aria-label="Próximo material" title="Próximo (→)"><ChevronRight /></button>
          </nav>
          <div className="vcr-actions">
            {card.topic && <Link className="vcx-icon vcr-wide" to="/dashboard/painel-investigador" search={lesson} onClick={onClose} aria-label={`Estudar o assunto: ${lessonLabel}`} title={`Estudar o assunto: ${lessonLabel}`}><BookOpen /></Link>}
            <button type="button" className="vcx-icon vcr-wide" aria-pressed={fav.has(card.id)} aria-label="Favoritar" title="Favoritar" onClick={() => onFav(card.id)}><Star /></button>
            <button type="button" className="vcx-icon vcr-toolstoggle" aria-pressed={toolsOpen} aria-expanded={toolsOpen} aria-label={card.body ? "Texto, áudio e impressão" : "Zoom"} onClick={() => { setToolsOpen(!toolsOpen); setFocusMode(false); setMore(false); }}><SlidersHorizontal /></button>
            <button type="button" className="vcx-icon vcr-fullicon" aria-pressed={fullscreen} aria-label={fullscreen ? "Sair da tela cheia" : "Tela cheia"} title={fullscreen ? "Sair da tela cheia" : "Tela cheia real"} onClick={() => { if (!card.body || window.matchMedia(COMPACT_READER).matches) enterImmersive(); else void toggleFullscreen(); }}>{fullscreen ? <Minimize2 /> : <Maximize2 />}</button>
            <div className="vcr-more">
              <button type="button" className="vcx-icon" aria-label="Mais opções" aria-expanded={more} title="Mais opções" onClick={() => { setMore(!more); setToolsOpen(false); }}><MoreHorizontal /></button>
              {more && <div className="vcr-menu" role="group" aria-label="Opções do material">
                <button type="button" className="vcr-narrow" aria-pressed={fav.has(card.id)} onClick={() => { onFav(card.id); setMore(false); }}><Star /> {fav.has(card.id) ? "Tirar dos favoritos" : "Favoritar"}</button>
                <button type="button" className="vcr-wide" onClick={() => { setFocusMode(!focusMode); setMore(false); setFullscreenNotice(false); }}><Scan /> {focusMode ? "Mostrar ferramentas" : "Modo foco"}</button>
                {pack.length > 1 && <button type="button" onClick={() => { setScope(inPack ? "all" : "pack"); setMore(false); }}><Layers /> {inPack ? "Navegar pelo acervo" : "Navegar pelo pacote"}</button>}
                {card.image && <button type="button" disabled={downloading} onClick={download}><Download /> {downloading ? "Baixando…" : "Baixar assinada"}</button>}
                {card.back && <button type="button" onClick={() => { setFlipped(!flipped); setMore(false); }}><RotateCw /> Virar cartão</button>}
                {card.topic && <>
                  <Link to="/dashboard/painel-investigador" search={lesson} onClick={onClose}><BookOpen /> Estudar o assunto</Link>
                  <Link to="/dashboard/question-trainer" onClick={onClose}><Target /> Treinar questões</Link>
                </>}
                {onRemove && <button type="button" className="vcr-danger" onClick={() => onRemove(card)}><Trash2 /> Excluir definitivamente</button>}
              </div>}
            </div>
            <button type="button" className="vcx-icon vcr-close" aria-label="Fechar leitor e voltar ao Estudo Visual" title="Voltar ao Estudo Visual (Esc)" onClick={onClose}><X /></button>
          </div>
        </header>
        <div className="vcr-tools" hidden={focusMode}>
          <div className="vcr-toolgroup">
            {card.body ? <>
              <button type="button" className="vcx-icon" disabled={font <= 85} onClick={() => resizeText(-10)} aria-label="Diminuir tamanho do texto">A−</button>
              <button type="button" className="vcr-scale" onClick={() => setFont(100)} title="Restaurar tamanho do texto">{font}%</button>
              <button type="button" className="vcx-icon" disabled={font >= 150} onClick={() => resizeText(10)} aria-label="Aumentar tamanho do texto">A+</button>
            </> : <>
              <button type="button" className="vcx-icon" disabled={zoom <= 1} onClick={() => zoomBy(-0.5)} aria-label="Diminuir zoom"><ZoomOut /></button>
              <button type="button" className="vcr-scale" onClick={resetView} title="Restaurar zoom · Role para cima para ampliar e para baixo para reduzir">{Math.round(zoom * 100)}%</button>
              <button type="button" className="vcx-icon" disabled={zoom >= 4} onClick={() => zoomBy(0.5)} aria-label="Aumentar zoom"><ZoomIn /></button>
              <button type="button" className="vcx-icon" onClick={resetView} aria-label="Ajustar à janela"><Scan /></button>
              <button type="button" className="vcx-btn vcr-full" onClick={enterImmersive}><Maximize2 /> Tela cheia</button>
              {card.back && <button type="button" className="vcx-btn" onClick={() => setFlipped(!flipped)}><RotateCw /> {flipped ? "Frente" : "Verso"}</button>}
            </>}
          </div>
          {card.body && <MaterialAudio title={card.title} text={visualPieceText(card)} resetKey={card.id}
            extra={<MaterialPrintButton title={card.title} kicker={[a?.label, card.topic ? TOPIC_TITLE[card.topic] : undefined, KIND_SINGULAR[card.kind]].filter(Boolean).join(" · ")} targetRef={textStageRef} />}
          />}
          <span className="vcr-scope">{inPack ? "Pacote do assunto" : "Acervo"}{card.topic && TOPIC_TITLE[card.topic] ? " · " + TOPIC_TITLE[card.topic] : ""}</span>
        </div>
        {fullscreenNotice && <div className="vcr-error" role="status">Tela cheia indisponível neste navegador. Modo foco ativo. <button type="button" onClick={() => setFullscreenNotice(false)}>Dispensar</button></div>}
        {downloadError && <div className="vcr-error" role="status">Não foi possível baixar; tente novamente.</div>}
        {card.body && immersive && <button ref={exitImmersiveRef} type="button" className="vcr-float vcr-float--bar" aria-label="Mostrar a barra" onClick={exitImmersive}><ChevronDown /></button>}
        {card.body ? (
          <div ref={textStageRef} className="vcx-stage vcx-stage--text vc9-stage vcr-document" data-kind={card.kind} tabIndex={0} onScroll={handleReadingScroll}>
            <div className="vcr-doctitle no-print" aria-hidden="true"><span><Icon /> {KIND_SINGULAR[card.kind]} · {a?.label}</span><strong>{card.title}</strong></div>
            <TextPiece key={card.id} card={card} />
            {showCaption && <p className="vcr-caption">{card.caption}</p>}
            <div className="vcr-signature"><MaterialSignature claude={card.generatedWith === "claude"} gpt={card.generatedWith === "gpt"} /></div>
          </div>
        ) : (
          <div className="vcr-imagewrap">
            <div ref={imageStageRef} className={"vcx-stage vcr-image" + (zoom > 1 ? " is-zoomed" : "")}
              onPointerDown={(e) => {
                if (e.button !== 0) return;
                if (pointers.current.size === 0) moved.current = false;
                if (e.pointerType === "mouse") {
                  if (zoom === 1) return;
                  e.currentTarget.setPointerCapture(e.pointerId);
                }
                if (pointers.current.size < 2) pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
              }}
              onPointerMove={movePointer} onPointerUp={releasePointer} onPointerCancel={releasePointer} onLostPointerCapture={releasePointer}>
              <div className="vcx-stage__pan" style={{ transform: "translate(" + pan.x + "px, " + pan.y + "px) scale(" + zoom + ")" }}>
                <button type="button" className="vcx-stage__card" onClick={() => { if (!moved.current && zoom === 1 && card.back) setFlipped(!flipped); }}
                  onDoubleClick={() => { if (!card.back) { if (zoom > 1) resetView(); else setImageView({ zoom: 2, pan: { x: 0, y: 0 } }); } }}
                  aria-label={card.back ? (flipped ? "Ver frente" : "Ver verso") : card.alt}>
                  {currentImage && <img className="vcx-face" src={currentImage} alt={flipped ? "Verso: " + card.alt : card.alt} draggable={false} />}
                </button>
              </div>
            </div>
            {immersive && <>
              <button ref={exitImmersiveRef} type="button" className="vcr-float vcr-float--exit" aria-label="Sair da tela cheia" onClick={exitImmersive}><X /></button>
              {zoom === 1 && total > 1 && <div className="vcr-float vcr-float--nav">
                <button type="button" disabled={position === 0} onClick={() => go(-1)} aria-label="Imagem anterior"><ChevronLeft /></button>
                <span>{position + 1} / {total}</span>
                <button type="button" disabled={position + 1 === total} onClick={() => go(1)} aria-label="Próxima imagem"><ChevronRight /></button>
              </div>}
            </>}
            {(showCaption || !signed) && <div className="vcr-imagecaption">
              {showCaption && <p className="vcr-caption">{card.caption}</p>}
              {!signed && <MaterialSignature claude={card.generatedWith === "claude"} gpt={card.generatedWith === "gpt"} />}
            </div>}
          </div>
        )}
      </div>
    </dialog>
  );
}

/* ------------------------------------------------------------------ */
/* v9: leitor desenhado por tipo de peça. Todos os campos do bloco     */
/* (h, p, items, alert, steps, qa, table, check) continuam sendo      */
/* renderizados; o tipo só muda o desenho, nunca esconde conteúdo.    */
/* ------------------------------------------------------------------ */

const ALERT_LABEL: Partial<Record<VisualKind, string>> = {
  postit: "Guarde isto",
  interativo: "Pegadinha",
  comparativo: "Veredito",
  dica: "Dica de prova",
  mnemonico: "Não confunda",
  esquema: "Não confunda",
  fluxograma: "Atenção ao caminho",
  exemplo: "Onde a banca pega",
  lei: "Comentário",
  checklist: "Antes de fechar",
  ficha: "Revisão rápida",
};

function Vc9Alert({ kind, text }: { kind: VisualKind; text: string }) {
  const Icon = kind === "comparativo" ? Scale : Lightbulb;
  const clean = text.replace(/^(pegadinha|atenção|veredito|não confunda|guarde isto|dica de prova)\s*:\s*/i, "");
  return (
    <p className="vcx-text__alert vc9-alert" data-kind={kind}>
      <Icon aria-hidden="true" />
      <span>
        <strong>{ALERT_LABEL[kind] ?? "Atenção"}: </strong>
        {clean}
      </span>
    </p>
  );
}

/** Mnemônico: "E — Estado de necessidade" vira bloco com a letra grande. */
function Vc9MnemonicItems({ items }: { items: string[] }) {
  return (
    <ul className="vc9-mnemo">
      {items.map((it) => {
        const m = it.match(/^([A-Za-zÀ-ÿ0-9]{1,4})\s+—\s+(.+)$/);
        return m ? (
          <li key={it} className="vc9-mnemo__tile">
            <b aria-hidden="true">{m[1]}</b>
            <span>{m[2]}</span>
          </li>
        ) : (
          <li key={it} className="vc9-mnemo__plain">
            <span>{it}</span>
          </li>
        );
      })}
    </ul>
  );
}

function Vc9Items({ kind, items }: { kind: VisualKind; items: string[] }) {
  if (kind === "mnemonico") return <Vc9MnemonicItems items={items} />;
  if (kind === "linha") return <Vc9Timeline entries={items} />;
  return (
    <ul className={`vc9-items vc9-items--${kind}`}>
      {items.map((it) => (
        <li key={it}>{it}</li>
      ))}
    </ul>
  );
}

/** Linha do tempo horizontal desenhada, com rolagem no celular. */
function Vc9Timeline({ entries }: { entries: string[] }) {
  return (
    <div className="vc9-timelinewrap">
      <ol className="vc9-timeline">
        {entries.map((st, j) => {
          const m = st.match(/^([^:—]{1,22})[:—]\s+(.+)$/);
          return (
            <li key={st} className="vc9-timeline__stop">
              <span className="vc9-timeline__dot" aria-hidden="true">
                {j + 1}
              </span>
              {m ? (
                <>
                  <strong>{m[1]}</strong>
                  <span>{m[2]}</span>
                </>
              ) : (
                <span>{st}</span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Passos desenhados: fluxograma (caixas + setas), exemplo e interativo
    (numerados com fio), linha do tempo (horizontal). */
function Vc9Steps({ kind, steps }: { kind: VisualKind; steps: string[] }) {
  if (kind === "linha") return <Vc9Timeline entries={steps} />;
  if (kind === "fluxograma") {
    return (
      <ol className="vcx-flow vc9-flow">
        {steps.map((st, j) => (
          <li key={st} className={st.includes("?") ? "vc9-flow__ask" : undefined}>
            <b>{j + 1}</b>
            <span>{st.replace(/^\d+[.)]\s+/, "")}</span>
            {st.includes("?") && (
              <em className="vc9-flow__badge" aria-hidden="true">
                decisão
              </em>
            )}
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ol className={`vc9-steps vc9-steps--${kind}`}>
      {steps.map((st, j) => (
        <li key={st}>
          <b aria-hidden="true">{j + 1}</b>
          <span>{st.replace(/^\d+[.)]\s+/, "")}</span>
        </li>
      ))}
    </ol>
  );
}

function Vc9Table({ table }: { table: NonNullable<VisualBlock["table"]> }) {
  return (
    <div className="vcx-tablewrap vc9-tablewrap">
      <table className="vcx-table vc9-table">
        <thead>
          <tr>
            {table.head.map((h, j) => (
              <th key={`${j}-${h}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.join("|")}>
              {row.map((cell, j) =>
                j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j}>{cell}</td>,
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Comparativo lado a lado: duas colunas frente a frente, linha a linha. */
function Vc9Versus({ table }: { table: NonNullable<VisualBlock["table"]> }) {
  const [, left, right] = table.head;
  return (
    <div className="vc9-versus">
      <div className="vc9-versus__heads" aria-hidden="true">
        <span className="vc9-versus__side vc9-versus__side--a">{left}</span>
        <span className="vc9-versus__x">×</span>
        <span className="vc9-versus__side vc9-versus__side--b">{right}</span>
      </div>
      {table.rows.map((row) => (
        <div key={row.join("|")} className="vc9-versus__row">
          <strong className="vc9-versus__label">{row[0]}</strong>
          <p className="vc9-versus__cell vc9-versus__cell--a">
            <small>{left}</small>
            {row[1]}
          </p>
          <p className="vc9-versus__cell vc9-versus__cell--b">
            <small>{right}</small>
            {row[2]}
          </p>
        </div>
      ))}
    </div>
  );
}

/** Diagrama sequencial de vínculos, com fonte identificada em cada relação. */
function VisualNetwork({ network }: { network: NonNullable<VisualBlock["network"]> }) {
  const nodeIcon = (type: string) => type === "Pessoa" ? UserRound : type === "Objeto" ? CarFront : type === "Lugar" ? MapPin : Layers;
  if (network.nodes.length < 2 || network.links.length !== network.nodes.length - 1) return null;
  return (
    <figure className="vc9-network" aria-label="Diagrama de vínculos: exemplo fictício">
      <ol className="vc9-network__path" aria-label="Entidades e relações na ordem do caminho">
        {network.nodes.map((node, index) => {
          const Icon = nodeIcon(node.type);
          return <React.Fragment key={node.name}>
            <li className="vc9-network__node">
              <Icon aria-hidden="true" />
              <small>{node.type}</small>
              <strong>{node.name}</strong>
            </li>
            {network.links[index] && (
              <li className="vc9-network__link">
                <strong>{network.links[index]!.relation}</strong>
                <small>{network.links[index]!.source}</small>
              </li>
            )}
          </React.Fragment>;
        })}
      </ol>
      <figcaption className="vc9-network__note">{network.note}</figcaption>
    </figure>
  );
}

function TextPiece({ card }: { card: VisualCard }) {
  const [openQa, setOpenQa] = React.useState<Set<string>>(() => new Set());
  const [checked, setChecked] = React.useState<Set<string>>(() => new Set());
  React.useEffect(() => {
    setOpenQa(new Set());
    setChecked(readSet(`norte:visual-check:${card.id}`));
  }, [card.id]);
  const toggleCheck = (item: string) =>
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(item)) next.delete(item);
      else next.add(item);
      try {
        localStorage.setItem(`norte:visual-check:${card.id}`, JSON.stringify([...next]));
      } catch {
        /* sem armazenamento */
      }
      return next;
    });
  const blocks = card.body ?? [];
  const totalCheck = blocks.reduce((n, b) => n + (b.check?.length ?? 0), 0);
  const doneCheck = Math.min(checked.size, totalCheck);
  const kind = card.kind;
  // Esquema/mapa: o primeiro bloco com items vira centro + ramos.
  const mapIdx = kind === "esquema" ? blocks.findIndex((b) => b.items?.length) : -1;
  let qaCount = 0;
  const qaId = React.useId();

  const renderQa = (b: VisualBlock, i: number) =>
    b.qa?.length ? <div className="vcr-questions">{b.qa.map((qa) => {
      qaCount += 1;
      const n = qaCount;
      const key = `${i}:${qa.q}`;
      const open = openQa.has(key);
      return (
        <div key={key} className={`vcx-qa vc9-qa${open ? " is-open" : ""}`}>
          <p className="vcr-question">
            <strong className="vc9-qa__n">Pergunta {n}</strong>
            <span>{qa.q}</span>
          </p>
          <p id={`${qaId}-${n}`} className="vcx-qa__a vc9-qa__a" hidden={!open}>
            {open && <><strong>Resposta:</strong> {qa.a}</>}
          </p>
          <button
            type="button"
            className="vcx-btn vc9-qa__btn"
            aria-expanded={open}
            aria-controls={`${qaId}-${n}`}
            onClick={() => setOpenQa((prev) => {
              const next = new Set(prev);
              if (next.has(key)) next.delete(key);
              else next.add(key);
              return next;
            })}
          >
            {open ? "Ocultar resposta" : "Mostrar resposta"}
          </button>
        </div>
      );
    })}</div> : null;

  const renderCheck = (b: VisualBlock) =>
    b.check && (
      <ul className="vcx-check vc9-check">
        {b.check.map((item) => (
          <li key={item}>
            <label>
              <input type="checkbox" checked={checked.has(item)} onChange={() => toggleCheck(item)} />
              <span>{item}</span>
            </label>
          </li>
        ))}
      </ul>
    );

  /** Campos "de apoio" de um bloco, sempre renderizados (nada se perde). */
  const renderRest = (b: VisualBlock, i: number, skip: (keyof VisualBlock)[] = []) => (
    <>
      {!skip.includes("network") && b.network && <VisualNetwork network={b.network} />}
      {!skip.includes("items") && b.items && <Vc9Items kind={kind} items={b.items} />}
      {!skip.includes("steps") && b.steps && <Vc9Steps kind={kind} steps={b.steps} />}
      {!skip.includes("table") &&
        b.table &&
        (kind === "comparativo" && b.table.head.length === 3 ? (
          <Vc9Versus table={b.table} />
        ) : (
          <Vc9Table table={b.table} />
        ))}
      {!skip.includes("qa") && renderQa(b, i)}
      {!skip.includes("check") && renderCheck(b)}
      {!skip.includes("alert") && b.alert && <Vc9Alert kind={kind} text={b.alert} />}
    </>
  );

  const renderHead = (b: VisualBlock, i: number) => {
    if (!b.h) return null;
    // Bloco só com alerta: o próprio alerta já exibe um rótulo (ex. "Pegadinha"),
    // então um título igual acima dele duplicaria a mesma palavra.
    const alertOnly = b.alert && !b.p && !b.items?.length && !b.steps?.length && !b.qa?.length && !b.check?.length && !b.table && !b.network;
    if (alertOnly) return null;
    if (kind === "mnemonico") {
      const m = b.h.match(/^([A-ZÀ-Þ]{2,8})\b[—\-:]?\s*(.*)$/);
      if (m) {
        return (
          <h3 className="vc9-mnemo__head">
            <span className="vc9-mnemo__letters" aria-hidden="true">
              {[...m[1]!].map((ch, j) => (
                <b key={j}>{ch}</b>
              ))}
            </span>
            <span>
              {m[1]}
              {m[2] ? ` — ${m[2]}` : ""}
            </span>
          </h3>
        );
      }
    }
    if (kind === "interativo" && i === 0) return null; // vira a cena em destaque
    return (
      <h3 className="vc9-block__h">
        {(kind === "resumo" || kind === "caderno") && blocks.length > 1 && (
          <b aria-hidden="true">{i + 1}</b>
        )}
        <span>{b.h}</span>
      </h3>
    );
  };

  return (
    <article
      className={`vcx-text vc9-piece vc9-piece--${kind}`}
      data-kind={kind}
      data-block={blockOf(card.area)}
      aria-label={card.alt}
    >
      {kind === "postit" && <span className="vc9-tape" aria-hidden="true" />}
      {kind === "ficha" && <span className="vc9-ficha__holes" aria-hidden="true" />}
      {totalCheck > 0 && (
        <div className="vc9-progress" role="status">
          <div className="vc9-progress__row">
            <strong>
              {doneCheck} de {totalCheck} itens revisados
            </strong>
            <span>{totalCheck ? Math.round((doneCheck / totalCheck) * 100) : 0}%</span>
          </div>
          <span className="vc9-progress__track" aria-hidden="true">
            <i style={{ width: `${totalCheck ? (doneCheck / totalCheck) * 100 : 0}%` }} />
          </span>
          {doneCheck === totalCheck && <p className="vc9-progress__done">Checklist fechado. Agora treine as questões do assunto.</p>}
        </div>
      )}
      {blocks.map((b, i) => {
        // Cena do resumo interativo: leitura, etapas e perguntas em faixas que se adaptam à largura.
        if (kind === "interativo" && i === 0 && (b.h || b.p)) {
          return (
            <section key={i} className="vcx-text__block vc9-block vc9-scene" data-support={Boolean(b.network || b.items?.length || b.steps?.length || b.qa?.length || b.check?.length || b.alert || b.table)}>
              <div className="vc9-scene__text">
                {b.h && <h3>{b.h}</h3>}
                {b.p && <p>{b.p}</p>}
              </div>
              <div className="vcr-scene-details">{renderRest(b, i)}</div>
            </section>
          );
        }
        // Mapa mental: centro (h/p do primeiro bloco) + ramos (items).
        if (i === mapIdx) {
          return (
            <section key={i} className="vcx-text__block vc9-block vc9-map">
              <div className="vc9-map__center">
                <strong>{b.h ?? card.title}</strong>
                {b.p && <span>{b.p}</span>}
              </div>
              <ul className="vc9-map__branches">
                {b.items!.map((it) => {
                  const m = it.match(/^([^:—]{1,34})[:—]\s+(.+)$/);
                  return (
                    <li key={it} className="vc9-map__branch">
                      {m ? (
                        <>
                          <strong>{m[1]}</strong>
                          <span>{m[2]}</span>
                        </>
                      ) : (
                        <span>{it}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
              {renderRest(b, i, ["items"])}
            </section>
          );
        }
        // Lei comentada: artigo em destaque + comentário.
        if (kind === "lei") {
          const m = b.p?.match(/^“([^”]+)”\s*(.*)$/s);
          return (
            <section key={i} className="vcx-text__block vc9-block vc9-law">
              {b.h && (
                <h3 className="vc9-law__head">
                  <Scale aria-hidden="true" />
                  <span>{b.h}</span>
                </h3>
              )}
              {m ? (
                <>
                  <blockquote className="vc9-law__quote">“{m[1]}”</blockquote>
                  {m[2] && (
                    <p className="vc9-law__comment">
                      <strong>Comentário: </strong>
                      {m[2]}
                    </p>
                  )}
                </>
              ) : (
                b.p && <p>{b.p}</p>
              )}
              {renderRest(b, i)}
            </section>
          );
        }
        return (
          <section key={i} className={`vcx-text__block vc9-block vc9-block--${kind}`}>
            {renderHead(b, i)}
            {b.p && <p className={kind === "dica" ? "vc9-dica__lead" : undefined}>{b.p}</p>}
            {renderRest(b, i)}
          </section>
        );
      })}
      {kind === "comparativo" && card.caption && !blocks.some((b) => b.alert) && (
        <Vc9Alert kind={kind} text={card.caption} />
      )}
      {kind === "interativo" && card.caption && (
        <p className="vc9-closing">
          <strong>Para fechar: </strong>
          {card.caption}
        </p>
      )}
    </article>
  );
}
