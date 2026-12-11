import * as React from "react";
import { ArrowRight, Timer } from "lucide-react";
import { examInstant } from "@/lib/examClock";
import { platformNow } from "@/lib/platformClock";
import "@/styles/home-hero-countdown.css";

const pad = (n: number) => String(n).padStart(2, "0");
const EXAM_DATE = "2027-02-28";

/** Contagem regressiva para a prova da Polícia Civil do Acre, na hero da homepage (web). */
export function HeroExamCountdown() {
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
  const ready = now !== null;
  const s = ready ? Math.floor(Math.max(0, target - now) / 1000) : 0;
  const d = Math.floor(s / 86400);
  const cells: [string, string][] = [
    [ready ? String(d) : "--", d === 1 ? "dia" : "dias"],
    [ready ? pad(Math.floor((s % 86400) / 3600)) : "--", "horas"],
    [ready ? pad(Math.floor((s % 3600) / 60)) : "--", "min"],
    [ready ? pad(s % 60) : "--", "seg"],
  ];
  return (
    <a
      href="#concurso-pcac"
      className="hxc"
      role="timer"
      aria-label={`Prova da Polícia Civil do Acre em 28 de fevereiro de 2027: faltam ${d} dias. Ver o concurso.`}
    >
      <span className="hxc__label">
        <span className="hxc__ico" aria-hidden="true">
          <Timer />
        </span>
        <span className="hxc__txt">
          <strong>Contagem para a prova</strong>
          <small>PC-AC · 28 de fevereiro de 2027</small>
        </span>
      </span>
      <span className="hxc__cells" aria-hidden="true">
        {cells.map(([v, l], i) => (
          <span className="hxc__cell" key={l} data-main={i === 0 || undefined}>
            <b>{v}</b>
            <small>{l}</small>
          </span>
        ))}
      </span>
      <ArrowRight className="hxc__go" aria-hidden="true" />
    </a>
  );
}
