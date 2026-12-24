import { Scissors } from "lucide-react";
import "@/styles/strike-button.css";

/** Tesoura ao lado da alternativa: risca a que o aluno descartou, sem responder a questão. */
export function StrikeButton({ letter, on, disabled, onToggle }: { letter: string; on: boolean; disabled?: boolean; onToggle: () => void }) {
  return (
    <button type="button" className="alt-strike" aria-pressed={on} disabled={disabled} onClick={onToggle}
      aria-label={`Riscar alternativa ${letter}`} title={on ? "Desfazer risco" : "Riscar alternativa"}>
      <Scissors aria-hidden="true" />
    </button>
  );
}
