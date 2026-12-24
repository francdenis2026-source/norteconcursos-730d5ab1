import { PanelTools } from "@/components/dashboard/PanelTools";
import { MaterialSignature } from "@/components/brand/MaterialSignature";
import { MaterialAudio } from "@/components/study/MaterialAudio";
import { MaterialPrintButton } from "@/components/study/MaterialPrint";
import { lazy, Suspense, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { EXTRAS_ID, extraQuestions } from "@/lib/extraQuestions";
import { ARQ_FOCO, arqFonte, isArqTopic } from "@/data/arquivologiaCobranca";
import { errorsSearch, examNote, isSupportSubject, visualSearch } from "@/lib/lessonSupport";
import { libraryCollection, libraryDiscipline } from "@/lib/libraryOrganization";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, CalendarClock, Check, ChartColumn, Dumbbell, FlaskConical, Layers, LayoutGrid, Library, Lightbulb, ListChecks, ListTree, Map as MapIcon, NotebookPen, PanelLeftClose, PanelLeftOpen, PanelRightClose, PanelRightOpen, RectangleVertical, RotateCcw, Target, TriangleAlert } from "lucide-react";
import type { TheoryPart } from "@/lib/theoryParts";
import { useStudyMaterialList } from "@/lib/studyMaterials";
import { readingPartIds, importedPartIds } from "@/lib/lessonReadingProgress";
import { markStudied, readDoneStudyIds, studyTopicId, subscribeStudyProgress } from "@/lib/studyProgress";
import { disciplineTheme } from "@/lib/disciplineTheme";
import { plannedPractice } from "@/lib/plannedStudy";

