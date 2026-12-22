import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CONTRAN_GUIDES } from "@/data/contranGuides";
import { contranInScope, currentContranGuides } from "@/lib/contranStudy";
import type { LibraryArea } from "@/lib/libraryOrganization";

/** Resoluções vigentes do CONTRAN: cada linha abre a resolução na área de trânsito. */
export function ContranLibraryLink({ area, discipline, contest, topic, query }: {
  area: LibraryArea; discipline: string; contest: string; topic: string; query: string;
}) {
  if (!contranInScope({ area, discipline, contest, topic })) return null;
  const matches = currentContranGuides(CONTRAN_GUIDES, query);
  if (!matches.length) return null;
  return (
    <section className="lx-panel" aria-label="Trânsito: resoluções do CONTRAN">
      <header className="lx-panel__head">
        <div>
          <h2>Resoluções do CONTRAN</h2>
          <p>{matches.length} vigentes, com pontos-chave, casos resolvidos e link para o texto oficial.</p>
        </div>
        <Link to="/dashboard/ctb" search={{ tab: "resolucoes", q: query || undefined }} className="lx-go">
          Estudar resoluções <ArrowRight aria-hidden="true" />
        </Link>
      </header>
      <ul className="lx-guides">
        {matches.map((guide) => (
          <li key={`${guide.number}-${guide.year}`}>
            <Link to="/dashboard/ctb" search={{ tab: "resolucoes", q: String(guide.number) }}>
              <b>{guide.title}</b>
              <small>Resolução {guide.number.toLocaleString("pt-BR")}/{guide.year}</small>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
