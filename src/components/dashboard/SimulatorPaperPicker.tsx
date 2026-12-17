import { useMemo, useState } from "react";
import { simulatorPapers, type SimulatorQuestion } from "@/lib/simulatorSession";
import { examCoverage } from "@/lib/examCoverage";
import { Play, Search } from "lucide-react";
export function SimulatorPaperPicker({
  catalog,
  selected,
  onSelect,
}: {
  catalog: SimulatorQuestion[];
  selected: string;
  onSelect: (key: string) => void;
}) {
  const [query, setQuery] = useState("");
  const papers = useMemo(() => simulatorPapers(catalog), [catalog]);
  const fold = (s: string) =>
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  const words = fold(query).trim().split(/\s+/).filter(Boolean);
  const visible = papers.filter((p) => words.every((w) => fold(p.title).includes(w)));
  return (
    <section aria-label="Provas cadastradas" className="smx-papers">
      <div className="smx-papers__bar">
        <label className="smx-search" htmlFor="simulator-paper-search">
          <Search aria-hidden="true" />
          <span className="sr-only">Buscar prova por concurso, cargo, banca ou ano</span>
          <input
            id="simulator-paper-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por concurso, cargo, banca ou ano"
          />
        </label>
        <span role="status" className="smx-papers__count">{visible.length} provas</span>
      </div>
      <ul className="smx-papers__list">
        {visible.map((p) => {
          const subjects = new Set(p.questions.map((q) => q.subject)).size;
          const coverage = examCoverage(p.question, p.questions.length);
          return (
            <li key={p.key}>
              <button
                type="button"
                aria-pressed={selected === p.key}
                onClick={() => onSelect(p.key)}
                className="smx-paper"
              >
                <span className="smx-paper__txt">
                  <b>{p.question.contest}</b>
                  <small>{p.question.career} · {p.question.year}{coverage ? ` · ${coverage}` : ""}</small>
                </span>
                <span className="smx-paper__meta"><b>{p.questions.length}</b> questões · {subjects} {subjects === 1 ? "disciplina" : "disciplinas"}</span>
                <Play className="smx-paper__go" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>
      {!visible.length && (
        <p className="smx-empty">Nenhuma prova corresponde à busca. Tente outros termos ou crie um simulado personalizado.</p>
      )}
    </section>
  );
}
