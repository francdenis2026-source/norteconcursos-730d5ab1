import { RailHead, useRail } from "@/components/library/RailHead";
import "@/styles/library-explorer.css";
import "@/styles/exam-desk.css";
import { useMemo, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BarChart3,
  BookOpenCheck,
  ChevronDown,
  FileText,
  History,
  Info,
  Lock,
  Play,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Trophy,
  X,
} from "lucide-react";
import { AttemptHistoryItem } from "@/components/dashboard/AttemptHistoryList";
import type { AttemptWithDetails } from "@/lib/attemptHistory";
import { examCoverage } from "@/lib/examCoverage";
import type { SimulatorQuestion, simulatorPapers } from "@/lib/simulatorSession";

export type SimulatorPaper = ReturnType<typeof simulatorPapers>[number];
export interface SimulatorFilter {
  group: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  all: string;
  items: { value: string; label: string }[];
}
type Aba = "paper" | "custom" | "history";

const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
const num = (n: number) => n.toLocaleString("pt-BR");
const horas = (m: number) =>
  m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60}` : ""}`;

/** Tempo da lista mais próximo de 2 min 30 s por questão. */
export function suggestedDuration(questions: number, durations: number[]) {
  const alvo = questions * 2.5;
  return durations.reduce((a, b) => (Math.abs(b - alvo) < Math.abs(a - alvo) ? b : a));
}

function ritmo(minutos: number, questoes: number) {
  if (!questoes) return "Escolha a prova para ver o ritmo.";
  const s = Math.round((minutos * 60) / questoes);
  const texto = s < 60 ? `${s} s` : `${Math.floor(s / 60)} min${s % 60 ? ` ${s % 60} s` : ""}`;
  return `${texto} por questão${s < 60 ? ". Está apertado: dê mais tempo." : "."}`;
}

function porDisciplina(questions: SimulatorQuestion[]) {
  const total = new Map<string, number>();
  for (const q of questions) total.set(q.subject, (total.get(q.subject) ?? 0) + 1);
  return [...total].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "pt-BR"));
}

function Barra({ nome, n, max }: { nome: string; n: number; max: number }) {
  return (
    <>
      <span>{nome}</span>
      <b>{num(n)}</b>
      <i aria-hidden="true">
        <u style={{ width: `${(n / max) * 100}%` }} />
      </i>
    </>
  );
}

function Opcoes({
  rotulo,
  valores,
  atual,
  mostrar,
  onChange,
}: {
  rotulo: string;
  valores: number[];
  atual: number;
  mostrar: (n: number) => string;
  onChange: (n: number) => void;
}) {
  return (
    <div className="sd-opts" role="group" aria-label={rotulo}>
      {(valores.includes(atual) ? valores : [...valores, atual].sort((a, b) => a - b)).map((v) => (
        <button key={v} type="button" aria-pressed={v === atual} onClick={() => onChange(v)}>
          {mostrar(v)}
        </button>
      ))}
    </div>
  );
}

