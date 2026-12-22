import { MaterialSignature } from "@/components/brand/MaterialSignature";
import { MaterialAudio } from "@/components/study/MaterialAudio";
import { MaterialPrintButton } from "@/components/study/MaterialPrint";
import * as React from "react";
import { Link } from "@tanstack/react-router";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  BookOpen,
  Brain,
  ChevronLeft,
  ChevronRight,
  FileText,
  Columns2,
  Check,
  SlidersHorizontal,
  History,
  Info,
  LayoutGrid,
  Grid3x3,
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
  X,
  MoreHorizontal,
  Maximize2,
  Minimize2,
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
  VISUAL_KINDS,
  type VisualBlock,
  type VisualCard,
  type VisualKind,
} from "@/data/visualCards";
import { PACKAGE_CARDS } from "@/data/visualPackages";
import { OwnerRemoveDialog } from "@/components/flashcards/OwnerRemoveDialog";
import { useRemovedVisualPieces } from "@/lib/visualRemovals";
import { downloadSignedVisual, isSignedInFile } from "@/lib/visualDownload";
import "@/styles/visual-cards.css";
import "@/styles/visual-library-retract.css";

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
/** Acesso rápido organizado pela jornada de estudo, não por lista plana de formatos. */
const QUICK_GROUPS: Array<{ id: string; label: string; hint: string; kinds: VisualKind[] }> = [
  { id: "start", label: "1 · Entenda o assunto", hint: "Comece pela visão geral e pelo mapa do conteúdo.", kinds: ["resumo", "interativo", "historia", "esquema"] },
  { id: "fix", label: "2 · Fixe o que aprendeu", hint: "Repita regras e listas em formatos curtos.", kinds: ["caderno", "ficha", "flashcard", "mnemonico", "postit"] },
  { id: "review", label: "3 · Revise diferenças e prazos", hint: "Compare institutos e veja a sequência das regras.", kinds: ["comparativo", "tabela", "fluxograma", "linha", "lei"] },
  { id: "practice", label: "4 · Confira na prova", hint: "Veja exemplos, dicas de banca e lista de verificação.", kinds: ["exemplo", "dica", "checklist"] },
];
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
/** Convenção de capas por disciplina (arquivos gerados em outra frente). */
const coverSrc = (area: string) => `/media/visuais/capas/${area}.svg`;
/** Capa da disciplina; se o arquivo ainda não existir, some e fica o
    gradiente da cor do bloco que está atrás (fallback em CSS). */
