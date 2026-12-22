import { RailHead, useRail } from "@/components/library/RailHead";
import "@/styles/library-explorer.css";
import "@/styles/exam-desk.css";
import "@/styles/trainer-desk.css";
import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Bookmark,
  ChevronDown,
  Database,
  Hash,
  Loader2,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Target,
  TrendingUp,
  X,
} from "lucide-react";
import { QuestionCodeLookup } from "@/components/questions/QuestionCodeLookup";
import { usePlatformQuestionSummary } from "@/hooks/usePlatformQuestionSummary";
import { useCatalogProgress } from "@/lib/catalogProgress";
import type { ExamFocus } from "@/lib/examPotential";
import { topicFilterLabel } from "@/lib/filterTaxonomy";
import type { trainerFilterFacets } from "@/lib/trainerFilters";
import { useAutoAdvance } from "@/lib/trainerPrefs";
import { trainerQuestionQuantityOptions } from "@/lib/trainerSession";

export type OrderMode = "random" | "exam";
/** Filtros que abrem em lista na lateral. */
export type TrainerField =
  | "relevance"
  | "board"
  | "subject"
  | "topic"
  | "contest"
  | "career"
  | "year"
  | "appliedExam"
  | "state"
  | "category"
  | "source"
  | "reviewed";
export type TrainerSetupValues = Record<TrainerField | "difficulty" | "area" | "limit", string> & {
  orderMode: OrderMode;
  includeAnswered: boolean;
};
export interface TrainerExamFocus {
  mode: ExamFocus;
  setMode: (value: ExamFocus) => void;
  counts: Record<ExamFocus, number> | null;
  label: string;
}

