// Painel interativo com todas as questões da disciplina: rodadas de 50, placar de acertos e erros e nova rodada ao concluir.
import * as React from "react";
import { createPortal } from "react-dom";
import { TopicPanel } from "@/components/dashboard/TopicPanel";
import "@/styles/investigator-desk.css";
import "@/styles/discipline-questions.css";

export default function DisciplineQuestionsPanel({ subject, title, onClose }: { subject: string; title: string; onClose: () => void }) {
  const hostRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    hostRef.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);
  if (typeof document === "undefined") return null;
  return createPortal(
    <div ref={hostRef} tabIndex={-1} className="dqp" role="dialog" aria-modal="true" aria-label={`Questões de ${title}`} style={{ outline: "none" }}>
      <div className="idk dqp-host">
        <div className="idk idk-study" data-k="especificos">
          <div className="trn">
            <TopicPanel wholeSubject subject={subject} topicLabel="Todas as questões da disciplina"
              desk={{ title: `${title} · todas as questões`, paused: false, back: { to: "/dashboard/material", search: { questoes: subject } }, onExit: onClose }} />
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
