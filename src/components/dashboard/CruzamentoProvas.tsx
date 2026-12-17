import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { BookOpen, ListChecks, FileText, Layers, Building2, TrendingUp, LayoutGrid, ListOrdered, Target, Table2 } from "lucide-react";
import raw from "@/data/cruzamentoProvasPc2026.json";
import assuntosEstudo from "@/data/estudoPcAcAssuntos.json";
import "@/styles/cruzamento-provas.css";

type Prova = {
  id: string;
  banca: string;
  uf: string;
  cargo: string;
  g: "A" | "D";
  data: string;
  fmt: string;
  n: number;
};
type Dados = {
  provas: Prova[];
  q: [string, string, string, string][];
  tax: Record<string, string[]>;
  pcac: Record<string, "sim" | "parcial" | "nao">;
};
const D = raw as unknown as Dados;
const PROVAS = new Map(D.provas.map((p) => [p.id, p]));
const BANCAS = [...new Set(D.provas.map((p) => p.banca))].sort();
const DISCIPLINAS = Object.keys(D.tax);
const GRUPOS = [
  ["A", "Agentes e investigadores"],
  ["D", "Delegados"],
  ["*", "Todas as provas"],
] as const;
const ABAS = [
  { nome: "Visão geral", icon: LayoutGrid },
  { nome: "Ranking", icon: ListOrdered },
  { nome: "Foco PC-AC", icon: Target },
  { nome: "Matriz", icon: Table2 },
  { nome: "Bancas", icon: Building2 },
  { nome: "Provas e método", icon: FileText },
] as const;

/** Cada disciplina do cruzamento leva à(s) área(s) da Área de estudo e ao treinador de questões. */
const ESTUDO: Record<string, { areas: string[]; treino?: string }> = {
  "Língua Portuguesa": { areas: ["port"], treino: "Língua Portuguesa" },
  "Raciocínio Lógico-Matemático": { areas: ["rl"], treino: "Raciocínio Lógico" },
  "Informática e TI": { areas: ["info", "ti"], treino: "Informática" },
  "Conhecimentos Regionais e Atualidades": { areas: ["acre"], treino: "Realidade do Acre" },
  "Direito Constitucional": { areas: ["const"], treino: "Direito Constitucional" },
  "Direito Administrativo": { areas: ["dadm"], treino: "Direito Administrativo" },
  "Direito Penal": { areas: ["penal"], treino: "Direito Penal" },
  "Direito Processual Penal": { areas: ["penal"], treino: "Direito Processual Penal" },
  "Legislação Penal Especial": { areas: ["penal"], treino: "Legislação Penal Extravagante" },
  "Legislação Institucional e Estatutos": {
    areas: ["leginst"],
    treino: "Legislação Institucional",
  },
  "Contabilidade e Análise Financeira": { areas: ["contabilidade"], treino: "Contabilidade" },
  Estatística: { areas: ["estatistica"], treino: "Estatística" },
  Arquivologia: { areas: ["arquivologia"] },
  "Administração Geral e Pública": { areas: ["adm"] },
};
const TOPICOS = assuntosEstudo as unknown as Record<string, [string, string][]>;
const PARADA = new Set(["conce", "gerai", "funda", "teori", "outro", "basic", "nocoe", "forma"]);
const radicais = (texto: string) =>
  new Set(
    texto
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .split(/[^a-z]+/)
      .filter((w) => w.length >= 4)
      .map((w) => w.slice(0, 5))
      .filter((w) => !PARADA.has(w)),
  );

/** Procura, nas áreas da disciplina, o assunto da Área de estudo que mais se parece com o assunto cobrado. */
function acharTopico(disciplina: string, assunto: string): { area: string; topic: string } | null {
  const alvo = radicais(assunto);
  let melhor: { area: string; topic: string; pontos: number } | null = null;
  for (const area of ESTUDO[disciplina]?.areas ?? []) {
    for (const [id, nome] of TOPICOS[area] ?? []) {
      let pontos = 0;
      for (const r of radicais(nome)) if (alvo.has(r)) pontos += 1;
      if (pontos > 0 && (!melhor || pontos > melhor.pontos)) melhor = { area, topic: id, pontos };
    }
  }
  return melhor ? { area: melhor.area, topic: melhor.topic } : null;
}