const num = (n: number) => n.toLocaleString("pt-BR");
const plural = (n: number, um: string, muitos: string) => `${num(n)} ${n === 1 ? um : muitos}`;
const horas = (m: number) =>
  m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}`;
const CHANCES: [ExamFocus, string][] = [
  ["off", "Todas"],
  ["alta", "Alta"],
  ["alta-media", "Alta e média"],
  ["recentes", "Recentes"],
];
const NIVEIS = [
  ["all", "Todas"],
  ["fácil", "Fácil"],
  ["média", "Média"],
  ["difícil", "Difícil"],
] as const;
const ORIGENS: Record<string, string> = {
  official: "Provas oficiais",
  curated: "Curadoria",
  didactic: "Material didático",
  personal: "Meu caderno",
};
/** Linhas à vista antes de "Mostrar todas". */
const VISIVEIS = 8;

function Grupo({ nome, ativos, aberto, onToggle, children }: { nome: string; ativos: number; aberto: boolean; onToggle: () => void; children: ReactNode }) {
  return (
    <section>
      <button type="button" className="lx-rail__fold" aria-expanded={aberto} onClick={onToggle}>
        <span>
          {nome} {ativos > 0 && <small>{ativos}</small>}
        </span>
        <ChevronDown aria-hidden="true" />
      </button>
      {aberto && children}
    </section>
  );
}

export function TrainerDesk({
  available,
  options,
  facets,
  values,
  onField,
  onDifficulty,
  onLimit,
  onOrder,
  onIncludeAnswered,
  onClearArea,
  focus,
  start,
  loading,
  starting,
  counting,
  review,
  partial,
  notice,
}: {
  available: number;
  options: Partial<Record<TrainerField, string[]>>;
  facets: ReturnType<typeof trainerFilterFacets>;
  values: TrainerSetupValues;
  onField: Record<TrainerField, (value: string) => void>;
  onDifficulty: (value: string) => void;
  onLimit: (value: string) => void;
  onOrder: (value: OrderMode) => void;
  onIncludeAnswered: (value: boolean) => void;
  onClearArea: () => void;
  focus: TrainerExamFocus | null;
  start: () => void;
  /** O acervo ou o histórico ainda não chegou. */
  loading: boolean;
  starting: boolean;
  /** Os números da tela ainda são os da escolha anterior. */
  counting: boolean;
  /** Revisão de erros: a fila já é só do que o aluno errou. */
  review: boolean;
  /** Já dá para começar, mas o resto do acervo continua chegando. */
  partial: boolean;
  notice: ReactNode;
}) {
  const rail = useRail("treinador");
  const [step, setStep] = useState<"rail" | "detail">("detail");
  const [abertos, setAbertos] = useState<string[]>(["Conteúdo"]);
  const [todas, setTodas] = useState(false);
  const [autoAdvance, setAutoAdvance] = useAutoAdvance();
  const summary = usePlatformQuestionSummary().data;
  const lidas = useCatalogProgress();
  const total = summary?.available ?? 0;
  const progresso = total ? Math.min(96, Math.round((lidas / total) * 100)) : undefined;

  const examLabel = (v: string) => v.split("::").join(", ");
  const nomes: Record<TrainerField, [rotulo: string, todos: string, mostrar?: (v: string) => string]> = {
    relevance: ["Edital", "Qualquer edital", () => "PC-AC 2026, Oficial Investigador"],
    board: ["Banca", "Todas as bancas"],
    subject: ["Disciplina", "Todas as disciplinas"],
    topic: [
      "Assunto",
      "Todos os assuntos",
      (v) => (values.subject !== "all" && v.includes("::") ? v.slice(v.indexOf("::") + 2) : topicFilterLabel(v)),
    ],
    contest: ["Concurso", "Todos os concursos"],
    career: ["Cargo", "Todos os cargos"],
    year: ["Ano", "Todos os anos"],
    appliedExam: ["Prova aplicada", "Todas as provas", examLabel],
    state: ["Estado", "Todos os estados"],
    category: ["Carreira", "Todas as carreiras"],
    source: ["Origem", "Todas as origens", (v) => ORIGENS[v] ?? v],
    reviewed: ["Explicação", "Com ou sem exemplo", () => "Com exemplo do dia a dia"],
  };
  const grupos: [string, TrainerField[]][] = [
    ["Conteúdo", ["relevance", "board", "subject", "topic"]],
    ["Prova", ["contest", "career", "year", "appliedExam"]],
    ["Mais filtros", ["state", "category", "source", "reviewed"]],
  ];
  const ligado = (f: TrainerField) => values[f] !== "all" && !!values[f];
  const ativos = grupos.flatMap(([, fs]) => fs.filter(ligado));
  // A disciplina escolhida já é o título.
  const chips = ativos.filter((f) => f !== "subject");
  const extras = (values.difficulty !== "all" ? 1 : 0) + (values.area !== "all" ? 1 : 0) + (focus && focus.mode !== "off" ? 1 : 0);
  const quantos = ativos.length + extras;
  const limpar = () => {
    for (const f of ativos) onField[f]("all");
    onClearArea();
    onDifficulty("all");
    focus?.setMode("off");
  };

  const escolhida = values.subject !== "all";
  const barras = [...(facets.counts[escolhida ? "topic" : "subject"] ?? new Map<string, number>())]
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "pt-BR"));
  const max = barras[0]?.[1] ?? 1;
  // A escolhida nunca some atrás do "mostrar todas".
  const cabeTudo = barras.length <= VISIVEIS + 1;
  const vistas = todas || cabeTudo ? barras : barras.filter(([v], i) => i < VISIVEIS || v === values.topic);
  const usadas = values.limit === "all" ? available : Math.min(available, Number(values.limit) || 0);
  const quantidades = trainerQuestionQuantityOptions(50);
  const ocupado = loading || starting || counting;

  const seletor = (f: TrainerField) => {
    const [rotulo, todos, mostrar = (v: string) => v] = nomes[f];
    const counts = facets.counts[(f === "appliedExam" ? "exam" : f) as keyof typeof facets.counts];
    const lista = (options[f] ?? []).filter((v) => !counts || (counts.get(v) ?? 0) > 0 || v === values[f]);
    return (
      <label key={f} className="sd-field" data-on={ligado(f) || undefined}>
        <span>{rotulo}</span>
        <select value={values[f] || "all"} onChange={(e) => onField[f](e.target.value)}>
          <option value="all">{todos}</option>
          {lista.map((v) => (
            <option key={v} value={v}>
              {mostrar(v)}
              {counts ? ` (${num(counts.get(v) ?? 0)})` : ""}
            </option>
          ))}
        </select>
      </label>
    );
  };

  return (
    <section className="lx sd td" data-step={step} data-rail={rail.mini ? "shut" : undefined} data-loading={loading || undefined} aria-label={review ? "Revisão de erros" : "Treinador de questões"} aria-busy={ocupado}>
      <header className="lx-bar">
        <h1>{review ? "Revisão de erros" : "Treinador de questões"}</h1>
        <nav className="td-links" aria-label="Atalhos">
          {review ? (
            <Link to="/dashboard/question-trainer" search={{}} className="lx-tool">
              <ArrowLeft aria-hidden="true" /> Todas as questões
            </Link>
          ) : (
            <Link to="/dashboard/question-trainer" search={{ mode: "reforco" }} className="lx-tool">
              <RotateCcw aria-hidden="true" /> Revisar erros
            </Link>
          )}
          <Link to="/dashboard/mock-exams" className="lx-tool">
            <Target aria-hidden="true" /> Simulados
          </Link>
          <Link to="/dashboard/notebooks" className="lx-tool">
            <Bookmark aria-hidden="true" /> Cadernos
          </Link>
          <Link to="/dashboard/question-bank" className="lx-tool">
            <Database aria-hidden="true" /> Banco
          </Link>
          <Link to="/dashboard/performance" search={{}} className="lx-tool">
            <TrendingUp aria-hidden="true" /> Desempenho
          </Link>
        </nav>
      </header>
      {(loading || partial) && (
        <div className="td-load">
          <span aria-live="polite">
            {loading
              ? lidas
                ? `Abrindo o acervo: ${num(lidas)} questões lidas`
                : "Abrindo o acervo…"
              : "Você já pode começar. O restante do acervo continua chegando."}
          </span>
          {progresso !== undefined && <progress max={100} value={progresso} aria-label="Acervo carregado" />}
        </div>
      )}
      {notice}
      {values.area !== "all" && (
        <p className="lx-alert">
          Filtro do seu cronograma: <b>{values.area}</b>.{" "}
          <button type="button" onClick={onClearArea}>
            Tirar filtro
          </button>
        </p>
      )}
      <div className="lx-body">
        <aside className="lx-rail" aria-label="Filtros do treino">
          <RailHead title="Filtros do treino" mini={rail.mini} onToggle={rail.toggle} />
          <button type="button" className="lx-back" onClick={() => setStep("detail")}>
            <ArrowLeft aria-hidden="true" /> Voltar ao treino
          </button>
          <div className="lx-rail__scroll">
            {grupos.map(([nome, campos]) => (
              <Grupo
                key={nome}
                nome={nome}
                ativos={campos.filter(ligado).length}
                aberto={abertos.includes(nome)}
                onToggle={() => setAbertos((v) => (v.includes(nome) ? v.filter((x) => x !== nome) : [...v, nome]))}
              >
                {campos.map(seletor)}
              </Grupo>
            ))}
            <Grupo
              nome="Abrir pelo código"
              ativos={0}
              aberto={abertos.includes("codigo")}
              onToggle={() => setAbertos((v) => (v.includes("codigo") ? v.filter((x) => x !== "codigo") : [...v, "codigo"]))}
            >
              <div className="td-code">
                <QuestionCodeLookup variant="compact" />
                <p className="sd-hint">
                  <Hash aria-hidden="true" /> O código aparece no topo de cada questão.
                </p>
              </div>
            </Grupo>
          </div>
          <footer>
            <span aria-live="polite">
              <b>{quantos}</b> {quantos === 1 ? "filtro ativo" : "filtros ativos"}
            </span>
            {quantos > 0 && (
              <button type="button" onClick={limpar}>
                Limpar filtros
              </button>
            )}
          </footer>
        </aside>

        <div className="lx-main">
          <button type="button" className="lx-back" onClick={() => setStep("rail")}>
            <SlidersHorizontal aria-hidden="true" /> Filtros{quantos ? ` (${quantos})` : ""}
          </button>
          <header className="sd-head">
            <div>
              <h2>{escolhida ? values.subject : "Todas as disciplinas"}</h2>
              {chips.length > 0 ? (
                <ul className="td-chips" aria-label="Filtros escolhidos">
                  {chips.map((f) => (
                    <li key={f}>
                      <button type="button" onClick={() => onField[f]("all")} aria-label={`Tirar filtro ${nomes[f][0]}`}>
                        <span>{(nomes[f][2] ?? String)(values[f])}</span> <X aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>Correção na hora, questão por questão, com comentário.</p>
              )}
            </div>
            <dl className="sd-facts" aria-live="polite">
              <div>
                <dt>{review ? "para revisar" : "na sua seleção"}</dt>
                <dd>{loading ? "…" : num(available)}</dd>
              </div>
              {total > 0 && (
                <div>
                  <dt>na plataforma</dt>
                  <dd>{num(total)}</dd>
                </div>
              )}
            </dl>
          </header>
          <div className="sd-cols">
            <section data-counting={counting || undefined}>
              <h3>
                {escolhida ? "Escolha o assunto" : "Escolha a disciplina"}{" "}
                <small>{escolhida ? "ou treine todos juntos" : "ou treine tudo misturado"}</small>
              </h3>
              {escolhida && (
                <button type="button" className="td-up" onClick={() => onField.subject("all")}>
                  <ArrowLeft aria-hidden="true" /> Todas as disciplinas
                </button>
              )}
              {barras.length ? (
                <ul className="sd-bars">
                  {vistas.map(([v, n]) => (
                    <li key={v}>
                      <button
                        type="button"
                        aria-pressed={escolhida ? values.topic === v : undefined}
                        onClick={() => {
                          if (escolhida) return onField.topic(values.topic === v ? "all" : v);
                          setTodas(false);
                          onField.subject(v);
                        }}
                      >
                        <span>{escolhida ? nomes.topic[2]!(v) : v}</span>
                        <b>{num(n)}</b>
                        <i aria-hidden="true">
                          <u style={{ width: `${(n / max) * 100}%` }} />
                        </i>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : loading ? (
                <ul className="sd-bars td-wait" aria-hidden="true">
                  {[92, 78, 70, 55, 48, 36].map((w) => (
                    <li key={w}>
                      <span style={{ width: `${w / 2}%` }} />
                      <i style={{ width: `${w}%` }} />
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="sd-empty">
                  <p>
                    {available
                      ? "Estas questões ainda não têm assunto cadastrado. O treino mistura todas."
                      : review && !quantos
                        ? "Você não tem erros para revisar. Quando errar uma questão, ela volta aqui."
                        : "Nenhuma questão atende a estes filtros. As que você já respondeu ficam de fora."}
                  </p>
                  {quantos > 0 && !available && (
                    <button type="button" className="lx-tool" onClick={limpar}>
                      <RotateCcw aria-hidden="true" /> Limpar filtros
                    </button>
                  )}
                </div>
              )}
              {!cabeTudo && (
                <button type="button" className="td-more" aria-expanded={todas} onClick={() => setTodas(!todas)}>
                  {todas ? "Mostrar menos" : `Mostrar ${escolhida ? "todos os" : "todas as"} ${barras.length}`} <ChevronDown aria-hidden="true" />
                </button>
              )}
              <div className="lx-scene">
                <div>
                  <p>O que você errar aqui volta em Revisar erros até você acertar.</p>
                </div>
              </div>
            </section>

            <section className="sd-side">
              {focus && (
                <>
                  <h3>
                    Chance de cair <small>{focus.label}</small>
                  </h3>
                  <div className="sd-opts td-duo" role="group" aria-label="Chance de cair na prova">
                    {CHANCES.map(([id, nome]) => {
                      const n = focus.counts?.[id];
                      return (
                        <button key={id} type="button" aria-pressed={focus.mode === id} disabled={!focus.counts || (id !== "off" && !n)} onClick={() => focus.setMode(id)}>
                          {nome}
                          <small>{n === undefined ? "…" : num(n)}</small>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
              <h3>Dificuldade</h3>
              <div className="sd-opts td-tall" role="group" aria-label="Dificuldade">
                {NIVEIS.map(([id, nome]) => {
                  const n = id === "all" ? facets.totals["difficulty"] : (facets.counts["difficulty"]?.get(id) ?? 0);
                  return (
                    <button key={id} type="button" aria-pressed={values.difficulty === id} disabled={id !== "all" && !n && values.difficulty !== id} onClick={() => onDifficulty(id)}>
                      {nome}
                      <small>{loading ? "…" : num(n ?? 0)}</small>
                    </button>
                  );
                })}
              </div>
              <h3>Quantas questões</h3>
              <div className="sd-opts td-qty" role="group" aria-label="Quantidade de questões">
                {[...quantidades, "all"].map((q) => (
                  <button
                    key={q}
                    type="button"
                    aria-pressed={
                      values.limit === q ||
                      (q === "all" && available > 0 && !quantidades.includes(values.limit) && values.limit === String(available))
                    }
                    disabled={loading || !available || (q !== "all" && Number(q) > available)}
                    onClick={() => onLimit(q)}
                  >
                    {q === "all" ? "Todas" : q}
                  </button>
                ))}
              </div>
              <h3>Ordem</h3>
              <div className="sd-opts td-duo" role="group" aria-label="Ordem das questões">
                {(
                  [
                    ["random", "Misturada"],
                    ["exam", "Como na prova"],
                  ] as const
                ).map(([id, nome]) => (
                  <button key={id} type="button" aria-pressed={values.orderMode === id} onClick={() => onOrder(id)}>
                    {nome}
                  </button>
                ))}
              </div>
              <div className="td-switches">
                {!review && (
                  <button type="button" className="sd-switch" role="switch" aria-checked={values.includeAnswered} title="Servem para rever. Não contam de novo no ranking." onClick={() => onIncludeAnswered(!values.includeAnswered)}>
                    <b>Rever as já respondidas</b>
                    <i aria-hidden="true" />
                  </button>
                )}
                <button type="button" className="sd-switch" role="switch" aria-checked={autoAdvance} title="A próxima questão abre depois do aviso de acerto." onClick={() => setAutoAdvance(!autoAdvance)}>
                  <b>Avançar sozinho ao acertar</b>
                  <i aria-hidden="true" />
                </button>
              </div>
            </section>
          </div>
          <footer className="sd-foot">
            <small aria-live="polite">
              {loading
                ? "O início libera assim que as questões chegarem."
                : usadas
                  ? `${plural(usadas, "questão", "questões")}, cerca de ${horas(Math.max(1, usadas * 2))}.`
                  : "Ajuste os filtros para liberar o início."}
            </small>
            <button type="button" className="lx-go" disabled={!available || ocupado} onClick={start}>
              {loading || starting ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Play aria-hidden="true" />}
              {review ? "Iniciar revisão" : "Iniciar treino"}
            </button>
          </footer>
        </div>
      </div>
    </section>
  );
}
