import { useEffect, useRef } from "react";
import { platformNow } from "@/lib/platformClock";
import { backdropClockAngles } from "@/lib/backdropClock";

// O mostrador usa o centro da arte em coordenadas de 1926 × 816.
const cx = 948;
const cy = 388;
const clock = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Rio_Branco",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

export function HeroBackdropClock() {
  const frame = useRef<HTMLElement>(null);
  const hands = useRef<SVGGElement>(null);
  const display = useRef<HTMLTimeElement>(null);
  useEffect(() => {
    let timer = 0;
    let visible = true;
    const tick = () => {
      window.clearTimeout(timer);
      if (!visible || document.hidden) return;
      const now = platformNow();
      const angles = backdropClockAngles(now);
      const parts = hands.current?.children;
      hands.current?.removeAttribute("visibility");
      [angles.hour, angles.minute, angles.second].forEach((angle, i) =>
        parts?.[i]?.setAttribute("transform", `rotate(${angle})`),
      );
      if (display.current) display.current.textContent = clock.format(now);
      timer = window.setTimeout(tick, 1000 - (now % 1000));
    };
    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => {
            visible = !!entry?.isIntersecting;
            tick();
          });
    if (frame.current) observer?.observe(frame.current);
    tick();
    document.addEventListener("visibilitychange", tick);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", tick);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <figure ref={frame} className="north-clock">
      <svg
        viewBox="0 0 1926 816"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        focusable="false"
      >
        <image href="/media/hero/relogio-norte.webp" width="1926" height="816" />
        <defs>
          <linearGradient id="hour-metal">
            <stop stopColor="var(--color-amber-700)" />
            <stop offset=".45" stopColor="var(--color-amber-100)" />
            <stop offset="1" stopColor="var(--color-amber-500)" />
          </linearGradient>
          <linearGradient id="minute-metal">
            <stop stopColor="var(--color-slate-300)" />
            <stop offset=".5" stopColor="var(--nc-primitive-white)" />
            <stop offset="1" stopColor="var(--color-slate-400)" />
          </linearGradient>
        </defs>
        <g transform={`translate(${cx} ${cy})`}>
          {Array.from({ length: 60 }, (_, i) => (
            <path
              key={i}
              transform={`rotate(${i * 6})`}
              d={i % 5 === 0 ? "M0 -214v17" : "M0 -214v6"}
              stroke="currentColor"
              strokeWidth={i % 5 === 0 ? 5 : 2}
              opacity={i % 5 === 0 ? 1 : 0.65}
            />
          ))}
          <g
            visibility="hidden"
            ref={hands}
            strokeLinejoin="round"
            stroke="var(--color-slate-950)"
            strokeWidth="3"
          >
            <path d="M-8 21 L-10 -90 0 -128 10 -90 8 21Z" fill="url(#hour-metal)" />
            <path d="M-6 28 L-5 -149 0 -184 5 -149 6 28Z" fill="url(#minute-metal)" />
            <path d="M0 43 V-192" stroke="var(--color-amber-500)" strokeWidth="4" />
          </g>
          <circle r="14" fill="url(#hour-metal)" stroke="var(--color-slate-950)" strokeWidth="4" />
          <circle r="5" fill="var(--color-slate-950)" />
        </g>
      </svg>
      <figcaption>
        Horário do Acre <time ref={display}>--:--:--</time>
      </figcaption>
    </figure>
  );
}
