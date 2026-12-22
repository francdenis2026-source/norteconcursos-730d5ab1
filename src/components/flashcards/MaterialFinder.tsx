import * as React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, GraduationCap, Search, Star, Target, Timer, type LucideIcon } from "lucide-react";
import { DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { VISUAL_AREAS, VISUAL_KINDS, type VisualCard, type VisualKind } from "@/data/visualCards";
import "@/styles/material-finder.css";

export type FinderKind = VisualKind | "all" | "fav";

/** Formatos na ordem em que o estudo acontece. */
const STAGES: { label: string; kinds: VisualKind[] }[] = [
  { label: "Entender", kinds: ["resumo", "interativo", "esquema", "historia"] },
  { label: "Fixar", kinds: ["caderno", "ficha", "flashcard", "mnemonico", "postit"] },
  { label: "Comparar", kinds: ["comparativo", "tabela", "fluxograma", "linha", "lei"] },
  { label: "Conferir", kinds: ["exemplo", "dica", "checklist"] },
];
/** Onde cada etapa continua fora do acervo visual. */
const LINKS: Record<string, { to: string; label: string; icon: LucideIcon }[]> = {
  Entender: [{ to: "/dashboard/estudo-pc-acre", label: "Teoria do edital", icon: GraduationCap }],
  Conferir: [
    { to: "/dashboard/question-trainer", label: "Questões", icon: Target },
    { to: "/dashboard/mock-exams", label: "Simulados", icon: Timer },
  ],
};
/** Nomes curtos para os botões; o nome completo fica no título. */
const SHORT: Record<string, string> = {
  port: "Português",
  info: "Informática",
  penal: "Penal e Processo Penal",
  leginst: "Legislação",
  contabilidade: "Contabilidade",
  ti: "TI e Segurança",
  adm: "Administração",
};
const KIND = Object.fromEntries(VISUAL_KINDS.map((k) => [k.id, k])) as Record<VisualKind, (typeof VISUAL_KINDS)[number]>;
const AREA = Object.fromEntries(VISUAL_AREAS.map((a) => [a.id, a]));
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const MAX_RESULTS = 8;

/** Acesso rápido do Estudo visual: disciplina, formato e busca em uma janela só. */
export function MaterialFinder({
  cards,
  scope,
  area,
  topic,
  topics,
  hasGeneral,
  kind,
  fav,
  icons,
  onArea,
  onTopic,
  onKind,
  onOpenCard,
  onClear,
  onClose,
}: {
  cards: VisualCard[];
  /** Peças da disciplina e do assunto escolhidos. */
  scope: VisualCard[];
  area: string;
  topic: string;
  topics: { id: string; title: string; count: number }[];
  hasGeneral: boolean;
  kind: FinderKind;
  fav: Set<string>;
  icons: Record<VisualKind, LucideIcon>;
  onArea: (id: string) => void;
  onTopic: (id: string) => void;
  onKind: (kind: FinderKind) => void;
  onOpenCard: (card: VisualCard) => void;
  onClear: () => void;
  onClose: () => void;
}) {
  const [query, setQuery] = React.useState("");
  const term = norm(query.trim());
  const byArea = React.useMemo(() => {
    const map = new Map<string, number>();
    for (const card of cards) map.set(card.area, (map.get(card.area) ?? 0) + 1);
    return map;
  }, [cards]);
  const byKind = React.useMemo(() => {
    const map = new Map<VisualKind, number>();
    for (const card of scope) map.set(card.kind, (map.get(card.kind) ?? 0) + 1);
    return map;
  }, [scope]);
  const found = term
    ? scope.filter((c) => norm(`${c.title} ${c.sub ?? ""} ${KIND[c.kind].label} ${AREA[c.area]?.label ?? ""}`).includes(term))
    : [];
  const favorites = scope.filter((c) => fav.has(c.id)).length;
  const current = area === "all" ? null : AREA[area];
  // Os atalhos para fora do acervo já abrem na disciplina escolhida.
  const linkSearch = (to: string) =>
    !current
      ? {}
      : to === "/dashboard/question-trainer"
        ? { subject: current.label }
        : to === "/dashboard/estudo-pc-acre"
          ? { area, topic: topic === "all" || topic === "__geral" ? undefined : topic }
          : {};

  return (
    <DialogContent className="mf" motion="instant">
      <header className="mf__head">
        <DialogTitle>Localizar material</DialogTitle>
        <DialogDescription className="sr-only">
          Escolha a disciplina e o formato, ou busque uma peça pelo nome.
        </DialogDescription>
        <label>
          <Search aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={current ? `Buscar em ${SHORT[area] ?? current.label}` : "Buscar assunto, peça ou formato"}
            aria-label="Buscar material"
          />
        </label>
      </header>

      <div className="mf__areas" role="group" aria-label="Disciplina">
        <button type="button" aria-pressed={area === "all"} onClick={() => onArea("all")}>
          Todas <small>{cards.length}</small>
        </button>
        {VISUAL_AREAS.map((a) => (
          <button
            key={a.id}
            type="button"
            title={a.label}
            aria-pressed={area === a.id}
            disabled={!byArea.get(a.id)}
            onClick={() => onArea(area === a.id ? "all" : a.id)}
          >
            {SHORT[a.id] ?? a.label} <small>{byArea.get(a.id) ?? 0}</small>
          </button>
        ))}
      </div>

      {term ? (
        <div className="mf__results">
          <p role="status">
            {found.length
              ? `${found.length} ${found.length === 1 ? "peça encontrada" : "peças encontradas"}${found.length > MAX_RESULTS ? `. Mostrando ${MAX_RESULTS}; escreva mais para afinar.` : ""}`
              : "Nenhuma peça com esse nome."}
            {!found.length && current && (
              <button type="button" onClick={() => onArea("all")}>Buscar em todas as disciplinas</button>
            )}
          </p>
          <ul>
            {found.slice(0, MAX_RESULTS).map((card) => {
              const Icon = icons[card.kind];
              return (
                <li key={card.id}>
                  <button type="button" onClick={() => onOpenCard(card)}>
                    <Icon aria-hidden="true" />
                    <span>
                      <b>{card.title}</b>
                      <small>{KIND[card.kind].label}, {SHORT[card.area] ?? AREA[card.area]?.label}</small>
                    </span>
                    <ArrowRight aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : (
        <div className="mf__stages">
          {STAGES.map((stage) => (
            <section key={stage.label} aria-label={stage.label}>
              <h3>{stage.label}</h3>
              <ul>
                {stage.kinds.map((id) => {
                  const Icon = icons[id];
                  const count = byKind.get(id) ?? 0;
                  return (
                    <li key={id}>
                      <button type="button" title={KIND[id].hint} aria-pressed={kind === id} disabled={!count} onClick={() => onKind(id)}>
                        <Icon aria-hidden="true" />
                        <span>{KIND[id].label}</span>
                        <small>{count}</small>
                      </button>
                    </li>
                  );
                })}
                {LINKS[stage.label]?.map(({ to, label, icon: Icon }) => (
                  <li key={to}>
                    <Link to={to} search={linkSearch(to) as never} onClick={onClose}>
                      <Icon aria-hidden="true" />
                      <span>{label}</span>
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      <footer className="mf__foot">
        {current ? (
            <select aria-label="Assunto do edital" value={topic} onChange={(e) => onTopic(e.target.value)}>
              <option value="all">Todos os assuntos</option>
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title} ({t.count})
                </option>
              ))}
              {hasGeneral && <option value="__geral">Visão geral da disciplina</option>}
            </select>
        ) : null}
        <button type="button" disabled={!favorites} aria-pressed={kind === "fav"} onClick={() => onKind("fav")}>
          <Star aria-hidden="true" /> Favoritos <small>{favorites}</small>
        </button>
        <span />
        {(area !== "all" || kind !== "all") && (
          <button type="button" onClick={onClear}>Limpar</button>
        )}
        <button type="button" className="mf__go" onClick={() => onKind("all")}>
          Ver {scope.length === 1 ? "a peça" : `as ${scope.length} peças`}
        </button>
      </footer>
    </DialogContent>
  );
}
