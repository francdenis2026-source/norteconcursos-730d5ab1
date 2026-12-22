import * as React from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Search, X } from "lucide-react";
import { RailHead } from "@/components/library/RailHead";
import { percent } from "@/lib/examFocus";
import "@/styles/exam-board.css";

const TABS = [
  { to: "/dashboard/mapa-idecan", label: "Mapa da prova" },
  { to: "/dashboard/inteligencia-idecan", label: "O que a banca cobra" },
  { to: "/dashboard/cruzamento-provas-pc-2026", label: "Provas de 2026" },
] as const;

/** As três leituras da mesma prova, na mesma janela. */
export function ExamTabs({ active }: { active: 0 | 1 | 2 }) {
  return (
    <nav className="lx-tabs" aria-label="Prova e banca">
      {TABS.map((tab, i) => (
        <Link key={tab.to} to={tab.to} preload="intent" aria-current={i === active ? "page" : undefined}>
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}

export interface RailItem {
  id: string;
  name: string;
  /** Tamanho da barra, de 0 a 1. */
  bar: number;
  value: string;
  unit?: string;
  note?: string;
}

export interface RailGroup {
  title?: string;
  bloco?: string;
  note?: string;
  items: RailItem[];
}

/** Lista de disciplinas à esquerda: escolher uma muda todo o resto da janela. */
export function DisciplineRail({ title, groups, active, onPick, mini, onToggle, footer }: {
  title: string;
  groups: RailGroup[];
  active: string | null;
  onPick: (id: string) => void;
  mini: boolean;
  onToggle: () => void;
  footer?: React.ReactNode;
}) {
  return (
    <aside className="lx-rail" aria-label={title}>
      <RailHead title={title} mini={mini} onToggle={onToggle} />
      <div className="lx-rail__scroll">
        {groups.map((group, i) => (
          <section key={group.title ?? i} data-bloco={group.bloco}>
            {group.title && (
              <h3 className="eb-group">
                <span>{group.title}</span>
                <small>{group.note}</small>
              </h3>
            )}
            <ul>
              {group.items.map((item) => (
                <li key={item.id}>
                  <button type="button" className="eb-item" aria-current={active === item.id ? "true" : undefined} title={item.name} onClick={() => onPick(item.id)}>
                    <span>{item.name}</span>
                    <em>
                      {item.value}
                      {item.unit && <small> {item.unit}</small>}
                    </em>
                    <i aria-hidden="true">
                      <u style={{ width: `${Math.max(1, item.bar * 100)}%` }} />
                    </i>
                    {item.note && <small className="eb-item__note">{item.note}</small>}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {footer && <footer>{footer}</footer>}
    </aside>
  );
}

export interface Column {
  key: string;
  top: string;
  bottom: string;
  /** Texto completo lido ao apontar ou focar a coluna. */
  full: string;
  share: number;
  items: number;
  total: number;
  highlight?: boolean;
}

/** Quanto a disciplina pesou em cada prova, com a média tracejada. Clicar numa coluna filtra a lista de assuntos. */
export function ExamColumns({ title, columns, average, active, onPick, legend }: {
  title: string;
  columns: Column[];
  average: number;
  active: string | null;
  onPick: (key: string | null) => void;
  legend?: React.ReactNode;
}) {
  const [over, setOver] = React.useState<string | null>(null);
  const max = Math.max(0.01, average, ...columns.map((c) => c.share));
  const shown = columns.find((c) => c.key === (over ?? active));
  return (
    <section className="eb-chart" aria-label={title}>
      <header>
        <h3>{title}</h3>
        <p aria-live="polite">
          {shown ? (
            <>
              <b>{shown.full}</b>: {shown.items} de {shown.total} questões, {percent(shown.share)} da prova
            </>
          ) : (
            legend ?? "Aponte para uma prova para ler os números. Clique para ver só os assuntos dela."
          )}
        </p>
      </header>
      <div className="eb-cols" role="group" aria-label="Provas">
        {columns.map((c) => (
          <button
            key={c.key}
            type="button"
            aria-pressed={active === c.key}
            aria-label={`${c.full}: ${c.items} de ${c.total} questões, ${percent(c.share)}`}
            data-hot={c.highlight || undefined}
            onMouseEnter={() => setOver(c.key)}
            onMouseLeave={() => setOver(null)}
            onFocus={() => setOver(c.key)}
            onBlur={() => setOver(null)}
            onClick={() => onPick(active === c.key ? null : c.key)}
          >
            <span className="eb-cols__plot">
              <b>{c.items ? percent(c.share) : "0"}</b>
              <i style={{ height: `${(c.share / max) * 100}%` }} />
            </span>
            <span className="eb-cols__name">{c.top}</span>
            <small>{c.bottom}</small>
          </button>
        ))}
        {columns.length > 1 && average > 0 && (
          <span className="eb-average" style={{ "--at": average / max } as React.CSSProperties} aria-hidden="true">
            <em>média {percent(average)}</em>
          </span>
        )}
      </div>
    </section>
  );
}

export interface TopicLine {
  key: string;
  name: string;
  bar: number;
  value: string;
  note: string;
  tag?: string | undefined;
  actions?: React.ReactNode;
  detail?: React.ReactNode;
}

/** Assuntos em linhas: nome, barra, número e o que fazer com ele. */
export function TopicLines({ lines, empty }: { lines: TopicLine[]; empty: string }) {
  const [open, setOpen] = React.useState<string | null>(null);
  if (!lines.length) return <p className="eb-empty">{empty}</p>;
  return (
    <ol className="eb-topics">
      {lines.map((line) => {
        const text = (
          <>
            <span className="eb-topics__name">
              <b>{line.name}</b>
              {line.tag && <mark>{line.tag}</mark>}
              <small>{line.note}</small>
            </span>
            <i aria-hidden="true">
              <u style={{ width: `${Math.max(1, line.bar * 100)}%` }} />
            </i>
            <em>{line.value}</em>
          </>
        );
        return (
          <li key={line.key} data-open={open === line.key || undefined}>
            {line.detail ? (
              <button type="button" className="eb-topics__row" aria-expanded={open === line.key} onClick={() => setOpen(open === line.key ? null : line.key)}>
                {text}
                <ChevronDown aria-hidden="true" />
              </button>
            ) : (
              <div className="eb-topics__row">{text}</div>
            )}
            <span className="eb-topics__acts">{line.actions}</span>
            {open === line.key && line.detail && <div className="eb-topics__detail">{line.detail}</div>}
          </li>
        );
      })}
    </ol>
  );
}

export function Finder({ value, onChange, placeholder }: { value: string; onChange: (value: string) => void; placeholder: string }) {
  return (
    <div className="lx-find">
      <Search aria-hidden="true" />
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} aria-label={placeholder} placeholder={placeholder} />
      {value && (
        <button type="button" aria-label="Limpar busca" onClick={() => onChange("")}>
          <X aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
