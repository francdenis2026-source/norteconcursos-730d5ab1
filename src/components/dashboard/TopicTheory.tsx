import { PanelTools } from "@/components/dashboard/PanelTools";
import { MaterialSignature } from "@/components/brand/MaterialSignature";
import { MaterialAudio } from "@/components/study/MaterialAudio";
import { MaterialPrintButton } from "@/components/study/MaterialPrint";
import { memo, type Ref, lazy, Suspense, useEffect, useImperativeHandle, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { EXTRAS_ID, extraQuestions } from "@/lib/extraQuestions";
import { ARQ_FOCO, arqFonte, isArqTopic } from "@/data/arquivologiaCobranca";
import { examNote, isSupportSubject, visualSearch } from "@/lib/lessonSupport";
import { libraryCollection, libraryDiscipline } from "@/lib/libraryOrganization";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, FlaskConical, LayoutGrid, Lightbulb, ListChecks, ListTree, NotebookPen, PanelLeftClose, PanelLeftOpen, PanelRightClose, PanelRightOpen, RectangleVertical, TriangleAlert } from "lucide-react";
import { LessonSupport } from "@/components/dashboard/LessonSupport";
import { shownParts, type TheoryPart } from "@/lib/theoryParts";
import { useStudyMaterialList } from "@/lib/studyMaterials";
import { readingPartIds, importedPartIds } from "@/lib/lessonReadingProgress";
import { markStudied, readDoneStudyIds, studyTopicId, subscribeStudyProgress, unmarkStudied } from "@/lib/studyProgress";
import { autoReadSeconds } from "@/lib/lessonStudyState";
import { useAutoRead } from "@/hooks/useAutoRead";
import { drawingPart, isDrawing, lessonSection } from "@/data/lessonDrawings";
import { useLessonPieces } from "@/lib/lessonPieces";
import { disciplineTheme } from "@/lib/disciplineTheme";

const ExtraQuestions = lazy(() => import("@/components/dashboard/ExtraQuestions").then((m) => ({ default: m.ExtraQuestions })));
const PaperDemo = lazy(() => import("@/components/study/PaperDemo"));
const LessonMedia = lazy(() => import("@/components/dashboard/LessonMedia").then((m) => ({ default: m.LessonMedia })));
type UnderstandKit = typeof import("@/components/study/Understand");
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

const hue = (i: number) => ({ "--pt": `var(--p${i % 7})` }) as CSSProperties;

/** Posição do trecho dentro da área de leitura: rola só ela, sem mexer na página. */
const offsetIn = (box: HTMLElement, el: HTMLElement) => box.scrollTop + el.getBoundingClientRect().top - box.getBoundingClientRect().top - 12;

/** Primeira frase da parte, sem repetir o título. */
function teaser(part: TheoryPart) {
  const text = part.text.replace(/^\d+\.\s*/, "");
  const body = (text.startsWith(part.label) ? text.slice(part.label.length) : text).trim();
  return body.length <= 130 ? body : `${body.slice(0, 130).replace(/\s+\S*$/, "")}…`;
}

/**
 * Texto da aula. Sem o `memo`, o React recoloca o HTML a cada atualização da tela e fecha o (i) ou a solução que o aluno abriu.
 * Um `<div data-demo="papel">` no texto marca o lugar da demonstração interativa.
 */
const LessonText = memo(function LessonText({ html, tone, ref }: { html: string; tone: TheoryPart["tone"]; ref?: Ref<HTMLDivElement> }) {
  const text = useRef<HTMLDivElement>(null);
  const [demo, setDemo] = useState<HTMLElement | null>(null);
  useImperativeHandle(ref, () => text.current!, []);
  useEffect(() => setDemo(text.current?.querySelector<HTMLElement>('[data-demo="papel"]') ?? null), [html]);
  // O `useMemo` guarda o objeto: ligar a demonstração não pode recolocar o HTML.
  const content = useMemo(() => ({ __html: html }), [html]);
  return <>
    <div ref={text} className="ir-text en-teoria" data-tone={tone} lang="pt-BR" dangerouslySetInnerHTML={content} />
    {demo && createPortal(<Suspense fallback={null}><PaperDemo /></Suspense>, demo)}
  </>;
});