export function SimulatorDesk(p: {
  title: string;
  isEnem: boolean;
  paperMode: boolean;
  onMode: (mode: "paper" | "custom") => void;
  papers: SimulatorPaper[];
  paper: SimulatorPaper | undefined;
  onPaper: (key: string) => void;
  filters: SimulatorFilter[];
  onClear: () => void;
  /** Tudo o que os filtros deixam passar, já sem as repetidas quando a opção está ligada. */
  pool: SimulatorQuestion[];
  subject: string;
  onSubject: (subject: string) => void;
  name: string;
  onName: (name: string) => void;
  limit: number;
  limits: number[];
  onLimit: (n: number) => void;
  duration: number;
  durations: number[];
  onDuration: (n: number) => void;
  onlyNew: boolean;
  onOnlyNew: (on: boolean) => void;
  repeated: number;
  isRepeated: (q: SimulatorQuestion) => boolean;
  historyLoading: boolean;
  count: number;
  canStart: boolean;
  onStart: () => void;
  notice: ReactNode;
  alert: ReactNode;
  history: AttemptWithDetails[];
  historyUnavailable: boolean;
  total: number;
}) {
  const [historico, setHistorico] = useState(false);
  const rail = useRail(p.paperMode ? "provas" : "simulado");
  const [step, setStep] = useState<"rail" | "detail">(p.paperMode ? "rail" : "detail");
  const [query, setQuery] = useState("");
  const [fechados, setFechados] = useState<string[]>(["Origem"]);
  const aba: Aba = historico ? "history" : p.paperMode ? "paper" : "custom";

  const grupos = useMemo(() => {
    const words = fold(query).trim().split(/\s+/).filter(Boolean);
    const anos = new Map<number, SimulatorPaper[]>();
    for (const x of p.papers) {
      if (!words.every((w) => fold(x.title).includes(w))) continue;
      const ano = Number(x.question.year);
      anos.set(ano, [...(anos.get(ano) ?? []), x]);
    }
    return [...anos];
  }, [p.papers, query]);
  const achadas = grupos.reduce((s, [, l]) => s + l.length, 0);
  const materias = useMemo(
    () => porDisciplina(aba === "paper" ? (p.paper?.questions ?? []) : p.pool),
    [aba, p.paper, p.pool],
  );
  const max = materias[0]?.[1] ?? 1;
  const ineditas = p.paper ? p.paper.questions.filter((q) => !p.isRepeated(q)).length : 0;
  const ativos = p.filters.filter((f) => f.value !== "all" && f.items.some((i) => i.value === f.value)).length;
  const media = p.history.length
    ? Math.round(p.history.reduce((s, i) => s + i.accuracy, 0) / p.history.length)
    : null;
  const dobrar = (g: string) =>
    setFechados((v) => (v.includes(g) ? v.filter((x) => x !== g) : [...v, g]));
  const ir = (a: Aba) => {
    setHistorico(a === "history");
    if (a !== "history") p.onMode(a);
    setStep(a === "paper" ? "rail" : "detail");
  };
  const abas: [Aba, string, typeof FileText][] = [
    ...(p.isEnem ? [] : [["paper", "Prova pronta", FileText] as [Aba, string, typeof FileText]]),
    ["custom", "Montar o meu", SlidersHorizontal],
    ["history", "Histórico", History],
  ];

  const tempo = (
    <>
      <h3>Tempo de prova</h3>
      <Opcoes rotulo="Tempo de prova" valores={p.durations} atual={p.duration} mostrar={horas} onChange={p.onDuration} />
      <p className="sd-hint" aria-live="polite">
        {ritmo(p.duration, p.count)}
      </p>
    </>
  );
  const iniciar = (
    <button type="button" className="lx-go" disabled={!p.canStart} onClick={p.onStart}>
      <Play aria-hidden="true" /> Iniciar simulado
    </button>
  );

  return (
    <section className="lx sd" data-step={step} data-rail={rail.mini ? "shut" : undefined} aria-label={p.title}>
      <header className="lx-bar">
        <h1>{p.title}</h1>
        <div className="sd-seg" role="group" aria-label="Tipo de simulado">
          {abas.map(([id, texto, Icone]) => (
            <button key={id} type="button" aria-pressed={aba === id} onClick={() => ir(id)}>
              <Icone aria-hidden="true" /> {texto}
            </button>
          ))}
        </div>
        <p className="sd-lead">
          O gabarito aparece só no final. Para corrigir a cada questão, use o{" "}
          <Link to="/dashboard/question-trainer" search={p.isEnem ? { contest: "ENEM" } : {}}>
            Treinador
          </Link>
          .
        </p>
        {p.isEnem && (
          <Link to="/dashboard/enem" className="lx-tool">
            <ArrowLeft aria-hidden="true" /> Área ENEM
          </Link>
        )}
      </header>
      {p.alert}
      <div className="lx-body">
        {aba === "paper" && (
          <aside className="lx-rail" aria-label="Provas cadastradas">
            <RailHead title="Provas cadastradas" mini={rail.mini} onToggle={rail.toggle} />
            <div className="lx-find">
              <Search aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Buscar prova por concurso, cargo, banca ou ano"
                placeholder="Concurso, cargo, banca ou ano"
              />
              {query && (
                <button type="button" aria-label="Limpar busca" onClick={() => setQuery("")}>
                  <X aria-hidden="true" />
                </button>
              )}
            </div>
            <div className="lx-rail__scroll">
              {grupos.map(([ano, lista]) => {
                const aberto = !!query || !fechados.includes(String(ano));
                return (
                  <section key={ano}>
                    <button type="button" className="lx-rail__fold" aria-expanded={aberto} onClick={() => dobrar(String(ano))}>
                      <span>
                        {ano || "Sem ano"} <small>{lista.length}</small>
                      </span>
                      <ChevronDown aria-hidden="true" />
                    </button>
                    {aberto && (
                      <ul>
                        {lista.map((x) => (
                          <li key={x.key}>
                            <button
                              type="button"
                              className="sd-paper"
                              aria-current={p.paper?.key === x.key ? "true" : undefined}
                              onClick={() => {
                                p.onPaper(x.key);
                                setStep("detail");
                              }}
                            >
                              <span>
                                <b>{x.question.contest}</b>
                                <small>{x.question.career}</small>
                              </span>
                              <em title={`${x.questions.length} questões`}>{x.questions.length}</em>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                );
              })}
              {!achadas && <p className="sd-hint">Nenhuma prova encontrada. Tente outro termo ou monte o seu simulado.</p>}
            </div>
            <footer>
              <span aria-live="polite">
                <b>{achadas}</b> {achadas === 1 ? "prova" : "provas"}
              </span>
              <span>número de questões ao lado</span>
            </footer>
          </aside>
        )}
        {aba === "custom" && (
          <aside className="lx-rail" aria-label="Filtros do simulado">
            <RailHead title="Filtros do simulado" mini={rail.mini} onToggle={rail.toggle} />
            <div className="lx-rail__scroll">
              {[...new Set(p.filters.map((f) => f.group))].map((g) => (
                <section key={g}>
                  <button type="button" className="lx-rail__fold" aria-expanded={!fechados.includes(g)} onClick={() => dobrar(g)}>
                    {g} <ChevronDown aria-hidden="true" />
                  </button>
                  {!fechados.includes(g) &&
                    p.filters
                      .filter((f) => f.group === g)
                      .map((f) => (
                        <label key={f.label} className="sd-field" data-on={f.value !== "all" || undefined}>
                          <span>{f.label}</span>
                          <select value={f.value} onChange={(e) => f.onChange(e.target.value)}>
                            <option value="all">{f.all}</option>
                            {f.items.map((i) => (
                              <option key={i.value} value={i.value}>
                                {i.label}
                              </option>
                            ))}
                          </select>
                        </label>
                      ))}
                </section>
              ))}
            </div>
            <footer>
              <span>
                <b>{ativos}</b> {ativos === 1 ? "filtro ativo" : "filtros ativos"}
              </span>
              <button type="button" onClick={p.onClear}>
                Limpar filtros
              </button>
            </footer>
          </aside>
        )}
        {aba === "history" && (
          <aside className="lx-rail" aria-label="Resumo dos simulados">
            <div className="lx-rail__scroll">
              <dl className="sd-sum">
                <div>
                  <dt>Simulados feitos</dt>
                  <dd>{num(p.total)}</dd>
                </div>
                <div>
                  <dt>Aproveitamento médio</dt>
                  <dd>{media === null ? "sem dados" : `${media}%`}</dd>
                </div>
              </dl>
              <nav className="sd-links" aria-label="Atalhos">
                <Link to="/dashboard/performance">
                  <BarChart3 aria-hidden="true" /> Meu desempenho
                </Link>
                <Link to="/dashboard/ranking" search={{ section: "simulators", period: "all", page: 1, size: 20, q: "" }}>
                  <Trophy aria-hidden="true" /> Ranking de simulados
                </Link>
                <Link to="/dashboard/question-bank">
                  <BookOpenCheck aria-hidden="true" /> Acervo de questões
                </Link>
              </nav>
            </div>
          </aside>
        )}

        <div className="lx-main">
          <button type="button" className="lx-back" onClick={() => setStep("rail")}>
            <ArrowLeft aria-hidden="true" />{" "}
            {aba === "paper" ? "Todas as provas" : aba === "custom" ? `Filtros${ativos ? ` (${ativos})` : ""}` : "Resumo e atalhos"}
          </button>
          {aba === "paper" && p.paper && (
            <>
              <header className="sd-head">
                <div>
                  <h2>{p.paper.question.contest}</h2>
                  <p>
                    {p.paper.question.career}, banca {p.paper.question.board}, {p.paper.question.year}
                  </p>
                </div>
                <dl className="sd-facts">
                  <div>
                    <dt>questões</dt>
                    <dd>{num(p.paper.questions.length)}</dd>
                  </div>
                  <div>
                    <dt>{materias.length === 1 ? "disciplina" : "disciplinas"}</dt>
                    <dd>{materias.length}</dd>
                  </div>
                  <div>
                    <dt>{ineditas === 1 ? "inédita para você" : "inéditas para você"}</dt>
                    <dd>{p.historyLoading ? "…" : num(ineditas)}</dd>
                  </div>
                </dl>
              </header>
              <div className="sd-cols">
                <section>
                  <h3>
                    Como a prova se divide <small>toque para treinar a disciplina</small>
                  </h3>
                  <ul className="sd-bars">
                    {materias.map(([nome, n]) => (
                      <li key={nome}>
                        <Link to="/dashboard/question-trainer" search={{ contest: p.paper!.question.contest, subject: nome }}>
                          <Barra nome={nome} n={n} max={max} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="lx-scene">
                    <div>
                      <p>Reserve o tempo inteiro antes de começar: a prova não pausa.</p>
                    </div>
                  </div>
                </section>
                <section className="sd-side">
                  {tempo}
                  <details className="lx-fold sd-about">
                    <summary>
                      <Info aria-hidden="true" /> O que entra neste caderno <ChevronDown aria-hidden="true" />
                    </summary>
                    <p>
                      Todas as questões disponíveis desta prova, sem sorteio. Itens anulados ou ainda não
                      cadastrados ficam de fora, então o caderno pode estar parcial. Confira a duração oficial
                      no edital.
                    </p>
                  </details>
                  {p.notice}
                </section>
              </div>
              <footer className="sd-foot">
                <small>
                  {examCoverage(p.paper.question, p.count) ??
                    `${p.count} ${p.count === 1 ? "questão" : "questões"} em ${horas(p.duration)}. O tempo só começa depois que você confirmar.`}
                </small>
                {iniciar}
              </footer>
            </>
          )}
          {aba === "paper" && !p.paper && (
            <div className="lx-none">
              <FileText aria-hidden="true" />
              <h2>Nenhuma prova cadastrada</h2>
              <p>Monte o seu simulado com as questões do acervo.</p>
              <button type="button" className="lx-go" onClick={() => ir("custom")}>
                Montar o meu
              </button>
            </div>
          )}
          {aba === "custom" && (
            <>
              <header className="sd-head">
                <div>
                  <label className="sd-name">
                    <span className="sr-only">Nome do meu simulado</span>
                    <input maxLength={120} value={p.name} onChange={(e) => p.onName(e.target.value)} placeholder="Nome do simulado" />
                  </label>
                  <p>Toque no nome para mudar. As questões são sorteadas sem repetição.</p>
                </div>
                <dl className="sd-facts" aria-live="polite">
                  <div>
                    <dt>{p.pool.length === 1 ? "questão disponível" : "questões disponíveis"}</dt>
                    <dd>{num(p.pool.length)}</dd>
                  </div>
                  <div>
                    <dt>{materias.length === 1 ? "disciplina" : "disciplinas"}</dt>
                    <dd>{materias.length}</dd>
                  </div>
                </dl>
              </header>
              <div className="sd-cols">
                <section>
                  <h3>
                    De onde vêm as questões{" "}
                    <small>{p.subject === "all" ? "toque para ficar só com uma" : "toque de novo para ver todas"}</small>
                  </h3>
                  {materias.length ? (
                    <ul className="sd-bars">
                      {materias.map(([nome, n]) => (
                        <li key={nome}>
                          <button type="button" aria-pressed={p.subject === nome} onClick={() => p.onSubject(p.subject === nome ? "all" : nome)}>
                            <Barra nome={nome} n={n} max={max} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="sd-empty">
                      <p>
                        {p.onlyNew && p.repeated
                          ? "Você já respondeu tudo o que estes filtros trazem. Desligue “Só questões inéditas” ou mude os filtros."
                          : "Nenhuma questão atende a estes filtros."}
                      </p>
                      <button type="button" className="lx-tool" onClick={p.onClear}>
                        <RotateCcw aria-hidden="true" /> Limpar filtros
                      </button>
                    </div>
                  )}
                  <div className="lx-scene">
                    <div>
                      <p>Misture disciplinas para treinar como na prova de verdade.</p>
                    </div>
                  </div>
                </section>
                <section className="sd-side">
                  <h3>Quantidade de questões</h3>
                  <Opcoes rotulo="Quantidade de questões" valores={p.limits} atual={p.limit} mostrar={String} onChange={p.onLimit} />
                  {p.pool.length > 0 && p.pool.length < p.limit && (
                    <p className="sd-hint" data-warn="">
                      Só há {p.pool.length} com estes filtros; a prova terá {p.count}.
                    </p>
                  )}
                  {tempo}
                  <button type="button" className="sd-switch" role="switch" aria-checked={p.onlyNew} aria-describedby="only-new-help" onClick={() => p.onOnlyNew(!p.onlyNew)}>
                    <b>Só questões inéditas</b>
                    <i aria-hidden="true" />
                  </button>
                  <p id="only-new-help" className="sd-hint">
                    {p.historyLoading
                      ? "Conferindo o que você já respondeu…"
                      : p.onlyNew
                        ? `${num(p.repeated)} que você já respondeu ${p.repeated === 1 ? "fica" : "ficam"} de fora.`
                        : `${num(p.repeated)} já respondidas podem entrar: valem na nota, mas não somam pontos no ranking.`}
                  </p>
                  {p.notice}
                </section>
              </div>
              <footer className="sd-foot">
                <small>
                  {p.count
                    ? `${p.count} ${p.count === 1 ? "questão" : "questões"} em ${horas(p.duration)}. O tempo só começa depois que você confirmar.`
                    : "Ajuste os filtros para liberar o início."}
                </small>
                {iniciar}
              </footer>
            </>
          )}
          {aba === "history" && (
            <>
              <header className="sd-head">
                <div>
                  <h2>Últimos simulados</h2>
                  <p>Nota, tempo e acertos das tentativas concluídas.</p>
                </div>
              </header>
              {p.historyUnavailable ? (
                <p className="lx-alert">O histórico está indisponível agora. Tente de novo em alguns minutos.</p>
              ) : p.history.length ? (
                <ul className="sd-hist" aria-label="Últimas tentativas">
                  {p.history.map((i) => (
                    <AttemptHistoryItem key={i.id} item={i} />
                  ))}
                </ul>
              ) : (
                <>
                  <div className="lx-none">
                    <Trophy aria-hidden="true" />
                    <h2>Nenhum simulado concluído</h2>
                    <p>Termine o primeiro para acompanhar sua evolução aqui.</p>
                    <button type="button" className="lx-go" onClick={() => ir(p.isEnem ? "custom" : "paper")}>
                      Escolher uma prova
                    </button>
                  </div>
                  <div className="lx-scene">
                    <div>
                      <p>Fazer prova com tempo é o treino mais parecido com o dia do concurso.</p>
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
