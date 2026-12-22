import * as React from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDownWideNarrow, ArrowLeft, ArrowRight, BookMarked, BookOpenText, Car, ChevronDown, ChevronRight, ExternalLink, Fingerprint, Gavel, Landmark, Library,
  ListChecks, Lock, PanelRightClose, PanelRightOpen, Pill, Scale, SearchX, Shield, ShieldCheck, TrendingUp, UsersRound, Search as SearchIcon,
} from "lucide-react";
import { RailHead, useRail } from "@/components/library/RailHead";
import { LawDetail } from "@/components/library/LibraryExplorer";
import { LibrarySearchMatch } from "@/components/library/LibrarySearchMatch";
import { Finder } from "@/components/exam-board/ExamParts";
import { pcAcInstitutionalLaws } from "@/data/pcAcreVerticalizado";
import { useAuthStatus } from "@/hooks/useDashboard";
import { useLegalIncidence, type LegalIncidence } from "@/hooks/useLegalIncidence";
import { FEDERAL_CONSTITUTION_URL, LAW_FAMILIES, PCAC_LAW_SOURCES, familyOf, groupLaws, themeLabel } from "@/lib/lawFamilies";
import { LAW_THEMES, lawsByTheme, mergeLawRows, searchLaws, sortLaws, type AvailableLawRow, type LawSort } from "@/lib/lawFinder";
import { useLegalCourses, type LegalCourse } from "@/lib/legalCourses";
import { materialLawSlug } from "@/lib/legalLibrary";
import { lawNameParts } from "@/lib/libraryShelves";
import { useStudyMaterialList, type StudyMaterialSummary } from "@/lib/studyMaterials";
import "@/styles/exam-desk.css";
import "@/styles/exam-board.css";
import "@/styles/special-laws.css";

const THEME_ICONS: Record<string, typeof Scale> = {
  "drogas-armas": Pill, "crime-organizado": UsersRound, "violencia-protecao": ShieldCheck, "prisao-execucao": Lock,
  investigacao: SearchIcon, identificacao: Fingerprint, "forca-seguranca": Shield, "transito-outros": Car, codigos: BookMarked,
};
const SORTS: { id: LawSort; label: string }[] = [
  { id: "recentes", label: "Mais recentes" },
  { id: "antigas", label: "Mais antigas" },
  { id: "numero", label: "Número da lei" },
  { id: "az", label: "Ordem alfabética" },
];
const PCAC = "pcac";
const CITED = "citados";
const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export type LawSearch = { q?: string | undefined; tema?: string | undefined; lei?: string | undefined };

