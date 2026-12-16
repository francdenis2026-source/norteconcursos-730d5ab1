import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import "@/styles/student-study-areas-refinement.css";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ExternalLink, Library, Scale, Search, SearchX, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  LAW_THEMES,
  lawsByTheme,
  mergeLawRows,
  searchLaws,
  sortLaws,
  type AvailableLawRow,
  type LawSort,
} from "@/lib/lawFinder";
import { useAuthStatus } from "@/hooks/useDashboard";
import { useLegalCourses } from "@/lib/legalCourses";
import { useStudyMaterialList } from "@/lib/studyMaterials";
import { libraryMatchParts } from "@/lib/librarySearch";

export const Route = createFileRoute("/dashboard/leis")({
  component: LawFinderPage,
  validateSearch: (
    s: Record<string, unknown>,
  ): { q?: string | undefined; tema?: string | undefined } => ({
    q: typeof s["q"] === "string" || typeof s["q"] === "number" ? String(s["q"]) : undefined,
    tema: typeof s["tema"] === "string" ? s["tema"] : undefined,
  }),
  head: () => ({ meta: [{ title: "Leis especiais | Norte Concurso" }] }),
});

// Acervo externo: somente caminhos confirmados, sem duplicar os textos.
const EXTERNAL_LAW_BASE = "https://github.com/ctresb/leis/blob/main/";
const EXTERNAL_LAW_PATHS: Readonly<Record<string, string | undefined>> = {
  "codigo-penal": "federal/decretos-lei/1940/del-2848-1940-12-07.md",
  "codigo-processo-penal": "federal/decretos-lei/1941/del-3689-1941-10-03.md",
  "drogas": "federal/leis-ordinarias/2006/lei-11343-2006-08-23.md",
  "armas": "federal/leis-ordinarias/2003/lei-10826-2003-12-22.md",
  "abuso": "federal/leis-ordinarias/2019/lei-13869-2019-09-05.md",
  "organizacoes": "federal/leis-ordinarias/2013/lei-12850-2013-08-02.md",
  "hediondos": "federal/leis-ordinarias/1990/lei-8072-1990-07-25.md",
  "tortura": "federal/leis-ordinarias/1997/lei-9455-1997-04-07.md",
  "maria-penha": "federal/leis-ordinarias/2006/lei-11340-2006-08-07.md",
  "lep": "federal/leis-ordinarias/1984/lei-7210-1984-07-11.md",
  "temporaria": "federal/leis-ordinarias/1989/lei-7960-1989-12-21.md",
  "interceptacao": "federal/leis-ordinarias/1996/lei-9296-1996-07-24.md",
  "lavagem": "federal/leis-ordinarias/1998/lei-9613-1998-03-03.md",
  "eca": "federal/leis-ordinarias/1990/lei-8069-1990-07-13.md"
};

