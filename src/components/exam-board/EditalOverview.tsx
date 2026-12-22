import * as React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, BrainCircuit, ChevronDown, CircleCheckBig, FlaskConical, ListChecks, MapPin, PanelRightClose, PanelRightOpen, PenLine } from "lucide-react";
import { DisciplineRail } from "@/components/exam-board/ExamParts";
import { useRail } from "@/components/library/RailHead";
import type { PcAcVerticalCargo } from "@/data/pcAcreVerticalizado";
import { buildPcAcExamMap } from "@/lib/pcAcExamMap";
import { PCAC_STUDY_AREA, pcAcItemHref, prepSteps } from "@/lib/pcAcOverview";
import { pcAcDiscursiveBrief } from "@/lib/pcAcreExamWeights";
import { pcAcVerticalTopicGroups } from "@/lib/pcAcreTopicStructure";
import { pcAcVerticalCounts, pcAcVerticalDisciplineCounts, pcAcVerticalTopicStatus, type PcAcVerticalStatus } from "@/lib/pcAcreVerticalizado";
import { pcAcDisciplineLink } from "@/lib/pcAcreVerticalLinks";
import "@/styles/enem-desk.css";
import "@/styles/edital-overview.css";

type Panel = "prova" | "discursiva" | "vagas" | "progresso";

