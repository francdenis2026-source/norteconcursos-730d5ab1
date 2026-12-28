import * as React from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, BookOpen, BrainCircuit, ClipboardList, Download, PanelRightClose, PanelRightOpen, PlayCircle } from "lucide-react";
import { VideoWatchDialog, type WatchableVideo } from "@/components/media/VideoWatchDialog";
import { DisciplineRail, ExamTabs } from "@/components/exam-board/ExamParts";
import { useRail } from "@/components/library/RailHead";
import { pcAcVerticalCargos, type PcAcVerticalCargoId } from "@/data/pcAcreVerticalizado";
import { ARQ_HISTORICO_TOTAL } from "@/data/arquivologiaCobranca";
import { IDECAN_CRUZAMENTO } from "@/data/idecanCruzamento2026";
import { supabase } from "@/integrations/supabase/client";
import { buildTheoryIndex, findTheory, theoryTarget, type TheorySyllabus } from "@/lib/cronogramaTeoria";
import { focused, keepFocus, percent, subjectFamily } from "@/lib/examFocus";
import { useMediaCatalog } from "@/lib/mediaStore";
import { examDaysLeft } from "@/lib/examClock";
import { buildPcAcExamMap, type MapDiscipline, type MapTopic } from "@/lib/pcAcExamMap";
import { pcAcDiscursiveBrief } from "@/lib/pcAcreExamWeights";
import { pcAcrePriorities } from "@/lib/pcAcreOutlook";
import { PCAC_EXAM_DATE } from "@/lib/pcAcreStudyPlan";
import { pcAcDisciplineLink } from "@/lib/pcAcreVerticalLinks";
import { relatedVideos } from "@/lib/relatedVideos";
import { readSlugs, useStudyMaterialList } from "@/lib/studyMaterials";
import { canonicalSubject } from "@/lib/subjects";

const BACK = "/dashboard/mapa-idecan";
const fmt = (n: number) => n.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
const plural = (n: number, one: string, many: string) => `${fmt(n)} ${n === 1 ? one : many}`;
const blocoOf = (title: string) => (/espec[ií]fic/i.test(title) ? "especificos" : /jur[ií]dic/i.test(title) ? "juridicos" : "basicos");
const HISTORY_TOTAL = IDECAN_CRUZAMENTO.provasIdecan.reduce((sum, p) => sum + p.questoes, 0);

