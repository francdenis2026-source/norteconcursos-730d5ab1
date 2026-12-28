import * as React from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, BookOpen, BrainCircuit, PanelRightClose, PanelRightOpen, SlidersHorizontal } from "lucide-react";
import { DisciplineRail, ExamColumns, ExamTabs, Finder, TopicLines } from "@/components/exam-board/ExamParts";
import { PlanGate } from "@/components/dashboard/PlanGate";
import { LockedState } from "@/components/dashboard/PageHero";
import { ReadingLines } from "@/components/library/LawWindow";
import { useRail } from "@/components/library/RailHead";
import { useAuthStatus } from "@/hooks/useDashboard";
import { careerOptions, confidence, examKey, orgOptions, type Confidence } from "@/lib/bancaProfile";
import { ALL_BOARDS, HOME_BOARD, loadBoardHistory, loadBoardNames } from "@/lib/boardHistory";
import { boardView, shortContest, subjectTopics, trapSummary, type HistoryRow } from "@/lib/boardStats";
import { focused, keepFocus, percent } from "@/lib/examFocus";

const POLICE = "Polícia Civil";
const COLUMNS = 14;
const EMPTY: HistoryRow[] = [];
const SAMPLE: Record<Confidence, string> = {
  alta: "Amostra grande: a leitura é confiável.",
  media: "Amostra média: use como orientação, junto com o edital.",
  baixa: "Amostra pequena: os percentuais podem mudar bastante com uma prova nova.",
  insuficiente: "Poucas provas neste recorte: use só como referência e siga o edital.",
};
const TREND = { sobe: "Pesou mais na prova mais recente do que na média das anteriores.", cai: "Pesou menos na prova mais recente do que na média das anteriores.", estavel: "Peso estável entre as provas." } as const;
const count = (n: number, one: string, many: string) => `${n.toLocaleString("pt-BR")} ${n === 1 ? one : many}`;

/** O que uma banca realmente cobrou nas provas já aplicadas: pesos, assuntos e jeito de perguntar. */
export function BoardHistory({ initialBoard = HOME_BOARD }: { initialBoard?: string }) {
  const { user, isLoading: authLoading } = useAuthStatus();
  const real = !!user && user.id !== "demo-user";
  const uid = user?.id ?? "";
  const [board, setBoard] = React.useState(initialBoard);

  const names = useQuery({ queryKey: ["historico-bancas-v1", uid], enabled: real, staleTime: Infinity, queryFn: () => loadBoardNames(uid) });
  const boards = names.data ?? [];
  const raw = boards.find((b) => b.board === board)?.names;
  const ready = board === HOME_BOARD || board === ALL_BOARDS || !!raw;
  const query = useQuery({
    queryKey: ["historico-banca-v1", board, uid],
    enabled: real && ready,
    staleTime: Infinity,
    queryFn: () => loadBoardHistory(uid, board, raw ?? []),
  });

  if (!authLoading && !real)
    return <LockedState image="field-map" title="O que a banca cobra" description="Entre na sua conta para ver o que a IDECAN e as outras bancas cobraram nas provas já aplicadas." />;

  const select = (
    <label className="eb-pick">
      <span className="sr-only">Banca</span>
      <select value={board} onChange={(e) => setBoard(e.target.value)}>
        <option value={HOME_BOARD}>IDECAN, banca da PC-AC</option>
        {boards.filter((b) => b.board !== HOME_BOARD).map((b) => (
          <option key={b.board} value={b.board}>
            {b.board}
          </option>
        ))}
        <option value={ALL_BOARDS}>Todas as bancas</option>
      </select>
    </label>
  );
  // A IDECAN é aberta a todos; as demais seguem o plano, como antes.
  const gate = board === HOME_BOARD ? null : board === ALL_BOARDS ? "editalRadar" : "bankProfile";
  const content = (
    <HistoryWindow
      key={board}
      board={board}
      rows={query.data ?? EMPTY}
      loading={authLoading || query.isPending}
      failed={query.isError || (!ready && names.isError)}
      onRetry={() => void (names.isError ? names.refetch() : query.refetch())}
      select={select}
    />
  );
  return gate ? (
    <PlanGate feature={gate} title={gate === "bankProfile" ? "Perfil das outras bancas" : "Panorama de todas as bancas"}>
      {content}
    </PlanGate>
  ) : (
    content
  );
}

