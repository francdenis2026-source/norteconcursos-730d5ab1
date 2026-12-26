import { Link } from "@tanstack/react-router";
import { BookOpen, ChevronDown, ChevronUp, Layers, Star, Target, type LucideIcon } from "lucide-react";
import type { VisualKind } from "@/data/visualCards";
import { supportSubjects } from "@/lib/lessonSupport";
import type { CatalogFilter, visualCatalog } from "@/lib/visualCatalog";
import "./visual-resources.css";

const SHORT: Partial<Record<VisualKind, string>> = {
  caderno: "Cadernos", resumo: "Resumos", esquema: "Mapas mentais", ficha: "Fichas",
  linha: "Linha do tempo", interativo: "Interativos", exemplo: "Exemplos",
  lei: "Leis", historia: "Histórias",
};

export function VisualResources({ area, topic, catalog, kind, icons, open, onToggle, onTopic, onKind }: {
  area: string;
  topic: string;
  catalog: ReturnType<typeof visualCatalog>;
  kind: CatalogFilter;
  icons: Record<VisualKind, LucideIcon>;
  open: boolean;
  onToggle: () => void;
  onTopic: (id: string) => void;
  onKind: (kind: CatalogFilter) => void;
}) {
  const active = catalog.topics.find((t) => t.id === topic);
  const subject = supportSubjects(area, active?.id)[0];
  const Toggle = open ? ChevronUp : ChevronDown;
  const filter = (id: CatalogFilter, label: string, count: number, Icon: LucideIcon, full = label) => (
    <button key={id} type="button" aria-pressed={kind === id} aria-label={`${full}: ${count}`}
      title={full} onClick={() => onKind(kind === id ? "all" : id)}>
      <Icon aria-hidden="true" /><span>{label}</span><small>{count}</small>
    </button>
  );
  return (
    <div className="vcl-resources">
      <div className="vcl-actions">
        <label className="vcl-topic">
          <span className="sr-only">Assunto</span>
          <select value={topic} title={active?.title} onChange={(e) => onTopic(e.target.value)}>
            <option value="all">Todos os assuntos</option>
            {catalog.topics.filter((t) => t.count || t.id === topic).map((t) =>
              <option key={t.id} value={t.id}>{t.title} ({t.count})</option>)}
            {(catalog.general > 0 || topic === "__geral") && <option value="__geral">Visão geral ({catalog.general})</option>}
          </select>
        </label>
        <Link to="/dashboard/estudo-pc-acre" search={{ area, topic: active?.id }}>
          <BookOpen aria-hidden="true" /> Teoria
        </Link>
        {subject && <Link to="/dashboard/question-trainer"
          search={active ? { studySubject: subject, materialTopic: active.title } : { subject }}>
          <Target aria-hidden="true" /> Questões
        </Link>}
        <button type="button" aria-expanded={open} aria-controls="vcl-formats" onClick={onToggle}>
          Formatos{!open && ` (${catalog.formats.length})`} <Toggle aria-hidden="true" />
        </button>
      </div>
      <div id="vcl-formats" className="vcl-formats" role="group" aria-label="Formatos disponíveis" hidden={!open}>
        {filter("all", "Todos", catalog.selected.length, Layers)}
        {catalog.formats.map(({ id, label, count }) => filter(id, SHORT[id] ?? label, count, icons[id], label))}
        {(catalog.favorites > 0 || kind === "fav") && filter("fav", "Favoritos", catalog.favorites, Star)}
      </div>
    </div>
  );
}