function CoverImg({ area, className }: { area: string; className: string }) {
  const [ok, setOk] = React.useState(true);
  React.useEffect(() => setOk(true), [area]);
  if (!ok) return null;
  return (
    <img
      className={className}
      src={coverSrc(area)}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      onError={() => setOk(false)}
    />
  );
}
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
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function VisualCardsHub({ modeSwitch }: { modeSwitch: React.ReactNode }) {
  const [area, setArea] = React.useState("all");
  const [kind, setKind] = React.useState<VisualKind | "all" | "fav">("all");
  const [query, setQuery] = React.useState("");
  const [quickOpen, setQuickOpen] = React.useState(false);
  const [quickQuery, setQuickQuery] = React.useState("");
  const [topic, setTopic] = React.useState("all");
  const [fav, setFav] = React.useState<Set<string>>(() => new Set());
  const [navOpen, setNavOpen] = React.useState(false);
  const [dense, setDense] = React.useState(true);
  const [viewerId, setViewerId] = React.useState<string | null>(null);
  const [page, setPage] = React.useState(0);
  const [layout, setLayout] = React.useState({ columns: 4, rows: 2, fitted: false });
  const rootRef = React.useRef<HTMLElement>(null);
  const navToggleRef = React.useRef<HTMLButtonElement>(null);
  const gridRef = React.useRef<HTMLDivElement>(null);
  const removedIds = useRemovedVisualPieces();
  const [toRemove, setToRemove] = React.useState<VisualCard | null>(null);
  const cards = React.useMemo(
    () => [...VISUAL_CARDS, ...PACKAGE_CARDS].filter((c) => !removedIds.has(c.id)),
    [removedIds],
  );
  React.useEffect(() => {
    setFav(readSet(FAV_KEY));
    try {
      setDense(localStorage.getItem("norte:vcx-dense") !== "0");
      const stored = localStorage.getItem(NAV_KEY);
      setNavOpen(window.innerWidth >= 900 && stored !== "0");
    } catch { /* preferências locais opcionais */ }
  }, []);
  const toggleNav = () => setNavOpen((open) => {
    try { localStorage.setItem(NAV_KEY, open ? "0" : "1"); } catch { /* opcional */ }
    return !open;
  });
  const toggleDense = () => setDense((value) => {
    try { localStorage.setItem("norte:vcx-dense", value ? "0" : "1"); } catch { /* opcional */ }
    return !value;
  });
  const toggleFav = (id: string) => setFav((prev) => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    try { localStorage.setItem(FAV_KEY, JSON.stringify([...next])); } catch { /* opcional */ }
    return next;
  });
  // A área usa o espaço real disponível abaixo da navegação global. A grade
  // muda o número de peças por página, em vez de alongar a janela no desktop.
  React.useLayoutEffect(() => {
    const root = rootRef.current;
    const grid = gridRef.current;
    if (!root || !grid) return;
    let frame = 0;
    const fit = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const viewport = window.visualViewport?.height ?? window.innerHeight;
        const signature = document.querySelector(".app-signature");
        const reserve = Math.max(16, (signature?.getBoundingClientRect().height ?? 0) + 12);
        const available = Math.floor(viewport - Math.max(0, root.getBoundingClientRect().top) - reserve);
        const fitted = window.innerWidth >= 900 && available >= 430;
        root.style.height = fitted ? `${available}px` : "";
        const width = grid.clientWidth;
        const columns = Math.max(1, Math.min(dense ? (navOpen ? 5 : 7) : (navOpen ? 4 : 6), Math.floor((width + 12) / (dense ? (window.innerWidth < 600 ? 140 : 170) : 235))));
        const rows = fitted ? Math.max(1, Math.min(3, Math.floor((grid.clientHeight + 12) / (dense ? 185 : 250)))) : 2;
        setLayout((prev) => prev.columns === columns && prev.rows === rows && prev.fitted === fitted ? prev : { columns, rows, fitted });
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
  }, [dense, navOpen]);
  const counts = React.useMemo(() => {
    const map = new Map<string, number>();
    for (const c of cards) map.set(c.area, (map.get(c.area) ?? 0) + 1);
    return map;
  }, [cards]);
  const scope = React.useMemo(() => cards.filter((c) => area === "all" || c.area === area), [cards, area]);
  const topics = area === "all" ? [] : ESTUDO_PCAC_INDEX[area] ?? [];
  const knownTopics = new Set(topics.map((t) => t.id));
  const topicScope = scope.filter((c) => topic === "all" || (topic === "__geral" ? !c.topic || !knownTopics.has(c.topic) : c.topic === topic));
  const q = norm(query.trim());
  const shown = React.useMemo(() => scope
    .filter((c) =>
      (kind === "all" || (kind === "fav" ? fav.has(c.id) : c.kind === kind)) &&
      (topic === "all" || (topic === "__geral" ? !c.topic || !knownTopics.has(c.topic) : c.topic === topic)) &&
      (!q || norm(`${c.title} ${AREA[c.area]?.label ?? ""} ${c.sub ?? ""} ${KIND_SINGULAR[c.kind]} ${c.caption ?? ""} ${c.topic ? TOPIC_TITLE[c.topic] ?? "" : ""} ${c.body ? JSON.stringify(c.body) : ""}`).includes(q))
    )
    .sort((a, b) => studyOrder(a) - studyOrder(b) || a.title.localeCompare(b.title, "pt-BR")),
    // knownTopics deriva unicamente da disciplina selecionada.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [scope, kind, topic, fav, q, area],
  );
  const perPage = layout.columns * layout.rows;
  const lastPage = Math.max(0, Math.ceil(shown.length / perPage) - 1);
  const currentPage = Math.min(page, lastPage);
  const start = currentPage * perPage;
  const visible = shown.slice(start, start + perPage);
  const current = area === "all" ? null : AREA[area];
  const viewerIndex = viewerId ? shown.findIndex((c) => c.id === viewerId) : -1;
  React.useEffect(() => { setPage(0); }, [area, kind, topic, q, perPage]);
  const pickArea = (id: string) => {
    setArea(id);
    setTopic("all");
    setPage(0);
    if (window.innerWidth < 900) { setNavOpen(false); navToggleRef.current?.focus(); }
  };
  const clearFilters = () => { setArea("all"); setTopic("all"); setKind("all"); setQuery(""); setPage(0); };
  const jumpToCard = (card: VisualCard) => {
    const index = shown.findIndex((c) => c.id === card.id);
    if (index < 0) { setArea(card.area); setTopic("all"); setKind("all"); setQuery(""); }
    setViewerId(card.id);
  };
  const packInfo = (c: VisualCard) => {
    const pack = packageOf(cards, c);
    return { pos: pack.findIndex((x) => x.id === c.id) + 1, total: pack.length };
  };
  const groups = [
    { id: "basicos", label: "Conhecimentos básicos" },
    { id: "juridicos", label: "Conhecimentos jurídicos" },
    { id: "especificos", label: "Conhecimentos específicos" },
    { id: "demais", label: "Outras disciplinas" },
  ];
  const filtered = area !== "all" || kind !== "all" || topic !== "all" || !!q;
  return (
    <section ref={rootRef} className={`vcx vcx-library${navOpen ? "" : " vcx--closed"}${dense ? " vcx--dense" : ""}${layout.fitted ? " vcx-library--fit" : ""}`} aria-label="Acervo visual">
      <header className="vcx-bar">
        <button ref={navToggleRef} type="button" className="vcx-icon vcl-navtoggle" onClick={toggleNav} aria-expanded={navOpen} aria-controls={navOpen ? "vcl-subject-panel" : undefined} aria-label={navOpen ? "Recolher disciplinas" : "Mostrar disciplinas"} title={navOpen ? "Recolher disciplinas" : "Mostrar disciplinas"}>
          {navOpen ? <PanelLeftClose aria-hidden="true" /> : <PanelLeftOpen aria-hidden="true" />}<span>Disciplinas</span>
        </button>
        <div className="vcx-title"><h1>Estudo visual</h1><p>{cards.length} peças · {counts.size} disciplinas</p></div>
        {modeSwitch}
        <button type="button" className="vcx-icon vcx-density" aria-pressed={!dense} aria-label={dense ? "Mostrar peças grandes" : "Mostrar miniaturas"} title={dense ? "Peças grandes" : "Miniaturas"} onClick={toggleDense}>
          {dense ? <LayoutGrid aria-hidden="true" /> : <Grid3x3 aria-hidden="true" />}
        </button>
        <label className="vcx-search"><Search aria-hidden="true" /><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar assunto ou peça" aria-label="Buscar no acervo visual" /></label>
      </header>
      <div className="vcx-body">
        {navOpen && <aside id="vcl-subject-panel" className="vcx-nav" aria-label="Disciplinas" onKeyDown={(event) => { if (event.key === "Escape") { toggleNav(); navToggleRef.current?.focus(); } }}>
          <div className="vcl-navhead"><strong>Disciplinas</strong></div>
          <div className="vcx-navlist">
            <button type="button" className="vcx-area" aria-current={area === "all" || undefined} onClick={() => pickArea("all")}><Layers aria-hidden="true" /><span>Todas as disciplinas</span><small>{cards.length}</small></button>
            {groups.map((group) => {
              const subjects = VISUAL_AREAS.filter((a) => blockOf(a.id) === group.id);
              if (!subjects.length) return null;
              return <div key={group.id} className="vcl-navgroup"><h2>{group.label}</h2>{subjects.map((a) => <button key={a.id} type="button" className="vcx-area" aria-current={area === a.id || undefined} onClick={() => pickArea(a.id)} title={a.label}><i style={{ background: a.color }} /><span>{a.label}</span><small>{counts.get(a.id) ?? 0}</small></button>)}</div>;
            })}
          </div>
          <details className="vcx-about"><summary><Info aria-hidden="true" /> Como estudar</summary><p>Comece pelos resumos, fixe com mapas e mnemônicos, revise com fichas e flashcards e conclua com checklists e questões. Abra qualquer peça para ler, ouvir, imprimir ou revisar.</p></details>
        </aside>}
        <section className="vcl-catalog" aria-label="Materiais do acervo">
          <div className="vcl-toolbar vcl-toolbar--quick">
            <div className="vcl-heading">
              <div className="vcl-headingtext">
                <h2>{current?.label ?? "Biblioteca visual"}</h2>
                <span role="status" aria-live="polite">
                  {shown.length} {shown.length === 1 ? "material" : "materiais"}
                  {kind !== "all" && ` · ${kind === "fav" ? "Favoritos" : KIND_SINGULAR[kind]}`}
                  {topic !== "all" && ` · ${topic === "__geral" ? "Visão geral" : TOPIC_TITLE[topic] ?? "Assunto selecionado"}`}
                </span>
              </div>
              <div className="vcl-quickactions">
                {filtered && <button type="button" className="vcx-icon" onClick={clearFilters} aria-label="Limpar filtros" title="Limpar filtros"><X aria-hidden="true" /></button>}
                <Dialog open={quickOpen} onOpenChange={setQuickOpen}>
                  <DialogTrigger asChild>
                    <button type="button" className="vcl-quicktrigger">
                      <SlidersHorizontal aria-hidden="true" /> <span>Acesso rápido</span>
                      <ChevronRight aria-hidden="true" />
                    </button>
                  </DialogTrigger>
                  <DialogContent className="vcl-quickdialog max-w-4xl gap-3 rounded-xl" motion="instant">
                    <DialogHeader className="pr-12 text-left">
                      <DialogTitle>Localizar material</DialogTitle>
                      <DialogDescription>Escolha a disciplina, o assunto e depois o formato adequado à etapa do seu estudo.</DialogDescription>
                    </DialogHeader>
                    <label className="vcl-quicksearch">
                      <Search aria-hidden="true" />
                      <input type="search" value={quickQuery} onChange={(e) => setQuickQuery(e.target.value)} placeholder="Buscar formato: mapa, flashcard, dica, checklist…" aria-label="Buscar formato de material" />
                    </label>
                    <div className="vcl-quickscope">
                      <label>
                        <span>Disciplina</span>
                        <select aria-label="Filtrar disciplina" value={area} onChange={(e) => pickArea(e.target.value)}>
                          <option value="all">Todas as disciplinas ({cards.length})</option>
                          {VISUAL_AREAS.map((a) => <option key={a.id} value={a.id}>{a.label} ({counts.get(a.id) ?? 0})</option>)}
                        </select>
                      </label>
                      {current && <label>
                        <span>Assunto do edital</span>
                        <select aria-label="Filtrar assunto" value={topic} onChange={(e) => setTopic(e.target.value)}>
                          <option value="all">Todos os assuntos</option>
                          {topics.map((t) => <option key={t.id} value={t.id}>{t.title} ({scope.filter((c) => c.topic === t.id).length})</option>)}
                          {scope.some((c) => !c.topic || !knownTopics.has(c.topic)) && <option value="__geral">Visão geral da disciplina</option>}
                        </select>
                      </label>}
                    </div>
                    <div className="vcl-quicklist" aria-label="Categorias de materiais">
                      {(() => {
                        const term = norm(quickQuery.trim());
                        const shortcuts: Array<{ id: VisualKind | "all" | "fav"; label: string; hint: string; icon: LucideIcon; count: number }> = [
                          { id: "all", label: "Todo o acervo", hint: "Ver todas as peças da seleção atual.", icon: Layers, count: topicScope.length },
                          { id: "fav", label: "Favoritos", hint: "Só as peças que você guardou para revisar.", icon: Star, count: topicScope.filter((c) => fav.has(c.id)).length },
                        ];
                        const matches = (x: { label: string; hint: string }) => !term || norm(`${x.label} ${x.hint}`).includes(term);
                        const visibleShortcuts = shortcuts.filter(matches);
                        const sections = QUICK_GROUPS.map((group) => ({
                          ...group,
                          items: group.kinds
                            .map((id) => {
                              const meta = VISUAL_KINDS.find((k) => k.id === id);
                              return { id, label: meta?.label ?? KIND_SINGULAR[id], hint: meta?.hint ?? "", icon: KIND_ICON[id], count: topicScope.filter((c) => c.kind === id).length };
                            })
                            .filter(matches),
                        })).filter((group) => group.items.length);
                        if (!visibleShortcuts.length && !sections.length) {
                          return <p className="vcl-quicknone">Nenhum formato encontrado. Busque por outro termo ou limpe a seleção.</p>;
                        }
                        return (
                          <>
                            {visibleShortcuts.length > 0 && (
                              <section className="vcl-quicksec">
                                <div className="vcl-quicksec__head"><strong>Atalhos</strong><span>Acesso direto à seleção atual</span></div>
                                <div className="vcl-quickgrid">
                                  {visibleShortcuts.map(({ id, label, hint, icon: Icon, count }) => (
                                    <button key={id} type="button" className="vcl-quickitem" aria-pressed={kind === id} onClick={() => { setKind(id); setQuickOpen(false); }}>
                                      <Icon aria-hidden="true" />
                                      <span className="vcl-quickitem__txt"><b>{label}</b><small>{hint}</small></span>
                                      <span className="vcl-quickitem__count">{count}</span>
                                      {kind === id ? <Check className="vcl-tick" aria-hidden="true" /> : <ChevronRight className="vcl-arrow" aria-hidden="true" />}
                                    </button>
                                  ))}
                                </div>
                              </section>
                            )}
                            {sections.map((group) => (
                              <section className="vcl-quicksec" key={group.id}>
                                <div className="vcl-quicksec__head"><strong>{group.label}</strong><span>{group.hint}</span></div>
                                <div className="vcl-quickgrid">
                                  {group.items.map(({ id, label, hint, icon: Icon, count }) => (
                                    <button key={id} type="button" className="vcl-quickitem" aria-pressed={kind === id} onClick={() => { setKind(id); setQuickOpen(false); }}>
                                      <Icon aria-hidden="true" />
                                      <span className="vcl-quickitem__txt"><b>{label}</b><small>{hint}</small></span>
                                      <span className="vcl-quickitem__count">{count}</span>
                                      {kind === id ? <Check className="vcl-tick" aria-hidden="true" /> : <ChevronRight className="vcl-arrow" aria-hidden="true" />}
                                    </button>
                                  ))}
                                </div>
                              </section>
                            ))}
                          </>
                        );
                      })()}
                    </div>
                    <div className="vcl-quickfooter">
                      <button type="button" className="vcl-reset" onClick={() => { clearFilters(); setQuickOpen(false); }}>Limpar seleção</button>
                      <button type="button" className="vcl-apply" onClick={() => setQuickOpen(false)}>Ver materiais</button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>
          <div ref={gridRef} className="vcl-gridspace">
            {shown.length ? <div className="vcl-grid" style={{ "--vcl-cols": layout.columns, "--vcl-rows": layout.rows } as React.CSSProperties}>{visible.map((c) => <CardThumb key={c.id} card={c} pack={packInfo(c)} fav={fav.has(c.id)} onFav={() => toggleFav(c.id)} onOpen={() => setViewerId(c.id)} onRemove={() => setToRemove(c)} showArea={area === "all"} />)}</div> : <div className="vcx-empty">{kind === "fav" ? <Star aria-hidden="true" /> : <Search aria-hidden="true" />}<strong>{kind === "fav" ? "Nenhum favorito encontrado" : "Nenhum material encontrado"}</strong><span>{kind === "fav" ? "Use a estrela de uma peça para guardar sua revisão." : "Altere os filtros ou busque outro assunto."}</span>{filtered && <button type="button" className="vcx-btn" onClick={clearFilters}>Ver todos os materiais</button>}{current && <Link to="/dashboard/estudo-pc-acre" search={{ area, topic: topic === "all" || topic === "__geral" ? undefined : topic } as never} className="vcx-btn">Estudar conteúdo do edital</Link>}</div>}
          </div>
          <footer className="vcl-pager">
            <span>{shown.length ? `${start + 1}–${Math.min(start + perPage, shown.length)} de ${shown.length}` : "0 materiais"}</span>
            <div role="group" aria-label="Paginação do acervo"><button type="button" className="vcx-icon" disabled={currentPage === 0} onClick={() => setPage(currentPage - 1)} aria-label="Página anterior"><ChevronLeft /></button><span>Página {currentPage + 1} de {lastPage + 1}</span><button type="button" className="vcx-icon" disabled={currentPage >= lastPage} onClick={() => setPage(currentPage + 1)} aria-label="Próxima página"><ChevronRight /></button></div>
          </footer>
        </section>
      </div>
      {viewerIndex >= 0 && <Viewer cards={shown} allCards={cards} onJump={jumpToCard} index={viewerIndex} onIndex={(i) => setViewerId(shown[i]?.id ?? null)} onClose={() => { setPage(Math.floor(viewerIndex / perPage)); setViewerId(null); }} fav={fav} onFav={toggleFav} onRemove={(c) => { setViewerId(null); setToRemove(c); }} />}
      <OwnerRemoveDialog card={toRemove} onClose={() => setToRemove(null)} onRemoved={() => setViewerId(null)} />
    </section>
  );
}

