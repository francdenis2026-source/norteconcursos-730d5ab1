import * as React from "react";
import { ArrowRight } from "lucide-react";
import { examInstant } from "@/lib/examClock";
import { platformNow } from "@/lib/platformClock";
import "@/styles/mobile-exam-timer.css";

const pad = (n: number) => String(n).padStart(2, "0");
const EXAM_DATE = "2027-02-28";

/** Destaque do topo da homepage no celular: contagem regressiva para a prova da Polícia Civil do Acre. */
export function MobileExamTimer() {
  const target = React.useMemo(() => examInstant(EXAM_DATE), []);
  const [now, setNow] = React.useState<number | null>(null);
  React.useEffect(() => {
    let id = 0;
    const tick = () => setNow(platformNow());
    const start = () => {
      tick();
      window.clearInterval(id);
      id = window.setInterval(tick, 1000);
    };
    const vis = () => (document.visibilityState === "visible" ? start() : window.clearInterval(id));
    start();
    document.addEventListener("visibilitychange", vis);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);
  const s = now === null ? 0 : Math.floor(Math.max(0, target - now) / 1000);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const ready = now !== null;
  const cells: [string, string][] = [
    [ready ? String(d) : "--", d === 1 ? "dia" : "dias"],
    [ready ? pad(h) : "--", "horas"],
    [ready ? pad(m) : "--", "min"],
    [ready ? pad(sec) : "--", "seg"],
  ];
  return (
    <a
      href="#concurso-pcac"
      className="mxt"
      role="timer"
      aria-label={`Prova da Polícia Civil do Acre em 28 de fevereiro de 2027: faltam ${d} dias`}
    >
      <span className="mxt__head">
        <span className="mxt__tag">
          <i aria-hidden="true" /> Edital aberto · IDECAN
        </span>
        <img className="mxt__crest" src="/media/brasao-pcac-oficial.jpg" alt="" width={347} height={418} />
      </span>
      <strong className="mxt__title">Contagem para a prova da PC-AC</strong>
      <span className="mxt__cells" aria-hidden="true">
        {cells.map(([v, l], i) => (
          <span className="mxt__cell" key={l} data-main={i === 0 || undefined}>
            <b>{v}</b>
            <small>{l}</small>
          </span>
        ))}
      </span>
      <span className="mxt__foot">
        <span>Prova objetiva · 24 jan 2027</span>
        <span className="mxt__cta">
          Ver concurso <ArrowRight aria-hidden="true" />
        </span>
      </span>
    </a>
  );
}
