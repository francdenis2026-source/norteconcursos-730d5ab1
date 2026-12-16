import { useEffect, useState } from "react";
import { pcacCountdown, PCAC_EXAM_DATE } from "@/lib/pcacCountdown";
import { platformNow } from "@/lib/platformClock";

export function PcacHeroCountdown() {
  const [now, setNow] = useState<number | null>(null);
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
    <section className="nh-exam" aria-labelledby="pcac-hero-title">
      <header>
        <h2 id="pcac-hero-title">
          <a href="#concurso-pcac">Polícia Civil do Acre</a>
        </h2>
        <p>
          Prova em <time dateTime={PCAC_EXAM_DATE}>28/02/2027</time>, banca IDECAN
        </p>
      </header>
      {remaining?.reached ? (
        <p role="status">{remaining.today ? "Hoje é o dia da prova. Confira seu turno e local." : "A data prevista da prova chegou ao fim. Acompanhe os comunicados da banca."}</p>
      ) : (
        <div className="nh-exam__digits" role="timer" aria-live="off" aria-label={remaining ? `Faltam ${remaining.days} dias, ${remaining.hours} horas, ${remaining.minutes} minutos e ${remaining.seconds} segundos para o dia da prova` : "Contagem regressiva para 28 de fevereiro de 2027"}>
          {["dias", "horas", "min", "seg"].map((label, i) => (
            <div key={label}>
              <strong>{values[i] === null ? "—" : String(values[i]).padStart(2, "0")}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
