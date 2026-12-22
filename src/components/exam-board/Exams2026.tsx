import * as React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, BrainCircuit } from "lucide-react";
import { DisciplineRail, ExamColumns, ExamTabs, Finder, TopicLines } from "@/components/exam-board/ExamParts";
import { useRail } from "@/components/library/RailHead";
import { focused, keepFocus, percent } from "@/lib/examFocus";
import { boards2026, crossExams, examName, exams2026, inEdital, linksOf, questions2026, selectExams, studyTarget } from "@/lib/exams2026";

const GROUPS = [
  ["A", "Agentes e investigadores"],
  ["D", "Delegados"],
  ["*", "Todos os cargos"],
] as const;
const VIEWS = [
  ["topics", "Assuntos"],
  ["matrix", "Tabela"],
  ["source", "Provas e método"],
] as const;
const HOME = "IDECAN";
const count = (n: number, one: string, many: string) => `${n.toLocaleString("pt-BR")} ${n === 1 ? one : many}`;

/** O que caiu nas 16 provas de Polícia Civil de 2026, lado a lado. */
export function Exams2026() {
  const rail = useRail("prova-2026");
  const [step, setStep] = React.useState<"rail" | "detail">("detail");
  const [view, setView] = React.useState<(typeof VIEWS)[number][0]>("topics");
  const [group, setGroup] = React.useState("A");
  const [board, setBoard] = React.useState("");
  const [edital, setEdital] = React.useState(true);
  const [search, setSearch] = React.useState("");
  const [picked, setPicked] = React.useState<string | null>(null);
  const [exam, setExam] = React.useState<string | null>(null);

  const exams = React.useMemo(() => selectExams(group, board), [group, board]);
  const cross = React.useMemo(() => crossExams(exams), [exams]);
  const subjects = React.useMemo(() => cross.subjects.filter((s) => !edital || inEdital(s.name)), [cross, edital]);
  const active = subjects.find((s) => s.name === picked) ?? focused(subjects);
  const opened = exams.find((p) => p.id === exam) ?? null;
  const term = search.trim().toLocaleLowerCase("pt-BR");
  const top = Math.max(0.0001, ...subjects.map((s) => s.share));

  const topics = cross.topics.filter(
    (t) =>
      (term ? `${t.name} ${t.subject}`.toLocaleLowerCase("pt-BR").includes(term) && (!edital || inEdital(t.subject)) : t.subject === active?.name) &&
      (!opened || t.where.has(opened.id)),
  );
  const amount = (t: (typeof topics)[number]) => (opened ? (t.where.get(opened.id)?.length ?? 0) : t.questions);
  if (opened) topics.sort((a, b) => amount(b) - amount(a));
  const most = Math.max(1, ...topics.map(amount));
  const link = active ? linksOf(active.name) : undefined;
  const study = active ? studyTarget(active.name) : null;
  const seen = active ? exams.filter((p) => cross.count(p.id, active.name) > 0).length : 0;

  const pick = (id: string) => {
    setPicked(id);
    keepFocus(id);
    setSearch("");
    setStep("detail");
    if (view === "source") setView("topics");
  };

  return (
    <section className="lx sd eb" data-step={step} data-rail={rail.mini ? "mini" : undefined} aria-label="Provas de Polícia Civil de 2026">
      <header className="lx-bar">
        <ExamTabs active={2} />
        <label className="eb-pick">
          <span className="sr-only">Cargo das provas</span>
          <select value={group} onChange={(e) => { setGroup(e.target.value); setExam(null); if (!selectExams(e.target.value, board).length) setBoard(""); }}>
            {GROUPS.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        <label className="eb-pick">
          <span className="sr-only">Banca</span>
          <select value={board} onChange={(e) => { setBoard(e.target.value); setExam(null); }}>
            <option value="">Todas as bancas</option>
            {boards2026.filter((b) => selectExams(group, b).length).map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        </label>
        <Finder value={search} onChange={(value) => { setSearch(value); setView("topics"); }} placeholder="Buscar assunto" />
      </header>

      <div className="lx-body">
        <DisciplineRail
          title="Peso médio por prova"
          mini={rail.mini}
          onToggle={rail.toggle}
          active={term ? null : (active?.name ?? null)}
          onPick={pick}
          groups={[{ items: subjects.map((s) => ({ id: s.name, name: s.name, bar: s.share / top, value: percent(s.share) })) }]}
          footer={
            <label className="eb-check">
              <input type="checkbox" checked={edital} onChange={(e) => setEdital(e.target.checked)} /> Só o edital da PC-AC
            </label>
          }
        />
        <div className="lx-main">
          <button type="button" className="lx-back" onClick={() => setStep("rail")}>
            <ArrowLeft aria-hidden="true" /> Todas as disciplinas
          </button>
          <header className="eb-head">
            <div>
              <h2>{view === "source" ? "De onde vêm os números" : view === "matrix" ? "Peso de cada disciplina em cada prova" : term ? `Assuntos com “${search.trim()}”` : active?.name}</h2>
              <p>
                {view === "source"
                  ? `${count(exams2026.length, "prova", "provas")}, ${count(questions2026, "questão", "questões")} e ${boards2026.length} bancas.`
                  : view === "matrix"
                    ? "Quanto mais forte o azul, maior a parte da prova. Clique numa disciplina para ver os assuntos."
                    : term
                      ? "Em todas as disciplinas das provas escolhidas."
                      : active && `${percent(active.share)} da prova em média. Apareceu em ${seen} de ${count(exams.length, "prova", "provas")}.`}
              </p>
            </div>
            <div className="sd-seg" role="group" aria-label="O que mostrar">
              {VIEWS.map(([id, label]) => (
                <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>
                  {label}
                </button>
              ))}
            </div>
            {view === "topics" && !term && (
              <span className="lx-acts">
                {study && (
                  <Link to="/dashboard/estudo-pc-acre" search={{ area: study.area, topic: undefined }}>
                    <BookOpen aria-hidden="true" /> Estudar
                  </Link>
                )}
                {link?.subject && (
                  <Link to="/dashboard/question-trainer" search={{ subject: link.subject }} className="lx-go">
                    <BrainCircuit aria-hidden="true" /> Treinar
                  </Link>
                )}
              </span>
            )}
          </header>

          {view === "topics" && (
            <article className="eb-open">
              {!term && active && (
                <ExamColumns
                  title="Peso em cada prova"
                  average={active.share}
                  active={opened?.id ?? null}
                  onPick={setExam}
                  legend={
                    exams.some((p) => p.banca === HOME) && exams.some((p) => p.banca !== HOME) ? (
                      <span className="eb-legend"><i data-hot="" /> IDECAN, banca da PC-AC <i /> outras bancas</span>
                    ) : undefined
                  }
                  columns={exams.map((p) => {
                    const items = cross.count(p.id, active.name);
                    return { key: p.id, top: `PC ${p.uf}`, bottom: p.cargo.replace(/^Oficial Investigador$/, "Oficial").split(" ")[0]!, full: `${examName(p)} (${p.banca})`, items, total: p.n, share: items / p.n, highlight: p.banca === HOME };
                  })}
                />
              )}
              <div className="eb-sub">
                <h3>{opened ? `Assuntos em ${examName(opened)}` : "Assuntos que mais caíram"}</h3>
                {opened && <button type="button" className="lx-tool" onClick={() => setExam(null)}>Ver todas as provas</button>}
              </div>
              <TopicLines
                key={`${active?.name}|${group}|${board}|${exam}`}
                empty="Nenhum assunto encontrado. Tente outra palavra ou mostre também o que está fora do edital."
                lines={topics.map((t) => {
                  const target = studyTarget(t.subject, t.name);
                  return {
                    key: `${t.subject}|${t.name}`,
                    name: t.name,
                    bar: amount(t) / most,
                    value: String(amount(t)),
                    note: `${term ? `${t.subject}, ` : ""}${count(amount(t), "questão", "questões")}${opened ? "" : ` em ${t.where.size} de ${count(exams.length, "prova", "provas")}`}`,
                    actions: target && (
                      <Link to="/dashboard/estudo-pc-acre" search={{ area: target.area, topic: target.topic }} title={target.topic ? "Estudar este assunto" : "Estudar a disciplina"} aria-label={`Estudar ${t.name}`}>
                        <BookOpen aria-hidden="true" />
                      </Link>
                    ),
                    detail: (
                      <ul>
                        {[...t.where].map(([id, numbers]) => {
                          const p = exams.find((x) => x.id === id)!;
                          return (
                            <li key={id}>
                              <b>{examName(p)}</b> <small>{p.banca}:</small> <span>{numbers.length > 1 ? "questões" : "questão"} {numbers.join(", ")}</span>
                            </li>
                          );
                        })}
                      </ul>
                    ),
                  };
                })}
              />
            </article>
          )}

          {view === "matrix" && (
            <div className="eb-matrix" tabIndex={0} aria-label="Tabela de disciplinas por prova">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Disciplina</th>
                    {exams.map((p) => (
                      <th key={p.id} scope="col" title={`${examName(p)} (${p.banca})`} data-hot={p.banca === HOME || undefined}>
                        {p.uf}
                        <small>{p.g === "D" ? "Deleg." : p.cargo.replace(/^Oficial Investigador$/, "Oficial").slice(0, 6)}</small>
                      </th>
                    ))}
                    <th scope="col">Média</th>
                  </tr>
                </thead>
                <tbody>
                  {subjects.map((s) => (
                    <tr key={s.name} data-on={active?.name === s.name || undefined}>
                      <th scope="row">
                        <button type="button" onClick={() => { pick(s.name); setView("topics"); }}>{s.name}</button>
                      </th>
                      {exams.map((p) => {
                        const share = cross.count(p.id, s.name) / p.n;
                        return (
                          <td key={p.id} style={{ "--p": `${Math.round(Math.min(1, share / 0.25) * 62)}%` } as React.CSSProperties} title={`${s.name}, ${examName(p)}: ${percent(share)}`}>
                            {share ? Math.round(share * 100) : ""}
                          </td>
                        );
                      })}
                      <td>{percent(s.share)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>Valores em % das questões de cada prova. Provas da IDECAN em destaque no topo.</p>
            </div>
          )}

          {view === "source" && (
            <div className="eb-source">
              <ul>
                {exams2026.map((p) => (
                  <li key={p.id} data-hot={p.banca === HOME || undefined}>
                    <b>{examName(p)}</b>
                    <span>{p.banca}</span>
                    <small>
                      {p.data === "2026" ? "2026" : p.data}, {p.n} questões, {p.fmt === "Certo/Errado" ? "certo ou errado" : "múltipla escolha"}
                    </small>
                  </li>
                ))}
              </ul>
              <aside>
                <h3>Como foi feito</h3>
                <p>A disciplina vem do bloco do caderno de prova. O assunto foi classificado por palavras-chave e conferido por amostragem: pode haver erro em cerca de 1 a cada 6 questões.</p>
                <p>Cada prova pesa igual na média. No certo ou errado da PC DF, cada item conta como uma questão.</p>
                <h3>O que ficou de fora</h3>
                <p>Provas de perito e cargos administrativos, provas marcadas para 2027 e a PC AL, com cadernos ainda não publicados quando a análise foi feita, em dezembro de 2026.</p>
              </aside>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
