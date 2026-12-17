import { Link } from "@tanstack/react-router";
import { BookOpen, CheckSquare, Download, FileText, Target } from "lucide-react";
import "@/styles/panorama-v2.css";
import { pcAcVerticalCargos } from "@/data/pcAcreVerticalizado";
import { pcAcrePriorities, type PcAcreRole } from "@/lib/pcAcreOutlook";

function PcAcreEditalResource() {
  return (
    <div className="pxo-edital">
      <FileText aria-hidden="true" />
      <div>
        <strong>Edital PC-AC 001/2026 explicado</strong>
        <small>IDECAN · 139 vagas em 6 cargos · publicado em 05/11/2026</small>
      </div>
      <Link to="/dashboard/pc-acre-edital" className="pxo-btn pxo-btn--gold">
        <CheckSquare aria-hidden="true" /> Edital verticalizado
      </Link>
      <a href="/media/editais/edital-pcac-001-2026-norte-concursos-v2.pdf" target="_blank" rel="noopener noreferrer" className="pxo-btn">
        <Download aria-hidden="true" /> Guia em PDF
      </a>
    </div>
  );
}

export function PcAcreStudyOutlook({
  role,
  onRoleChange,
}: {
  role: PcAcreRole;
  onRoleChange: (role: PcAcreRole) => void;
}) {
  const cargo = pcAcVerticalCargos.find((item) => item.id === role)!;
  const disciplineCount = cargo.blocks.reduce((total, block) => total + block.disciplines.length, 0);
  return (
    <section id="pc-acre" className="pxo" aria-labelledby="pc-acre-title">
      <PcAcreEditalResource />
      <div className="pxo-head">
        <h2 id="pc-acre-title">O que priorizar</h2>
        <div className="pxo-roles" role="group" aria-label="Cargo da PC do Acre">
          {pcAcVerticalCargos.map((item) => (
            <button key={item.id} type="button" aria-pressed={role === item.id} onClick={() => onRoleChange(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <dl className="pxo-stats" aria-live="polite">
        {[
          ["Vagas", cargo.vagas],
          ["Salário", cargo.salario],
          ["Disciplinas", disciplineCount],
        ].map(([label, value]) => (
          <div key={label}>
            <dd>{value}</dd>
            <dt>{label}</dt>
          </div>
        ))}
      </dl>
      <ol className="pxo-prio">
        {pcAcrePriorities[role].map((item, index) => (
          <li key={item.title}>
            <span>{index + 1}</span>
            <div>
              <b>{item.title}</b>
              <small>{item.task}</small>
            </div>
          </li>
        ))}
      </ol>
      <details className="pxo-fold">
        <summary>
          <BookOpen aria-hidden="true" /> Disciplinas de {cargo.label} <small>Anexo III, por bloco</small>
        </summary>
        <div className="pxo-blocks">
          {cargo.blocks.map((block) => (
            <div key={block.title}>
              <p>{block.title}</p>
              <ul>
                {block.disciplines.map((discipline) => (
                  <li key={discipline.id}>{discipline.name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </details>
      <p className="pxo-note">
        <Target aria-hidden="true" /> Vagas, salário e disciplinas vêm do Edital nº 001 SEAD/PCAC (DOE nº 14.388). A ordem das prioridades é editorial do Norte Concursos, a partir do peso das disciplinas; não é a ordem oficial da banca.
      </p>
    </section>
  );
}
