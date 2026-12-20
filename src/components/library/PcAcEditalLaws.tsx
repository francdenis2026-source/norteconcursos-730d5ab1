import { MaterialSignature } from "@/components/brand/MaterialSignature";
import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { BookOpen, ExternalLink, PanelLeftClose, PanelLeftOpen, Search, Target } from "lucide-react";
import { PCAC_CARGOS, PCAC_EDITAL_AREAS, PCAC_EDITAL_LAWS, type EditalLaw } from "@/data/pcacEditalLaws";
import { PCAC_LEGAL_READING, type ReadingLaw } from "@/data/pcAcLegalReading";
import { PCAC_LAW_GUIDES } from "@/data/pcacLawGuides";
import { useAuthStatus } from "@/hooks/useDashboard";
import { useLegalCourses } from "@/lib/legalCourses";
import { normalizeLibrarySearch } from "@/lib/librarySearch";
import { materialPracticeSearch } from "@/lib/materialPractice";
import { LawFullText } from "@/components/library/LawFullText";
import "@/styles/pcac-edital-laws.css";

type Cargo = (typeof PCAC_CARGOS)[number] | "todos";
const numOf = (label: string) => label.match(/\d[\d.]*\/\d{4}/)?.[0]?.split("/")[0] ?? "";
const guideFor = (law: EditalLaw): Pick<ReadingLaw, "points" | "course" | "exam" | "update"> | undefined => {
  const n = numOf(law.label);
  const reading = PCAC_LEGAL_READING.find((r) =>
    n ? r.short.includes(n) && r.short.includes(law.label.slice(-4)) : r.short === law.label,
  );
  if (reading) return reading;
  const points = PCAC_LAW_GUIDES[law.label];
  return points ? { points } : undefined;
};

