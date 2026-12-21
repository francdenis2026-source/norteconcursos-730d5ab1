import { PanelTools } from "@/components/dashboard/PanelTools";
import { MaterialSignature } from "@/components/brand/MaterialSignature";
import { MaterialAudio } from "@/components/study/MaterialAudio";
import { MaterialPrintButton } from "@/components/study/MaterialPrint";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, ListChecks, PanelLeft, PanelRight, Lightbulb, X } from "lucide-react";
import type { TheoryPart } from "@/lib/theoryParts";
import { useStudyMaterialList } from "@/lib/studyMaterials";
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
const readKey = (topic: string) => `norte:teoria-lida:${topic}`;
function readParts(topic: string): number[] {
  try { const v: unknown = JSON.parse(localStorage.getItem(readKey(topic)) ?? "[]"); return Array.isArray(v) ? v.filter((n): n is number => typeof n === "number") : []; } catch { return []; }
}

/** Tela de estudo: roteiro à esquerda, uma parte da teoria por vez e a chamada para treinar. */
export function TopicTheory({ subject, title, priority, parts, part, search, macete, motivo, questions, done, right, backTo, syncing = false }: {
  subject?: string | undefined; title: string; priority: string; parts: TheoryPart[]; part: number; search: Search;
  macete?: string | undefined; motivo?: string | undefined; questions: number; done: number | null; right: number | null;
  /** Número da questão que pediu a consulta, quando houver. */
  backTo: number | null;
  syncing?: boolean;
}) {
  const at = Math.min(Math.max(0, part), parts.length - 1);
  const current = parts[at]!;
  const navigate = useNavigate();
  const mobileTips = useRef<HTMLElement>(null);
  const mobileTipButton = useRef<HTMLButtonElement>(null);
  const [mobileTipsOpen, setMobileTipsOpen] = useState(false);
  const body = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [read, setRead] = useState(() => new Set(readParts(search.a)));
  useEffect(() => {
    body.current?.scrollTo({ top: 0 });
    setMobileTipsOpen(false);
    if (window.matchMedia("(max-width: 1024px), (max-width: 1180px) and (pointer: coarse)").matches) {
      document.getElementById("dashboard-content")?.scrollTo({ top: 0 });
    }
  }, [at]);
  useEffect(() => {
    if (mobileTipsOpen) mobileTips.current?.scrollIntoView({ block: "start" });
  }, [mobileTipsOpen]);
  const finish = () => setRead((old) => {
    const next = new Set(old).add(at);
    try { localStorage.setItem(readKey(search.a), JSON.stringify([...next])); } catch { /* marcação opcional */ }
    return next;
  });
  const to = (s: number) => ({ d: search.d, a: search.a, s }) as never;
  const train = { d: search.d, a: search.a, v: "treino" } as never;
  const related = useRelatedMaterials(subject, title);
  const [mapOpen, setMapOpen] = useState(true);
  const [sideOpen, setSideOpen] = useState(true);
  useEffect(() => {
    try {
      setMapOpen(localStorage.getItem("tst-panel-map") !== "off");
      setSideOpen(localStorage.getItem("tst-panel-side") !== "off");
    } catch { /* preferência opcional */ }
  }, []);
  const flip = (key: "map" | "side", open: boolean, set: (v: boolean) => void) => {
    set(!open);
    try { localStorage.setItem(`tst-panel-${key}`, open ? "off" : "on"); } catch { /* preferência opcional */ }
  };
  const seen = parts.filter((_, i) => read.has(i)).length;
  return (
    <div className="tst" data-map={mapOpen ? "on" : "off"} data-side={sideOpen ? "on" : "off"} data-mobile-tips={mobileTipsOpen ? "on" : "off"}>
      <style>{`
        .tst .tst-page { min-width: 0; min-height: 0; }
        .tst .tst-page .tst-body { min-width: 0; min-height: 0; overflow-y: auto; padding: clamp(12px, 1.6vw, 24px); }
        .tst .tst-body .tst-text.en-teoria { box-sizing: border-box; width: 100%; max-width: 50rem; margin: 0 auto; padding: 0; text-align: justify; text-align-last: left; hyphens: auto; -webkit-hyphens: auto; font-size: clamp(15px, 1.15vw, 17px); line-height: 1.65; overflow-wrap: break-word; }
        .tst .tst-body .tst-text.en-teoria :is(p, li) { font-size: inherit; line-height: inherit; text-align: justify; text-align-last: left; hyphens: auto; -webkit-hyphens: auto; }
        .tst .tst-body .tst-text.en-teoria :is(h1, h2, h3) { text-align: left; line-height: 1.3; margin: 0 0 12px; }
        .tst .tst-body .tst-text.en-teoria :is(ul, ol) { padding-inline-start: 1.35em; margin: 8px 0; }
        .tst .tst-body .tst-text.en-teoria li { margin-block: 0 8px; }
        .tst .tst-body .tst-text.en-teoria p { margin-block: 0 .9em; }
        .tst .tst-page > footer { flex-shrink: 0; }
      `}</style>
      <aside className="tst-map" aria-label="Roteiro da aula">
        <h1>{title}</h1>
        <p>{priority}</p>
        <div className="tst-read"><span>{seen} de {parts.length} partes lidas</span><i aria-hidden="true"><em style={{ width: `${(100 * seen) / parts.length}%` }} /></i></div>
        <ol>
          {parts.map((p, i) => (
            <li key={i}>
              <Link to="/dashboard/painel-investigador" search={to(i)} aria-current={i === at ? "step" : undefined} data-read={read.has(i) || undefined}>
                <b>{read.has(i) && i !== at ? <Check aria-label="Lida" /> : i + 1}</b><span>{p.label}</span>
              </Link>
            </li>
          ))}
        </ol>
      </aside>
      <article className="tst-page" data-tone={current.tone}>
        <header className="tst-mobile-heading">
          <div className="tst-mobile-subject">
            <Link to="/dashboard/painel-investigador" search={{ d: search.d } as never}>
              <ArrowLeft aria-hidden="true" /> <span>{subject ?? "Disciplinas"}</span>
            </Link>
            <PanelTools />
          </div>
          <h1>{title}</h1>
          <p role={syncing ? "status" : undefined}>{syncing ? "Atualizando questões…" : priority}</p>
          <div className="tst-mobile-progress">
            <span>{seen} de {parts.length} partes lidas</span>
            <progress value={seen} max={parts.length} aria-label="Progresso da leitura" />
          </div>
        </header>
        <div className="tst-tools">
          <nav className="tst-mobile-nav" aria-label="Navegação da aula">
            {at > 0 ? (
              <Link to="/dashboard/painel-investigador" search={to(at - 1)} aria-label="Parte anterior"><ArrowLeft aria-hidden="true" /></Link>
            ) : <button type="button" disabled aria-label="Parte anterior"><ArrowLeft aria-hidden="true" /></button>}
            <select value={at} aria-label="Escolher parte da aula" onChange={(event) => void navigate({ to: "/dashboard/painel-investigador", search: to(Number(event.target.value)) })}>
              {parts.map((p, i) => <option key={i} value={i}>{i + 1}/{parts.length} · {p.label}{read.has(i) ? " ✓" : ""}</option>)}
            </select>
            {at < parts.length - 1 ? (
              <Link to="/dashboard/painel-investigador" search={to(at + 1)} onClick={finish} aria-label="Próxima parte e marcar esta como lida"><ArrowRight aria-hidden="true" /></Link>
            ) : <Link to="/dashboard/painel-investigador" search={train} onClick={finish} aria-label="Concluir e treinar questões"><ListChecks aria-hidden="true" /></Link>}
          </nav>
          <button className="tst-desktop-toggle" type="button" aria-pressed={mapOpen} aria-label={mapOpen ? "Recolher o roteiro da aula" : "Mostrar o roteiro da aula"} onClick={() => flip("map", mapOpen, setMapOpen)}>
            <PanelLeft aria-hidden="true" /> Roteiro
          </button>
          <button className="tst-desktop-toggle" type="button" aria-pressed={sideOpen} aria-label={sideOpen ? "Recolher as dicas e o treino" : "Mostrar as dicas e o treino"} onClick={() => flip("side", sideOpen, setSideOpen)}>
            Dicas <PanelRight aria-hidden="true" />
          </button>
          <MaterialAudio
            compact
            title={title}
            text={current.text}
            resetKey={`${search.a}:${at}`}
            extra={
              <MaterialPrintButton
                compact
                title={title}
                kicker={[subject, `Parte ${at + 1} de ${parts.length}: ${current.label}`].filter(Boolean).join(" · ")}
                targetRef={textRef}
              />
            }
          />
          <div className="tst-mobile-actions">
            <button type="button" onClick={finish} disabled={read.has(at)} aria-label={read.has(at) ? "Parte lida" : "Marcar como lida"} title={read.has(at) ? "Parte lida" : "Marcar como lida"}><Check aria-hidden="true" /> {read.has(at) ? "Lida" : "Marcar"}</button>
            <button ref={mobileTipButton} type="button" aria-expanded={mobileTipsOpen} aria-controls="tst-side" onClick={() => setMobileTipsOpen(!mobileTipsOpen)}><Lightbulb aria-hidden="true" /> Dicas</button>
          </div>
        </div>
        {backTo !== null && (
          <Link className="tst-back" to="/dashboard/painel-investigador" search={train}>
            <ArrowLeft aria-hidden="true" /> Voltar à questão {backTo}<small>Parte da teoria mais ligada a ela. O tempo está pausado.</small>
          </Link>
        )}
        <div ref={body} className="tst-body" tabIndex={0} aria-live="polite">
          <div key={at} ref={textRef} className="tst-text en-teoria" lang="pt-BR" dangerouslySetInnerHTML={{ __html: current.html }} />
          <MaterialSignature />
          {parts.length > 1 && (
            <section className="tst-more" aria-label="Continue a aula">
              <div className="tst-more__head">
                <span>Continue a aula</span>
                <button type="button" onClick={finish} disabled={read.has(at)}>
                  {read.has(at) ? <Check aria-hidden="true" /> : null}
                  {read.has(at) ? "Parte lida" : "Marcar como lida"}
                </button>
              </div>
              {at < parts.length - 1 ? (
                <ol>
                  {parts.slice(at + 1, at + 4).map((p, k) => (
                    <li key={at + 1 + k}>
                      <Link to="/dashboard/painel-investigador" search={to(at + 1 + k)}>
                        <b>{at + 2 + k}</b>
                        <span>{p.label}</span>
                        <ArrowRight aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ol>
              ) : (
                <p>
                  Você chegou ao fim desta aula.{" "}
                  <Link to="/dashboard/painel-investigador" search={train}>
                    Treinar este assunto <ArrowRight aria-hidden="true" />
                  </Link>
                </p>
              )}
            </section>
          )}
        </div>
        <footer>
          {at > 0 ? <Link className="tst-btn" to="/dashboard/painel-investigador" search={to(at - 1)}><ArrowLeft aria-hidden="true" /> Anterior</Link> : <span />}
          <span>Parte {at + 1} de {parts.length}</span>
          {at < parts.length - 1
            ? <Link className="tst-btn" data-main to="/dashboard/painel-investigador" search={to(at + 1)} onClick={finish}>Próxima <ArrowRight aria-hidden="true" /></Link>
            : <Link className="tst-btn" data-main to="/dashboard/painel-investigador" search={train} onClick={finish}>Treinar <ListChecks aria-hidden="true" /></Link>}
        </footer>
      </article>
      <aside ref={mobileTips} id="tst-side" className="tst-side">
        <header className="tst-mobile-side-head">
          <h2>Dicas e prática</h2>
          <button type="button" aria-label="Fechar dicas" onClick={() => { setMobileTipsOpen(false); mobileTipButton.current?.focus(); }}><X aria-hidden="true" /></button>
        </header>
        <Link className="tst-train" to="/dashboard/painel-investigador" search={train}>
          <img src="/media/hero/study-desk.webp" alt="" decoding="async" />
          <span>
            <b>Treinar questões</b>
            <small>{!questions ? "Sem questões nesta origem" : done ? `${done} de ${questions} respondidas, ${Math.round((100 * (right ?? 0)) / done)}% de acerto` : `${questions} questões sobre este conteúdo`}</small>
            <em>Abrir painel <ArrowRight aria-hidden="true" /></em>
          </span>
        </Link>
        {macete && <section><h2>Macete</h2><p>{macete}</p></section>}
        {motivo && <section><h2>Como cai na prova</h2><p>{motivo}</p></section>}
        {related.length > 0 && (
          <section className="tst-deep">
            <h2>Aprofundar no material didático</h2>
            <ul>
              {related.map((m) => (
                <li key={m.slug}><Link to="/dashboard/library/$slug" params={{ slug: m.slug }}>{m.title}<ArrowRight aria-hidden="true" /></Link></li>
              ))}
            </ul>
          </section>
        )}
      </aside>
    </div>
  );
}
