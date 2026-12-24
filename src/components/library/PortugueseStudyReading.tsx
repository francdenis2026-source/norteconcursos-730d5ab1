import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Check, ChevronDown, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Markdown } from "./Markdown";
import { StudyPriorityBadges } from "./StudyPriorityBadges";

/** O leitor já numera as seções: tira o "3. " escrito no título, para não aparecer número em dobro. */
const shownTitle = (title: string) => title.replace(/^\d{1,2}[.)]\s+(?=\S)/, "");

/** The original Markdown stays intact within each topic, including tables and source links. */
export function portugueseSections(source: string) {
  const sections: { title: string; body: string }[] = [];
  for (const part of source.replace(/\r\n/g, "\n").split(/(?=^## )/m)) {
    if (!part.trim()) continue;
    const heading = /^## (.+)\n?/.exec(part);
    sections.push({
      title: heading?.[1]?.trim() ?? "Apresentação",
      body: heading ? part.slice(heading[0].length).trim() : part.trim(),
    });
  }
  return sections;
}

const INDEX_KEY = "lr-index-open";

function scroller(el: HTMLElement | null): HTMLElement | null {
  for (let n = el?.parentElement ?? null; n; n = n.parentElement) {
    const o = getComputedStyle(n).overflowY;
    if ((o === "auto" || o === "scroll") && n.scrollHeight > n.clientHeight + 1) return n;
  }
  return null;
}

export function PortugueseStudyReading({
  source,
  discipline,
  contestName,
  renderSection,
  externalIndex = false,
}: {
  source: string;
  discipline?: string;
  contestName?: string | null;
  renderSection?: (body: string) => ReactNode;
  /** O leitor da biblioteca oferece o índice na barra superior. */
  externalIndex?: boolean;
}) {
  const prefix = useId();
  const sections = portugueseSections(source);
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [indexOpen, setIndexOpen] = useState(() => {
    try { return localStorage.getItem(INDEX_KEY) !== "0"; } catch { return true; }
  });
  const toggleIndex = () => setIndexOpen((v) => {
    try { localStorage.setItem(INDEX_KEY, v ? "0" : "1"); } catch { /* sem armazenamento */ }
    return !v;
  });

  const measure = useCallback(() => {
    const host = root.current;
    if (!host) return;
    const box = scroller(host);
    const top = box ? box.getBoundingClientRect().top : 0;
    const bottom = box ? box.getBoundingClientRect().bottom : window.innerHeight;
    const topics = host.querySelectorAll<HTMLElement>(".portuguese-reader__topic");
    let current = 0;
    topics.forEach((el, i) => { if (el.getBoundingClientRect().top <= top + 110) current = i; });
    const atEnd = box ? box.scrollTop + box.clientHeight >= box.scrollHeight - 4 : window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    const last = topics[topics.length - 1];
    if (atEnd && last && last.getBoundingClientRect().top < bottom) current = topics.length - 1;
    setActive(current);
    setFurthest((f) => Math.max(f, current));
  }, []);

  useEffect(() => {
    const host = root.current;
    if (!host) return;
    let frame = 0;
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(measure); };
    const targets: (HTMLElement | Window)[] = [window];
    for (let n = host.parentElement; n; n = n.parentElement) targets.push(n);
    targets.forEach((t) => t.addEventListener("scroll", onScroll, { passive: true }));
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      cancelAnimationFrame(frame);
      targets.forEach((t) => t.removeEventListener("scroll", onScroll));
      window.removeEventListener("resize", onScroll);
    };
  }, [measure, source]);

  const done = Math.min(sections.length, furthest + (furthest >= sections.length - 1 && active === sections.length - 1 ? 1 : 0));
  const percent = sections.length ? Math.round((done / sections.length) * 100) : 0;
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("norte:reading-progress", { detail: { percent } }));
  }, [percent]);

  return (
    <div className="portuguese-reader" data-index={!externalIndex && indexOpen ? "on" : "off"} ref={root}>
      {!externalIndex && !indexOpen && (
        <button type="button" className="portuguese-reader__reopen" onClick={toggleIndex} aria-label="Mostrar índice do material" title="Mostrar índice">
          <PanelLeftOpen size={16} aria-hidden="true" />
          <span>Índice · {active + 1}/{sections.length}</span>
        </button>
      )}
      {!externalIndex && <nav className="portuguese-reader__index" aria-label="Assuntos deste material" hidden={!indexOpen}>
        <div className="portuguese-reader__head">
          <h2>Neste material</h2>
          <button type="button" onClick={toggleIndex} aria-label="Recolher índice" title="Recolher índice">
            <PanelLeftClose size={16} aria-hidden="true" />
          </button>
        </div>
        <div className="portuguese-reader__progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-label="Avanço na leitura">
          <i style={{ width: `${percent}%` }} />
          <span>{done} de {sections.length} lidos · {percent}%</span>
        </div>
        <ol>
          {sections.map((section, index) => (
            <li key={index} data-state={index === active ? "active" : index < furthest || (index === furthest && index < active) ? "done" : undefined}>
              <a
                href={`#${prefix}-${index}`}
                aria-current={index === active ? "true" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  const target = document.getElementById(`${prefix}-${index}`);
                  if (target instanceof HTMLDetailsElement) target.open = true;
                  target?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                <span aria-hidden="true">
                  {index < active || index < furthest ? <Check size={12} strokeWidth={3} /> : String(index + 1).padStart(2, "0")}
                </span>
                {shownTitle(section.title)}
              </a>
            </li>
          ))}
        </ol>
      </nav>}
      {sections.map((section, index) => (
        <details
          key={index}
          id={`${prefix}-${index}`}
          open
          className="portuguese-reader__topic"
        >
          <summary>
            <span className="portuguese-reader__number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="min-w-0 flex-1"><h2>{shownTitle(section.title)}</h2>{discipline && contestName && <StudyPriorityBadges discipline={discipline} contestName={contestName} topic={section.title} className="mt-1" />}</span>
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          <div className="portuguese-reader__body">{renderSection ? renderSection(section.body) : <Markdown source={section.body} {...(discipline ? { discipline } : {})} {...(contestName ? { contestName } : {})} />}</div>
        </details>
      ))}
    </div>
  );
}
