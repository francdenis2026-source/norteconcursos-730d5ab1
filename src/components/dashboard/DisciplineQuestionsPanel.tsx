// Painel interativo com todas as questões da disciplina: rodadas de 50, placar de acertos e erros e nova rodada ao concluir.
import * as React from "react";
import { createPortal } from "react-dom";
import { TopicPanel } from "@/components/dashboard/TopicPanel";
import "@/styles/investigator-desk.css";
import "@/styles/discipline-questions.css";

export default function DisciplineQuestionsPanel({ subject, title, onClose }: { subject: string; title: string; onClose: () => void }) {
  React.useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);
  if (typeof document === "undefined") return null;
  return createPortal(
    <div className="dqp" role="dialog" aria-modal="true" aria-label={`Questões de ${title}`}>
      <div className="idk dqp-host">
        <div className="idk idk-study" data-k="especificos">
          <div className="trn">
            <TopicPanel wholeSubject subject={subject} topicLabel="Todas as questões da disciplina"
              desk={{ title: `${title} · todas as questões`, paused: false, onExit: onClose }} />
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