/** The primary reader: one toolbar, the lesson in the middle and the outline/support rails beside it. */
export function TopicTheory({ userId, legacyLabels, localDiscipline, subject, title, priority, parts: source, part, search, macete, motivo, questions, done, right, backTo, syncing = false }: {
  userId: string; legacyLabels: string[]; localDiscipline: string;
  subject?: string | undefined; title: string; priority: string; parts: TheoryPart[]; part: number; search: Search;
  macete?: string | undefined; motivo?: string | undefined; questions: number; done: number | null; right: number | null;
  backTo: number | null; syncing?: boolean;
}) {
  const parts = useMemo(() => shownParts(source), [source]);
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
  const narrated = useMemo(() => (full ? parts : [current]).map(p => p.html), [parts, current, full]);
  /** Na aula completa, a parte que está na tela: roteiro, barra e botões acompanham a rolagem. */
  const [spy, setSpy] = useState(at);
  const pos = full ? Math.min(spy, parts.length - 1) : at;
  // "Entender melhor": chega depois da aula, para não atrasar a leitura.
  const [kit, setKit] = useState<UnderstandKit | null>(null);
  useEffect(() => { let on = true; void import("@/components/study/Understand").then(m => { if (on) setKit(m); }).catch(() => { /* A aula continua sem os recursos extras. */ }); return () => { on = false; }; }, []);
  const { pieces: areaPieces } = useLessonPieces(localDiscipline);
  const pieces = useMemo(() => areaPieces.filter(c => c.topic === search.a && lessonSection(c.id)), [areaPieces, search.a]);
  const [infos, setInfos] = useState<{ topic: string; data?: Parameters<UnderstandKit["addTableInfos"]>[2] }>();
  useEffect(() => { let on = true; const topic = search.a; void kit?.loadTableInfos(topic).then(data => { if (on) setInfos({ topic, data }); }).catch(() => { /* As tabelas continuam sem o (i). */ }); return () => { on = false; }; }, [kit, search.a]);
  const helped = useMemo(() => new Map(!kit ? [] : (full ? parts.map((_, i) => i) : [at]).map(i => [i, {
    html: kit.addTableInfos(search.a, kit.markTerms(parts[i]!.html, subject ?? title, kit.lessonTerms(search.a)), infos?.topic === search.a ? infos.data : undefined),
    data: kit.understand(parts, i, search.a, subject ?? title),
    linked: pieces.filter(c => drawingPart(c.id, parts.map(p => p.label)) === i),
    pieces: pieces.filter(c => isDrawing(c) && drawingPart(c.id, parts.map(p => p.label)) === i),
  }])), [kit, infos, full, at, parts, pieces, search.a, subject, title]);
  /** Recurso pedido no texto: vale para a parte `part`; `n` muda a cada toque. */
  const [asked, setAsked] = useState<{ part: number; tool: import("@/lib/understand").Tool; term?: string | undefined; n: number } | null>(null);
  /** Parte que acabou de ser concluída: só ela anima a marca de lida. */
  const [just, setJust] = useState<string | null>(null);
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
  useEffect(() => {
    const chapter = full && at > 0 ? document.getElementById(`parte-${at + 1}`) : null;
    body.current?.scrollTo({ top: chapter ? offsetIn(body.current, chapter) : 0 });
  }, [at, full]);
  useEffect(() => {
    if (!full) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setSpy(Number((entry.target as HTMLElement).dataset["part"]));
    }, { rootMargin: "-30% 0px -60% 0px" });
    body.current?.querySelectorAll("[data-part]").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [full, parts]);
  // Mantém a parte atual à vista no roteiro, rolando só a lista.
  useEffect(() => {
    const link = currentLink.current;
    const list = link?.closest<HTMLElement>(".ir-part-list");
    if (!link || !list) return;
    const a = link.getBoundingClientRect(), b = list.getBoundingClientRect();
    if (a.top < b.top || a.bottom > b.bottom) list.scrollTop += a.top - b.top - (b.height - a.height) / 2;
  }, [pos, full, open.outline]);
  const finishAt = (i: number) => {
    const id = ids[i];
    if (!id) return;
    const next = new Set(read).add(id);
    markStudied(userId, id, "investigator-reader");
    if (subject && ids.every(key => next.has(key))) markStudied(userId, studyTopicId(subject, title), "investigator-reader");
    if (!read.has(id)) setJust(id);
    setRead(next);
  };
  const finish = () => finishAt(pos);
  // Desmarcada pelo aluno: não volta a ser marcada sozinha nesta visita.
  const [kept, setKept] = useState<Set<string>>(() => new Set());
  const toggleAt = (i: number) => {
    const id = ids[i];
    if (!id || !read.has(id)) return finishAt(i);
    unmarkStudied(userId, id, "investigator-reader");
    if (subject) unmarkStudied(userId, studyTopicId(subject, title), "investigator-reader");
    setKept(new Set(kept).add(id));
    setRead(new Set([...read].filter(key => key !== id)));
  };
  const reading = ids[pos];
  useAutoRead({
    id: reading && !read.has(reading) && !kept.has(reading) ? reading : null,
    seconds: autoReadSeconds(parts[pos]?.text ?? ""),
    element: () => full ? document.getElementById(`parte-${pos + 1}`) : textRef.current,
    box: body,
    onRead: finish,
  });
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
  const complete = read.has(ids[pos] ?? "");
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
  const ask = (i: number, tool: import("@/lib/understand").Tool, term?: string) => {
    if (full) setSpy(i);
    setAsked(now => ({ part: i, tool, term, n: (now?.n ?? 0) + 1 }));
    setOpen(now => window.matchMedia(WIDE).matches ? { ...now, tips: true } : { outline: false, tips: true });
  };
  /** Toque ou Enter em um termo sublinhado do texto. */
  const onTerm = (event: MouseEvent | ReactKeyboardEvent) => {
    if ("key" in event && event.key !== "Enter" && event.key !== " ") return;
    const mark = event.target instanceof Element ? event.target.closest<HTMLElement>(".un-term") : null;
    if (!mark) return;
    event.preventDefault();
    ask(Number(mark.closest<HTMLElement>("[data-part]")?.dataset["part"] ?? at), "explain", mark.dataset["term"]);
  };
  const strip = (i: number) => {
    const h = helped.get(i);
    if (!kit || !h) return null;
    const mnemonic = h.pieces.find(c => c.kind === "mnemonico");
    const visual = mnemonic ?? h.pieces[0];
    const activity = h.linked.find(c => c.kind === "comparativo" || c.kind === "exemplo");
    return <>
      {visual && (mnemonic || visual.signedImage) && <Link className="ir-control no-print" to="/dashboard/flashcards" search={{ ...visualSearch(localDiscipline, search.a), peca: visual.id }}>
        <Lightbulb aria-hidden="true" /> {mnemonic ? "Abrir mnemônico no Estudo Visual" : visual.kind === "postit" ? "Abrir post-it no Estudo Visual" : "Abrir mapa no Estudo Visual"}
      </Link>}
      {activity && <Link className="ir-control no-print" to="/dashboard/flashcards" search={{ ...visualSearch(localDiscipline, search.a), peca: activity.id }}>
        <ListChecks aria-hidden="true" /> {activity.kind !== "comparativo" ? "Resolver passo a passo" : activity.id === "nc-comparativo-port-funcoes-se" ? "Comparar as nove funções" : "Abrir comparativo no Estudo Visual"}
      </Link>}
      <kit.UnderstandStrip data={h.data} pieces={h.pieces.length} active={open.tips && asked?.part === i ? asked.tool : undefined} onPick={tool => ask(i, tool)} />
    </>;
  };
  const narrowClose = () => { if (!window.matchMedia(WIDE).matches) setOpen({ outline: false, tips: false }); };
  const showFull = (value: boolean) => {
    if (value) setSpy(at);
    else if (full && spy !== at) void navigate({ to: "/dashboard/painel-investigador", search: to(spy) });
    setFull(value);
    narrowClose();
  };
  const scrollTo = (id: string) => {
    const box = body.current, target = document.getElementById(id);
    if (box && target) box.scrollTo({ top: offsetIn(box, target), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  /** Na aula completa, o atalho rola até o trecho; por partes, o link abre a parte. */
  const jump = (target: number | typeof EXTRAS_ID) => (event: MouseEvent) => {
    narrowClose();
    if (!full) return;
    event.preventDefault();
    scrollTo(typeof target === "number" ? `parte-${target + 1}` : target);
  };
  const prev = pos > 0 ? parts[pos - 1] : undefined;
  const next = pos < parts.length - 1 ? parts[pos + 1] : undefined;
  // Pontos já cobrados, cada um ligado à parte da aula que o explica.
  const charged = isArqTopic(search.a)
    ? ARQ_FOCO[search.a].map(([point, start]) => ({ point, at: parts.findIndex(p => p.label.startsWith(start)) })).filter(x => x.at >= 0) : [];
  const note = examNote(motivo);
  const exam = charged.length && isArqTopic(search.a)
    ? <><ul className="ir-asked">{charged.map(x => <li key={x.point} style={hue(x.at)}><Link to="/dashboard/painel-investigador" search={to(x.at)} onClick={jump(x.at)} title={`Abrir na aula: ${parts[x.at]!.shown}`}><span>{x.point}</span><ArrowRight aria-hidden="true" /></Link></li>)}</ul><small>{arqFonte(search.a)}</small></>
    : note ? <p>{note}</p> : null;
  const allRead = seen === parts.length;
  const percent = Math.round((100 * seen) / parts.length);
  // As partes finais de exemplo e revisão formam um grupo; o resto é a matéria.
  let split = parts.length;
  while (split > 1 && parts[split - 1]!.tone !== "theory") split--;
  const indexes = parts.map((_, i) => i);
  const groups = [
    { name: "Entenda", items: indexes.slice(0, split), extras: false },
    { name: "Fixe e revise", items: indexes.slice(split), extras: extras > 0 },
  ].filter(g => g.items.length || g.extras);
  const atEnd = full || at === parts.length - 1;
  const stage = (n: number, name: string, note: string) => <header className="ir-stage-head"><b aria-hidden="true">{n}</b><div><h2>{name}</h2><p>{note}</p></div></header>;
  const here = helped.get(pos);
  const mine = asked?.part === pos ? asked : null;
  const understandPanel = kit && here ? <kit.UnderstandPanel key={pos} title={parts[pos]!.shown} data={here.data} pieces={here.pieces} tool={mine?.tool} term={mine?.term} onTool={tool => setAsked(now => ({ part: pos, tool, n: now?.n ?? 0 }))} /> : null;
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
          <MaterialAudio compact title={title} parts={narrated} text={full ? parts.map(p => p.text).join(" ") : current.text} resetKey={`${search.a}:${full ? "toda" : at}`} extra={<MaterialPrintButton compact title={title} kicker={[subject, full ? "Aula completa" : `Parte ${at + 1} de ${parts.length}: ${current.shown}`].filter(Boolean).join(" · ")} targetRef={textRef} />} />
          <PanelTools />
        </div>
        {!!questions && <Link className="ir-control ir-train-cta" to="/dashboard/painel-investigador" search={train}><ListChecks aria-hidden="true" /> {backTo !== null ? "Retomar" : "Treinar"}</Link>}
      </header>
      <div className="ir-progress">
        <span className="ir-count"><b>{seen}</b> de {parts.length} lidas</span>
        <div className="ir-steps" role="progressbar" aria-label="Partes lidas" aria-valuemin={0} aria-valuemax={parts.length} aria-valuenow={seen}>
          {parts.map((p, i) => <Link key={ids[i]} tabIndex={-1} aria-hidden="true" to="/dashboard/painel-investigador" search={to(i)} onClick={jump(i)} title={`${i + 1}. ${p.shown}`} style={hue(i)} data-read={read.has(ids[i] ?? "") || undefined} data-current={i === pos || undefined} />)}
        </div>
        <span className="ir-priority" role={syncing ? "status" : undefined}>{syncing ? "Atualizando acervo…" : priority}</span>
      </div>
      <div className="ir-canvas" data-outline={open.outline} data-support={open.tips}>
        {!open.outline && rail("outline", "Roteiro da aula")}
        {open.outline && <aside id="ir-outline" className="ir-drawer ir-outline" aria-label="Roteiro da aula" onKeyDown={e => { if (e.key === "Escape") close("outline"); }}>
          {panelHeader("outline", "Roteiro da aula")}
          <div className="ir-done" data-all={allRead || undefined}>
            <span><b>{percent}%</b> {allRead ? "Aula concluída" : `${seen} de ${parts.length} partes lidas`}</span>
            <i aria-hidden="true"><b style={{ width: `${percent}%` }} /></i>
          </div>
          <div className="ir-part-list">
            {groups.map(g => <section key={g.name} aria-label={g.name}>
              <h3>{g.name}</h3>
              <ol>
                {g.items.map(i => {
                  const p = parts[i]!;
                  const id = ids[i] ?? "";
                  const isRead = read.has(id);
                  const here = i === pos;
                  const tone = p.tone === "theory" ? null : TONE[p.tone];
                  return <li key={id} style={hue(i)} data-read={isRead || undefined} data-here={here || undefined} data-just={just === id || undefined}><Link ref={here ? currentLink : undefined} to="/dashboard/painel-investigador" search={to(i)} onClick={jump(i)} aria-current={here ? "step" : undefined}>
                    <i className="ir-num">{isRead ? <Check aria-hidden="true" /> : i + 1}</i><span>{p.shown}</span>
                    <small>{tone && <tone.icon className="ir-tone" data-tone={p.tone} role="img" aria-label={tone.label} />}{isRead ? "Lida" : here ? "Lendo" : `${p.minutes} min`}</small>
                  </Link></li>;
                })}
                {g.extras && <li style={hue(parts.length)}><Link to="/dashboard/painel-investigador" search={to(parts.length - 1)} hash={EXTRAS_ID} activeOptions={{ includeHash: true }} onClick={jump(EXTRAS_ID)}>
                  <i className="ir-num"><ListChecks aria-hidden="true" /></i><span>Questões extras</span><small>{extras}</small>
                </Link></li>}
              </ol>
            </section>)}
          </div>
        </aside>}
        <div className="ir-main" style={hue(pos)}>
          <article ref={body} className="ir-reading" onClick={onTerm} onKeyDown={onTerm} tabIndex={0} aria-label="Conteúdo da aula">
            {backTo !== null && !!questions && <Link className="ir-resume" to="/dashboard/painel-investigador" search={train}><ArrowLeft aria-hidden="true" /> Retomar questão {backTo} · treino pausado</Link>}
            <div className="ir-content" data-full={full} data-short={upcoming.length > 0 || undefined}>
              {full
                ? <div key="toda" ref={textRef} className="ir-all">{groups.filter(g => g.items.length).map((g, n) => <section key={g.name} className="ir-stage" aria-label={g.name}>
                  {stage(n + 1, g.name, `${g.items.length === 1 ? "1 parte" : `${g.items.length} partes`}, ${g.items.reduce((t, i) => t + parts[i]!.minutes, 0)} min de leitura`)}
                  {g.items.map(i => {
                    const p = parts[i]!, id = ids[i] ?? "", isRead = read.has(id);
                    return <section key={id} id={`parte-${i + 1}`} data-part={i} style={hue(i)} className="ir-chapter" data-read={isRead || undefined} data-just={just === id || undefined}>
                      <div className="ir-chapter-meta"><i className="ir-num">{isRead ? <Check aria-hidden="true" /> : i + 1}</i><span>Parte {i + 1} de {parts.length}</span><small>{isRead ? "Lida" : `${p.minutes} min`}</small></div>
                      <LessonText tone={p.tone} html={helped.get(i)?.html ?? p.html} />
                      {strip(i)}
                      <button className="ir-control ir-mark" type="button" onClick={() => toggleAt(i)} aria-pressed={isRead} title={isRead ? "Clique para desmarcar" : undefined} data-done={isRead || undefined}><Check aria-hidden="true" /><span>{isRead ? "Parte lida" : "Marcar como lida"}</span></button>
                    </section>;
                  })}
                </section>)}</div>
                : <LessonText key={at} ref={textRef} tone={current.tone} html={here?.html ?? current.html} />}
              {!full && strip(at)}
              {upcoming.length > 0 && <nav className="ir-next-up" aria-label="A seguir nesta aula">
                <h3>A seguir nesta aula</h3>
                {upcoming.map((p, i) => <Link key={ids[at + 1 + i]} style={hue(at + 1 + i)} to="/dashboard/painel-investigador" search={to(at + 1 + i)} onClick={i === 0 ? finish : undefined}>
                  <i className="ir-num">{at + 2 + i}</i><span><strong>{p.shown}</strong><small>{teaser(p)}</small></span><ArrowRight aria-hidden="true" />
                </Link>)}
              </nav>}
              {extras > 0 && atEnd && <section className="ir-stage" data-part={parts.length - 1}>
                {full && stage(groups.filter(g => g.items.length).length + 1, "Pratique", "Responda e confira a explicação na hora")}
                <Suspense fallback={null}><ExtraQuestions key={search.a} userId={userId} topicId={search.a} topic={title} subject={subject ?? title} /></Suspense>
              </section>}
              {atEnd && <section className="ir-stage" data-part={parts.length - 1}>
                {full && stage(groups.filter(g => g.items.length).length + (extras > 0 ? 2 : 1), "Reforce", "Peças visuais e videoaulas deste assunto")}
                <Suspense fallback={null}><LessonMedia area={localDiscipline} topicId={search.a} variant="end" /></Suspense>
              </section>}
              {full && !allRead && <button className="ir-control ir-all-read" type="button" onClick={finishAll}><Check aria-hidden="true" /> Marcar a aula inteira como lida</button>}
              <div className="ir-foot"><MaterialSignature /></div>
            </div>
          </article>
          <nav className="ir-dock" aria-label="Navegação da aula">
            {prev
              ? <Link className="ir-control ir-prev" to="/dashboard/painel-investigador" search={to(pos - 1)} onClick={jump(pos - 1)} aria-label={`Parte anterior: ${prev.shown}`} title={full ? prev.shown : `${prev.shown} (tecla ←)`}><ArrowLeft aria-hidden="true" /><span>Anterior</span></Link>
              : <button className="ir-control ir-prev" type="button" disabled aria-label="Parte anterior"><ArrowLeft aria-hidden="true" /><span>Anterior</span></button>}
            <div className="ir-where">
              <span>{pos + 1}<small> / {parts.length}</small></span>
              <button className="ir-control ir-mark" type="button" onClick={() => toggleAt(pos)} aria-pressed={complete} title={complete ? "Clique para desmarcar" : "A parte também é marcada sozinha quando você lê até o fim"} data-done={complete || undefined}><Check aria-hidden="true" /><span>{complete ? "Parte lida" : "Marcar como lida"}</span></button>
            </div>
            {next
              ? <Link className="ir-control ir-primary ir-next" to="/dashboard/painel-investigador" search={to(pos + 1)} onClick={e => { finish(); jump(pos + 1)(e); }} title={`Marcar como lida e abrir: ${next.shown}`}><span><small>Concluir e avançar</small><b>{next.shown}</b></span><ArrowRight aria-hidden="true" /></Link>
              : questions
                ? <Link className="ir-control ir-primary ir-next" to="/dashboard/painel-investigador" search={train} onClick={finish}><span><small>Fim da aula</small><b>Treinar {questions} questões</b></span><ArrowRight aria-hidden="true" /></Link>
                : <button className="ir-control ir-primary ir-next" type="button" onClick={finish} disabled={complete}><span><small>Fim da aula</small><b>{complete ? "Aula concluída" : "Concluir aula"}</b></span><Check aria-hidden="true" /></button>}
          </nav>
        </div>
        {open.tips && <aside id="ir-support" className="ir-drawer ir-support" aria-label="Apoio e atalhos" onKeyDown={e => { if (e.key === "Escape") close("tips"); }}>
          {panelHeader("tips", "Apoio e atalhos")}
          <LessonSupport area={localDiscipline} topicId={search.a} subject={subject} title={title} macete={macete} exam={exam} understand={understandPanel} asked={asked?.n ?? 0} questions={questions} done={done} right={right} syncing={syncing} train={train} related={related} library={library} />
        </aside>}
        {!open.tips && rail("tips", "Apoio e atalhos")}
      </div>
    </div>
  );
}
