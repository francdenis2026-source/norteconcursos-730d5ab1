import { ArrowRight, Flame, LogOut, Medal, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { DARK_INSIGNIA } from "@/lib/policeInsignia";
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
      <DialogContent className="farewell-dialog farewell-studio">
          <header className="farewell-header">
            <span className="farewell-emblem">
              <img src={DARK_INSIGNIA} alt="" aria-hidden="true" decoding="async" />
            </span>
            <div className="farewell-heading">
              <DialogTitle>Até a próxima{first && `, ${first}`}</DialogTitle>
              <DialogDescription>Confira seu progresso antes de encerrar a sessão.</DialogDescription>
            </div>
          </header>
        <div className="farewell-body">
          <dl aria-label="Resumo da sua preparação">
            <div data-stat="time">
              <span className="farewell-stat-icon"><Timer aria-hidden="true" /></span>
              <div>
                <dt>Estudo hoje</dt>
                <dd>{today}</dd>
              </div>
            </div>
            <div data-stat="streak">
              <span className="farewell-stat-icon"><Flame aria-hidden="true" /></span>
              <div>
                <dt>Sequência</dt>
                <dd>{streak} {streak === 1 ? "dia" : "dias"}</dd>
              </div>
            </div>
            <div data-stat="medals">
              <span className="farewell-stat-icon"><Medal aria-hidden="true" /></span>
              <div>
                <dt>Medalhas</dt>
                <dd>{medals}</dd>
              </div>
            </div>
          </dl>
          <DialogFooter className="farewell-actions">
            <Button variant="ghost" onClick={onLeave} className="farewell-leave">
              <LogOut aria-hidden="true" /> Encerrar sessão
            </Button>
            <Button onClick={onStay} autoFocus className="farewell-stay">
              Continuar estudando <ArrowRight aria-hidden="true" />
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}
