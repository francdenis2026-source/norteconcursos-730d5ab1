import { MaterialSignature } from "@/components/brand/MaterialSignature";
import { MaterialAudio } from "@/components/study/MaterialAudio";
import { MaterialPrintButton } from "@/components/study/MaterialPrint";
import * as React from "react";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  Brain,
  ChevronLeft,
  ChevronRight,
  FileText,
  Columns2,
  History,
  Info,
  Folder,
  FolderOpen,
  ArrowLeft,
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
};
const KIND_RANK: Record<VisualKind, number> = { interativo: 1, resumo: 1, caderno: 2, esquema: 2, mnemonico: 3, postit: 3, dica: 3, ficha: 4, flashcard: 4, comparativo: 5, tabela: 5, fluxograma: 5, linha: 5, exemplo: 5, lei: 5, checklist: 6 };
const studyOrder = (c: VisualCard) => c.order ?? KIND_RANK[c.kind];
const KIND_LABEL = Object.fromEntries(VISUAL_KINDS.map((k) => [k.id, k.label])) as Record<VisualKind, string>;
const KIND_SINGULAR: Record<VisualKind, string> = { caderno: "Caderno manuscrito", ficha: "Ficha de memorização", resumo: "Resumo visual", flashcard: "Flashcard", dica: "Dica", mnemonico: "Mnemônico", esquema: "Mapa mental", comparativo: "Comparativo", linha: "Linha do tempo", postit: "Post-it", interativo: "Resumo interativo", fluxograma: "Fluxograma", tabela: "Tabela", checklist: "Checklist", exemplo: "Exemplo resolvido", lei: "Lei comentada" };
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
    .filter((c) => c.area === card.area && (c.topic ?? "") === (card.topic ?? ""))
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
  const [area, setArea] = React.useState<string>("all");
  const [kind, setKind] = React.useState<VisualKind | "all" | "fav">("all");
  const [query, setQuery] = React.useState("");
  const [fav, setFav] = React.useState<Set<string>>(() => new Set());
  const [navOpen, setNavOpen] = React.useState(true);
  const [viewer, setViewer] = React.useState<number | null>(null);
  const [dense, setDense] = React.useState(true);
  const [folder, setFolder] = React.useState<string | null>(null);
  const rootRef = React.useRef<HTMLElement>(null);
  const removedIds = useRemovedVisualPieces();
  const [toRemove, setToRemove] = React.useState<VisualCard | null>(null);
  const cards = React.useMemo(() => [...VISUAL_CARDS, ...PACKAGE_CARDS].filter((c) => !removedIds.has(c.id)), [removedIds]);
  React.useEffect(() => {
    try { setDense(localStorage.getItem("norte:vcx-dense") !== "0"); } catch { /* sem armazenamento */ }
  }, []);
  const toggleDense = () => {
    setDense((d) => {
      try { localStorage.setItem("norte:vcx-dense", d ? "0" : "1"); } catch { /* sem armazenamento */ }
      return !d;
    });
  };
  // Mantém a área inteira dentro da janela: a rolagem fica só na lista de peças.
  React.useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const fit = () => {
      if (window.innerWidth < 900 || window.innerHeight < 560) { el.style.height = ""; return; }
      const top = el.getBoundingClientRect().top + window.scrollY;
      const foot = document.querySelector(".app-signature, footer");
      const ft = foot ? foot.getBoundingClientRect().top : window.innerHeight;
      const bottom = ft > top - window.scrollY && ft < window.innerHeight ? ft : window.innerHeight;
      el.style.height = `${Math.max(420, bottom - (top - window.scrollY) - 12)}px`;
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  React.useEffect(() => {
    setFav(readSet(FAV_KEY));
    try {
      const stored = localStorage.getItem(NAV_KEY);
      setNavOpen(stored ? stored === "1" : window.innerWidth > 900);
    } catch {
      /* sem armazenamento */
    }
  }, []);
  const toggleNav = () =>
    setNavOpen((o) => {
      try {
        localStorage.setItem(NAV_KEY, o ? "0" : "1");
      } catch {
        /* sem armazenamento */
      }
      return !o;
    });
  const toggleFav = (id: string) =>
    setFav((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        localStorage.setItem(FAV_KEY, JSON.stringify([...next]));
      } catch {
        /* sem armazenamento */
      }
      return next;
    });

  const q = norm(query.trim());
  const shown = cards
    .filter(
      (c) =>
        (area === "all" || c.area === area) &&
        (kind === "all" || (kind === "fav" ? fav.has(c.id) : c.kind === kind)) &&
        (!q || norm(`${c.title} ${c.caption ?? ""} ${c.topic ? TOPIC_TITLE[c.topic] ?? "" : ""} ${c.body ? JSON.stringify(c.body) : ""}`).includes(q)),
    )
    .sort((a, b) => studyOrder(a) - studyOrder(b) || a.title.localeCompare(b.title, "pt-BR"));
  const countByArea = (id: string) => cards.filter((c) => c.area === id).length;
  const countByKind = (id: VisualKind) =>
    cards.filter((c) => (area === "all" || c.area === area) && c.kind === id).length;
  // Contadores sempre visíveis e no mesmo escopo: a disciplina escolhida
  // (ou o acervo inteiro em "Todas"), inclusive quando o valor é zero.
  const scopeTotal = area === "all" ? cards.length : countByArea(area);
  const scopeFav = cards.filter((c) => (area === "all" || c.area === area) && fav.has(c.id)).length;
  // Lateral: disciplinas com peças em lista; as zeradas vão para um grupo
  // recolhível (a selecionada fica sempre visível, mesmo zerada).
  const areasListed = VISUAL_AREAS.filter((a) => countByArea(a.id) > 0 || a.id === area);
  const areasPrep = VISUAL_AREAS.filter((a) => countByArea(a.id) === 0 && a.id !== area);
  // Destaques da visão "Todas": amostra intercalada das disciplinas para a
  // área principal abrir já com peças, sem depender de pastas recolhidas.
  const highlights = (() => {
    if (area !== "all" || kind !== "all" || q) return [];
    const byArea = VISUAL_AREAS.map((a) => shown.filter((c) => c.area === a.id));
    const out: VisualCard[] = [];
    for (let i = 0; out.length < 12; i++) {
      let added = false;
      for (const list of byArea) {
        const c = list[i];
        if (c && out.length < 12) {
          out.push(c);
          added = true;
        }
      }
      if (!added) break;
    }
    return out;
  })();
  const current = area === "all" ? null : AREA[area];
  const topics = area === "all" ? [] : (ESTUDO_PCAC_INDEX[area] ?? []);
  const topicMatches = (title: string) => !q || norm(title).includes(q);

  const packInfo = (c: VisualCard) => {
    const pack = packageOf(cards, c);
    return { pos: pack.findIndex((x) => x.id === c.id) + 1, total: pack.length };
  };
  // Anterior/próxima dentro do pacote: se o filtro atual esconde a peça
  // vizinha, abre o contexto dela (disciplina, todos os tipos, sem busca).
  const jumpToCard = (c: VisualCard) => {
    const i = shown.indexOf(c);
    if (i >= 0) { setViewer(i); return; }
    setArea(c.area);
    setKind("all");
    setQuery("");
    setFolder(c.topic ?? null);
    const list = cards
      .filter((x) => x.area === c.area)
      .sort((x, y) => studyOrder(x) - studyOrder(y) || x.title.localeCompare(y.title, "pt-BR"));
    setViewer(list.indexOf(c));
  };
  const pickArea = (id: string) => {
    setArea(id);
    setFolder(null);
    if (typeof window !== "undefined" && window.innerWidth <= 900) setNavOpen(false);
  };

  return (
    <section ref={rootRef} className={`vcx${navOpen ? "" : " vcx--closed"}${dense ? " vcx--dense" : ""}`} aria-label="Acervo visual">
      <header className="vcx-bar">
        <button
          type="button"
          className="vcx-icon"
          onClick={toggleNav}
          aria-expanded={navOpen}
          aria-label={navOpen ? "Recolher disciplinas" : "Mostrar disciplinas"}
        >
          {navOpen ? <PanelLeftClose /> : <PanelLeftOpen />}
        </button>
        <div className="vcx-title">
          <h1>Estudo visual</h1>
          <p>
            {current ? current.label : "Todas as disciplinas"} ·{" "}
            {cards.length ? `${shown.length} de ${cards.length} peças` : "acervo em preparação"}
          </p>
        </div>
        {modeSwitch}
        <button
          type="button"
          className="vcx-icon vcx-density"
          aria-pressed={dense}
          aria-label={dense ? "Mostrar peças grandes" : "Mostrar miniaturas"}
          title={dense ? "Peças grandes" : "Miniaturas"}
          onClick={toggleDense}
        >
          {dense ? <LayoutGrid aria-hidden="true" /> : <Grid3x3 aria-hidden="true" />}
        </button>
        <label className="vcx-search">
          <Search aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar assunto ou peça"
            aria-label="Buscar no acervo visual"
          />
        </label>
      </header>

      <nav className="vcx-kinds" aria-label="Tipo de material">
        <button type="button" aria-pressed={kind === "all"} onClick={() => setKind("all")}>
          Tudo
          <small data-zero={scopeTotal === 0 || undefined}>{scopeTotal}</small>
        </button>
        {VISUAL_KINDS.map((k) => {
          const Icon = KIND_ICON[k.id];
          const n = countByKind(k.id);
          return (
            <button
              key={k.id}
              type="button"
              aria-pressed={kind === k.id}
              onClick={() => setKind(k.id)}
              title={k.hint}
            >
              <Icon aria-hidden="true" />
              {k.label}
              <small data-zero={n === 0 || undefined}>{n}</small>
            </button>
          );
        })}
        <button type="button" aria-pressed={kind === "fav"} onClick={() => setKind("fav")}>
          <Star aria-hidden="true" />
          Favoritos
          <small data-zero={scopeFav === 0 || undefined}>{scopeFav}</small>
        </button>
      </nav>

      <ol className="vcx-roteiro" aria-label="Roteiro sugerido de estudo">
        <li><b>1</b> Comece pelo <span>resumo interativo</span></li>
        <li><b>2</b> Fixe com <span>nota, mapa e mnemônico</span></li>
        <li><b>3</b> Memorize em <span>post-it, ficha e flashcard</span></li>
        <li><b>4</b> Feche no <span>checklist e nas questões</span></li>
      </ol>
      <div className="vcx-body">
        <aside className="vcx-nav" hidden={!navOpen} aria-label="Disciplinas">
          <button type="button" className="vcx-navclose" onClick={toggleNav}>
            <X aria-hidden="true" /> Fechar disciplinas
          </button>
          <div className="vcx-navlist">
            <button type="button" className="vcx-area" aria-current={area === "all" || undefined} onClick={() => pickArea("all")}>
              <i style={{ background: "var(--g)" }} />
              <span>Todas as disciplinas</span>
              <small>{cards.length}</small>
            </button>
            {areasListed.map((a) => (
              <button
                key={a.id}
                type="button"
                className="vcx-area"
                data-block={blockOf(a.id)}
                aria-current={area === a.id || undefined}
                onClick={() => pickArea(a.id)}
              >
                <i style={{ background: a.color }} />
                <span>{a.label}</span>
                <small>{countByArea(a.id)}</small>
              </button>
            ))}
            {areasPrep.length > 0 && (
              <details className="vcx-prep">
                <summary>
                  <i aria-hidden="true" />
                  <span>Em preparação</span>
                  <small>{areasPrep.length}</small>
                  <ChevronRight className="vcx-prep__chev" aria-hidden="true" />
                </summary>
                {areasPrep.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    className="vcx-area vcx-area--prep"
                    data-block={blockOf(a.id)}
                    aria-current={area === a.id || undefined}
                    onClick={() => pickArea(a.id)}
                  >
                    <i style={{ background: a.color }} />
                    <span>{a.label}</span>
                    <small>0</small>
                  </button>
                ))}
              </details>
            )}
          </div>
          <details className="vcx-about">
            <summary>
              <Info aria-hidden="true" /> Como usar
            </summary>
            <p>
              Cada peça é ligada a um assunto do edital. Abra uma imagem para ver em tela cheia; nos
              flashcards, toque para virar. Para guardar ou compartilhar uma peça em imagem, use
              “Baixar assinada” no visualizador: a cópia sai com a assinatura do Norte Concursos. Do
              visualizador você vai direto ao conteúdo e às questões do mesmo assunto.
            </p>
          </details>
        </aside>

        <div className="vcx-main">
          {area === "all" && shown.length === 0 && kind === "all" && !q ? (
            <div className="vcx-mosaic">
              {VISUAL_AREAS.map((a) => {
                const n = ESTUDO_PCAC_INDEX[a.id]?.length ?? 0;
                return (
                  <button
                    key={a.id}
                    type="button"
                    className="vcx-tile vc9-tile"
                    data-block={blockOf(a.id)}
                    style={{ "--c": a.color } as React.CSSProperties}
                    onClick={() => pickArea(a.id)}
                  >
                    <span className="vc9-tile__cover" aria-hidden="true">
                      <CoverImg area={a.id} className="vc9-coverimg" />
                      <span className="vcx-tile__art">
                        <Layers />
                        <Lightbulb />
                        <Brain />
                      </span>
                    </span>
                    <span className="vc9-tile__text">
                      <strong>{a.label}</strong>
                      <span>
                        {n ? `${n} assuntos · ` : ""}
                        {countByArea(a.id) ? `${countByArea(a.id)} peças` : "em preparação"}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          ) : current && !folder && !q ? (
            <div className="vcx-folders" data-block={blockOf(current.id)} style={{ "--c": current.color } as React.CSSProperties}>
              <p className="vcx-folders__hint">{topics.length} {topics.length === 1 ? "pasta" : "pastas"}, uma por assunto do edital. Abra uma pasta para ver as peças.</p>
              <div className="vcx-folders__grid">
                {[...topics.map((t) => ({ id: t.id, title: t.title })), ...(shown.some((c) => !c.topic || !topics.some((t) => t.id === c.topic)) ? [{ id: "__geral", title: "Visão geral da disciplina" }] : [])].map((t) => {
                  const cards = shown.filter((c) => (t.id === "__geral" ? !c.topic || !topics.some((x) => x.id === c.topic) : c.topic === t.id));
                  const kinds = [...new Set(cards.map((c) => c.kind))];
                  return (
                    <button key={t.id} type="button" className="vcx-folder vc9-folder" data-empty={!cards.length || undefined} onClick={() => setFolder(t.id)}>
                      <span className="vc9-folder__cover" aria-hidden="true">
                        <CoverImg area={current.id} className="vc9-coverimg" />
                        <span className="vcx-folder__icon">{cards.length ? <FolderOpen /> : <Folder />}</span>
                      </span>
                      <span className="vcx-folder__text">
                        <strong>{t.title}</strong>
                        <small>{cards.length ? `${cards.length} ${cards.length === 1 ? "peça" : "peças"}${kinds.length ? " · " + kinds.map((k) => KIND_LABEL[k] ?? k).join(", ") : ""}` : "Pasta vazia · em preparação"}</small>
                      </span>
                    </button>
                  );
                })}
              </div>
              {shown.length > 0 ? (
                <section className="vcx-preview" aria-label="Peças desta disciplina">
                  <div className="vcx-sectionhead">
                    <h2>{kind === "fav" ? "Favoritos desta disciplina" : kind === "all" ? "Peças desta disciplina" : `${KIND_LABEL[kind]} nesta disciplina`}</h2>
                    <span>
                      {shown.length > 12
                        ? `Mostrando 12 de ${shown.length} — abra uma pasta para ver as demais por assunto.`
                        : "Toque numa peça para abrir; as pastas acima organizam por assunto."}
                    </span>
                  </div>
                  <div className="vcx-grid">
                    {shown.slice(0, 12).map((c) => (
                      <CardThumb key={c.id} card={c} pack={packInfo(c)} fav={fav.has(c.id)} onFav={() => toggleFav(c.id)} onOpen={() => setViewer(shown.indexOf(c))} onRemove={() => setToRemove(c)} />
                    ))}
                  </div>
                </section>
              ) : scopeTotal === 0 ? (
                <section className="vcx-guide" aria-label="Como avançar nesta disciplina">
                  <div className="vcx-sectionhead">
                    <h2>Enquanto as peças chegam</h2>
                    <span>As peças visuais de {current.label} estão em preparação e entram nas pastas acima, uma por assunto.</span>
                  </div>
                  <ol className="vcx-guide__steps">
                    <li><b>1</b><span><strong>Leia o conteúdo</strong> dos assuntos do edital na ordem das pastas.</span></li>
                    <li><b>2</b><span><strong>Treine questões</strong> do assunto logo depois da leitura, para fixar.</span></li>
                    <li><b>3</b><span><strong>Revise pelas pastas</strong> quando resumos, fichas e flashcards entrarem.</span></li>
                  </ol>
                  <div className="vcx-guide__actions">
                    <Link to="/dashboard/estudo-pc-acre" search={{ area } as never} className="vcx-btn vcx-btn--primary">
                      <BookOpen aria-hidden="true" /> Conteúdo da disciplina
                    </Link>
                    <Link to="/dashboard/question-trainer" className="vcx-btn">
                      <Target aria-hidden="true" /> Treinar questões
                    </Link>
                  </div>
                </section>
              ) : (
                <div className="vcx-note">
                  <span>Nenhuma peça deste tipo nesta disciplina ainda — as pastas acima mostram onde cada tipo entra.</span>
                  <button type="button" className="vcx-btn" onClick={() => setKind("all")}>
                    Ver todos os tipos
                  </button>
                </div>
              )}
            </div>
          ) : current ? (
            <div className="vcx-topics">
              {folder && (
                <button type="button" className="vcx-back" onClick={() => setFolder(null)}>
                  <ArrowLeft aria-hidden="true" /> Pastas de {current.label}
                </button>
              )}
              {topics.filter((t) => (!folder || folder === t.id) && (topicMatches(t.title) || shown.some((c) => c.topic === t.id))).map((t) => {
                const cards = shown.filter((c) => c.topic === t.id);
                if (!cards.length && kind !== "all") return null;
                return (
                  <section key={t.id} className="vcx-topic" data-block={blockOf(current.id)} style={{ "--c": current.color } as React.CSSProperties}>
                    <header>
                      <h2>{t.title}</h2>
                      <Link
                        to="/dashboard/estudo-pc-acre"
                        search={{ area, topic: t.id } as never}
                        className="vcx-link"
                      >
                        <BookOpen aria-hidden="true" /> Conteúdo
                      </Link>
                    </header>
                    <div className="vcx-grid">
                      {cards.length ? (
                        cards.map((c) => (
                          <CardThumb
                            key={c.id}
                            card={c}
                            pack={packInfo(c)}
                            fav={fav.has(c.id)}
                            onFav={() => toggleFav(c.id)}
                            onOpen={() => setViewer(shown.indexOf(c))}
                          />
                        ))
                      ) : (
                        <div className="vcx-slot">
                          <span aria-hidden="true">
                            <Layers />
                            <Lightbulb />
                            <Brain />
                          </span>
                          <strong>Em preparação</strong>
                          <small>Resumos, mapas mentais, flashcards e mnemônicos deste assunto</small>
                        </div>
                      )}
                    </div>
                  </section>
                );
              })}
              {(() => {
                const loose = shown.filter((c) => !c.topic || !topics.some((t) => t.id === c.topic));
                return loose.length && (!folder || folder === "__geral") ? (
                  <section className="vcx-topic" data-block={blockOf(current.id)} style={{ "--c": current.color } as React.CSSProperties}>
                    <header>
                      <h2>Visão geral da disciplina</h2>
                    </header>
                    <div className="vcx-grid">
                      {loose.map((c) => (
                        <CardThumb key={c.id} card={c} pack={packInfo(c)} fav={fav.has(c.id)} onFav={() => toggleFav(c.id)} onOpen={() => setViewer(shown.indexOf(c))} onRemove={() => setToRemove(c)} />
                      ))}
                    </div>
                  </section>
                ) : null;
              })()}
            </div>
          ) : shown.length && kind === "all" && !q ? (
            <div className="vcx-all">
              <section className="vcx-preview" aria-label="Destaques do acervo">
                <div className="vcx-sectionhead">
                  <h2>{shown.length > highlights.length ? "Destaques do acervo" : "Todas as peças"}</h2>
                  <span>
                    {shown.length > highlights.length
                      ? "Uma amostra de cada disciplina — abra uma pasta abaixo para ver tudo por disciplina."
                      : "Toque numa peça para abrir em tela cheia."}
                  </span>
                </div>
                <div className="vcx-grid">
                  {highlights.map((c) => (
                    <CardThumb key={c.id} card={c} pack={packInfo(c)} fav={fav.has(c.id)} onFav={() => toggleFav(c.id)} onOpen={() => setViewer(shown.indexOf(c))} onRemove={() => setToRemove(c)} showArea />
                  ))}
                </div>
              </section>
              {shown.length > highlights.length && (
                <section aria-label="Peças por disciplina">
                  <div className="vcx-sectionhead">
                    <h2>Por disciplina</h2>
                    <span>Abra uma pasta para ver todas as peças da disciplina.</span>
                  </div>
                  <div className="vcx-groups">
                    {VISUAL_AREAS.filter((a) => shown.some((c) => c.area === a.id)).map((a) => {
                      const cards = shown.filter((c) => c.area === a.id);
                      return (
                        <details key={a.id} className="vcx-group vc9-group" data-block={blockOf(a.id)} style={{ "--c": a.color } as React.CSSProperties}>
                          <summary>
                            <span className="vc9-folder__cover" aria-hidden="true">
                              <CoverImg area={a.id} className="vc9-coverimg" />
                              <span className="vcx-folder__icon"><FolderOpen /></span>
                            </span>
                            <span className="vcx-group__text">
                              <strong>{a.label}</strong>
                              <small>{cards.length} {cards.length === 1 ? "peça" : "peças"}</small>
                            </span>
                            <span className="vcx-group__peek" aria-hidden="true">
                              {cards.filter((c) => c.image).slice(0, 5).map((c) => <img key={c.id} src={c.image} alt="" loading="lazy" decoding="async" />)}
                            </span>
                            <ChevronRight className="vcx-group__chev" aria-hidden="true" />
                          </summary>
                          <div className="vcx-grid">
                            {cards.map((c) => (
                              <CardThumb key={c.id} card={c} pack={packInfo(c)} fav={fav.has(c.id)} onFav={() => toggleFav(c.id)} onOpen={() => setViewer(shown.indexOf(c))} onRemove={() => setToRemove(c)} />
                            ))}
                          </div>
                        </details>
                      );
                    })}
                  </div>
                </section>
              )}
            </div>
          ) : shown.length ? (
            <div className="vcx-grid vcx-grid--all">
              {shown.map((c, i) => (
                <CardThumb key={c.id} card={c} pack={packInfo(c)} fav={fav.has(c.id)} onFav={() => toggleFav(c.id)} onOpen={() => setViewer(i)} onRemove={() => setToRemove(c)} showArea />
              ))}
            </div>
          ) : (
            <div className="vcx-empty">
              {kind === "fav" ? <Star aria-hidden="true" /> : <Search aria-hidden="true" />}
              <strong>{kind === "fav" ? "Nenhum favorito ainda" : "Nada encontrado"}</strong>
              <span>
                {kind === "fav"
                  ? "Marque a estrela de uma peça para guardá-la aqui."
                  : "Tente outra palavra, outro tipo ou escolha uma disciplina."}
              </span>
            </div>
          )}
        </div>
      </div>

      {viewer !== null && shown[viewer] && (
        <Viewer
          cards={shown}
          allCards={cards}
          onJump={jumpToCard}
          index={viewer}
          onIndex={setViewer}
          onClose={() => setViewer(null)}
          fav={fav}
          onFav={toggleFav}
          onRemove={(c) => setToRemove(c)}
        />
      )}
      <OwnerRemoveDialog
        card={toRemove}
        onClose={() => setToRemove(null)}
        onRemoved={() => setViewer(null)}
      />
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
              <strong className="vc9-cover__title">{card.title}</strong>
              {seal}
              {orderBadge}
            </span>
            <span className="vc9-peek">
              <span>{card.caption ?? card.alt}</span>
              <small>{card.body?.[0]?.items?.[0] ?? card.body?.[0]?.p ?? card.body?.[0]?.alert ?? ""}</small>
            </span>
          </span>
        )}
        {/* Peça SVG já traz a assinatura gravada no arquivo: sem pílula duplicada. */}
        {!isSignedInFile(card.image) && <MaterialSignature variant="overlay" />}
      </button>
      <div className="vcx-card__meta">
        <div className="vcx-card__text">
          <strong title={card.title}>{card.title}</strong>
          <span>{showArea ? a?.label : card.topic ? TOPIC_TITLE[card.topic] : a?.label}</span>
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
  cards,
  allCards,
  onJump,
  index,
  onIndex,
  onClose,
  fav,
  onFav,
  onRemove,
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
  const [max, setMax] = React.useState(false);
  const [pos, setPos] = React.useState({ x: 0, y: 0 });
  const [zoom, setZoom] = React.useState(1);
  const [downloading, setDownloading] = React.useState(false);
  const [downloadError, setDownloadError] = React.useState(false);
  const [pan, setPan] = React.useState({ x: 0, y: 0 });
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const textStageRef = React.useRef<HTMLDivElement>(null);
  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };
  React.useEffect(() => {
    setFlipped(false);
    setDownloadError(false);
    resetView();
  }, [index]);
  const zoomBy = (d: number) =>
    setZoom((z) => {
      const next = Math.min(4, Math.max(1, Math.round((z + d) * 4) / 4));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  React.useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight" && index < cards.length - 1) onIndex(index + 1);
      else if (e.key === "ArrowLeft" && index > 0) onIndex(index - 1);
      else if (e.key === "+" || e.key === "=") zoomBy(0.5);
      else if (e.key === "-") zoomBy(-0.5);
      else if (e.key === "0") resetView();
      else if (e.key === " " && card.back) {
        e.preventDefault();
        setFlipped((f) => !f);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, cards.length, card.back, onClose, onIndex]);

  // Arrastar a janela pelo cabeçalho (um movimento por quadro).
  const dragWindow = (e: React.PointerEvent<HTMLElement>) => {
    if (max || e.button !== 0 || (e.target as HTMLElement).closest("button,a")) return;
    const sx = e.clientX - pos.x, sy = e.clientY - pos.y;
    let frame = 0, last: PointerEvent | null = null;
    const move = (ev: PointerEvent) => {
      last = ev;
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; if (last) setPos({ x: last.clientX - sx, y: last.clientY - sy }); });
    };
    const up = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };
  // Arrastar a imagem ampliada para ver os detalhes.
  const moved = React.useRef(false);
  const dragImage = (e: React.PointerEvent<HTMLElement>) => {
    moved.current = false;
    if (zoom === 1 || e.button !== 0) return;
    const sx = e.clientX - pan.x, sy = e.clientY - pan.y;
    const move = (ev: PointerEvent) => { moved.current = true; setPan({ x: ev.clientX - sx, y: ev.clientY - sy }); };
    const up = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };
  const a = AREA[card.area];
  const Icon = KIND_ICON[card.kind];
  const pack = packageOf(allCards, card);
  const packPos = pack.findIndex((c) => c.id === card.id);
  const packPrev = packPos > 0 ? pack[packPos - 1] : undefined;
  const packNext = packPos >= 0 && packPos < pack.length - 1 ? pack[packPos + 1] : undefined;
  const currentImage = flipped && card.back ? card.back : card.image;
  const download = async () => {
    if (!currentImage || downloading) return;
    setDownloading(true);
    setDownloadError(false);
    try {
      await downloadSignedVisual(currentImage, flipped && card.back ? `${card.id}-verso` : card.id);
    } catch {
      setDownloadError(true);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="vcx-viewer" role="dialog" aria-modal="true" aria-label={card.title} onClick={onClose}>
      <div
        className={`vcx-viewer__box vc9-box${max ? " is-max" : ""}`}
        data-block={blockOf(card.area)}
        data-kind={card.kind}
        onClick={(e) => e.stopPropagation()}
        style={{ "--c": a?.color ?? "var(--g)", transform: max ? undefined : `translate(${pos.x}px, ${pos.y}px)` } as React.CSSProperties}
      >
        <header className="vc9-head" onPointerDown={dragWindow} onDoubleClick={() => { setMax((m) => !m); setPos({ x: 0, y: 0 }); }} title="Arraste para mover · clique duas vezes para maximizar">
          <span className="vc9-head__cover" aria-hidden="true">
            <CoverImg area={card.area} className="vc9-coverimg" />
            <Icon className="vc9-head__icon" />
          </span>
          <div className="vc9-head__text">
            <span className="vcx-kind vcx-kind--static vc9-kind vc9-kind--static">
              <Icon aria-hidden="true" />
              {KIND_SINGULAR[card.kind]}
              {pack.length > 1 && <em className="vc9-packpos">peça {packPos + 1} de {pack.length} do pacote</em>}
            </span>
            <strong>{card.title}</strong>
            <small>
              {a?.label}
              {card.topic && TOPIC_TITLE[card.topic] ? ` · ${TOPIC_TITLE[card.topic]}` : ""}
            </small>
          </div>
          <button type="button" className="vcx-icon" aria-pressed={fav.has(card.id)} aria-label="Favoritar" onClick={() => onFav(card.id)}>
            <Star />
          </button>
          <button type="button" className="vcx-icon" aria-label={max ? "Restaurar tamanho" : "Maximizar"} title={max ? "Restaurar" : "Maximizar"} onClick={() => { setMax(!max); setPos({ x: 0, y: 0 }); }}>
            {max ? <Minimize2 /> : <Maximize2 />}
          </button>
          <button ref={closeRef} type="button" className="vcx-icon vc9-close" aria-label="Fechar" title="Fechar" onClick={onClose}>
            <X />
          </button>
        </header>
        {pack.length > 1 && (
          <nav className="vc9-packnav" aria-label="Navegação no pacote do assunto">
            <button type="button" className="vc9-packnav__btn" disabled={!packPrev} onClick={() => packPrev && onJump(packPrev)} title={packPrev ? `Anterior no pacote: ${packPrev.title}` : undefined}>
              <ChevronLeft aria-hidden="true" /> Anterior no pacote
            </button>
            <span className="vc9-packnav__track" aria-hidden="true">
              <i style={{ width: `${((packPos + 1) / pack.length) * 100}%` }} />
            </span>
            <span className="vc9-packnav__count">{packPos + 1} de {pack.length}</span>
            <button type="button" className="vc9-packnav__btn" disabled={!packNext} onClick={() => packNext && onJump(packNext)} title={packNext ? `Próxima no pacote: ${packNext.title}` : undefined}>
              Próxima no pacote <ChevronRight aria-hidden="true" />
            </button>
          </nav>
        )}
        {card.body ? (
          <div ref={textStageRef} className="vcx-stage vcx-stage--text vc9-stage" data-kind={card.kind}>
            <MaterialAudio
              title={card.title}
              text={visualPieceText(card)}
              resetKey={card.id}
              extra={
                <MaterialPrintButton
                  title={card.title}
                  kicker={[a?.label, card.topic ? TOPIC_TITLE[card.topic] : undefined, KIND_SINGULAR[card.kind]]
                    .filter(Boolean)
                    .join(" · ")}
                  targetRef={textStageRef}
                />
              }
            />
            <TextPiece card={card} />
            <MaterialSignature variant="overlay" />
          </div>
        ) : (
        <div
          className={`vcx-stage${flipped ? " is-flipped" : ""}${zoom > 1 ? " is-zoomed" : ""}`}
          onWheel={(e) => { e.preventDefault(); zoomBy(e.deltaY < 0 ? 0.25 : -0.25); }}
          onPointerDown={dragImage}
        >
          <div className="vcx-stage__pan" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}>
            <button
              type="button"
              className="vcx-stage__card"
              onClick={() => { if (!moved.current && zoom === 1 && card.back) setFlipped((f) => !f); }}
              onDoubleClick={() => (zoom > 1 ? resetView() : setZoom(2))}
              aria-label={card.back ? (flipped ? "Ver frente" : "Virar e ver a resposta") : card.alt}
            >
              {card.image && <img className="vcx-face" src={card.image} alt={card.alt} draggable={false} />}
              {card.back && <img className="vcx-face vcx-face--back" src={card.back} alt={`Verso: ${card.alt}`} draggable={false} />}
            </button>
          </div>
          {card.back && (
            <span className="vc9-fliphint" aria-hidden="true">
              <RotateCw /> {flipped ? "Verso · toque para voltar" : "Frente · toque para virar"}
            </span>
          )}
          {!isSignedInFile(currentImage) && <MaterialSignature variant="overlay" />}
          <div className="vcx-zoom" role="group" aria-label="Zoom da imagem" onPointerDown={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => zoomBy(-0.5)} disabled={zoom <= 1} aria-label="Diminuir zoom"><ZoomOut /></button>
            <span>{Math.round(zoom * 100)}%</span>
            <button type="button" onClick={() => zoomBy(0.5)} disabled={zoom >= 4} aria-label="Aumentar zoom"><ZoomIn /></button>
            <button type="button" onClick={resetView} disabled={zoom === 1} aria-label="Ajustar à janela"><Scan /></button>
          </div>
        </div>
        )}
        {card.caption &&
          !(card.body && (card.kind === "interativo" || (card.kind === "comparativo" && !card.body.some((b) => b.alert)))) && (
            <p className="vcx-caption">{card.caption}</p>
          )}
        <footer>
          <button type="button" className="vcx-icon" disabled={index === 0} onClick={() => onIndex(index - 1)} aria-label="Anterior">
            <ChevronLeft />
          </button>
          <span className="vcx-count">
            {index + 1} / {cards.length}
          </span>
          <button type="button" className="vcx-icon" disabled={index === cards.length - 1} onClick={() => onIndex(index + 1)} aria-label="Próxima">
            <ChevronRight />
          </button>
          {card.image && (
            <button
              type="button"
              className="vcx-btn"
              onClick={download}
              disabled={downloading}
              title="Baixa esta peça com a assinatura do Norte Concursos gravada na imagem"
            >
              <Download aria-hidden="true" /> {downloading ? "Baixando…" : "Baixar assinada"}
            </button>
          )}
          {downloadError && (
            <span role="status" className="vcx-count">
              Não foi possível baixar; tente de novo.
            </span>
          )}
          {card.back && (
            <button type="button" className="vcx-btn" onClick={() => setFlipped((f) => !f)}>
              <RotateCw aria-hidden="true" /> Virar
            </button>
          )}
          {onRemove && (
            <button type="button" className="vcx-btn vcx-btn--danger" onClick={() => onRemove(card)}>
              <Trash2 aria-hidden="true" /> Excluir definitivamente
            </button>
          )}
          {card.topic && (
            <>
              <Link to="/dashboard/estudo-pc-acre" search={{ area: card.area, topic: card.topic } as never} className="vcx-btn">
                <BookOpen aria-hidden="true" /> Estudar o assunto
              </Link>
              <Link to="/dashboard/question-trainer" className="vcx-btn vcx-btn--primary">
                <Target aria-hidden="true" /> Treinar questões
              </Link>
            </>
          )}
        </footer>
      </div>
    </div>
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

  const renderQa = (b: VisualBlock, i: number) =>
    b.qa?.map((qa) => {
      qaCount += 1;
      const n = qaCount;
      const key = `${i}:${qa.q}`;
      const open = openQa.has(key);
      return (
        <div key={key} className={`vcx-qa vc9-qa${open ? " is-open" : ""}`}>
          <p>
            <strong className="vc9-qa__n">Pergunta {n}</strong> {qa.q}
          </p>
          {open ? (
            <p className="vcx-qa__a vc9-qa__a">
              <strong>Resposta:</strong> {qa.a}
            </p>
          ) : (
            <button
              type="button"
              className="vcx-btn vc9-qa__btn"
              onClick={() => setOpenQa((prev) => new Set(prev).add(key))}
            >
              Pensou? Mostrar resposta
            </button>
          )}
        </div>
      );
    });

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
        // Cena do resumo interativo: primeiro bloco em destaque com a capa.
        if (kind === "interativo" && i === 0 && (b.h || b.p)) {
          return (
            <section key={i} className="vcx-text__block vc9-block vc9-scene">
              <span className="vc9-scene__cover" aria-hidden="true">
                <CoverImg area={card.area} className="vc9-coverimg" />
              </span>
              <div className="vc9-scene__text">
                {b.h && <h3>{b.h}</h3>}
                {b.p && <p>{b.p}</p>}
              </div>
              {renderRest(b, i)}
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