const PCAC_SOURCES = [["LC 129/2004 — Lei Orgânica PC-AC","https://legis.ac.gov.br/detalhar/674","estaduais/AC/leis-complementares/2004/lei-complementar-129-2004-id1734.md","Texto original"],["LC 39/1993 — Estatuto dos servidores","https://legis.ac.gov.br/detalhar/110","estaduais/AC/leis-complementares/1993/lei-complementar-39-1993-id1765.md","Texto original"],["Lei 2.250/2009 — PCCR PC-AC","https://legis.ac.gov.br/detalhar/417-0",null,null],["Constituição Estadual","https://legis.ac.gov.br/detalhar_constituicao","estaduais/AC/constituicao/1989/constituicao-ac-casa-civil.md","Compilação sem data-limite confirmada"],["Lei 14.735/2023 — Lei Orgânica Nacional","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14735.htm",null,null]] as const;
const IDECAN_LEGAL_SNAPSHOT = [
  {
    "slug": "codigo-penal",
    "title": "Código Penal — leitura atualizada",
    "artigo": "arts. 297 a 347",
    "n": 26
  },
  {
    "slug": "antifaccao",
    "title": "Lei antifacção — leitura integral",
    "artigo": "arts. 1º a 44",
    "n": 19
  },
  {
    "slug": "codigo-penal",
    "title": "Código Penal — leitura atualizada",
    "artigo": "arts. 155 a 180",
    "n": 14
  },
  {
    "slug": "codigo-penal",
    "title": "Código Penal — leitura atualizada",
    "artigo": "arts. 121 a 150",
    "n": 13
  },
  {
    "slug": "codigo-penal",
    "title": "Código Penal — leitura atualizada",
    "artigo": "arts. 13 a 30",
    "n": 11
  },
  {
    "slug": "codigo-processo-penal",
    "title": "Código de Processo Penal — leitura atualizada",
    "artigo": "arts. 282 a 350 e 240 a 250",
    "n": 10
  },
  {
    "slug": "codigo-processo-penal",
    "title": "Código de Processo Penal — leitura atualizada",
    "artigo": "arts. 155 a 184 e 6º",
    "n": 8
  },
  {
    "slug": "codigo-processo-penal",
    "title": "Código de Processo Penal — leitura atualizada",
    "artigo": "arts. 4º a 23",
    "n": 8
  },
  {
    "slug": "codigo-processo-penal",
    "title": "Código de Processo Penal — leitura atualizada",
    "artigo": "arts. 301 a 310",
    "n": 7
  },
  {
    "slug": "tortura",
    "title": "Lei 9.455/1997 — Crimes de Tortura",
    "artigo": "art. 1º a 2º",
    "n": 7
  },
  {
    "slug": "codigo-penal",
    "title": "Código Penal — leitura atualizada",
    "artigo": "arts. 209 a 218-C",
    "n": 6
  },
  {
    "slug": "drogas",
    "title": "Lei 11.343/2006 — Lei de Drogas",
    "artigo": "art. 33",
    "n": 6
  },
  {
    "slug": "drogas",
    "title": "Lei 11.343/2006 — Lei de Drogas",
    "artigo": "arts. 34 a 37",
    "n": 6
  },
  {
    "slug": "drogas",
    "title": "Lei 11.343/2006 — Lei de Drogas",
    "artigo": "art. 28",
    "n": 5
  },
  {
    "slug": "drogas",
    "title": "Lei 11.343/2006 — Lei de Drogas",
    "artigo": "arts. 40 e 41",
    "n": 5
  },
  {
    "slug": "drogas",
    "title": "Lei 11.343/2006 — Lei de Drogas",
    "artigo": "arts. 54 a 58",
    "n": 5
  },
  {
    "slug": "drogas",
    "title": "Lei 11.343/2006 — Lei de Drogas",
    "artigo": "art. 50",
    "n": 4
  },
  {
    "slug": "lavagem",
    "title": "Lei 9.613/1998 — Lavagem de Dinheiro",
    "artigo": "art. 1º",
    "n": 4
  },
  {
    "slug": "delegado",
    "title": "Lei 12.830/2013 — Investigação conduzida pelo Delegado",
    "artigo": "arts. 2º e 3º",
    "n": 3
  },
  {
    "slug": "drogas",
    "title": "Lei 11.343/2006 — Lei de Drogas",
    "artigo": "arts. 51 a 53",
    "n": 3
  }
];

const EXAMPLES = [
  "11.343",
  "Maria da Penha",
  "armas",
  "LEP",
  "organização criminosa",
  "ECA",
  "2006",
];
const SORTS: { id: LawSort; label: string }[] = [
  { id: "relevancia", label: "Mais relevantes" },
  { id: "az", label: "Ordem alfabética" },
  { id: "numero", label: "Número da lei" },
  { id: "recentes", label: "Mais recentes" },
  { id: "antigas", label: "Mais antigas" },
];

