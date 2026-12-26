import * as React from "react";
import { Archive, BarChart3, Building2, ChevronDown, Cpu, Database, Gavel, Landmark, Languages, LayoutGrid, MapPin, Scale, Shield, ShieldCheck, Sigma, Wallet, type LucideIcon } from "lucide-react";
import { VISUAL_AREAS, type VisualCard } from "@/data/visualCards";
import { ESTUDO_PCAC_INDEX } from "@/data/estudoPcAcIndex";
import { visualCatalog } from "@/lib/visualCatalog";

/** Cor (matiz e força) e ícone de cada disciplina. Vizinhas no menu nunca têm matizes próximos. */
const LOOK: Record<string, { hue: number; chroma?: number; icon: LucideIcon }> = {
  port: { hue: 255, icon: Languages }, rl: { hue: 305, icon: Sigma }, info: { hue: 200, icon: Cpu }, acre: { hue: 145, icon: MapPin },
  const: { hue: 25, icon: Landmark }, dadm: { hue: 60, icon: Building2 }, penal: { hue: 350, icon: Gavel }, leginst: { hue: 95, icon: Shield },
  contabilidade: { hue: 165, icon: Wallet }, estatistica: { hue: 280, icon: BarChart3 }, arquivologia: { hue: 48, chroma: 0.065, icon: Archive },
  ti: { hue: 225, icon: ShieldCheck }, analise: { hue: 120, icon: Database }, adm: { hue: 330, chroma: 0.09, icon: Scale },
};
export const subjectLook = (area: string) => {
  const look = LOOK[area];
  return look && { Icon: look.icon, style: { "--sh": look.hue, "--sc": look.chroma ?? 0.12 } as React.CSSProperties };
};
const NONE: ReadonlySet<string> = new Set();

/** Menu do acervo em três níveis: bloco do edital, disciplina com a sua cor e conteúdos em ramos. */
export function VisualNav({ groups, blockOf, cards, area, topic, isSeen, onArea, onTopic }: {
  groups: readonly { id: string; label: string }[]; blockOf: (area: string) => string; cards: readonly VisualCard[]; area: string; topic: string;
  isSeen: (card: VisualCard) => boolean; onArea: (area: string) => void; onTopic: (area: string, topic: string) => void;
}) {
  const [open, setOpen] = React.useState<ReadonlySet<string>>(() => new Set([area]));
  const activeRef = React.useRef<HTMLButtonElement>(null);
  // A disciplina escolhida por busca, link ou peça também abre os seus ramos.
  React.useEffect(() => {
    setOpen(new Set([area]));
    const frame = requestAnimationFrame(() => activeRef.current?.scrollIntoView({ block: "nearest" }));
    return () => cancelAnimationFrame(frame);
  }, [area]);
  const subjects = React.useMemo(() => VISUAL_AREAS.map((a) => {
    const own = cards.filter((c) => c.area === a.id);
    const tree = visualCatalog(own, ESTUDO_PCAC_INDEX[a.id] ?? [], "all", NONE);
    const branches = [...tree.topics.filter((t) => t.count > 0), ...(tree.general ? [{ id: "__geral", title: "Visão geral", count: tree.general }] : [])];
    return { ...a, own, branches, known: new Set(tree.topics.map((t) => t.id)) };
  }), [cards]);
  const toggle = (id: string) => setOpen((prev) => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });
  return (
    <>
      <button type="button" className="ev-all" aria-current={area === "all" || undefined} onClick={() => onArea("all")}><i aria-hidden="true"><LayoutGrid /></i><span>Todas as disciplinas</span><small>{cards.length}</small></button>
      {groups.map((group) => {
        const list = subjects.filter((a) => blockOf(a.id) === group.id && a.own.length > 0);
        if (!list.length) return null;
        return (
          <section key={group.id} aria-label={group.label}>
            <h2>{group.label}</h2>
            {list.map((a) => {
              const on = area === a.id, expanded = open.has(a.id), look = subjectLook(a.id), Icon = look?.Icon ?? LayoutGrid;
              return (
                <div key={a.id} className="ev-subject" style={look?.style} data-on={on || undefined} data-open={expanded || undefined}>
                  <div className="ev-subject__row">
                    <button ref={on ? activeRef : undefined} type="button" className="ev-area" aria-current={(on && topic === "all") || undefined} onClick={() => { if (on && topic === "all") toggle(a.id); else { setOpen(new Set([a.id])); onArea(a.id); } }}>
                      <i aria-hidden="true"><Icon /></i><span>{a.label}</span><small>{a.own.length}</small>
                    </button>
                    {a.branches.length > 0 && <button type="button" className="ev-fold" aria-expanded={expanded} aria-controls={`ev-ramo-${a.id}`} aria-label={`${expanded ? "Fechar" : "Abrir"} os conteúdos de ${a.label}`} onClick={() => toggle(a.id)}><ChevronDown aria-hidden="true" /></button>}
                  </div>
                  {expanded && a.branches.length > 0 && (
                    <ul id={`ev-ramo-${a.id}`} className="ev-topics" aria-label={`Conteúdos de ${a.label}`}>
                      {a.branches.map((t) => {
                        const pressed = on && topic === t.id;
                        const seen = a.own.filter((c) => (c.topic && a.known.has(c.topic) ? c.topic : "__geral") === t.id && isSeen(c)).length;
                        return (
                          <li key={t.id} data-on={pressed || undefined}>
                            <button type="button" aria-pressed={pressed} title={seen ? `${seen} de ${t.count} já vistas` : undefined} onClick={() => (pressed ? onArea(a.id) : onTopic(a.id, t.id))}>
                              <span>{t.title}</span><small data-seen={seen > 0 || undefined}>{seen ? `${seen}/${t.count}` : t.count}</small>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </section>
        );
      })}
    </>
  );
}