function Acoes({ disciplina, assunto }: { disciplina: string; assunto?: string }) {
  const alvo = ESTUDO[disciplina];
  if (!alvo) return <span className="cz-tag">Fora do edital</span>;
  const topico = assunto ? acharTopico(disciplina, assunto) : null;
  const area = topico?.area ?? alvo.areas[0] ?? "";
  return (
    <span className="cz-acoes">
      <Link
        to="/dashboard/estudo-pc-acre"
        search={{ area, topic: topico?.topic }}
        className="cz-btn"
        data-k="estudar"
      >
        <BookOpen aria-hidden="true" />
        {assunto ? (topico ? "Estudar este assunto" : "Estudar a disciplina") : "Estudar"}
      </Link>
      {alvo.treino ? (
        <Link to="/dashboard/question-trainer" search={{ subject: alvo.treino }} className="cz-btn">
          <ListChecks aria-hidden="true" />
          Fazer questões
        </Link>
      ) : null}
      {!assunto
        ? alvo.areas.slice(1).map((outra) => (
            <Link
              key={outra}
              to="/dashboard/estudo-pc-acre"
              search={{ area: outra, topic: undefined }}
              className="cz-btn"
            >
              <BookOpen aria-hidden="true" />
              Estudar TI e segurança
            </Link>
          ))
        : null}
    </span>
  );
}

const nomeProva = (p: Prova) => `PC-${p.uf} ${p.cargo}`;
const pct = (v: number, casas = 1) =>
  `${v.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas })}%`;

function selecionar(grupo: string, banca = ""): Prova[] {
  return D.provas.filter((p) => (grupo === "*" || p.g === grupo) && (!banca || p.banca === banca));
}

/** Peso de cada disciplina e de cada assunto: cada prova pesa igual, e cada questão vale 100/n da sua prova. */
function agregar(provas: Prova[]) {
  const ids = new Set(provas.map((p) => p.id));
  const disc = new Map<string, number>();
  const assunto = new Map<
    string,
    { peso: number; provas: Set<string>; questoes: number; onde: Map<string, string[]> }
  >();
  for (const [pid, num, d, a] of D.q) {
    const prova = PROVAS.get(pid);
    if (!prova || !ids.has(pid)) continue;
    const w = 100 / prova.n / provas.length;
    disc.set(d, (disc.get(d) ?? 0) + w);
    const k = `${d}|${a}`;
    const item = assunto.get(k) ?? {
      peso: 0,
      provas: new Set<string>(),
      questoes: 0,
      onde: new Map<string, string[]>(),
    };
    item.peso += w;
    item.provas.add(pid);
    item.questoes += 1;
    item.onde.set(pid, [...(item.onde.get(pid) ?? []), num.replace(/^P\d+-/, "")]);
    assunto.set(k, item);
  }
  return { disc, assunto, total: provas.length };
}

function Tag({ disciplina }: { disciplina: string }) {
  const v = D.pcac[disciplina];
  if (v === "sim")
    return (
      <span className="cz-tag" data-k="sim">
        No edital
      </span>
    );
  if (v === "parcial")
    return (
      <span className="cz-tag" data-k="parcial">
        Parcial no edital
      </span>
    );
  return null;
}

function Barra({ valor, max }: { valor: number; max: number }) {
  return (
    <span className="cz-bar" aria-hidden="true">
      <i style={{ width: `${max ? (valor / max) * 100 : 0}%` }} />
    </span>
  );
}

