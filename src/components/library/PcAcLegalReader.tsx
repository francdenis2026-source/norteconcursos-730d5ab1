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
  return <section className="pcac-law-reader" aria-label="Leitura jurídica para Oficial Investigador">
    <header>
      <BookOpen aria-hidden="true" size={22} />
      <div>
        <p className="pcac-law-kicker">PC-AC · Oficial Investigador</p>
        <h2>Leitura jurídica orientada</h2>
        <p>Normas do edital com explicações, exemplos e pontos de atenção.</p>
      </div>
    </header>
    {!fixedGroup && <nav className="pcac-law-groups" aria-label="Áreas jurídicas">
      {PCAC_READING_GROUPS.map(item => <button key={item.id} type="button" aria-pressed={group === item.id}
        onClick={() => changeGroup(item.id)}>{item.label}</button>)}
    </nav>}
    <div className="pcac-law-tabs" role="tablist" aria-label="Leis desta área">
      {laws.map((item, index) => <button key={item.id} id={id + "-tab-" + item.id} type="button"
        role="tab" aria-selected={law.id === item.id} aria-controls={id + "-panel"}
        tabIndex={law.id === item.id ? 0 : -1} onKeyDown={event => navigateTabs(event, index)}
        onClick={() => setLaw(item.id)}>{item.short}</button>)}
    </div>
    <div id={id + "-panel"} role="tabpanel" aria-labelledby={id + "-tab-" + law.id} className="pcac-law-panel" tabIndex={0}>
      <p className="pcac-law-kicker">{law.scope}</p>
      <h3>{law.name}</h3>
      <div className="pcac-law-links">
        <a href={law.source} target="_blank" rel="noreferrer">Texto na fonte oficial <ExternalLink size={14} aria-hidden="true" /></a>
        {law.update && <a href={law.update.url} target="_blank" rel="noreferrer">{law.update.label} <ExternalLink size={14} aria-hidden="true" /></a>}
        {law.course && <Link to="/dashboard/legal-course/$slug" params={{ slug: law.course }}>Leitura por artigo</Link>}
      </div>
      {law.exam && <aside className="pcac-law-evidence">
        <strong>Na prova da IDECAN</strong>
        <p>{law.exam.note} <a href={law.exam.url} target="_blank" rel="noreferrer">{law.exam.label} <ExternalLink size={13} aria-hidden="true" /></a></p>
      </aside>}
      <div className="pcac-law-points">
        {law.points.map(point => <article key={point.article}>
          <p className="pcac-law-kicker">{point.article}</p>
          <h4>{point.title}</h4>
          <p>{point.explanation}</p>
          <p className="pcac-law-example"><strong>Exemplo</strong> · {point.example}</p>
          <p className="pcac-law-caution"><strong>Atenção na prova</strong> · {point.caution}</p>
        </article>)}
      </div>
      <p className="pcac-law-foot">Guia de leitura. Consulte a redação integral na fonte oficial e as retificações do edital.</p>
    </div>
  </section>;
}
