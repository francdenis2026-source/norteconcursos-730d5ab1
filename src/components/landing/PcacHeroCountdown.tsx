import { useEffect, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { NorteCube } from "./NorteCube";
import { pcacCountdown, PCAC_EXAM_DATE } from "@/lib/pcacCountdown";
import { platformNow } from "@/lib/platformClock";
import "@/styles/pcac-hero-countdown.css";

export function PcacHeroCountdown() {
  const [now, setNow] = useState<number | null>(null);
  const [cubePaused, setCubePaused] = useState(false);
  useEffect(() => {
    let timer = 0;
    const tick = () => {
      window.clearTimeout(timer);
      if (document.hidden) return;
      const current = platformNow();
      setNow(current);
      timer = window.setTimeout(tick, Math.max(20, 1000 - (current % 1000)));
    };
    tick();
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);
  const remaining = now === null ? null : pcacCountdown(now);
  const values = remaining ? [remaining.days, remaining.hours, remaining.minutes, remaining.seconds] : [null, null, null, null];
  return (
    <section className="north-mission" aria-labelledby="pcac-hero-title">
      <div className="north-mission__panel">
        <figure className="north-mission__photo">
          <img src="/media/hero/landing-pcac.webp" alt="Arte de preparação para a Polícia Civil do Acre" width={1915} height={821} decoding="async" />
        </figure>
        <header className="north-mission__head">
          <div>
            <p className="north-mission__kicker">CONCURSO · IDECAN</p>
            <h2 id="pcac-hero-title">Polícia Civil do Acre</h2>
          </div>
          <time dateTime={PCAC_EXAM_DATE}>28 FEV 2027</time>
        </header>
        {remaining?.reached ? (
          <p className="north-mission__finished" role="status">{remaining.today ? "Hoje é o dia da prova. Confira seu turno e local." : "A data prevista da prova chegou ao fim. Acompanhe os comunicados da banca."}</p>
        ) : (
          <div className="north-mission__digits" role="timer" aria-live="off" aria-label={remaining ? `Faltam ${remaining.days} dias, ${remaining.hours} horas, ${remaining.minutes} minutos e ${remaining.seconds} segundos para o dia da prova` : "Contagem regressiva para 28 de fevereiro de 2027"}>
            {["Dias", "Horas", "Min", "Seg"].map((label, i) => (
              <div className="north-mission__unit" key={label}>
                <strong>{values[i] === null ? "—" : String(values[i]).padStart(2, "0")}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        )}
        <footer className="north-mission__foot">
          <p>Até o dia da prova · Horário do Acre</p>
          <a href="#concurso-pcac">Ver concurso <ArrowUpRight size={14} aria-hidden="true" /></a>
        </footer>
        <div className="north-mission__art">
          <div className="north-mission__cube-frame">
            <NorteCube size={0.38} paused={cubePaused} />
          </div>
          <button type="button" className="north-mission__pause" aria-label={cubePaused ? "Animar cubo" : "Pausar cubo"} title={cubePaused ? "Animar cubo" : "Pausar cubo"} onClick={() => setCubePaused(value => !value)}>{cubePaused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}</button>
        </div>
      </div>
    </section>
  );
}
