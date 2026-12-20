import { MaterialSignature } from "@/components/brand/MaterialSignature";
import { useId, useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import { BookOpen, ExternalLink } from "lucide-react";
import { PCAC_LEGAL_READING, PCAC_READING_GROUPS } from "@/data/pcAcLegalReading";
import "@/styles/pcac-legal-reader.css";

type Group = (typeof PCAC_READING_GROUPS)[number]["id"];

export function PcAcLegalReader({ group: fixedGroup }: { group?: Group }) {
  const id = useId();
  const [selectedGroup, setGroup] = useState<Group>("institucional");
  const [selectedLaw, setLaw] = useState("");
  const group = fixedGroup ?? selectedGroup;
  const laws = PCAC_LEGAL_READING.filter(law => law.group === group);
  const law = laws.find(item => item.id === selectedLaw) ?? laws[0]!;
  function changeGroup(next: Group) {
    setGroup(next);
    setLaw("");
  }
  function navigateTabs(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === "ArrowRight") next = (index + 1) % laws.length;
    else if (event.key === "ArrowLeft") next = (index + laws.length - 1) % laws.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = laws.length - 1;
    else return;
    event.preventDefault();
    setLaw(laws[next]!.id);
    document.getElementById(id + "-tab-" + laws[next]!.id)?.focus();
  }
  const [openAll, setOpenAll] = useState<boolean | null>(null);
  const counts = (g: Group) => PCAC_LEGAL_READING.filter((l) => l.group === g).length;
  const panel = <div id={id + "-panel"} role="tabpanel" aria-labelledby={id + "-tab-" + law.id} className="pcac-law-panel" tabIndex={0}>
      <header className="pcac-law-head">
        <div>
          <p className="pcac-law-kicker">{law.scope}</p>
          <h3>{law.name}</h3>
        </div>
        <div className="pcac-law-links">
          <a href={law.source} target="_blank" rel="noreferrer">Texto oficial <ExternalLink size={14} aria-hidden="true" /></a>
          {law.update && <a href={law.update.url} target="_blank" rel="noreferrer">{law.update.label} <ExternalLink size={14} aria-hidden="true" /></a>}
          {law.course && <Link to="/dashboard/legal-course/$slug" params={{ slug: law.course }}>Leitura por artigo</Link>}
          <button type="button" onClick={() => setOpenAll((v) => !(v ?? false))}>{openAll ? "Recolher tudo" : "Expandir tudo"}</button>
        </div>
      </header>
      {law.exam && <aside className="pcac-law-evidence">
        <strong>Na prova da IDECAN</strong>
        <p>{law.exam.note} <a href={law.exam.url} target="_blank" rel="noreferrer">{law.exam.label} <ExternalLink size={13} aria-hidden="true" /></a></p>
      </aside>}
      <div className="pcac-law-points">
        {law.points.map((point, i) => <details key={law.id + point.article} open={openAll ?? i === 0}>
          <summary><span className="pcac-law-kicker">{point.article}</span><span className="pcac-law-title">{point.title}</span></summary>
          <p>{point.explanation}</p>
          <p className="pcac-law-example"><strong>Exemplo</strong> · {point.example}</p>
          <p className="pcac-law-caution"><strong>Atenção na prova</strong> · {point.caution}</p>
        </details>)}
      </div>
      <p className="pcac-law-foot">Guia de leitura. Consulte a redação integral na fonte oficial e as retificações do edital.</p>
      <MaterialSignature />
    </div>;
  if (!fixedGroup) return <section className="pcac-law-reader pcac-law-reader--full" aria-label="Leitura jurídica para Oficial Investigador">
    <nav className="pcac-law-side" aria-label="Áreas jurídicas e leis">
      <header><BookOpen aria-hidden="true" size={18} /><div><strong>Leitura jurídica</strong><small>Normas do edital PC-AC</small></div></header>
      {PCAC_READING_GROUPS.map(item => <div key={item.id} className="pcac-law-side__group" data-open={group === item.id || undefined}>
        <button type="button" className="pcac-law-side__g" aria-expanded={group === item.id} onClick={() => { changeGroup(item.id); setOpenAll(null); }}>
          <span>{item.label}</span><small>{counts(item.id)}</small>
        </button>
        {group === item.id && <ul>
          {laws.map(l => <li key={l.id}><button type="button" id={id + "-tab-" + l.id} aria-current={law.id === l.id || undefined} onClick={() => { setLaw(l.id); setOpenAll(null); }}>
            <b>{l.short}</b><span>{l.name}</span>
          </button></li>)}
        </ul>}
      </div>)}
    </nav>
    {panel}
  </section>;
  return <section className="pcac-law-reader" aria-label="Leitura jurídica para Oficial Investigador">
    <div className="pcac-law-tabs" role="tablist" aria-label="Leis desta área">
      {laws.map((item, index) => <button key={item.id} id={id + "-tab-" + item.id} type="button"
        role="tab" aria-selected={law.id === item.id} aria-controls={id + "-panel"}
        tabIndex={law.id === item.id ? 0 : -1} onKeyDown={event => navigateTabs(event, index)}
        onClick={() => setLaw(item.id)}>{item.short}</button>)}
    </div>
    {panel}
  </section>;
}
