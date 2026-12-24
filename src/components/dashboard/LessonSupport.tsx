import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarClock, Compass, Dumbbell, Layers, Library, Lightbulb, ListChecks, Map as MapIcon, MonitorPlay, RotateCcw, Sparkles, Target } from "lucide-react";
import { errorsSearch, visualSearch } from "@/lib/lessonSupport";
import { plannedPractice } from "@/lib/plannedStudy";

const LessonMedia = lazy(() => import("@/components/dashboard/LessonMedia").then((m) => ({ default: m.LessonMedia })));

const TABS = [
  { id: "entender", label: "Entender", icon: Sparkles },
  { id: "dicas", label: "Dicas", icon: Lightbulb },
  { id: "treino", label: "Praticar", icon: Target },
  { id: "midia", label: "Assistir", icon: MonitorPlay },
  { id: "atalhos", label: "Atalhos", icon: Compass },
] as const;
type Tab = (typeof TABS)[number]["id"];

/** Coluna de apoio da aula: abas com ícone, para nada ficar escondido no fim de uma lista longa. */
export function LessonSupport({ area, topicId, subject, title, macete, exam, understand, asked, questions, done, right, syncing, train, related, library }: {
  area: string; topicId: string; subject?: string | undefined; title: string; macete?: string | undefined; exam: ReactNode;
  /** Painel do trecho que está sendo lido; `asked` muda quando a pessoa toca em um recurso no texto. */
  understand: ReactNode; asked: number;
  questions: number; done: number | null; right: number | null; syncing: boolean; train: never;
  related: { slug: string; title: string }[]; library: { collection: "laws" | "subjects"; discipline: string } | undefined;
}) {
  const tabs = TABS.filter((t) => t.id === "dicas" ? macete || exam : t.id !== "entender" || understand);
  const [chosen, setChosen] = useState<Tab>("entender");
  useEffect(() => { if (asked) setChosen("entender"); }, [asked]);
  const active = tabs.some((t) => t.id === chosen) ? chosen : tabs[0]!.id;
  const list = useRef<HTMLDivElement>(null);
  const onKey = (e: KeyboardEvent) => {
    const at = tabs.findIndex((t) => t.id === active);
    const to = e.key === "ArrowRight" ? (at + 1) % tabs.length : e.key === "ArrowLeft" ? (at + tabs.length - 1) % tabs.length : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : -1;
    if (to < 0) return;
    e.preventDefault();
    setChosen(tabs[to]!.id);
    list.current?.querySelectorAll<HTMLElement>("[role=tab]")[to]?.focus();
  };
  const answered = Math.min(done ?? 0, questions);
  const hit = done ? Math.round((100 * (right ?? 0)) / done) : null;
  const errors = <Link className="is-go" data-hue="red" to="/dashboard/errors" search={errorsSearch(area, topicId)}><Go icon={<RotateCcw />} title="Meus erros" note="Refaça o que errou" /></Link>;
  return (
    <>
      <div ref={list} className="is-tabs no-tone" role="tablist" aria-label="Apoio da aula" onKeyDown={onKey}>
        {tabs.map((t) => <button key={t.id} id={`is-tab-${t.id}`} type="button" role="tab" data-tab={t.id} aria-selected={t.id === active} aria-controls="is-panel" tabIndex={t.id === active ? 0 : -1} onClick={() => setChosen(t.id)}>
          <t.icon aria-hidden="true" /><span>{t.label}</span>
        </button>)}
      </div>
      <div key={active} id="is-panel" className="ir-resources is-panel no-tone" role="tabpanel" aria-labelledby={`is-tab-${active}`} data-tab={active}>
        {active === "entender" && understand}
        {active === "dicas" && <>
          {macete && <section className="ir-note" data-kind="macete"><h3><i><Lightbulb aria-hidden="true" /></i> Macete</h3><p>{macete}</p></section>}
          {exam && <section className="ir-note" data-kind="prova"><h3><i><Target aria-hidden="true" /></i> Já caiu em prova</h3>{exam}</section>}
        </>}
        {active === "treino" && <>
          {questions ? <section className="is-score">
            <div className="is-ring" role="img" aria-label={`${answered} de ${questions} questões feitas`} style={{ "--v": `${(100 * answered) / questions}%` } as CSSProperties}><b>{answered}</b><small>de {questions}</small></div>
            <div><h3>Suas questões</h3><p>{hit === null ? "Você ainda não respondeu nenhuma deste assunto." : `Você acertou ${hit}% das que respondeu.`}</p></div>
            <Link className="is-cta" to="/dashboard/painel-investigador" search={train}><ListChecks aria-hidden="true" /> {done ? "Continuar treino" : "Começar treino"}<ArrowRight aria-hidden="true" /></Link>
          </section> : <p>{syncing ? "Carregando suas questões…" : "Nenhuma questão nesta origem."}</p>}
          {errors}
          {subject && <Link className="is-go" data-hue="green" to="/dashboard/question-trainer" search={plannedPractice(subject, title) as never}><Go icon={<Dumbbell />} title="Treinador" note="Monte um treino com filtros" /></Link>}
        </>}
        {active === "midia" && <Suspense fallback={<p>Carregando vídeos e peças…</p>}><LessonMedia area={area} topicId={topicId} variant="rail" /></Suspense>}
        {active === "atalhos" && <>
          {related.length > 0 && <section><h3><i><Library aria-hidden="true" /></i> Material relacionado</h3><ul>{related.map((m) => <li key={m.slug}><Link to="/dashboard/library/$slug" params={{ slug: m.slug }}>{m.title}<ArrowRight aria-hidden="true" /></Link></li>)}</ul></section>}
          <Link className="is-go" data-hue="violet" to="/dashboard/flashcards" search={visualSearch(area, topicId) as never}><Go icon={<Layers />} title="Estudo visual" note="Mapas, post-its e cadernos" /></Link>
          {library && <Link className="is-go" data-hue="blue" to="/dashboard/library" search={library}><Go icon={<Library />} title="Biblioteca" note="Materiais da disciplina" /></Link>}
          <Link className="is-go" data-hue="gold" to="/dashboard/mapa-idecan"><Go icon={<MapIcon />} title="Mapa IDECAN" note="O que a banca mais cobra" /></Link>
          <Link className="is-go" data-hue="orange" to="/dashboard/plano-estudo-pcac"><Go icon={<CalendarClock />} title="Plano de estudo" note="Sua agenda até a prova" /></Link>
        </>}
      </div>
    </>
  );
}

const Go = ({ icon, title, note }: { icon: ReactNode; title: string; note: string }) => (
  <><i aria-hidden="true">{icon}</i><span><b>{title}</b><small>{note}</small></span><ArrowRight aria-hidden="true" /></>
);
