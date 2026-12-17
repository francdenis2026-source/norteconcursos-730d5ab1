import { Pause, Square } from "lucide-react";
import { clockText } from "@/lib/clockText";

/** Cronômetro da questão (o anel completa uma volta por minuto), tempo da rodada, pausa e saída. Largura fixa. */
export function TrainingClock({ seconds, total, wait, answered, finished, onPause, onExit }: {
  seconds: number; total: number; wait: number; answered: boolean; finished: boolean; onPause: () => void; onExit?: (() => void) | undefined;
}) {
  const idle = answered || finished;
  return (
    <div className="tck">
      <div className="tck-face" data-idle={idle || undefined}>
        <svg viewBox="0 0 44 44" aria-hidden="true">
          <circle cx="22" cy="22" r="19" />
          <circle cx="22" cy="22" r="19" pathLength="60" strokeDasharray={`${idle ? 0 : seconds % 60 || (seconds ? 60 : 0)} 60`} />
        </svg>
        <div><b role="timer" aria-label="Tempo nesta questão">{idle ? "--:--" : clockText(seconds)}</b><small>{finished ? "Rodada feita" : answered ? "Respondida" : wait > 0 ? `Leia mais ${wait} s` : "Nesta questão"}</small></div>
        <div><b>{clockText(total)}</b><small>Na rodada</small></div>
      </div>
      <button type="button" onClick={onPause} disabled={finished}><Pause aria-hidden="true" /> Pausar</button>
      {onExit && <button type="button" onClick={onExit}><Square aria-hidden="true" /> Parar</button>}
    </div>
  );
}