function Seletor({
  rotulo,
  value,
  onChange,
  children,
}: {
  rotulo: string;
  value: string;
  onChange: (v: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="cz-field">
      <span>{rotulo}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {children}
      </select>
    </label>
  );
}

function GrupoOpcoes() {
  return (
    <>
      {GRUPOS.map(([v, l]) => (
        <option key={v} value={v}>
          {l}
        </option>
      ))}
    </>
  );
}

function faixa(frac: number) {
  return frac >= 0.7 ? 1 : frac >= 0.5 ? 2 : frac >= 0.3 ? 3 : 4;
}

function VisaoGeral() {
  const [grupo, setGrupo] = useState("A");
  const agentes = useMemo(() => agregar(selecionar("A")), []);
  const atual = useMemo(() => agregar(selecionar(grupo)), [grupo]);
  const topAssunto = [...agentes.assunto.entries()].sort((a, b) => b[1].peso - a[1].peso)[0];
  const linhas = [...atual.disc.entries()].sort((a, b) => b[1] - a[1]);
  const max = linhas[0]?.[1] ?? 0;
  const kpis = [
    { value: String(D.provas.length), label: "Provas analisadas", icon: FileText, tone: "gold" },
    { value: D.q.length.toLocaleString("pt-BR"), label: "Questões classificadas", icon: Layers, tone: "teal" },
    { value: String(BANCAS.length), label: "Bancas", icon: Building2, tone: "blue" },
  ];
  return (
    <>
      <ul className="cz-kpis" aria-label="Resumo do cruzamento">
        {kpis.map(({ value, label, icon: Icon, tone }) => (
          <li key={label} data-tone={tone}>
            <Icon aria-hidden="true" />
            <b>{value}</b>
            <span>{label}</span>
          </li>
        ))}
      </ul>
      {topAssunto && (
        <div className="cz-insight">
          <TrendingUp aria-hidden="true" />
          <div>
            <span>Assunto mais cobrado · agentes</span>
            <strong>{topAssunto[0].split("|")[1]}</strong>
          </div>
        </div>
      )}
      <section className="cz-card cz-card--overview">
        <header>
          <div>
            <h2>Peso médio por disciplina</h2>
            <p className="cz-note">Incidência média nas provas selecionadas</p>
          </div>
          <Seletor rotulo="Provas" value={grupo} onChange={setGrupo}>
            <GrupoOpcoes />
          </Seletor>
        </header>
        <ol className="cz-rows">
          {linhas.map(([d, v], i) => (
            <li key={d}>
              <span className="cz-n">{i + 1}</span>
              <span className="cz-name">
                {d}
                <Tag disciplina={d} />
              </span>
              <Barra valor={v} max={max} />
              <b>{pct(v)}</b>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

function Ranking() {
  const [grupo, setGrupo] = useState("A");
  const [banca, setBanca] = useState("");
  const [disc, setDisc] = useState("");
  const [soEdital, setSoEdital] = useState(false);
  const [busca, setBusca] = useState("");
  const r = useMemo(() => agregar(selecionar(grupo, banca)), [grupo, banca]);
  const itens = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return [...r.assunto.entries()]
      .filter(([k]) => {
        const d = k.split("|")[0] ?? "";
        return (
          (!disc || d === disc) &&
          (!soEdital || D.pcac[d] !== "nao") &&
          (!termo || k.toLowerCase().includes(termo))
        );
      })
      .sort((a, b) => b[1].peso - a[1].peso);
  }, [r, disc, soEdital, busca]);
  const max = itens[0]?.[1].peso ?? 0;
  return (
    <section className="cz-card">
      <header>
        <h2>Ranking de assuntos</h2>
      </header>
      <div className="cz-filters">
        <Seletor rotulo="Provas" value={grupo} onChange={setGrupo}>
          <GrupoOpcoes />
        </Seletor>
        <Seletor rotulo="Banca" value={banca} onChange={setBanca}>
          <option value="">Todas as bancas</option>
          {BANCAS.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </Seletor>
        <Seletor rotulo="Disciplina" value={disc} onChange={setDisc}>
          <option value="">Todas as disciplinas</option>
          {DISCIPLINAS.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </Seletor>
        <label className="cz-field cz-field--grow">
          <span>Buscar assunto</span>
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Ex.: crime, redes, probabilidade"
          />
        </label>
        <label className="cz-check">
          <input
            type="checkbox"
            checked={soEdital}
            onChange={(e) => setSoEdital(e.target.checked)}
          />{" "}
          Só o que está no edital PC-AC
        </label>
      </div>
      {itens.length === 0 ? (
        <p className="cz-note">Nenhum assunto com esse filtro.</p>
      ) : (
        <div className="cz-list">
          {itens.map(([k, v]) => {
            const [d = "", a = ""] = k.split("|");
            const t = faixa(v.provas.size / r.total);
            return (
              <details key={k}>
                <summary>
                  <span
                    className="cz-tier"
                    data-t={t}
                    title="1 = apareceu em quase todas as provas; 4 = em poucas"
                  >
                    {t}
                  </span>
                  <span className="cz-name">
                    {a}
                    <small>
                      {d} · {v.questoes} questões · em {v.provas.size} de {r.total} provas
                    </small>
                    <Tag disciplina={d} />
                  </span>
                  <Barra valor={v.peso} max={max} />
                  <b>{pct(v.peso)}</b>
                </summary>
                <div className="cz-where-wrap">
                  <Acoes disciplina={d} assunto={a} />
                </div>
                <p className="cz-where">
                  {[...v.onde.entries()].map(([pid, ns]) => {
                    const p = PROVAS.get(pid);
                    return p ? (
                      <span key={pid}>
                        <b>{nomeProva(p)}</b> ({p.banca}): q. {ns.join(", ")}
                      </span>
                    ) : null;
                  })}
                </p>
              </details>
            );
          })}
        </div>
      )}
    </section>
  );
}

function FocoPcAc() {
  const r = useMemo(() => agregar(selecionar("A")), []);
  const discs = [...r.disc.entries()]
    .filter(([d]) => D.pcac[d] !== "nao")
    .sort((a, b) => b[1] - a[1]);
  const max = discs[0]?.[1] ?? 0;
  return (
    <section className="cz-card">
      <header>
        <h2>Foco PC-AC 2027: o que estudar primeiro</h2>
      </header>
      <p className="cz-note">
        Só as provas de agentes (investigador, oficial, agente, escrivão e inspetor) e só as
        disciplinas do edital PC-AC de Investigador. A ordem segue o peso médio nessas provas.
      </p>
      <div className="cz-list">
        {discs.map(([d, v], i) => {
          const assuntos = [...r.assunto.entries()]
            .filter(([k]) => k.startsWith(`${d}|`))
            .sort((a, b) => b[1].peso - a[1].peso);
          return (
            <details key={d} open={i < 3}>
              <summary>
                <span className="cz-n">{i + 1}</span>
                <span className="cz-name">
                  <b>{d}</b>
                  <Tag disciplina={d} />
                </span>
                <Barra valor={v} max={max} />
                <b>{pct(v)}</b>
              </summary>
              <div className="cz-where-wrap">
                <Acoes disciplina={d} />
              </div>
              <ul className="cz-sub">
                {assuntos.map(([k, w]) => (
                  <li key={k}>
                    <span className="cz-tier" data-t={faixa(w.provas.size / r.total)}>
                      {faixa(w.provas.size / r.total)}
                    </span>
                    <span>
                      {k.split("|")[1]}
                      <small>
                        {" "}
                        · em {w.provas.size} de {r.total} provas
                      </small>
                    </span>
                    <b>{pct(w.peso)}</b>
                    <Link
                      to="/dashboard/estudo-pc-acre"
                      search={{
                        area:
                          acharTopico(d, k.split("|")[1] ?? "")?.area ?? ESTUDO[d]?.areas[0] ?? "",
                        topic: acharTopico(d, k.split("|")[1] ?? "")?.topic,
                      }}
                      className="cz-mini"
                      aria-label={`Estudar ${k.split("|")[1] ?? ""}`}
                    >
                      Estudar
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          );
        })}
      </div>
    </section>
  );
}

function celula(key: string, v: number, casas = 0) {
  const forte = v > 14;
  return (
    <td
      key={key}
      style={{
        background: `color-mix(in oklab, var(--primary) ${Math.round(Math.min(v / 25, 1) * 85)}%, transparent)`,
        color: forte ? "var(--primary-foreground)" : undefined,
      }}
    >
      {v ? v.toFixed(casas) : ""}
    </td>
  );
}

/** Tabela larga com setas, arrastar e Shift + roda para rolar na horizontal. */
function TabelaRolavel({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ esq: false, dir: false });
  const arrasto = useRef<{ x: number; l: number } | null>(null);
  const medir = () => {
    const el = ref.current;
    if (!el) return;
    setPos({ esq: el.scrollLeft > 4, dir: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
  };
  useEffect(() => {
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, []);
  const rolar = (d: number) =>
    ref.current?.scrollBy({ left: d * Math.max(240, (ref.current?.clientWidth ?? 0) * 0.6), behavior: "smooth" });
  return (
    <div className="cz-scrollx">
      {pos.esq && (
        <button type="button" className="cz-scrollx__btn cz-scrollx__btn--l" aria-label="Rolar para a esquerda" onClick={() => rolar(-1)}>
          ‹
        </button>
      )}
      {pos.dir && (
        <button type="button" className="cz-scrollx__btn cz-scrollx__btn--r" aria-label="Rolar para a direita" onClick={() => rolar(1)}>
          ›
        </button>
      )}
      <div
        ref={ref}
        className="cz-table cz-table--x"
        tabIndex={0}
        onScroll={medir}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") rolar(0.4);
          if (e.key === "ArrowLeft") rolar(-0.4);
        }}
        onWheel={(e) => {
          if (e.shiftKey && ref.current) ref.current.scrollLeft += e.deltaY;
        }}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse" || !ref.current) return;
          arrasto.current = { x: e.clientX, l: ref.current.scrollLeft };
        }}
        onPointerMove={(e) => {
          if (arrasto.current && ref.current) ref.current.scrollLeft = arrasto.current.l - (e.clientX - arrasto.current.x);
        }}
        onPointerUp={() => (arrasto.current = null)}
        onPointerLeave={() => (arrasto.current = null)}
      >
        {children}
      </div>
    </div>
  );
}

function Matriz() {
  const provas = [...selecionar("A"), ...selecionar("D")];
  const cont = useMemo(() => {
    const m = new Map<string, number>();
    for (const [p, , d] of D.q) m.set(`${p}|${d}`, (m.get(`${p}|${d}`) ?? 0) + 1);
    return m;
  }, []);
  return (
    <section className="cz-card">
      <header>
        <h2>Matriz: disciplina × prova (% da prova)</h2>
      </header>
      <TabelaRolavel>
        <table>
          <thead>
            <tr>
              <th>Disciplina</th>
              {provas.map((p) => (
                <th key={p.id} title={`${nomeProva(p)} · ${p.banca}`}>
                  {p.uf}
                  <small>{p.cargo.split(" ")[0]?.slice(0, 9)}</small>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DISCIPLINAS.map((d) => (
              <tr key={d}>
                <th scope="row">{d}</th>
                {provas.map((p) => celula(p.id, ((cont.get(`${p.id}|${d}`) ?? 0) / p.n) * 100))}
              </tr>
            ))}
          </tbody>
        </table>
      </TabelaRolavel>
      <p className="cz-note">Colunas à esquerda: agentes e investigadores; à direita: delegados. Arraste a tabela, use as setas ou Shift + roda do mouse para ver todas as colunas.</p>
    </section>
  );
}

function Bancas() {
  const bancas = BANCAS.filter((b) => selecionar("A", b).length);
  const rs = useMemo(() => bancas.map((b) => agregar(selecionar("A", b))), [bancas]);
  return (
    <section className="cz-card">
      <header>
        <h2>Perfil de cada banca</h2>
      </header>
      <p className="cz-note">
        Peso médio das disciplinas nas provas de agentes de cada banca. A IDECAN é a banca da PC-AC.
      </p>
      <div className="cz-table">
        <table>
          <thead>
            <tr>
              <th>Disciplina</th>
              {bancas.map((b, i) => (
                <th key={b}>
                  {b}
                  <small>{rs[i]?.total} prova(s)</small>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DISCIPLINAS.map((d) => (
              <tr key={d}>
                <th scope="row">{d}</th>
                {rs.map((r, i) => celula(`${bancas[i]}`, r.disc.get(d) ?? 0))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function ProvasMetodo() {
  const bancas = useMemo(() => Array.from(new Set(D.provas.map((p) => p.banca))), []);
  const [banca, setBanca] = useState("");
  const lista = banca ? D.provas.filter((p) => p.banca === banca) : D.provas;
  const total = lista.reduce((t, p) => t + p.n, 0);
  return (
    <div className="cz-pm">
      <section className="cz-card cz-pm__main">
        <header>
          <h2>Provas analisadas</h2>
          <span className="cz-pm__sum">
            <b>{lista.length}</b> provas · <b>{total}</b> questões · <b>{banca ? 1 : bancas.length}</b>{" "}
            {banca ? "banca" : "bancas"}
          </span>
        </header>
        <div className="cz-chips" role="group" aria-label="Filtrar por banca">
          <button type="button" aria-pressed={!banca} onClick={() => setBanca("")}>
            Todas
          </button>
          {bancas.map((b) => (
            <button key={b} type="button" aria-pressed={banca === b} onClick={() => setBanca(banca === b ? "" : b)}>
              {b}
            </button>
          ))}
        </div>
        <div className="cz-table cz-table--flat">
          <table>
            <thead>
              <tr>
                <th>Concurso</th>
                <th>Banca</th>
                <th>Data</th>
                <th>Questões</th>
                <th>Formato</th>
              </tr>
            </thead>
            <tbody>
              {lista.map((p) => (
                <tr key={p.id}>
                  <th scope="row">{nomeProva(p)}</th>
                  <td>{p.banca}</td>
                  <td>{p.data}</td>
                  <td>{p.n}</td>
                  <td>{p.fmt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <aside className="cz-pm__side">
        <details className="cz-fold" open>
          <summary>Ficaram de fora</summary>
          <ul>
            <li>PC-AL agente e escrivão (Cebraspe, prova em 06/12/2026): cadernos objetivos ainda não publicados.</li>
            <li>Cargos de perito e administrativos.</li>
            <li>PC-PE (Cebraspe) e outras: prova só em 2027.</li>
          </ul>
        </details>
        <details className="cz-fold">
          <summary>Como foi feito</summary>
          <ul>
            <li>A disciplina de cada questão vem do bloco do caderno.</li>
            <li>O assunto foi classificado por palavras-chave, numa taxonomia comum a todas as bancas, e conferido por amostragem.</li>
            <li>Disciplina é confiável; no assunto pode haver erro em cerca de 1 a cada 6 questões.</li>
            <li>Leis penais especiais foram separadas de Penal e Processo Penal para mostrar o peso real.</li>
            <li>No Certo/Errado do Cebraspe-DF, cada item conta como uma questão.</li>
            <li>Nenhum texto de prova é reproduzido: só contagens.</li>
          </ul>
        </details>
      </aside>
    </div>
  );
}

/** Cruzamento das provas de Polícia Civil de 2026, como parte da plataforma (sem HTML externo). */
export function CruzamentoProvas() {
  const [aba, setAba] = useState(0);
  return (
    <div className="cz">
      <header className="cz-head">
        <h1>Provas de Polícia Civil 2026</h1>
        <p>Incidência de disciplinas e assuntos nas provas de PC</p>
      </header>
      <div role="tablist" aria-label="Seções do cruzamento" className="cz-tabs">
        {ABAS.map(({ nome, icon: Icon }, i) => (
          <button
            key={nome}
            type="button"
            role="tab"
            aria-selected={aba === i}
            onClick={() => setAba(i)}
          >
            <Icon aria-hidden="true" />
            <span>{nome}</span>
          </button>
        ))}
      </div>
      {aba === 0 && <VisaoGeral />}
      {aba === 1 && <Ranking />}
      {aba === 2 && <FocoPcAc />}
      {aba === 3 && <Matriz />}
      {aba === 4 && <Bancas />}
      {aba === 5 && <ProvasMetodo />}
    </div>
  );
}
