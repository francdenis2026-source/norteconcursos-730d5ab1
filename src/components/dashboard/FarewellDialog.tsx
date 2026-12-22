import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { acreDateKey } from "@/lib/acreTime";
import { friendlyFirstName, streakWeek } from "@/lib/streakWeek";
import { fmtHuman } from "@/lib/studyClock";
import "@/styles/farewell-dialog.css";

interface Props {
  open: boolean;
  name: string;
  /** Segundos na plataforma hoje. */
  spent: number;
  streak: number;
  /** Último dia da sequência (AAAA-MM-DD). */
  streakLastDay?: string | undefined;
  medals: number;
  onStay: () => void;
  onLeave: () => void;
}

/** Confirmação de saída; fechar a janela mantém a sessão ativa. */
export function FarewellDialog({ open, name, spent, streak, streakLastDay, medals, onStay, onLeave }: Props) {
  const first = friendlyFirstName(name);
  const week = streakWeek(acreDateKey(), streak, streakLastDay);
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onStay()}>
      <DialogContent className="farewell-dialog farewell-sheet">
        <header className="farewell-head">
          <DialogTitle>Encerrar por hoje{first && `, ${first}`}?</DialogTitle>
          <DialogDescription>
            {spent > 0 ? <>Você estudou <b>{fmtHuman(spent)}</b> hoje.</> : "Você ainda não estudou hoje."}
          </DialogDescription>
        </header>
        {/* A sequência como cartão-resposta: um dia, uma marcação. */}
        <section className="farewell-week" aria-label="Sua sequência nos últimos 7 dias">
          <ol>
            {week.map((day) => (
              <li key={day.key} data-done={day.done || undefined} data-today={day.today || undefined}>
                <span aria-hidden="true">{day.letter}</span>
                <span className="sr-only">{day.today ? "hoje" : day.name}: {day.done ? "acessou" : "sem acesso na sequência"}</span>
              </li>
            ))}
          </ol>
          <p>
            <b>{streak > 0 ? `${streak} ${streak === 1 ? "dia seguido" : "dias seguidos"}` : "Sequência ainda não iniciada"}</b>
            <span>{medals > 0 ? `${medals} ${medals === 1 ? "medalha" : "medalhas"}` : "Nenhuma medalha ainda"}</span>
          </p>
        </section>
        <DialogFooter className="farewell-actions">
          <Button variant="ghost" onClick={onLeave} className="farewell-leave">
            <LogOut aria-hidden="true" /> Encerrar sessão
          </Button>
          <Button onClick={onStay} autoFocus className="farewell-stay">Continuar estudando</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
