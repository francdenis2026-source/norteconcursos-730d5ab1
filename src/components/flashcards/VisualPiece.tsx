import { Check, Star, Trash2, type LucideIcon } from "lucide-react";
import type { VisualCard } from "@/data/visualCards";
import { stageOf } from "@/lib/visualCatalog";

const MAX = 4;
/** "III — Polícia federal: texto" vira "Polícia federal": a numeração sozinha não diz nada. */
const topicOf = (text: string) => text.split(/\s*[:—]\s/).find((part) => part.length > 4) ?? text;
/** Amostra do conteúdo da peça, no desenho do próprio formato, no lugar de uma capa igual para todas. */
function Sample({ card }: { card: VisualCard }) {
  const blocks = card.body ?? [];
  if (card.kind === "mnemonico") {
    const word = blocks.map((b) => b.h?.match(/^([A-ZÀ-Þ]{2,8})(?![\wÀ-ÿ])/)?.[1]).find(Boolean);
    if (word) return <><span className="ev-letters">{[...word].map((c, i) => <b key={i}>{c}</b>)}</span><p>{card.caption ?? ""}</p></>;
  }
  const checks = blocks.flatMap((b) => b.check ?? []);
  if (checks.length) return <ul data-list="check">{checks.slice(0, MAX).map((t) => <li key={t}>{t}</li>)}</ul>;
  const steps = blocks.flatMap((b) => b.steps ?? []);
  if (steps.length && (card.kind === "fluxograma" || card.kind === "linha")) return <ul data-list="steps">{steps.slice(0, MAX).map((t) => <li key={t}>{t.replace(/^\d+[.)]\s+/, "")}</li>)}</ul>;
  const items = blocks.flatMap((b) => b.items ?? []);
  if (items.length > 1 && card.kind === "esquema") return <ul data-list="map">{items.slice(0, MAX).map((t) => <li key={t}>{topicOf(t)}</li>)}</ul>;
  const table = blocks.find((b) => b.table)?.table;
  if (table) return <ul data-list="map">{table.rows.slice(0, MAX).map((r) => <li key={r.join("|")}>{r[0]}</li>)}</ul>;
  const question = blocks.flatMap((b) => b.qa ?? [])[0]?.q;
  return <p data-lead>{card.caption ?? question ?? blocks[0]?.p ?? items[0] ?? card.alt}</p>;
}

export function VisualPiece({ card, icon: Icon, kindLabel, detail, fav, seen, onFav, onOpen, onRemove }: {
  card: VisualCard; icon: LucideIcon; kindLabel: string; detail: string | undefined;
  fav: boolean; seen: boolean; onFav: () => void; onOpen: () => void; onRemove: () => void;
}) {
  return (
    <article className="ev-piece" data-stage={stageOf(card.kind)} data-seen={seen || undefined}>
      <button type="button" className="ev-piece__open" onClick={onOpen} title={card.title} aria-label={`Abrir ${kindLabel}: ${card.title}${seen ? " (já visto)" : ""}`}>
        <span className="ev-face" data-image={card.image ? "" : undefined} aria-hidden="true">
          {card.image ? <img src={card.image} alt="" loading="lazy" decoding="async" /> : <Sample card={card} />}
          <span className="ev-kind"><Icon />{kindLabel}</span>
          {seen && <span className="ev-seen"><Check />Visto</span>}
        </span>
        <span className="ev-name"><strong>{card.title}</strong>{detail && <small>{detail}</small>}</span>
      </button>
      <button type="button" className="ev-fav" aria-pressed={fav} aria-label={fav ? `Tirar ${card.title} dos favoritos` : `Favoritar ${card.title}`} title={fav ? "Tirar dos favoritos" : "Favoritar"} onClick={onFav}><Star aria-hidden="true" /></button>
      <button type="button" className="ev-fav ev-remove" aria-label={`Excluir definitivamente ${card.title}`} title="Excluir definitivamente" onClick={onRemove}><Trash2 aria-hidden="true" /></button>
    </article>
  );
}
