import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronDown, ChevronRight, Info, ListChecks, ListTree, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import type { LessonSection } from "@/lib/lessonSections";
import "@/styles/lesson-command-bar.css";

export function LessonOutline({ sections, onJump }: { sections: LessonSection[]; onJump: (index: number) => void }) {
  if (sections.length < 2) return null;
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger className="en-command-btn" aria-label={`Roteiro da aula: ${sections.length} partes`}>
        <ListTree aria-hidden="true" /><span>Roteiro <b>{sections.length}</b></span><ChevronDown className="en-command-chevron" aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="en-outline-menu" collisionPadding={12}>
        {sections.map(s => (
          <DropdownMenuItem key={s.index} onSelect={() => requestAnimationFrame(() => onJump(s.index))}>
            <span className="en-outline-number">{s.index + 1}</span>
            <span>{s.label}</span><ChevronRight aria-hidden="true" />
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

type Props = {
  subject: string; topic: string; trainSubject: string;
  sections: LessonSection[]; record: string | null; shortRecord: string | null;
  reason?: string | undefined; macete?: string | undefined;
  navOpen: boolean; mobileNav: boolean;
  onToggleNav: () => void; onToggleMobileNav: () => void; onBack: () => void;
  onJump: (index: number) => void;
};

/** One local command bar; the global dashboard navigation stays untouched. */
export function LessonCommandBar(p: Props) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const hasDetails = Boolean(p.reason || p.macete || p.record);
  return (
    <div className="en-lesson-command">
      <header className="en-lesson-toolbar" aria-label="Comandos da aula">
        <button type="button" className="en-command-btn en-command-index en-command-desktop" aria-label={p.navOpen ? "Recolher índice de estudos" : "Mostrar índice de estudos"} aria-expanded={p.navOpen} onClick={p.onToggleNav}>
          {p.navOpen ? <PanelLeftClose aria-hidden="true" /> : <PanelLeftOpen aria-hidden="true" />}
        </button>
        <button type="button" className="en-command-btn en-command-index en-command-mobile" aria-label={p.mobileNav ? "Fechar índice de estudos" : "Abrir índice de estudos"} aria-expanded={p.mobileNav} onClick={p.onToggleMobileNav}>
          {p.mobileNav ? <PanelLeftClose aria-hidden="true" /> : <PanelLeftOpen aria-hidden="true" />}
        </button>
        <div className="en-command-title">
          <button type="button" className="en-command-back" onClick={p.onBack} title={`Voltar para ${p.subject}`}><ArrowLeft aria-hidden="true" /><span>{p.subject}</span></button>
          <h1>{p.topic}</h1>
        </div>
        <div className="en-command-actions">
          {p.shortRecord && <span className="en-command-record" title={p.record ?? undefined}><strong>{p.shortRecord}</strong><small>respondidas</small></span>}
          <LessonOutline sections={p.sections} onJump={p.onJump} />
          {hasDetails && <button type="button" className="en-command-btn" aria-expanded={detailsOpen} aria-controls="en-lesson-details" onClick={() => setDetailsOpen(v => !v)}><Info aria-hidden="true" /><span>Dicas</span></button>}
          <Link className="en-command-btn en-command-train" to="/dashboard/question-trainer" search={{ studySubject: p.trainSubject, materialTopic: p.topic }}><ListChecks aria-hidden="true" /><span>Treinar</span></Link>
        </div>
      </header>
      {hasDetails && <section id="en-lesson-details" className="en-command-details" aria-label="Dicas e acompanhamento" hidden={!detailsOpen}>
        {p.macete && <div><strong>Macete</strong><p>{p.macete}</p></div>}
        {p.reason && <div><strong>Como cai na prova</strong><p>{p.reason}</p></div>}
        {p.record && <div><strong>Seu registro</strong><p>{p.record}</p></div>}
      </section>}
    </div>
  );
}