const ExtraQuestions = lazy(() => import("@/components/dashboard/ExtraQuestions").then((m) => ({ default: m.ExtraQuestions })));
const LessonMedia = lazy(() => import("@/components/dashboard/LessonMedia").then((m) => ({ default: m.LessonMedia })));
const fold = (v: string) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const STOP = new Set(["de", "da", "do", "das", "dos", "e", "a", "o", "em", "no", "na", "com", "para", "por", "os", "as"]);
const words = (v: string) => fold(v).split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w));
/** Aulas do Material didático ligadas a este assunto (mesma disciplina, maior coincidência de palavras no título). */
/** Materiais da Biblioteca que são da matéria da aula: os do conteúdo e o nome da disciplina lá. */
function useRelatedMaterials(area: string, topicId: string, title: string) {
  const { data } = useStudyMaterialList(true);
  const own = (data ?? []).filter((m) => isSupportSubject(area, m.discipline, topicId));
  const key = new Set(words(title));
  const related = own
    .map((m) => ({ m, score: words(`${m.title} ${m.topic_label ?? ""}`).filter((w) => key.has(w)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((x) => x.m);
  const first = related[0] ?? own[0];
  // Direito e leis ficam na coleção "laws" da Biblioteca; as demais matérias, em "subjects".
  return { related, library: first && { collection: libraryCollection(first) === "laws" ? "laws" as const : "subjects" as const, discipline: libraryDiscipline(first) } };
}

type Search = { d: string; a: string; v?: "treino" | undefined; s?: number | undefined };
type Panel = "outline" | "tips";
/** A partir desta largura o roteiro e o apoio ficam abertos ao lado da aula. */
const WIDE = "(min-width: 1100px)";
/** Abaixo disto a parte é curta: a tela aproveita o espaço mostrando o que vem a seguir. */
const SHORT_PART = 700;
const TONE = {
  warning: { icon: TriangleAlert, label: "Atenção" },
  example: { icon: FlaskConical, label: "Exemplo" },
  summary: { icon: NotebookPen, label: "Resumo" },
} as const;

/** Primeira frase da parte, sem repetir o título. */
function teaser(part: TheoryPart) {
  const text = part.text.replace(/^\d+\.\s*/, "");
  const body = (text.startsWith(part.label) ? text.slice(part.label.length) : text).trim();
  return body.length <= 130 ? body : `${body.slice(0, 130).replace(/\s+\S*$/, "")}…`;
}

/** The primary reader: one toolbar, the lesson in the middle and the outline/support rails beside it. */
export function TopicTheory({ userId, legacyLabels, localDiscipline, subject, title, priority, parts, part, search, macete, motivo, questions, done, right, backTo, syncing = false }: {
  userId: string; legacyLabels: string[]; localDiscipline: string;
  subject?: string | undefined; title: string; priority: string; parts: TheoryPart[]; part: number; search: Search;
  macete?: string | undefined; motivo?: string | undefined; questions: number; done: number | null; right: number | null;
  backTo: number | null; syncing?: boolean;
}) {
  const at = Math.min(Math.max(0, part), parts.length - 1);
  const current = parts[at]!;
  const navigate = useNavigate();
  const root = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const currentLink = useRef<HTMLAnchorElement>(null);
  const outlineTrigger = useRef<HTMLButtonElement>(null);
  const tipsTrigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState<Record<Panel, boolean>>({ outline: false, tips: false });
  const [full, setFull] = useState(false);
  useEffect(() => {
    const wide = window.matchMedia(WIDE);
    const sync = () => setOpen({ outline: wide.matches, tips: wide.matches });
    sync();
    wide.addEventListener("change", sync);
    return () => wide.removeEventListener("change", sync);
  }, []);
  const ids = useMemo(() => readingPartIds(search.d, search.a, parts.map(p => p.label)), [parts, search.d, search.a]);
  const [read, setRead] = useState<Set<string>>(() => readDoneStudyIds(userId));
  useEffect(() => {
    // Claim the old device-only marks once, using the original ordering even
    // when an updated lesson inserted new parts. Never erase the old key.
    const oldKey = `norte:teoria-lida:${search.a}`;
    const claim = `norte:study-progress:claimed:${oldKey}`;
    try {
      const owner = localStorage.getItem(claim);
      if (!owner) {
        const raw: unknown = JSON.parse(localStorage.getItem(oldKey) ?? "[]");
        const former = readingPartIds(search.d, search.a, legacyLabels);
        localStorage.setItem(claim, userId);
        for (const id of importedPartIds(raw, former, ids)) markStudied(userId, id, "investigator-legacy");
      }
    } catch { /* Storage may be unavailable; the new marks still work in this session. */ }
    const refresh = () => setRead(readDoneStudyIds(userId));
    refresh();
    return subscribeStudyProgress(refresh);
  }, [userId, search.d, search.a, ids, legacyLabels]);
  useEffect(() => { body.current?.scrollTo({ top: 0 }); }, [at, full]);
  // Mantém a parte atual à vista no roteiro, rolando só a lista.
  useEffect(() => {
    const link = currentLink.current;
    const list = link?.closest<HTMLElement>(".ir-part-list");
    if (!link || !list) return;
    const a = link.getBoundingClientRect(), b = list.getBoundingClientRect();
    if (a.top < b.top || a.bottom > b.bottom) list.scrollTop += a.top - b.top - (b.height - a.height) / 2;
  }, [at, full, open.outline]);
  const finish = () => {
    const id = ids[at];
    if (!id) return;
    const next = new Set(read).add(id);
    markStudied(userId, id, "investigator-reader");
    if (subject && ids.every(key => next.has(key))) markStudied(userId, studyTopicId(subject, title), "investigator-reader");
    setRead(next);
  };
  const finishAll = () => {
    for (const id of ids) markStudied(userId, id, "investigator-reader");
    if (subject) markStudied(userId, studyTopicId(subject, title), "investigator-reader");
    setRead(new Set([...read, ...ids]));
  };
  const to = (s: number) => ({ d: search.d, a: search.a, s }) as never;
  const train = { d: search.d, a: search.a, v: "treino", s: at } as never;
  const { related, library } = useRelatedMaterials(localDiscipline, search.a, title);
  const extras = extraQuestions(search.a).length;
  const seen = ids.filter(id => read.has(id)).length;
  const complete = read.has(ids[at] ?? "");
  // Em telas estreitas só um painel por vez, para sobrar espaço de leitura.
  const toggle = (panel: Panel) => setOpen(now => window.matchMedia(WIDE).matches
    ? { ...now, [panel]: !now[panel] }
    : { outline: false, tips: false, [panel]: !now[panel] });
  const close = (panel: Panel) => {
    setOpen(now => ({ ...now, [panel]: false }));
    // O foco volta para o botão visível: o da barra (celular) ou a faixa lateral.
    requestAnimationFrame(() => {
      const trigger = (panel === "outline" ? outlineTrigger : tipsTrigger).current;
      (trigger?.offsetParent ? trigger : root.current?.querySelector<HTMLElement>(`.ir-rail[data-side="${panel}"]`))?.focus();
    });
  };
  const showFull = (value: boolean) => {
    setFull(value);
    if (!window.matchMedia(WIDE).matches) setOpen({ outline: false, tips: false });
  };
  const openPart = () => showFull(false);
  const prev = at > 0 ? parts[at - 1] : undefined;
  const next = at < parts.length - 1 ? parts[at + 1] : undefined;
  // Pontos já cobrados, cada um ligado à parte da aula que o explica.
  const asked = isArqTopic(search.a)
    ? ARQ_FOCO[search.a].map(([point, start]) => ({ point, at: parts.findIndex(p => p.label.startsWith(start)) })).filter(x => x.at >= 0) : [];
  const note = examNote(motivo);
  const allRead = seen === parts.length;
  const marked = full ? allRead : complete;
  const upcoming = !full && current.text.length < SHORT_PART ? parts.slice(at + 1, at + 4) : [];
  // Setas do teclado trocam de parte sem marcar como lida.
  useEffect(() => {
    if (full) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      const target = event.target instanceof Element ? event.target : null;
      if (!step || !parts[at + step] || target?.closest("input,select,textarea,table,[contenteditable],[role='dialog'],[role='menu'],[role='slider']") || document.querySelector("[role='dialog'][data-state='open']")) return;
      event.preventDefault();
      void navigate({ to: "/dashboard/painel-investigador", search: { d: search.d, a: search.a, s: at + step } as never });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [at, full, parts, navigate, search.d, search.a]);
  const panelHeader = (panel: Panel, label: string) => <header><h2>{label}</h2><button className="ir-control ir-icon" type="button" onClick={() => close(panel)} aria-label={`Recolher ${label.toLowerCase()}`} title="Recolher">{panel === "outline" ? <PanelLeftClose aria-hidden="true" /> : <PanelRightClose aria-hidden="true" />}</button></header>;
  // Recolhida, a barra vira uma faixa fina: um toque abre de novo.
  const rail = (panel: Panel, label: string) => <button className="ir-rail" type="button" data-side={panel} aria-expanded="false" onClick={() => toggle(panel)} aria-label={`Expandir ${label.toLowerCase()}`} title={`Expandir ${label.toLowerCase()}`}>{panel === "outline" ? <PanelLeftOpen aria-hidden="true" /> : <PanelRightOpen aria-hidden="true" />}<span>{label}</span></button>;
  return (
    <div ref={root} className="ir-reader" style={{ "--ir-tone": disciplineTheme(subject ?? title).tone } as CSSProperties}>
      <header className="ir-command">
        <div className="ir-identity">
          <Link className="ir-control ir-icon" to="/dashboard/painel-investigador" search={{ d: search.d } as never} aria-label="Voltar aos assuntos" title="Voltar aos assuntos"><ArrowLeft aria-hidden="true" /></Link>
          <div><small>{subject ?? "Estudo PC-AC"}</small><h1 title={title}>{title}</h1></div>
        </div>
        <div className="ir-actions">
          <button ref={outlineTrigger} className="ir-control ir-narrow" type="button" aria-expanded={open.outline} aria-controls="ir-outline" onClick={() => toggle("outline")} aria-label="Roteiro da aula" title="Roteiro da aula"><ListTree aria-hidden="true" /></button>
          <button ref={tipsTrigger} className="ir-control ir-narrow" type="button" aria-expanded={open.tips} aria-controls="ir-support" onClick={() => toggle("tips")} aria-label="Apoio e atalhos" title="Apoio e atalhos"><Lightbulb aria-hidden="true" /></button>
          <div className="ir-switch" role="group" aria-label="Modo de leitura">
            <button type="button" aria-pressed={!full} onClick={() => showFull(false)} title="Uma parte por vez"><RectangleVertical aria-hidden="true" /><span>Por partes</span></button>
            <button type="button" aria-pressed={full} onClick={() => showFull(true)} title="Todas as partes em uma tela"><LayoutGrid aria-hidden="true" /><span>Aula completa</span></button>
          </div>
          <MaterialAudio compact title={title} text={full ? parts.map(p => p.text).join(" ") : current.text} resetKey={`${search.a}:${full ? "toda" : at}`} extra={<MaterialPrintButton compact title={title} kicker={[subject, full ? "Aula completa" : `Parte ${at + 1} de ${parts.length}: ${current.label}`].filter(Boolean).join(" · ")} targetRef={textRef} />} />
          <PanelTools />
        </div>
        {!!questions && <Link className="ir-control ir-train-cta" to="/dashboard/painel-investigador" search={train}><ListChecks aria-hidden="true" /> {backTo !== null ? "Retomar" : "Treinar"}</Link>}
      </header>
      <div className="ir-progress">
        <span className="ir-count"><b>{seen}</b> de {parts.length} lidas</span>
        <div className="ir-steps" role="progressbar" aria-label="Partes lidas" aria-valuemin={0} aria-valuemax={parts.length} aria-valuenow={seen}>
          {parts.map((p, i) => <Link key={ids[i]} tabIndex={-1} aria-hidden="true" to="/dashboard/painel-investigador" search={to(i)} onClick={openPart} title={`${i + 1}. ${p.label}`} data-read={read.has(ids[i] ?? "") || undefined} data-current={(!full && i === at) || undefined} />)}
        </div>
        <span className="ir-priority" role={syncing ? "status" : undefined}>{syncing ? "Atualizando acervo…" : priority}</span>
      </div>
      <div className="ir-canvas" data-outline={open.outline} data-support={open.tips}>
        {!open.outline && rail("outline", "Roteiro da aula")}
        {open.outline && <aside id="ir-outline" className="ir-drawer ir-outline" aria-label="Roteiro da aula" onKeyDown={e => { if (e.key === "Escape") close("outline"); }}>
          {panelHeader("outline", "Roteiro da aula")}
          <ol className="ir-part-list">
            {parts.map((p, i) => {
              const isRead = read.has(ids[i] ?? "");
              const tone = p.tone === "theory" ? null : TONE[p.tone];
              return <li key={ids[i]}><Link ref={!full && i === at ? currentLink : undefined} to="/dashboard/painel-investigador" search={to(i)} onClick={openPart} aria-current={!full && i === at ? "step" : undefined} data-read={isRead || undefined}>
                <i className="ir-num">{isRead ? <Check aria-label="Lida" /> : i + 1}</i><span>{p.label}</span>
                {tone && <tone.icon className="ir-tone" data-tone={p.tone} role="img" aria-label={tone.label} />}
              </Link></li>;
            })}
            {extras > 0 && <li><Link to="/dashboard/painel-investigador" search={to(parts.length - 1)} hash={EXTRAS_ID} activeOptions={{ includeHash: true }} onClick={openPart}>
              <i className="ir-num"><ListChecks aria-hidden="true" /></i><span>Questões extras ({extras})</span>
            </Link></li>}
          </ol>
        </aside>}
        <div className="ir-main">
          <article ref={body} className="ir-reading" tabIndex={0} aria-label="Conteúdo da aula">
            {backTo !== null && !!questions && <Link className="ir-resume" to="/dashboard/painel-investigador" search={train}><ArrowLeft aria-hidden="true" /> Retomar questão {backTo} · treino pausado</Link>}
            <div className="ir-content" data-full={full} data-short={upcoming.length > 0 || undefined}>
              {full
                ? <div key="toda" ref={textRef} className="ir-all">{parts.map((p, i) => <section key={ids[i]} className="ir-text en-teoria" data-tone={p.tone} lang="pt-BR" dangerouslySetInnerHTML={{ __html: p.html }} />)}</div>
                : <div key={at} ref={textRef} className="ir-text en-teoria" data-tone={current.tone} lang="pt-BR" dangerouslySetInnerHTML={{ __html: current.html }} />}
              {upcoming.length > 0 && <nav className="ir-next-up" aria-label="A seguir nesta aula">
                <h3>A seguir nesta aula</h3>
                {upcoming.map((p, i) => <Link key={ids[at + 1 + i]} to="/dashboard/painel-investigador" search={to(at + 1 + i)} onClick={i === 0 ? finish : undefined}>
                  <i className="ir-num">{at + 2 + i}</i><span><strong>{p.label}</strong><small>{teaser(p)}</small></span><ArrowRight aria-hidden="true" />
                </Link>)}
              </nav>}
              {extras > 0 && (full || at === parts.length - 1) && <Suspense fallback={null}><ExtraQuestions key={search.a} userId={userId} topicId={search.a} topic={title} subject={subject ?? title} /></Suspense>}
              {(full || at === parts.length - 1) && <Suspense fallback={null}><LessonMedia area={localDiscipline} topicId={search.a} variant="end" /></Suspense>}
              <div className="ir-foot"><MaterialSignature /></div>
            </div>
          </article>
          <nav className="ir-dock" data-full={full} aria-label="Navegação da aula">
            {!full && (prev
              ? <Link className="ir-control ir-prev" to="/dashboard/painel-investigador" search={to(at - 1)} aria-label={`Parte anterior: ${prev.label}`} title={`${prev.label} (tecla ←)`}><ArrowLeft aria-hidden="true" /><span>Anterior</span></Link>
              : <button className="ir-control ir-prev" type="button" disabled aria-label="Parte anterior"><ArrowLeft aria-hidden="true" /><span>Anterior</span></button>)}
            <div className="ir-where">
              {!full && <span>{at + 1}<small> / {parts.length}</small></span>}
              <button className="ir-control ir-mark" type="button" onClick={full ? finishAll : finish} disabled={marked} data-done={marked || undefined}><Check aria-hidden="true" /><span>{full ? (allRead ? "Aula lida" : "Marcar aula como lida") : complete ? "Parte lida" : "Marcar como lida"}</span></button>
            </div>
            {!full && (next
              ? <Link className="ir-control ir-primary ir-next" to="/dashboard/painel-investigador" search={to(at + 1)} onClick={finish} title={`Marcar como lida e abrir: ${next.label}`}><span><small>Concluir e avançar</small><b>{next.label}</b></span><ArrowRight aria-hidden="true" /></Link>
              : questions
                ? <Link className="ir-control ir-primary ir-next" to="/dashboard/painel-investigador" search={train} onClick={finish}><span><small>Fim da aula</small><b>Treinar {questions} questões</b></span><ArrowRight aria-hidden="true" /></Link>
                : <button className="ir-control ir-primary ir-next" type="button" onClick={finish} disabled={complete}><span><small>Fim da aula</small><b>{complete ? "Aula concluída" : "Concluir aula"}</b></span><Check aria-hidden="true" /></button>)}
          </nav>
        </div>
        {open.tips && <aside id="ir-support" className="ir-drawer ir-support" aria-label="Apoio e atalhos" onKeyDown={e => { if (e.key === "Escape") close("tips"); }}>
          {panelHeader("tips", "Apoio e atalhos")}
          <div className="ir-resources">
            {macete && <section className="ir-note" data-kind="macete"><h3><i><Lightbulb aria-hidden="true" /></i> Macete</h3><p>{macete}</p></section>}
            {(asked.length > 0 || note) && <section className="ir-note" data-kind="prova"><h3><i><Target aria-hidden="true" /></i> Já caiu em prova</h3>
              {asked.length > 0 && isArqTopic(search.a)
                ? <><ul className="ir-asked">{asked.map(x => <li key={x.point}><Link to="/dashboard/painel-investigador" search={to(x.at)} onClick={openPart} title={`Abrir na aula: ${parts[x.at]!.label}`}><span>{x.point}</span><ArrowRight aria-hidden="true" /></Link></li>)}</ul><small>{arqFonte(search.a)}</small></>
                : <p>{note}</p>}
            </section>}
            <section><h3><i><ChartColumn aria-hidden="true" /></i> Suas questões</h3>
              {questions ? <dl className="ir-stats"><div><dt>Total</dt><dd>{questions}</dd></div><div><dt>Feitas</dt><dd>{done ?? "—"}</dd></div><div><dt>Acerto</dt><dd>{done ? `${Math.round(100 * (right ?? 0) / done)}%` : "—"}</dd></div></dl>
                : <p>{syncing ? "Carregando suas questões…" : "Nenhuma questão nesta origem."}</p>}
            </section>
            <Suspense fallback={null}><LessonMedia area={localDiscipline} topicId={search.a} variant="rail" /></Suspense>
            {related.length > 0 && <section><h3><i><Library aria-hidden="true" /></i> Material relacionado</h3><ul>{related.map(m => <li key={m.slug}><Link to="/dashboard/library/$slug" params={{slug:m.slug}}>{m.title}<ArrowRight aria-hidden="true" /></Link></li>)}</ul></section>}
            <section><h3><i><MapIcon aria-hidden="true" /></i> Continue estudando</h3><nav className="ir-links" aria-label="Atalhos da plataforma">
              {subject && <Link data-hue="green" to="/dashboard/question-trainer" search={plannedPractice(subject, title) as never}><Dumbbell aria-hidden="true" /> Treinador</Link>}
              <Link data-hue="violet" to="/dashboard/flashcards" search={visualSearch(localDiscipline, search.a) as never}><Layers aria-hidden="true" /> Estudo visual</Link>
              <Link data-hue="red" to="/dashboard/errors" search={errorsSearch(localDiscipline, search.a)}><RotateCcw aria-hidden="true" /> Meus erros</Link>
              <Link data-hue="gold" to="/dashboard/mapa-idecan"><MapIcon aria-hidden="true" /> Mapa IDECAN</Link>
              <Link data-hue="orange" to="/dashboard/plano-estudo-pcac"><CalendarClock aria-hidden="true" /> Plano de estudo</Link>
              {library && <Link data-hue="blue" to="/dashboard/library" search={library}><Library aria-hidden="true" /> Biblioteca</Link>}
            </nav></section>
          </div>
        </aside>}
        {!open.tips && rail("tips", "Apoio e atalhos")}
      </div>
    </div>
  );
}
