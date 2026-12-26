import * as React from "react";
import { Link } from "@tanstack/react-router";
import { BookOpen, FlaskConical, Layers, MonitorPlay, Pin, PinOff, RotateCcw, SquarePen, Star, Target, X, type LucideIcon } from "lucide-react";
import { AULA_VIDEOS } from "@/data/aulaVideos";
import type { VisualKind } from "@/data/visualCards";
import { investigatorStudyDestination } from "@/lib/investigatorStudyRoutes";
import { errorsSearch, supportSubjects, videosSearch } from "@/lib/lessonSupport";
import type { CatalogFilter, visualCatalog } from "@/lib/visualCatalog";

/** Áreas do Laboratório que servem a cada disciplina. */
const LAB: Record<string, string> = { rl: "conectivos", estatistica: "porcentagem" };

/**
 * Trilho de ferramentas do assunto: só ícones, abre por cima da grade ao passar o mouse ou focar
 * e pode ser fixado. No celular é uma folha aberta pelo botão "Ferramentas".
 */
export function VisualTools({ area, topic, topicTitle, title, catalog, kind, icons, pinned, sheet, onPin, onCloseSheet, onKind, onDeck }: {
  area: string;
  /** Assunto do edital; indefinido em "todos" e em "visão geral". */
  topic: string | undefined;
  topicTitle: string | undefined;
  title: string;
  catalog: ReturnType<typeof visualCatalog>;
  kind: CatalogFilter;
  icons: Record<VisualKind, LucideIcon>;
  pinned: boolean;
  sheet: boolean;
  onPin: () => void;
  onCloseSheet: () => void;
  onKind: (kind: CatalogFilter) => void;
  onDeck: () => void;
}) {
  const known = area !== "all";
  const subject = known ? supportSubjects(area, topic)[0] : undefined;
  const theme = topic ? AULA_VIDEOS[area]?.[topic]?.[0] : undefined;
  const links: { to: string; search: object; label: string; note: string; icon: LucideIcon; hue: string }[] = [
    { to: "/dashboard/painel-investigador", search: known ? investigatorStudyDestination(area, topic) : {}, label: topic ? "Ler a aula" : "Aulas", note: "Teoria do edital", icon: BookOpen, hue: "blue" },
    { to: "/dashboard/question-trainer", search: !subject ? {} : topicTitle ? { studySubject: subject, materialTopic: topicTitle } : { subject }, label: "Treinar questões", note: "Com correção na hora", icon: Target, hue: "green" },
    { to: "/dashboard/media", search: known ? videosSearch(area, theme) : { tab: "assuntos" }, label: "Videoaulas", note: "Assistir na Videoteca", icon: MonitorPlay, hue: "red" },
    { to: "/dashboard/errors", search: known ? errorsSearch(area, topic) : {}, label: "Rever erros", note: "O que você errou", icon: RotateCcw, hue: "orange" },
    ...(LAB[area] ? [{ to: "/dashboard/flashcards", search: { lab: LAB[area] }, label: "Laboratório", note: "Simular e praticar", icon: FlaskConical, hue: "violet" }] : []),
  ];
  const format = (id: CatalogFilter, label: string, count: number, Icon: LucideIcon) => (
    <li key={id}>
      <button type="button" aria-pressed={kind === id} title={label} aria-label={`${label}: ${count}`} onClick={() => { onKind(kind === id ? "all" : id); onCloseSheet(); }}>
        <i aria-hidden="true"><Icon /></i><span>{label}</span><small>{count}</small>
      </button>
    </li>
  );
  return (
    <aside className="ev-tools" aria-label="Ferramentas do assunto" data-pinned={pinned || undefined} data-sheet={sheet || undefined}
      onKeyDown={(e) => { if (e.key === "Escape") { onCloseSheet(); (document.activeElement as HTMLElement | null)?.blur(); } }}>
      <div className="ev-tools__in">
        <header>
          <div><b>Ferramentas</b><small>{title}</small></div>
          <button type="button" className="ev-pin" aria-pressed={pinned} onClick={onPin} aria-label={pinned ? "Soltar painel de ferramentas" : "Fixar painel de ferramentas"} title={pinned ? "Soltar" : "Fixar aberto"}>{pinned ? <PinOff aria-hidden="true" /> : <Pin aria-hidden="true" />}</button>
          <button type="button" className="ev-close" onClick={onCloseSheet} aria-label="Fechar ferramentas"><X aria-hidden="true" /></button>
        </header>
        <h3>Continuar o estudo</h3>
        <ul>
          {links.map(({ to, search, label, note, icon: Icon, hue }) => (
            <li key={to + label}>
              <Link to={to} search={search as never} data-hue={hue} title={label}><i aria-hidden="true"><Icon /></i><span>{label}<em>{note}</em></span></Link>
            </li>
          ))}
          <li><button type="button" data-hue="gold" title="Meus cartões" onClick={onDeck}><i aria-hidden="true"><SquarePen /></i><span>Meus cartões<em>Criar e revisar os seus</em></span></button></li>
        </ul>
        <h3>Formatos disponíveis</h3>
        <ul>
          {format("all", "Todos", catalog.selected.length, Layers)}
          {catalog.formats.map((f) => format(f.id, f.label, f.count, icons[f.id]))}
          {(catalog.favorites > 0 || kind === "fav") && format("fav", "Favoritos", catalog.favorites, Star)}
        </ul>
      </div>
    </aside>
  );
}
