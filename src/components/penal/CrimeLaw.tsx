import { Link } from "@tanstack/react-router";
import { BookOpenText, ChevronRight, ExternalLink } from "lucide-react";
import { GlossaryText, TermTip } from "@/components/library/GlossaryText";
import { useCrimeReading } from "@/components/penal/CrimeGuide";
import { RefLink } from "@/components/penal/RefLink";
import { legalLibraryEntry } from "@/lib/legalLibrary";
import { linkedLaws, type CaseResult } from "@/lib/penalCase";

/** Texto do artigo do crime, o que ele permite ou veda e as leis que caem junto. */
export function CrimeLaw({ crimeId, r }: { crimeId: string; r: CaseResult }) {
  const { target, text, waiting, explanation } = useCrimeReading(crimeId);
  const laws = linkedLaws(crimeId, r.special);
  return (
    <div className="pn-law">
      <article>
        <h3>Texto da lei</h3>
        {!target ? <p>Pena digitada à mão: escolha um crime da lista para ler o artigo.</p>
          : waiting ? <div className="lx-wait" role="status" aria-label="Buscando o texto do artigo">{Array.from({ length: 5 }, (_, i) => <i key={i} />)}</div>
            : text ? <blockquote><GlossaryText discipline="Direito Penal" text={text} /></blockquote>
              : <p>O texto deste artigo está no percurso da lei.</p>}
        {explanation && <><h3>Em palavras simples</h3><p className="pn-law__plain"><GlossaryText discipline="Direito Penal" text={explanation.simples} /></p></>}
        {target && <p className="lx-acts"><RefLink to={target}><BookOpenText aria-hidden="true" /> Estudar {target.label.split(",").slice(0, 2).join(",")}</RefLink><a href={legalLibraryEntry(target.slug)?.source_url} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden="true" /> Texto oficial</a></p>}
      </article>
      <aside>
        <h3>Regras deste crime</h3>
        <p><GlossaryText discipline="Direito Penal" text={r.policy.classificationNote} /></p>
        <ul className="pn-rules">{r.policy.rules.map((x) => <li key={x.title} data-s={x.state} title={x.explanation}><b><TermTip term={x.title === "Substituição" ? "penas restritivas de direitos" : x.title === "Livramento" ? "livramento condicional" : x.title}>{x.title}</TermTip></b><span>{x.label}</span><small>{x.reference}</small></li>)}</ul>
        {laws.length > 0 && <><h3>Cai junto na prova</h3><ul className="pn-links">{laws.map((l) => <li key={l.label}><RefLink to={l}><span><b>{l.label}</b><small>{l.why}</small></span><ChevronRight aria-hidden="true" /></RefLink></li>)}</ul></>}
        <ul className="pn-links">
          <li><Link to="/dashboard/leis"><span><b>Leis especiais</b><small>todas as leis penais da plataforma</small></span><ChevronRight aria-hidden="true" /></Link></li>
        </ul>
      </aside>
    </div>
  );
}