function CardThumb({
  card,
  pack,
  fav,
  onFav,
  onOpen,
  onRemove,
  showArea,
}: {
  card: VisualCard;
  pack?: { pos: number; total: number };
  fav: boolean;
  onFav: () => void;
  onOpen: () => void;
  onRemove?: (() => void) | undefined;
  showArea?: boolean;
}) {
  const Icon = KIND_ICON[card.kind];
  const a = AREA[card.area];
  const seal = (
    <span className="vcx-kind vc9-kind">
      <Icon aria-hidden="true" />
      {KIND_SINGULAR[card.kind]}
    </span>
  );
  const orderBadge = pack && pack.total > 1 && (
    <span className="vc9-order" title={`Peça ${pack.pos} de ${pack.total} no pacote do assunto`}>
      {pack.pos}
      <small>/{pack.total}</small>
    </span>
  );
  return (
    <article
      className="vcx-card vc9-card"
      data-block={blockOf(card.area)}
      data-kind={card.kind}
      style={{ "--c": a?.color ?? "var(--g)" } as React.CSSProperties}
    >
      <button type="button" className={`vcx-card__img${card.image ? "" : " vcx-card__img--text"}`} data-kind={card.kind} onClick={onOpen} aria-label={`Abrir ${card.title}`}>
        {card.image ? (
          <>
            <img src={card.image} alt={card.alt} loading="lazy" decoding="async" />
            {seal}
            {orderBadge}
          </>
        ) : (
          <span className="vc9-coverwrap" aria-hidden="true">
            <span className="vc9-cover">
              <CoverImg area={card.area} className="vc9-coverimg" />
              <Icon className="vc9-cover__icon" />
              <span className="vcl-cover-label">{KIND_SINGULAR[card.kind]}</span>
              {orderBadge}
            </span>
            <span className="vc9-peek">
              <span>{card.caption ?? card.alt}</span>
              <small>{card.body?.[0]?.items?.[0] ?? card.body?.[0]?.p ?? card.body?.[0]?.alert ?? ""}</small>
            </span>
          </span>
        )}
        {/* Peça SVG já traz a assinatura gravada no arquivo: sem pílula duplicada. */}
        {!isSignedInFile(card.image) && <MaterialSignature variant="overlay" claude={card.generatedWith === "claude"} gpt={card.generatedWith === "gpt"} />}
      </button>
      <div className="vcx-card__meta">
        <div className="vcx-card__text">
          <strong title={card.title}>{card.title}</strong>
          <span>{KIND_SINGULAR[card.kind]}{showArea && a?.label ? ` · ${a.label}` : card.sub ? ` · ${card.sub}` : ""}</span>
        </div>
        <button
          type="button"
          className="vcx-fav"
          aria-pressed={fav}
          aria-label={fav ? "Remover dos favoritos" : "Favoritar"}
          onClick={onFav}
        >
          <Star aria-hidden="true" />
        </button>
      </div>
      {onRemove && (
        <button type="button" className="vcx-remove" onClick={onRemove} aria-label={`Excluir definitivamente ${card.title}`} title="Excluir definitivamente">
          <Trash2 aria-hidden="true" />
        </button>
      )}
    </article>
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
      ...(b.table ? [b.table.head.join(", "), ...b.table.rows.map((row) => row.join(", "))] : []),
      ...(b.check ?? []),
    ])
    .filter(Boolean)
    .join("\n");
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
  const [flipped, setFlipped] = React.useState(false);
  const [focusMode, setFocusMode] = React.useState(false);
  const [fullscreen, setFullscreen] = React.useState(false);
  const [fullscreenNotice, setFullscreenNotice] = React.useState(false);
  const [scope, setScope] = React.useState<"pack" | "all">("pack");
  const [more, setMore] = React.useState(false);
  const [font, setFont] = React.useState(100);
  const [imageView, setImageView] = React.useState({ zoom: 1, pan: { x: 0, y: 0 } });
  const { zoom, pan } = imageView;
  const [downloading, setDownloading] = React.useState(false);
  const [downloadError, setDownloadError] = React.useState(false);
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const shellRef = React.useRef<HTMLDivElement>(null);
  const textStageRef = React.useRef<HTMLDivElement>(null);
  const imageStageRef = React.useRef<HTMLDivElement>(null);
  const drag = React.useRef<{ x: number; y: number } | null>(null);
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
    closeRef.current?.focus();
    const shell = shellRef.current;
    const syncFullscreen = () => setFullscreen(document.fullscreenElement === shell);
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
      setImageView((previous) => {
        const next = Math.min(4, Math.max(1, previous.zoom * Math.exp(-delta * 0.0025)));
        if (next === 1) return { zoom: 1, pan: { x: 0, y: 0 } };
        if (next === previous.zoom) return previous;
        const ratio = next / previous.zoom;
        const maxX = bounds.width * (next - 1) / 2;
        const maxY = bounds.height * (next - 1) / 2;
        return {
          zoom: next,
          pan: {
            x: Math.max(-maxX, Math.min(maxX, x - (x - previous.pan.x) * ratio)),
            y: Math.max(-maxY, Math.min(maxY, y - (y - previous.pan.y) * ratio)),
          },
        };
      });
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
  const zoomBy = (delta: number) => setImageView((previous) => {
    const next = Math.min(4, Math.max(1, previous.zoom + delta));
    return { zoom: next, pan: next === 1 ? { x: 0, y: 0 } : previous.pan };
  });
  const resizeText = (delta: number) => setFont((value) => Math.min(150, Math.max(85, value + delta)));
  const currentImage = flipped && card.back ? card.back : card.image;
  const download = async () => {
    if (!currentImage || downloading) return;
    setDownloading(true);
    setDownloadError(false);
    try {
      await downloadSignedVisual(currentImage, flipped && card.back ? card.id + "-verso" : card.id);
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
      onCancel={(e) => { e.preventDefault(); if (document.fullscreenElement === shellRef.current) void toggleFullscreen(); else if (more) setMore(false); else onClose(); }}
      onClick={(e) => { if (!(e.target as HTMLElement).closest(".vcr-more")) setMore(false); }}
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).closest("input,select,textarea,[contenteditable]") || e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(e.key === "ArrowRight" ? 1 : -1); }
        else if (e.key === "+" || e.key === "=") { e.preventDefault(); if (card.body) resizeText(10); else zoomBy(0.5); }
        else if (e.key === "-") { e.preventDefault(); if (card.body) resizeText(-10); else zoomBy(-0.5); }
        else if (e.key === "0") { if (card.body) setFont(100); else resetView(); }
      }}
    >
      <div ref={shellRef} className="vcx-viewer__box vc9-box vcr-shell" data-block={blockOf(card.area)} data-kind={card.kind} data-wheel-zoom={!card.body || undefined}
        style={{ "--c": a?.color ?? "var(--g)", "--vcr-font": font / 100 } as React.CSSProperties}>
        <header className="vcr-head">
          <div className="vcr-heading">
            <div className="vcr-kicker"><Icon aria-hidden="true" /> {KIND_SINGULAR[card.kind]} <span>· {a?.label}</span></div>
            <h2 id="vcr-title">{card.title}</h2>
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
            {card.topic && <Link className="vcx-icon" to="/dashboard/estudo-pc-acre" search={{ area: card.area, topic: card.topic } as never} onClick={onClose} aria-label={`Estudar o assunto: ${TOPIC_TITLE[card.topic] ?? card.topic}`} title={`Estudar o assunto: ${TOPIC_TITLE[card.topic] ?? card.topic}`}><BookOpen /></Link>}
            <button type="button" className="vcx-icon" aria-pressed={fav.has(card.id)} aria-label="Favoritar" title="Favoritar" onClick={() => onFav(card.id)}><Star /></button>
            <button type="button" className="vcx-icon" aria-pressed={fullscreen} aria-label={fullscreen ? "Sair da tela cheia" : "Tela cheia"} title={fullscreen ? "Sair da tela cheia" : "Tela cheia real"} onClick={() => void toggleFullscreen()}>{fullscreen ? <Minimize2 /> : <Maximize2 />}</button>
            <div className="vcr-more">
              <button type="button" className="vcx-icon" aria-label="Mais opções" aria-expanded={more} title="Mais opções" onClick={() => setMore(!more)}><MoreHorizontal /></button>
              {more && <div className="vcr-menu" role="group" aria-label="Opções do material">
                <button type="button" onClick={() => { setFocusMode(!focusMode); setMore(false); setFullscreenNotice(false); }}><Scan /> {focusMode ? "Mostrar ferramentas" : "Modo foco"}</button>
                {pack.length > 1 && <button type="button" onClick={() => { setScope(inPack ? "all" : "pack"); setMore(false); }}><Layers /> {inPack ? "Navegar pelo acervo" : "Navegar pelo pacote"}</button>}
                {card.image && <button type="button" disabled={downloading} onClick={download}><Download /> {downloading ? "Baixando…" : "Baixar assinada"}</button>}
                {card.back && <button type="button" onClick={() => { setFlipped(!flipped); setMore(false); }}><RotateCw /> Virar cartão</button>}
                {card.topic && <>
                  <Link to="/dashboard/estudo-pc-acre" search={{ area: card.area, topic: card.topic } as never} onClick={onClose}><BookOpen /> Estudar o assunto</Link>
                  <Link to="/dashboard/question-trainer" onClick={onClose}><Target /> Treinar questões</Link>
                </>}
                {onRemove && <button type="button" className="vcr-danger" onClick={() => onRemove(card)}><Trash2 /> Excluir definitivamente</button>}
              </div>}
            </div>
            <button ref={closeRef} type="button" className="vcx-icon vcr-close" aria-label="Fechar leitor e voltar ao Estudo Visual" title="Voltar ao Estudo Visual (Esc)" onClick={onClose}><X /></button>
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
        {card.body ? (
          <div ref={textStageRef} className="vcx-stage vcx-stage--text vc9-stage vcr-document" data-kind={card.kind} tabIndex={0}>
            <TextPiece key={card.id} card={card} />
            {showCaption && <p className="vcr-caption">{card.caption}</p>}
            <div className="vcr-signature"><MaterialSignature claude={card.generatedWith === "claude"} gpt={card.generatedWith === "gpt"} /></div>
          </div>
        ) : (
          <div className="vcr-imagewrap">
            <div ref={imageStageRef} className={"vcx-stage vcr-image" + (zoom > 1 ? " is-zoomed" : "")}
              onPointerDown={(e) => {
                moved.current = false;
                if (zoom === 1 || e.button !== 0) return;
                drag.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => { if (drag.current) { moved.current = true; const nextPan = { x: e.clientX - drag.current.x, y: e.clientY - drag.current.y }; setImageView((previous) => ({ ...previous, pan: nextPan })); } }}
              onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}
              onLostPointerCapture={() => { drag.current = null; }}>
              <div className="vcx-stage__pan" style={{ transform: "translate(" + pan.x + "px, " + pan.y + "px) scale(" + zoom + ")" }}>
                <button type="button" className="vcx-stage__card" onClick={() => { if (!moved.current && zoom === 1 && card.back) setFlipped(!flipped); }}
                  onDoubleClick={() => { if (!card.back) { if (zoom > 1) resetView(); else setImageView({ zoom: 2, pan: { x: 0, y: 0 } }); } }}
                  aria-label={card.back ? (flipped ? "Ver frente" : "Ver verso") : card.alt}>
                  {currentImage && <img className="vcx-face" src={currentImage} alt={flipped ? "Verso: " + card.alt : card.alt} draggable={false} />}
                </button>
              </div>
            </div>
            {(showCaption || !isSignedInFile(currentImage)) && <div className="vcr-imagecaption">
              {showCaption && <p className="vcr-caption">{card.caption}</p>}
              {!isSignedInFile(currentImage) && <MaterialSignature claude={card.generatedWith === "claude"} gpt={card.generatedWith === "gpt"} />}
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
    const alertOnly = b.alert && !b.p && !b.items?.length && !b.steps?.length && !b.qa?.length && !b.check?.length && !b.table;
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
            <section key={i} className="vcx-text__block vc9-block vc9-scene" data-support={Boolean(b.items?.length || b.steps?.length || b.qa?.length || b.check?.length || b.alert || b.table)}>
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