function HistoryWindow({ board, rows, loading, failed, onRetry, select }: {
  board: string;
  rows: HistoryRow[];
  loading: boolean;
  failed: boolean;
  onRetry: () => void;
  select: React.ReactNode;
}) {
  const rail = useRail("prova-banca");
  const side = useRail("prova-banca-apoio");
  const [step, setStep] = React.useState<"rail" | "detail">("detail");
  const [filters, setFilters] = React.useState(false);
  const [orgChoice, setOrg] = React.useState<string | null>(null);
  const [career, setCareer] = React.useState("");
  const [contest, setContest] = React.useState<string | null>(null);
  const [edital, setEdital] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [picked, setPicked] = React.useState<string | null>(null);

  const orgs = React.useMemo(() => orgOptions(rows), [rows]);
  const org = orgChoice ?? (orgs.some((o) => o.value === POLICE) ? POLICE : "");
  const inOrg = React.useMemo(() => (org ? rows.filter((r) => r.org === org) : rows), [rows, org]);
  const careers = React.useMemo(() => careerOptions(inOrg), [inOrg]);
  const view = React.useMemo(() => boardView(career ? inOrg.filter((r) => r.career === career) : inOrg), [inOrg, career]);

  const subjects = React.useMemo(
    () => view.subjects.filter((s) => !edital || view.edital.has(s.subject)).map((s) => ({ ...s, name: s.subject })),
    [view, edital],
  );
  const active = subjects.find((s) => s.subject === picked) ?? focused(subjects);
  // A amostra da banca pode ser grande e a da disciplina, não: o aviso vale para o que está na tela.
  const activeItems = active ? view.exams.reduce((n, e) => n + (e.subjects.get(active.subject) ?? 0), 0) : 0;
  const exam = view.exams.find((e) => e.key === contest) ?? null;
  const term = search.trim().toLocaleLowerCase("pt-BR");
  const thin = !term && !!active && (activeItems < 20 || active.exams < 2);

  // Com busca, a lista mostra o assunto em qualquer disciplina; sem ela, só na disciplina aberta.
  const topics = React.useMemo(() => {
    const scope = exam ? view.rows.filter((r) => examKey(r) === exam.key) : view.rows;
    const from = term ? subjects.map((s) => s.subject) : active ? [active.subject] : [];
    return from
      .flatMap((subject) => subjectTopics(scope, subject).map((t) => ({ ...t, subject })))
      .filter((t) => (!edital || t.edital) && (!term || `${t.label ?? ""} ${t.subject}`.toLocaleLowerCase("pt-BR").includes(term)))
      .sort((a, b) => (term ? b.exams.size - a.exams.size || b.items - a.items : 0));
  }, [view, exam, term, active, subjects, edital]);

  const traps = React.useMemo(() => trapSummary(view.rows), [view]);
  const max = Math.max(0.0001, ...subjects.map((s) => s.share));
  const shownExams = view.exams.slice(-COLUMNS);
  const years = view.exams.length ? [view.exams[0]!.year, view.exams[view.exams.length - 1]!.year] : null;
  const source = board === ALL_BOARDS ? {} : { board };
  const activeFilters = Number(!!career) + Number(orgChoice !== null && orgChoice !== POLICE) + Number(edital) + Number(!!exam);
  const pick = (id: string) => {
    setPicked(id);
    keepFocus(id);
    setSearch("");
    setStep("detail");
  };

  return (
    <section className="lx sd eb" data-step={step} data-rail={rail.mini ? "mini" : undefined} aria-busy={loading || undefined} aria-label="O que a banca cobra">
      <header className="lx-bar">
        <ExamTabs active={1} />
        {select}
        <Finder value={search} onChange={setSearch} placeholder="Buscar assunto" />
        <button type="button" className="lx-tool" aria-expanded={filters} onClick={() => setFilters(!filters)}>
          <SlidersHorizontal aria-hidden="true" /> Filtros {activeFilters > 0 && <b>{activeFilters}</b>}
        </button>
      </header>
      {filters && (
        <div className="lx-filters">
          <label>
            Órgão
            <select value={org} onChange={(e) => { setOrg(e.target.value); setCareer(""); setContest(null); }}>
              <option value="">Todos os órgãos</option>
              {orgs.map((o) => <option key={o.value} value={o.value}>{o.value}</option>)}
            </select>
          </label>
          <label>
            Cargo
            <select value={career} onChange={(e) => { setCareer(e.target.value); setContest(null); }}>
              <option value="">Todos os cargos</option>
              {careers.map((c) => <option key={c.value} value={c.value}>{c.value}</option>)}
            </select>
          </label>
          <label>
            Prova
            <select value={exam?.key ?? ""} onChange={(e) => setContest(e.target.value || null)}>
              <option value="">Todas as provas</option>
              {[...view.exams].reverse().map((e) => <option key={e.key} value={e.key}>{e.contest} ({e.year})</option>)}
            </select>
          </label>
          <label className="eb-check">
            <input type="checkbox" checked={edital} onChange={(e) => setEdital(e.target.checked)} /> Só o que está no edital da PC-AC
          </label>
        </div>
      )}

      <div className="lx-body">
        <DisciplineRail
          title="Peso médio por prova"
          mini={rail.mini}
          onToggle={rail.toggle}
          active={term ? null : (active?.subject ?? null)}
          onPick={pick}
          groups={[{ items: subjects.map((s) => ({ id: s.subject, name: s.subject, bar: s.share / max, value: percent(s.share) })) }]}
          footer={
            view.exams.length > 0 && (
              <span>
                <b>{count(view.exams.length, "prova", "provas")}</b> {org ? `de ${org}` : ""}
                {years && (years[0] === years[1] ? `, ${years[0]}` : `, ${years[0]} a ${years[1]}`)}
              </span>
            )
          }
        />

        <div className="lx-main">
          <button type="button" className="lx-back" onClick={() => setStep("rail")}>
            <ArrowLeft aria-hidden="true" /> Todas as disciplinas
          </button>
          {failed ? (
            <div className="lx-none">
              <h2>As provas não carregaram</h2>
              <p>Verifique a conexão e tente de novo.</p>
              <button type="button" className="lx-go" onClick={onRetry}>Tentar de novo</button>
            </div>
          ) : loading ? (
            <>
              <p className="sr-only" role="status">Carregando o histórico da banca</p>
              <ReadingLines />
            </>
          ) : !active ? (
            <div className="lx-none">
              <h2>Nenhuma prova neste recorte</h2>
              <p>Escolha outro órgão ou cargo nos filtros.</p>
              <button type="button" className="lx-go" onClick={() => { setOrg(""); setCareer(""); setEdital(false); setContest(null); }}>Limpar filtros</button>
            </div>
          ) : (
            <div className="eb-split" data-side={side.mini ? "shut" : undefined}>
              <article className="eb-open">
                <header className="eb-head">
                  <div>
                    <h2>{term ? `Assuntos com “${search.trim()}”` : active.subject}</h2>
                    <p>
                      {term
                        ? `Em todas as disciplinas cobradas ${board === ALL_BOARDS ? "por todas as bancas" : `pela ${board}`}.`
                        : `${percent(active.share)} da prova em média, cerca de ${count(Math.round(active.avgItems), "questão", "questões")}. Apareceu em ${active.exams} de ${count(view.exams.length, "prova", "provas")}.`}
                    </p>
                  </div>
                  {!term && (
                    <span className="lx-acts">
                      <Link to="/dashboard/library" search={{ collection: "subjects", discipline: active.subject, back: "/dashboard/inteligencia-idecan" }}>
                        <BookOpen aria-hidden="true" /> Estudar
                      </Link>
                      <Link to="/dashboard/question-trainer" search={{ ...source, source: "official", subject: active.subject, ...(exam ? { contest: exam.contest } : {}) }} className="lx-go">
                        <BrainCircuit aria-hidden="true" /> Treinar
                      </Link>
                    </span>
                  )}
                  <button type="button" className="eb-fold" aria-expanded={!side.mini} aria-label={side.mini ? "Abrir painel: como a banca pergunta" : "Recolher painel: como a banca pergunta"} title={side.mini ? "Abrir painel" : "Recolher painel"} onClick={side.toggle}>
                    {side.mini ? <PanelRightOpen aria-hidden="true" /> : <PanelRightClose aria-hidden="true" />}
                  </button>
                </header>
                {!term && (
                  <ExamColumns
                    title={view.exams.length > COLUMNS ? `Peso nas ${COLUMNS} provas mais recentes` : "Peso em cada prova"}
                    average={active.share}
                    active={exam?.key ?? null}
                    onPick={setContest}
                    columns={shownExams.map((e) => {
                      const items = e.subjects.get(active.subject) ?? 0;
                      return { key: e.key, top: shortContest(e.contest), bottom: String(e.year), full: `${e.contest} (${e.year})`, items, total: e.items, share: items / e.items };
                    })}
                  />
                )}
                <div className="eb-sub">
                  <h3>{exam ? `Assuntos em ${shortContest(exam.contest)} ${exam.year}` : "Assuntos que mais caíram"}</h3>
                  {exam && <button type="button" className="lx-tool" onClick={() => setContest(null)}>Ver todas as provas</button>}
                </div>
                <TopicLines
                  empty={edital ? "Nenhum assunto desta disciplina está ligado ao edital da PC-AC neste recorte." : "Nenhum assunto encontrado. Tente outra palavra."}
                  lines={topics.map((t) => ({
                    key: `${t.subject}|${t.label ?? ""}`,
                    name: t.label ?? "Assunto não classificado",
                    tag: t.edital && !edital ? "no edital" : undefined,
                    bar: t.items / Math.max(1, ...topics.map((x) => x.items)),
                    value: String(t.items),
                    note: `${term ? `${t.subject}, ` : ""}${exam ? count(t.items, "questão", "questões") : `${count(t.items, "questão", "questões")} em ${count(t.exams.size, "prova", "provas")}`}`,
                    actions: t.label && (
                      <Link
                        to="/dashboard/question-trainer"
                        search={{ ...source, source: "official", subject: t.subject, topic: t.label, ...(exam ? { contest: exam.contest } : {}) }}
                        title="Treinar este assunto"
                        aria-label={`Treinar ${t.label}`}
                      >
                        <BrainCircuit aria-hidden="true" />
                      </Link>
                    ),
                  }))}
                />
              </article>
              {!side.mini && (
                <aside className="eb-side" aria-label="Como a banca pergunta">
                  <h3>Como a banca pergunta</h3>
                  {traps ? (
                    <dl className="eb-facts">
                      <div>
                        <dt>Palavra absoluta na alternativa errada</dt>
                        <dd>{percent(traps.wrong)}</dd>
                        <i aria-hidden="true"><u style={{ width: `${traps.wrong * 100}%` }} /></i>
                      </div>
                      <div>
                        <dt>Palavra absoluta na alternativa certa</dt>
                        <dd>{percent(traps.right)}</dd>
                        <i aria-hidden="true"><u style={{ width: `${traps.right * 100}%` }} /></i>
                      </div>
                      <div>
                        <dt>Enunciado que pede a incorreta ou a exceção</dt>
                        <dd>{percent(traps.negative)}</dd>
                        <i aria-hidden="true"><u style={{ width: `${traps.negative * 100}%` }} /></i>
                      </div>
                    </dl>
                  ) : (
                    <p>As alternativas desta banca não são medidas aqui. Use os assuntos ao lado para treinar.</p>
                  )}
                  {traps && (
                    <p>
                      {traps.wrong > traps.right * 1.25
                        ? "Sempre, nunca, apenas e todos aparecem mais nas erradas. Desconfie, mas confirme pelo conteúdo."
                        : "Sempre, nunca, apenas e todos aparecem quase igual nas certas e nas erradas. Não elimine uma alternativa só por isso."}
                    </p>
                  )}
                  <h3>Como ler estes números</h3>
                  {thin ? (
                    <p>
                      Amostra pequena nesta disciplina: {count(activeItems, "questão", "questões")} em {count(active.exams, "prova", "provas")}. Use só como referência e siga o edital.
                    </p>
                  ) : (
                    <p>{SAMPLE[confidence(view.rows.length, view.exams.length)]}</p>
                  )}
                  {!term && !thin && active.trend && <p>{TREND[active.trend]}</p>}
                  <p>
                    No total da banca, são {count(view.rows.length, "questão oficial", "questões oficiais")}, sem repetir a mesma questão entre cargos. O histórico mostra o que já caiu; não prevê a próxima prova.
                  </p>
                </aside>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