const BACK = "/dashboard/pc-acre-edital";
const fmt = (n: number) => n.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
const count = (n: number, one: string, many: string) => `${fmt(n)} ${n === 1 ? one : many}`;
const blocoOf = (title: string) => (/espec[ií]fic/i.test(title) ? "especificos" : /jur[ií]dic/i.test(title) ? "juridicos" : "basicos");
/** O nome oficial traz uma lista entre parênteses que não cabe em lista nem em título. */
const short = (name: string) => name.replace(/\s*\(étnica.*$/, "");

/** Visão geral do edital: cada número da prova abre a explicação dele, e cada disciplina abre os assuntos para marcar e estudar. */
export function EditalOverview({ cargo, progress, onMark, onChecklist }: {
  cargo: PcAcVerticalCargo;
  progress: Record<string, PcAcVerticalStatus>;
  onMark: (block: string, disciplineId: string, topic: number | undefined, subtopic: number | undefined, status: PcAcVerticalStatus | null) => void;
  onChecklist: () => void;
}) {
  const rail = useRail("edital-visao");
  const side = useRail("edital-trilha");
  const [panel, setPanel] = React.useState<Panel | null>(null);
  const [picked, setPicked] = React.useState<string | null>(null);
  const [step, setStep] = React.useState<"rail" | "detail">("detail");
  const [openTopic, setOpenTopic] = React.useState<number | null | undefined>(undefined);

  const map = React.useMemo(() => buildPcAcExamMap(cargo), [cargo]);
  const steps = React.useMemo(() => prepSteps(cargo), [cargo]);
  const all = cargo.blocks.flatMap((block) =>
    block.disciplines.map((discipline) => ({
      block: block.title,
      discipline,
      id: discipline.id,
      name: short(discipline.name),
      weight: map.find((b) => b.title === block.title)?.disciplines.find((d) => d.id === discipline.id),
      ...pcAcVerticalDisciplineCounts(block.title, discipline, progress),
    })),
  );
  const totals = pcAcVerticalCounts(cargo, progress);
  const percent = totals.total ? Math.round((totals.estudado / totals.total) * 100) : 0;
  const questions = cargo.exam?.objectiveQuestions ?? Math.round(map.reduce((n, b) => n + b.questions, 0));
  const points = cargo.exam?.objectivePoints ?? Math.round(map.reduce((n, b) => n + b.points, 0));
  const brief = pcAcDiscursiveBrief(cargo);
  const essayPoints = brief.match(/valendo (\d+) pontos/)?.[1];

  const find = (id: string) => all.find((d) => d.id === id);
  const stepState = steps.map((s) => {
    const list = s.ids.map((id) => find(id)!);
    const total = list.reduce((n, d) => n + d.total, 0);
    const done = list.reduce((n, d) => n + d.estudado, 0);
    return { ...s, list, total, done, next: list.find((d) => d.estudado < d.total) ?? list[0]! };
  });
  // Sem escolha, abre onde a trilha está: a primeira disciplina ainda incompleta.
  const [start] = React.useState(() => (stepState.find((s) => s.done < s.total) ?? stepState[0]!).next.id);
  const active = find(picked ?? start) ?? stepState[0]!.next;
  const activeStep = steps.findIndex((s) => s.ids.includes(active.id));
  const groups = pcAcVerticalTopicGroups(active.discipline);
  const statusOf = (i: number, j?: number) => pcAcVerticalTopicStatus(progress, active.block, active.id, i, j);
  const [firstOpen, setFirstOpen] = React.useState<number | null>(null);
  React.useEffect(() => {
    setOpenTopic(undefined);
    const pending = groups.findIndex((g, i) => g.subtopics.length > 0 && g.subtopics.some((_, j) => statusOf(i, j) !== "estudado"));
    setFirstOpen(pending < 0 ? null : pending);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- marcar um item não deve abrir outro sozinho
  }, [active.id, cargo.id]);
  const opened = openTopic === undefined ? firstOpen : openTopic;

  const pick = (id: string) => {
    setPicked(id);
    setPanel(null);
    setStep("detail");
  };
  const show = (next: Panel) => {
    setPanel(panel === next ? null : next);
    setStep("detail");
  };

  const link = pcAcDisciplineLink(active.id);
  const subject = link?.subjects?.[0];
  const area = PCAC_STUDY_AREA[active.id];
  const w = active.weight;
  const cards: { id: Panel; icon: typeof ListChecks; value: string; label: string; bloco: string }[] = [
    { id: "prova", icon: ListChecks, value: `${questions} questões`, label: `prova objetiva, ${points} pontos`, bloco: "basicos" },
    { id: "discursiva", icon: PenLine, value: "Prova discursiva", label: `${/^estudo de caso/i.test(brief) ? "estudo de caso" : "redação"}${essayPoints ? `, ${essayPoints} pontos` : ""}`, bloco: "juridicos" },
    { id: "vagas", icon: MapPin, value: count(cargo.vagas, "vaga", "vagas"), label: cargo.salario, bloco: "complementares" },
    { id: "progresso", icon: CircleCheckBig, value: `${percent}% estudado`, label: `${totals.estudado} de ${totals.total} itens do edital`, bloco: "especificos" },
  ];

  const disciplineRows = (measure: "points" | "progress") => {
    const list = measure === "points" ? [...all].sort((a, b) => (b.weight?.points ?? 0) - (a.weight?.points ?? 0)) : [...all].sort((a, b) => a.estudado / a.total - b.estudado / b.total);
    const top = Math.max(1, ...list.map((d) => d.weight?.points ?? 0));
    return (
      <ul className="eo-rows">
        {list.map((d) => (
          <li key={d.id} data-bloco={blocoOf(d.block)}>
            <button type="button" onClick={() => pick(d.id)}>
              <b>{d.name}</b>
              <i aria-hidden="true"><u style={{ width: `${measure === "points" ? ((d.weight?.points ?? 0) / top) * 100 : (d.estudado / d.total) * 100}%` }} /></i>
              <em>{measure === "points" ? `${d.weight?.estimated ? "cerca de " : ""}${count(d.weight?.points ?? 0, "ponto", "pontos")}` : `${d.estudado} de ${d.total}`}</em>
            </button>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <section className="lx sd eb en eo" data-step={step} data-rail={rail.mini ? "mini" : undefined} aria-label="Visão geral do edital">
      <div className="eo-cards" role="group" aria-label="Números do edital">
        {cards.map(({ id, icon: Icon, value, label, bloco }) => (
          <button key={id} type="button" data-bloco={bloco} aria-pressed={panel === id} onClick={() => show(id)}>
            <Icon aria-hidden="true" />
            <span><b>{value}</b><small>{label}</small></span>
            <ChevronDown aria-hidden="true" />
          </button>
        ))}
      </div>

      <div className="lx-body">
        <DisciplineRail
          title="Disciplinas do cargo"
          mini={rail.mini}
          onToggle={rail.toggle}
          active={panel ? null : active.id}
          onPick={pick}
          groups={cargo.blocks.map((block) => ({
            title: block.title.replace("Conhecimentos ", "").replace(/^./, (c) => c.toUpperCase()).replace(/\s*\(.*$/, ""),
            bloco: blocoOf(block.title),
            note: count(Math.round(map.find((b) => b.title === block.title)?.questions ?? 0), "questão", "questões"),
            items: all.filter((d) => d.block === block.title).map((d) => ({ id: d.id, name: d.name, bar: d.estudado / d.total, value: `${d.estudado}/${d.total}` })),
          }))}
          footer={<span><b>{totals.estudado}</b> de <b>{totals.total}</b> itens estudados</span>}
        />

        <div className="lx-main">
          <button type="button" className="lx-back" onClick={() => setStep("rail")}><ArrowLeft aria-hidden="true" /> Todas as disciplinas</button>
          <div className="eb-split" data-side={side.mini ? "shut" : undefined} data-bloco={blocoOf(active.block)}>
            <article className="eb-open">
              <header className="eb-head">
                <div>
                  {panel === "prova" ? (
                    <><h2>Prova objetiva</h2><p>{questions} questões, {points} pontos. {cargo.exam ? `As específicas têm peso ${cargo.exam.specificWeight}.` : ""} Escolha uma disciplina para ver o que cai.</p></>
                  ) : panel === "discursiva" ? (
                    <><h2>Prova discursiva</h2><p>{brief}</p></>
                  ) : panel === "vagas" ? (
                    <><h2>{count(cargo.vagas, "vaga", "vagas")}</h2><p>{cargo.label}, {cargo.salario}.{cargo.locations ? " Distribuição do Anexo I do edital." : ""}</p></>
                  ) : panel === "progresso" ? (
                    <><h2>Seu progresso</h2><p>{totals.estudado} de {totals.total} itens estudados{totals.aEstudar ? ` e ${totals.aEstudar} marcados para estudar` : ""}. As menos avançadas vêm primeiro.</p></>
                  ) : (
                    <><h2>{active.name}</h2><p>{w && `${w.estimated ? "Cerca de " : ""}${count(w.questions, "questão", "questões")} e ${count(w.points, "ponto", "pontos")} na objetiva. `}{active.estudado} de {active.total} itens estudados.</p></>
                  )}
                </div>
                <span className="lx-acts">
                  {panel === "discursiva" ? (
                    <Link to="/dashboard/essays" className="lx-go"><PenLine aria-hidden="true" /> Escrever redação</Link>
                  ) : panel === "progresso" ? (
                    <button type="button" className="lx-go" onClick={onChecklist}><CircleCheckBig aria-hidden="true" /> Abrir checklist completo</button>
                  ) : panel === "prova" ? (
                    <Link to="/dashboard/mapa-idecan" search={{ cargo: cargo.id }} className="lx-go"><ListChecks aria-hidden="true" /> Ver mapa da prova</Link>
                  ) : panel ? null : (
                    <>
                      {area?.[1] && <a href={`/dashboard/${area[1]}`}><FlaskConical aria-hidden="true" /> Laboratório</a>}
                      {area ? (
                        <a href={`/dashboard/estudo-pc-acre?area=${area[0]}`}><BookOpen aria-hidden="true" /> Estudar</a>
                      ) : (
                        <Link to="/dashboard/library" search={{ collection: "subjects", back: BACK, ...(subject ? { discipline: subject } : {}) }}><BookOpen aria-hidden="true" /> Estudar</Link>
                      )}
                      {subject && <Link to="/dashboard/question-trainer" search={{ subject, back: BACK }} className="lx-go"><BrainCircuit aria-hidden="true" /> Treinar</Link>}
                    </>
                  )}
                </span>
                <button type="button" className="eb-fold" aria-expanded={!side.mini} aria-label={side.mini ? "Abrir painel: trilha de preparação" : "Recolher painel: trilha de preparação"} title={side.mini ? "Abrir trilha" : "Recolher trilha"} onClick={side.toggle}>
                  {side.mini ? <PanelRightOpen aria-hidden="true" /> : <PanelRightClose aria-hidden="true" />}
                </button>
              </header>

              {panel === "prova" ? (
                <>
                  <ul className="eo-blocks">
                    {map.map((b) => (
                      <li key={b.title} data-bloco={blocoOf(b.title)} style={{ flexGrow: Math.max(b.points, points * 0.16) }}>
                        <b>{fmt(b.points)} pontos</b>
                        <small>{b.title.replace(/\s*\(.*$/, "").replace("Conhecimentos ", "")}, {count(Math.round(b.questions), "questão", "questões")}</small>
                      </li>
                    ))}
                  </ul>
                  <div className="eb-sub"><h3>Quanto vale cada disciplina</h3><small>{all.some((d) => d.weight?.estimated) ? "Estimativa onde o edital informa só o total do bloco" : "Clique para abrir"}</small></div>
                  {disciplineRows("points")}
                </>
              ) : panel === "progresso" ? (
                disciplineRows("progress")
              ) : panel === "vagas" ? (
                cargo.locations ? (
                  <ul className="eo-places">
                    {[...cargo.locations].sort((a, b) => b.vacancies - a.vacancies).map((place) => (
                      <li key={place.name}>
                        <b>{place.name}</b>
                        <i aria-hidden="true"><u style={{ width: `${(place.vacancies / Math.max(...cargo.locations!.map((l) => l.vacancies))) * 100}%` }} /></i>
                        <em>{place.vacancies}{place.pcd ? <small>, {place.pcd} PcD</small> : null}</em>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="eb-empty">A distribuição por município deste cargo está no Anexo I do edital. <a href="/media/editais/edital-pcac-001-2026-norte-concursos-v2.pdf" target="_blank" rel="noreferrer">Abrir o guia do edital em PDF</a></p>
                )
              ) : panel === "discursiva" ? (
                <>
                  <div className="eb-sub"><h3>De onde sai o tema</h3><small>Abra uma disciplina para estudar</small></div>
                  <ul className="eo-rows">
                    {all.filter((d) => (cargo.id === "delegado" ? blocoOf(d.block) === "juridicos" : blocoOf(d.block) === "especificos")).map((d) => (
                      <li key={d.id} data-bloco={blocoOf(d.block)}>
                        <button type="button" onClick={() => pick(d.id)}><b>{d.name}</b><i aria-hidden="true"><u style={{ width: `${(d.estudado / d.total) * 100}%` }} /></i><em>{d.estudado} de {d.total}</em></button>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <>
                  <div className="eb-sub"><h3>O que o edital cobra</h3><small>Marque o que já estudou</small></div>
                  {groups.length === 0 ? (
                    <ol className="en-topics">
                      <li data-done={active.estudado > 0 || undefined}>
                        <input type="checkbox" checked={active.estudado > 0} onChange={(e) => onMark(active.block, active.id, undefined, undefined, e.target.checked ? "estudado" : null)} aria-label={`Já estudei: ${active.name}`} />
                        <span><b>{active.name}</b><small>o edital não detalha os itens</small></span>
                      </li>
                    </ol>
                  ) : (
                    <ol className="en-topics">
                      {groups.map((group, i) => {
                        const subs = group.subtopics;
                        const done = subs.length ? subs.filter((_, j) => statusOf(i, j) === "estudado").length : Number(statusOf(i) === "estudado");
                        const full = done === Math.max(1, subs.length);
                        const open = opened === i && subs.length > 0;
                        const href = pcAcItemHref(active.id, i);
                        const mark = (checked: boolean) => (subs.length ? subs.forEach((_, j) => onMark(active.block, active.id, i, j, checked ? "estudado" : null)) : onMark(active.block, active.id, i, undefined, checked ? "estudado" : null));
                        return (
                          <li key={i} data-done={full || undefined}>
                            <input type="checkbox" checked={full} ref={(el) => { if (el) el.indeterminate = !full && done > 0; }} onChange={(e) => mark(e.target.checked)} aria-label={`Já estudei: ${group.title}`} />
                            {subs.length ? (
                              <button type="button" aria-expanded={open} onClick={() => setOpenTopic(open ? null : i)}><b>{group.title}</b><small>{done} de {subs.length}</small><ChevronDown aria-hidden="true" /></button>
                            ) : (
                              <span><b>{group.title}</b></span>
                            )}
                            {href && <a className="eo-study" href={href} title="Estudar este item" aria-label={`Estudar: ${group.title}`}><BookOpen aria-hidden="true" /></a>}
                            {open && (
                              <ul className="en-detail eo-subs">
                                {subs.map((sub, j) => (
                                  <li key={j}><label><input type="checkbox" checked={statusOf(i, j) === "estudado"} onChange={(e) => onMark(active.block, active.id, i, j, e.target.checked ? "estudado" : null)} /><span>{sub}</span></label></li>
                                ))}
                              </ul>
                            )}
                          </li>
                        );
                      })}
                    </ol>
                  )}
                </>
              )}
              <aside className="lx-scene" aria-label="Próximo passo"><div><p>Terminou uma disciplina? Confirme com questões antes de seguir na trilha.</p><Link to="/dashboard/question-trainer" search={{ back: BACK }}><BrainCircuit aria-hidden="true" /> Treinar questões</Link></div></aside>
            </article>

            {!side.mini && (
              <aside className="eb-side" aria-label="Trilha de preparação">
                <h3>Trilha de preparação</h3>
                <ol className="eo-trail">
                  {stepState.map((s, i) => (
                    <li key={s.title} data-done={s.done === s.total || undefined}>
                      <button type="button" aria-current={!panel && i === activeStep ? "step" : undefined} onClick={() => pick(s.next.id)}>
                        <b>{s.title}</b>
                        <small>{count(s.list.length, "disciplina", "disciplinas")}, {Math.round((s.done / s.total) * 100)}% estudado</small>
                        <i aria-hidden="true"><u style={{ width: `${(s.done / s.total) * 100}%` }} /></i>
                      </button>
                    </li>
                  ))}
                </ol>
                {activeStep >= 0 && !panel && <p>{steps[activeStep]!.task}</p>}
              </aside>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
