import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { NorteSignatureCube } from "./NorteSignatureCube";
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
    <section className="north-wrap north-mission" aria-labelledby="pcac-hero-title">
      <div className="north-mission__panel">
        <header className="north-mission__head">
          <div>
            <p className="north-mission__kicker"><CalendarDays size={15} aria-hidden="true" /> MISSÃO PC-AC · IDECAN</p>
            <h2 id="pcac-hero-title">O dia da prova está chegando.</h2>
          </div>
          <time dateTime={PCAC_EXAM_DATE}>28 FEV 2027</time>
        </header>
        {remaining?.reached ? (
          <p className="north-mission__finished" role="status">{remaining.today ? "Hoje é o dia da prova. Confira seu turno e local." : "A data prevista da prova chegou ao fim. Acompanhe os comunicados da banca."}</p>
        ) : (
          <div className="north-mission__digits" role="timer" aria-live="off" aria-label={remaining ? `Faltam ${remaining.days} dias, ${remaining.hours} horas, ${remaining.minutes} minutos e ${remaining.seconds} segundos para o dia da prova` : "Contagem regressiva para 28 de fevereiro de 2027"}>
            {["Dias", "Horas", "Minutos", "Segundos"].map((label, i) => (
              <div className="north-mission__unit" key={label}>
                <strong>{values[i] === null ? "—" : String(values[i]).padStart(2, "0")}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        )}
        <footer className="north-mission__foot">
          <p>Até o início do dia da prova · Horário do Acre<br /><small>Data prevista no cronograma retificado. Confira o turno do seu cargo.</small></p>
          <a href="#concurso-pcac">Ver concurso <ArrowUpRight size={15} aria-hidden="true" /></a>
        </footer>
      </div>
      <div className="north-mission__art">
        <div className="north-mission__orbit" aria-hidden="true" />
        <NorteSignatureCube paused={cubePaused} />
        <button type="button" className="north-mission__pause" onClick={() => setCubePaused(value => !value)}>{cubePaused ? "Animar cubo" : "Pausar cubo"}</button>
        <span className="north-mission__signature">DIREÇÃO · DISCIPLINA · CONQUISTA</span>
      </div>
    </section>
  );
}
