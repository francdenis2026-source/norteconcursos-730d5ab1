import { Flame, LogOut, Medal, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { fmtHuman } from "@/lib/studyClock";
import "@/styles/farewell-dialog.css";

interface Props {
  open: boolean;
  name: string;
  /** Segundos na plataforma hoje. */
  spent: number;
  streak: number;
  medals: number;
  onStay: () => void;
  onLeave: () => void;
}

/** A compact review before leaving; closing the dialog keeps the session active. */
export function FarewellDialog({ open, name, spent, streak, medals, onStay, onLeave }: Props) {
  const first = name.trim().split(/\s+/)[0] || "";
  const today = spent >= 60 ? fmtHuman(spent) : spent > 0 ? "menos de 1 min" : "0 min";
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onStay()}>
      <DialogContent className="farewell-dialog">
        <header>
          <img src="/media/hero/painel-ritmo-agentes.webp" alt="" aria-hidden="true" decoding="async" />
          <DialogTitle>Encerrar por hoje{first && `, ${first}`}?</DialogTitle>
          <DialogDescription>Seu progresso já está salvo.</DialogDescription>
        </header>
        <dl aria-label="Resumo da sua preparação">
          <div>
            <dt>Estudo hoje</dt>
            <dd><Timer aria-hidden="true" /> {today}</dd>
          </div>
          <div>
            <dt>Sequência</dt>
            <dd><Flame aria-hidden="true" /> {streak} {streak === 1 ? "dia" : "dias"}</dd>
          </div>
          <div>
            <dt>Medalhas</dt>
            <dd><Medal aria-hidden="true" /> {medals}</dd>
          </div>
        </dl>
        <DialogFooter className="farewell-actions">
          <Button variant="ghost" onClick={onLeave} className="farewell-leave">
            <LogOut aria-hidden="true" /> Encerrar sessão
          </Button>
          <Button onClick={onStay} autoFocus className="farewell-stay">
            Continuar estudando
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
