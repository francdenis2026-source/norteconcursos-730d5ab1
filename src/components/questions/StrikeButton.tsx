import * as React from "react";
import { Scissors, Undo2 } from "lucide-react";
import "@/styles/strike-button.css";

type ButtonProps = { letter: string; on: boolean; /** Só resta esta alternativa: não pode ser descartada. */ last?: boolean; disabled?: boolean | undefined; onToggle: () => void };

/** Ao lado da alternativa: descarta a que o aluno eliminou, sem responder a questão. Descartada, vira o botão de restaurar. */
export function StrikeButton({ letter, on, last = false, disabled, onToggle }: ButtonProps) {
  const Icon = on ? Undo2 : Scissors;
  return (
    <button type="button" className="alt-strike" aria-pressed={on} disabled={disabled || (last && !on)} onClick={onToggle}
      aria-label={`Descartar alternativa ${letter}`} title={on ? `Restaurar alternativa ${letter}` : last ? "Deixe ao menos uma alternativa" : `Descartar alternativa ${letter}`}>
      <Icon aria-hidden="true" />
    </button>
  );
}

type SummaryProps = { letters: string[]; struck: string[]; disabled?: boolean | undefined; /** Liga Shift + letra; use só quando há uma questão na tela. */ shortcut?: boolean; onToggle: (letter: string) => void };

/** Linha abaixo das alternativas: quantas foram descartadas, o que restou e restaurar todas de uma vez. */
export function StrikeSummary({ letters, struck, disabled = false, shortcut = false, onToggle }: SummaryProps) {
  const out = letters.filter((letter) => struck.includes(letter));
  const left = letters.filter((letter) => !struck.includes(letter));
  const press = React.useRef<(event: KeyboardEvent) => void>(() => {});
  React.useEffect(() => {
    press.current = (event) => {
      if (disabled || !event.shiftKey || event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
      const el = event.target as HTMLElement | null;
      if (el?.isContentEditable || el?.matches?.("input:not([type=radio],[type=checkbox]), textarea, select") || [...document.querySelectorAll('[role="dialog"], [role="alertdialog"]')].some((box) => box.getClientRects().length > 0)) return;
      const letter = event.key.toUpperCase();
      if (!letters.includes(letter) || (left.length === 1 && left[0] === letter)) return;
      event.preventDefault();
      onToggle(letter);
    };
  });
  React.useEffect(() => {
    if (!shortcut) return;
    const onKey = (event: KeyboardEvent) => press.current(event);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shortcut]);
  return (
    <div className="alt-summary" data-empty={!out.length || undefined}>
      <span aria-live="polite">
        {out.length ? <><b>{out.length} de {letters.length}</b> {out.length === 1 ? "descartada" : "descartadas"}. {left.length === 1 ? `Restou a ${left[0]}.` : `Restam ${left.slice(0, -1).join(", ")} e ${left.at(-1)}.`}</> : null}
      </span>
      {out.length > 0 && <button type="button" disabled={disabled} onClick={() => out.forEach(onToggle)}>{out.length === 1 ? "Restaurar" : "Restaurar todas"}</button>}
      {shortcut && !out.length && <span className="alt-hint">Descarte com a tesoura ou com Shift + letra</span>}
    </div>
  );
}
