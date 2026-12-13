import { useEffect, useId, useRef } from "react";
import { platformNow } from "@/lib/platformClock";
import { backdropClockAngles, backdropClockTick } from "@/lib/backdropClock";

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
  const id = useId();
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
      [angles.hour, angles.minute, backdropClockTick(now).angle].forEach((angle, i) =>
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
          {/* A aresta central separa a face polida da face em sombra. */}
          <linearGradient id={`${id}-brass`}>
            <stop stopColor="var(--color-amber-900)" />
            <stop offset=".09" stopColor="var(--nc-primitive-gold)" />
            <stop offset=".42" stopColor="var(--color-amber-100)" />
            <stop offset=".5" stopColor="var(--nc-primitive-white)" />
            <stop offset=".51" stopColor="var(--color-yellow-800)" />
            <stop offset=".9" stopColor="var(--nc-primitive-gold)" />
            <stop offset="1" stopColor="var(--color-amber-100)" />
          </linearGradient>
          <linearGradient id={`${id}-steel`}>
            <stop stopColor="var(--color-slate-500)" />
            <stop offset=".12" stopColor="var(--color-slate-200)" />
            <stop offset=".5" stopColor="var(--nc-primitive-white)" />
            <stop offset=".51" stopColor="var(--color-slate-600)" />
            <stop offset=".91" stopColor="var(--color-slate-300)" />
            <stop offset="1" stopColor="var(--nc-primitive-white)" />
          </linearGradient>
          <radialGradient id={`${id}-pin`} cx=".32" cy=".24" r=".8">
            <stop stopColor="var(--nc-primitive-white)" />
            <stop offset=".25" stopColor="var(--nc-primitive-gold-soft)" />
            <stop offset=".62" stopColor="var(--nc-primitive-gold)" />
            <stop offset=".9" stopColor="var(--color-amber-900)" />
            <stop offset="1" stopColor="var(--nc-primitive-gold-soft)" />
          </radialGradient>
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
          <g visibility="hidden" ref={hands} strokeLinejoin="round">
            <g>
              <path
                d="M-6 12 -12 -80 0 -132 12 -80 6 12Z"
                fill={`url(#${id}-brass)`}
                stroke="var(--color-slate-950)"
                strokeWidth="2"
              />
              <path d="M-5 -78 0 -107 5 -78 3 -30 -3 -30Z" fill="var(--color-yellow-950)" />
              <path d="M-3 -78 0 -96 3 -78 1.5 -32 -1.5 -32Z" fill="var(--color-amber-100)" />
            </g>
            <g>
              <path
                d="M-4 12 -7.5 -142 0 -190 7.5 -142 4 12Z"
                fill={`url(#${id}-steel)`}
                stroke="var(--color-slate-950)"
                strokeWidth="2"
              />
              <path
                d="M-2.8 -142 0 -162 2.8 -142 1.8 -40 -1.8 -40Z"
                fill="var(--color-slate-700)"
              />
              <path d="M0 -144 V-43" stroke="var(--color-slate-100)" strokeWidth="2.6" />
            </g>
            <g>
              <path
                d="M-2.4 39 -1.6 -187 0 -207 1.6 -187 2.4 39Z"
                fill="var(--nc-primitive-gold)"
                stroke="var(--color-yellow-950)"
                strokeWidth=".8"
              />
              <path d="M-.6 37 V-187" stroke="var(--color-amber-100)" strokeWidth="1" />
              <circle cy="47" r="8.5" fill="none" stroke={`url(#${id}-brass)`} strokeWidth="4.5" />
            </g>
          </g>
          <circle
            r="13"
            fill={`url(#${id}-brass)`}
            stroke="var(--color-slate-950)"
            strokeWidth="2"
          />
          <circle r="9" fill="var(--color-slate-900)" />
          <circle r="7" fill={`url(#${id}-pin)`} />
        </g>
      </svg>
      <figcaption>
        Horário do Acre <time ref={display}>--:--:--</time>
      </figcaption>
    </figure>
  );
}