/** Leis especiais em janela única: temas à esquerda, leis no centro e a lei escolhida ao lado. */
export function SpecialLaws({ initial, onChange }: { initial: LawSearch; onChange: (search: LawSearch) => void }) {
  const rail = useRail("leis");
  const side = useRail("leis-detalhe");
  const [query, setQuery] = React.useState(initial.q ?? "");
  const [theme, setTheme] = React.useState(initial.tema ?? "all");
  const [picked, setPicked] = React.useState(initial.lei ?? "");
  const [sort, setSort] = React.useState<LawSort>("recentes");
  const [step, setStep] = React.useState<"rail" | "list" | "detail">(initial.lei ? "detail" : initial.q || initial.tema ? "list" : "rail");

  // O endereço acompanha a tela: voltar de uma lei cai no mesmo tema e na mesma lei.
  const report = React.useRef(onChange);
  report.current = onChange;
  React.useEffect(() => {
    const timer = window.setTimeout(() => report.current({ q: query.trim() || undefined, tema: theme === "all" ? undefined : theme, lei: picked || undefined }), 250);
    return () => window.clearTimeout(timer);
  }, [query, theme, picked]);

  const { user } = useAuthStatus();
  const userId = user && user.id !== "demo-user" ? user.id : undefined;
  const courses = useLegalCourses(userId);
  const materials = useStudyMaterialList(!!userId);
  const cited = useLegalIncidence(userId).data ?? [];

  const all = React.useMemo(() => mergeLawRows(courses.data ?? [], materials.data ?? []), [courses.data, materials.data]);
  const term = query.trim();
  const hits = React.useMemo(() => (term ? searchLaws(term, all) : []), [term, all]);
  const special = !term && (theme === PCAC || theme === CITED) ? theme : null;
  const groups = React.useMemo(() => {
    if (term) return [{ id: "busca", label: "", rows: hits.map((h) => h.row) }];
    const scoped = sortLaws(lawsByTheme(all, theme), sort);
    return theme === "all" ? groupLaws(scoped) : [{ id: theme, label: "", rows: scoped }];
  }, [term, hits, all, theme, sort]);
  const rows = groups.flatMap((g) => g.rows);
  const law = special === PCAC ? undefined : rows.find((r) => r.slug === picked) ?? (special ? undefined : rows[0]);
  const local = PCAC_LAW_SOURCES.find((l) => l.id === picked) ?? PCAC_LAW_SOURCES[0]!;
  const shownTheme = LAW_THEMES.some((t) => t.id === theme) ? theme : law?.themes[0];

  const pickTheme = (id: string) => { setTheme(id); setQuery(""); setPicked(""); setStep("list"); };
  const pickLaw = (slug: string) => { setPicked(slug); setStep("detail"); if (side.mini) side.toggle(); };
  const search = (value: string) => { setQuery(value); setPicked(""); if (value.trim()) setStep("list"); };

  const item = (id: string, label: string, n: number, Icon: typeof Scale) => (
    <li key={id}>
      <button type="button" aria-current={!term && theme === id ? "true" : undefined} title={label} onClick={() => pickTheme(id)}>
        <Icon aria-hidden="true" /><span>{label}</span><small>{n}</small>
      </button>
    </li>
  );
  const heading = term ? `Resultados para “${term}”` : special === PCAC ? "Polícia Civil do Acre" : theme === "all" ? "Todas as leis" : themeLabel(theme);
  const about = term
    ? `${count(rows.length, "lei encontrada", "leis encontradas")}${hits.length > 0 && hits.every((h) => h.approx) ? ", por aproximação" : ""}.`
    : special === PCAC ? "Leis da carreira e do servidor cobradas no edital."
      : `${count(rows.length, "lei", "leis")}. Escolha uma para ver o índice e por onde estudar.`;
  const fold = (
    <button type="button" className="eb-fold" aria-expanded={!side.mini} aria-label={side.mini ? "Abrir painel: lei escolhida" : "Recolher painel: lei escolhida"} title={side.mini ? "Abrir painel" : "Recolher painel"} onClick={side.toggle}>
      {side.mini ? <PanelRightOpen aria-hidden="true" /> : <PanelRightClose aria-hidden="true" />}
    </button>
  );

  return (
    <section className="lx sd eb le" data-step={step} data-rail={rail.mini ? "mini" : undefined} aria-label="Leis especiais">
      <header className="lx-bar">
        <h1>Leis especiais</h1>
        <Finder value={query} onChange={search} placeholder="Número, nome ou assunto, como 11.343 ou armas" />
        <label className="le-sort">
          <ArrowDownWideNarrow aria-hidden="true" /><span className="sr-only">Ordenar as leis</span>
          <select value={sort} disabled={!!term || !!special} onChange={(e) => setSort(e.target.value as LawSort)}>
            {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
        </label>
        <Link to="/dashboard/library" search={{ collection: "laws" }} className="lx-tool" title="Legislação e súmulas"><Library aria-hidden="true" /> Biblioteca</Link>
      </header>

      <div className="lx-body">
        <nav className="lx-rail" aria-label="Temas das leis">
          <RailHead title="Temas" mini={rail.mini} onToggle={rail.toggle} />
          <div className="lx-rail__scroll">
            <ul>{item("all", "Todas as leis", all.length, Scale)}</ul>
            {LAW_FAMILIES.map((f) => (
              <section key={f.id} data-bloco={f.id}>
                <h3 className="eb-group"><span>{f.title}</span></h3>
                <ul>{f.themes.map((id) => item(id, themeLabel(id), lawsByTheme(all, id).length, THEME_ICONS[id] ?? Scale))}</ul>
              </section>
            ))}
            <section data-bloco="juridicos">
              <h3 className="eb-group"><span>No seu edital</span></h3>
              <ul>
                {item(PCAC, "Polícia Civil do Acre", PCAC_LAW_SOURCES.length, Landmark)}
                {cited.length > 0 && item(CITED, "Artigos mais citados", cited.length, TrendingUp)}
              </ul>
            </section>
          </div>
          <footer><a href={FEDERAL_CONSTITUTION_URL} target="_blank" rel="noopener noreferrer">Constituição Federal <ExternalLink aria-hidden="true" /></a></footer>
        </nav>

        <div className="lx-main">
          <button type="button" className="lx-back" onClick={() => setStep(step === "detail" && special !== CITED ? "list" : "rail")}>
            <ArrowLeft aria-hidden="true" /> {step === "detail" && special !== CITED ? heading : "Todos os temas"}
          </button>
          {special === CITED ? <Cited rows={cited} /> : !rows.length && special !== PCAC ? (
            <div className="lx-none">
              <SearchX aria-hidden="true" />
              <h2>Nenhuma lei com “{term}”</h2>
              <p>Tente o número ou o nome popular, como “drogas” ou “Maria da Penha”. O termo também pode estar dentro do texto de uma lei.</p>
              <div className="lx-acts">
                <Link to="/dashboard/library" search={{ collection: "laws", q: term }} className="lx-go">Buscar nos textos das leis</Link>
                <button type="button" onClick={() => search("")}>Limpar a busca</button>
              </div>
            </div>
          ) : (
            <div className="le-split" data-side={side.mini ? "shut" : undefined}>
              <section className="le-list" aria-label={heading}>
                <header className="eb-head">
                  <div><h2>{heading}</h2><p aria-live="polite">{about}</p></div>
                  {side.mini && fold}
                </header>
                <div className="le-scroll">
                  {special === PCAC ? (
                    <ol>
                      {PCAC_LAW_SOURCES.map((l) => (
                        <li key={l.id} data-bloco="juridicos"><LawButton name={l.name} meta={l.act} active={local.id === l.id} onPick={() => pickLaw(l.id)} query="" Icon={Landmark} /></li>
                      ))}
                    </ol>
                  ) : groups.map((g) => (
                    <React.Fragment key={g.id}>
                      {g.label && <h3 data-bloco={familyOf(g.id)?.id}>{g.label}<small>{g.rows.length}</small></h3>}
                      <ol>
                        {g.rows.map((r) => {
                          const reason = term ? hits.find((h) => h.row.slug === r.slug)?.reason : undefined;
                          const act = r.numberLabel ? `${r.kind === "Outro" ? "Lei" : r.kind} ${r.numberLabel}` : r.kind === "Código" ? "Código" : r.group;
                          return (
                            <li key={r.slug} data-bloco={familyOf(r.themes[0])?.id}>
                              <LawButton name={lawNameParts(r.nickname).name} meta={[act, reason ?? (term ? themeLabel(r.themes[0]) : "")].filter(Boolean).join(", ")} active={law?.slug === r.slug} onPick={() => pickLaw(r.slug)} query={term} Icon={THEME_ICONS[r.themes[0] ?? ""] ?? Scale} />
                            </li>
                          );
                        })}
                      </ol>
                    </React.Fragment>
                  ))}
                  <aside className="lx-scene le-scene" aria-label="Dica de leitura"><div><p>{special === PCAC ? "A lei orgânica diz quem faz o quê na polícia. Comece por ela." : "Comece pela lei com mais artigos no edital e deixe as curtas para o fim da semana."}</p></div></aside>
                </div>
              </section>
              {!side.mini && (
                <article className="lx-detail" data-bloco={special === PCAC ? "juridicos" : familyOf(shownTheme)?.id} aria-label="Lei escolhida" key={special === PCAC ? local.id : law?.slug}>
                  <div className="le-fold">{fold}</div>
                  {special === PCAC ? <LocalLaw law={local} /> : law && <Chosen row={law} courses={courses.data ?? []} materials={materials.data ?? []} loading={!!userId && (courses.isPending || materials.isPending)} query={term} />}
                </article>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function LawButton({ name, meta, active, onPick, query, Icon }: { name: string; meta: string; active: boolean; onPick: () => void; query: string; Icon: typeof Scale }) {
  return (
    <button type="button" aria-current={active ? "true" : undefined} onClick={onPick}>
      <Icon aria-hidden="true" />
      <span><b><LibrarySearchMatch text={name} query={query} /></b><small><LibrarySearchMatch text={meta} query={query} /></small></span>
      <ChevronRight aria-hidden="true" />
    </button>
  );
}

const Scene = ({ text, children }: { text: string; children: React.ReactNode }) => (
  <aside className="lx-scene" aria-label="Próximo passo"><div><p>{text}</p>{children}</div></aside>
);

/** O banco manda no destino: percurso artigo a artigo, texto da Biblioteca ou a busca nos textos. */
function Chosen({ row, courses, materials, loading, query }: { row: AvailableLawRow; courses: LegalCourse[]; materials: StudyMaterialSummary[]; loading: boolean; query: string }) {
  const course = courses.find((c) => c.slug === row.slug);
  const related = React.useMemo(() => materials.filter((m) => m.slug !== course?.material_slug && materialLawSlug(m) === row.slug), [materials, course, row.slug]);
  const practice = <Link to="/dashboard/question-trainer" search={{ law: row.slug, go: "1", reinforce: "1" }}><ListChecks aria-hidden="true" /> Treinar questões</Link>;
  if (course) return <><LawDetail law={{ course, related }} query={query} /><Scene text="Leu um bloco? Confirme com questões desta lei.">{practice}</Scene></>;
  // Enquanto o banco responde, só o contorno: mostrar outra versão da ficha e trocar parece um segundo carregamento.
  if (loading) return <><header className="lx-detail__head"><h2>{row.nickname}</h2></header><div className="lx-wait" role="status" aria-label="Buscando o conteúdo desta lei">{Array.from({ length: 7 }, (_, i) => <i key={i} />)}</div></>;
  const act = row.numberLabel ? `${row.kind === "Outro" ? "Lei" : row.kind} ${row.numberLabel}` : row.group;
  return (
    <>
      <header className="lx-detail__head">
        <h2>{row.nickname}</h2>
        <p>{act}. {row.themes.map(themeLabel).join(", ")}.</p>
      </header>
      <div className="lx-acts">
        {row.availability === "material" && row.materialSlug
          ? <Link to="/dashboard/library/$slug" params={{ slug: row.materialSlug }} className="lx-go">Abrir leitura <ArrowRight aria-hidden="true" /></Link>
          : <Link to="/dashboard/library" search={{ collection: "laws", q: row.nickname }} className="lx-go">Buscar nos textos <ArrowRight aria-hidden="true" /></Link>}
        {row.sourceUrl && <a href={row.sourceUrl} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden="true" /> Texto oficial</a>}
      </div>
      {related.length > 0 && (
        <section className="lx-more">
          <h3>Guias desta lei</h3>
          <ul className="lx-index">{related.map((m) => <li key={m.slug}><Link to="/dashboard/library/$slug" params={{ slug: m.slug }}><span>{m.title}</span><ChevronRight aria-hidden="true" /></Link></li>)}</ul>
        </section>
      )}
      <Scene text="Procure o que as provas já cobraram deste tema.">{practice}</Scene>
    </>
  );
}

function LocalLaw({ law }: { law: (typeof PCAC_LAW_SOURCES)[number] }) {
  const guide = pcAcInstitutionalLaws.find((l) => l.id === law.id);
  return (
    <>
      <header className="lx-detail__head"><h2>{law.name}</h2><p>{law.act}.</p></header>
      {guide && <p className="lx-text">{guide.ementa}</p>}
      <div className="lx-acts">
        <Link to="/dashboard/material" search={{ view: "leitura" } as never} className="lx-go"><BookOpenText aria-hidden="true" /> Estudar no edital</Link>
        <a href={law.url} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden="true" /> Texto oficial</a>
      </div>
      {guide && (
        <>
          <details className="lx-fold" open>
            <summary>O que mais importa <small>{guide.pontosPrincipais.length}</small><ChevronDown aria-hidden="true" /></summary>
            <ul className="le-points">{guide.pontosPrincipais.map((p) => <li key={p}>{p}</li>)}</ul>
          </details>
          <details className="lx-fold">
            <summary>Artigos comentados <small>{guide.resumo.length}</small><ChevronDown aria-hidden="true" /></summary>
            <ul className="le-points">{guide.resumo.map((p) => <li key={p}>{p}</li>)}</ul>
          </details>
        </>
      )}
      <Scene text="Quer ver isto em questão? Treine a legislação institucional."><Link to="/dashboard/question-trainer" search={{ subject: "Legislação Institucional" } as never}><ListChecks aria-hidden="true" /> Treinar questões</Link></Scene>
    </>
  );
}

/** Artigos por número de questões distintas; cada linha abre a lei naquele artigo. */
function Cited({ rows }: { rows: LegalIncidence[] }) {
  const max = Math.max(1, ...rows.map((r) => r.n));
  return (
    <div className="eb-open" data-bloco="juridicos">
      <header className="eb-head"><div><h2>Artigos mais citados pela IDECAN</h2><p>Questões de provas passadas para Oficial Investigador que citam cada artigo. Mostra o histórico, não prevê a próxima prova.</p></div></header>
      <ol className="le-cited">
        {rows.map((r) => (
          <li key={`${r.slug}:${r.artigo}`}>
            <Link to="/dashboard/legal-course/$slug" params={{ slug: r.slug }} search={{ find: r.artigo } as never}>
              <Gavel aria-hidden="true" /><span><b>{r.artigo}</b><small>{lawNameParts(r.title).name}</small></span>
              <i aria-hidden="true"><u style={{ width: `${(r.n / max) * 100}%` }} /></i><em>{count(r.n, "questão", "questões")}</em>
            </Link>
          </li>
        ))}
      </ol>
      <Scene text="Transforme a lista em treino: resolva questões da banca."><Link to="/dashboard/question-trainer"><ListChecks aria-hidden="true" /> Treinar questões</Link></Scene>
    </div>
  );
}