/** O que o edital da PC-AC cobra: quanto vale cada disciplina e quais assuntos estudar nela. */
export function ExamMap({ initialCargo = "investigador" }: { initialCargo?: PcAcVerticalCargoId }) {
  const rail = useRail("prova-mapa");
  const side = useRail("prova-mapa-apoio");
  const [step, setStep] = React.useState<"rail" | "detail">("detail");
  const [cargoId, setCargoId] = React.useState(initialCargo);
  const [measure, setMeasure] = React.useState<"points" | "questions">("points");
  const [onlyHot, setOnlyHot] = React.useState(false);
  const [picked, setPicked] = React.useState<string | null>(null);
  const [watching, setWatching] = React.useState<WatchableVideo | null>(null);
  const [visit, setVisit] = React.useState(0);

  React.useEffect(() => {
    const refresh = () => setVisit((n) => n + 1);
    window.addEventListener("focus", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("focus", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const { catalog } = useMediaCatalog();
  const materials = useStudyMaterialList(true);
  const syllabus = useQuery({
    queryKey: ["cronograma-syllabus"],
    staleTime: 10 * 60_000,
    queryFn: async (): Promise<TheorySyllabus[]> => {
      const { data, error } = await supabase.from("syllabus_topics").select("id,discipline,topic_text").limit(1000);
      if (error) throw error;
      return (data ?? []) as TheorySyllabus[];
    },
  });
  const theory = React.useMemo(() => buildTheoryIndex(materials.data ?? [], syllabus.data ?? []), [materials.data, syllabus.data]);

  const cargo = pcAcVerticalCargos.find((c) => c.id === cargoId) ?? pcAcVerticalCargos[0]!;
  const blocks = React.useMemo(() => buildPcAcExamMap(cargo), [cargo]);
  const all = React.useMemo(() => blocks.flatMap((b) => b.disciplines), [blocks]);
  const totalQuestions = Math.round(all.reduce((sum, d) => sum + d.questions, 0));
  const totalPoints = all.reduce((sum, d) => sum + d.points, 0);
  const ranked = React.useMemo(() => [...all].sort((a, b) => b.points - a.points), [all]);
  const active: MapDiscipline | undefined = all.find((d) => d.id === picked) ?? focused(ranked);
  const subjects = active ? (pcAcDisciplineLink(active.id)?.subjects ?? []) : [];
  const subject = subjects[0];
  const amount = (d: { questions: number; points: number }) => (measure === "points" ? d.points : d.questions);
  const top = Math.max(1, ...all.map(amount));

  const pick = (id: string) => {
    setPicked(id);
    const name = all.find((d) => d.id === id)?.name;
    if (name) keepFocus(name);
    setStep("detail");
  };

  const progress = React.useMemo(() => {
    if (!active) return null;
    const read = readSlugs();
    const keys = [active.name, ...subjects].map(canonicalSubject);
    const items = (materials.data ?? []).filter((m) => keys.includes(canonicalSubject(m.discipline)));
    return items.length ? { done: items.filter((m) => read.has(m.slug)).length, total: items.length } : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `visit` relê o que foi marcado como lido em outra tela
  }, [active, materials.data, visit]);

  const history = React.useMemo(() => {
    if (!active) return null;
    const family = subjectFamily(active.name);
    const items = IDECAN_CRUZAMENTO.disciplinasIdecan.filter((d) => subjectFamily(d.disciplina) === family);
    return items.length ? items.reduce((sum, d) => sum + d.questoes, 0) / HISTORY_TOTAL : null;
  }, [active]);

  const videoFor = (title: string) => {
    for (const name of subjects) {
      const found = relatedVideos(catalog, name, title, 3);
      const video = found.find((v) => v.topic !== "*") ?? found[0];
      if (video) return { video, exact: video.topic !== "*" };
    }
    return null;
  };

  const actions = (topic: MapTopic) => {
    const hit = active ? findTheory(theory, active.name, topic.title, 1)[0] : undefined;
    const target = theoryTarget(hit, topic.title, BACK);
    const video = videoFor(topic.title);
    return (
      <span className="eb-topics__acts">
        {target.direct ? (
          <Link to={target.to as never} params={target.params as never} search={target.search as never} title={`Estudar: ${target.label}`} aria-label={`Estudar ${topic.title}`}>
            <BookOpen aria-hidden="true" />
          </Link>
        ) : subject ? (
          <Link to="/dashboard/library" search={{ collection: "subjects", discipline: subject, back: BACK }} title="Abrir o material da disciplina" aria-label={`Material da disciplina para ${topic.title}`}>
            <BookOpen aria-hidden="true" />
          </Link>
        ) : null}
        {video && (
          <button type="button" title={video.exact ? "Assistir à aula deste assunto" : "Assistir à aula da disciplina"} aria-label={`Videoaula: ${topic.title}`} onClick={() => setWatching(video.video)}>
            <PlayCircle aria-hidden="true" />
          </button>
        )}
      </span>
    );
  };

  const hot = active?.topics.filter((t) => t.hot) ?? [];
  const topics = onlyHot && hot.length ? hot : (active?.topics ?? []);
  const measured = !!active?.topics.some((t) => t.asked);
  const days = examDaysLeft(PCAC_EXAM_DATE);

  return (
    <section className="lx sd eb" data-step={step} data-rail={rail.mini ? "mini" : undefined} aria-label="Mapa da prova da PC-AC">
      <header className="lx-bar">
        <ExamTabs active={0} />
        <label className="eb-pick">
          <span className="sr-only">Cargo</span>
          <select
            value={cargoId}
            onChange={(e) => {
              setCargoId(e.target.value as PcAcVerticalCargoId);
              setPicked(null);
            }}
          >
            {pcAcVerticalCargos.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
        <div className="sd-seg" role="group" aria-label="Medir por">
          <button type="button" aria-pressed={measure === "points"} onClick={() => setMeasure("points")}>
            Pontos
          </button>
          <button type="button" aria-pressed={measure === "questions"} onClick={() => setMeasure("questions")}>
            Questões
          </button>
        </div>
      </header>

      <div className="lx-body">
        <DisciplineRail
          title="Disciplinas do edital"
          mini={rail.mini}
          onToggle={rail.toggle}
          active={active?.id ?? null}
          onPick={pick}
          groups={blocks.map((b) => ({
            title: b.title,
            bloco: blocoOf(b.title),
            note: measure === "points" ? `${fmt(b.points)} pontos` : `${fmt(b.questions)} questões`,
            items: b.disciplines.map((d) => ({
              id: d.id,
              name: d.name,
              bar: amount(d) / top,
              value: `${d.estimated ? "~" : ""}${fmt(amount(d))}`,
            })),
          }))}
        />

        <div className="lx-main">
          <button type="button" className="lx-back" onClick={() => setStep("rail")}>
            <ArrowLeft aria-hidden="true" /> Todas as disciplinas
          </button>
          <section className="eb-strip" aria-label="A prova inteira em uma barra">
            <header>
              <h2>
                A prova vale {fmt(totalPoints)} pontos em {totalQuestions} questões
              </h2>
              <p>{days != null && days > 0 ? `Faltam ${plural(days, "dia", "dias")} para a prova` : "Cada pedaço é uma disciplina"}</p>
            </header>
            <div className="eb-strip__bar">
              {blocks.map((b) =>
                b.disciplines.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    data-bloco={blocoOf(b.title)}
                    aria-pressed={active?.id === d.id}
                    aria-label={`${d.name}: ${fmt(d.points)} pontos`}
                    title={`${d.name}: ${fmt(d.points)} pontos, ${percent(d.share)} da prova`}
                    style={{ flexGrow: amount(d) }}
                    onClick={() => pick(d.id)}
                  />
                )),
              )}
            </div>
            <ul>
              {blocks.map((b) => (
                <li key={b.title} data-bloco={blocoOf(b.title)}>
                  <b>{b.title}</b> {percent(b.points / totalPoints)} dos pontos
                </li>
              ))}
            </ul>
          </section>

          {active && (
            <div className="eb-split" data-side={side.mini ? "shut" : undefined}>
            <article className="eb-open">
              <header className="eb-head">
                <div>
                  <h2>{active.name}</h2>
                  <p>
                    {plural(active.questions, "questão", "questões")} com peso {active.weight}: {plural(active.points, "ponto", "pontos")}
                    {active.estimated && " (estimativa, o edital informa só o total do bloco)"}, {percent(active.share)} da prova.
                    {history != null && ` Na IDECAN em 2026, foi ${percent(history)}.`}
                    {progress && ` Você leu ${progress.done} de ${plural(progress.total, "material", "materiais")}.`}
                  </p>
                </div>
                {subject && (
                  <Link to="/dashboard/question-trainer" search={{ subject }} className="lx-go">
                    <BrainCircuit aria-hidden="true" /> Treinar
                  </Link>
                )}
                <button type="button" className="eb-fold" aria-expanded={!side.mini} aria-label={side.mini ? "Abrir painel: por onde começar" : "Recolher painel: por onde começar"} title={side.mini ? "Abrir painel" : "Recolher painel"} onClick={side.toggle}>
                  {side.mini ? <PanelRightOpen aria-hidden="true" /> : <PanelRightClose aria-hidden="true" />}
                </button>
              </header>
              <div className="eb-sub">
                <h3>
                  {plural(topics.length, "assunto", "assuntos")} {onlyHot && hot.length ? (measured ? "que caem mais" : "prioritários") : measured ? "no edital, do que mais cai ao que menos cai" : "no edital"}
                </h3>
                {hot.length > 0 && hot.length < active.topics.length && (
                  <div className="sd-seg" role="group" aria-label="Quais assuntos mostrar">
                    <button type="button" aria-pressed={!onlyHot} onClick={() => setOnlyHot(false)}>
                      Todos
                    </button>
                    <button type="button" aria-pressed={onlyHot} onClick={() => setOnlyHot(true)}>
                      {measured ? "Cai mais" : "Prioritários"}
                    </button>
                  </div>
                )}
              </div>
              <ul className="eb-syllabus">
                {topics.map((t, i) => (
                  <li key={`${t.title}-${i}`}>
                    <span>
                      <b>{t.title}</b>
                      {t.asked ? <mark data-level={t.asked.level}>{t.asked.level}</mark> : t.hot && !onlyHot && <mark>prioritário</mark>}
                      {t.asked && <small>{plural(t.asked.all, "questão", "questões")}, {t.asked.idecan} da IDECAN</small>}
                    </span>
                    {actions(t)}
                  </li>
                ))}
              </ul>
              {measured && (
                <p className="eb-asked">
                  Contagem de {ARQ_HISTORICO_TOTAL.questoes} questões reais de {ARQ_HISTORICO_TOTAL.provas} provas de 2009 a 2026, {ARQ_HISTORICO_TOTAL.idecan} delas da IDECAN, sem provas para arquivista. Mostra o que já caiu; não garante a próxima prova.
                </p>
              )}
            </article>
            {!side.mini && (
              <aside className="eb-side" aria-label="Por onde começar">
                <h3>Por onde começar</h3>
                <ol>
                  {pcAcrePriorities[cargo.id].map((step) => (
                    <li key={step.title}>
                      <b>{step.title}</b>
                      <p>{step.task}</p>
                    </li>
                  ))}
                </ol>
                <p>Ordem sugerida pelo peso das disciplinas do cargo. Não é ordem oficial da banca.</p>
              </aside>
            )}
            </div>
          )}

          <footer className="eb-foot">
            <p title={pcAcDiscursiveBrief(cargo)}>
              <b>{cargo.label}</b>: {plural(cargo.vagas, "vaga", "vagas")}, {cargo.salario}. <span>Prioritário é indicação da plataforma, não garantia de cobrança.</span>
            </p>
            <Link to="/dashboard/pc-acre-edital" className="lx-tool">
              <ClipboardList aria-hidden="true" /> Edital e checklist
            </Link>
            <a href="/media/editais/edital-pcac-001-2026-norte-concursos-v2.pdf" target="_blank" rel="noopener noreferrer" className="lx-tool">
              <Download aria-hidden="true" /> Guia em PDF
            </a>
          </footer>
        </div>
      </div>
      <VideoWatchDialog video={watching} onClose={() => setWatching(null)} />
    </section>
  );
}