/** Todas as leis cobradas no edital PC-AC, por área e por cargo, com texto integral, leitura por artigo e guia de estudo. */
export function PcAcEditalLaws() {
  const { user } = useAuthStatus();
  const courses = useLegalCourses(user?.id !== "demo-user" ? user?.id : undefined);
  const [cargo, setCargo] = useState<Cargo>("Investigador");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState("");
  const [nav, setNav] = useState(true);
  const [openAll, setOpenAll] = useState<boolean | null>(null);
  const [tab, setTab] = useState<"guia" | "texto">("guia");

  const laws = useMemo(() => {
    const term = normalizeLibrarySearch(q);
    return PCAC_EDITAL_LAWS.filter((l) => cargo === "todos" || l.items.some((i) => i.cargo === cargo)).filter(
      (l) => !term || normalizeLibrarySearch(`${l.label} ${l.nick} ${l.ementa}`).includes(term),
    );
  }, [cargo, q]);
  const law = laws.find((l) => l.id === sel) ?? laws[0];
  const guide = law ? guideFor(law) : undefined;
  const course = useMemo(() => {
    if (!law) return undefined;
    if (guide?.course) return guide.course;
    const n = numOf(law.label);
    const hit = courses.data?.find((c) => (n ? c.title.includes(n) && c.title.includes(law.label.slice(-4)) : c.title.includes(law.label)));
    return hit?.slug;
  }, [courses.data, law, guide]);
  const items = law ? law.items.filter((i) => cargo === "todos" || i.cargo === cargo) : [];
  const cargos = law ? [...new Set(law.items.map((i) => i.cargo))] : [];

  return (
    <section className={`pel${nav ? "" : " pel--closed"}`} aria-label="Leis do edital PC-AC">
      <nav className="pel-nav" aria-label="Leis por área" hidden={!nav}>
        <header>
          <BookOpen aria-hidden />
          <div>
            <strong>Leis do edital PC-AC</strong>
            <small>{laws.length} {laws.length === 1 ? "lei" : "leis"} {cargo === "todos" ? "em todos os cargos" : `para ${cargo}`}</small>
          </div>
        </header>
        {cargo !== "todos" && (
          <button type="button" className="pel-all" onClick={() => { setCargo("todos"); setSel(""); }}>
            Ver as {PCAC_EDITAL_LAWS.length} leis de todos os cargos
          </button>
        )}
        <label className="pel-select">
          <span>Cargo</span>
          <select value={cargo} onChange={(e) => { setCargo(e.target.value as Cargo); setSel(""); }}>
            {PCAC_CARGOS.map((c) => <option key={c} value={c}>{c}</option>)}
            <option value="todos">Todos os cargos</option>
          </select>
        </label>
        <label className="pel-search">
          <Search aria-hidden />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Número, nome ou assunto" aria-label="Buscar lei" />
        </label>
        <div className="pel-list">
          {PCAC_EDITAL_AREAS.map((a) => {
            const list = laws.filter((l) => l.area === a.id);
            if (!list.length) return null;
            return (
              <details key={a.id} className="pel-area" open={!!q || list.some((l) => l.id === law?.id) || a.id === "institucional"}>
                <summary><span>{a.label}</span><small>{list.length}</small></summary>
                {list.map((l) => (
                  <button key={l.id} type="button" aria-current={l.id === law?.id || undefined} onClick={() => { setSel(l.id); setOpenAll(null); }}>
                    <b>{l.label}</b>
                    {l.nick && <span>{l.nick}</span>}
                    {guideFor(l) && <i title="Tem guia de estudo">guia</i>}
                  </button>
                ))}
              </details>
            );
          })}
          {!laws.length && <p className="pel-empty">Nenhuma lei encontrada.</p>}
        </div>
      </nav>

      <article className="pel-main">
        {law ? (
          <>
            <header className="pel-head">
              <button type="button" className="pel-navbtn" aria-expanded={nav} onClick={() => setNav(!nav)} title={nav ? "Recolher a lista de leis" : "Mostrar a lista de leis"}>
                {nav ? <PanelLeftClose aria-hidden /> : <PanelLeftOpen aria-hidden />}
              </button>
              <div className="pel-title">
                <small>{PCAC_EDITAL_AREAS.find((a) => a.id === law.area)?.label}{law.estadual ? " · lei estadual" : ""}</small>
                <h3>{law.label}{law.nick ? ` · ${law.nick}` : ""}</h3>
              </div>
              <div className="pel-links">
                {law.url && <a href={law.url} target="_blank" rel="noreferrer" className="pel-btn pel-btn--gold"><ExternalLink aria-hidden /> Lei na íntegra</a>}
                {course && <Link to="/dashboard/legal-course/$slug" params={{ slug: course }} className="pel-btn"><BookOpen aria-hidden /> Leitura por artigo</Link>}
                {course && <Link to="/dashboard/question-trainer" search={materialPracticeSearch({ law: course })} className="pel-btn"><Target aria-hidden /> Questões</Link>}
              </div>
            </header>
            {law.ementa && <p className="pel-ementa">{law.ementa}</p>}
            <div className="pel-chips" aria-label="Cargos que cobram esta lei">
              {cargos.map((c) => <span key={c} data-on={c === cargo || undefined}>{c}</span>)}
            </div>

            <div className="pel-tabs" role="tablist" aria-label="Conteúdo da lei">
              <button type="button" role="tab" aria-selected={tab === "guia"} onClick={() => setTab("guia")}>Edital e guia</button>
              <button type="button" role="tab" aria-selected={tab === "texto"} onClick={() => setTab("texto")}>Texto da lei</button>
            </div>

            {tab === "texto" ? <LawFullText lawId={law.id} sourceUrl={law.url} /> : <>
            <details className="pel-fold" open>
              <summary>O que o edital cobra <small>{items.length} {items.length === 1 ? "item" : "itens"}</small></summary>
              <ul className="pel-items">
                {items.map((i) => (
                  <li key={`${i.cargo}-${i.discipline}-${i.item}`}>
                    <small>{i.cargo} · {i.discipline} · item {i.item}</small>
                    <p>{i.text}</p>
                  </li>
                ))}
              </ul>
            </details>

            {guide ? (
              <section className="pel-guide" aria-label="Guia de estudo">
                <div className="pel-guide__head">
                  <strong>Guia de estudo</strong>
                  <button type="button" onClick={() => setOpenAll((v) => !(v ?? false))}>{openAll ? "Recolher tudo" : "Expandir tudo"}</button>
                </div>
                {guide.exam && (
                  <p className="pel-exam"><b>Na prova da IDECAN:</b> {guide.exam.note} <a href={guide.exam.url} target="_blank" rel="noreferrer">{guide.exam.label}</a></p>
                )}
                {guide.update && <p className="pel-exam"><b>Atualização:</b> <a href={guide.update.url} target="_blank" rel="noreferrer">{guide.update.label}</a></p>}
                {guide.points.map((p, i) => (
                  <details key={p.article} className="pel-point" open={openAll ?? i === 0}>
                    <summary><small>{p.article}</small> {p.title}</summary>
                    <p>{p.explanation}</p>
                    <p className="pel-point__ex"><b>Exemplo</b> · {p.example}</p>
                    <p className="pel-point__warn"><b>Atenção na prova</b> · {p.caution}</p>
                  </details>
                ))}
              </section>
            ) : (
              <p className="pel-note">
                Leia a lei na aba Texto da lei{course ? " ou estude artigo por artigo na Leitura por artigo" : ""}. O guia comentado desta lei ainda está em preparação.
              </p>
            )}
            <p className="pel-foot">Ementa e link do texto compilado conferidos no repositório de leis (normas.leg.br). Confira as retificações do edital.</p>
            </>}
          </>
        ) : (
          <p className="pel-empty">Escolha uma lei na lista.</p>
        )}
        <MaterialSignature />
      </article>
    </section>
  );
}