function Highlight({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <>{text}</>;
  return (
    <>
      {libraryMatchParts(text, query).map((part, index) =>
        part.match ? (
          <mark key={index} className="law-finder__mark">
            {part.text}
          </mark>
        ) : (
          <React.Fragment key={index}>{part.text}</React.Fragment>
        ),
      )}
    </>
  );
}

function LawCard({
  row,
  query,
  reason,
}: {
  row: AvailableLawRow;
  query: string;
  reason?: string | undefined;
}) {
  const themes = row.themes.map((id) => LAW_THEMES.find((t) => t.id === id)?.label).filter(Boolean);
  return (
    <li className="law-finder__item" data-tone={Math.max(0,LAW_THEMES.findIndex(t=>t.id===row.themes[0]))%6}>
      <Link
        {...(row.availability === "curso"
          ? { to: "/dashboard/legal-course/$slug", params: { slug: row.slug } }
          : row.availability === "material" && row.materialSlug
            ? { to: "/dashboard/library/$slug", params: { slug: row.materialSlug } }
            : {
                to: "/dashboard/library",
                search: { collection: "laws", q: row.nickname },
              })}
        className="law-finder__card"
      >
        <span className="law-finder__badge" aria-hidden="true">
          <small>{row.kind}</small>
          <strong>{row.numberLabel ?? "—"}</strong>
        </span>
        <span className="law-finder__main">
          <strong>
            <Highlight text={row.nickname} query={query} />
          </strong>
          <span className="law-finder__meta">
            {row.group}
          </span>
          {themes.length > 0 && (
            <span className="law-finder__tags">
              {themes.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </span>
          )}
        </span>
        <span className="law-finder__go">
          {reason && <em>{reason}</em>}
          {row.availability === "curso"
            ? "Estudar artigo a artigo"
            : row.availability === "material"
              ? "Ler na Biblioteca"
              : "Buscar na Legislação e súmulas"}{" "}
          <ArrowUpRight aria-hidden="true" size={16} />
        </span>
      </Link>
      {EXTERNAL_LAW_PATHS[row.slug] && (
        <div className="flex flex-wrap gap-3 px-3 pb-2 text-xs">
          <a className="underline underline-offset-2" href={EXTERNAL_LAW_BASE + EXTERNAL_LAW_PATHS[row.slug]} target="_blank" rel="noopener noreferrer">Acervo externo (Markdown)</a>
          <a className="underline underline-offset-2" href={row.sourceUrl} target="_blank" rel="noopener noreferrer">Fonte oficial</a>
        </div>
      )}
    </li>
  );
}

function LawFinderPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [query, setQuery] = React.useState(search.q ?? "");
  const [theme, setTheme] = React.useState(search.tema ?? "all");
  const [sort, setSort] = React.useState<LawSort>("recentes");
  const input = React.useRef<HTMLInputElement>(null);

  // Mantém o endereço em sincronia (compartilhável) sem recarregar a página.
  React.useEffect(() => {
    const timer = window.setTimeout(
      () =>
        void navigate({
          search: { q: query.trim() || undefined, tema: theme === "all" ? undefined : theme },
          replace: true,
        }),
      250,
    );
    return () => window.clearTimeout(timer);
  }, [query, theme, navigate]);

  // "/" leva direto ao campo de busca, como em outros sites de consulta.
  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(target?.tagName ?? "")) {
        event.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const { user } = useAuthStatus();
  const signedIn = !!user && user.id !== "demo-user";
  const courses = useLegalCourses(signedIn ? user.id : undefined);
  const incidence = useQuery({
    queryKey: ["pcac-idecan-legal-incidence", user?.id],
    enabled: signedIn,
    staleTime: 15 * 60 * 1000,
    queryFn: async () => {
      const { data: laws, error: lawError } = await supabase.from("legal_courses").select("slug,title,source_url").eq("status","active");
      if (lawError) throw lawError;
      const normalizeUrl = (url: string) => (url.split("#")[0] ?? "").toLowerCase();
      const byUrl = new Map((laws ?? []).map(law => [normalizeUrl(law.source_url), law]));
      const counts = new Map<string, { slug: string; title: string; artigo: string; ids: Set<string> }>();
      for (let offset = 0; ; ) {
        const { data, error } = await supabase.from("board_exam_questions")
          .select("id,legal_basis").eq("board","IDECAN").eq("career_category","Polícia Civil")
          .eq("career_name","Oficial Investigador").eq("content_status","active")
          .not("legal_basis","is",null).order("id").range(offset, offset + 199);
        if (error) throw error;
        if (!data?.length) break;
        for (const question of data) {
          if (!Array.isArray(question.legal_basis)) continue;
          for (const basis of question.legal_basis) {
            if (!basis || typeof basis !== "object" || Array.isArray(basis)) continue;
            const item = basis as { url?: unknown; artigo?: unknown };
            if (typeof item.url !== "string" || typeof item.artigo !== "string" || !item.artigo.trim()) continue;
            const law = byUrl.get(normalizeUrl(item.url));
            if (!law) continue;
            const key = JSON.stringify([law.slug, item.artigo.trim()]);
            const entry = counts.get(key) ?? { slug: law.slug, title: law.title, artigo: item.artigo.trim(), ids: new Set<string>() };
            entry.ids.add(question.id);
            counts.set(key, entry);
          }
        }
        offset += data.length;
      }
      return [...counts.values()].map(({ids, ...entry}) => ({...entry,n:ids.size}))
        .sort((a,b) => b.n-a.n || a.slug.localeCompare(b.slug) || a.artigo.localeCompare(b.artigo)).slice(0,20);
    },
  });
  const legalRanking = incidence.data ?? IDECAN_LEGAL_SNAPSHOT;

  const materials = useStudyMaterialList(signedIn);
  // Banco manda no destino; enquanto ele não responde, a curadoria aparece
  // com destino seguro (busca na coleção), nunca link quebrado.
  const allRows = React.useMemo(
    () => mergeLawRows(courses.data ?? [], materials.data ?? []),
    [courses.data, materials.data],
  );
  const checking = signedIn && (courses.isPending || materials.isPending);
  const searching = query.trim() !== "";
  const scoped = lawsByTheme(allRows, theme);
  const hits = React.useMemo(
    () => (searching ? searchLaws(query, scoped) : []),
    [searching, query, scoped],
  );
  const rows = searching
    ? hits.map((hit) => hit.row)
    : sortLaws(scoped, sort === "relevancia" ? "recentes" : sort);
  const sorted = searching && sort !== "relevancia" ? sortLaws(rows, sort) : rows;
  const grouped = React.useMemo(() => {
    if (searching) return [] as Array<{ id: string; label: string; rows: AvailableLawRow[] }>;
    const groups = new Map<string, AvailableLawRow[]>();
    for (const row of sorted) {
      const id = row.themes[0] ?? "outros";
      const label = LAW_THEMES.find((item) => item.id === id)?.label ?? "Outras leis";
      const current = groups.get(id) ?? [];
      current.push(row);
      groups.set(id, current);
    }
    return [...groups.entries()].map(([id, rows]) => ({
      id,
      label: LAW_THEMES.find((item) => item.id === id)?.label ?? "Outras leis",
      rows,
    }));
  }, [searching, sorted]);
  const reasonOf = (slug: string) => hits.find((hit) => hit.row.slug === slug)?.reason;
  const reset = () => {
    setQuery("");
    setTheme("all");
    input.current?.focus();
  };

  return (
    <div className="law-finder space-y-6 pb-10">
      <header className="law-compact-hero">
        <Scale aria-hidden="true" size={24}/>
        <div><h1>Leis especiais</h1><p>{allRows.length} leis · {LAW_THEMES.length} temas</p></div>
      </header>

      <section className="law-finder__panel" aria-label="Acervo legislativo complementar">
        <h2 className="text-sm font-semibold">Acervo legislativo complementar</h2>
        <p className="law-finder__help">Textos externos em Markdown, consultados sob demanda. A conversão pode conter erros ou versões desatualizadas; confira a fonte oficial antes de estudar ou citar.</p>
        <div className="flex flex-wrap gap-3 text-sm">
          <a className="underline underline-offset-2" href={EXTERNAL_LAW_BASE + "constituicao.md"} target="_blank" rel="noopener noreferrer">Constituição Federal</a>
          <a className="underline underline-offset-2" href="https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm" target="_blank" rel="noopener noreferrer">Constituição oficial</a>
          <a className="underline underline-offset-2" href={EXTERNAL_LAW_BASE + "federal/leis-ordinarias/2023/lei-14735-2023-11-23.md"} target="_blank" rel="noopener noreferrer">Lei Orgânica Nacional das Polícias Civis</a>
          <a className="underline underline-offset-2" href="https://github.com/ctresb/leis" target="_blank" rel="noopener noreferrer">Acervo completo</a>
        </div>
      </section>

      <section className="law-finder__panel space-y-3" aria-label="Legislação institucional PC-AC">
        <h2 className="text-base font-semibold">PC-AC · Legislação do edital de Oficial Investigador</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {PCAC_SOURCES.map(([label, official, archive, note]) => (
            <div key={label} className="rounded-lg border p-3 text-sm">
              <strong>{label}</strong>
              <div className="mt-1 flex flex-wrap gap-3">
                <a className="underline underline-offset-2" href={official} target="_blank" rel="noopener noreferrer">Fonte oficial</a>
                {archive && <a className="underline underline-offset-2" href={EXTERNAL_LAW_BASE + archive} target="_blank" rel="noopener noreferrer">Acervo histórico</a>}
              </div>
              {note && <p className="mt-1 text-xs opacity-75">{note} — não usar como versão vigente sem conferência.</p>}
            </div>
          ))}
        </div>
      </section>
      <section className="law-finder__panel space-y-3" aria-label="Referências jurídicas IDECAN">
        <h2 className="text-base font-semibold">IDECAN · Referências jurídicas identificadas</h2>
        <p className="text-xs opacity-75">{incidence.data ? "Consulta atualizada ao banco:" : "Retrato de 15/12/2026 (consulta dinâmica indisponível ou em andamento):"} questões ativas de Oficial Investigador, Polícia Civil. Contagem de questões distintas por referência cadastrada com URL correspondente ao curso. Intervalos não indicam incidência de cada artigo; referências podem se sobrepor. Não é previsão de prova nem auditoria de vigência histórica.</p>
        <div className="space-y-2">
          {legalRanking.map((item) => (
            <div key={item.slug + ':' + item.artigo} className="rounded-lg border p-2 text-sm">
              <div className="flex items-start justify-between gap-2"><span>{item.title} · {item.artigo}</span><strong className="tabular-nums">{item.n}</strong></div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{width: (item.n / Math.max(1, ...legalRanking.map(x => x.n)) * 100) + "%"}} /></div>
            </div>
          ))}
        </div>
      </section>
      <section className="law-finder__panel" aria-label="Buscar lei">
        <label htmlFor="law-search" className="law-finder__label">
          Localizar lei
        </label>
        <div className="law-finder__search">
          <Search aria-hidden="true" size={22} />
          <input
            id="law-search"
            ref={input}
            type="search"
            inputMode="search"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Número, nome, sigla ou assunto"
            aria-describedby="law-search-help"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Limpar a busca">
              <X aria-hidden="true" size={18} />
            </button>
          )}
          <kbd aria-hidden="true">/</kbd>
        </div>
        <p id="law-search-help" className="law-finder__help">
          Busque com ou sem pontos, ano ou acentos.
        </p>
        <div className="law-finder__examples" aria-label="Exemplos de busca">
          
          {EXAMPLES.slice(0,5).map((example) => (
            <button key={example} type="button" onClick={() => setQuery(example)}>
              {example}
            </button>
          ))}
        </div>
      </section>

      <section aria-label="Filtrar por tema" className="law-finder__themes-panel">
        <div className="law-finder__section-heading">
          <div>
            
            <h2>Temas das leis</h2>
          </div>
          <span>{LAW_THEMES.length} categorias</span>
        </div>
        <div className="law-finder__themes">
        <button type="button" aria-pressed={theme === "all"} onClick={() => setTheme("all")}>
          Todas <b>{allRows.length}</b>
        </button>
        {LAW_THEMES.map((item, index) => {
          const count = lawsByTheme(allRows, item.id).length;
          if (!count) return null;
          return (
            <button
              key={item.id}
              data-tone={index % 6}
              type="button"
              aria-pressed={theme === item.id}
              onClick={() => setTheme(theme === item.id ? "all" : item.id)}
            >
              {item.label} <b>{count}</b>
            </button>
          );
        })}
        </div>
      </section>

      <div className="law-finder__bar">
        <p role="status" aria-live="polite">
          <strong>{sorted.length}</strong>{" "}
          {sorted.length === 1 ? "lei encontrada" : "leis encontradas"}
          {searching ? ` para “${query.trim()}”` : ""}
          {searching && hits.length > 0 && hits.every((hit) => hit.approx) && (
            <span className="law-finder__approx"> · resultados aproximados</span>
          )}
        </p>
        <label>
          Ordenar
          <select value={sort} onChange={(event) => setSort(event.target.value as LawSort)}>
            {SORTS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {sorted.length > 0 ? (
        searching ? (
          <ul className="law-finder__list">
            {sorted.map((row) => (
              <LawCard key={row.slug} row={row} query={query} reason={reasonOf(row.slug)} />
            ))}
          </ul>
        ) : (
          <div className="law-finder__groups">
            {grouped.map((group) => (
              <section key={group.id} className="law-finder__group" aria-labelledby={`law-group-${group.id}`}>
                <header className="law-finder__group-heading">
                  <div>
                    
                    <h2 id={`law-group-${group.id}`}>{group.label}</h2>
                  </div>
                  <span>{group.rows.length} {group.rows.length === 1 ? "lei" : "leis"}</span>
                </header>
                <ul className="law-finder__list">
                  {group.rows.map((row) => <LawCard key={row.slug} row={row} query={query} />)}
                </ul>
              </section>
            ))}
          </div>
        )
      ) : (
        <div className="law-finder__empty" role="status">
          <SearchX aria-hidden="true" size={30} />
          <h2>Nada encontrado para {searching ? `“${query.trim()}”` : "esta seleção"}</h2>
          <p>
            Não localizamos esse assunto entre as leis. Tente o número, o nome popular ou um tema
            mais simples (por exemplo, “drogas” ou “Maria da Penha”), ou procure nos textos e nas
            disciplinas.
          </p>
          <div className="law-finder__empty-actions">
            <Button variant="outline" onClick={reset}>
              Limpar a busca
            </Button>
            {searching && (
              <Button asChild>
                <Link to="/dashboard/library" search={{ collection: "laws", q: query.trim() }}>
                  <Library className="mr-2 h-4 w-4" aria-hidden="true" /> Pesquisar nos textos das
                  leis
                </Link>
              </Button>
            )}
            {searching && (
              <Button asChild variant="outline">
                <Link to="/dashboard/library" search={{ collection: "subjects", q: query.trim() }}>
                  Pesquisar nas disciplinas
                </Link>
              </Button>
            )}
          </div>
        </div>
      )}

      <p className="law-finder__source">
        {checking
          ? "Confirmando no acervo quais leis têm percurso artigo a artigo…"
          : "Lei com percurso abre artigo a artigo; lei com texto abre na Biblioteca; as demais levam à busca na Legislação e súmulas."}
      </p>
      <p className="law-finder__source">
        <ExternalLink aria-hidden="true" size={14} /> Os textos seguem as versões compiladas
        oficiais (Planalto). Dentro de cada lei você acessa a fonte.
      </p>
    </div>
  );
}
