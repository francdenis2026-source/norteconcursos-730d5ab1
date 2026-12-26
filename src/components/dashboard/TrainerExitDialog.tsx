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
import "@/styles/trainer-exit.css";

interface Props {
  open: boolean;
  /** Saída por outro menu: o cronômetro foi pausado e o destino está esperando. */
  leavingPage: boolean;
  results: readonly ("ok" | "err" | "skipped")[];
  total: number;
  /** Segundos desde o início do treino, sem as pausas. */
  seconds: number;
  onStay: () => void;
  /** Sai desta tela e deixa o treino guardado para continuar depois. */
  onKeep: () => void;
  /** Encerra de vez: o treino não volta. */
  onLeave: () => void;
}

const LABEL = { ok: "certa", err: "errada", skipped: "pulada", open: "sem resposta" } as const;

/** Confirmação de encerramento do treino, com o que já foi feito nele. */
export function TrainerExitDialog({ open, leavingPage, results, total, seconds, onStay, onKeep, onLeave }: Props) {
  const ok = results.filter((r) => r === "ok").length;
  const err = results.filter((r) => r === "err").length;
  const answered = ok + err;
  const left = Math.max(0, total - answered);
  const cells = Array.from({ length: total }, (_, i) => results[i] ?? "open");
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onStay()}>
      <DialogContent className="farewell-dialog farewell-sheet trainer-exit">
        <header className="farewell-head">
          <DialogTitle>{leavingPage ? "Sair do treino?" : "Encerrar o treino?"}</DialogTitle>
          <DialogDescription>
            {answered === 0
              ? "Você ainda não respondeu nenhuma questão deste treino."
              : left > 0
                ? `${left === 1 ? "Falta 1 questão" : `Faltam ${left} questões`} para terminar.`
                : "Você respondeu todas as questões."}
          </DialogDescription>
        </header>
        <section className="farewell-week trainer-exit__sheet" aria-label="Resumo deste treino">
          {total <= 40 ? (
            <ol>
              {cells.map((state, i) => (
                <li key={i} data-state={state}>
                  <span aria-hidden="true">{i + 1}</span>
                  <span className="sr-only">
                    Questão {i + 1}: {LABEL[state]}
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <div className="trainer-exit__bar" aria-hidden="true">
              <i data-state="ok" style={{ width: `${(ok / total) * 100}%` }} />
              <i data-state="err" style={{ width: `${(err / total) * 100}%` }} />
            </div>
          )}
          <dl>
            <div>
              <dt>Respondidas</dt>
              <dd>
                {answered} de {total}
              </dd>
            </div>
            <div data-k="ok">
              <dt>Certas</dt>
              <dd>{ok}</dd>
            </div>
            <div data-k="err">
              <dt>Erradas</dt>
              <dd>{err}</dd>
            </div>
            <div>
              <dt>Tempo</dt>
              <dd>{seconds < 60 ? "< 1 min" : fmtHuman(seconds)}</dd>
            </div>
          </dl>
        </section>
        <p>
          {answered > 0 && "Suas respostas ficam salvas no histórico. "}
          {leavingPage
            ? "Se sair, o treino fica guardado nesta questão e o cronômetro para até você voltar."
            : "Este treino não poderá ser retomado depois."}
        </p>
        <DialogFooter className="farewell-actions" data-three={leavingPage || undefined}>
          <Button variant="ghost" onClick={onLeave} className="farewell-leave">
            Encerrar treino
          </Button>
          {leavingPage ? (
            <>
              <Button variant="outline" onClick={onStay}>
                Continuar treinando
              </Button>
              <Button onClick={onKeep} autoFocus className="farewell-stay">
                Sair e guardar
              </Button>
            </>
          ) : (
            <Button onClick={onStay} autoFocus className="farewell-stay">
              Continuar treinando
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
