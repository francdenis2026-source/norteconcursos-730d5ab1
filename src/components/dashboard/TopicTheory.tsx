import { PanelTools } from "@/components/dashboard/PanelTools";
import { MaterialSignature } from "@/components/brand/MaterialSignature";
import { MaterialAudio } from "@/components/study/MaterialAudio";
import { MaterialPrintButton } from "@/components/study/MaterialPrint";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, ListChecks, PanelLeft, Lightbulb, X, BookOpen } from "lucide-react";
import type { TheoryPart } from "@/lib/theoryParts";
import { useStudyMaterialList } from "@/lib/studyMaterials";
import { readingPartIds, importedPartIds } from "@/lib/lessonReadingProgress";
import { markStudied, readDoneStudyIds, studyTopicId, subscribeStudyProgress } from "@/lib/studyProgress";
import { canonicalSubject } from "@/lib/subjects";

const fold = (v: string) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const STOP = new Set(["de", "da", "do", "das", "dos", "e", "a", "o", "em", "no", "na", "com", "para", "por", "os", "as"]);
const words = (v: string) => fold(v).split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w));
/** Aulas do Material didático ligadas a este assunto (mesma disciplina, maior coincidência de palavras no título). */
function useRelatedMaterials(subject: string | undefined, title: string) {
  const { data } = useStudyMaterialList(Boolean(subject));
  if (!subject || !data) return [];
  const disc = fold(canonicalSubject(subject));
  const key = new Set(words(title));
  return data
    .filter((m) => { const d = fold(m.discipline); return d === disc || d.includes(disc) || disc.includes(d); })
    .map((m) => ({ m, score: words(`${m.title} ${m.topic_label ?? ""}`).filter((w) => key.has(w)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((x) => x.m);
}

type Search = { d: string; a: string; v?: "treino" | undefined; s?: number | undefined };
type Drawer = "outline" | "tips" | null;

/** The primary reader: one toolbar, one scrollable canvas and an optional support drawer. */
export function TopicTheory({ userId, legacyLabels, localDiscipline, subject, title, priority, parts, part, search, macete, motivo, questions, done, right, backTo, syncing = false }: {
  userId: string; legacyLabels: string[]; localDiscipline: string;
  subject?: string | undefined; title: string; priority: string; parts: TheoryPart[]; part: number; search: Search;
  macete?: string | undefined; motivo?: string | undefined; questions: number; done: number | null; right: number | null;
  backTo: number | null; syncing?: boolean;
}) {
  const at = Math.min(Math.max(0, part), parts.length - 1);
  const current = parts[at]!;
  const navigate = useNavigate();
  const body = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const outlineTrigger = useRef<HTMLButtonElement>(null);
  const tipsTrigger = useRef<HTMLButtonElement>(null);
  const [drawer, setDrawer] = useState<Drawer>(null);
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
  useEffect(() => { body.current?.scrollTo({ top: 0 }); }, [at]);
  const finish = () => {
    const id = ids[at];
    if (!id) return;
    const next = new Set(read).add(id);
    markStudied(userId, id, "investigator-reader");
    if (subject && ids.every(key => next.has(key))) markStudied(userId, studyTopicId(subject, title), "investigator-reader");
    setRead(next);
  };
  const to = (s: number) => ({ d: search.d, a: search.a, s }) as never;
  const train = { d: search.d, a: search.a, v: "treino", s: at } as never;
  const related = useRelatedMaterials(subject, title);
  const seen = ids.filter(id => read.has(id)).length;
  const complete = read.has(ids[at] ?? "");
  const toggle = (next: Drawer) => setDrawer(open => open === next ? null : next);
  const closeDrawer = () => {
    (drawer === "outline" ? outlineTrigger : tipsTrigger).current?.focus();
    setDrawer(null);
  };
  return (
    <div className="ir-reader">
      <header className="ir-command">
        <div className="ir-identity">
          <Link className="ir-control ir-icon" to="/dashboard/painel-investigador" search={{ d: search.d } as never} aria-label="Voltar aos assuntos" title="Voltar aos assuntos"><ArrowLeft aria-hidden="true" /></Link>
          <div><small>{subject ?? "Estudo PC-AC"}</small><h1>{title}</h1></div>
        </div>
        <nav className="ir-paging" aria-label="Navegação da aula">
          {at > 0 ? <Link className="ir-control ir-icon" to="/dashboard/painel-investigador" search={to(at - 1)} aria-label="Parte anterior" title="Parte anterior"><ArrowLeft aria-hidden="true" /></Link> : <button className="ir-control ir-icon" type="button" disabled aria-label="Parte anterior"><ArrowLeft aria-hidden="true" /></button>}
          <select value={at} aria-label="Escolher parte da aula" title={current.label} onChange={event => void navigate({ to: "/dashboard/painel-investigador", search: to(Number(event.target.value)) })}>
            {parts.map((p, i) => <option key={i} value={i}>{i + 1}/{parts.length} · {p.label}{read.has(ids[i] ?? "") ? " ✓" : ""}</option>)}
          </select>
          {at < parts.length - 1 ? <Link className="ir-control ir-icon ir-primary" to="/dashboard/painel-investigador" search={to(at + 1)} onClick={finish} aria-label="Marcar e avançar" title="Marcar e avançar"><ArrowRight aria-hidden="true" /></Link> : <button className="ir-control ir-icon" type="button" onClick={finish} disabled={complete} aria-label="Concluir última parte"><Check aria-hidden="true" /></button>}
        </nav>
        <div className="ir-actions">
          <button ref={outlineTrigger} className="ir-control" type="button" aria-expanded={drawer === "outline"} aria-controls="ir-drawer" onClick={() => toggle("outline")} aria-label="Roteiro da aula" title="Roteiro da aula"><PanelLeft aria-hidden="true" /><span>Roteiro</span></button>
          <button ref={tipsTrigger} className="ir-control" type="button" aria-expanded={drawer === "tips"} aria-controls="ir-drawer" onClick={() => toggle("tips")} aria-label="Dicas e materiais" title="Dicas e materiais"><Lightbulb aria-hidden="true" /><span>Dicas</span></button>
          <MaterialAudio compact title={title} text={current.text} resetKey={`${search.a}:${at}`} extra={<MaterialPrintButton compact title={title} kicker={[subject, `Parte ${at + 1} de ${parts.length}: ${current.label}`].filter(Boolean).join(" · ")} targetRef={textRef} />} />
          <button className="ir-control" type="button" onClick={finish} disabled={complete} aria-label={complete ? "Parte lida" : "Marcar como lida"} title={complete ? "Parte lida" : "Marcar como lida"}><Check aria-hidden="true" /><span>{complete ? "Lida" : "Marcar"}</span></button>
          {!!questions && <Link className="ir-control ir-primary" to="/dashboard/painel-investigador" search={train}><ListChecks aria-hidden="true" /> {backTo !== null ? "Retomar" : "Treinar"}</Link>}
          <PanelTools />
        </div>
      </header>
      <div className="ir-progress" aria-label="Progresso da leitura">
        <span>{seen}/{parts.length} partes lidas</span><progress max={parts.length} value={seen} aria-label="Partes lidas" /><span className="ir-priority" role={syncing ? "status" : undefined}>{syncing ? "Atualizando acervo…" : priority}</span>
      </div>
      <div className="ir-canvas" data-drawer={drawer ?? "closed"}>
        {drawer && <aside id="ir-drawer" className="ir-drawer" aria-label={drawer === "outline" ? "Roteiro da aula" : "Dicas e materiais"} onKeyDown={e => { if (e.key === "Escape") closeDrawer(); }}>
          <header><h2>{drawer === "outline" ? "Roteiro da aula" : "Dicas e materiais"}</h2><button className="ir-control ir-icon" type="button" onClick={closeDrawer} aria-label="Fechar painel"><X aria-hidden="true" /></button></header>
          {drawer === "outline" ? <ol className="ir-part-list">
            {parts.map((p, i) => <li key={ids[i]}><Link to="/dashboard/painel-investigador" search={to(i)} aria-current={i === at ? "step" : undefined} data-read={read.has(ids[i] ?? "") || undefined}><b>{read.has(ids[i] ?? "") ? <Check aria-label="Lida" /> : i + 1}</b><span>{p.label}</span></Link></li>)}
          </ol> : <div className="ir-resources">
            <section><h3>Questões deste assunto</h3><p>{questions ? done ? `${done} de ${questions} respondidas · ${Math.round(100 * (right ?? 0) / done)}% de acerto` : `${questions} questões disponíveis` : "Nenhuma questão nesta origem."}</p></section>
            {macete && <section><h3>Macete</h3><p>{macete}</p></section>}
            {motivo && <section><h3>Como cai na prova</h3><p>{motivo}</p></section>}
            {related.length > 0 && <section><h3>Material didático relacionado</h3><ul>{related.map(m => <li key={m.slug}><Link to="/dashboard/library/$slug" params={{slug:m.slug}}>{m.title}<ArrowRight aria-hidden="true" /></Link></li>)}</ul></section>}
            <section><h3>Leitura complementar</h3><Link to="/dashboard/estudo-pc-acre" search={{ area: localDiscipline, topic: search.a, leitura: "continua" }}><BookOpen aria-hidden="true" /> Aula contínua e exercícios <ArrowRight aria-hidden="true" /></Link></section>
          </div>}
        </aside>}
        <article ref={body} className="ir-reading" tabIndex={0} aria-label="Conteúdo da aula">
          {backTo !== null && !!questions && <Link className="ir-resume" to="/dashboard/painel-investigador" search={train}><ArrowLeft aria-hidden="true" /> Retomar questão {backTo} · treino pausado</Link>}
          <div className="ir-content">
            <div key={at} ref={textRef} className="ir-text en-teoria" lang="pt-BR" dangerouslySetInnerHTML={{ __html: current.html }} />
            <MaterialSignature />
          </div>
        </article>
      </div>
    </div>
  );
}
