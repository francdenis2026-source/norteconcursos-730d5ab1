import { useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Printer } from "lucide-react";
import { PublicPage, useViews } from "@/components/landing/PublicPage";
import "@/styles/areas-publicas.css";

export type Clause = { id: string; label: string; title: string; body: ReactNode };

/** Documento público: índice ao lado e uma seção por vez. A impressão sai com o texto inteiro. */
export function LegalDocument({
  page,
  title,
  lead,
  updated: [iso, date],
  image,
  clauses,
  action,
}: {
  page: "/terms" | "/privacy";
  title: string;
  lead: string;
  updated: [iso: string, date: string];
  image: string;
  clauses: Clause[];
  action?: ReactNode;
}) {
  const [view, setView] = useViews(clauses.map((clause) => clause.id));
  const reader = useRef<HTMLDivElement>(null);
  const index = clauses.findIndex((clause) => clause.id === view);
  const previous = clauses[index - 1];
  const next = clauses[index + 1];
  const open = (id: string) => {
    setView(id);
    reader.current?.scrollTo({ top: 0 });
  };
  return (
    <PublicPage page={page} name="doc">
      <aside className="ap-doc__side">
        <header>
          <h1>{title}</h1>
          <p>{lead}</p>
        </header>
        <nav aria-label={`Seções de ${title}`}>
          <ol>
            {clauses.map((clause, i) => (
              <li key={clause.id}>
                <button
                  type="button"
                  aria-current={clause.id === view ? "true" : undefined}
                  aria-controls="secao"
                  onClick={() => open(clause.id)}
                >
                  <i aria-hidden="true">{i + 1}</i> {clause.label}
                </button>
              </li>
            ))}
          </ol>
        </nav>
        <footer>
          {action}
          <button type="button" className="nh-btn" onClick={() => window.print()}>
            <Printer aria-hidden="true" /> Imprimir
          </button>
          <p>
            Atualizado em <time dateTime={iso}>{date}</time>
          </p>
        </footer>
      </aside>

      <div className="ap-doc__reader">
        <div id="secao" className="ap-doc__text" ref={reader} aria-live="polite">
          {clauses.map((clause, i) => (
            <section key={clause.id} data-active={clause.id === view || undefined}>
              <h2>
                {i + 1}. {clause.title}
              </h2>
              {clause.body}
            </section>
          ))}
        </div>
        <div className="ap-doc__steps">
          <button type="button" className="nh-btn" disabled={!previous} onClick={() => previous && open(previous.id)}>
            <ArrowLeft aria-hidden="true" /> Anterior
          </button>
          <span>
            Seção {index + 1} de {clauses.length}
          </span>
          <button type="button" className="nh-btn" disabled={!next} onClick={() => next && open(next.id)}>
            Próxima <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="ap-doc__art" data-page={page.slice(1)} aria-hidden="true">
        <img src={image} alt="" decoding="async" />
      </div>
    </PublicPage>
  );
}
