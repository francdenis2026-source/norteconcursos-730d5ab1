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
        <img src="/media/hero/landing-hero.webp" alt="" aria-hidden="true" decoding="async" />
        <div className="farewell-body">
          <header>
            <DialogTitle>Até a próxima{first && `, ${first}`}</DialogTitle>
            <DialogDescription>Seu progresso de hoje está salvo.</DialogDescription>
          </header>
          <dl aria-label="Resumo da sua preparação">
            <div>
              <dt><Timer aria-hidden="true" /> Estudo hoje</dt>
              <dd>{today}</dd>
            </div>
            <div>
              <dt><Flame aria-hidden="true" /> Sequência</dt>
              <dd>{streak} {streak === 1 ? "dia" : "dias"}</dd>
            </div>
            <div>
              <dt><Medal aria-hidden="true" /> Medalhas</dt>
              <dd>{medals}</dd>
            </div>
          </dl>
          <DialogFooter className="farewell-actions">
            <Button variant="ghost" onClick={onLeave} className="farewell-leave">
              <LogOut aria-hidden="true" /> Encerrar sessão
            </Button>
            <Button onClick={onStay} autoFocus className="farewell-stay">
              Continuar
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}
